from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from django.http import HttpResponse, Http404

from .models import (
    Profile, SkillCategory, Certification, Project,
    WorkExperience, Testimonial, BlogPost
)
from .forms import ContactForm
from .case_studies_data import CASE_STUDIES, CASE_STUDIES_BY_SLUG


def get_profile():
    try:
        return Profile.objects.first()
    except Exception:
        return None


def home(request):
    profile = get_profile()
    try:
        skill_categories = list(SkillCategory.objects.prefetch_related('skills').all())
    except Exception:
        skill_categories = []
    try:
        featured_projects = list(Project.objects.filter(is_featured=True)[:6])
    except Exception:
        featured_projects = []
    try:
        certifications = list(Certification.objects.all()[:6])
    except Exception:
        certifications = []
    try:
        testimonials = list(Testimonial.objects.all())
    except Exception:
        testimonials = []
    try:
        experiences = list(WorkExperience.objects.all())
    except Exception:
        experiences = []

    context = {
        'profile': profile,
        'skill_categories': skill_categories,
        'featured_projects': featured_projects,
        'case_studies': CASE_STUDIES[:6],
        'certifications': certifications,
        'testimonials': testimonials,
        'experiences': experiences,
    }
    return render(request, 'core/home.html', context)


def about(request):
    profile = get_profile()
    try:
        experiences = list(WorkExperience.objects.all())
    except Exception:
        experiences = []
    try:
        certifications = list(Certification.objects.all())
    except Exception:
        certifications = []
    try:
        skill_categories = list(SkillCategory.objects.prefetch_related('skills').all())
    except Exception:
        skill_categories = []
    context = {
        'profile': profile,
        'experiences': experiences,
        'certifications': certifications,
        'skill_categories': skill_categories,
    }
    return render(request, 'core/about.html', context)


def project_list(request):
    import traceback
    try:
        context = {
            'profile': None,
            'projects': [],
            'project_types': [],
        }
        return render(request, 'core/project_list.html', context)
    except Exception as e:
        print(f"Error in project_list: {e}")
        traceback.print_exc()
        return HttpResponse(f"Error: {str(e)}")


def portfolio(request):
    import traceback
    try:
        context = {
            'profile': None,
            'projects': [],
            'project_types': [],
        }
        return render(request, 'core/project_list.html', context)
    except Exception as e:
        print(f"Error in portfolio: {e}")
        traceback.print_exc()
        return HttpResponse(f"Error: {str(e)}")


def case_studies(request):
    profile = get_profile()
    context = {
        'profile': profile,
        'case_studies': CASE_STUDIES,
    }
    return render(request, 'core/case_studies.html', context)


def case_study_detail(request, slug):
    profile = get_profile()
    study = CASE_STUDIES_BY_SLUG.get(slug)
    if not study:
        raise Http404("Case study not found")

    idx = CASE_STUDIES.index(study)
    prev_study = CASE_STUDIES[idx - 1] if idx > 0 else None
    next_study = CASE_STUDIES[idx + 1] if idx < len(CASE_STUDIES) - 1 else None

    context = {
        'profile': profile,
        'study': study,
        'prev_study': prev_study,
        'next_study': next_study,
    }
    return render(request, 'core/case_study_detail.html', context)


def contact(request):
    profile = get_profile()
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            # Get form data without saving to database
            name = form.cleaned_data['name']
            email = form.cleaned_data['email']
            subject = form.cleaned_data['subject']
            message = form.cleaned_data['message']

            # Send email notification
            try:
                send_mail(
                    subject=f"New Portfolio Contact: {subject}",
                    message=(
                        f"Name: {name}\n"
                        f"Email: {email}\n\n"
                        f"{message}"
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL or email,
                    recipient_list=[settings.CONTACT_RECEIVER_EMAIL],
                    fail_silently=False,
                )
            except Exception as e:
                messages.error(request, f"Failed to send message: {str(e)}")
                return redirect('contact')

            messages.success(request, "Thanks for reaching out! I'll get back to you soon.")
            return redirect('contact')
    else:
        form = ContactForm()

    context = {'profile': profile, 'form': form}
    return render(request, 'core/contact.html', context)


def blog(request):
    profile = get_profile()
    blog_posts = BlogPost.objects.filter(published=True).order_by('-created_at') if BlogPost.objects.exists() else []
    context = {'profile': profile, 'blog_posts': blog_posts}
    return render(request, 'core/blog.html', context)