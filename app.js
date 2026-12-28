const $ = selector => document.querySelector(selector);
const book = 'https://www.phorest.com/salon/rootedsalonutah/book/services';
const links = {
  book,
  brooklyn: book + '?staffId=BCnWPRJnQhrTd5fWYvfjiw',
  care: 'https://harlosalon.com/',
  merch: 'https://rootedsalon.square.site/s/shop',
  ig: 'https://www.instagram.com/rootedsalondraper/',
  hair: 'https://www.instagram.com/hairbybrooklynb_/',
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

const services = {
  'Cut & style': [['Haircut','$50–84'],['Child cut','$39–67'],['Blowout','$50–68'],['Perm','$97–187']],
  Color: [['All-over color','$148–187+'],['Face-framing highlights','$121–160+'],['Partial highlight','$160–198+'],['Full highlight/balayage','$187–286+'],['Grey coverage','']],
  Extensions: [['Extensions','Complimentary consultation']],
  Bridal: [['Bridal','']]
};
filters('#services', ['All services', ...Object.keys(services)], label => {
  const rows = services[label] || Object.values(services).flat();
  $('#services .grid').innerHTML = rows.map(([name,price]) =>
    `<div>${name}<span>${price || '<a href="tel:+18013492535">Call for pricing</a>'}</span></div>`).join('');
});

const specialties = ['Lived-in blondes','Bright blondes','Dimensional color','Extensions'];
const stylists = [
  {name:'Stefanie'}, {name:'Chantelle'}, {name:'Heather'}, {name:'Annie'},
  {name:'Berklee'}, {name:'Maggie'},
  {name:'Brooklyn', booking:'brooklyn', handle:'@hairbybrooklynb_', specialties}
];
$('#team .grid').innerHTML = stylists.map(({name, booking = 'book', handle, specialties = []}) => `
  <article><div class="initial">${name[0]}</div>${name}
  ${handle ? `<p><a data-link="hair">${handle}</a><br>${specialties.join(' · ')}</p>` : ''}
  <a data-link="${booking}">Book with ${name}</a></article>`).join('');
filters('#team',['All stylists',...specialties],label => {
  const all = label === 'All stylists';
  const matches = [];
  [...$('#team .grid').children].forEach((card,i) => {
    const stylist = stylists[i];
    card.hidden = !all && !stylist.specialties?.includes(label);
    if (!card.hidden) matches.push(stylist.name);
  });
  $('#team p').textContent = all ? '' : label + ' — ' + matches.join(', ');
});
filters('#gifts',['$50','$100','$150','$200'],amount => {
  $('#gifts .btn').textContent = `Call to buy a ${amount} gift card`;
});

const modal = $('dialog');
['Chocolate waves','Bright blonde bob','Copper layers','Bridal updo'].forEach((alt,i) => {
  const tile = document.createElement('button');
  tile.innerHTML = `<img loading="lazy" src="assets/look${i}.webp" alt="${alt}">`;
  tile.onclick = () => {
    $('dialog img').src = tile.firstChild.src;
    $('dialog img').alt = alt;
    modal.showModal();
  };
  $('#gallery .grid').append(tile);
});
$('dialog button').onclick = () => modal.close();
modal.onclick = event => { if (event.target === modal) modal.close(); };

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
