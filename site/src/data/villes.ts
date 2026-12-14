import type { Faq } from './prestations';

/** Pages villes hors agences (vocabulaire "intervient à"). Pattern SEO : « menuiserie + ville ». */
export type Ville = {
  slug: string; // /menuiserie-{slug}/
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  agence: 'jonzac' | 'royan'; // agence de rattachement
  distance: string;
  lead: string;
  paragraphs: string[];
  sections?: { title: string; text: string[]; href?: string; label?: string }[]; // blocs par produit, sous les paragraphes
  communes: string[];
  prestationsFocus: string[]; // slugs mis en avant
  realisations: string[]; // slugs de chantiers proches
  faq: Faq[];
  hero: { real: string; i?: number } | { gen: string };
};

export const villes: Ville[] = [
  {
    slug: 'saintes',
    name: 'Saintes',
    h1: 'Menuiserie à Saintes : fenêtres, vérandas, portails',
    metaTitle: 'Menuiserie à Saintes — Fenêtres, Vérandas, Portails | LUZ Saintes',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à Saintes et en Saintonge : fenêtres PVC, alu, bois, portes d’entrée, vérandas, pergolas, portails et volets. Entreprise RGE, fabricants français, devis gratuit.',
    agence: 'royan',
    distance: '30 min de notre agence de Royan, 35 min de Jonzac',
    lead: 'Saintes et sa couronne sont desservies par nos deux agences. Maisons de pierre du centre ancien, pavillons des années 70 à rénover, constructions neuves : nous posons fenêtres, portes, vérandas, pergolas et portails dans toute la Saintonge.',
    paragraphs: [
      'À Saintes, une grande partie des demandes concerne le remplacement de fenêtres : bois vieillissant sur les maisons anciennes, simple vitrage sur les pavillons. Nous proposons des menuiseries PVC Janneau, aluminium ou bois-alu MéO selon le secteur, en tenant compte des prescriptions des Architectes des Bâtiments de France dans le périmètre protégé du centre-ville.',
      'Les vérandas et pergolas bioclimatiques Concept Alu sont la deuxième demande : nous avons posé plusieurs projets à Saintes, Chaniers, Fontcouverte ou Saint-Georges-des-Coteaux. Le métré, la conception 3D et la pose sont assurés par nos équipes salariées.',
      'Vous n’avez pas besoin de vous déplacer : un commercial LUZ vient chez vous, prend les cotes et établit le devis. Si vous souhaitez voir les produits, nos showrooms de Jonzac et de Breuillet sont à une demi-heure.',
    ],
    communes: ['Saintes', 'Chaniers', 'Fontcouverte', 'Saint-Georges-des-Coteaux', 'Thénac', 'Pons', 'Saint-Porchaire', 'Chermignac', 'Les Gonds', 'Bussac-sur-Charente', 'Écoyeux', 'Burie'],
    prestationsFocus: ['fenetres', 'portes-entree', 'verandas-extensions', 'pergolas', 'portails-clotures', 'volets'],
    realisations: ['porte-entree-meo-manoir-saintes', 'fenetres-pvc-petits-bois-pons', 'porte-entree-cintree-meo-gemozac', 'portail-alu-horizal-mirambeau'],
    faq: [
      { q: 'Avez-vous une agence à Saintes ?', a: 'Pas encore : nos agences sont à Jonzac (Saint-Germain-de-Lusignan) et à Royan (Breuillet). Nous intervenons à Saintes comme sur le reste de la Saintonge, avec déplacement gratuit pour le devis.' },
      { q: 'Posez-vous des fenêtres en secteur sauvegardé à Saintes ?', a: 'Oui. Nous proposons des gammes bois ou aluminium à l’aspect traditionnel et préparons les pièces de la déclaration préalable soumise à l’ABF.' },
      { q: 'Quel délai pour un devis à Saintes ?', a: 'Un rendez-vous chez vous sous une semaine en général, puis le devis, présenté en showroom, quelques jours après la visite.' },
    ],
    hero: { real: 'porte-entree-meo-manoir-saintes' },
  },
  {
    slug: 'cognac',
    name: 'Cognac',
    h1: 'Menuiserie à Cognac : fenêtres, portes, vérandas, portails',
    metaTitle: 'Menuiserie à Cognac — Fenêtres, Vérandas, Portails | LUZ Cognac',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à Cognac, Jarnac, Barbezieux et dans l’ouest de la Charente : fenêtres PVC, alu, bois, portes d’entrée MéO, vérandas, portails HORIZAL. Entreprise RGE, devis gratuit.',
    agence: 'jonzac',
    distance: '40 min de notre agence de Jonzac',
    lead: 'De Barbezieux à Jarnac en passant par Cognac et Châteauneuf-sur-Charente, LUZ étend son secteur à l’ouest de la Charente. Mêmes fabricants français, mêmes équipes de pose, même service après-vente qu’à Jonzac.',
    paragraphs: [
      'Le pays de Cognac est riche en maisons charentaises en pierre et en logis de domaines viticoles : des bâtis qui appellent des menuiseries bois ou bois-alu MéO, des portes d’entrée cintrées ou à tierce et des volets battants aluminium reproduisant l’aspect du bois. Nous avons notamment posé une porte d’entrée MéO à deux vantaux à Cognac et un portail aluminium HORIZAL à Jarnac.',
      'Pour les pavillons plus récents de Châteauneuf, Segonzac ou Rouillac, la demande porte sur les fenêtres PVC ou alu performantes, les pergolas bioclimatiques et les portails motorisés.',
      'Cognac étant en Charente (16), les aides à la rénovation énergétique sont les mêmes qu’en Charente-Maritime : MaPrimeRénov’, CEE, TVA réduite. Notre certification RGE s’applique sur tout notre secteur d’intervention.',
    ],
    communes: ['Cognac', 'Jarnac', 'Châteauneuf-sur-Charente', 'Segonzac', 'Rouillac', 'Barbezieux-Saint-Hilaire', 'Cherves-Richemont', 'Merpins', 'Saint-Brice', 'Bourg-Charente', 'Salles-d’Angles', 'Baignes-Sainte-Radegonde'],
    prestationsFocus: ['fenetres', 'portes-entree', 'volets', 'portails-clotures', 'verandas-extensions', 'pergolas'],
    realisations: ['porte-entree-meo-riviere-cognac', 'portail-alu-horizal-jarnac', 'baies-vitrees-alu-janneau-archiac', 'fenetres-alu-janneau-domaine-jonzac'],
    faq: [
      { q: 'Intervenez-vous vraiment à Cognac ?', a: 'Oui, Cognac, Jarnac et Barbezieux sont suivis par notre agence de Jonzac. Le déplacement pour le métré et le devis est gratuit.' },
      { q: 'Faites-vous des menuiseries adaptées aux maisons charentaises ?', a: 'C’est notre spécialité : fenêtres bois ou bois-alu avec petits bois, portes cintrées, volets battants alu à l’ancienne, dans les teintes traditionnelles.' },
    ],
    hero: { real: 'porte-entree-meo-riviere-cognac' },
  },
  {
    slug: 'ile-oleron',
    name: 'Île d’Oléron',
    h1: 'Menuiserie sur l’île d’Oléron : fenêtres, portails, pergolas',
    metaTitle: 'Menuiserie île d’Oléron — Fenêtres, pergolas, portails, volets | LUZ',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient sur l’île d’Oléron et le bassin de Marennes : fenêtres alu et PVC résistantes aux embruns, portails HORIZAL Qualimarine, pergolas, stores et volets. Devis gratuit depuis notre agence de Royan.',
    agence: 'royan',
    distance: '35 min de notre agence de Royan (Breuillet)',
    lead: 'Sel, vent, soleil : les menuiseries d’Oléron vivent dans des conditions exigeantes. Depuis notre agence de Breuillet, nous posons sur toute l’île des fenêtres, portails, pergolas et stores choisis pour résister au climat du littoral.',
    paragraphs: [
      'Sur l’île, nous privilégions l’aluminium thermolaqué avec label Qualimarine, les quincailleries inox et les vitrages à contrôle solaire. Les portails HORIZAL assemblés sans soudure et les pergolas bioclimatiques Concept Alu équipées de capteurs de vent sont particulièrement adaptés. Nous avons posé notamment une pergola bioclimatique et un portail sur l’île.',
      'Résidences principales ou secondaires : nous organisons les rendez-vous de métré et de pose selon vos disponibilités, y compris pour des propriétaires qui ne sont pas sur place à l’année, avec un suivi de chantier à distance par photos.',
      'Volets battants alu de couleur, stores bannes à coffre, moustiquaires enroulables : les demandes les plus fréquentes à Saint-Pierre, Dolus, Le Château ou Saint-Trojan sont aussi celles que nous maîtrisons le mieux.',
    ],
    sections: [
      {
        title: 'Pergola bioclimatique sur l’île d’Oléron',
        text: [
          'Sur une terrasse oléronaise, la pergola doit d’abord couper le vent d’ouest. Nous posons des pergolas aluminium sur mesure à lames orientables motorisées : les lames se ferment à la première goutte grâce au capteur de pluie et s’ouvrent d’elles-mêmes par grand vent. Coulissants de verre et stores zip ferment un ou deux côtés sans masquer la vue.',
          'Nous avons notamment posé sur l’île une pergola bioclimatique anthracite, adossée à une maison aux volets bleus, qui abrite le coin repas et le salon de jardin.',
        ],
        href: '/prestations/pergolas/',
        label: 'Nos pergolas bioclimatiques',
      },
      {
        title: 'Fenêtres et baies vitrées face aux embruns',
        text: [
          'À Saint-Denis, La Cotinière ou Saint-Trojan, les menuiseries reçoivent le sel toute l’année. Nous posons des fenêtres PVC de la gamme Littoral de Janneau, des fenêtres et coulissants aluminium laqués Qualimarine, et des menuiseries bois ou bois-aluminium MéO pour les maisons de caractère, en rénovation sur dormant existant ou en dépose totale.',
        ],
        href: '/prestations/fenetres/',
        label: 'Nos fenêtres PVC, alu et bois',
      },
      {
        title: 'Portail aluminium et clôture sur mesure',
        text: [
          'Les portails HORIZAL sont assemblés mécaniquement, sans soudure, et laqués Qualimarine : pas de point de corrosion, un rinçage à l’eau claire deux fois par an suffit. Battant ou coulissant, motorisé, avec portillon et clôture assortis.',
        ],
        href: '/prestations/portails-clotures/',
        label: 'Nos portails et clôtures',
      },
      {
        title: 'Volets roulants, volets battants et portes de garage',
        text: [
          'Volets roulants motorisés Somfy posés en rénovation, volets battants aluminium EHRET pleins ou persiennés dans les couleurs de l’île, portes de garage sectionnelles Gypass : nous posons, et nous dépannons aussi les équipements déjà en place.',
        ],
        href: '/prestations/volets/',
        label: 'Nos volets et portes de garage',
      },
    ],
    communes: ['Saint-Pierre-d’Oléron', 'Dolus-d’Oléron', 'Le Château-d’Oléron', 'Saint-Trojan-les-Bains', 'Saint-Georges-d’Oléron', 'Saint-Denis-d’Oléron', 'La Brée-les-Bains', 'Le Grand-Village-Plage', 'Marennes', 'Bourcefranc-le-Chapus'],
    prestationsFocus: ['fenetres', 'portails-clotures', 'pergolas', 'stores', 'volets', 'verandas-extensions'],
    realisations: ['pergola-bioclimatique-ile-oleron', 'portail-portillon-horizal-vaux-sur-mer', 'store-banne-breuillet', 'volets-battants-alu-persiennes-saint-georges-de-didonne'],
    faq: [
      { q: 'Posez-vous des pergolas bioclimatiques sur l’île d’Oléron ?', a: 'Oui. Nous posons sur toute l’île des pergolas aluminium sur mesure à lames orientables, avec capteurs de pluie et de vent, coulissants de verre et stores zip en option. L’étude et le devis sont gratuits.' },
      { q: 'Dépannez-vous les volets roulants et les portails sur l’île ?', a: 'Oui, notre service dépannage se déplace sur l’île d’Oléron depuis l’agence de Breuillet, y compris sur des équipements que nous n’avons pas posés.' },
      { q: 'Quelles menuiseries choisir en bord de mer ?', a: 'Aluminium laqué Qualimarine ou PVC de gamme littorale, quincailleries inox, vitrages feuilletés et à contrôle solaire. Pour les portails, un laquage Qualimarine et un assemblage sans soudure sont indispensables.' },
      { q: 'Intervenez-vous pour une résidence secondaire ?', a: 'Oui, nous planifions les interventions selon vos présences sur l’île et vous envoyons un compte rendu photo à la fin du chantier.' },
    ],
    hero: { real: 'pergola-bioclimatique-ile-oleron' },
  },
  {
    slug: 'saujon',
    name: 'Saujon',
    h1: 'Menuiserie à Saujon : fenêtres, portes d’entrée, pergolas',
    metaTitle: 'Menuiserie à Saujon — Fenêtres, portes, pergolas, volets | LUZ',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à Saujon, Médis, Le Chay et Saint-Romain-de-Benet : fenêtres PVC et alu, baies vitrées, portes d’entrée MéO, pergolas bioclimatiques, volets et portails. Entreprise RGE, devis gratuit.',
    agence: 'royan',
    distance: 'Un quart d’heure de notre agence de Royan (Breuillet)',
    lead: 'Maisons en pierre du bourg, granges réhabilitées, pavillons proches de la Seudre : à Saujon, nous remplaçons fenêtres et portes d’entrée, ouvrons de grandes baies et posons pergolas, volets et portails depuis notre agence de Breuillet.',
    paragraphs: [
      'Saujon est l’une des communes où nous intervenons le plus. Dans une grange transformée en pièce à vivre, nous avons posé en dépose totale une grande baie vitrée aluminium Janneau, à la place de l’ancienne ouverture. Sur une maison en pierre, une porte d’entrée MéO laquée vert profond est coordonnée aux volets battants aluminium de la façade.',
      'Côté jardin, une pergola bioclimatique anthracite adossée à la maison dose l’ombre sur la terrasse grâce à ses lames orientables, sans masquer la vue.',
      'Élodie, responsable de l’agence, vient chez vous pour la première prise de cotes et vous présente le devis. Les produits sont à voir au showroom de Breuillet, à un quart d’heure.',
    ],
    sections: [
      {
        title: 'Fenêtres PVC et aluminium à Saujon',
        text: [
          'En rénovation, la fenêtre neuve se fixe sur le dormant existant s’il est sain ; en dépose totale, nous repartons de la maçonnerie pour gagner du vitrage. Fenêtres PVC de la gamme Littoral de Janneau, fenêtres et coulissants aluminium, menuiseries bois ou bois-aluminium MéO pour les maisons de caractère : le choix se fait selon la façade et le budget.',
        ],
        href: '/fenetre-royan/',
        label: 'Fenêtres à Royan et alentours',
      },
      {
        title: 'Pergola bioclimatique à Saujon',
        text: [
          'Lames orientables motorisées, capteurs de pluie et de vent, coulissants de verre ou stores zip en option : la pergola aluminium Concept Alu est fabriquée sur mesure et posée par nos équipes.',
        ],
        href: '/pergola-royan/',
        label: 'Pergolas bioclimatiques en pays royannais',
      },
    ],
    communes: ['Saujon', 'Médis', 'Le Chay', 'Saint-Romain-de-Benet', 'Sablonceaux', 'L’Éguille', 'Le Gua', 'Corme-Écluse', 'Saint-Sulpice-de-Royan', 'Semussac'],
    prestationsFocus: ['fenetres', 'portes-entree', 'pergolas', 'volets', 'portails-clotures', 'verandas-extensions'],
    realisations: ['baie-vitree-alu-janneau-saujon', 'porte-entree-meo-saujon', 'pergola-bioclimatique-saujon', 'fenetres-pvc-renovation-saint-sulpice-de-royan'],
    faq: [
      { q: 'Avez-vous une agence à Saujon ?', a: 'Notre agence la plus proche est à Breuillet, à un quart d’heure de Saujon. Nous nous déplaçons chez vous pour le métré et le devis, gratuitement.' },
      { q: 'Remplacez-vous des fenêtres en rénovation à Saujon ?', a: 'Oui, en rénovation sur dormant existant ou en dépose totale, en PVC, aluminium, bois ou bois-aluminium. Nous sommes certifiés RGE : les aides restent accessibles sous conditions.' },
      { q: 'Dépannez-vous les volets roulants à Saujon ?', a: 'Oui, notre service dépannage intervient à Saujon sur les volets, stores, portails et portes de garage, même posés par un autre installateur.' },
    ],
    hero: { real: 'porte-entree-meo-saujon' },
  },
  {
    slug: 'saint-sulpice-de-royan',
    name: 'Saint-Sulpice-de-Royan',
    h1: 'Menuiserie à Saint-Sulpice-de-Royan : fenêtres PVC, alu, volets',
    metaTitle: 'Fenêtres PVC et menuiserie à Saint-Sulpice-de-Royan | LUZ',
    metaDescription:
      'Fenêtres PVC et aluminium, portes d’entrée, volets roulants, portails et stores à Saint-Sulpice-de-Royan. Agence LUZ à Breuillet, la commune voisine. Entreprise RGE, fabricants français, devis gratuit.',
    agence: 'royan',
    distance: 'Notre agence de Breuillet est dans la commune voisine',
    lead: 'Saint-Sulpice-de-Royan touche Breuillet, où se trouve notre agence : c’est chez nous. Nous y remplaçons des fenêtres PVC et aluminium, et posons portes d’entrée, volets, portails et stores.',
    paragraphs: [
      'À Saint-Sulpice-de-Royan, nous avons remplacé une porte-fenêtre et une fenêtre par des menuiseries PVC blanches, posées en rénovation sur le dormant existant : aucun dégât sur les finitions intérieures, et la lumière retrouvée côté jardin.',
      'À Breuillet, tout près, nous avons posé un portail aluminium HORIZAL, un store banne et un carport sur mesure. Le showroom présente des menuiseries Janneau et MéO, une pergola et une véranda Concept Alu.',
    ],
    sections: [
      {
        title: 'Fenêtres PVC à Saint-Sulpice-de-Royan',
        text: [
          'Le PVC offre le meilleur rapport entre isolation et prix, et ne demande aucun entretien. Nous posons la gamme Littoral de Janneau, conçue pour le climat de la côte : ouvrant droit ou galbé, double ou triple vitrage, blanc ou couleur, avec volet roulant intégré si vous le souhaitez.',
          'Comptez de 500 à 900 € par fenêtre PVC standard, pose comprise, selon les dimensions et le vitrage. LUZ est certifiée RGE : MaPrimeRénov’, les primes CEE et la TVA à 5,5 % sont accessibles sous conditions.',
        ],
        href: '/fenetre-royan/',
        label: 'Fenêtres à Royan et alentours',
      },
      {
        title: 'Volets roulants : pose et dépannage',
        text: [
          'Volets roulants motorisés ou solaires posés sans toucher à la fenêtre, et dépannage des volets déjà en place, toutes marques.',
        ],
        href: '/volet-roulant-royan/',
        label: 'Volets roulants à Royan',
      },
    ],
    communes: ['Saint-Sulpice-de-Royan', 'Breuillet', 'Royan', 'Médis', 'Saujon', 'Vaux-sur-Mer', 'Saint-Augustin', 'Mornac-sur-Seudre', 'L’Éguille'],
    prestationsFocus: ['fenetres', 'portes-entree', 'volets', 'portails-clotures', 'stores', 'pergolas'],
    realisations: ['fenetres-pvc-renovation-saint-sulpice-de-royan', 'portail-alu-horizal-breuillet', 'store-banne-breuillet', 'carport-sur-mesure-breuillet'],
    faq: [
      { q: 'Combien coûte une fenêtre PVC à Saint-Sulpice-de-Royan ?', a: 'De 500 à 900 € pour une fenêtre PVC standard, pose comprise, selon les dimensions, le vitrage et le type de pose. Le devis est gratuit, après métré à domicile.' },
      { q: 'Où voir les fenêtres avant de choisir ?', a: 'Au showroom de notre agence, 54C route du Magarin à Breuillet, la commune voisine : vous manipulez les ouvrants et comparez coloris et vitrages.' },
      { q: 'Qui pose les fenêtres ?', a: 'Nos propres poseurs, salariés de LUZ. Nous ne sous-traitons pas la pose.' },
    ],
    hero: { real: 'fenetres-pvc-renovation-saint-sulpice-de-royan' },
  },
  {
    slug: 'la-tremblade',
    name: 'La Tremblade',
    h1: 'Menuiserie à La Tremblade et sur la presqu’île d’Arvert',
    metaTitle: 'Menuiserie à La Tremblade, Arvert, Étaules — Fenêtres, portails | LUZ',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à La Tremblade, Ronce-les-Bains, Arvert, Étaules et Les Mathes : fenêtres, portes d’entrée MéO, portails HORIZAL, vérandas, pergolas, stores. Devis gratuit depuis notre agence de Breuillet.',
    agence: 'royan',
    distance: 'Une vingtaine de minutes de notre agence de Royan (Breuillet)',
    lead: 'De Ronce-les-Bains à Étaules, la presqu’île d’Arvert mêle maisons de pays, villas de bord de mer et résidences secondaires. Depuis Breuillet, nous y posons fenêtres, portes d’entrée, portails, vérandas et pergolas choisis pour tenir face au sel et au vent.',
    paragraphs: [
      'À La Tremblade, nous avons posé une porte d’entrée MéO, bois à l’intérieur et aluminium laqué rouge à l’extérieur. À Étaules, deux portails HORIZAL en aluminium ont pris place entre des piliers de pierre anciens, dont un modèle à volutes qui reprend l’esprit du fer forgé, sans soudure et sans entretien.',
      'À Arvert, un garde-corps aluminium à barreaux sécurise une terrasse ; aux Mathes, nous avons posé une véranda Concept Alu.',
      'Sur la presqu’île, nous privilégions l’aluminium laqué Qualimarine, la quincaillerie inox et, pour les fenêtres PVC, la gamme Littoral de Janneau. Pour une résidence secondaire, les rendez-vous sont calés sur vos présences.',
    ],
    sections: [
      {
        title: 'Portail et clôture en bord de mer',
        text: [
          'Les portails HORIZAL sont assemblés mécaniquement, sans soudure, et laqués Qualimarine : pas de point de corrosion. Battants ou coulissants, motorisés, avec portillon et clôture assortis.',
        ],
        href: '/portail-royan/',
        label: 'Portails aluminium en pays royannais',
      },
      {
        title: 'Fenêtres et portes d’entrée',
        text: [
          'Fenêtres PVC, aluminium, bois ou bois-aluminium en rénovation ou en dépose totale, et plus de 380 modèles de portes d’entrée MéO et Janneau, à voir au showroom de Breuillet.',
        ],
        href: '/fenetre-royan/',
        label: 'Fenêtres à Royan et alentours',
      },
    ],
    communes: ['La Tremblade', 'Ronce-les-Bains', 'Arvert', 'Étaules', 'Chaillevette', 'Les Mathes', 'La Palmyre', 'Saint-Augustin', 'Mornac-sur-Seudre', 'Breuillet'],
    prestationsFocus: ['fenetres', 'portes-entree', 'portails-clotures', 'verandas-extensions', 'pergolas', 'stores'],
    realisations: ['portail-alu-horizal-etaules', 'porte-entree-meo-ruisseau-la-tremblade', 'portail-portillon-horizal-etaules', 'veranda-concept-alu-les-mathes'],
    faq: [
      { q: 'Intervenez-vous à La Tremblade et à Ronce-les-Bains ?', a: 'Oui, toute la presqu’île d’Arvert est suivie par notre agence de Breuillet. Le déplacement pour le métré et le devis est gratuit.' },
      { q: 'Quelles menuiseries choisir sur la presqu’île d’Arvert ?', a: 'Aluminium laqué Qualimarine ou PVC de gamme littorale, quincaillerie inox et vitrage à contrôle solaire sur les façades les plus exposées. Pour un portail, un assemblage sans soudure évite les points de corrosion.' },
      { q: 'Dépannez-vous les volets et les portails à Arvert et La Tremblade ?', a: 'Oui, notre service dépannage se déplace sur toute la presqu’île, y compris sur des équipements que nous n’avons pas posés.' },
    ],
    hero: { real: 'portail-alu-horizal-etaules' },
  },
  {
    slug: 'marennes',
    name: 'Marennes',
    h1: 'Menuiserie à Marennes : fenêtres, portails, pergolas, volets',
    metaTitle: 'Menuiserie à Marennes — Fenêtres, portails, pergolas, volets | LUZ',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à Marennes, Bourcefranc-le-Chapus et dans le bassin de Marennes : fenêtres PVC et alu, portes d’entrée, portails HORIZAL, pergolas, volets et stores. Entreprise RGE, devis gratuit.',
    agence: 'royan',
    distance: 'Environ 25 minutes de notre agence de Royan (Breuillet)',
    lead: 'Entre la Seudre et le pont d’Oléron, Marennes et Bourcefranc-le-Chapus font partie du secteur de notre agence de Breuillet. Nous y posons fenêtres, portes d’entrée, portails, pergolas, volets et stores adaptés à l’air marin.',
    paragraphs: [
      'Le bassin de Marennes partage le climat de l’île d’Oléron et de la presqu’île d’Arvert, où nous posons régulièrement : une pergola bioclimatique sur l’île, des portails HORIZAL à Étaules, une porte d’entrée MéO à La Tremblade. Les mêmes choix s’y imposent : aluminium laqué Qualimarine, quincaillerie inox, PVC de la gamme Littoral de Janneau.',
      'Un conseiller LUZ vient chez vous pour les cotes et le devis ; vous n’avez pas à vous déplacer. Si vous voulez voir les produits, le showroom de Breuillet présente des menuiseries Janneau et MéO, une pergola et une véranda Concept Alu.',
    ],
    sections: [
      {
        title: 'Fenêtres et volets face à l’air marin',
        text: [
          'Fenêtres PVC ou aluminium en rénovation ou en dépose totale, volets roulants motorisés ou solaires posés sans toucher à la maçonnerie, volets battants aluminium EHRET qui ne se repeignent pas.',
        ],
        href: '/prestations/fenetres/',
        label: 'Nos fenêtres PVC, alu et bois',
      },
      {
        title: 'Portails, pergolas et stores',
        text: [
          'Portails HORIZAL sans soudure, pergolas bioclimatiques à capteurs de pluie et de vent, stores bannes à coffre avec capteur vent : des équipements choisis pour un secteur exposé.',
        ],
        href: '/prestations/portails-clotures/',
        label: 'Nos portails et clôtures',
      },
    ],
    communes: ['Marennes', 'Bourcefranc-le-Chapus', 'Hiers-Brouage', 'Saint-Just-Luzac', 'Nieulle-sur-Seudre', 'Saint-Sornin', 'Le Gua', 'Île d’Oléron'],
    prestationsFocus: ['fenetres', 'portes-entree', 'portails-clotures', 'pergolas', 'volets', 'stores'],
    realisations: ['pergola-bioclimatique-ile-oleron', 'portail-alu-horizal-etaules', 'porte-entree-meo-ruisseau-la-tremblade', 'store-banne-breuillet'],
    faq: [
      { q: 'Intervenez-vous à Marennes et à Bourcefranc-le-Chapus ?', a: 'Oui, le bassin de Marennes est suivi par notre agence de Breuillet, comme l’île d’Oléron. Le déplacement pour le métré et le devis est gratuit.' },
      { q: 'Dépannez-vous les volets roulants à Marennes ?', a: 'Oui, notre service dépannage se déplace à Marennes et dans les communes voisines, y compris sur des équipements que nous n’avons pas posés.' },
      { q: 'Êtes-vous certifiés RGE ?', a: 'Oui. Cette certification conditionne MaPrimeRénov’, les primes CEE et la TVA à 5,5 % pour le remplacement de fenêtres, sous conditions. Nous montons le dossier avec vous.' },
    ],
    hero: { real: 'pergola-bioclimatique-ile-oleron' },
  },
  {
    slug: 'pons',
    name: 'Pons',
    h1: 'Menuiserie à Pons : fenêtres, portes d’entrée, vérandas',
    metaTitle: 'Menuiserie à Pons — Fenêtres, portes, vérandas, portails | LUZ',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à Pons, Gémozac et Saint-Genis-de-Saintonge : fenêtres PVC, alu et bois, portes d’entrée MéO, vérandas, pergolas, portails. Entreprise RGE, showroom à Jonzac, devis gratuit.',
    agence: 'jonzac',
    distance: 'Une vingtaine de minutes de notre agence de Jonzac',
    lead: 'Maisons anciennes de la cité médiévale, logis charentais, pavillons des alentours : à Pons, nous remplaçons fenêtres et portes d’entrée en respectant les façades, et posons vérandas, pergolas et portails depuis notre agence de Jonzac.',
    paragraphs: [
      'Sur une maison ancienne de Pons, nous avons posé en dépose totale des fenêtres PVC Janneau à petits bois incorporés dans le vitrage : l’allure d’origine, l’isolation en plus. À Gémozac, une porte d’entrée cintrée MéO, bois à l’intérieur et aluminium à l’extérieur, a été fabriquée sur gabarit pour une ouverture en plein cintre.',
      'À Saint-Genis-de-Saintonge, nous avons remplacé toutes les menuiseries d’une maison charentaise en pierre, et posé ailleurs des fenêtres bois-aluminium MéO sur une façade en pierre de taille.',
      'Dans le centre ancien, les projets peuvent dépendre de l’avis de l’Architecte des Bâtiments de France : nous proposons des gammes bois ou d’aspect traditionnel et préparons les pièces de la déclaration préalable.',
    ],
    sections: [
      {
        title: 'Fenêtres à Pons : PVC, bois ou bois-aluminium',
        text: [
          'PVC à petits bois pour un budget maîtrisé, bois des gammes Patrimoine et Tradition de Janneau pour les façades protégées, bois-aluminium MéO pour ne plus repeindre l’extérieur : nous vous guidons selon la maison et son exposition.',
        ],
        href: '/fenetre-jonzac/',
        label: 'Fenêtres à Jonzac et alentours',
      },
      {
        title: 'Vérandas et pergolas',
        text: [
          'Vérandas, extensions à toit plat et pergolas bioclimatiques Concept Alu sont exposées dans notre showroom de Saint-Germain-de-Lusignan, à une vingtaine de minutes de Pons.',
        ],
        href: '/veranda-jonzac/',
        label: 'Vérandas à Jonzac et alentours',
      },
    ],
    communes: ['Pons', 'Bougneau', 'Avy', 'Belluire', 'Pérignac', 'Mazerolles', 'Fléac-sur-Seugne', 'Saint-Léger', 'Gémozac', 'Saint-Genis-de-Saintonge'],
    prestationsFocus: ['fenetres', 'portes-entree', 'verandas-extensions', 'pergolas', 'portails-clotures', 'volets'],
    realisations: ['fenetres-pvc-petits-bois-pons', 'porte-entree-cintree-meo-gemozac', 'fenetres-pvc-volets-alu-saint-genis-de-saintonge', 'fenetres-bois-alu-meo-saint-genis-de-saintonge'],
    faq: [
      { q: 'Avez-vous une agence à Pons ?', a: 'Non : Pons est suivie par notre agence de Jonzac, à Saint-Germain-de-Lusignan, à une vingtaine de minutes. Nous nous déplaçons chez vous gratuitement pour le métré et le devis.' },
      { q: 'Posez-vous des fenêtres dans le centre ancien de Pons ?', a: 'Oui. Nous proposons des menuiseries bois, PVC à petits bois ou aluminium d’aspect traditionnel et préparons les pièces de la déclaration préalable lorsque l’avis de l’Architecte des Bâtiments de France est requis.' },
      { q: 'Fabriquez-vous des portes d’entrée cintrées ?', a: 'Oui, les portes MéO sont fabriquées sur mesure, y compris cintrées sur gabarit, à tierce ou à deux vantaux.' },
    ],
    hero: { real: 'fenetres-pvc-volets-alu-saint-genis-de-saintonge' },
  },
  {
    slug: 'montendre',
    name: 'Montendre',
    h1: 'Menuiserie à Montendre : fenêtres, portails, vérandas',
    metaTitle: 'Menuiserie à Montendre — Fenêtres, portails, vérandas | LUZ',
    metaDescription:
      'Fenêtres & Vérandas LUZ intervient à Montendre, Montlieu-la-Garde, Montguyon et Bussac-Forêt : fenêtres PVC, alu et bois, portes d’entrée, portails et clôtures HORIZAL, vérandas, pergolas. Entreprise RGE, devis gratuit.',
    agence: 'jonzac',
    distance: 'Une vingtaine de minutes de notre agence de Jonzac',
    lead: 'Montendre et le sud de la Haute-Saintonge, jusqu’à Montlieu-la-Garde et Montguyon, sont suivis par notre agence de Jonzac. Nous y remplaçons des fenêtres et posons portes d’entrée, portails, clôtures, vérandas et pergolas.',
    paragraphs: [
      'À Montendre, nous avons remplacé les fenêtres bois d’une maison de maître par des fenêtres PVC blanches Janneau à petits bois, posées en rénovation : les proportions d’origine sont respectées. Nous y avons aussi posé un portillon et des panneaux de clôture HORIZAL anthracite, sur muret, en limite de propriété.',
      'Plus au sud, à Val-de-Livenne, une porte d’entrée et des menuiseries aluminium ont été posées par la même équipe : notre secteur couvre aussi le nord de la Gironde, jusqu’à Blaye.',
      'Votre technico-commercial prend les cotes chez vous, notre métreur les vérifie avant la commande, puis nos poseurs salariés installent. Le showroom de 200 m² de Saint-Germain-de-Lusignan est à une vingtaine de minutes.',
    ],
    sections: [
      {
        title: 'Fenêtres à Montendre',
        text: [
          'Fenêtres PVC, aluminium, bois ou bois-aluminium, en rénovation sur dormant existant ou en dépose totale. LUZ est certifiée RGE : MaPrimeRénov’, les primes CEE et la TVA à 5,5 % sont accessibles sous conditions.',
        ],
        href: '/fenetre-jonzac/',
        label: 'Fenêtres à Jonzac et alentours',
      },
      {
        title: 'Portail, portillon et clôture',
        text: [
          'Portails battants ou coulissants HORIZAL, motorisés, avec portillon et clôture assortis : l’aluminium est assemblé sans soudure et ne demande aucun entretien.',
        ],
        href: '/prestations/portails-clotures/',
        label: 'Nos portails et clôtures',
      },
    ],
    communes: ['Montendre', 'Chardes', 'Coux', 'Souméras', 'Bussac-Forêt', 'Chepniers', 'Montlieu-la-Garde', 'Montguyon', 'Corignac', 'Val-de-Livenne'],
    prestationsFocus: ['fenetres', 'portes-entree', 'portails-clotures', 'verandas-extensions', 'pergolas', 'volets'],
    realisations: ['fenetres-pvc-renovation-montendre', 'portillon-cloture-horizal-montendre', 'porte-entree-cybele-menuiseries-alu-val-de-livenne', 'fenetres-pvc-anthracite-clion'],
    faq: [
      { q: 'Intervenez-vous à Montendre ?', a: 'Oui, Montendre, Montlieu-la-Garde et Montguyon sont suivis par notre agence de Jonzac. Le déplacement pour le métré et le devis est gratuit.' },
      { q: 'Peut-on garder l’aspect d’origine en changeant ses fenêtres ?', a: 'Oui. Petits bois, moulures et proportions peuvent être repris en PVC, en bois ou en aluminium : c’est ce que nous avons fait sur une maison de maître de Montendre.' },
      { q: 'Dépannez-vous les volets et les portails à Montendre ?', a: 'Oui, notre service dépannage intervient à Montendre et dans les communes voisines, même sur des équipements posés par un autre installateur.' },
    ],
    hero: { real: 'fenetres-pvc-renovation-montendre' },
  },
];

export const villeBySlug = (slug: string) => villes.find((v) => v.slug === slug);
