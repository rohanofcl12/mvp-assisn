from rest_framework import serializers
from accounts.models import Agent
from accounts.serializers import AgentSerializer
from .models import Lead, ActivityLog

class ActivityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityLog
        fields = ['id', 'action', 'timestamp', 'notes']

class LeadSerializer(serializers.ModelSerializer):
    assigned_agent = AgentSerializer(read_only=True)
    assigned_agent_id = serializers.PrimaryKeyRelatedField(
        queryset=Agent.objects.all(),
        source='assigned_agent',
        write_only=True,
        required=False,
        allow_null=True
    )
    activity_logs = ActivityLogSerializer(many=True, read_only=True)

    class Meta:
        model = Lead
        fields = ['id', 'name', 'phone', 'email', 'source', 'stage', 'assigned_agent', 'assigned_agent_id', 'created_at', 'notes', 'score', 'activity_logs']
