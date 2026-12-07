/* ============================================================
   DARRSSY — Helper de navigation rapide des examens (CC1 / CC2 / CC3)
   Changez `periodeActive` ci-dessous selon la période scolaire :
   'cc1' | 'cc2' | 'cc3' | 'regional' | 'national' | null
   ============================================================ */
(function (global) {
  const EXAM_CONFIG = {
    periodeActive: 'cc2'
  };

  const STORAGE_NIVEAU_KEY = 'darrssy-exam-niveau';

  const I18N = {
    fr: {
      bannerTag: 'PÉRIODE ACTUELLE',
      bannerTitle: {
        cc1: 'Contrôles Continus N°1 (CC1)',
        cc2: 'Contrôles Continus N°2 (CC2)',
        cc3: 'Contrôles Continus N°3 (CC3)',
        regional: 'Examens Régionaux',
        national: 'Examens Nationaux'
      },
      bannerDesc: 'Accès direct aux sujets et corrigés pour préparer votre évaluation.',
      btnFocus: 'Voir uniquement',
      btnShowAll: 'Tout afficher',
      all: 'Tous',
      cc1: 'CC1',
      cc2: 'CC2',
      cc3: 'CC3',
      cc4: 'CC4',
      regional: 'Régionaux',
      national: 'Nationaux',
      nowBadge: 'En cours'
    },
    ar: {
      bannerTag: 'الفترة الحالية',
      bannerTitle: {
        cc1: 'الفروض المحروسة رقم 1 (CC1)',
        cc2: 'الفروض المحروسة رقم 2 (CC2)',
        cc3: 'الفروض المحروسة رقم 3 (CC3)',
        regional: 'الامتحانات الجهوية',
        national: 'الامتحانات الوطنية'
      },
      bannerDesc: 'وصول مباشر إلى المواضيع والتصحيحات للاستعداد للفرض.',
      btnFocus: 'عرض فقط',
      btnShowAll: 'عرض الكل',
      all: 'الكل',
      cc1: 'الفرض 1',
      cc2: 'الفرض 2',
      cc3: 'الفرض 3',
      cc4: 'الفرض 4',
      regional: 'الجهوي',
      national: 'الوطني',
      nowBadge: 'حاليًا'
    }
  };

  function injectStyles() {
    if (document.getElementById('darrssy-examens-helper-css')) return;
    const style = document.createElement('style');
    style.id = 'darrssy-examens-helper-css';
    style.textContent = `
      .darrssy-period-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        flex-wrap: wrap;
        background: linear-gradient(120deg, #16213e 0%, #1d3557 58%, #2a9d8f 100%);
        color: #fffdf7;
        border: 2px solid #16213e;
        border-radius: 8px;
        padding: 14px 18px;
        margin-bottom: 18px;
        box-shadow: 5px 5px 0 rgba(22, 33, 62, 0.12);
      }
      .darrssy-period-banner--svt {
        background: linear-gradient(120deg, #0b1817 0%, #153632 58%, #2a9d8f 100%);
      }
      .darrssy-period-info {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .darrssy-period-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        width: fit-content;
        background: #e8a33d;
        color: #16213e;
        font-family: 'JetBrains Mono', 'Tajawal', monospace;
        font-size: 0.72rem;
        font-weight: 800;
        padding: 3px 10px;
        border-radius: 4px;
        letter-spacing: 0.5px;
      }
      .darrssy-period-info strong {
        font-size: 1.06rem;
        line-height: 1.3;
      }
      .darrssy-period-info small {
        font-size: 0.82rem;
        opacity: 0.88;
      }
      .darrssy-period-btn {
        background: #fffdf7;
        color: #16213e;
        border: 2px solid #fffdf7;
        border-radius: 6px;
        padding: 10px 16px;
        font-family: inherit;
        font-size: 0.86rem;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: all 0.2s ease;
        white-space: nowrap;
      }
      .darrssy-period-btn:hover {
        background: #e8a33d;
        border-color: #e8a33d;
        transform: translateY(-2px);
      }
      .darrssy-period-btn.active {
        background: #e8a33d;
        border-color: #e8a33d;
      }
      .darrssy-quick-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 22px;
      }
      .darrssy-quick-pill {
        background: #fffdf7;
        color: #16213e;
        border: 2px solid #d9d2bb;
        border-radius: 999px;
        padding: 7px 14px;
        font-family: inherit;
        font-size: 0.84rem;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: all 0.18s ease;
      }
      .darrssy-quick-pill:hover {
        border-color: #2a9d8f;
        transform: translateY(-1px);
      }
      .darrssy-quick-pill.active {
        background: #16213e;
        color: #fffdf7;
        border-color: #16213e;
        box-shadow: 3px 3px 0 #e8a33d;
      }
      .darrssy-quick-pill.is-period {
        border-color: #e8a33d;
      }
      .darrssy-quick-pill .pill-count {
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.74rem;
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(22, 33, 62, 0.08);
      }
      .darrssy-quick-pill.active .pill-count {
        background: rgba(255, 255, 255, 0.2);
        color: #fffdf7;
      }
      .darrssy-cc-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: rgba(232, 163, 61, 0.18);
        border: 1px solid #e8a33d;
        color: #8c5508;
        font-family: 'JetBrains Mono', 'Tajawal', monospace;
        font-size: 0.72rem;
        font-weight: 800;
        padding: 2px 8px;
        border-radius: 4px;
      }
      .darrssy-cc-badge.is-now {
        background: #e8a33d;
        color: #16213e;
      }
      @media (max-width: 600px) {
        .darrssy-period-banner { padding: 12px 14px; }
        .darrssy-period-btn { width: 100%; justify-content: center; }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Détecte la sous-catégorie d'un examen/contrôle ('cc1', 'cc2', 'cc3', 'cc4', 'regional', 'national', ou 'autre').
   */
  function detecterSousTypeExamen(item) {
    if (!item) return 'autre';
    if (item.type === 'national') return 'national';
    if (item.type === 'regional') return 'regional';

    const texte = [
      item.titre_fr || '',
      item.titre_ar || '',
      item.session_fr || '',
      item.session_ar || '',
      item.description_fr || ''
    ].join(' ');

    const checks = [
      { key: 'cc1', re: /(?:\bcc\s*1\b|contr[ôo]le(?:\s+continu)?\s*(?:n[°o.]?\s*)?1\b|devoir\s*(?:n[°o.]?\s*)?1\b|\bds\s*1\b|(?:الفرض|فرض)(?:\s+(?:ال)?محروس)?\s*(?:رقم\s*)?1\b)/i },
      { key: 'cc2', re: /(?:\bcc\s*2\b|contr[ôo]le(?:\s+continu)?\s*(?:n[°o.]?\s*)?2\b|devoir\s*(?:n[°o.]?\s*)?2\b|\bds\s*2\b|(?:الفرض|فرض)(?:\s+(?:ال)?محروس)?\s*(?:رقم\s*)?2\b)/i },
      { key: 'cc3', re: /(?:\bcc\s*3\b|contr[ôo]le(?:\s+continu)?\s*(?:n[°o.]?\s*)?3\b|devoir\s*(?:n[°o.]?\s*)?3\b|\bds\s*3\b|(?:الفرض|فرض)(?:\s+(?:ال)?محروس)?\s*(?:رقم\s*)?3\b)/i },
      { key: 'cc4', re: /(?:\bcc\s*4\b|contr[ôo]le(?:\s+continu)?\s*(?:n[°o.]?\s*)?4\b|devoir\s*(?:n[°o.]?\s*)?4\b|\bds\s*4\b|(?:الفرض|فرض)(?:\s+(?:ال)?محروس)?\s*(?:رقم\s*)?4\b)/i }
    ];

    for (const c of checks) {
      if (c.re.test(texte)) return c.key;
    }
    return 'autre';
  }

  /**
   * Trie les examens pour placer la période active (ex: CC2) en tête, puis par année décroissante.
   */
  function trierExamensParPeriode(liste, periodeActive = EXAM_CONFIG.periodeActive) {
    return [...liste].sort((a, b) => {
      if (periodeActive) {
        const aMatch = detecterSousTypeExamen(a) === periodeActive ? 0 : 1;
        const bMatch = detecterSousTypeExamen(b) === periodeActive ? 0 : 1;
        if (aMatch !== bMatch) return aMatch - bMatch;
      }
      const anneeDiff = (parseInt(b.annee, 10) || 0) - (parseInt(a.annee, 10) || 0);
      if (anneeDiff !== 0) return anneeDiff;
      return String(b.created_at || '').localeCompare(String(a.created_at || ''));
    });
  }

  function chargerNiveauSauvegarde(validValues) {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlNiveau = urlParams.get('niveau');
      if (urlNiveau && (!validValues || validValues.includes(urlNiveau))) return urlNiveau;
      const saved = localStorage.getItem(STORAGE_NIVEAU_KEY);
      if (saved && (!validValues || validValues.includes(saved))) return saved;
    } catch (_) {}
    return 'all';
  }

  function sauvegarderNiveau(niveau) {
    try {
      if (!niveau || niveau === 'all') localStorage.removeItem(STORAGE_NIVEAU_KEY);
      else localStorage.setItem(STORAGE_NIVEAU_KEY, niveau);
    } catch (_) {}
  }

  function getInitialPeriodeFromUrl() {
    try {
      const p = new URLSearchParams(window.location.search).get('periode');
      if (p && ['all', 'cc1', 'cc2', 'cc3', 'cc4', 'regional', 'national'].includes(p)) {
        return p;
      }
    } catch (_) {}
    return 'all';
  }

  function getLibelleSousType(code, lang = 'fr') {
    const t = I18N[lang] || I18N.fr;
    return t[code] || '';
  }

  function renderBadgeHTML(item, lang = 'fr') {
    const code = detecterSousTypeExamen(item);
    if (!code || code === 'autre' || code === 'regional' || code === 'national') return '';
    const t = I18N[lang] || I18N.fr;
    const isNow = code === EXAM_CONFIG.periodeActive;
    const label = t[code] || code.toUpperCase();
    return `<span class="darrssy-cc-badge ${isNow ? 'is-now' : ''}">${isNow ? '<i class="fas fa-fire"></i> ' : ''}${label}${isNow ? ' · ' + t.nowBadge : ''}</span>`;
  }

  /**
   * Affiche le bandeau de période active + les pilules de navigation rapide (Tous, CC2, CC1, CC3, Régionaux, Nationaux).
   */
  function renderQuickNav({ containerEl, items, lang = 'fr', activePeriode = 'all', theme = 'pc', onSelect }) {
    if (!containerEl) return;
    injectStyles();

    const t = I18N[lang] || I18N.fr;
    const counts = { all: items.length, cc1: 0, cc2: 0, cc3: 0, cc4: 0, regional: 0, national: 0 };
    items.forEach((item) => {
      const sub = detecterSousTypeExamen(item);
      if (Object.prototype.hasOwnProperty.call(counts, sub)) counts[sub]++;
    });

    const pActive = EXAM_CONFIG.periodeActive;
    const hasActiveItems = pActive && counts[pActive] > 0;
    const isPeriodFocused = pActive && activePeriode === pActive;

    const bannerHtml = hasActiveItems
      ? `<div class="darrssy-period-banner ${theme === 'svt' ? 'darrssy-period-banner--svt' : ''}">
          <div class="darrssy-period-info">
            <span class="darrssy-period-tag"><i class="fas fa-fire"></i> ${t.bannerTag}</span>
            <strong>${(t.bannerTitle && t.bannerTitle[pActive]) || pActive.toUpperCase()} (${counts[pActive]})</strong>
            <small>${t.bannerDesc}</small>
          </div>
          <button type="button" class="darrssy-period-btn ${isPeriodFocused ? 'active' : ''}" data-period-toggle="${pActive}">
            <i class="fas ${isPeriodFocused ? 'fa-th-large' : 'fa-filter'}"></i>
            <span>${isPeriodFocused ? t.btnShowAll : `${t.btnFocus} ${t[pActive] || pActive.toUpperCase()}`}</span>
          </button>
        </div>`
      : '';

    const order = ['all'];
    if (pActive && pActive !== 'all') order.push(pActive);
    ['cc1', 'cc2', 'cc3', 'cc4', 'regional', 'national'].forEach((k) => {
      if (!order.includes(k)) order.push(k);
    });

    const pillsHtml = order
      .filter((k) => k === 'all' || k === pActive || counts[k] > 0)
      .map((k) => {
        const isCurrent = k === pActive;
        return `<button type="button" class="darrssy-quick-pill ${activePeriode === k ? 'active' : ''} ${isCurrent ? 'is-period' : ''}" data-periode="${k}">
          ${isCurrent ? '<i class="fas fa-fire" style="color:#e8a33d;"></i>' : ''}
          <span>${t[k] || k}</span>
          <span class="pill-count">${counts[k]}</span>
        </button>`;
      })
      .join('');

    containerEl.innerHTML = `${bannerHtml}<div class="darrssy-quick-pills">${pillsHtml}</div>`;

    const toggleBtn = containerEl.querySelector('[data-period-toggle]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const target = isPeriodFocused ? 'all' : pActive;
        if (typeof onSelect === 'function') onSelect(target);
      });
    }

    containerEl.querySelectorAll('.darrssy-quick-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof onSelect === 'function') onSelect(btn.getAttribute('data-periode'));
      });
    });
  }

  global.DARRSSY_EXAM_HELPER = {
    config: EXAM_CONFIG,
    detecterSousTypeExamen,
    trierExamensParPeriode,
    chargerNiveauSauvegarde,
    sauvegarderNiveau,
    getInitialPeriodeFromUrl,
    getLibelleSousType,
    renderBadgeHTML,
    renderQuickNav
  };
})(window);
