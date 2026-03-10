from django.db import models
from accounts.models import Agent

SOURCE_CHOICES = [
    ('Referral', 'Referral'),
    ('Website', 'Website'),
    ('Facebook', 'Facebook'),
    ('Other', 'Other'),
]

STAGE_CHOICES = [
    ('NEW', 'New'),
    ('CONTACTED', 'Contacted'),
    ('VISIT_SCHEDULED', 'Visit Scheduled'),
    ('VISIT_DONE', 'Visit Done'),
    ('CLOSED', 'Closed'),
    ('LOST', 'Lost'),
]

class Lead(models.Model):
    name = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    source = models.CharField(max_length=50, choices=SOURCE_CHOICES)
    stage = models.CharField(max_length=50, choices=STAGE_CHOICES, default='NEW')
    assigned_agent = models.ForeignKey(Agent, null=True, blank=True, on_delete=models.SET_NULL, related_name='leads')
    created_at = models.DateTimeField(auto_now_add=True)
    notes = models.TextField(blank=True)
    score = models.IntegerField(default=0)

    def save(self, *args, **kwargs):
        # Calculate score based on source
        source_scores = {
            'Referral': 10,
            'Website': 7,
            'Facebook': 5,
            'Other': 0,
        }
        self.score = source_scores.get(self.source, 0)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ['-created_at']

class ActivityLog(models.Model):
    lead = models.ForeignKey(Lead, on_delete=models.CASCADE, related_name='activity_logs')
    action = models.CharField(max_length=100)
    timestamp = models.DateTimeField(auto_now_add=True)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.action} - {self.lead.name}"
