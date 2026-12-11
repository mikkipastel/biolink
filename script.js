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

function renderLinks(links = []) {
  const linkClass =
    'flex flex-row items-center justify-center bg-white/90 hover:bg-purple-200 text-black font-semibold py-4 px-6 rounded-xl shadow transition';

  const items = links.map(({ title, alt, url, icon }) =>
    el(
      'a',
      { href: url, className: linkClass },
      el('img', { src: icon, alt: alt || title, className: 'w-10 h-10 rounded mr-3' }),
      el('span', { className: 'flex-1 text-center text-xl', textContent: title })
    )
  );
  document.getElementById('main-links').replaceChildren(...items);
}

if (typeof BIO_DATA !== 'undefined') {
  renderProfile(BIO_DATA.profile);
  renderSocials(BIO_DATA.socials);
  renderVideo(BIO_DATA.video);
  renderLinks(BIO_DATA.links);
}
