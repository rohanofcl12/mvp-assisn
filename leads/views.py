from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Lead, ActivityLog
from .serializers import LeadSerializer

class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.select_related('assigned_agent').prefetch_related('activity_logs').all()
    serializer_class = LeadSerializer

    @action(detail=True, methods=['put'])
    def assign(self, request, pk=None):
        lead = self.get_object()
        agent_id = request.data.get('agent_id')
        if agent_id:
            from accounts.models import Agent
            try:
                agent = Agent.objects.get(id=agent_id)
                lead.assigned_agent = agent
                lead.save()
                # Log activity
                ActivityLog.objects.create(lead=lead, action='Agent Assigned', notes=f'Assigned to {agent.name}')
                return Response({'status': 'agent assigned', 'agent': agent.name})
            except Agent.DoesNotExist:
                return Response({'error': 'Agent not found'}, status=status.HTTP_404_NOT_FOUND)
        return Response({'error': 'agent_id required'}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['put'])
    def stage(self, request, pk=None):
        lead = self.get_object()
        new_stage = request.data.get('stage')
        valid_stages = [choice[0] for choice in Lead.STAGE_CHOICES]
        if new_stage in valid_stages:
            old_stage = lead.stage
            lead.stage = new_stage
            lead.save()
            # Log activity
            ActivityLog.objects.create(lead=lead, action='Stage Updated', notes=f'Changed from {old_stage} to {new_stage}')
            return Response({'status': 'stage updated', 'stage': new_stage})
        return Response({'error': 'invalid stage'}, status=status.HTTP_400_BAD_REQUEST)
