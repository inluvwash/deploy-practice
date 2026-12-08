// Импортируем стили (Vite сам их подхватит)
import './style.css';

// Рендерим HTML внутрь div#app из index.html
document.querySelector('#app').innerHTML = `
  <main class="container">
    <h1>Clinical Decision Support UI</h1>
    <p>Демонстрационный интерфейс для практики деплоя. Создан с использованием Vite, современных стандартов верстки и оптимизирован для публикации.</p>
    
    <!-- Изображение с lazy loading и alt атрибутом (требование W3C из методички) -->
    <img 
      src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80" 
      alt="Абстрактное медицинское исследование данных и интерфейсы" 
      loading="lazy" 
      class="demo-image"
    >

    <button class="btn" id="actionBtn">Проверить систему</button>
    <div class="status-message" id="status"></div>
  </main>
`;

// Интерактивность (JS без ошибок в Console)
const btn = document.getElementById('actionBtn');
const status = document.getElementById('status');

if (btn && status) {
  btn.addEventListener('click', () => {
    // Микро-анимация нажатия
    btn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      btn.style.transform = 'scale(1)';
      status.textContent = '✅ Система готова к деплою. Ошибок не обнаружено.';
    }, 150);
  });
}