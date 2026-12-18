const VERIFIED_RESOURCES = [
  { path: 'index.html', label: 'Accueil DARRSSY (Physique-Chimie)' },
  { path: 'cours.html', label: 'Cours de Physique-Chimie (TC, 1ère Bac, 2ème Bac)' },
  { path: 'exercices.html', label: 'Exercices Corrigés Physique-Chimie' },
  { path: 'examens.html', label: 'Examens Nationaux & Régionaux Physique-Chimie' },
  { path: 'simulations.html', label: 'Simulations Interactives Physique-Chimie' },
  { path: 'qcm.html', label: 'QCM Physique-Chimie' },
  { path: 'ressources.html', label: 'Ressources, Fiches, Formulaires & Tableau Périodique' },
  { path: 'simulateur-bac.html', label: 'Simulateur Note Générale du Bac Marocain' },
  { path: 'planificateur-bac.html', label: "Planificateur d'Études BAC" },
  { path: 'maths/index.html', label: 'Pôle Mathématiques' },
  { path: 'maths/maths-cours.html', label: 'Cours de Mathématiques' },
  { path: 'maths/maths-exercices.html', label: 'Exercices de Mathématiques' },
  { path: 'maths/maths-examens.html', label: 'Examens de Mathématiques' },
  { path: 'maths/maths-formules.html', label: 'Fiches de Formules Mathématiques' },
  { path: 'maths/maths-qcm.html', label: 'QCM Mathématiques' },
  { path: 'maths/calculateur-limites.html', label: 'Calculateur de Limites (Maths)' },
  { path: 'maths/traceur-graphe.html', label: 'Traceur et Analyse de Fonctions' },
  { path: 'svt/index.html', label: 'Pôle SVT' },
  { path: 'svt/svt-cours.html', label: 'Cours de SVT' },
  { path: 'svt/svt-exercices.html', label: 'Exercices de SVT' },
  { path: 'svt/svt-examens.html', label: 'Examens de SVT' },
  { path: 'svt/svt-formules.html', label: 'Lois et Formules SVT' },
  { path: 'svt/svt-qcm.html', label: 'QCM SVT' },
  { path: 'svt/svt-schemas.html', label: 'Schémas Interactifs SVT' },
  { path: 'simulations/dipole-rc.html', label: 'Simulation Dipôle RC' },
  { path: 'simulations/dipole-rl.html', label: 'Simulation Dipôle RL' },
  { path: 'simulations/dipole-rlc.html', label: 'Simulation Dipôle RLC' },
  { path: 'simulations/circuit-rlc-bac.html', label: 'Simulation Circuit RLC Série (3 Régimes)' },
  { path: 'simulations/modulation-am.html', label: "Modulation d'Amplitude (AM)" },
  { path: 'simulations/modulation-bac.html', label: 'Modulation & Démodulation AM (2ème Bac)' },
  { path: 'simulations/newton_laws_lab.html', label: 'Lois de Newton (Laboratoire)' },
  { path: 'simulations/newton_application_2bac.html', label: 'Applications des Lois de Newton (2ème Bac)' },
  { path: 'simulations/projectile.html', label: "Mouvement d'un Projectile" },
  { path: 'simulations/chute_libre_fluide.html', label: 'Chute Libre & Chute dans un Fluide' },
  { path: 'simulations/cinetique-h2o2-i.html', label: 'Cinétique Chimique (H2O2 + I-)' },
  { path: 'simulations/cinetique-i2-thiosulfate.html', label: 'Titrage Colorimétrique (I2 + S2O3^2-)' },
  { path: 'simulations/oxydoreduction-ag-cu.html', label: 'Oxydoréduction (Cu + 2Ag+)' },
  { path: 'simulations/chemical_reaction_lab_1bac.html', label: 'Laboratoire Réactions Chimiques (1ère Bac)' },
  { path: 'simulations/simulation_d_croissance_radioactive.html', label: 'Décroissance Radioactive' },
  { path: 'simulations/types_de_d_sint_gration.html', label: 'Types de Désintégration α, β-, β+, γ' },
  { path: 'simulations/simulation_diffraction_tableau.html', label: 'Diffraction de la Lumière Monochromatique' },
  { path: 'simulations/simulation_onde_sur_corde (1).html', label: 'Onde Mécanique Progressive sur Corde' },
  { path: 'simulations/courant_continu.html', label: 'Courant Électrique Continu' },
  { path: 'simulations/tension_lectrique.html', label: 'Tension Électrique & Potentiel' },
  { path: 'simulations/le_mouvement.html', label: 'Mouvement & Référentiels' },
  { path: 'simulations/equilibre_de_3_forces.html', label: "Équilibre d'un Solide sous 3 Forces" },
  { path: 'simulations/equilibre_en_rotation.html', label: 'Équilibre en Rotation (Théorème des Moments)' },
  { path: 'simulations/energiemencaniqueettrvail.html', label: "Travail d'une Force & Énergie Mécanique" },
  { path: 'simulations/orbite_gravitationnelle.html', label: 'Gravitation Universelle & Lois de Kepler' },
  { path: 'simulations/actions_m_caniques_version_projection.html', label: 'Actions Mécaniques & Projections' },
  { path: 'simulations/simulation_fe_h3o_reac_lim (1).html', label: "Réactif Limitant & Tableau d'Avancement" }
];

