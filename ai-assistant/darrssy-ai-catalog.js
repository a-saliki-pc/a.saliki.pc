(function (global) {
  'use strict';

  var PAGES = [
    {
      path: 'index.html',
      title_fr: 'Accueil DARRSSY (Physique-Chimie)',
      title_ar: 'الصفحة الرئيسية دَرْسِي (الفيزياء والكيمياء)',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'cours.html',
      title_fr: 'Cours de Physique-Chimie',
      title_ar: 'دروس الفيزياء والكيمياء',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'exercices.html',
      title_fr: 'Exercices Corrigés Physique-Chimie',
      title_ar: 'تمارين مصححة في الفيزياء والكيمياء',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'examens.html',
      title_fr: 'Examens Nationaux & Régionaux Physique-Chimie',
      title_ar: 'الامتحانات الوطنية والجهوية في الفيزياء والكيمياء',
      subject: 'Physique-Chimie',
      levels: ['1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'simulations.html',
      title_fr: 'Simulations Interactives Physique-Chimie',
      title_ar: 'المحاكاة التفاعلية في الفيزياء والكيمياء',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'qcm.html',
      title_fr: 'QCM Physique-Chimie',
      title_ar: 'اختبارات QCM في الفيزياء والكيمياء',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'ressources.html',
      title_fr: 'Ressources, Fiches, Formulaires & Tableau Périodique',
      title_ar: 'الموارد والملخصات والجدول الدوري',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'simulateur-bac.html',
      title_fr: 'Simulateur Note Générale du Bac Marocain',
      title_ar: 'محاكي المعدل العام للبكالوريا المغربية',
      subject: 'Orientation & Bac',
      levels: ['1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'tool'
    },
    {
      path: 'planificateur-bac.html',
      title_fr: "Planificateur d'Études BAC",
      title_ar: 'مخطط المراجعة للبكالوريا',
      subject: 'Orientation & Bac',
      levels: ['1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'tool'
    },
    {
      path: 'maths/index.html',
      title_fr: 'Pôle Mathématiques',
      title_ar: 'قطب الرياضيات',
      subject: 'Mathématiques',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'maths/maths-cours.html',
      title_fr: 'Cours de Mathématiques',
      title_ar: 'دروس الرياضيات',
      subject: 'Mathématiques',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'maths/maths-exercices.html',
      title_fr: 'Exercices de Mathématiques',
      title_ar: 'تمارين الرياضيات',
      subject: 'Mathématiques',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'maths/maths-examens.html',
      title_fr: 'Examens de Mathématiques',
      title_ar: 'امتحانات الرياضيات',
      subject: 'Mathématiques',
      levels: ['1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'maths/maths-formules.html',
      title_fr: 'Fiches de Formules Mathématiques',
      title_ar: 'ملخصات وقواعد الرياضيات',
      subject: 'Mathématiques',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'maths/maths-qcm.html',
      title_fr: 'QCM Mathématiques',
      title_ar: 'اختبارات QCM في الرياضيات',
      subject: 'Mathématiques',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'maths/calculateur-limites.html',
      title_fr: 'Calculateur de Limites (Maths)',
      title_ar: 'حاسبة النهايات (الرياضيات)',
      subject: 'Mathématiques',
      levels: ['1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'tool'
    },
    {
      path: 'maths/traceur-graphe.html',
      title_fr: 'Traceur et Analyse de Fonctions',
      title_ar: 'راسم وتحليل الدوال',
      subject: 'Mathématiques',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'tool'
    },
    {
      path: 'svt/index.html',
      title_fr: 'Pôle SVT',
      title_ar: 'قطب علوم الحياة والأرض',
      subject: 'SVT',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'svt/svt-cours.html',
      title_fr: 'Cours de SVT',
      title_ar: 'دروس علوم الحياة والأرض',
      subject: 'SVT',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'svt/svt-exercices.html',
      title_fr: 'Exercices de SVT',
      title_ar: 'تمارين علوم الحياة والأرض',
      subject: 'SVT',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'svt/svt-examens.html',
      title_fr: 'Examens de SVT',
      title_ar: 'امتحانات علوم الحياة والأرض',
      subject: 'SVT',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'svt/svt-formules.html',
      title_fr: 'Lois et Formules SVT',
      title_ar: 'قوانين ومعادلات علوم الحياة والأرض',
      subject: 'SVT',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'svt/svt-qcm.html',
      title_fr: 'QCM SVT',
      title_ar: 'اختبارات QCM في علوم الحياة والأرض',
      subject: 'SVT',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'page'
    },
    {
      path: 'svt/svt-schemas.html',
      title_fr: 'Schémas Interactifs SVT',
      title_ar: 'الرسوم التخطيطية التفاعلية SVT',
      subject: 'SVT',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'tool'
    },
    {
      path: 'simulations/dipole-rc.html',
      title_fr: 'Simulation Dipôle RC (Laboratoire interactif)',
      title_ar: 'محاكاة ثنائي القطب RC',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/dipole-rl.html',
      title_fr: 'Simulation Dipôle RL (Laboratoire interactif)',
      title_ar: 'محاكاة ثنائي القطب RL',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/dipole-rlc.html',
      title_fr: 'Simulation Dipôle RLC (Oscillations)',
      title_ar: 'محاكاة ثنائي القطب RLC',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/circuit-rlc-bac.html',
      title_fr: 'Simulation Circuit RLC Série — 3 Régimes',
      title_ar: 'محاكاة الدارة RLC المتوالية',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/modulation-am.html',
      title_fr: "Modulation d'Amplitude (AM)",
      title_ar: 'تعديل السعة AM',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC'],
      category: 'simulation'
    },
    {
      path: 'simulations/modulation-bac.html',
      title_fr: 'Simulation Modulation & Démodulation AM',
      title_ar: 'محاكاة التضمين وإزالة التضمين AM',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC'],
      category: 'simulation'
    },
    {
      path: 'simulations/newton_laws_lab.html',
      title_fr: 'Lois de Newton — Laboratoire de Mécanique',
      title_ar: 'قوانين نيوتن — مختبر الميكانيك',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/newton_application_2bac.html',
      title_fr: 'Applications des Lois de Newton (2ème Bac)',
      title_ar: 'تطبيقات قوانين نيوتن (الثانية باك)',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/projectile.html',
      title_fr: "Mouvement d'un Projectile",
      title_ar: 'حركة قذيفة',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/chute_libre_fluide.html',
      title_fr: 'Chute Libre & Chute dans un Fluide',
      title_ar: 'السقوط الحر والسقوط في مائع',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/cinetique-h2o2-i.html',
      title_fr: 'Cinétique Chimique — H₂O₂ + I⁻',
      title_ar: 'الحركية الكيميائية — H₂O₂ + I⁻',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/cinetique-i2-thiosulfate.html',
      title_fr: 'Titrage Colorimétrique — I₂ + S₂O₃²⁻',
      title_ar: 'المعايرة اللونية — I₂ + S₂O₃²⁻',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/oxydoreduction-ag-cu.html',
      title_fr: 'Oxydoréduction — Cu + 2Ag⁺',
      title_ar: 'الأكسدة والاختزال — Cu + 2Ag⁺',
      subject: 'Physique-Chimie',
      levels: ['1ère Bac Sciences Expérimentales'],
      category: 'simulation'
    },
    {
      path: 'simulations/chemical_reaction_lab_1bac.html',
      title_fr: 'Laboratoire des Réactions Chimiques (1ère Bac)',
      title_ar: 'مختبر التفاعلات الكيميائية (الأولى باك)',
      subject: 'Physique-Chimie',
      levels: ['1ère Bac Sciences Expérimentales'],
      category: 'simulation'
    },
    {
      path: 'simulations/simulation_d_croissance_radioactive.html',
      title_fr: 'Décroissance Radioactive',
      title_ar: 'التناقص الإشعاعي',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/types_de_d_sint_gration.html',
      title_fr: 'Types de Désintégration α, β⁻, β⁺, γ',
      title_ar: 'أنواع التفتت الإشعاعي α, β⁻, β⁺, γ',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/simulation_diffraction_tableau.html',
      title_fr: 'Diffraction de la Lumière Monochromatique',
      title_ar: 'حيود الضوء أحادي اللون',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/simulation_onde_sur_corde (1).html',
      title_fr: 'Onde Mécanique Progressive sur Corde',
      title_ar: 'الموجة الميكانيكية المتوالية على حبل',
      subject: 'Physique-Chimie',
      levels: ['2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/courant_continu.html',
      title_fr: 'Le Courant Électrique Continu',
      title_ar: 'التيار الكهربائي المستمر',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '1ère Bac Sciences Expérimentales'],
      category: 'simulation'
    },
    {
      path: 'simulations/tension_lectrique.html',
      title_fr: 'La Tension Électrique & Potentiel',
      title_ar: 'التوتر الكهربائي والجهد',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun'],
      category: 'simulation'
    },
    {
      path: 'simulations/le_mouvement.html',
      title_fr: 'Le Mouvement & Référentiels',
      title_ar: 'الحركة والمرجعيات',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun'],
      category: 'simulation'
    },
    {
      path: 'simulations/equilibre_de_3_forces.html',
      title_fr: "Équilibre d'un Solide sous 3 Forces",
      title_ar: 'توازن جسم صلب خاضع لثلاث قوى',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun'],
      category: 'simulation'
    },
    {
      path: 'simulations/equilibre_en_rotation.html',
      title_fr: 'Équilibre en Rotation — Théorème des Moments',
      title_ar: 'توازن جسم قابل للدوران — مبرهنة العزوم',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun'],
      category: 'simulation'
    },
    {
      path: 'simulations/energiemencaniqueettrvail.html',
      title_fr: "Travail d'une Force & Énergie Mécanique",
      title_ar: 'شغل قوة والطاقة الميكانيكية',
      subject: 'Physique-Chimie',
      levels: ['1ère Bac Sciences Expérimentales'],
      category: 'simulation'
    },
    {
      path: 'simulations/orbite_gravitationnelle.html',
      title_fr: 'Gravitation Universelle & Lois de Kepler',
      title_ar: 'التجاذب الكوني وقوانين كيبلر',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '2ème Bac PC'],
      category: 'simulation'
    },
    {
      path: 'simulations/actions_m_caniques_version_projection.html',
      title_fr: 'Actions Mécaniques & Projections (Ox, Oy)',
      title_ar: 'التأثيرات الميكانيكية والإسقاطات',
      subject: 'Physique-Chimie',
      levels: ['Tronc Commun', '2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    },
    {
      path: 'simulations/simulation_fe_h3o_reac_lim (1).html',
      title_fr: "Réactif Limitant & Tableau d'Avancement",
      title_ar: 'المتفاعل المحد وجدول التقدم',
      subject: 'Physique-Chimie',
      levels: ['1ère Bac Sciences Expérimentales', '2ème Bac PC', '2ème Bac SVT'],
      category: 'simulation'
    }
  ];

  function getBasePrefix() {
    var path = (global.location && global.location.pathname) ? global.location.pathname : '/';
    if (path.indexOf('/maths/') !== -1 || path.indexOf('/svt/') !== -1 || path.indexOf('/simulations/') !== -1) {
      return '../';
    }
    return '';
  }

  function resolvePath(targetPath, basePrefix) {
    if (!targetPath) return '#';
    if (/^https?:\/\//i.test(targetPath)) return targetPath;
    var clean = String(targetPath).replace(/^\/+/, '');
    var prefix = typeof basePrefix === 'string' ? basePrefix : getBasePrefix();
    return prefix + encodeURI(clean).replace(/#/g, '%23');
  }

  function findByPath(relPath) {
    if (!relPath) return null;
    var normalized = String(relPath).replace(/^\/+/, '').toLowerCase();
    for (var i = 0; i < PAGES.length; i++) {
      if (PAGES[i].path.toLowerCase() === normalized) {
        return PAGES[i];
      }
    }
    return null;
  }

  global.DARRSSY_AI_CATALOG = {
    pages: PAGES,
    getBasePrefix: getBasePrefix,
    resolvePath: resolvePath,
    findByPath: findByPath
  };
})(window);
