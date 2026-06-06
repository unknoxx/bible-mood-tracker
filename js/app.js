'use strict';

/* ─── State ─────────────────────────────────────────────────────── */
let selectedMoods = new Set();
let currentVerse = null;
let usedVerses = {};
let intensityValue = 5;
let mistralKey = '';
let mistralModel = 'mistral-small-latest';
let activeTheme = 'sanctuary'; // 'sanctuary' (dark) or 'linen' (light)
let deferredPrompt = null;

/* ─── UI Groups Configuration ────────────────────────────────────── */
const MOOD_GROUPS = [
  {
    title: "Restless or Anxious",
    description: "Feeling worried, stressed, overwhelmed, or questioning.",
    categories: ['anxiety', 'doubt', 'anger']
  },
  {
    title: "Sorrowful or Weary",
    description: "Feeling sad, lonely, exhausted, or holding regrets.",
    categories: ['grief', 'lonely', 'weary', 'guilt']
  },
  {
    title: "Quiet or Grateful",
    description: "Feeling peaceful, hopeful, content, or thankful.",
    categories: ['peace', 'hope', 'gratitude']
  }
];

/* ─── Init ──────────────────────────────────────────────────────── */
function init() {
  loadSettings();
  applyTheme(activeTheme);
  renderMoodGroups();
  setupIntensitySlider();
  setupScrollReveal();
  renderJournal();
  setupSettingsDismissFallback();
  setupThemeToggle();
  setupJournalFilters();
  setupJournalSearch();
  registerServiceWorker();
  listenForInstallPrompt();
}

/* ─── Theme Management ──────────────────────────────────────────── */
function loadSettings() {
  mistralKey = localStorage.getItem('selah_mistral_key') || '';
  mistralModel = localStorage.getItem('selah_mistral_model') || 'mistral-small-latest';
  activeTheme = localStorage.getItem('selah_theme') || 'sanctuary';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('selah_theme', theme);
  activeTheme = theme;
  
  // Update browser status/navigation bar theme color dynamically for native PWA blending
  const metaThemeColor = document.getElementById('theme-meta-color');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', theme === 'linen' ? '#faf7f2' : '#0e120f');
  }
  
  // Update theme toggle buttons if they exist
  const icon = document.querySelector('.theme-toggle svg');
  if (icon) {
    if (theme === 'linen') {
      icon.innerHTML = '<path d="M12 3v1M12 20v1M4.22 4.22l.7.7M18.36 18.36l.7.7M1 12h1M20 12h1M5.64 18.36l-.7.7M19.07 4.22l-.7.7M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>'; // Sun
    } else {
      icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'; // Moon
    }
  }
}

function setupThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const nextTheme = activeTheme === 'sanctuary' ? 'linen' : 'sanctuary';
    applyTheme(nextTheme);
    showToast(`Switched to ${nextTheme === 'linen' ? 'Linen' : 'Sanctuary'} theme`);
  });
}

/* ─── Settings Modal Logic ──────────────────────────────────────── */
function openSettings() {
  const dialog = document.getElementById('settings-modal');
  document.getElementById('mistral-api-key').value = mistralKey;
  document.getElementById('mistral-model').value = mistralModel;
  dialog.showModal();
}

function closeSettings() {
  const dialog = document.getElementById('settings-modal');
  dialog.close();
}

function saveSettings() {
  mistralKey = document.getElementById('mistral-api-key').value.trim();
  mistralModel = document.getElementById('mistral-model').value;
  
  localStorage.setItem('selah_mistral_key', mistralKey);
  localStorage.setItem('selah_mistral_model', mistralModel);
  
  closeSettings();
  showToast('Settings saved ✦');
}

function setupSettingsDismissFallback() {
  const dialog = document.getElementById('settings-modal');
  if (!dialog) return;

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (isDialogContent) return;
      dialog.close();
    });
  }
}

