const now=new Date();
document.getElementById('todayLabel').textContent=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'}).format(now).toUpperCase();
