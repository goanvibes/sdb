const houses = [
  {
    name: 'ATTAVAR - Salesian Residence',
    location: 'Attavar',
    category: 'Salesian Community',
    ministry: 'Salesian Residence',
    description: 'A Salesian residence in Attavar, sharing in the province mission of faith, education and service to young people.',
    tags: ['Residence', 'Community', 'Pastoral'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Panjim',
    location: 'Panjim, Goa',
    category: 'Education',
    ministry: 'Campus and youth presence',
    description: 'A major Don Bosco presence in Panjim, connected with education, youth formation and Salesian family life.',
    tags: ['Education', 'Youth', 'Goa'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Don Bosco Provincial House Odxel',
    location: 'Odxel, Goa University P.O., Goa',
    category: 'Provincial House',
    ministry: 'Province coordination',
    description: 'The Provincial House coordinates the St. Joseph Vaz Province of Panjim and supports Salesian communities and commissions.',
    tags: ['INP', 'Leadership', 'Coordination'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Sulcorna',
    location: 'Sulcorna, Goa',
    category: 'Education',
    ministry: 'Education and community',
    description: 'A Salesian presence in Sulcorna, associated with the province network of education, agriculture and youth service.',
    tags: ['Education', 'Community', 'Goa'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Fatorda',
    location: 'Fatorda, Goa',
    category: 'Education',
    ministry: 'Higher and technical education',
    description: 'A Don Bosco presence in Fatorda, linked with the province’s commitment to higher learning and professional formation.',
    tags: ['College', 'Technical', 'Goa'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Pinguli',
    location: 'Pinguli',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian house in Pinguli, serving within the wider mission of accompaniment, faith and community care.',
    tags: ['Community', 'Mission', 'Youth'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Quepem',
    location: 'Quepem, Goa',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Don Bosco presence in Quepem, part of the province’s network of communities serving young people and families.',
    tags: ['Community', 'Goa', 'Youth'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Don Bosco Animation Centre, Benaulim',
    location: 'Benaulim, Goa',
    category: 'Formation',
    ministry: 'Animation and formation centre',
    description: 'An animation centre in Benaulim that supports formation, reflection, gatherings and province-level community life.',
    tags: ['Animation', 'Formation', 'Goa'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Tuem',
    location: 'Tuem, Goa',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian house in Tuem, sharing in the province’s pastoral and youth-centred mission.',
    tags: ['Community', 'Pastoral', 'Goa'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Don Bosco Academy, Sutgatti',
    location: 'Sutgatti, Karnataka',
    category: 'Education',
    ministry: 'Academy',
    description: 'A Don Bosco Academy in Sutgatti, serving the province’s educational and formative mission in Karnataka.',
    tags: ['Academy', 'Education', 'Karnataka'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Loutolim',
    location: 'Loutolim, Goa',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian presence in Loutolim, rooted in the province’s mission of faith, education and family spirit.',
    tags: ['Community', 'Goa', 'Pastoral'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Sirsi',
    location: 'Sirsi, Karnataka',
    category: 'Education',
    ministry: 'School and youth presence',
    description: 'A Don Bosco presence in Sirsi, active in school life, formation and celebrations that bring young people together.',
    tags: ['Education', 'Karnataka', 'Youth'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Don Bosco High School and Junior College, Oros',
    location: 'Oros, Maharashtra',
    category: 'Education',
    ministry: 'High school and junior college',
    description: 'A Don Bosco High School and Junior College in Oros, part of the province’s educational mission in Maharashtra.',
    tags: ['School', 'Junior College', 'Maharashtra'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Trasi',
    location: 'Trasi, Karnataka',
    category: 'Education',
    ministry: 'School and formation',
    description: 'A Don Bosco presence in Trasi, connected with school celebrations and teacher formation in the Salesian preventive system.',
    tags: ['School', 'Formation', 'Karnataka'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Parra',
    location: 'Parra, Goa',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian house in Parra, serving within the province’s community and youth mission.',
    tags: ['Community', 'Goa', 'Youth'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Honnihalli',
    location: 'Honnihalli, Karnataka',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian presence in Honnihalli, sharing in the wider mission of service and accompaniment.',
    tags: ['Community', 'Karnataka', 'Mission'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Kalmbet',
    location: 'Kalmbet',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian house in Kalmbet, part of the province network serving young people and local communities.',
    tags: ['Community', 'Mission', 'Youth'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Paliem',
    location: 'Paliem, Goa',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian presence in Paliem, sharing in the province’s pastoral, educational and community work.',
    tags: ['Community', 'Goa', 'Pastoral'],
    link: 'https://sdbpanjim.org/'
  },
  {
    name: 'Shirva',
    location: 'Shirva, Karnataka',
    category: 'Salesian Community',
    ministry: 'Local Salesian mission',
    description: 'A Salesian house in Shirva, part of the province mission across the Konkan region and neighbouring districts.',
    tags: ['Community', 'Karnataka', 'Mission'],
    link: 'https://sdbpanjim.org/'
  }
];

const events = [
  {
    title: 'World Environment Day Celebration and Fresher\'s Day Held at Don Bosco Sirsi',
    date: '10 Jun 2026',
    day: '10',
    month: 'Jun',
    house: 'Sirsi',
    category: 'Environment',
    summary: 'Don Bosco Sirsi marked care for creation alongside a warm welcome for new students.',
    details: 'A province highlight from Sirsi, bringing together ecological responsibility, school belonging and Salesian joy at the start of a new academic season.'
  },
  {
    title: 'Workshop on Artificial Intelligence for Effective Pastoral Ministry',
    date: '10 Jun 2026',
    day: '10',
    month: 'Jun',
    house: 'Social Communication Commission',
    category: 'Formation',
    summary: 'The Panjim–Konkan Province held a pastoral ministry workshop focused on responsible digital engagement.',
    details: 'Salesians gathered for a focused seminar on artificial intelligence and pastoral ministry across Goa, Karnataka and Maharashtra.'
  },
  {
    title: 'Walking with the Young: Educators Revisit Don Bosco’s Preventive System',
    date: '08 Jun 2026',
    day: '08',
    month: 'Jun',
    house: 'Don Bosco High School and Junior College, Oros',
    category: 'Education',
    summary: 'Educators reflected on Don Bosco’s preventive system and its relevance for young people today.',
    details: 'The highlight places educators at the centre of the Salesian mission: guiding students with reason, religion and loving-kindness.'
  },
  {
    title: 'Don Bosco School, Trasi Holds Grand Welcome for Students',
    date: '04 Jun 2026',
    day: '04',
    month: 'Jun',
    house: 'Trasi',
    category: 'Education',
    summary: 'Students were welcomed into a new academic year with warmth, order and Salesian family spirit.',
    details: 'A school highlight from Trasi, reflecting the province’s care for young people at the beginning of the academic journey.'
  },
  {
    title: 'Seminar for Teachers on Preventive System of Education Held at DB Trasi',
    date: '03 Jun 2026',
    day: '03',
    month: 'Jun',
    house: 'Trasi',
    category: 'Formation',
    summary: 'Teachers engaged with the preventive system as a living method of education and accompaniment.',
    details: 'The seminar strengthened Salesian pedagogy among educators, keeping Don Bosco’s way of presence alive in classrooms.'
  },
  {
    title: 'Feast of Mary Help of Christians Celebrated with Devotion at Don Bosco, Attavar',
    date: '20 May 2026',
    day: '20',
    month: 'May',
    house: 'ATTAVAR - Salesian Residence',
    category: 'Faith',
    summary: 'The community at Attavar celebrated Mary Help of Christians with devotion and gratitude.',
    details: 'A faith highlight from Attavar, joining prayer, community and the Salesian love for Mary Help of Christians.'
  },
  {
    title: 'Don Bosco Youth Paschers Reunion 2026',
    date: '20 May 2026',
    day: '20',
    month: 'May',
    house: 'Province of Panjim',
    category: 'Youth',
    summary: 'Young people and animators gathered in the spirit of friendship, memory and Salesian belonging.',
    details: 'A youth reunion that reflects the continuing bond between Don Bosco communities and the young people they accompany.'
  }
];

const houseGrid = document.getElementById('housesGrid');
const houseSearch = document.getElementById('houseSearch');
const houseFilters = document.getElementById('houseFilters');
const eventFilters = document.getElementById('eventFilters');
const eventsGrid = document.getElementById('eventsGrid');
const featuredEvent = document.getElementById('featuredEvent');
const modal = document.getElementById('detailModal');
const modalPanel = modal?.querySelector('.modal-panel');
const modalContent = document.getElementById('modalContent');
let activeHouseFilter = 'All';
let activeEventFilter = 'All';
let lastFocusedElement = null;

function unique(items) {
  return ['All', ...new Set(items)];
}

function createFilterButtons(container, filters, activeValue, onClick) {
  container.innerHTML = '';
  filters.forEach(filter => {
    const button = document.createElement('button');
    button.className = `filter-btn${filter === activeValue ? ' active' : ''}`;
    button.type = 'button';
    button.textContent = filter;
    button.setAttribute('aria-pressed', String(filter === activeValue));
    button.addEventListener('click', () => onClick(filter));
    container.appendChild(button);
  });
}

function renderHouses() {
  const query = houseSearch.value.trim().toLowerCase();
  const filtered = houses.filter(house => {
    const matchesFilter = activeHouseFilter === 'All' || house.category === activeHouseFilter;
    const haystack = `${house.name} ${house.location} ${house.category} ${house.ministry} ${house.tags.join(' ')}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  houseGrid.innerHTML = '';
  if (!filtered.length) {
    houseGrid.innerHTML = '<div class="empty-state">No houses match the current search. Try another location, house name or ministry.</div>';
    return;
  }

  filtered.forEach((house, index) => {
    const card = document.createElement('article');
    card.className = 'house-card reveal in-view';
    card.style.setProperty('--x', `${34 + (index % 4) * 12}%`);
    card.style.setProperty('--y', `${32 + (index % 3) * 14}%`);
    card.innerHTML = `
      <div class="house-visual" aria-hidden="true"></div>
      <div class="house-content">
        <div class="house-meta">
          <span class="house-location">${house.location}</span>
          <span class="house-type">${house.category}</span>
        </div>
        <h3>${house.name}</h3>
        <p>${house.description}</p>
        <div class="house-tags">${house.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
        <button class="card-action" type="button" data-house-index="${houses.indexOf(house)}">View details <span>→</span></button>
      </div>
    `;
    houseGrid.appendChild(card);
  });
}

function renderEvents() {
  const filtered = events.filter(event => activeEventFilter === 'All' || event.category === activeEventFilter);
  const first = filtered[0] || events[0];

  featuredEvent.innerHTML = `
    <div class="featured-art" aria-hidden="true"><div class="featured-date"><small>${first.month}</small>${first.day}</div></div>
    <div class="featured-content">
      <span class="event-tag">${first.category} · ${first.house}</span>
      <h3>${first.title}</h3>
      <p>${first.summary}</p>
      <button class="card-action" type="button" data-event-index="${events.indexOf(first)}">Read highlight <span>→</span></button>
    </div>
  `;

  eventsGrid.innerHTML = '';
  filtered.slice(1).forEach(event => {
    const card = document.createElement('article');
    card.className = 'event-card reveal in-view';
    card.innerHTML = `
      <time datetime="${event.date}">${event.date}</time>
      <h3>${event.title}</h3>
      <p>${event.summary}</p>
      <footer><span>${event.house}</span><button type="button" data-event-index="${events.indexOf(event)}">Details</button></footer>
    `;
    eventsGrid.appendChild(card);
  });
}

function openModal(content) {
  if (!modal || !modalContent) return;
  lastFocusedElement = document.activeElement;
  modalContent.innerHTML = content;
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => modalPanel?.focus());
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
}

function showHouseDetails(index) {
  const house = houses[index];
  if (!house) return;
  openModal(`
    <div class="modal-visual" aria-hidden="true"></div>
    <span class="event-tag">${house.category}</span>
    <h2 id="modalTitle">${house.name}</h2>
    <p>${house.description}</p>
    <div class="modal-details">
      <span><strong>Location</strong>${house.location}</span>
      <span><strong>Ministry</strong>${house.ministry}</span>
      <span><strong>Province</strong>St. Joseph Vaz Province</span>
    </div>
    <p>The house belongs to the Salesian Province of Panjim–Konkan and shares in the province’s mission to accompany young people through education, faith, community and service.</p>
    <a class="btn primary" href="${house.link}" target="_blank" rel="noopener" style="margin-top:22px">Open Province Website</a>
  `);
}

function showEventDetails(index) {
  const event = events[index];
  if (!event) return;
  openModal(`
    <div class="modal-visual" aria-hidden="true"></div>
    <span class="event-tag">${event.category} · ${event.date}</span>
    <h2 id="modalTitle">${event.title}</h2>
    <p>${event.details}</p>
    <div class="modal-details">
      <span><strong>Date</strong>${event.date}</span>
      <span><strong>House / Location</strong>${event.house}</span>
      <span><strong>Category</strong>${event.category}</span>
    </div>
    <a class="btn primary" href="https://sdbpanjim.org/media" target="_blank" rel="noopener" style="margin-top:22px">Open News & Media</a>
  `);
}

function initCounters() {
  const stats = document.querySelectorAll('[data-count]');
  const formatter = new Intl.NumberFormat('en-IN');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.dataset.done) return;
      entry.target.dataset.done = 'true';
      const target = Number(entry.target.dataset.count);
      const start = performance.now();
      const duration = 1300;
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(target * eased);
        entry.target.textContent = target >= 100000 ? `${Math.floor(value / 1000)}K+` : `${formatter.format(value)}${target < 100 ? '+' : ''}`;
        if (progress < 1) requestAnimationFrame(tick);
        else entry.target.textContent = target >= 100000 ? `${Math.floor(target / 1000)}K+` : `${formatter.format(target)}${target < 100 ? '+' : ''}`;
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.35 });
  stats.forEach(stat => observer.observe(stat));
}

function initReveal() {
  const items = document.querySelectorAll('.reveal:not(.in-view)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  items.forEach(item => observer.observe(item));
}

function updateProgress() {
  const progressBar = document.getElementById('progressBar');
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scrollTop / height) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

function initNavigation() {
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navAnchors.map(anchor => document.querySelector(anchor.getAttribute('href'))).filter(Boolean);

  const closeMenu = () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navAnchors.forEach(anchor => anchor.addEventListener('click', closeMenu));

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    updateProgress();
    let current = sections[0]?.id;
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 140) current = section.id;
    });
    navAnchors.forEach(anchor => anchor.classList.toggle('active', anchor.getAttribute('href') === `#${current}`));
    document.getElementById('backTop').classList.toggle('show', window.scrollY > 680);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initGallery() {
  document.getElementById('galleryGrid')?.addEventListener('click', event => {
    const tile = event.target.closest('.gallery-tile');
    if (!tile) return;
    const title = tile.dataset.title || 'Province moment';
    openModal(`
      <div class="modal-visual" aria-hidden="true"></div>
      <span class="event-tag">Gallery</span>
      <h2 id="modalTitle">${title}</h2>
      <p>Prayer, school life, youth leadership, outreach and family spirit give the province its living memory.</p>
      <div class="modal-details">
        <span><strong>Theme</strong>${title}</span>
        <span><strong>Life</strong>Youth and community</span>
        <span><strong>Spirit</strong>Salesian joy</span>
      </div>
    `);
  });
}

function initForm() {
  document.getElementById('inquiryForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = encodeURIComponent(data.get('name'));
    const email = encodeURIComponent(data.get('email'));
    const subject = encodeURIComponent(`Website inquiry: ${data.get('subject')}`);
    const message = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nSubject: ${data.get('subject')}\n\n${data.get('message')}`);
    window.location.href = `mailto:inpprovincial@gmail.com?subject=${subject}&body=${message}`;
  });
}

function initBackToTop() {
  document.getElementById('backTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initModalControls() {
  document.addEventListener('click', event => {
    const houseButton = event.target.closest('[data-house-index]');
    const eventButton = event.target.closest('[data-event-index]');
    const closeButton = event.target.closest('[data-close-modal]');
    if (houseButton) showHouseDetails(Number(houseButton.dataset.houseIndex));
    if (eventButton) showEventDetails(Number(eventButton.dataset.eventIndex));
    if (closeButton) closeModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function renderHouseFilters() {
  createFilterButtons(houseFilters, unique(houses.map(house => house.category)), activeHouseFilter, filter => {
    activeHouseFilter = filter;
    renderHouses();
    renderHouseFilters();
  });
}

function renderEventFilters() {
  createFilterButtons(eventFilters, unique(events.map(event => event.category)), activeEventFilter, filter => {
    activeEventFilter = filter;
    renderEvents();
    renderEventFilters();
  });
}

function boot() {
  renderHouseFilters();
  renderEventFilters();
  houseSearch.addEventListener('input', renderHouses);
  renderHouses();
  renderEvents();
  initNavigation();
  initCounters();
  initReveal();
  initGallery();
  initForm();
  initBackToTop();
  initModalControls();

  window.addEventListener('load', () => {
    document.getElementById('loader')?.classList.add('hide');
  });
  setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 900);
}

boot();