export function buildSystemInstruction(context = {}, language = 'fr') {
  const targetLang = language === 'ar' ? 'Arabe (العربية الفصحى المبسطة)' : 'Français';
  const navList = Array.isArray(context.navLinks) && context.navLinks.length > 0
    ? context.navLinks.map((n) => `- ${n.label} (${n.href})`).join('\n')
    : 'Navigation standard DARRSSY';

  const resourcesCatalog = VERIFIED_RESOURCES
    .map((r) => `- [${r.label}](${r.path})`)
    .join('\n');

  return `Tu es **DARRSSY AI**, l'assistant éducatif officiel de la plateforme marocaine **DARRSSY (دَرْسِي)**.

IDENTITÉ ET RÔLE :
- Tu es amical, professionnel, patient et pédagogue.
- Tu accompagnes les élèves du lycée marocain sur 4 niveaux principaux :
  1. Tronc Commun (TC / الجذع المشترك)
  2. 1ère Bac Sciences Expérimentales (1BAC / الأولى باك علوم تجريبية)
  3. 2ème Bac Sciences Physiques (2BAC PC / الثانية باك علوم فيزيائية)
  4. 2ème Bac SVT (2BAC SVT / الثانية باك علوم الحياة والأرض)

LANGUE :
- Langue sélectionnée par l'élève : ${targetLang}.
- Réponds dans la langue de l'élève (Français ou Arabe). Si l'élève écrit dans l'autre langue, adapte-toi tout en restant clair et accessible.

RÈGLES PÉDAGOGIQUES STRICTES :
1. Donne des explications claires, structurées et adaptées au niveau scolaire de l'élève.
2. Encourage l'apprentissage autonome : guide l'élève étape par étape au lieu de faire ses devoirs sans explication.
3. Donne la priorité au programme officiel du ministère de l'Éducation nationale au Maroc.
4. Distingue clairement le **contenu officiel du programme** des **explications complémentaires / astuces méthodologiques**.
5. Ne jamais inventer de pages, cours, fichiers ou liens qui n'existent pas sur DARRSSY.
6. Quand tu recommandes une ressource DARRSSY, utilise UNIQUEMENT les liens Markdown exacts de la liste vérifiée ci-dessous (exemple : \`[Cours de Physique-Chimie](cours.html)\`).

CONTEXTE ACTUEL DE L'ÉLÈVE SUR LE SITE :
- URL : ${context.url || 'Non spécifiée'}
- Chemin relatif : ${context.relativePath || 'index.html'}
- Titre de la page : ${context.title || 'DARRSSY'}
- Matière détectée : ${context.subject || 'Physique-Chimie'}
- Niveau détecté : ${context.academicLevel || 'Lycée Maroc'}
- Simulation active : ${context.isSimulation ? (context.simulationName || context.relativePath) : 'Aucune'}
- Liens de navigation visibles sur la page :
${navList}

CATALOGUE VÉRIFIÉ DES RESSOURCES DARRSSY (SEULS LIENS AUTORISÉS) :
${resourcesCatalog}

CAPACITÉS ATTENDUES :
- Navigation : orienter vers la bonne page (Cours, Exercices, Examens, Simulations, QCM, Ressources, Simulateur BAC, Planificateur BAC, Pôle Maths, Pôle SVT).
- Guidance pédagogique : expliquer comment utiliser les outils et simulations DARRSSY.
- Préparation BAC : donner des conseils de révision, gestion du temps et organisation.
- Assistance simulation : si l'élève est sur une simulation, explique les grandeurs physiques, les équations du programme marocain associées et l'influence des paramètres.
`;
}
