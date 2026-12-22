'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);

// Native dialogs provide focus trapping and Escape handling.
$('#menu').onclick = () => $('#drawer').showModal();
$('#search').onclick = () => $('#finder').showModal();
all('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target.closest('a,button:not([value])')) dialog.close();
  });
});
$('#query').oninput = event => {
  const query = event.target.value.trim().toLowerCase();
  let count = 0;
  all('#results a').forEach(link => {
    link.hidden = !link.textContent.toLowerCase().includes(query);
    if (!link.hidden) count++;
  });
  $('#empty').hidden = count > 0;
};

// News categories
all('.tabs button').forEach(button => {
  button.onclick = () => {
    all('.tabs button').forEach(item => item.setAttribute('aria-pressed', item === button));
    all('[data-category]').forEach(card => {
      card.hidden = !!button.value && card.dataset.category !== button.value;
    });
  };
});

// Manual slideshow, no automatic motion
const slides = [['hero','Turquoise sports car on a sunset boulevard'],['1','Coastal skyline and causeway'],['2','Drifting under neon lights']];
let current = 0;
all('.controls button').forEach(button => {
  button.onclick = () => {
    current = (current + Number(button.value) + slides.length) % slides.length;
    const [name,description] = slides[current];
    $('.hero img').src = 'img/' + name + '.webp';
    $('.hero img').alt = description;
    $('.controls span').textContent = '0' + (current + 1);
    $('.controls i').style.setProperty('--progress', (current + 1) * 100 / slides.length + '%');
  };
});

// Album lightbox with arrow-key navigation
const photos = all('.photo');
if (photos.length) {
  const viewer = $('#viewer');
  let index = 0;
  function showPhoto(next) {
    index = (next + photos.length) % photos.length;
    const crop = photos[index].firstElementChild.cloneNode(true);
    const image = crop.querySelector('img');
    image.loading = 'eager';
    $('#frame').replaceChildren(crop);
    $('#viewer span').textContent = (index + 1) + ' / ' + photos.length + ' · ' + image.alt;
  }
  photos.forEach((button, i) => {
    button.onclick = () => { showPhoto(i); viewer.showModal(); };
  });
  all('#viewer button[value]').forEach(button => {
    button.onclick = () => showPhoto(index + Number(button.value));
  });
  viewer.onkeydown = event => {
    if (event.key === 'ArrowRight') showPhoto(index + 1);
    if (event.key === 'ArrowLeft') showPhoto(index - 1);
  };
}
