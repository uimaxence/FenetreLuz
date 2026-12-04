import type { Faq } from './prestations';

/** Pages produit × ville (volume de recherche avéré : Royan uniquement au lancement). */
export type Croisee = {
  slug: string; // ex. veranda-royan
  produit: string; // libellé produit
  prestation: string; // slug prestation mère
  ville: 'Royan';
  agence: 'royan';
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  sections: { title: string; text: string[] }[];
  points: { title: string; text: string }[];
  realisations: string[];
  faq: Faq[];
  hero: { real: string; i?: number };
  heroAlt?: string; // texte alternatif de la photo d'en-tête, si l'accord du libellé produit ne convient pas
  ctaTitle?: string; // titre du bandeau final
};

export const croisees: Croisee[] = [
  {
    slug: 'fenetre-royan',
    produit: 'Fenêtres',
    prestation: 'fenetres',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Fenêtres à Royan : PVC, aluminium ou bois',
    metaTitle: 'Fenêtres à Royan — PVC, aluminium, bois, pose RGE | LUZ Royan',
    metaDescription:
      'Remplacement et pose de fenêtres PVC, aluminium, bois et bois-alu à Royan, Saint-Georges-de-Didonne, Saint-Palais, Vaux-sur-Mer et Saujon. Fabricants français MéO et Janneau, entreprise RGE. Devis gratuit.',
    lead: 'Sur la Côte de Beauté, une fenêtre doit isoler, laisser entrer la lumière et tenir face au sel. Notre agence de Breuillet remplace vos fenêtres en PVC, aluminium, bois ou bois-aluminium, avec des menuiseries françaises MéO et Janneau.',
    sections: [
      {
        title: 'PVC, aluminium ou bois : que choisir à Royan ?',
        text: [
          'Le PVC reste le meilleur rapport isolation / prix et ne demande aucun entretien : la gamme Littoral de Janneau est conçue pour le climat de la côte. L’aluminium, laqué Qualimarine en bord de mer, permet des profils fins et de grandes baies coulissantes ouvertes sur le jardin ou sur l’océan.',
          'Pour les villas royannaises et les maisons en pierre de Saujon ou de la presqu’île d’Arvert, le bois respecte les moulures et les petits bois d’origine. Les fenêtres bois-aluminium MéO associent bois à l’intérieur et aluminium à l’extérieur : c’est ce que nous avons posé dans un appartement du front de mer de Royan.',
        ],
      },
      {
        title: 'Pose en rénovation ou dépose totale',
        text: [
          'En rénovation, la fenêtre neuve se fixe sur le dormant existant s’il est sain : chantier rapide, sans dégât sur les finitions intérieures, comme pour ces fenêtres PVC posées à Saint-Sulpice-de-Royan. En dépose totale, nous retirons l’ancien bâti jusqu’à la maçonnerie pour gagner du vitrage et traiter les ponts thermiques.',
          'Élodie, responsable de l’agence, vient chez vous pour la première prise de cotes et vous indique la solution adaptée. Notre métreur vérifie les mesures avant la commande, puis nos poseurs salariés installent vos fenêtres.',
        ],
      },
    ],
    points: [
      { title: 'MéO et Janneau', text: 'Deux fabricants français, garanties fabricant.' },
      { title: 'Bord de mer', text: 'Laquage Qualimarine, PVC gamme Littoral.' },
      { title: 'Entreprise RGE', text: 'MaPrimeRénov’, CEE et TVA à 5,5 % sous conditions.' },
      { title: 'Showroom à Breuillet', text: 'Ouvrants à manipuler, coloris et vitrages à comparer.' },
    ],
    realisations: ['porte-fenetre-meo-front-de-mer-royan', 'fenetres-pvc-renovation-saint-sulpice-de-royan', 'baie-vitree-alu-janneau-saujon'],
    faq: [
      { q: 'Combien coûte le remplacement d’une fenêtre à Royan ?', a: 'Pose comprise, comptez de 500 à 900 € pour une fenêtre PVC standard, de 800 à 1 500 € en aluminium et de 1 000 à 2 000 € en bois ou bois-alu, selon les dimensions, le vitrage et le type de pose. Le devis est gratuit, après métré à domicile.' },
      { q: 'Quelle fenêtre choisir en bord de mer ?', a: 'Un PVC de gamme littorale ou un aluminium laqué Qualimarine, avec une quincaillerie adaptée et un vitrage à contrôle solaire sur les façades très exposées. Le bois-aluminium convient aussi : l’extérieur aluminium protège le bois des embruns.' },
      { q: 'Peut-on bénéficier d’aides pour changer ses fenêtres ?', a: 'Oui, sous conditions : MaPrimeRénov’, primes CEE et TVA à 5,5 %. Ces aides exigent une entreprise certifiée RGE, ce qui est notre cas ; nous montons le dossier avec vous.' },
    ],
    hero: { real: 'baie-vitree-alu-janneau-saujon' },
    heroAlt: 'Baie vitrée aluminium posée par LUZ dans une façade en pierre à Saujon',
    ctaTitle: 'Vos fenêtres à Royan&nbsp;: parlons-en.',
  },
  {
    slug: 'porte-entree-royan',
    produit: 'Porte d’entrée',
    prestation: 'portes-entree',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Porte d’entrée à Royan : aluminium, bois-alu ou PVC',
    metaTitle: 'Porte d’entrée à Royan — Alu, bois-alu, PVC, pose sur mesure | LUZ Royan',
    metaDescription:
      'Porte d’entrée sur mesure MéO et Janneau posée à Royan, Saint-Georges-de-Didonne, Saint-Palais-sur-Mer, Saujon et La Tremblade : aluminium, bois-alu, PVC, serrure multipoints. Devis gratuit.',
    lead: 'La porte d’entrée donne le ton de la façade et reçoit le vent et le sel en première ligne. Notre agence de Breuillet la dessine avec vous parmi plus de 380 modèles MéO et Janneau, puis la pose.',
    sections: [
      {
        title: 'Une porte adaptée à votre façade et au littoral',
        text: [
          'Deux vantaux vitrés dans l’encadrement en pierre d’une maison royannaise, modèle contemporain anthracite à Saint-Georges-de-Didonne, porte laquée rouge sur une villa de Saint-Palais-sur-Mer : chaque porte est fabriquée sur mesure, dans la couleur et le vitrage de votre choix.',
          'En bord de mer, nous conseillons l’aluminium ou le bois-aluminium MéO : le bois reste à l’intérieur, l’aluminium protège l’extérieur sans entretien. Le PVC est la solution la plus économique, le bois massif reste possible pour les portes cintrées des maisons anciennes.',
        ],
      },
      {
        title: 'Isolation, sécurité et pose en une journée',
        text: [
          'Panneau à âme isolante, joints périphériques, seuil à rupture de pont thermique : une porte neuve supprime les courants d’air de l’entrée. Toutes nos portes sont livrées avec serrure multipoints, paumelles renforcées et vitrage feuilleté.',
          'La porte est fabriquée aux cotes exactes de votre tableau. Nos poseurs déposent l’ancienne, calent, étanchent et reprennent les finitions, en une journée dans la plupart des cas.',
        ],
      },
    ],
    points: [
      { title: 'Plus de 380 modèles', text: 'MéO et Janneau, contemporains ou traditionnels.' },
      { title: 'Sécurité', text: 'Serrure multipoints et vitrage feuilleté de série.' },
      { title: 'Sur mesure', text: 'Tierces, cintres, deux vantaux, dimensions hors standard.' },
      { title: 'Showroom à Breuillet', text: 'Des portes à voir et à manipuler avant de choisir.' },
    ],
    realisations: ['porte-entree-meo-royan', 'porte-entree-meo-apparence-saint-georges-de-didonne', 'porte-entree-meo-saujon', 'porte-entree-meo-phedre-saint-palais-sur-mer', 'porte-entree-meo-ruisseau-la-tremblade'],
    faq: [
      { q: 'Quel est le prix d’une porte d’entrée posée à Royan ?', a: 'De 1 800 à 3 000 € pour une porte aluminium ou PVC de qualité, de 3 000 à 6 000 € pour une porte bois-alu MéO ou un modèle sur mesure avec tierce ou cintre, pose comprise. La TVA à 5,5 % s’applique aux portes isolantes en rénovation.' },
      { q: 'Faut-il des travaux de maçonnerie pour changer la porte ?', a: 'Dans la grande majorité des cas, non : la nouvelle porte est fabriquée aux cotes du tableau existant et posée en une journée, finitions comprises.' },
      { q: 'Une porte vitrée est-elle sûre ?', a: 'Oui, avec un vitrage feuilleté et une serrure multipoints, ce qui est le standard de nos portes MéO et Janneau. Des vitrages retardateurs d’effraction sont possibles.' },
    ],
    hero: { real: 'porte-entree-meo-royan' },
  },
  {
    slug: 'veranda-royan',
    produit: 'Véranda',
    prestation: 'verandas-extensions',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Véranda à Royan : votre pièce en plus face à l’océan',
    metaTitle: 'Véranda à Royan — Installateur Concept Alu certifié RGE | LUZ Royan',
    metaDescription:
      'Véranda et extension aluminium à Royan, Saint-Georges-de-Didonne, Saint-Palais et Vaux-sur-Mer. Partenaire Concept Alu, conception 3D, pose par notre agence de Breuillet. Devis gratuit.',
    lead: 'À Royan et sur la Côte de Beauté, la véranda doit profiter de la lumière sans souffrir du vent et du sel. Notre agence de Breuillet conçoit et pose des vérandas et extensions Concept Alu adaptées au littoral.',
    sections: [
      {
        title: 'Une véranda pensée pour le climat royannais',
        text: [
          'Exposition sud-ouest, vent dominant, embruns : nous choisissons des profils aluminium laqués Qualimarine, des vitrages à contrôle solaire et des toitures isolées ou mixtes pour un confort réel en plein été. Stores de toiture, brise-soleil orientables et ventilation complètent l’ensemble.',
          'Sur les villas des années 50 de Royan comme sur les maisons de Saint-Georges-de-Didonne ou Vaux-sur-Mer, la véranda ou l’extension EXTANXIA à toit plat s’intègre avec sobriété. Nous préparons les documents pour la déclaration préalable ou le permis, y compris dans les secteurs soumis à l’avis de l’Architecte des Bâtiments de France.',
        ],
      },
      {
        title: 'Un interlocuteur local',
        text: [
          'Steve Peponnet, responsable de l’activité Concept Alu, et Élodie, responsable de l’agence de Royan, viennent chez vous pour l’étude, vous présentent le projet en 3D au showroom de Breuillet et suivent la pose réalisée par nos propres équipes. Le service après-vente est assuré depuis Breuillet.',
        ],
      },
    ],
    points: [
      { title: 'Alu Qualimarine', text: 'Laquage adapté au bord de mer, quincaillerie inox.' },
      { title: 'Confort d’été', text: 'Vitrages solaires, stores, BSO, ventilation.' },
      { title: 'Conception 3D', text: 'Vous visualisez la véranda sur votre maison avant de signer.' },
      { title: 'Pose LUZ', text: 'Équipes salariées, garantie décennale Generali.' },
    ],
    realisations: ['pergola-coulissants-verre-store-zip-pays-royannais', 'veranda-pergola-piscine-pays-jonzacais', 'extension-extanxia-toit-plat-pays-jonzacais', 'baie-vitree-alu-janneau-saujon'],
    faq: [
      { q: 'Quel est le prix d’une véranda à Royan ?', a: 'Comptez de 25 000 à 45 000 € posée pour une véranda de 15 à 20 m² avec toiture isolée ou mixte, hors dalle. Le chiffrage précis est établi après visite gratuite de notre agence de Breuillet.' },
      { q: 'Faut-il une autorisation à Royan ?', a: 'Oui : déclaration préalable jusqu’à 20 m² (40 m² en zone urbaine du PLU), permis de construire au-delà. Certains quartiers de Royan sont en site patrimonial remarquable : nous adaptons le projet aux prescriptions de l’ABF.' },
      { q: 'Peut-on voir une véranda avant de se décider ?', a: 'Une véranda Concept Alu est exposée dans notre showroom de Jonzac, et nous pouvons vous montrer des réalisations en pays royannais.' },
    ],
    hero: { real: 'veranda-concept-alu-les-mathes' },
  },
  {
    slug: 'pergola-royan',
    produit: 'Pergola bioclimatique',
    prestation: 'pergolas',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Pergola bioclimatique à Royan',
    metaTitle: 'Pergola bioclimatique à Royan — Installateur certifié | LUZ Royan',
    metaDescription:
      'Pergola bioclimatique aluminium à Royan, Saint-Palais-sur-Mer, Saint-Georges-de-Didonne, La Tremblade : lames orientables, coulissants de verre, stores zip. Pose par notre agence de Breuillet. Devis gratuit.',
    lead: 'Profiter de la terrasse malgré le vent d’ouest et le soleil de plein été : la pergola bioclimatique est la réponse la plus demandée en pays royannais. Nous en avons posé des dizaines, de Meschers à La Tremblade.',
    sections: [
      {
        title: 'Lames orientables, coulissants de verre et stores zip',
        text: [
          'Sur la côte, la pergola est presque toujours fermée sur un ou deux côtés : coulissants de verre face au vent dominant pour garder la vue, stores verticaux zip screen pour l’intimité et le soleil rasant du soir. Les lames motorisées se ferment à la première goutte grâce au capteur de pluie et s’ouvrent automatiquement par grand vent.',
          'Anthracite (RAL 7016) pour les maisons contemporaines, blanc (RAL 9016) pour les villas royannaises : la structure Concept Alu est fabriquée sur mesure et posée par nos équipes, avec raccordement électrique des moteurs et des LED.',
        ],
      },
    ],
    points: [
      { title: 'Tenue au vent', text: 'Structures dimensionnées pour le littoral, anémomètre de sécurité.' },
      { title: 'Évolutive', text: 'Coulissants, stores, LED, chauffage ajoutables après coup.' },
      { title: 'Pergola exposée', text: 'À tester dans notre showroom de Jonzac.' },
      { title: 'Agence à Breuillet', text: 'Étude et suivi par Steve, responsable Concept Alu, et Élodie.' },
    ],
    realisations: ['pergola-coulissants-verre-store-zip-pays-royannais', 'double-pergola-bioclimatique-pays-royannais', 'pergola-blanche-sur-mesure-pays-royannais', 'pergola-semussac', 'pergola-bioclimatique-ile-oleron'],
    faq: [
      { q: 'Quel prix pour une pergola bioclimatique à Royan ?', a: 'De 8 000 à 15 000 € posée pour 12 à 20 m² à lames motorisées, hors coulissants et stores. Devis gratuit après visite.' },
      { q: 'Une pergola résiste-t-elle aux tempêtes du littoral ?', a: 'Oui : fixations renforcées, lames qui s’ouvrent automatiquement au-delà d’un seuil de vent, stores zip qui se replient. Nos pergolas sont posées à Royan, Saint-Palais, Oléron et La Tremblade depuis des années.' },
    ],
    hero: { real: 'pergola-bioclimatique-saujon' },
  },
  {
    slug: 'portail-royan',
    produit: 'Portail aluminium',
    prestation: 'portails-clotures',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Portail aluminium à Royan',
    metaTitle: 'Portail alu à Royan — Portails HORIZAL, motorisation, pose | LUZ Royan',
    metaDescription:
      'Portail aluminium battant ou coulissant HORIZAL à Royan, Vaux-sur-Mer, Saint-Palais, Breuillet et Saujon : laquage Qualimarine, motorisation Somfy / DEA, clôtures assorties. Devis gratuit.',
    lead: 'Un portail en bord de mer doit résister au sel avant tout. Partenaire HORIZAL, notre agence de Breuillet pose des portails aluminium assemblés sans soudure, laqués Qualimarine et motorisés, de Royan à La Tremblade.',
    sections: [
      {
        title: 'Le bon portail pour une entrée royannaise',
        text: [
          'Entrées en pente vers la rue, terrains étroits, haies de tamaris : le coulissant autoportant sans rail au sol est souvent la meilleure solution en pays royannais. Le battant reste pertinent pour les entrées planes, avec une motorisation enterrée invisible.',
          'Lames horizontales pour les maisons contemporaines de Vaux-sur-Mer, barreaudage classique pour les villas de Saint-Palais, tôle découpée au laser pour un motif unique : plus de 300 modèles HORIZAL, clôtures et portillons assortis. Nous avons posé à Breuillet, Vaux-sur-Mer, Saint-Palais-sur-Mer, Étaules et Semussac.',
        ],
      },
    ],
    points: [
      { title: 'Qualimarine', text: 'Laquage certifié pour l’exposition marine.' },
      { title: 'Sans soudure', text: 'Assemblage mécanique : pas de point de corrosion.' },
      { title: 'Motorisation', text: 'Somfy ou DEA, digicode, interphone, smartphone.' },
      { title: 'Maçonnerie', text: 'Piliers et seuils coordonnés avec nos partenaires.' },
    ],
    realisations: ['portail-portillon-horizal-vaux-sur-mer', 'portail-portillon-horizal-saint-palais-sur-mer', 'portail-alu-horizal-breuillet', 'portail-alu-horizal-etaules', 'portail-horizal-motorisation-integree-semussac'],
    faq: [
      { q: 'Combien coûte un portail alu à Royan ?', a: 'De 3 000 à 5 000 € posé pour un battant, de 4 500 à 8 000 € pour un coulissant motorisé sur mesure, hors maçonnerie. Devis gratuit.' },
      { q: 'Quel entretien pour un portail en bord de mer ?', a: 'Un rinçage à l’eau claire deux fois par an suffit pour un portail aluminium laqué Qualimarine. Pas de peinture, pas de traitement.' },
    ],
    hero: { real: 'portail-portillon-horizal-vaux-sur-mer' },
  },
  {
    slug: 'store-royan',
    produit: 'Store banne',
    prestation: 'stores',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Store banne et stores extérieurs à Royan',
    metaTitle: 'Store banne à Royan — Stores Soliso, pose & dépannage | LUZ Royan',
    metaDescription:
      'Store banne coffre, store vertical zip, moustiquaires et stores intérieurs à Royan, Saint-Georges-de-Didonne, Saint-Palais et Saujon. Expert Storiste Soliso, motorisation Somfy avec capteur vent. Devis gratuit.',
    lead: 'Ombre sur la terrasse à l’heure du déjeuner, toile à l’abri des embruns le reste du temps : à Royan, le store banne se choisit à coffre intégral et motorisé avec capteur de vent. Expert Storiste Soliso, notre agence de Breuillet vous conseille et pose.',
    sections: [
      {
        title: 'Stores conçus pour le littoral',
        text: [
          'Toiles acryliques teintées masse garanties contre la décoloration, coffre aluminium qui protège la toile repliée, bras renforcés et capteur de vent qui rentre le store automatiquement : c’est notre configuration de référence pour Royan, Saint-Georges-de-Didonne ou Saint-Palais-sur-Mer.',
          'Pour les terrasses exposées au vent, le store vertical zip screen est plus efficace qu’un store banne : sa toile guidée résiste aux rafales et filtre le soleil rasant de fin de journée sur la Côte de Beauté.',
        ],
      },
    ],
    points: [
      { title: 'Formés par Soliso', text: 'Fabricant français de stores depuis 1947.' },
      { title: 'Capteur vent', text: 'Indispensable sur le littoral, inclus dans nos motorisations.' },
      { title: 'Pose sur tout support', text: 'Pierre, parpaing, isolation extérieure, ossature bois.' },
      { title: 'Dépannage', text: 'Toiles, bras et moteurs remplacés sur tous stores.' },
    ],
    realisations: ['store-banne-breuillet', 'pergola-coulissants-verre-store-zip-pays-royannais', 'moustiquaires-enroulables-neuillac'],
    faq: [
      { q: 'Quel prix pour un store banne à Royan ?', a: 'De 1 500 à 3 500 € posé pour un store coffre motorisé de 4 à 5 m avec capteur vent, selon avancée et toile. Devis gratuit.' },
      { q: 'Réparez-vous les stores existants à Royan ?', a: 'Oui : changement de toile, de bras ou de moteur sur tous les stores, quelle que soit la marque. Voir notre service dépannage.' },
    ],
    hero: { real: 'store-banne-breuillet' },
  },
];

export const croiseeBySlug = (slug: string) => croisees.find((c) => c.slug === slug);
