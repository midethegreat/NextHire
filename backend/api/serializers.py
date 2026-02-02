from rest_framework import serializers
from .models import User, Hackathon, HackathonTrack, HackathonTeam, Challenge, Submission, Badge, Message, Wallet, Transaction

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'role', 'avatar', 'verified', 'first_name', 'last_name']
        read_only_fields = ['id', 'verified']

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user

class HackathonTrackSerializer(serializers.ModelSerializer):
    class Meta:
        model = HackathonTrack
        fields = '__all__'

class HackathonTeamSerializer(serializers.ModelSerializer):
    leader_name = serializers.ReadOnlyField(source='leader.username')
    members_names = serializers.StringRelatedField(many=True, source='members')

    class Meta:
        model = HackathonTeam
        fields = '__all__'
        read_only_fields = ['leader']

class HackathonSerializer(serializers.ModelSerializer):
    tracks = HackathonTrackSerializer(many=True, read_only=True)
    organizer_name = serializers.ReadOnlyField(source='organizer.username')
    
    class Meta:
        model = Hackathon
        fields = '__all__'
        read_only_fields = ['organizer']

class ChallengeSerializer(serializers.ModelSerializer):
    company_name = serializers.ReadOnlyField(source='company.username')

    class Meta:
        model = Challenge
        fields = '__all__'
        read_only_fields = ['company']

class SubmissionSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.username')
    challenge_title = serializers.ReadOnlyField(source='challenge.title')
    hackathon_title = serializers.ReadOnlyField(source='hackathon.title')

    class Meta:
        model = Submission
        fields = '__all__'
        read_only_fields = ['student', 'score', 'feedback', 'status']

class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Badge
        fields = '__all__'

class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.ReadOnlyField(source='sender.username')
    receiver_name = serializers.ReadOnlyField(source='receiver.username')

    class Meta:
        model = Message
        fields = '__all__'
        read_only_fields = ['sender', 'timestamp', 'is_read']

class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = '__all__'
        read_only_fields = ['wallet', 'timestamp']

class WalletSerializer(serializers.ModelSerializer):
    transactions = TransactionSerializer(many=True, read_only=True)
    user_name = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Wallet
        fields = '__all__'
        read_only_fields = ['user', 'balance']
