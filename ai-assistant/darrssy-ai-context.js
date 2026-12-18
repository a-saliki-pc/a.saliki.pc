(function (global) {
  'use strict';

  function detectRelativePath() {
    var path = (global.location && global.location.pathname) ? decodeURIComponent(global.location.pathname) : '/';
    path = path.replace(/^\/+/, '');
    if (!path) return 'index.html';
    var markers = ['maths/', 'svt/', 'simulations/'];
    for (var i = 0; i < markers.length; i++) {
      var idx = path.indexOf(markers[i]);
      if (idx !== -1) {
        return path.slice(idx);
      }
    }
    var parts = path.split('/').filter(Boolean);
    var last = parts.length ? parts[parts.length - 1] : 'index.html';
    if (last.indexOf('.html') === -1) return 'index.html';
    return last;
  }

  function detectLanguage() {
    var html = global.document && global.document.documentElement;
    var langAttr = html ? (html.getAttribute('lang') || '').toLowerCase() : '';
    var dirAttr = html ? (html.getAttribute('dir') || '').toLowerCase() : '';
    if (langAttr.indexOf('ar') === 0 || dirAttr === 'rtl') return 'ar';
    try {
      var stored = global.localStorage && global.localStorage.getItem('darrssy-lang');
      if (stored === 'ar' || stored === 'fr') return stored;
    } catch (e) {}
    return 'fr';
  }

  function inferSubject(relPath, title) {
    var lower = (relPath + ' ' + title).toLowerCase();
    if (lower.indexOf('maths/') === 0 || lower.indexOf('math') !== -1) return 'Mathématiques';
    if (lower.indexOf('svt/') === 0 || lower.indexOf('svt') !== -1) return 'SVT';
    if (lower.indexOf('simulateur-bac') !== -1 || lower.indexOf('planificateur-bac') !== -1) {
      return 'Orientation & Préparation BAC';
    }
    return 'Physique-Chimie';
  }

  function inferAcademicLevel(relPath, title) {
    var activeFilter = global.document && global.document.querySelector(
      '.filtre-btn.actif, .filter-btn.active, .niveau-btn.actif, .tab-btn.active, [data-level].actif, [data-niveau].actif'
    );
    var text = (relPath + ' ' + title + ' ' + (activeFilter ? activeFilter.textContent : '')).toLowerCase();

    if (text.indexOf('tronc commun') !== -1 || text.indexOf('tc') !== -1 || text.indexOf('جذع مشترك') !== -1) {
      return 'Tronc Commun';
    }
    if (text.indexOf('1ère bac') !== -1 || text.indexOf('1ere bac') !== -1 || text.indexOf('1bac') !== -1 || text.indexOf('الأولى باك') !== -1) {
      return '1ère Bac Sciences Expérimentales';
    }
    if (text.indexOf('2ème bac svt') !== -1 || text.indexOf('2bac svt') !== -1 || text.indexOf('svt') !== -1 && text.indexOf('bac') !== -1) {
      return '2ème Bac SVT';
    }
    if (text.indexOf('2ème bac') !== -1 || text.indexOf('2bac') !== -1 || text.indexOf('bac') !== -1) {
      return '2ème Bac PC';
    }
    return 'Lycée Maroc (Tronc Commun, 1ère Bac, 2ème Bac PC / SVT)';
  }

  function extractNavLinks() {
    var doc = global.document;
    if (!doc) return [];
    var anchors = doc.querySelectorAll('nav a[href]');
    var seen = {};
    var links = [];
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) continue;
      var label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (!label) continue;
      if (!seen[href]) {
        seen[href] = true;
        links.push({ label: label, href: href });
      }
      if (links.length >= 14) break;
    }
    return links;
  }

  function detectSimulationName(relPath, title) {
    if (relPath.indexOf('simulations/') !== 0) return null;
    var cat = global.DARRSSY_AI_CATALOG && global.DARRSSY_AI_CATALOG.findByPath(relPath);
    if (cat) return cat.title_fr;
    return title.replace(/\s*\|\s*DARRSSY.*$/i, '').trim() || relPath;
  }

  function collect() {
    var relPath = detectRelativePath();
    var title = (global.document && global.document.title) ? global.document.title.trim() : 'DARRSSY';
    var catEntry = global.DARRSSY_AI_CATALOG && global.DARRSSY_AI_CATALOG.findByPath(relPath);
    var simulationName = detectSimulationName(relPath, title);

    return {
      url: global.location ? global.location.href : '',
      pathname: global.location ? global.location.pathname : '',
      relativePath: relPath,
      title: title,
      pageLabelFr: catEntry ? catEntry.title_fr : title,
      pageLabelAr: catEntry ? catEntry.title_ar : title,
      language: detectLanguage(),
      subject: (catEntry && catEntry.subject) ? catEntry.subject : inferSubject(relPath, title),
      academicLevel: inferAcademicLevel(relPath, title),
      isSimulation: relPath.indexOf('simulations/') === 0,
      simulationName: simulationName,
      navLinks: extractNavLinks()
    };
  }

  function getSuggestedQuestions(ctx, lang) {
    var isAr = lang === 'ar';
    if (ctx && ctx.isSimulation) {
      return isAr
        ? [
            'اشرح لي المفاهيم الأساسية في هذه المحاكاة',
            'ما هي المعادلات الفيزيائية المرتبطة بهذه التجربة؟',
            'كيف أستفيد من هذه المحاكاة للتحضير للبكالوريا؟',
            'اقترح علي تمارين مناسبة لهذا الدرس'
          ]
        : [
            'Explique-moi les concepts clés de cette simulation',
            'Quelles formules faut-il retenir pour le Bac ici ?',
            'Comment manipuler les paramètres pour bien comprendre ?',
            'Où trouver des exercices corrigés sur ce chapitre ?'
          ];
    }

    if (ctx && ctx.relativePath === 'simulateur-bac.html') {
      return isAr
        ? [
            'كيف يتم حساب المعدل العام للبكالوريا المغربية؟',
            'ما هي معاملات مسلك العلوم الفيزيائية و SVT؟',
            'كيف أنظم مراجعتي باستخدام مخطط DARRSSY؟'
          ]
        : [
            'Comment est calculée la note générale du Bac marocain ?',
            'Quels sont les coefficients en 2ème Bac PC et SVT ?',
            'Aide-moi à organiser mes révisions pour le Bac'
          ];
    }

    if (ctx && ctx.relativePath === 'planificateur-bac.html') {
      return isAr
        ? [
            'كيف أنشئ برنامج مراجعة أسبوعي متوازن للبكالوريا؟',
            'ما هي الأولويات في الفيزياء والرياضيات للثانية باك؟',
            'أين أجد الامتحانات الوطنية السابقة في الموقع؟'
          ]
        : [
            'Comment bâtir un planning de révision efficace pour le Bac ?',
            'Quels chapitres prioriser en 2ème Bac PC / SVT ?',
            'Où trouver les examens nationaux corrigés sur DARRSSY ?'
          ];
    }

    if (ctx && ctx.subject === 'Mathématiques') {
      return isAr
        ? [
            'أين أجد دروس وتمارين الرياضيات في DARRSSY؟',
            'كيف أستعمل حاسبة النهايات وراسم الدوال؟',
            'أعطني نصائح للتحضير لامتحان الرياضيات في البكالوريا'
          ]
        : [
            'Où trouver les cours et exercices de Maths sur DARRSSY ?',
            'Comment utiliser le calculateur de limites et le traceur ?',
            'Conseils pour réussir les Maths au Bac (PC / SVT)'
          ];
    }

    if (ctx && ctx.subject === 'SVT') {
      return isAr
        ? [
            'أين أجد دروس والرسوم التخطيطية لعلوم الحياة والأرض؟',
            'ما هي أهم محاور SVT في الثانية بكالوريا؟',
            'وجهني نحو تمارين وامتحانات SVT في الموقع'
          ]
        : [
            'Où trouver les cours et schémas interactifs de SVT ?',
            'Quels chapitres réviser en priorité en 2ème Bac SVT ?',
            'Montre-moi les examens et QCM de SVT disponibles'
          ];
    }

    return isAr
      ? [
          'أين أجد دروس وتمارين الثانية باك في الفيزياء والكيمياء؟',
          'اقترح علي محاكاة تفاعلية مناسبة لمستواي',
          'كيف أستعد بفعالية للامتحان الوطني للبكالوريا؟',
          'أين يوجد محاكي نقطة البكالوريا ومخطط المراجعة؟'
        ]
      : [
          'Où trouver les cours et exercices de 2ème Bac PC/SVT ?',
          'Quelles simulations interactives puis-je tester ici ?',
          'Comment bien organiser mes révisions pour le Bac ?',
          'Où accéder aux pôles Maths, SVT et au Simulateur BAC ?'
        ];
  }

  global.DARRSSY_AI_CONTEXT = {
    collect: collect,
    getSuggestedQuestions: getSuggestedQuestions
  };
})(window);
