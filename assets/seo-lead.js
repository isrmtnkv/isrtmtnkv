document.querySelectorAll('[data-seo-lead]').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || form.elements.company.value) return;
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const fields = new FormData(form);
    button.disabled = true;
    status.textContent = 'Отправляем заявку…';
    try {
      const response = await fetch('https://isrmtnkv-site-leads-isrmtnkv.vercel.app/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fields.get('name'), contact: fields.get('contact'),
          project: `${form.dataset.seoLead}: ${fields.get('project')}`, company: fields.get('company'), lang: 'ru' })
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('delivery failed');
      form.reset();
      status.textContent = 'Заявка отправлена. Спасибо! Я свяжусь с вами.';
      try { if (window.ym) window.ym(114780014, 'reachGoal', 'enquiry_sent'); } catch {}
    } catch {
      status.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите мне в Telegram: @isrmtnkv.';
    } finally { button.disabled = false; }
  });
});
