document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));

  if (!id) {
    document.getElementById('view-title').textContent = "История не найдена";
    return;
  }

  const localStories = JSON.parse(localStorage.getItem('userStories') || '[]');

  fetch('Content/stories.json')
    .then(res => res.json())
    .then(data => {
      const allStories = [...localStories, ...data];
      const story = allStories.find(s => s.id === id);

      if (story) {
        document.getElementById('view-title').textContent = story.title;
        document.getElementById('view-author').textContent = story.author;
        document.getElementById('view-date').textContent = story.date;
        document.getElementById('view-text').textContent = story.text;
        document.title = story.title + ' — Голоса. 2026';
      } else {
        document.getElementById('view-title').textContent = "История не найдена";
      }
    })
    .catch(err => {
      console.error("Ошибка при загрузке JSON:", err);
      document.getElementById('view-title').textContent = "Ошибка загрузки";
    });
});