from django.urls import path, include

urlpatterns = [
    path('api/', include('leads.urls')),
    path('api/', include('visits.urls')),
    path('api/', include('analytics.urls')),
    path('api/', include('accounts.urls')),
]

