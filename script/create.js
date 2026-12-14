document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('create-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const title = document.getElementById('story-title').value;
    const author = document.getElementById('story-author').value || 'Аноним';
    const text = document.getElementById('story-text').value;
    const date = new Date().toISOString().split('T')[0]; 

    const newStory = {
      id: Date.now(),
      title: title,
      author: author,
      text: text,
      date: date,
      bg: "yqFOgWzp1v.png"
    };

    const localStories = JSON.parse(localStorage.getItem('userStories') || '[]');
    localStories.unshift(newStory);
    localStorage.setItem('userStories', JSON.stringify(localStories));

    window.location.href = 'kitchen.html';
  });
});

const hidden_button = document.querySelector('.hidden-button');
if (hidden_button) {
  hidden_button.addEventListener('click', () => {
    window.location.href = "admin_auth.html";
  });
}