/* ─── Render Categorized Mood Tags ──────────────────────────────── */
function renderMoodGroups() {
  const container = document.getElementById('mood-groups-container');
  if (!container) return;
  container.innerHTML = '';

  MOOD_GROUPS.forEach((group) => {
    const groupEl = document.createElement('div');
    groupEl.className = 'mood-group-card';
    
    // Header
    const headerEl = document.createElement('div');
    headerEl.className = 'mood-group-header';
    headerEl.innerHTML = `
      <h3 class="mood-group-title">${group.title}</h3>
      <p class="mood-group-desc">${group.description}</p>
    `;
    groupEl.appendChild(headerEl);

    // Tags Container
    const tagsGrid = document.createElement('div');
    tagsGrid.className = 'tags-grid';

    // Get all moods that belong to categories in this group
    const groupMoods = ALL_MOODS.filter(mood => group.categories.includes(mood.cat));

    groupMoods.forEach((mood) => {
      const btn = document.createElement('button');
      btn.className = 'mood-tag';
      btn.textContent = mood.label;
      btn.dataset.id = mood.id;
      btn.dataset.cat = mood.cat;
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('role', 'checkbox');
      btn.setAttribute('aria-label', `${mood.label} - select this feeling`);

      btn.addEventListener('click', () => toggleMood(mood.id, btn));
      tagsGrid.appendChild(btn);
    });

    groupEl.appendChild(tagsGrid);
    container.appendChild(groupEl);
  });
}

function toggleMood(id, btn) {
  if (selectedMoods.has(id)) {
    selectedMoods.delete(id);
    btn.classList.remove('selected');
    btn.setAttribute('aria-pressed', 'false');
  } else {
    selectedMoods.add(id);
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
  }
}

/* ─── Intensity Slider ──────────────────────────────────────────── */
const INTENSITY_LABELS = {
  1: 'Very heavy to carry',
  2: 'Quite heavy',
  3: 'Heavy but manageable',
  4: 'A bit heavy',
  5: 'Somewhere in the middle',
  6: 'Slightly lighter',
  7: 'Feeling lighter',
  8: 'Fairly light',
  9: 'Bright and peaceful',
  10: 'Very light and calm'
};

function setupIntensitySlider() {
  const slider = document.getElementById('intensity');
  const display = document.getElementById('intensity-label-display');
  if (!slider || !display) return;

  slider.addEventListener('input', () => {
    intensityValue = parseInt(slider.value);
    display.textContent = INTENSITY_LABELS[intensityValue] || 'Somewhere in between';
    slider.setAttribute('aria-valuenow', intensityValue);
  });
}

/* ─── Determine Category from Inputs ───────────────────────────── */
function determineCategoryFromText(text) {
  if (!text.trim()) return null;
  const lower = text.toLowerCase();
  let bestCat = null;
  let bestScore = 0;

  for (const [cat, data] of Object.entries(VERSE_DB)) {
    let score = 0;
    for (const kw of data.keywords) {
      if (lower.includes(kw)) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestCat = cat;
    }
  }

  return bestScore > 0 ? bestCat : null;
}

function determineCategoryFromTags() {
  if (selectedMoods.size === 0) return null;

  const catCounts = {};
  for (const id of selectedMoods) {
    const mood = ALL_MOODS.find(m => m.id === id);
    if (mood) {
      catCounts[mood.cat] = (catCounts[mood.cat] || 0) + 1;
    }
  }

  return Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
}

/* ─── Find Verse & Selah Pause ─────────────────────────────────── */
function findVerse(another = false) {
  // If no moods are selected and no text is written, prompt the user
  const text = document.getElementById('mood-text').value.trim();
  if (selectedMoods.size === 0 && !text) {
    showToast("Please write a thought or select a mood tag first.");
    return;
  }

  // Hide any existing verse card during the transition
  document.getElementById('verse-section').classList.remove('visible');

  // Trigger the meditative breathing pause
  triggerSelahPause(() => {
    if (mistralKey) {
      findVerseAI(text, another);
    } else {
      findVerseLocal(text, another);
    }
  });
}

