from django.shortcuts import render
from django.db import models
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import api_view, action, permission_classes
from rest_framework.response import Response
from dj_rest_auth.registration.views import SocialLoginView
from allauth.socialaccount.providers.google.views import GoogleOAuth2Adapter
from allauth.socialaccount.providers.github.views import GitHubOAuth2Adapter
from allauth.socialaccount.providers.apple.views import AppleOAuth2Adapter
from allauth.socialaccount.providers.oauth2.client import OAuth2Client
from .models import User, Hackathon, HackathonTrack, HackathonTeam, Challenge, Submission, Badge, Message, Wallet, Transaction
from .serializers import (
    UserSerializer, HackathonSerializer, HackathonTrackSerializer, 
    HackathonTeamSerializer, ChallengeSerializer, SubmissionSerializer, BadgeSerializer,
    MessageSerializer, WalletSerializer, TransactionSerializer
)

# Social Login Views
class GoogleLogin(SocialLoginView):
    adapter_class = GoogleOAuth2Adapter
    client_class = OAuth2Client

class GitHubLogin(SocialLoginView):
    adapter_class = GitHubOAuth2Adapter
    client_class = OAuth2Client

class AppleLogin(SocialLoginView):
    adapter_class = AppleOAuth2Adapter
    client_class = OAuth2Client

# Admin Views
class AdminViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAdminUser]

    @action(detail=False, methods=['get'])
    def stats(self, request):
        return Response({
            'total_users': User.objects.count(),
            'students': User.objects.filter(role='STUDENT').count(),
            'companies': User.objects.filter(role='COMPANY').count(),
            'active_hackathons': Hackathon.objects.filter(status='Live').count(),
            'active_challenges': Challenge.objects.filter(status='Open').count(),
            'total_submissions': Submission.objects.count(),
            'pending_kyc': User.objects.filter(verified=False).exclude(role='ADMIN').count()
        })

    @action(detail=False, methods=['get'])
    def users(self, request):
        users = User.objects.all().order_by('-date_joined')
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)
        
    @action(detail=False, methods=['get'])
    def hackathons(self, request):
        hackathons = Hackathon.objects.all().order_by('-start_date')
        serializer = HackathonSerializer(hackathons, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def verify_user(self, request, pk=None):
        try:
            user = User.objects.get(pk=pk)
            user.verified = True
            user.save()
            return Response({'status': 'verified'})
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
            
    @action(detail=True, methods=['post'])
    def ban_user(self, request, pk=None):
        try:
            user = User.objects.get(pk=pk)
            user.is_active = False
            user.save()
            return Response({'status': 'banned'})
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=404)
            
    @action(detail=True, methods=['post'])
    def delete_hackathon(self, request, pk=None):
        try:
            hackathon = Hackathon.objects.get(pk=pk)
            hackathon.delete()
            return Response({'status': 'deleted'})
        except Hackathon.DoesNotExist:
            return Response({'error': 'Hackathon not found'}, status=404)

# Create your views here.
@api_view(['GET'])
def health_check(request):
    return Response({"status": "ok", "message": "Backend is running!"})

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_permissions(self):
        if self.action == 'create':
            return [permissions.AllowAny()]
        return super().get_permissions()

    @action(detail=False, methods=['get'])
    def me(self, request):
        if request.user.is_authenticated:
            serializer = self.get_serializer(request.user)
            return Response(serializer.data)
        return Response({"detail": "Not authenticated"}, status=status.HTTP_401_UNAUTHORIZED)

    @action(detail=False, methods=['post'])
    def set_password(self, request):
        user = request.user
        if not user.check_password(request.data.get('current_password')):
            return Response({"current_password": ["Wrong password."]}, status=status.HTTP_400_BAD_REQUEST)
        
        user.set_password(request.data.get('new_password'))
        user.save()
        return Response({"status": "password set"})

class HackathonViewSet(viewsets.ModelViewSet):
    queryset = Hackathon.objects.all()
    serializer_class = HackathonSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(organizer=self.request.user)

class HackathonTrackViewSet(viewsets.ModelViewSet):
    queryset = HackathonTrack.objects.all()
    serializer_class = HackathonTrackSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class HackathonTeamViewSet(viewsets.ModelViewSet):
    queryset = HackathonTeam.objects.all()
    serializer_class = HackathonTeamSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(leader=self.request.user)

class ChallengeViewSet(viewsets.ModelViewSet):
    queryset = Challenge.objects.all()
    serializer_class = ChallengeSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(company=self.request.user)

class SubmissionViewSet(viewsets.ModelViewSet):
    queryset = Submission.objects.all()
    serializer_class = SubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

class BadgeViewSet(viewsets.ModelViewSet):
    queryset = Badge.objects.all()
    serializer_class = BadgeSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        queryset = Message.objects.filter(models.Q(sender=user) | models.Q(receiver=user))
        
        other_user = self.request.query_params.get('user')
        if other_user:
            queryset = queryset.filter(models.Q(sender=other_user) | models.Q(receiver=other_user))
            
        return queryset

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

class WalletViewSet(viewsets.ModelViewSet):
    queryset = Wallet.objects.all()
    serializer_class = WalletSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Wallet.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['get'])
    def my_wallet(self, request):
        wallet, created = Wallet.objects.get_or_create(user=request.user)
        serializer = self.get_serializer(wallet)
        return Response(serializer.data)
