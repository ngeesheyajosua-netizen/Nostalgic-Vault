document.addEventListener('DOMContentLoaded', () => {
  const yearInput = document.getElementById('yearInput');
  const exploreBtn = document.getElementById('exploreBtn');
  const changeYearBtn = document.getElementById('changeYearBtn');
  const yearSelector = document.getElementById('yearSelector');
  const vaultContent = document.getElementById('vaultContent');
  const loadingOverlay = document.getElementById('loadingOverlay');
  const quickYearBtns = document.querySelectorAll('.quick-year');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const categorySections = document.querySelectorAll('.category-section');

  let currentYear = null;
  let particlesCreated = false;

  createParticles();

  yearInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      exploreYear();
    }
  });

  exploreBtn.addEventListener('click', exploreYear);

  changeYearBtn.addEventListener('click', () => {
    vaultContent.style.display = 'none';
    yearSelector.style.display = 'flex';
    changeYearBtn.style.display = 'none';
    yearInput.value = '';
    yearInput.focus();
  });

  quickYearBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      yearInput.value = btn.dataset.year;
      exploreYear();
    });
  });

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterCategory(tab.dataset.category);
    });
  });

  function exploreYear() {
    const year = parseInt(yearInput.value);

    if (!year || year < 1960 || year > 2024) {
      yearInput.classList.add('error');
      showError('Please enter a year between 1960 and 2024');
      return;
    }

    if (!historicalData[year]) {
      showError(`Sorry, we don't have data for ${year}. Try: ${availableYears.join(', ')}`);
      return;
    }

    loadingOverlay.classList.add('active');

    setTimeout(() => {
      currentYear = year;
      renderYearContent(year);
      loadingOverlay.classList.remove('active');
      yearSelector.style.display = 'none';
      vaultContent.style.display = 'block';
      changeYearBtn.style.display = 'flex';
      window.scrollTo(0, 0);
    }, 1500);
  }

  function renderYearContent(year) {
    const data = historicalData[year];

    document.getElementById('displayYear').textContent = year;
    document.getElementById('yearSlogan').textContent = data.slogan;
    document.getElementById('vibeBadge').textContent = `Vibe: ${data.vibe}`;

    renderCards('moviesGrid', data.movies, 'movie');
    renderCards('songsGrid', data.songs, 'song');
    renderCards('techGrid', data.tech, 'tech');
    renderCards('sportsGrid', data.sports, 'sport');
    renderCards('fashionGrid', data.fashion, 'fashion');
    renderCards('eventsGrid', data.events, 'event');

    resetActiveTab();

    setTimeout(() => {
      categorySections.forEach(section => {
        section.classList.add('visible');
      });
    }, 100);
  }

  function renderCards(gridId, items, type) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';

    items.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = `card card-${type}`;
      card.style.animationDelay = `${index * 0.08}s`;

      let content = '';

      switch(type) {
        case 'movie':
          content = `
            <div class="card-top">
              <span class="movie-rank">${index + 1}</span>
              <span class="movie-title">${item.title}</span>
            </div>
            <p class="card-description">${item.description}</p>
          `;
          break;
        case 'song':
          content = `
            <div class="song-info">
              <div class="music-icon">&#9835;</div>
              <div>
                <div class="song-title">${item.title}</div>
                <div class="song-artist">${item.artist}</div>
              </div>
            </div>
            <p class="card-description">${item.description}</p>
          `;
          break;
        case 'tech':
          content = `
            <div class="tech-name">${item.name}</div>
            <p class="card-description">${item.description}</p>
          `;
          break;
        case 'sport':
          content = `
            <div class="sport-event">${item.event}</div>
            <p class="card-description">${item.detail}</p>
          `;
          break;
        case 'fashion':
          content = `
            <div class="fashion-trend">${item.trend}</div>
            <p class="card-description">${item.description}</p>
          `;
          break;
        case 'event':
          content = `
            <div class="event-name">${item.event}</div>
            <p class="card-description">${item.description}</p>
          `;
          break;
      }

      card.innerHTML = content;
      grid.appendChild(card);
    });
  }

  function filterCategory(category) {
    categorySections.forEach(section => {
      if (category === 'all') {
        section.classList.remove('hidden');
        setTimeout(() => section.classList.add('visible'), 50);
      } else if (section.dataset.section === category) {
        section.classList.remove('hidden');
        setTimeout(() => section.classList.add('visible'), 50);
      } else {
        section.classList.add('hidden');
        section.classList.remove('visible');
      }
    });
  }

  function resetActiveTab() {
    categoryTabs.forEach(tab => {
      tab.classList.remove('active');
      if (tab.dataset.category === 'all') {
        tab.classList.add('active');
      }
    });
  }

  function showError(message) {
    const existing = document.querySelector('.error-message');
    if (existing) existing.remove();

    const error = document.createElement('p');
    error.className = 'error-message show';
    error.textContent = message;
    yearInput.parentNode.appendChild(error);

    yearInput.style.borderColor = 'var(--accent-secondary)';
    yearInput.style.boxShadow = '0 0 20px rgba(255,107,157,0.3)';

    setTimeout(() => {
      error.classList.remove('show');
      yearInput.style.borderColor = '';
      yearInput.style.boxShadow = '';
    }, 4000);
  }

  function createParticles() {
    if (particlesCreated) return;
    particlesCreated = true;

    const container = document.createElement('div');
    container.className = 'particles';
    document.body.appendChild(container);

    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = (Math.random() * 3 + 1) + 'px';
      particle.style.height = particle.style.width;

      const colors = ['var(--accent-primary)', 'var(--accent-secondary)', 'var(--accent-tertiary)', 'var(--accent-warm)'];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];

      container.appendChild(particle);
    }
  }

  yearInput.focus();
});
