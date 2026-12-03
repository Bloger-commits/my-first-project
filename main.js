// ==========================================================================
// MY FIRST BLOG — CORE CLIENT JAVASCRIPT (MULTI-PAGE READY)
// Features: Dynamic rendering, URL parameter handling, instant search,
//           category filtering, sorting, modal reading view, likes system,
//           theme switcher, mobile drawer, smooth navigation, and toast alerts.
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Application State & URL Parameter Detection
  // ------------------------------------------------------------------------
  const urlParams = new URLSearchParams(window.location.search);
  const initialCat = urlParams.get('cat') || 'All';
  const initialSearch = urlParams.get('s') || '';

  const state = {
    category: initialCat,
    searchQuery: initialSearch,
    sortBy: 'newest',
    likedPostIds: new Set(JSON.parse(localStorage.getItem('my_blog_likes') || '[]')),
    activePostId: null
  };

  // ------------------------------------------------------------------------
  // 2. DOM Elements Cache
  // ------------------------------------------------------------------------
  const elements = {
    html: document.documentElement,
    body: document.body,
    themeToggleBtn: document.getElementById('theme-toggle'),
    searchTriggerBtn: document.getElementById('search-trigger-btn'),
    searchInput: document.getElementById('search-input'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    sortSelect: document.getElementById('sort-select'),
    categoryPills: document.getElementById('category-pills'),
    resultsCount: document.getElementById('results-count'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    blogGrid: document.getElementById('blog-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    hamburgerBtn: document.getElementById('hamburger-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    desktopNavLinks: document.querySelectorAll('.nav-link'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),
    footerCatLinks: document.querySelectorAll('.footer-cat-link'),
    currentYearSpan: document.getElementById('current-year'),
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    contactForm: document.getElementById('contact-form'),
    toastContainer: document.getElementById('toast-container'),
    
    // Modal Reader Elements
    modal: document.getElementById('article-modal'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalBottomCloseBtn: document.getElementById('modal-bottom-close-btn'),
    modalImage: document.getElementById('modal-image'),
    modalCategory: document.getElementById('modal-category'),
    modalDate: document.getElementById('modal-date'),
    modalReadTime: document.getElementById('modal-read-time'),
    modalTitle: document.getElementById('modal-title'),
    modalAuthorAvatar: document.getElementById('modal-author-avatar'),
    modalAuthorName: document.getElementById('modal-author-name'),
    modalAuthorRole: document.getElementById('modal-author-role'),
    modalContent: document.getElementById('modal-content'),
    modalLikeBtn: document.getElementById('modal-like-btn'),
    modalLikeCount: document.getElementById('modal-like-count'),
    modalShareBtn: document.getElementById('modal-share-btn')
  };

  // Set current year in footer dynamically
  if (elements.currentYearSpan) {
    elements.currentYearSpan.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------------------------
  // 3. Theme Toggle & Persistence (Light / Dark Mode)
  // ------------------------------------------------------------------------
  function initTheme() {
    const savedTheme = localStorage.getItem('my_blog_theme');
    if (savedTheme) {
      elements.html.setAttribute('data-theme', savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      elements.html.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
  }

  function toggleTheme() {
    const currentTheme = elements.html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    elements.html.setAttribute('data-theme', newTheme);
    localStorage.setItem('my_blog_theme', newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info');
  }

  if (elements.themeToggleBtn) {
    elements.themeToggleBtn.addEventListener('click', toggleTheme);
  }
  initTheme();

  // ------------------------------------------------------------------------
  // 4. Toast Notification Utility (Available Globally)
  // ------------------------------------------------------------------------
  window.showToast = function(message, type = 'success') {
    if (!elements.toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;

    toast.innerHTML = `${icon}<span>${message}</span>`;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3200);
  };

  // ------------------------------------------------------------------------
  // 5. Active Navigation Link Syncing
  // ------------------------------------------------------------------------
  function syncActiveNavLinks() {
    const currentPath = window.location.pathname.toLowerCase();
    const isHome = currentPath.endsWith('index.html') || currentPath === '/' || currentPath.endsWith('/') || (!currentPath.includes('blog.html') && !currentPath.includes('about.html') && !currentPath.includes('contact.html'));
    const isBlog = currentPath.includes('blog.html');
    const isAbout = currentPath.includes('about.html');
    const isContact = currentPath.includes('contact.html');

    const updateNavGroup = (links) => {
      links.forEach(link => {
        const href = (link.getAttribute('href') || '').toLowerCase();
        link.classList.remove('active');
        if (isBlog && href.includes('blog.html')) link.classList.add('active');
        else if (isAbout && href.includes('about.html')) link.classList.add('active');
        else if (isContact && href.includes('contact.html')) link.classList.add('active');
        else if (isHome && (href.includes('index.html') || href === '#home' || href === '#')) link.classList.add('active');
      });
    };

    updateNavGroup(elements.desktopNavLinks);
    updateNavGroup(elements.mobileNavLinks);
  }
  syncActiveNavLinks();

  // ------------------------------------------------------------------------
  // 6. Category Pills Generation & Selection (if present on page)
  // ------------------------------------------------------------------------
  function renderCategoryPills() {
    if (!elements.categoryPills || typeof blogPosts === 'undefined') return;
    
    const counts = typeof getCategoryCounts === 'function' ? getCategoryCounts() : { All: blogPosts.length };
    const categories = ['All', 'Technology', 'Web Design', 'Tutorials', 'Career', 'Lifestyle'];

    elements.categoryPills.innerHTML = categories.map(cat => {
      const count = counts[cat] || 0;
      const isActive = state.category.toLowerCase() === cat.toLowerCase() ? 'active' : '';
      return `
        <button 
          type="button" 
          class="category-pill ${isActive}" 
          data-category="${cat}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
        >
          <span>${cat}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');

    // Attach click events
    elements.categoryPills.querySelectorAll('.category-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const selected = pill.getAttribute('data-category');
        setCategory(selected);
      });
    });
  }

  function setCategory(categoryName) {
    state.category = categoryName;
    renderCategoryPills();
    renderBlogGrid();
  }

  // ------------------------------------------------------------------------
  // 7. Filtering & Sorting Logic
  // ------------------------------------------------------------------------
  function getFilteredAndSortedPosts() {
    if (typeof blogPosts === 'undefined') return [];
    let posts = [...blogPosts];

    // Filter by category
    if (state.category && state.category.toLowerCase() !== 'all') {
      posts = posts.filter(post => post.category.toLowerCase() === state.category.toLowerCase());
    }

    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      posts = posts.filter(post => {
        const titleMatch = post.title.toLowerCase().includes(query);
        const summaryMatch = post.summary.toLowerCase().includes(query);
        const categoryMatch = post.category.toLowerCase().includes(query);
        const tagMatch = post.tags && post.tags.some(tag => tag.toLowerCase().includes(query));
        const authorMatch = post.author && post.author.name.toLowerCase().includes(query);
        return titleMatch || summaryMatch || categoryMatch || tagMatch || authorMatch;
      });
    }

    // Sort posts
    posts.sort((a, b) => {
      switch (state.sortBy) {
        case 'newest':
          return new Date(b.rawDate) - new Date(a.rawDate);
        case 'oldest':
          return new Date(a.rawDate) - new Date(b.rawDate);
        case 'popular':
          return (b.likes + (state.likedPostIds.has(b.id) ? 1 : 0)) - 
                 (a.likes + (state.likedPostIds.has(a.id) ? 1 : 0));
        case 'quickest':
          const readA = parseInt(a.readTime, 10) || 0;
          const readB = parseInt(b.readTime, 10) || 0;
          return readA - readB;
        default:
          return 0;
      }
    });

    return posts;
  }

  function getCategoryClass(category) {
    const slug = category.toLowerCase().replace(/\s+/g, '-');
    return `badge-${slug}`;
  }

  // ------------------------------------------------------------------------
  // 8. Render Blog Grid (if present on page)
  // ------------------------------------------------------------------------
  function renderBlogGrid() {
    if (!elements.blogGrid || typeof blogPosts === 'undefined') return;

    const posts = getFilteredAndSortedPosts();

    // Update results counter & reset button
    if (elements.resultsCount) {
      const isFiltered = state.category.toLowerCase() !== 'all' || state.searchQuery.length > 0;
      if (isFiltered) {
        elements.resultsCount.textContent = `Found ${posts.length} article${posts.length === 1 ? '' : 's'} ${state.category.toLowerCase() !== 'all' ? `in "${state.category}"` : ''} ${state.searchQuery ? `matching "${state.searchQuery}"` : ''}`;
        if (elements.resetFiltersBtn) elements.resetFiltersBtn.classList.add('visible');
      } else {
        elements.resultsCount.textContent = `Showing all ${posts.length} articles`;
        if (elements.resetFiltersBtn) elements.resetFiltersBtn.classList.remove('visible');
      }
    }

    // Toggle Empty State
    if (posts.length === 0) {
      elements.blogGrid.innerHTML = '';
      if (elements.emptyState) elements.emptyState.classList.add('visible');
      return;
    } else {
      if (elements.emptyState) elements.emptyState.classList.remove('visible');
    }

    // Build Cards HTML
    elements.blogGrid.innerHTML = posts.map(post => {
      const isLiked = state.likedPostIds.has(post.id);
      const totalLikes = post.likes + (isLiked ? 1 : 0);
      const categoryClass = getCategoryClass(post.category);

      return `
        <article class="blog-card" data-id="${post.id}">
          <div class="card-image-wrap" role="button" tabindex="0" aria-label="Read ${post.title}">
            <img 
              src="${post.image}" 
              alt="${post.title}" 
              class="card-image"
              loading="lazy"
              onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'"
            >
            <span class="card-badge ${categoryClass}">${post.category}</span>
          </div>

          <div class="card-content">
            <div class="card-meta">
              <time datetime="${post.rawDate}">${post.date}</time>
              <span class="card-meta-dot" aria-hidden="true"></span>
              <span>${post.readTime}</span>
            </div>

            <h3 class="card-title">
              <a href="javascript:void(0)" class="card-title-link" data-id="${post.id}">${post.title}</a>
            </h3>

            <p class="card-summary">${post.summary}</p>

            <div class="card-tags">
              ${(post.tags || []).map(t => `<span class="card-tag">#${t}</span>`).join('')}
            </div>

            <div class="card-footer">
              <div class="card-author">
                <img src="${post.author.avatar}" alt="${post.author.name}" class="author-avatar" loading="lazy">
                <span class="author-name">${post.author.name}</span>
              </div>

              <div class="card-actions">
                <button 
                  type="button" 
                  class="like-btn ${isLiked ? 'liked' : ''}" 
                  data-like-id="${post.id}"
                  aria-label="Like article, currently ${totalLikes} likes"
                >
                  <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  <span>${totalLikes}</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    attachCardEventListeners();
  }

  // ------------------------------------------------------------------------
  // 9. Event Listeners for Cards (Likes, Open Reader)
  // ------------------------------------------------------------------------
  function attachCardEventListeners() {
    if (!elements.blogGrid) return;

    elements.blogGrid.querySelectorAll('.card-image-wrap, .card-title-link').forEach(el => {
      el.addEventListener('click', (e) => {
        const card = e.target.closest('.blog-card');
        if (card) {
          const id = parseInt(card.getAttribute('data-id'), 10);
          openArticleModal(id);
        }
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const card = e.target.closest('.blog-card');
          if (card) {
            const id = parseInt(card.getAttribute('data-id'), 10);
            openArticleModal(id);
          }
        }
      });
    });

    elements.blogGrid.querySelectorAll('.like-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = parseInt(btn.getAttribute('data-like-id'), 10);
        toggleLike(id);
      });
    });
  }

  // ------------------------------------------------------------------------
  // 10. Like System (Persistence + Reactive UI)
  // ------------------------------------------------------------------------
  function toggleLike(postId) {
    if (state.likedPostIds.has(postId)) {
      state.likedPostIds.delete(postId);
      showToast('Removed from liked articles', 'info');
    } else {
      state.likedPostIds.add(postId);
      showToast('Article liked! Thank you for the support ❤️', 'success');
    }

    localStorage.setItem('my_blog_likes', JSON.stringify([...state.likedPostIds]));

    renderBlogGrid();

    if (state.activePostId === postId) {
      updateModalLikeUI(postId);
    }
  }

  function updateModalLikeUI(postId) {
    if (!elements.modalLikeBtn || !elements.modalLikeCount || typeof blogPosts === 'undefined') return;
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    const isLiked = state.likedPostIds.has(postId);
    const totalLikes = post.likes + (isLiked ? 1 : 0);

    elements.modalLikeBtn.classList.toggle('liked', isLiked);
    elements.modalLikeCount.textContent = totalLikes;
  }

  // ------------------------------------------------------------------------
  // 11. Article Reader Modal
  // ------------------------------------------------------------------------
  function openArticleModal(postId) {
    if (!elements.modal || typeof blogPosts === 'undefined') return;
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    state.activePostId = postId;

    if (elements.modalImage) {
      elements.modalImage.src = post.image;
      elements.modalImage.alt = post.title;
    }
    if (elements.modalCategory) {
      elements.modalCategory.textContent = post.category;
      elements.modalCategory.className = `card-badge ${getCategoryClass(post.category)}`;
    }
    if (elements.modalDate) elements.modalDate.textContent = post.date;
    if (elements.modalReadTime) elements.modalReadTime.textContent = post.readTime;
    if (elements.modalTitle) elements.modalTitle.textContent = post.title;
    if (elements.modalAuthorAvatar) {
      elements.modalAuthorAvatar.src = post.author.avatar;
      elements.modalAuthorAvatar.alt = post.author.name;
    }
    if (elements.modalAuthorName) elements.modalAuthorName.textContent = post.author.name;
    if (elements.modalAuthorRole) elements.modalAuthorRole.textContent = post.author.role;
    if (elements.modalContent) elements.modalContent.innerHTML = post.content;

    updateModalLikeUI(postId);

    elements.modal.classList.add('open');
    elements.modal.setAttribute('aria-hidden', 'false');
    elements.body.classList.add('modal-open');
    if (elements.modalCloseBtn) elements.modalCloseBtn.focus();
  }

  function closeArticleModal() {
    if (!elements.modal) return;
    elements.modal.classList.remove('open');
    elements.modal.setAttribute('aria-hidden', 'true');
    elements.body.classList.remove('modal-open');
    state.activePostId = null;
  }

  if (elements.modalCloseBtn) elements.modalCloseBtn.addEventListener('click', closeArticleModal);
  if (elements.modalBottomCloseBtn) elements.modalBottomCloseBtn.addEventListener('click', closeArticleModal);

  if (elements.modal) {
    elements.modal.addEventListener('click', (e) => {
      if (e.target === elements.modal) {
        closeArticleModal();
      }
    });
  }

  if (elements.modalLikeBtn) {
    elements.modalLikeBtn.addEventListener('click', () => {
      if (state.activePostId) {
        toggleLike(state.activePostId);
      }
    });
  }

  if (elements.modalShareBtn) {
    elements.modalShareBtn.addEventListener('click', () => {
      const shareUrl = window.location.origin + window.location.pathname.replace(/[^\/]*$/, 'blog.html');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          showToast('Article link copied to clipboard! 📋', 'success');
        }).catch(() => {
          showToast('Article ready to share: ' + shareUrl, 'info');
        });
      } else {
        showToast('Article ready to share: ' + shareUrl, 'info');
      }
    });
  }

  // ------------------------------------------------------------------------
  // 12. Search & Sort Event Listeners (Multi-page intelligent routing)
  // ------------------------------------------------------------------------
  if (elements.searchInput) {
    // If URL contained ?s=..., set it in input
    if (initialSearch) {
      elements.searchInput.value = initialSearch;
      if (elements.searchClearBtn) elements.searchClearBtn.classList.add('visible');
    }

    let searchTimeout = null;
    elements.searchInput.addEventListener('input', (e) => {
      const value = e.target.value.trim();
      if (elements.searchClearBtn) elements.searchClearBtn.classList.toggle('visible', value.length > 0);

      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        state.searchQuery = value;
        renderBlogGrid();
      }, 180);
    });
  }

  if (elements.searchClearBtn && elements.searchInput) {
    elements.searchClearBtn.addEventListener('click', () => {
      elements.searchInput.value = '';
      elements.searchClearBtn.classList.remove('visible');
      state.searchQuery = '';
      renderBlogGrid();
      elements.searchInput.focus();
    });
  }

  if (elements.sortSelect) {
    elements.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderBlogGrid();
    });
  }

  function resetAllFilters() {
    state.category = 'All';
    state.searchQuery = '';
    if (elements.searchInput) {
      elements.searchInput.value = '';
      if (elements.searchClearBtn) elements.searchClearBtn.classList.remove('visible');
    }
    state.sortBy = 'newest';
    if (elements.sortSelect) elements.sortSelect.value = 'newest';
    renderCategoryPills();
    renderBlogGrid();
    showToast('Filters reset to default', 'info');
  }

  if (elements.resetFiltersBtn) elements.resetFiltersBtn.addEventListener('click', resetAllFilters);
  if (elements.emptyResetBtn) elements.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Focus Search button: if input is on this page, scroll & focus; otherwise navigate to blog.html?focus=search
  if (elements.searchTriggerBtn) {
    elements.searchTriggerBtn.addEventListener('click', () => {
      if (elements.searchInput) {
        elements.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => elements.searchInput.focus(), 300);
      } else {
        window.location.href = 'blog.html?focus=search';
      }
    });
  }

  // Keyboard shortcut: Press '/' or 'Ctrl+K'
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elements.modal && elements.modal.classList.contains('open')) {
      closeArticleModal();
      return;
    }

    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
    if (!isTyping) {
      if (e.key === '/' || (e.ctrlKey && e.key === 'k') || (e.metaKey && e.key === 'k')) {
        e.preventDefault();
        if (elements.searchInput) {
          elements.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            elements.searchInput.focus();
            elements.searchInput.select();
          }, 300);
        } else {
          window.location.href = 'blog.html?focus=search';
        }
      }
    }
  });

  // If page was loaded with ?focus=search, auto-focus input
  if (urlParams.get('focus') === 'search' && elements.searchInput) {
    setTimeout(() => {
      elements.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      elements.searchInput.focus();
    }, 400);
  }

  // Footer category links: if blog grid is on this page, filter directly; else link works normally
  elements.footerCatLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (elements.blogGrid) {
        e.preventDefault();
        const cat = link.getAttribute('data-cat');
        if (cat) {
          setCategory(cat);
          const blogTarget = document.getElementById('blog') || elements.blogGrid;
          blogTarget.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ------------------------------------------------------------------------
  // 13. Mobile Drawer Navigation
  // ------------------------------------------------------------------------
  function toggleMobileDrawer() {
    if (!elements.mobileDrawer || !elements.hamburgerBtn) return;
    const isOpen = elements.mobileDrawer.classList.contains('open');
    elements.mobileDrawer.classList.toggle('open', !isOpen);
    elements.hamburgerBtn.classList.toggle('active', !isOpen);
    elements.hamburgerBtn.setAttribute('aria-expanded', !isOpen);
    elements.mobileDrawer.setAttribute('aria-hidden', isOpen);
  }

  if (elements.hamburgerBtn) {
    elements.hamburgerBtn.addEventListener('click', toggleMobileDrawer);
  }

  elements.mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (elements.mobileDrawer && elements.mobileDrawer.classList.contains('open')) {
        toggleMobileDrawer();
      }
    });
  });

  // ------------------------------------------------------------------------
  // 14. Interactive Form Submissions (Newsletter & Contact)
  // ------------------------------------------------------------------------
  if (elements.newsletterForm) {
    elements.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = elements.newsletterEmail ? elements.newsletterEmail.value.trim() : '';
      if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address.', 'info');
        return;
      }
      showToast(`Welcome aboard! Confirmation sent to ${email} 🚀`, 'success');
      elements.newsletterForm.reset();
    });
  }

  if (elements.contactForm) {
    elements.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('contact-name');
      const emailEl = document.getElementById('contact-email');
      const messageEl = document.getElementById('contact-message');

      const name = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      const message = messageEl ? messageEl.value.trim() : '';

      if (!name || !email || !message) {
        showToast('Please complete all required fields.', 'info');
        return;
      }

      showToast(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
      elements.contactForm.reset();
    });
  }

  // ------------------------------------------------------------------------
  // 15. Initial Execution (Safe on any page)
  // ------------------------------------------------------------------------
  renderCategoryPills();
  renderBlogGrid();
});
