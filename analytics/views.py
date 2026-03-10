from django.db.models import Count
from rest_framework.views import APIView
from rest_framework.response import Response
from leads.models import Lead, ActivityLog
from visits.models import Visit
from django.utils import timezone

class DashboardAPIView(APIView):
    def get(self, request):
        # total leads
        total_leads = Lead.objects.count()

        # leads by stage
        leads_by_stage = Lead.objects.values('stage').annotate(count=Count('stage'))
        # convert to dict {stage: count}
        stage_dict = {item['stage']: item['count'] for item in leads_by_stage}

        # visits today
        today = timezone.localdate()
        visits_today = Visit.objects.filter(visit_date=today).count()

        # closed deals (stage=CLOSED)
        closed_deals = Lead.objects.filter(stage='CLOSED').count()

        data = {
            'total_leads': total_leads,
            'leads_by_stage': stage_dict,
            'visits_today': visits_today,
            'closed_deals': closed_deals,
        }
        return Response(data)
