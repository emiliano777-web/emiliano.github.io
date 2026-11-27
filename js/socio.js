document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const mobileBtn = document.getElementById('mobile-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Pestañas para el contenido de Impacto (Ayudan vs Afectan)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(`tab-${targetTab}`).classList.add('active');
    });
  });
});

// Verificación del test de pensamiento crítico
function checkAnswer(optionIndex) {
  const feedbackEl = document.getElementById('quiz-feedback');
  
  if (optionIndex === 1) {
    feedbackEl.textContent = "¡Correcto! La Inteligencia Artificial no posee verdades absolutas ni criterio propio. Siempre debes verificar las respuestas, contrastar fuentes y pensar por ti mismo.";
    feedbackEl.className = "quiz-feedback success";
  } else {
    feedbackEl.textContent = "Incorrecto. La IA recopila grandes volúmenes de datos de internet, los cuales no siempre son confiables o verdaderos. Nunca debes asumir su respuesta como la verdad única.";
    feedbackEl.className = "quiz-feedback error";
  }

  feedbackEl.classList.remove('hidden');
}