/* ─── Meditative Breathing Screen ────────────────────────────────── */
function triggerSelahPause(callback) {
  const overlay = document.getElementById('selah-overlay');
  const overlayText = document.getElementById('selah-breathing-text');
  const breatheCircle = document.getElementById('selah-breathing-circle');
  
  if (!overlay) {
    // If element is missing, execute immediately
    callback();
    return;
  }

  // Reset overlay state and show it
  overlay.style.display = 'flex';
  overlay.classList.add('visible');
  breatheCircle.className = 'breathing-circle'; // Reset animations
  
  // Phase 1: Breathe In (0s - 2s)
  overlayText.textContent = "Breathe in slowly...";
  breatheCircle.classList.add('inhale');

  // Phase 2: Breathe Out (2s - 4s)
  setTimeout(() => {
    overlayText.textContent = "Let it go, and rest...";
    breatheCircle.classList.remove('inhale');
    breatheCircle.classList.add('exhale');
  }, 2000);

  // Phase 3: Reveal Scripture (4s)
  setTimeout(() => {
    overlay.classList.remove('visible');
    setTimeout(() => {
      overlay.style.display = 'none';
      callback();
    }, 400); // Wait for fade out animation
  }, 4200);
}

/* ─── AI Find Verse (Mistral) ───────────────────────────────────── */
async function findVerseAI(text, another = false) {
  try {
    const moodsArray = [...selectedMoods];
    const prompt = `You are a comforting spiritual companion. The user is feeling: ${moodsArray.join(', ') || 'unspecified moods'}.
Their personal description of their state is: "${text || 'No description provided'}".
On a scale of 1 (heavy/dark) to 10 (light/bright), their emotional weight is: ${intensityValue}.

Find an encouraging and comforting Bible verse (quoting from ESV, NIV, or other standard translations) that meets them exactly in this state. Provide a customized 2-3 sentence reflection that is deeply comforting, personalized to their specific issue (e.g. if they mention specific feelings like "lust", "grief", "doubt", etc., address them with compassion and wisdom, without judgment).

Return ONLY a JSON object matching this structure:
{
  "verse": "The full scripture text.",
  "reference": "Book Chapter:Verse (Translation)",
  "reflection": "Your personalized 2-3 sentence reflection.",
  "categoryLabel": "A short, fitting category name (1-3 words, e.g. 'Self-Control', 'Peace in Loss', 'Hope')",
  "categoryColor": "A hex color code suitable for this mood category (e.g., '#8b6dcf' for anxiety, '#d4a853' for gratitude, '#c4788a' for temptation/anger)"
}`;

    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mistralKey}`
      },
      body: JSON.stringify({
        model: mistralModel,
        messages: [
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = JSON.parse(data.choices[0].message.content);
    
    currentVerse = {
      text: aiResponse.verse,
      ref: aiResponse.reference,
      reflection: aiResponse.reflection,
      category: 'ai_generated',
      catLabel: aiResponse.categoryLabel,
      catColor: aiResponse.categoryColor
    };
    
    showVerseCard(currentVerse, another);
  } catch (err) {
    console.error(err);
    showToast('Mistral API error. Falling back to local database.');
    findVerseLocal(text, another);
  }
}

/* ─── Local Find Verse (Fallback) ────────────────────────────────── */
function findVerseLocal(text, another = false) {
  const tagCat  = determineCategoryFromTags();
  const textCat = determineCategoryFromText(text);

  let category = tagCat || textCat;
  if (!category) {
    const cats = Object.keys(VERSE_DB);
    category = cats[Math.floor(Math.random() * cats.length)];
  }

  const catData = VERSE_DB[category];
  if (!catData) return;

  // Filter verses by intensity compatibility
  const validVerses = catData.verses.filter(v => {
    const [lo, hi] = v.intensity;
    return intensityValue >= lo && intensityValue <= hi;
  });

  const pool = validVerses.length > 0 ? validVerses : catData.verses;

  if (!usedVerses[category]) usedVerses[category] = new Set();
  const allIndices = pool.map((_, i) => i).filter(i => !usedVerses[category]?.has(i));
  const pickIndex = allIndices.length > 0
    ? allIndices[Math.floor(Math.random() * allIndices.length)]
    : Math.floor(Math.random() * pool.length);

  const verse = pool[pickIndex >= 0 ? pickIndex : 0];
  usedVerses[category].add(pickIndex);
  if (usedVerses[category].size >= pool.length) usedVerses[category].clear();

  // Pick category color dynamically based on theme properties
  let catColor = catData.color; 
  if (catColor.startsWith('var(')) {
    // Keep variable
  } else {
    catColor = catData.color;
  }

  currentVerse = { ...verse, category, catLabel: catData.label, catColor: catColor };

  showVerseCard(currentVerse, another);
}

/* ─── Show Verse Card ───────────────────────────────────────────── */
function showVerseCard(verse, animate = true) {
  const section = document.getElementById('verse-section');
  const card    = document.getElementById('verse-card');

  document.getElementById('verse-badge-text').textContent = verse.catLabel;
  document.getElementById('verse-text').textContent = verse.text;
  document.getElementById('verse-ref').textContent = verse.ref;
  document.getElementById('verse-reflection').textContent = verse.reflection;

  // Style badge
  const badge = document.getElementById('verse-badge');
  badge.style.color = verse.catColor;
  badge.style.borderColor = verse.catColor.includes('var(') ? 'rgba(var(--accent-color-rgb), 0.3)' : verse.catColor + '55';
  badge.style.background = verse.catColor.includes('var(') ? 'rgba(var(--accent-color-rgb), 0.08)' : verse.catColor + '18';

  // Apply custom CSS variable for category accent coloring
  card.style.setProperty('--card-accent-color', verse.catColor);

  // Update glow color
  const glow = card.querySelector('.verse-glow');
  if (glow) {
    glow.style.background = `radial-gradient(circle, ${verse.catColor.includes('var(') ? 'var(--glow-gold)' : verse.catColor + '20'}, transparent 70%)`;
  }

  // Reset save button state
  const saveBtn = document.getElementById('save-btn');
  saveBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17,21 17,13 7,13 7,21"/><polyline points="7,3 7,8 15,8"/></svg>Save to Journal`;
  saveBtn.disabled = false;

  // Reveal Section
  section.style.display = 'block';
  if (animate) {
    section.classList.remove('visible');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        section.classList.add('visible');
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  } else {
    section.classList.add('visible');
  }
}

