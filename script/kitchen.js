document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('stories-grid');
  const template = document.getElementById('story-template');

  if (!grid || !template) return;

  const localStories = JSON.parse(localStorage.getItem('userStories') || '[]');
  
  fetch('Content/stories.json')
    .then(res => res.json())
    .then(data => {
      const allStories = [...localStories, ...data]; 

      allStories.forEach(story => {
        const card = template.cloneNode(true);
        card.style.display = 'block';
        card.removeAttribute('id');
        
        card.querySelector('.story-card__title').textContent = story.title;
        card.querySelector('.story-card__text').textContent = story.text.substring(0, 150) + (story.text.length > 150 ? '...' : '');
        card.querySelector('.story-card__author').textContent = story.author || 'Аноним';
        card.querySelector('.story-card__date').textContent = story.date;

        const bgElement = card.querySelector('.story-card__bg');
        if (story.bg) {
          bgElement.style.backgroundImage = `url('Content/card_bg.png')`;
        } else {
          bgElement.style.backgroundImage = `url('Content/card_bg.png')`; 
        }

        card.addEventListener('click', () => {
          window.location.href = `story.html?id=${story.id}`;
        });

        grid.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Ошибка при загрузке JSON. Возможно, нужен локальный сервер:", err);
    });
});