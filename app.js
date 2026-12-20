(() => {
  'use strict';

  const CONTACT_WA = '5491156462473';
  const CONTACT_EMAIL = 'szgabriel@gmail.com';

  // 1. Año dinámico en footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Navbar scroll + menú mobile
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 12);
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Simulador interactivo del Hero (3 escenarios reales)
  const SCENARIOS = {
    retail: {
      clientName: 'Camila R. · Compra Minorista',
      channel: 'WhatsApp Cloud',
      status: '🟢 Ventana 24h activa · IA Autónoma',
      metric: '⚡ Audio transcripto · Stock real verificado · Botón nativo Mercado Pago',
      messages: [
        {
          type: 'in',
          audio: '🎙️ Nota de voz (0:11) · Transcripción automática',
          text: '"Hola! Quiero 2 conjuntos Waffle en talle 6 meses y 1 body Pima. ¿Me decís cuánto sale con envío a Palermo?"'
        },
        {
          type: 'sys',
          text: '🔍 Inventario consultado en vivo · Envío AMBA validado en mapa'
        },
        {
          type: 'out',
          text: '¡Hola Camila! Tenemos stock disponible de ambos. Te armé tu carrito actualizado:\n• 2x Conjunto Waffle (6m): $28.400\n• 1x Body Pima (6m): $11.900\n• Envío Palermo: Sin cargo\nTotal: $40.300',
          cta: '💳 Pagar $40.300 con Mercado Pago',
          ctaClass: 'chat-cta-mp'
        }
      ]
    },
    wholesale: {
      clientName: '@tiendapeques.cba · Mayorista',
      channel: 'Instagram Direct',
      status: '🟡 Ventana Human Agent 7 días · IA + Operador',
      metric: '📦 Comentario en Reel ➔ DM automático · Calificación y catálogo PDF por perfil',
      messages: [
        {
          type: 'sys',
          text: '💬 Comentó "INFO" en tu Reel ➔ DM disparado automáticamente'
        },
        {
          type: 'in',
          text: 'Hola! Tengo un showroom en Córdoba y quería ver el catálogo mayorista y el mínimo de compra.'
        },
        {
          type: 'out',
          text: '¡Hola! Qué bueno conocerlos. Ya te clasifiqué como Showroom y te adjunto el Catálogo Mayorista Primavera-Verano con precios de fábrica y condiciones de envío a Córdoba.',
          cta: '📄 Catálogo_Mayorista_2026.pdf (Adjunto)'
        },
        {
          type: 'out',
          text: '¿Querés que te arme un surtido sugerido por curva o ya tenés códigos elegidos?'
        }
      ]
    },
    recovery: {
      clientName: 'Martín G. · Carrito Tiendanube',
      channel: 'WhatsApp Cloud',
      status: '⚡ Motor Anti-Fuga · Renovador Hora 22',
      metric: '🔁 Recuperación automática de carrito + Extensión gratuita de ventana Meta',
      messages: [
        {
          type: 'sys',
          text: '🛒 Carrito abandonado detectado · Hora 22 de ventana gratuita'
        },
        {
          type: 'out',
          text: 'Hola Martín, te reservamos los artículos que miraste ayer para tu local. Antes de que cierre este canal, tocá el botón si querés que sigamos viendo tu pedido.',
          cta: '⚡ Retomar consulta (Renueva 24h gratis)'
        },
        {
          type: 'in',
          text: 'Retomar consulta — Sí! Sumame 2 curvas más del 4515 en rosa y pasame el link.'
        },
        {
          type: 'sys',
          text: '🟢 Ventana 24h renovada a costo $0 · Pedido listo para cierre'
        }
      ]
    }
  };

  const simClientName = document.getElementById('simClientName');
  const simChannelBadge = document.getElementById('simChannelBadge');
  const simClientStatus = document.getElementById('simClientStatus');
  const simMessages = document.getElementById('simMessages');
  const simFooterMetric = document.getElementById('simFooterMetric');
  const simButtons = document.querySelectorAll('.sim-tab-btn');

  function renderScenario(key) {
    const data = SCENARIOS[key];
    if (!data || !simMessages) return;

    simClientName.textContent = data.clientName;
    simChannelBadge.textContent = data.channel;
    simClientStatus.textContent = data.status;
    simFooterMetric.textContent = data.metric;

    simMessages.innerHTML = '';
    data.messages.forEach((msg) => {
      const div = document.createElement('div');
      div.className = `chat-msg chat-${msg.type}`;

      if (msg.audio) {
        const audioEl = document.createElement('div');
        audioEl.className = 'chat-audio';
        audioEl.textContent = msg.audio;
        div.appendChild(audioEl);
      }

      const textEl = document.createElement('div');
      textEl.style.whiteSpace = 'pre-line';
      textEl.textContent = msg.text;
      div.appendChild(textEl);

      if (msg.cta) {
        const ctaEl = document.createElement('div');
        ctaEl.className = `chat-cta-btn ${msg.ctaClass || ''}`.trim();
        ctaEl.textContent = msg.cta;
        div.appendChild(ctaEl);
      }

      simMessages.appendChild(div);
    });
  }

  simButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      simButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderScenario(btn.dataset.sim);
    });
  });

  renderScenario('retail');

  // 4. Pestañas de Módulos (estilo Clientify)
  const moduleBtns = document.querySelectorAll('.module-tab-btn');
  const modulePanels = document.querySelectorAll('.module-panel');

  moduleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = `panel-${btn.dataset.module}`;
      moduleBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      modulePanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  // 5. Acordeón FAQ
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // 6. Formulario de Demo -> WhatsApp o E-mail
  const demoForm = document.getElementById('demoForm');
  const demoEmailBtn = document.getElementById('demoEmailBtn');
  const demoFeedback = document.getElementById('demoFeedback');

  function getFormValues() {
    return {
      name: (document.getElementById('demoName')?.value || '').trim(),
      company: (document.getElementById('demoCompany')?.value || '').trim(),
      channel: (document.getElementById('demoChannel')?.value || '').trim(),
      volume: (document.getElementById('demoVolume')?.value || '').trim(),
      notes: (document.getElementById('demoNotes')?.value || '').trim()
    };
  }

  function validateForm(vals) {
    if (!vals.name || !vals.company) {
      if (demoFeedback) {
        demoFeedback.className = 'form-feedback error';
        demoFeedback.textContent = 'Por favor completá tu nombre y el nombre o rubro de tu empresa.';
      }
      return false;
    }
    return true;
  }

  function buildMessage(vals) {
    let text = `Hola! Soy ${vals.name} de ${vals.company}. Quiero coordinar una demo de ClearSell.\n`;
    text += `• Canal principal: ${vals.channel}\n`;
    text += `• Consultas mensuales: ${vals.volume}`;
    if (vals.notes) text += `\n• Objetivo principal: ${vals.notes}`;
    return text;
  }

  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const vals = getFormValues();
      if (!validateForm(vals)) return;

      const waUrl = `https://api.whatsapp.com/send?phone=${CONTACT_WA}&text=${encodeURIComponent(buildMessage(vals))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (demoFeedback) {
        demoFeedback.className = 'form-feedback ok';
        demoFeedback.textContent = '¡Listo! Abrimos WhatsApp con tu solicitud prearmada.';
      }
    });
  }

  if (demoEmailBtn) {
    demoEmailBtn.addEventListener('click', () => {
      const vals = getFormValues();
      if (!validateForm(vals)) return;

      const subject = encodeURIComponent(`Solicitud de Demo ClearSell — ${vals.company}`);
      const body = encodeURIComponent(buildMessage(vals));
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

      if (demoFeedback) {
        demoFeedback.className = 'form-feedback ok';
        demoFeedback.textContent = `Abriendo tu cliente de correo hacia ${CONTACT_EMAIL}.`;
      }
    });
  }
})();