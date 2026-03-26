from django.shortcuts import render, redirect
from .models import Portfolio, Mentors
from .form import ApplicationForm

def index(request):
    if request.method == 'POST':
        form = ApplicationForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('home')
    else:
        form = ApplicationForm()
    return render(request, 'index.html', {'form': form})

def courses(request):
    return render(request, 'courses.html')

def mentors(request):
    mentors = Mentors.objects.all()
    return render(request, 'mentors.html', {'mentors': mentors})

def portfolio(request):
    item = Portfolio.objects.all()
    return render(request, 'portfolio.html', {'item': item})

def team(request):
    return render(request, 'team.html')