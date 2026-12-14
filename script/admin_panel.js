document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('stories-grid');
  const template = document.getElementById('story-template');
  const deleteBtn = document.getElementById('delete-selected');
  if (!grid || !template) return;

  let localStories = JSON.parse(localStorage.getItem('userStories') || '[]');

  fetch('Content/stories.json')
    .then(res => res.json())
    .then(data => {
      // Собираем все истории
      const allStories = [...localStories, ...data];

      allStories.forEach(story => {
        const card = template.cloneNode(true);
        card.style.display = 'block';
        card.removeAttribute('id');
        card.dataset.id = story.id;

        card.querySelector('.story-card__title').textContent = story.title;
        card.querySelector('.story-card__text').textContent = story.text.substring(0, 150) + (story.text.length > 150 ? '...' : '');
        card.querySelector('.story-card__author').textContent = story.author || 'Аноним';
        card.querySelector('.story-card__date').textContent = story.date;
        card.querySelector('.story-card__bg').style.backgroundImage = `url('Content/card_bg.png')`;

        grid.appendChild(card);
      });
    })
    .catch(err => console.error("Ошибка загрузки JSON:", err));


  grid.addEventListener('click', (event) => {
    if (event.target.type === 'checkbox') return; // клик по чекбоксу игнорируем
    
    const card = event.target.closest('.story-card');
    if (card) {
      window.location.href = `story.html?id=${card.dataset.id}`;
    }
  });


  deleteBtn.addEventListener('click', () => {
  const checked = grid.querySelectorAll('.story-card__checkbox:checked');
  if (checked.length === 0) return alert('Ничего не выбрано');

  if (confirm(`Удалить ${checked.length} историй?`)) {
    // Собираем ID всех выбранных карточек
    const idsToDelete = Array.from(checked).map(box => box.closest('.story-card').dataset.id);

    // Remove from localStorage
    // Оставляем только те истории, чей ID НЕ в списке на удаление
    localStories = localStories.filter(story => !idsToDelete.includes(String(story.id)));
    localStorage.setItem('userStories', JSON.stringify(localStories));

    // 2. Delite visual
    checked.forEach(box => box.closest('.story-card').remove());
    
    alert('Истории удалены!');
  }
});
});