(function (global, doc) {
  'use strict';

  if (global.__DARRSSY_AI_INITIALIZED__) return;
  global.__DARRSSY_AI_INITIALIZED__ = true;

  var STORAGE_KEY = 'darrssy_ai_session_v1';
  // Replace with your live Render service URL once deployed:
  var RENDER_API_ENDPOINT = 'https://YOUR-RENDER-SERVICE.onrender.com/api/darrssy-ai/chat';
  var scriptEl = doc.currentScript || doc.querySelector('script[src*="darrssy-ai.js"]');
  var baseDir = (function () {
    if (!scriptEl || !scriptEl.src) return 'ai-assistant/';
    return scriptEl.src.replace(/[^/]*(\?.*)?$/, '');
  })();

  var UI_STRINGS = {
    fr: {
      fabTitle: 'DARRSSY AI',
      fabSub: 'Guide éducatif',
      headerSub: 'Assistant Lycée Maroc · Bac PC / SVT / TC',
      placeholder: 'Pose ta question à DARRSSY AI...',
      sendLabel: 'Envoyer',
      clearTitle: 'Effacer la conversation',
      minimizeTitle: 'Réduire',
      expandTitle: 'Agrandir',
      closeTitle: 'Fermer',
      retry: 'Réessayer',
      footerNote: 'DARRSSY AI s’appuie sur le programme marocain. Vérifie toujours tes calculs.',
      contextSim: 'Simulation active',
      contextPage: 'Page actuelle',
      welcome: function (ctx) {
        if (ctx && ctx.isSimulation && ctx.simulationName) {
          return (
            'Bonjour ! Je suis **DARRSSY AI**, ton guide éducatif. 👋\n\n' +
            'Je vois que tu explores la simulation **' + ctx.simulationName + '**. ' +
            'Je peux t’expliquer les concepts physiques, les formules à retenir pour le Bac, ou t’aider à trouver des exercices et cours associés sur DARRSSY.'
          );
        }
        return (
          'Bonjour ! Je suis **DARRSSY AI**, ton assistant éducatif pour le lycée marocain (Tronc Commun, 1ère Bac, 2ème Bac PC & SVT). 👋\n\n' +
          'Je connais la page que tu consultes (**' + (ctx && ctx.pageLabelFr ? ctx.pageLabelFr : 'DARRSSY') + '**) et je peux t’orienter vers les cours, exercices, examens, simulations, ou t’aider à organiser tes révisions.'
        );
      },
      errPrefix: 'Impossible de joindre DARRSSY AI : ',
      errNoBackend: 'Le serveur backend DARRSSY AI n’est pas démarré ou est inaccessible.'
    },
    ar: {
      fabTitle: 'DARRSSY AI',
      fabSub: 'المرشد التعليمي',
      headerSub: 'مساعد الثانوية بالمغرب · البكالوريا والجذع المشترك',
      placeholder: 'اسأل DARRSSY AI عن الدرس أو البكالوريا...',
      sendLabel: 'إرسال',
      clearTitle: 'مسح المحادثة',
      minimizeTitle: 'تصغير',
      expandTitle: 'توسيع',
      closeTitle: 'إغلاق',
      retry: 'إعادة المحاولة',
      footerNote: 'يعتمد DARRSSY AI على المنهاج المغربي. تحقق دائماً من حساباتك.',
      contextSim: 'محاكاة نشطة',
      contextPage: 'الصفحة الحالية',
      welcome: function (ctx) {
        if (ctx && ctx.isSimulation && ctx.pageLabelAr) {
          return (
            'مرحباً! أنا **DARRSSY AI**، مرشدك التعليمي في منصة دَرْسِي. 👋\n\n' +
            'أرى أنك تتصفح محاكاة **' + ctx.pageLabelAr + '**. ' +
            'يمكنني شرح المفاهيم الفيزيائية، القوانين الأساسية للبكالوريا، أو توجيهك نحو الدروس والتمارين المناسبة.'
          );
        }
        return (
          'مرحباً! أنا **DARRSSY AI**، مساعدك التعليمي لتلاميذ الثانوية بالمغرب (الجذع المشترك، الأولى باك، الثانية باك PC و SVT). 👋\n\n' +
          'أنا أتعرف على الصفحة التي تزورها (**' + (ctx && ctx.pageLabelAr ? ctx.pageLabelAr : 'دَرْسِي') + '**) ويمكنني مساعدتك في إيجاد الدروس، التمارين، الامتحانات، أو تنظيم مراجعتك.'
        );
      },
      errPrefix: 'تعذر الاتصال بـ DARRSSY AI: ',
      errNoBackend: 'خادم DARRSSY AI غير مشغل حالياً أو يتعذر الوصول إليه.'
    }
  };

  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      var existing = doc.querySelector('script[src="' + src + '"]');
      if (existing) {
        resolve();
        return;
      }
      var s = doc.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      doc.head.appendChild(s);
    });
  }

  function ensureDependencies() {
    var tasks = [];
    if (!global.DARRSSY_AI_CATALOG) {
      tasks.push(loadScriptOnce(baseDir + 'darrssy-ai-catalog.js'));
    }
    if (!global.DARRSSY_AI_CONTEXT) {
      tasks.push(loadScriptOnce(baseDir + 'darrssy-ai-context.js'));
    }
    return Promise.all(tasks);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolveInternalHref(rawHref) {
    var href = String(rawHref || '').trim();
    if (!href) return '#';
    if (/^https?:\/\//i.test(href)) {
      if (href.indexOf('https://darrssy.com/') === 0) {
        href = href.slice('https://darrssy.com/'.length);
      } else {
        return href;
      }
    }
    if (global.DARRSSY_AI_CATALOG) {
      return global.DARRSSY_AI_CATALOG.resolvePath(href);
    }
    return href;
  }

  function formatInlineMarkdown(escaped) {
    // Convert markdown links [text](url)
    var withLinks = escaped.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
      var resolved = resolveInternalHref(url);
      var isExternal = /^https?:\/\//i.test(resolved);
      var attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a class="darrssy-ai-link" href="' + escapeHtml(resolved) + '"' + attrs + '>' + label + ' ↗</a>';
    });
    // Inline code `...`
    withLinks = withLinks.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Bold **...**
    withLinks = withLinks.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return withLinks;
  }

  function renderMarkdown(rawText) {
    var lines = String(rawText || '').replace(/\r\n/g, '\n').split('\n');
    var html = [];
    var inList = false;
    var listType = 'ul';

    function closeList() {
      if (inList) {
        html.push('</' + listType + '>');
        inList = false;
      }
    }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var trimmed = line.trim();
      if (!trimmed) {
        closeList();
        continue;
      }

      var ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      var olMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);

      if (ulMatch) {
        if (!inList || listType !== 'ul') {
          closeList();
          listType = 'ul';
          inList = true;
          html.push('<ul>');
        }
        html.push('<li>' + formatInlineMarkdown(escapeHtml(ulMatch[1])) + '</li>');
      } else if (olMatch) {
        if (!inList || listType !== 'ol') {
          closeList();
          listType = 'ol';
          inList = true;
          html.push('<ol>');
        }
        html.push('<li>' + formatInlineMarkdown(escapeHtml(olMatch[1])) + '</li>');
      } else {
        closeList();
        var cleanHeading = trimmed.replace(/^#{1,4}\s+/, '');
        html.push('<p>' + formatInlineMarkdown(escapeHtml(cleanHeading)) + '</p>');
      }
    }
    closeList();
    return html.join('');
  }

  function getApiEndpoint() {
    if (global.DARRSSY_AI_CONFIG && global.DARRSSY_AI_CONFIG.endpoint) {
      return global.DARRSSY_AI_CONFIG.endpoint;
    }
    var host = (global.location && global.location.hostname) ? global.location.hostname : '';
    if (host === 'localhost' || host === '127.0.0.1') {
      return '/api/darrssy-ai/chat';
    }
    return RENDER_API_ENDPOINT;
  }

  function loadSession(defaultLang) {
    try {
      var raw = global.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          language: parsed.language === 'ar' || parsed.language === 'fr' ? parsed.language : defaultLang,
          langOverridden: Boolean(parsed.langOverridden),
          isOpen: Boolean(parsed.isOpen),
          isMinimized: Boolean(parsed.isMinimized),
          previousInteractionId: parsed.previousInteractionId || null,
          messages: Array.isArray(parsed.messages) ? parsed.messages : []
        };
      }
    } catch (e) {}
    return {
      language: defaultLang,
      langOverridden: false,
      isOpen: false,
      isMinimized: false,
      previousInteractionId: null,
      messages: []
    };
  }

  function saveSession(state) {
    try {
      global.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language: state.language,
          langOverridden: state.langOverridden,
          isOpen: state.isOpen,
          isMinimized: state.isMinimized,
          previousInteractionId: state.previousInteractionId,
          messages: state.messages.slice(-24)
        })
      );
    } catch (e) {}
  }

  function createIconSvg(name) {
    if (name === 'sparkle') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.2L19 10l-5.1 1.8L12 17l-1.9-5.2L5 10l5.1-1.8L12 3z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/></svg>';
    }
    if (name === 'send') {
      return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    }
    if (name === 'trash') {
      return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';
    }
    if (name === 'minimize') {
      return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
    }
    if (name === 'close') {
      return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    }
    return '';
  }

  function initWidget() {
    if (!doc.body) return;
    var ctx = global.DARRSSY_AI_CONTEXT.collect();
    var state = loadSession(ctx.language);
    var isStreaming = false;
    var lastFailedMessage = null;

    var root = doc.createElement('div');
    root.className = 'darrssy-ai-root';
    root.setAttribute('data-darrssy-ai', 'true');

    root.innerHTML =
      '<button type="button" class="darrssy-ai-fab" aria-label="Ouvrir DARRSSY AI" aria-expanded="false">' +
        '<span class="darrssy-ai-fab-avatar">' + createIconSvg('sparkle') + '</span>' +
        '<span class="darrssy-ai-fab-text">' +
          '<span class="darrssy-ai-fab-title">DARRSSY AI</span>' +
          '<span class="darrssy-ai-fab-sub"></span>' +
        '</span>' +
        '<span class="darrssy-ai-fab-dot" aria-hidden="true"></span>' +
      '</button>' +
      '<div class="darrssy-ai-panel" role="dialog" aria-label="DARRSSY AI Assistant" aria-hidden="true">' +
        '<div class="darrssy-ai-header">' +
          '<div class="darrssy-ai-brand">' +
            '<div class="darrssy-ai-brand-icon">' + createIconSvg('sparkle') + '</div>' +
            '<div class="darrssy-ai-brand-meta">' +
              '<div class="darrssy-ai-brand-name">DARRSSY AI <span class="darrssy-ai-badge">BAC</span></div>' +
              '<div class="darrssy-ai-brand-sub"></div>' +
            '</div>' +
          '</div>' +
          '<div class="darrssy-ai-actions">' +
            '<div class="darrssy-ai-lang-group" role="group" aria-label="Langue">' +
              '<button type="button" class="darrssy-ai-lang-btn" data-dai-lang="fr">FR</button>' +
              '<button type="button" class="darrssy-ai-lang-btn" data-dai-lang="ar">AR</button>' +
            '</div>' +
            '<button type="button" class="darrssy-ai-icon-btn" data-dai-action="clear">' + createIconSvg('trash') + '</button>' +
            '<button type="button" class="darrssy-ai-icon-btn" data-dai-action="minimize">' + createIconSvg('minimize') + '</button>' +
            '<button type="button" class="darrssy-ai-icon-btn" data-dai-action="close">' + createIconSvg('close') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="darrssy-ai-context-bar">' +
          '<div class="darrssy-ai-context-pill">' +
            '<span class="darrssy-ai-context-dot"></span>' +
            '<span class="darrssy-ai-context-text"></span>' +
          '</div>' +
          '<span class="darrssy-ai-context-level"></span>' +
        '</div>' +
        '<div class="darrssy-ai-messages" aria-live="polite"></div>' +
        '<div class="darrssy-ai-footer">' +
          '<form class="darrssy-ai-form">' +
            '<textarea class="darrssy-ai-input" rows="1"></textarea>' +
            '<button type="submit" class="darrssy-ai-send-btn" disabled>' + createIconSvg('send') + '</button>' +
          '</form>' +
          '<div class="darrssy-ai-note"></div>' +
        '</div>' +
      '</div>';

    doc.body.appendChild(root);

    var fab = root.querySelector('.darrssy-ai-fab');
    var fabSub = root.querySelector('.darrssy-ai-fab-sub');
    var panel = root.querySelector('.darrssy-ai-panel');
    var headerSub = root.querySelector('.darrssy-ai-brand-sub');
    var ctxText = root.querySelector('.darrssy-ai-context-text');
    var ctxLevel = root.querySelector('.darrssy-ai-context-level');
    var messagesEl = root.querySelector('.darrssy-ai-messages');
    var form = root.querySelector('.darrssy-ai-form');
    var input = root.querySelector('.darrssy-ai-input');
    var sendBtn = root.querySelector('.darrssy-ai-send-btn');
    var footerNote = root.querySelector('.darrssy-ai-note');
    var clearBtn = root.querySelector('[data-dai-action="clear"]');
    var minBtn = root.querySelector('[data-dai-action="minimize"]');
    var closeBtn = root.querySelector('[data-dai-action="close"]');
    var langBtns = root.querySelectorAll('[data-dai-lang]');

    function scrollBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function updateChrome() {
      ctx = global.DARRSSY_AI_CONTEXT.collect();
      var lang = state.language;
      var t = UI_STRINGS[lang];

      root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      root.setAttribute('lang', lang);

      fabSub.textContent = t.fabSub;
      headerSub.textContent = t.headerSub;
      input.placeholder = t.placeholder;
      sendBtn.setAttribute('aria-label', t.sendLabel);
      clearBtn.title = t.clearTitle;
      clearBtn.setAttribute('aria-label', t.clearTitle);
      minBtn.title = state.isMinimized ? t.expandTitle : t.minimizeTitle;
      minBtn.setAttribute('aria-label', minBtn.title);
      closeBtn.title = t.closeTitle;
      closeBtn.setAttribute('aria-label', t.closeTitle);
      footerNote.textContent = t.footerNote;

      var pageTitle = lang === 'ar' ? ctx.pageLabelAr : ctx.pageLabelFr;
      var prefixLabel = ctx.isSimulation ? t.contextSim : t.contextPage;
      ctxText.textContent = prefixLabel + ' : ' + pageTitle;
      ctxLevel.textContent = ctx.subject;

      for (var i = 0; i < langBtns.length; i++) {
        var b = langBtns[i];
        b.classList.toggle('is-active', b.getAttribute('data-dai-lang') === lang);
      }

      panel.classList.toggle('is-open', state.isOpen);
      panel.classList.toggle('is-minimized', state.isMinimized);
      panel.setAttribute('aria-hidden', state.isOpen ? 'false' : 'true');
      fab.classList.toggle('is-hidden', state.isOpen);
      fab.setAttribute('aria-expanded', state.isOpen ? 'true' : 'false');
    }

    function renderMessages(errorMsg) {
      var lang = state.language;
      var t = UI_STRINGS[lang];
      messagesEl.innerHTML = '';

      // Welcome message
      var welcomeDiv = doc.createElement('div');
      welcomeDiv.className = 'darrssy-ai-msg darrssy-ai-msg--assistant';
      welcomeDiv.innerHTML = '<div class="darrssy-ai-bubble">' + renderMarkdown(t.welcome(ctx)) + '</div>';
      messagesEl.appendChild(welcomeDiv);

      // Suggested starter questions when conversation is empty
      if (state.messages.length === 0) {
        var sugWrap = doc.createElement('div');
        sugWrap.className = 'darrssy-ai-suggestions';
        var questions = global.DARRSSY_AI_CONTEXT.getSuggestedQuestions(ctx, lang);
        for (var q = 0; q < questions.length; q++) {
          (function (text) {
            var chip = doc.createElement('button');
            chip.type = 'button';
            chip.className = 'darrssy-ai-chip';
            chip.textContent = text;
            chip.addEventListener('click', function () {
              sendMessage(text);
            });
            sugWrap.appendChild(chip);
          })(questions[q]);
        }
        messagesEl.appendChild(sugWrap);
      }

      // Conversation history
      for (var i = 0; i < state.messages.length; i++) {
        var m = state.messages[i];
        var msgEl = doc.createElement('div');
        msgEl.className = 'darrssy-ai-msg darrssy-ai-msg--' + (m.role === 'user' ? 'user' : 'assistant');
        var bubble = doc.createElement('div');
        bubble.className = 'darrssy-ai-bubble';
        bubble.innerHTML = m.role === 'user' ? '<p>' + escapeHtml(m.text) + '</p>' : renderMarkdown(m.text);
        msgEl.appendChild(bubble);
        messagesEl.appendChild(msgEl);
      }

      if (errorMsg) {
        var errBox = doc.createElement('div');
        errBox.className = 'darrssy-ai-error';
        errBox.innerHTML =
          '<span>' + escapeHtml(errorMsg) + '</span>' +
          (lastFailedMessage ? '<button type="button" class="darrssy-ai-retry-btn">' + escapeHtml(t.retry) + '</button>' : '');
        var retryBtn = errBox.querySelector('.darrssy-ai-retry-btn');
        if (retryBtn) {
          retryBtn.addEventListener('click', function () {
            var retryText = lastFailedMessage;
            lastFailedMessage = null;
            sendMessage(retryText, true);
          });
        }
        messagesEl.appendChild(errBox);
      }

      scrollBottom();
    }

    function appendTypingIndicator() {
      var el = doc.createElement('div');
      el.className = 'darrssy-ai-typing';
      el.innerHTML = '<span></span><span></span><span></span>';
      messagesEl.appendChild(el);
      scrollBottom();
      return el;
    }

    async function sendMessage(rawText, isRetry) {
      var text = String(rawText || '').trim();
      if (!text || isStreaming) return;

      isStreaming = true;
      lastFailedMessage = null;
      sendBtn.disabled = true;

      if (!isRetry) {
        state.messages.push({ role: 'user', text: text });
      }
      input.value = '';
      input.style.height = 'auto';
      saveSession(state);
      renderMessages();

      var typingEl = appendTypingIndicator();
      var assistantBubble = null;
      var assistantMsgEl = null;
      var accumulated = '';

      function ensureAssistantBubble() {
        if (typingEl && typingEl.parentNode) {
          typingEl.parentNode.removeChild(typingEl);
          typingEl = null;
        }
        if (!assistantMsgEl) {
          assistantMsgEl = doc.createElement('div');
          assistantMsgEl.className = 'darrssy-ai-msg darrssy-ai-msg--assistant';
          assistantBubble = doc.createElement('div');
          assistantBubble.className = 'darrssy-ai-bubble';
          assistantMsgEl.appendChild(assistantBubble);
          messagesEl.appendChild(assistantMsgEl);
        }
      }

      try {
        ctx = global.DARRSSY_AI_CONTEXT.collect();
        var historyPayload = state.messages.slice(-10, -1).map(function (m) {
          return { role: m.role, text: m.text };
        });

        var res = await global.fetch(getApiEndpoint(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            language: state.language,
            previousInteractionId: state.previousInteractionId,
            history: historyPayload,
            context: ctx
          })
        });

        if (!res.ok) {
          var errBody = '';
          try {
            var errJson = await res.json();
            errBody = errJson.error || res.statusText;
          } catch (e) {
            errBody = res.status + ' ' + res.statusText;
          }
          throw new Error(errBody || UI_STRINGS[state.language].errNoBackend);
        }

        var contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (contentType.indexOf('text/event-stream') !== -1 && res.body && res.body.getReader) {
          var reader = res.body.getReader();
          var decoder = new TextDecoder('utf-8');
          var buffer = '';

          while (true) {
            var chunk = await reader.read();
            if (chunk.done) break;
            buffer += decoder.decode(chunk.value, { stream: true });
            var events = buffer.split('\n\n');
            buffer = events.pop() || '';

            for (var eIdx = 0; eIdx < events.length; eIdx++) {
              var rawEvent = events[eIdx].trim();
              if (!rawEvent) continue;
              var lines = rawEvent.split('\n');
              for (var lIdx = 0; lIdx < lines.length; lIdx++) {
                var line = lines[lIdx];
                if (line.indexOf('data:') !== 0) continue;
                var jsonStr = line.slice(5).trim();
                if (!jsonStr || jsonStr === '[DONE]') continue;
                var evt = JSON.parse(jsonStr);
                if (evt.type === 'delta' && evt.text) {
                  ensureAssistantBubble();
                  accumulated += evt.text;
                  assistantBubble.innerHTML = renderMarkdown(accumulated);
                  scrollBottom();
                } else if (evt.type === 'done') {
                  if (evt.interactionId) {
                    state.previousInteractionId = evt.interactionId;
                  }
                } else if (evt.type === 'error') {
                  throw new Error(evt.error || 'Erreur serveur');
                }
              }
            }
          }
        } else {
          var data = await res.json();
          ensureAssistantBubble();
          accumulated = data.text || '';
          if (data.interactionId) state.previousInteractionId = data.interactionId;
          assistantBubble.innerHTML = renderMarkdown(accumulated);
        }

        if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
        if (accumulated) {
          state.messages.push({ role: 'assistant', text: accumulated });
          saveSession(state);
        }
      } catch (err) {
        if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
        lastFailedMessage = text;
        var t = UI_STRINGS[state.language];
        var msg = (err && err.message) ? err.message : t.errNoBackend;
        if (/failed to fetch|networkerror|load failed/i.test(msg)) {
          msg = t.errNoBackend;
        } else {
          msg = t.errPrefix + msg;
        }
        renderMessages(msg);
      } finally {
        isStreaming = false;
        sendBtn.disabled = input.value.trim().length === 0;
        scrollBottom();
      }
    }

    // Event bindings
    fab.addEventListener('click', function () {
      state.isOpen = true;
      state.isMinimized = false;
      saveSession(state);
      updateChrome();
      setTimeout(function () {
        input.focus();
        scrollBottom();
      }, 150);
    });

    closeBtn.addEventListener('click', function () {
      state.isOpen = false;
      state.isMinimized = false;
      saveSession(state);
      updateChrome();
    });

    minBtn.addEventListener('click', function () {
      state.isMinimized = !state.isMinimized;
      saveSession(state);
      updateChrome();
    });

    clearBtn.addEventListener('click', function () {
      if (isStreaming) return;
      state.messages = [];
      state.previousInteractionId = null;
      lastFailedMessage = null;
      saveSession(state);
      renderMessages();
    });

    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function (e) {
        var nextLang = e.currentTarget.getAttribute('data-dai-lang');
        if (nextLang !== 'fr' && nextLang !== 'ar') return;
        state.language = nextLang;
        state.langOverridden = true;
        saveSession(state);
        updateChrome();
        renderMessages();
      });
    }

    input.addEventListener('input', function () {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 110) + 'px';
      sendBtn.disabled = isStreaming || input.value.trim().length === 0;
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (!sendBtn.disabled) {
          sendMessage(input.value);
        }
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      sendMessage(input.value);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.isOpen && !state.isMinimized) {
        state.isOpen = false;
        saveSession(state);
        updateChrome();
      }
    });

    // Sync with host page language changes unless user explicitly toggled inside widget
    if (global.MutationObserver && doc.documentElement) {
      var obs = new MutationObserver(function () {
        if (state.langOverridden) return;
        var detected = global.DARRSSY_AI_CONTEXT.collect().language;
        if (detected !== state.language) {
          state.language = detected;
          saveSession(state);
          updateChrome();
          renderMessages();
        }
      });
      obs.observe(doc.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    }

    updateChrome();
    renderMessages();
  }

  function boot() {
    ensureDependencies()
      .then(function () {
        if (doc.readyState === 'loading') {
          doc.addEventListener('DOMContentLoaded', initWidget);
        } else {
          initWidget();
        }
      })
      .catch(function (err) {
        if (global.console && global.console.warn) {
          global.console.warn('[DARRSSY AI]', err);
        }
      });
  }

  boot();
})(window, document);
