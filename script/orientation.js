document.addEventListener('DOMContentLoaded', () => {
  // структурa заглушки
  const overlayHTML = `
    <div id="orientation-overlay" class="orientation-overlay">
      <div class="orientation-overlay__content">
        <div class="orientation-icon">📱🔄</div>
        <h2>Поверните устройство</h2>
        <p>Для просмотра этого сайта, пожалуйста, поверните ваш телефон горизонтально.</p>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', overlayHTML);
});
