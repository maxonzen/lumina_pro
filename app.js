document.addEventListener('DOMContentLoaded', () => {
  // 1. Анимация появления элементов при скролле
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  // 2. Мобильное меню
  const burger = document.getElementById('burgerBtn');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // 3. Модальное окно заявки
  const modal = document.getElementById('leadModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalHiddenContext = document.getElementById('leadContext');

  window.openLeadModal = (title = 'Записаться на бесплатный замер', context = 'Общая заявка') => {
    if (!modal) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalHiddenContext) modalHiddenContext.value = context;
    modal.classList.add('open');
  };

  window.closeLeadModal = () => {
    if (modal) modal.classList.remove('open');
  };

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLeadModal();
    });
  }

  // 4. Обработка всех форм на сайте с красивым уведомлением
  const forms = document.querySelectorAll('.js-lead-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[name="name"]');
      const phoneInput = form.querySelector('input[name="phone"]');
      
      if (!phoneInput || phoneInput.value.trim().length < 6) {
        showToast('Пожалуйста, введите корректный номер телефона');
        return;
      }

      const clientName = nameInput && nameInput.value ? nameInput.value : 'Клиент';
      showToast(`Спасибо, ${clientName}! Инженер свяжется с вами в течение 10 минут.`);
      form.reset();
      closeLeadModal();
    });
  });

  // 5. Всплывающее уведомление (Toast)
  window.showToast = (message) => {
    let toast = document.getElementById('appToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'appToast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  };
});
