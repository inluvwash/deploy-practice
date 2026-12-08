// импортируем стили (Vite сам их подхватит)
import './style.css';

// рендерим HTML внутрь div#app из index.html
document.querySelector('#app').innerHTML = `
  <main class="container">
    <h1>Кошачий приют</h1>
    <p>демонстрационный интерфейс для практики деплоя</p>
    
    <img 
      src="/meow1.webp" 
      alt="котёнок" 
      loading="lazy" 
      class="demo-image"
    >

    <button class="btn" id="actionBtn">стать укотовителем</button>
    <div class="status-message" id="status"></div>
  </main>
`;

// интерактивность (JS без ошибок в Console)
const btn = document.getElementById('actionBtn');
const status = document.getElementById('status');

if (btn && status) {
  btn.addEventListener('click', () => {
    // микро-анимация нажатия
    btn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      btn.style.transform = 'scale(1)';
      status.textContent = ' система готова к деплою. ошибок нету.';
    }, 150);
  });
}