from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

# Create your models here.

class User(AbstractUser):
    class Role(models.TextChoices):
        STUDENT = 'STUDENT', 'Student'
        COMPANY = 'COMPANY', 'Company'
        ADMIN = 'ADMIN', 'Admin'
        GUEST = 'GUEST', 'Guest'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    role = models.CharField(max_length=50, choices=Role.choices, default=Role.GUEST)
    avatar = models.URLField(max_length=500, blank=True, null=True)
    verified = models.BooleanField(default=False)

    def __str__(self):
        return self.username

class Hackathon(models.Model):
    class Status(models.TextChoices):
        UPCOMING = 'Upcoming', 'Upcoming'
        LIVE = 'Live', 'Live'
        ENDED = 'Ended', 'Ended'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    description = models.TextField()
    organizer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='organized_hackathons')
    prize_pool = models.DecimalField(max_digits=12, decimal_places=2)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    banner_url = models.URLField(max_length=500, blank=True, null=True)
    status = models.CharField(max_length=50, choices=Status.choices, default=Status.UPCOMING)
    location = models.CharField(max_length=255)
    technologies = models.JSONField(default=list)

    def __str__(self):
        return self.title

class HackathonTrack(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    hackathon = models.ForeignKey(Hackathon, on_delete=models.CASCADE, related_name='tracks')
    title = models.CharField(max_length=255)
    description = models.TextField()
    prize = models.DecimalField(max_digits=12, decimal_places=2)

    def __str__(self):
        return f"{self.hackathon.title} - {self.title}"

class HackathonTeam(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    hackathon = models.ForeignKey(Hackathon, on_delete=models.CASCADE, related_name='teams')
    name = models.CharField(max_length=255)
    leader = models.ForeignKey(User, on_delete=models.CASCADE, related_name='led_teams')
    members = models.ManyToManyField(User, related_name='teams')
    max_members = models.IntegerField(default=4)
    is_recruiting = models.BooleanField(default=True)
    looking_for = models.JSONField(default=list)

    def __str__(self):
        return self.name

class Challenge(models.Model):
    class Difficulty(models.TextChoices):
        EASY = 'Easy', 'Easy'
        MEDIUM = 'Medium', 'Medium'
        HARD = 'Hard', 'Hard'

    class RewardType(models.TextChoices):
        BOUNTY = 'Bounty', 'Bounty'
        FULL_TIME = 'Full-Time', 'Full-Time'
        PART_TIME = 'Part-Time', 'Part-Time'
        CONTRACT = 'Contract', 'Contract'

    class Status(models.TextChoices):
        OPEN = 'Open', 'Open'
        CLOSED = 'Closed', 'Closed'
        DRAFT = 'Draft', 'Draft'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    description = models.TextField()
    difficulty = models.CharField(max_length=50, choices=Difficulty.choices)
    reward = models.CharField(max_length=255) # Storing as string to accommodate "$1000" or "Job Offer"
    reward_type = models.CharField(max_length=50, choices=RewardType.choices)
    tags = models.JSONField(default=list)
    company = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenges')
    status = models.CharField(max_length=50, choices=Status.choices, default=Status.OPEN)

    def __str__(self):
        return self.title

class Submission(models.Model):
    class Status(models.TextChoices):
        PENDING = 'Pending', 'Pending'
        GRADED = 'Graded', 'Graded'
        REJECTED = 'Rejected', 'Rejected'
    
    class Type(models.TextChoices):
        CHALLENGE = 'Challenge', 'Challenge'
        HACKATHON = 'Hackathon', 'Hackathon'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    challenge = models.ForeignKey(Challenge, on_delete=models.CASCADE, related_name='submissions', null=True, blank=True)
    hackathon = models.ForeignKey(Hackathon, on_delete=models.CASCADE, related_name='submissions', null=True, blank=True)
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='submissions')
    status = models.CharField(max_length=50, choices=Status.choices, default=Status.PENDING)
    score = models.IntegerField(null=True, blank=True)
    submitted_at = models.DateTimeField(auto_now_add=True)
    feedback = models.TextField(blank=True, null=True)
    type = models.CharField(max_length=50, choices=Type.choices, default=Type.CHALLENGE)
    content_url = models.URLField(max_length=500, blank=True, null=True) # Link to repo or deployed site

    def __str__(self):
        return f"{self.student.username} - {self.type}"

class Badge(models.Model):
    class IconType(models.TextChoices):
        FRONTEND = 'frontend', 'Frontend'
        BACKEND = 'backend', 'Backend'
        EVENT = 'event', 'Event'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255)
    icon_type = models.CharField(max_length=50, choices=IconType.choices)
    description = models.TextField()
    achievement = models.CharField(max_length=255)
    verified_at = models.DateTimeField()
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='badges')

    def __str__(self):
        return self.name

class Message(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_messages')
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name='received_messages')
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f"From {self.sender} to {self.receiver}"

class Wallet(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='wallet')
    balance = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)

    def __str__(self):
        return f"{self.user.username}'s Wallet"

class Transaction(models.Model):
    class Type(models.TextChoices):
        DEPOSIT = 'DEPOSIT', 'Deposit'
        WITHDRAWAL = 'WITHDRAWAL', 'Withdrawal'
        REWARD = 'REWARD', 'Reward'
        PAYMENT = 'PAYMENT', 'Payment'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    wallet = models.ForeignKey(Wallet, on_delete=models.CASCADE, related_name='transactions')
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    type = models.CharField(max_length=50, choices=Type.choices)
    description = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.type} - {self.amount}"
