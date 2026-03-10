from rest_framework import serializers
from accounts.models import Agent
from accounts.serializers import AgentSerializer
from leads.models import Lead
from leads.serializers import LeadSerializer
from .models import Visit

class VisitSerializer(serializers.ModelSerializer):
    agent = AgentSerializer(read_only=True)
    agent_id = serializers.PrimaryKeyRelatedField(
        queryset=Agent.objects.all(),
        source='agent',
        write_only=True
    )
    lead = LeadSerializer(read_only=True)
    lead_id = serializers.PrimaryKeyRelatedField(
        queryset=Lead.objects.all(),
        source='lead',
        write_only=True
    )

    class Meta:
        model = Visit
        fields = ['id', 'lead', 'lead_id', 'agent', 'agent_id', 'visit_date', 'visit_time', 'location', 'status']
