const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const heart = iconButton.querySelector('.like-icon');
  const label = likeButton.querySelector('.button__text');

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));
    label.textContent = isLiked ? 'Unlike' : 'Like';
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
