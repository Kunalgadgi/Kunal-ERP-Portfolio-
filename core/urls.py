from django.urls import path
from django.http import HttpResponse
from . import views

urlpatterns = [
    path('favicon.ico', lambda request: HttpResponse(status=204)),
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('portfolio/', views.portfolio, name='portfolio'),
    path('projects/', views.project_list, name='project_list'),
    path('case-studies/', views.case_studies, name='case_studies'),
    path('case-studies/<slug:slug>/', views.case_study_detail, name='case_study_detail'),
    path('contact/', views.contact, name='contact'),
    path('blog/',views.blog, name='blog'),
]
