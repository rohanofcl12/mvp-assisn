from django.contrib import admin
from .models import Lead, ActivityLog

@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'source', 'stage', 'assigned_agent', 'score', 'created_at')
    list_filter = ('source', 'stage', 'assigned_agent')
    search_fields = ('name', 'phone', 'email')
    ordering = ('-created_at',)

@admin.register(ActivityLog)
class ActivityLogAdmin(admin.ModelAdmin):
    list_display = ('lead', 'action', 'timestamp')
    list_filter = ('action', 'timestamp')
    search_fields = ('lead__name', 'action', 'notes')
