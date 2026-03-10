#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'crm_project.settings')
django.setup()

from accounts.models import Agent
from leads.models import Lead, ActivityLog

# Create agents
agents_data = [
    {'name': 'Alice Johnson', 'email': 'alice@example.com', 'phone': '9876543210', 'role': 'Senior Agent'},
    {'name': 'Bob Smith', 'email': 'bob@example.com', 'phone': '9876543211', 'role': 'Agent'},
    {'name': 'Carol Davis', 'email': 'carol@example.com', 'phone': '9876543212', 'role': 'Agent'},
]

for data in agents_data:
    Agent.objects.get_or_create(email=data['email'], defaults=data)

# Fetch agents for assignment
agents = list(Agent.objects.all())

# Create leads
leads_data = [
    {'name': 'Rahul Mehra', 'phone': '9988776655', 'email': 'rahul@example.com', 'source': 'Referral', 'stage': 'NEW', 'notes': 'Interested in premium package'},
    {'name': 'Priya Sharma', 'phone': '9988776656', 'email': 'priya@example.com', 'source': 'Website', 'stage': 'CONTACTED', 'notes': 'Called once, waiting for response'},
    {'name': 'Amit Verma', 'phone': '9988776657', 'email': 'amit@example.com', 'source': 'Facebook', 'stage': 'VISIT_SCHEDULED', 'notes': 'Visit scheduled for next week'},
    {'name': 'Neha Kapoor', 'phone': '9988776658', 'email': 'neha@example.com', 'source': 'Referral', 'stage': 'VISIT_DONE', 'notes': 'Visit completed, positive feedback'},
    {'name': 'Vikram Singh', 'phone': '9988776659', 'email': 'vikram@example.com', 'source': 'Website', 'stage': 'CLOSED', 'notes': 'Deal closed successfully'},
    {'name': 'Sneha Reddy', 'phone': '9988776660', 'email': 'sneha@example.com', 'source': 'Facebook', 'stage': 'LOST', 'notes': 'Competitor pricing better'},
    {'name': 'Karthik Nair', 'phone': '9988776661', 'email': 'karthik@example.com', 'source': 'Referral', 'stage': 'NEW', 'notes': ''},
    {'name': 'Meera Joshi', 'phone': '9988776662', 'email': 'meera@example.com', 'source': 'Website', 'stage': 'CONTACTED', 'notes': 'Interested but needs financing options'},
]

for i, data in enumerate(leads_data):
    lead, created = Lead.objects.get_or_create(
        email=data['email'],
        defaults={
            'name': data['name'],
            'phone': data['phone'],
            'source': data['source'],
            'stage': data['stage'],
            'notes': data['notes'],
        }
    )
    # Assign agent if stage is not NEW and agents exist
    if data['stage'] != 'NEW' and agents:
        lead.assigned_agent = agents[i % len(agents)]
        lead.save()
    # Add activity logs
    if created:
        ActivityLog.objects.create(lead=lead, action='Lead Created', notes='Automated seed')
        if lead.assigned_agent:
            ActivityLog.objects.create(lead=lead, action='Agent Assigned', notes=f'Assigned to {lead.assigned_agent.name}')

print(f"Seeded {Agent.objects.count()} agents and {Lead.objects.count()} leads.")
