const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith('aria')) {
      node.setAttribute(key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`), value);
    } else {
      node[key] = value;
    }
  }
  node.append(...children);
  return node;
};

function renderProfile(profile) {
  if (!profile) return;

  if (profile.name) {
    document.title = profile.name;
    document.getElementById('profile-name').textContent = profile.name;
  }

  const avatar = document.getElementById('profile-avatar');
  if (profile.avatar) avatar.src = profile.avatar;
  if (profile.name) avatar.alt = `${profile.name} Logo`;

  const bioItems = (profile.bio || []).map((line) => el('li', { textContent: line }));
  document.getElementById('profile-bio').replaceChildren(...bioItems);
}

function renderSocials(socials = []) {
  const items = socials.map(({ name, ariaLabel, url, icon }) =>
    el(
      'a',
      { href: url, ariaLabel: ariaLabel || name },
      el('img', { src: icon, alt: name, className: 'w-7 h-7 invert' })
    )
  );
  document.getElementById('social-links').replaceChildren(...items);
}

function renderVideo(video) {
  const container = document.getElementById('video-container');
  if (!video?.url) {
    container.classList.add('hidden');
    return;
  }

  container.replaceChildren(
    el('iframe', {
      className: 'w-full h-full border-0',
      src: video.url,
      title: video.title || 'YouTube video',
      allowFullscreen: true,
    })
  );
}

function renderHighlights(highlights) {
  const container = document.getElementById('highlights-container');
  const items = highlights?.items || [];
  if (!items.length) {
    container.classList.add('hidden');
    return;
  }

  const btnClass =
    'w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition disabled:opacity-30 disabled:pointer-events-none';
  const prevBtn = el('button', { type: 'button', className: btnClass, ariaLabel: 'Previous highlight', textContent: '‹' });
  const nextBtn = el('button', { type: 'button', className: btnClass, ariaLabel: 'Next highlight', textContent: '›' });

  const header = el(
    'div',
    { className: 'flex items-center justify-between mb-3' },
    highlights.title
      ? el('h2', { className: 'text-xl font-bold text-white', textContent: highlights.title })
      : el('div'),
    el('div', { className: 'flex items-center space-x-2' }, prevBtn, nextBtn)
  );

  const cards = items.map(({ badge, emoji, title, subtitle, bgImage, url }) => {
    const tag = url ? 'a' : 'div';
    const cardClass =
      'w-[280px] shrink-0 snap-start rounded-2xl overflow-hidden border border-white/15 shadow-lg flex flex-col bg-[#1b162d]/85 backdrop-blur-sm transition' +
      (url ? ' hover:-translate-y-0.5 hover:border-white/30' : '');

    const topSection = el(
      'div',
      {
        className:
          'w-full shrink-0 relative overflow-hidden flex items-center justify-center bg-[#457489]' +
          (bgImage ? '' : ' aspect-[16/9]'),
      },
      ...(bgImage
        ? [el('img', { src: bgImage, alt: title, className: 'w-full aspect-[16/9] object-cover block' })]
        : []),
      ...(badge
        ? [
          el('span', {
            className:
              'absolute z-10 top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white bg-[#171226]/80',
            textContent: badge,
          }),
        ]
        : []),
      ...(!bgImage && emoji
        ? [el('span', { className: 'relative z-10 text-5xl select-none drop-shadow', textContent: emoji })]
        : [])
    );

    const bottomSection = el(
      'div',
      { className: 'p-4 flex-1 flex flex-col gap-1.5' },
      el('h3', { className: 'text-base font-bold text-white leading-snug', textContent: title }),
      subtitle
        ? el('p', { className: 'text-sm text-indigo-200/80 leading-relaxed line-clamp-2', textContent: subtitle })
        : ''
    );

    return el(tag, url ? { href: url, className: cardClass } : { className: cardClass }, topSection, bottomSection);
  });

  const track = el(
    'div',
    {
      className:
        'flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    },
    ...cards
  );

  const updateButtons = () => {
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };

  prevBtn.addEventListener('click', () => track.scrollBy({ left: -292, behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => track.scrollBy({ left: 292, behavior: 'smooth' }));
  track.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);

  container.replaceChildren(header, track);
  requestAnimationFrame(updateButtons);
}

function renderLinks(links = []) {
  const container = document.getElementById('main-links');
  const linkClass =
    'flex flex-row items-center justify-center bg-white/90 hover:bg-purple-200 text-black font-semibold py-4 px-6 rounded-xl shadow transition';

  const sections = Array.isArray(links)
    ? links.length && Array.isArray(links[0]?.items)
      ? links
      : [{ title: '', items: links }]
    : [links];

  const sectionEls = sections
    .filter((section) => section?.items?.length)
    .map(({ title, items }) => {
      const linkEls = items.map(({ title: label, alt, url, icon }) =>
        el(
          'a',
          { href: url, className: linkClass },
          el('img', { src: icon, alt: alt || label, className: 'w-10 h-10 rounded mr-3' }),
          el('span', { className: 'flex-1 text-center text-xl', textContent: label })
        )
      );

      const nav = el('nav', { className: 'flex flex-col space-y-3', ariaLabel: title || 'Main links' }, ...linkEls);
      return title
        ? el('div', {}, el('h2', { className: 'text-xl font-bold text-white mb-3', textContent: title }), nav)
        : nav;
    });

  container.replaceChildren(...sectionEls);
}

if (typeof BIO_DATA !== 'undefined') {
  renderProfile(BIO_DATA.profile);
  renderSocials(BIO_DATA.socials);
  renderVideo(BIO_DATA.video);
  renderHighlights(BIO_DATA.highlights);
  renderLinks(BIO_DATA.links);
}
