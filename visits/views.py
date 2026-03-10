from rest_framework import viewsets
from .models import Visit
from .serializers import VisitSerializer

class VisitViewSet(viewsets.ModelViewSet):
    queryset = Visit.objects.select_related('lead', 'agent').all()
    serializer_class = VisitSerializer
