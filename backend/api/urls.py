from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework.authtoken import views as auth_views
from . import views

router = DefaultRouter()
router.register(r'users', views.UserViewSet)
router.register(r'hackathons', views.HackathonViewSet)
router.register(r'tracks', views.HackathonTrackViewSet)
router.register(r'teams', views.HackathonTeamViewSet)
router.register(r'challenges', views.ChallengeViewSet)
router.register(r'submissions', views.SubmissionViewSet)
router.register(r'badges', views.BadgeViewSet)
router.register(r'messages', views.MessageViewSet)
router.register(r'wallets', views.WalletViewSet)
router.register(r'admin-dashboard', views.AdminViewSet, basename='admin-dashboard')

urlpatterns = [
    path('auth/google/', views.GoogleLogin.as_view(), name='google_login'),
    path('auth/github/', views.GitHubLogin.as_view(), name='github_login'),
    path('auth/apple/', views.AppleLogin.as_view(), name='apple_login'),
    path('health/', views.health_check, name='health_check'),
    path('auth-token/', auth_views.obtain_auth_token, name='api_token_auth'),
    path('', include(router.urls)),
]
