const contactForm = document.getElementById('contact');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const nom = document.getElementById('nom').value.trim();
  const email = document.getElementById('email').value.trim();
  const objet = document.getElementById('objet').value.trim();
  const message = document.getElementById('msg').value.trim();

  const corps = [
    `Bonjour Mohamed,`,
    '',
    message,
    '',
    'Cordialement,',
    nom,
    `Adresse e-mail : ${email}`
  ].join('\n');

  const lien = `mailto:msellami551@gmail.com?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`;
  document.getElementById('contact-status').textContent = 'Votre application de messagerie va s’ouvrir. Vérifiez le message puis cliquez sur Envoyer.';
  window.location.href = lien;
});