/* ─── Share/Copy Feature ───────────────────────────────────────── */
function copyVerseToClipboard() {
  if (!currentVerse) return;
  
  const textToCopy = `"${currentVerse.text}"\n— ${currentVerse.ref}\n\nReflection: ${currentVerse.reflection}\n\nShared from Selah — A Bible Mood Journal`;
  
  navigator.clipboard.writeText(textToCopy)
    .then(() => showToast('Copied reflection to clipboard!'))
    .catch(() => showToast('Failed to copy. Please try again.'));
}

/* ─── Save to Journal ───────────────────────────────────────────── */
function saveToJournal() {
  if (!currentVerse) return;

  const journal = getJournal();
  
  // Make sure we capture current mood tags labels
  const selectedLabels = Array.from(selectedMoods).map(id => {
    const mood = ALL_MOODS.find(m => m.id === id);
    return mood ? mood.label : id;
  });

  const entry = {
    id: Date.now(),
    moods: selectedLabels,
    text: document.getElementById('mood-text').value,
    intensity: intensityValue,
    verse: currentVerse.text,
    ref: currentVerse.ref,
    category: currentVerse.category,
    catLabel: currentVerse.catLabel,
    catColor: currentVerse.catColor,
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  };

  journal.unshift(entry);
  saveJournal(journal);
  showToast('Saved to your journal ✦');
  
  // Refresh journal view if active
  renderJournal();

  // Mark button as saved briefly
  const btn = document.getElementById('save-btn');
  btn.textContent = '✓ Saved';
  btn.disabled = true;
}

