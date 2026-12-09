/* Uroped — medição de agendamentos do Google Ads
   Conta a conversão "Clique no WhatsApp (agendamento)" quando o paciente
   toca em qualquer link de WhatsApp do site (inclusive os gerados pelo mapa e pelo assistente). */
(function () {
  var AW = 'AW-18589870847';
  var ENVIO = 'AW-18589870847/u5h7CPux1cgdEP_Vq6BF';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', AW);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW;
  document.head.appendChild(s);

  var ultimo = 0;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (!/(wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/)/i.test(h)) return;
    var agora = Date.now();
    if (agora - ultimo < 1500) return; // evita contar toque duplo
    ultimo = agora;
    gtag('event', 'conversion', { send_to: ENVIO, value: 1.0, currency: 'BRL', transport_type: 'beacon' });
  }, true);
})();
