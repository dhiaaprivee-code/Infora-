// ===== DONNÉES DE DÉPART =====
let posts = [
  {
    id: 1,
    name: 'Alice Lemoine',
    handle: '@alicelemoine',
    avatarColor: '#2196f3',
    avatarText: 'AL',
    text: 'Je viens de terminer mon nouveau projet en JavaScript ! Tellement fière du résultat. 🚀 #coding #javascript',
    time: 'il y a 2h',
    likes: 42,
    retweets: 12,
    replies: 5,
    views: '1.2K',
    liked: false,
    retweeted: false
  },
  {
    id: 2,
    name: 'Marc Bernard',
    handle: '@marcbernard',
    avatarColor: '#ff9800',
    avatarText: 'MB',
    text: 'La finale de la Coupe du Monde était incroyable hier soir ! Quel match épique. ⚽🔥',
    time: 'il y a 4h',
    likes: 128,
    retweets: 45,
    replies: 23,
    views: '5.6K',
    liked: false,
    retweeted: false
  },
  {
    id: 3,
    name: 'Sophie Chen',
    handle: '@sophiechen',
    avatarColor: '#4caf50',
    avatarText: 'SC',
    text: "Petit conseil du jour : apprenez à dire non. Votre temps est précieux et vous ne devez pas le gaspiller pour des choses qui ne vous apportent rien. 💭",
    time: 'il y a 6h',
    likes: 256,
    retweets: 89,
    replies: 34,
    views: '12K',
    liked: true,
    retweeted: false
  },
  {
    id: 4,
    name: 'Thomas Petit',
    handle: '@thomaspetit',
    avatarColor: '#9c27b0',
    avatarText: 'TP',
    text: "Qui d'autre attend impatiemment le nouveau film de Christopher Nolan ? 🎬🍿",
    time: 'il y a 8h',
    likes: 67,
    retweets: 18,
    replies: 42,
    views: '3.1K',
    liked: false,
    retweeted: true
  },
  {
    id: 5,
    name: 'Emma Garcia',
    handle: '@emmagarcia',
    avatarColor: '#e91e63',
    avatarText: 'EG',
    text: 'Le café du matin est le meilleur moment de la journée. ☕ Bonne journée à tous !',
    time: 'il y a 10h',
    likes: 34,
    retweets: 5,
    replies: 8,
    views: '890',
    liked: false,
    retweeted: false
  }
];

let nextId = 6;

// ===== RENDU DES POSTS =====
function renderPosts() {
  const container = document.getElementById('posts-container');
  container.innerHTML = posts.map(post => createPostHTML(post)).join('');
}

function createPostHTML(post) {
  return `
    <div class="post" data-id="${post.id}">
      <div class="user-avatar" style="background:${post.avatarColor};">${post.avatarText}</div>
      <div class="post-content">
        <div class="post-header">
          <span class="post-name">${escapeHtml(post.name)}</span>
          <span class="post-handle">${escapeHtml(post.handle)}</span>
          <span class="post-time">· ${post.time}</span>
        </div>
        <div class="post-text">${escapeHtml(post.text)}</div>
        <div class="post-actions">
          <div class="post-action" onclick="replyPost(event, ${post.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01z"/></svg>
            <span>${formatNumber(post.replies)}</span>
          </div>
          <div class="post-action ${post.retweeted ? 'retweeted' : ''}" onclick="retweetPost(event, ${post.id})">
            <svg viewBox="0 0 24 24" fill="${post.retweeted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
            <span>${formatNumber(post.retweets)}</span>
          </div>
          <div class="post-action ${post.liked ? 'liked' : ''}" onclick="likePost(event, ${post.id})">
            <svg viewBox="0 0 24 24" fill="${post.liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.39-6.86 1.03-2.02 3.24-3.1 5.43-3.03 1.4.05 2.71.58 3.84 1.55 1.13-.97 2.44-1.5 3.84-1.55 2.19-.07 4.4.99 5.43 3.03 1.02 2 .97 4.36-.39 6.86z"/></svg>
            <span>${formatNumber(post.likes)}</span>
          </div>
          <div class="post-action">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21v-8h2v8H4z"/></svg>
            <span>${post.views}</span>
          </div>
          <div class="post-action">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42 5.7-5.7zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
          </div>
        </div>
      </div>
    </div>
  `;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

// ===== ACTIONS =====
function likePost(event, id) {
  event.stopPropagation();
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderPosts();
}

function retweetPost(event, id) {
  event.stopPropagation();
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.retweeted = !post.retweeted;
  post.retweets += post.retweeted ? 1 : -1;
  renderPosts();
}

function replyPost(event, id) {
  event.stopPropagation();
  const post = posts.find(p => p.id === id);
  if (!post) return;
  post.replies += 1;
  renderPosts();
}

function toggleFollow(btn) {
  if (btn.classList.contains('following')) {
    btn.classList.remove('following');
    btn.textContent = 'Suivre';
  } else {
    btn.classList.add('following');
    btn.textContent = 'Abonné';
  }
}

// ===== COMPOSITION =====
function openCompose() {
  document.getElementById('modal-compose').classList.add('open');
  document.getElementById('modal-compose-text').focus();
}

function closeCompose() {
  document.getElementById('modal-compose').classList.remove('open');
  document.getElementById('modal-compose-text').value = '';
}

function postTweet() {
  const textarea = document.getElementById('compose-text');
  const text = textarea.value.trim();
  if (!text) return;
  addPost(text);
  textarea.value = '';
  updateComposeButton();
}

function postTweetModal() {
  const textarea = document.getElementById('modal-compose-text');
  const text = textarea.value.trim();
  if (!text) return;
  addPost(text);
  closeCompose();
}

function addPost(text) {
  const newPost = {
    id: nextId++,
    name: 'Jean Dupont',
    handle: '@jeandupont',
    avatarColor: '#e91e63',
    avatarText: 'JD',
    text: text,
    time: "à l'instant",
    likes: 0,
    retweets: 0,
    replies: 0,
    views: '1',
    liked: false,
    retweeted: false
  };
  posts.unshift(newPost);
  renderPosts();
}

// ===== GESTION TEXTEAREA =====
function updateComposeButton() {
  const textarea = document.getElementById('compose-text');
  const btn = textarea.closest('.compose-box').querySelector('.btn-chirp-sm');
  if (textarea.value.trim().length > 0) {
    btn.classList.add('active');
  } else {
    btn.classList.remove('active');
  }
}

function updateModalComposeButton() {
  const textarea = document.getElementById('modal-compose-text');
  const btn = textarea.closest('.modal-content').querySelector('.btn-chirp-sm');
  if (textarea.value.trim().length > 0) {
    btn.classList.add('active');
  } else {
    btn.classList.remove('active');
  }
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
  renderPosts();

  const composeText = document.getElementById('compose-text');
  if (composeText) {
    composeText.addEventListener('input', updateComposeButton);
  }

  const modalComposeText = document.getElementById('modal-compose-text');
  if (modalComposeText) {
    modalComposeText.addEventListener('input', updateModalComposeButton);
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeCompose();
    }
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });
});