/* ─── Journal Persistence ───────────────────────────────────────── */
function getJournal() {
  try {
    return JSON.parse(localStorage.getItem('selah_journal') || '[]');
  } catch { return []; }
}

function saveJournal(entries) {
  localStorage.setItem('selah_journal', JSON.stringify(entries));
}

/* ─── Journal Page Filters & Search ───────────────────────────────── */
let selectedFilterCategory = 'all';
let searchQuery = '';

function setupJournalFilters() {
  const filterWrap = document.getElementById('journal-filters');
  if (!filterWrap) return;
  filterWrap.innerHTML = '';

  // "All" filter button
  const allBtn = document.createElement('button');
  allBtn.className = 'filter-btn active';
  allBtn.textContent = 'All Reflections';
  allBtn.addEventListener('click', () => filterJournal('all', allBtn));
  filterWrap.appendChild(allBtn);

  // Dynamic filter buttons based on VERSE_DB categories + AI Generated
  const categories = new Set();
  const journal = getJournal();
  
  journal.forEach(entry => {
    if (entry.catLabel) categories.add(entry.catLabel);
  });

  categories.forEach(catLabel => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.textContent = catLabel;
    btn.addEventListener('click', () => filterJournal(catLabel, btn));
    filterWrap.appendChild(btn);
  });
}

function filterJournal(category, clickedBtn) {
  selectedFilterCategory = category;
  
  // Update UI active buttons
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  clickedBtn.classList.add('active');
  
  renderJournal();
}

function setupJournalSearch() {
  const searchInput = document.getElementById('journal-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderJournal();
  });
}

/* ─── Render Journal ────────────────────────────────────────────── */
function renderJournal() {
  const grid = document.getElementById('journal-grid');
  if (!grid) return;

  const journal = getJournal();
  grid.innerHTML = '';

  // Filter journal list based on current active filters & search terms
  const filtered = journal.filter(entry => {
    // 1. Category Filter
    const matchesCategory = selectedFilterCategory === 'all' || entry.catLabel === selectedFilterCategory;
    
    // 2. Search Query (matches text, verse, reference or mood tags)
    const matchesSearch = !searchQuery || 
      entry.verse.toLowerCase().includes(searchQuery) ||
      entry.ref.toLowerCase().includes(searchQuery) ||
      (entry.text && entry.text.toLowerCase().includes(searchQuery)) ||
      entry.moods.some(mood => mood.toLowerCase().includes(searchQuery));

    return matchesCategory && matchesSearch;
  });

  // Update Stats dashboard
  updateJournalStats(journal, filtered.length);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="journal-empty" role="listitem">
        <p>No journal reflections found matching your criteria.</p>
        <p class="journal-empty-subtitle">Write about how you feel on the Explore tab to capture a new moment.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((entry, idx) => {
    const el = document.createElement('div');
    el.className = 'journal-card';
    el.style.setProperty('--card-accent-color', entry.catColor || '#d4a853');
    el.style.animationDelay = `${idx * 0.05}s`;
    el.setAttribute('role', 'listitem');

    // Mood chips HTML
    const moodChipsHTML = entry.moods && entry.moods.length > 0
      ? `<div class="journal-card-moods">
           ${entry.moods.map(m => `<span class="journal-mood-chip">${m}</span>`).join('')}
         </div>`
      : `<span class="journal-mood-chip">${entry.catLabel || 'Reflection'}</span>`;

    // Reflection content
    const userNotesHTML = entry.text
      ? `<div class="journal-card-notes">
           <span class="notes-label">Your thought:</span>
           <p class="notes-content">"${entry.text}"</p>
         </div>`
      : '';

    el.innerHTML = `
      <div class="journal-card-header">
        ${moodChipsHTML}
        <span class="journal-card-date">${entry.date}</span>
      </div>
      <blockquote class="journal-card-verse">
        <span class="quote-mark">“</span>
        <p class="verse-body">${entry.verse}</p>
        <cite class="verse-source">— ${entry.ref}</cite>
      </blockquote>
      ${userNotesHTML}
      <div class="journal-card-actions">
        <button class="journal-action-btn delete" onclick="deleteEntry(${entry.id})" aria-label="Delete this journal entry">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          Delete
        </button>
      </div>
    `;

    grid.appendChild(el);
  });
}

