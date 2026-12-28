const $ = selector => document.querySelector(selector);
// Leave the layout usable if the salon's photo host is unavailable.
document.querySelectorAll('.portrait img, #bio img').forEach(img => {
  const hidePhoto = () => { (img.closest('.portrait') || img).hidden = true; };
  img.addEventListener('error', hidePhoto);
  if (img.complete && !img.naturalWidth) hidePhoto();
});

const book = 'https://www.phorest.com/salon/rootedsalonutah/book/services';
const links = {
  book,
  care: 'https://harlosalon.com/',
  merch: 'https://rootedsalon.square.site/s/shop',
  ig: 'https://www.instagram.com/rootedsalondraper/',
  map: 'https://www.google.com/maps/dir/?api=1&destination=541+E+12300+S+Ste+C+Draper+UT+84020'
};

function filters(section, labels, render) {
  const group = $(section + ' .filters');
  labels.forEach(label => {
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = () => {
      for (const sibling of group.children) sibling.setAttribute('aria-pressed', sibling === button);
      render(label);
    };
    group.append(button);
  });
  group.firstChild.click();
}

filters('#gifts',['$50','$100','$150','$200'],amount => {
  $('#gifts .btn').textContent = `Call to buy a ${amount} gift card`;
});

document.querySelectorAll('[data-link]').forEach(a => {
  a.href = links[a.dataset.link];
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
});

const menu = $('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
  menu.textContent = open ? '×' : '☰';
}
document.addEventListener('click',event => toggleMenu(event.target === menu && !$('#nav').classList.contains('open')));
document.addEventListener('keydown',event => { if(event.key === 'Escape') toggleMenu(false); });

const modes = document.querySelectorAll('.switch button');
function setMode(bio) {
  $('#home').hidden = $('footer').hidden = bio;
  $('#bio').hidden = !bio;
  document.body.classList.toggle('links',bio);
  modes.forEach((button,i) => button.setAttribute('aria-pressed', Boolean(i) === bio));
}
modes.forEach((button,i) => button.onclick = () => {
  setMode(Boolean(i));
  history.replaceState(null,'',i ? '#bio' : '#home');
  window.scrollTo({top:0,behavior:'instant'});
});
document.querySelectorAll('a[href^="#"]').forEach(a => a.onclick = () => setMode(false));
window.addEventListener('hashchange',() => setMode(location.hash === '#bio'));
setMode(location.hash === '#bio');

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}));
document.querySelectorAll('section').forEach(section => observer.observe(section));