function updateJournalStats(allEntries, filteredCount) {
  const statsTotal = document.getElementById('stats-total-reflections');
  const statsDominant = document.getElementById('stats-dominant-mood');
  
  if (!statsTotal) return;

  statsTotal.textContent = allEntries.length;

  if (allEntries.length === 0) {
    if (statsDominant) statsDominant.textContent = 'None yet';
    return;
  }

  // Calculate dominant category label
  const categoriesCount = {};
  allEntries.forEach(entry => {
    if (entry.catLabel) {
      categoriesCount[entry.catLabel] = (categoriesCount[entry.catLabel] || 0) + 1;
    }
  });

  const sortedCats = Object.entries(categoriesCount).sort((a, b) => b[1] - a[1]);
  const dominant = sortedCats[0]?.[0] || 'Reflecting';
  
  if (statsDominant) {
    statsDominant.textContent = dominant;
  }
}

function deleteEntry(id) {
  let journal = getJournal();
  journal = journal.filter(e => e.id !== id);
  saveJournal(journal);
  setupJournalFilters(); // Rebuild filters in case categories changed
  renderJournal();
  showToast('Entry removed from journal');
}

/* ─── Navigation ────────────────────────────────────────────────── */
function showSection(id) {
  // Check if browser supports View Transitions API
  if (document.startViewTransition) {
    document.startViewTransition(() => updateNavigationState(id));
  } else {
    updateNavigationState(id);
  }
}

function updateNavigationState(id) {
  document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
  if (id === 'explore-page') {
    document.getElementById('nav-explore').classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (id === 'journal-page') {
    document.getElementById('nav-journal').classList.add('active');
    setupJournalFilters();
    renderJournal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* ─── Hero CTA ──────────────────────────────────────────────────── */
function scrollToExplore() {
  document.getElementById('explore').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─── Toast ─────────────────────────────────────────────────────── */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ─── Scroll Reveal ─────────────────────────────────────────────── */
function setupScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ─── Keyboard Listeners ────────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  // Ctrl + Enter inside textarea submit
  if (e.key === 'Enter' && e.ctrlKey && document.activeElement.id === 'mood-text') {
    findVerse();
  }
});

/* ─── PWA Installation & Service Worker registration ────────────── */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then((reg) => console.log('Service Worker registered. Scope:', reg.scope))
        .catch((err) => console.warn('Service Worker registration failed:', err));
    });
  }
}

function listenForInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById('install-app-btn');
    if (btn) btn.style.display = 'inline-flex';
  });

  window.addEventListener('appinstalled', (e) => {
    deferredPrompt = null;
    const btn = document.getElementById('install-app-btn');
    if (btn) btn.style.display = 'none';
    showToast('Selah successfully added to your home screen! ✦');
  });
}

function installPWA() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then((choiceResult) => {
    if (choiceResult.outcome === 'accepted') {
      console.log('User accepted PWA installation');
    } else {
      console.log('User dismissed PWA installation');
    }
    deferredPrompt = null;
    const btn = document.getElementById('install-app-btn');
    if (btn) btn.style.display = 'none';
  });
}

/* ─── Boot ──────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', init);
