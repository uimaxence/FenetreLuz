import type { Faq } from './prestations';

/** Pages produit × ville d'agence : Royan depuis le lancement, Jonzac depuis décembre 2026 (requêtes relevées dans la Search Console). */
export type Croisee = {
  slug: string; // ex. veranda-royan, pergola-jonzac
  produit: string; // libellé produit
  prestation: string; // slug prestation mère
  ville: 'Royan' | 'Jonzac';
  agence: 'royan' | 'jonzac';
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
  realisationsTitle?: string; // titre du bloc de chantiers, si l'accord du libellé produit ne convient pas
  formTitle?: string; // titre du formulaire de devis
  projet?: string; // projet présélectionné dans le formulaire (valeurs de DevisForm)
};

export const croisees: Croisee[] = [
  {
    slug: 'fenetre-royan',
    projet: 'fenetres-portes',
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
      {
        title: 'Fenêtres PVC à Royan : la gamme Littoral de Janneau',
        text: [
          'C’est la fenêtre que nous posons le plus souvent en rénovation, de Royan à Saint-Sulpice-de-Royan : ouvrant droit ou galbé, double ou triple vitrage, blanc ou finitions plaxées de couleur. Le PVC ne se repeint pas et ne craint pas le sel : un lavage à l’eau suffit.',
          'Fenêtres, portes-fenêtres et baies se commandent sur mesure, avec ou sans petits bois, et peuvent recevoir un volet roulant intégré.',
        ],
      },
      {
        title: 'Fenêtres aluminium et baies coulissantes',
        text: [
          'La gamme Estival Évolution de Janneau couvre les fenêtres et les coulissants aluminium : deux ou trois rails, galandage pour faire disparaître les vantaux dans le mur, seuils plats accessibles. Les profils fins laissent la place au vitrage, ce qui compte quand la pièce donne sur le jardin ou sur la mer.',
          'À Saujon, nous avons posé en dépose totale une grande baie vitrée aluminium dans l’ouverture d’une grange transformée en pièce à vivre. En bord de mer, le laquage Qualimarine protège l’aluminium de la corrosion.',
        ],
      },
      {
        title: 'Du premier rendez-vous à la pose',
        text: [
          'Après la visite et le devis, les menuiseries sont fabriquées en France en 6 à 10 semaines une fois les cotes validées. En rénovation, une équipe pose en moyenne quatre à six fenêtres par jour : une maison complète est le plus souvent terminée en un à trois jours, finitions comprises.',
          'La pose est couverte par notre assurance décennale et les menuiseries par la garantie de leur fabricant. Le service après-vente est assuré depuis Breuillet.',
        ],
      },
      {
        title: 'Royan, Saujon, Saint-Sulpice-de-Royan : où nous intervenons',
        text: [
          'Depuis Breuillet, nous remplaçons des fenêtres à Royan, Saint-Georges-de-Didonne, Vaux-sur-Mer, Saint-Palais-sur-Mer, Saint-Sulpice-de-Royan, Saujon, Semussac et Meschers, sur la presqu’île d’Arvert jusqu’à La Tremblade, et autour de Marennes. Le déplacement pour le métré et le devis est gratuit.',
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
      { q: 'Fenêtre PVC ou aluminium à Royan ?', a: 'Le PVC isole légèrement mieux à prix égal et ne demande aucun entretien ; l’aluminium offre des profils plus fins, de plus grandes dimensions et un rendu plus contemporain. Sur le littoral, les deux conviennent, à condition de choisir une quincaillerie inox et, pour l’aluminium, un laquage Qualimarine.' },
      { q: 'Combien de temps faut-il pour changer ses fenêtres ?', a: 'Comptez 6 à 10 semaines de fabrication après validation des cotes, puis un à trois jours de pose pour une maison complète en rénovation.' },
      { q: 'Posez-vous des fenêtres dans les secteurs protégés de Royan ?', a: 'Oui. Nous préparons les pièces de la déclaration préalable (coupes, coloris, profils) et proposons des gammes bois ou aluminium d’aspect traditionnel, acceptées par les Architectes des Bâtiments de France.' },
    ],
    hero: { real: 'baie-vitree-alu-janneau-saujon' },
    heroAlt: 'Baie vitrée aluminium posée par LUZ dans une façade en pierre à Saujon',
    ctaTitle: 'Vos fenêtres à Royan&nbsp;: parlons-en.',
  },
  {
    slug: 'porte-entree-royan',
    projet: 'fenetres-portes',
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
    projet: 'veranda-extension',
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
      { q: 'Peut-on voir une véranda avant de se décider ?', a: 'Oui : une véranda Concept Alu est exposée dans notre showroom de Breuillet et une autre dans celui de Jonzac. Nous pouvons aussi vous montrer des réalisations en pays royannais.' },
    ],
    hero: { real: 'veranda-concept-alu-les-mathes' },
  },
  {
    slug: 'pergola-royan',
    projet: 'pergola-carport',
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
      {
        title: 'Comment fonctionne une pergola bioclimatique ?',
        text: [
          'La toiture est faite de lames aluminium orientables de 0 à 160°. Ouvertes, elles laissent passer le soleil et l’air ; inclinées, elles font de l’ombre tout en ventilant la terrasse ; fermées, elles forment un toit étanche dont l’eau s’évacue par les poteaux.',
          'Adossée à la façade ou autoportée au bord de la piscine, la structure se compose aussi en plusieurs modules accolés pour couvrir une grande terrasse : c’est ce que nous avons fait en pays royannais avec une double pergola.',
        ],
      },
      {
        title: 'Nos pergolas posées autour de Royan',
        text: [
          'À Saujon, une pergola anthracite adossée dose l’ombre sur la terrasse sans masquer le jardin. À Semussac, une pergola blanche couvre la terrasse d’une maison de plain-pied. En pays royannais, une autre réunit coulissants de verre et store zip pour rester à l’abri du vent, et sur l’île d’Oléron une pergola abrite le coin repas d’une maison aux volets bleus.',
          'Chaque projet commence par une visite : Steve Peponnet, responsable de l’activité Concept Alu, relève l’orientation, le vent dominant et le support de fixation, façade ou dalle, avant de dessiner la structure.',
        ],
      },
      {
        title: 'Pergola à lames ou pergola à toile ?',
        text: [
          'La pergola à toile Soliso, une toile rétractable tendue sur une structure aluminium, est plus légère et plus économique. Elle protège très bien du soleil et tient bien au vent, mais ne remplace pas un toit par temps de pluie. Nous vous aidons à choisir selon l’usage, l’exposition et le budget.',
        ],
      },
      {
        title: 'Autorisation et pose',
        text: [
          'Au-delà de 5 m² d’emprise au sol, une pergola demande une déclaration préalable en mairie, et un permis de construire au-delà de 20 m². Nous fournissons les plans du dossier. Nos équipes posent ensuite la structure et raccordent moteurs, capteurs et éclairage.',
        ],
      },
    ],
    points: [
      { title: 'Tenue au vent', text: 'Structures dimensionnées pour le littoral, anémomètre de sécurité.' },
      { title: 'Évolutive', text: 'Coulissants, stores, LED, chauffage ajoutables après coup.' },
      { title: 'Pergola exposée', text: 'À tester dans nos showrooms de Breuillet et de Jonzac.' },
      { title: 'Agence à Breuillet', text: 'Étude et suivi par Steve, responsable Concept Alu, et Élodie.' },
    ],
    realisations: ['pergola-coulissants-verre-store-zip-pays-royannais', 'double-pergola-bioclimatique-pays-royannais', 'pergola-blanche-sur-mesure-pays-royannais', 'pergola-semussac', 'pergola-bioclimatique-ile-oleron'],
    faq: [
      { q: 'Quel prix pour une pergola bioclimatique à Royan ?', a: 'De 8 000 à 15 000 € posée pour 12 à 20 m² à lames motorisées, hors coulissants et stores. Devis gratuit après visite.' },
      { q: 'Une pergola résiste-t-elle aux tempêtes du littoral ?', a: 'Oui : fixations renforcées, lames qui s’ouvrent automatiquement au-delà d’un seuil de vent, stores zip qui se replient. Nos pergolas sont posées à Royan, Saint-Palais, Oléron et La Tremblade depuis des années.' },
      { q: 'Faut-il une autorisation pour une pergola à Royan ?', a: 'Une déclaration préalable en mairie au-delà de 5 m² d’emprise au sol, un permis de construire au-delà de 20 m². Nous fournissons les plans nécessaires au dossier.' },
      { q: 'Une pergola bioclimatique est-elle étanche ?', a: 'Lames fermées, la toiture est étanche à la pluie et l’eau s’évacue par les poteaux. Ce n’est pas une pièce fermée comme une véranda : la pergola reste un espace extérieur.' },
      { q: 'Peut-on fermer la pergola plus tard ?', a: 'Oui. Coulissants de verre, stores zip, éclairage LED et chauffage peuvent être ajoutés après la pose : tout est prévu dès la conception.' },
    ],
    hero: { real: 'pergola-bioclimatique-saujon' },
  },
  {
    slug: 'portail-royan',
    projet: 'portail-cloture',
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
    projet: 'stores',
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
  {
    slug: 'volet-roulant-royan',
    projet: 'volets-garage',
    produit: 'Volet roulant',
    prestation: 'volets',
    ville: 'Royan',
    agence: 'royan',
    h1: 'Volets roulants à Royan : pose, motorisation et dépannage',
    metaTitle: 'Volet roulant à Royan — Pose, motorisation Somfy, dépannage | LUZ Royan',
    metaDescription:
      'Pose de volets roulants motorisés ou solaires à Royan, Saujon, Saint-Georges-de-Didonne et Saint-Palais-sur-Mer : rénovation sans travaux, motorisation Somfy, dépannage toutes marques. Devis gratuit, agence de Breuillet.',
    lead: 'Volets à manivelle fatigués, moteur en panne ou fenêtres sans fermeture : notre agence de Breuillet pose des volets roulants sur mesure à Royan et sur la Côte de Beauté, et dépanne ceux qui sont déjà en place.',
    sections: [
      {
        title: 'Poser un volet roulant sans toucher à la fenêtre',
        text: [
          'En rénovation, le volet roulant se pose en coffre extérieur ou sous le linteau, sans toucher à la fenêtre et sans reprise de maçonnerie : comptez une demi-journée par ouverture. Si vous changez aussi vos fenêtres, le bloc-baie réunit volet et menuiserie en un seul ensemble isolé.',
          'Le tablier est en lames d’aluminium injectées de mousse, dans la couleur de vos menuiseries. Nous posons des volets Janneau et Soprofen, fabriqués sur mesure.',
        ],
      },
      {
        title: 'Motorisation filaire, radio ou solaire',
        text: [
          'Les volets sont motorisés par Somfy : commande murale, télécommande individuelle ou centralisée pour tout fermer d’un geste le soir. Le volet solaire fonctionne sans câblage : pas de saignée dans les murs, ce qui en fait la solution la plus simple en rénovation.',
          'Avec la box TaHoma, vous ouvrez et fermez vos volets depuis votre téléphone. C’est utile pour une résidence secondaire que l’on veut fermer ou aérer à distance.',
        ],
      },
      {
        title: 'Volet bloqué, moteur en panne : nous dépannons',
        text: [
          'Tablier bloqué, moteur qui ne répond plus, sangle cassée, lames abîmées après un coup de vent : notre service dépannage intervient à Royan et dans tout le pays royannais, y compris sur des volets que nous n’avons pas posés. Le forfait déplacement et diagnostic est de 121 € TTC.',
        ],
      },
      {
        title: 'Volets battants et portes de garage',
        text: [
          'Pour garder l’allure d’une villa, les volets battants aluminium EHRET, pleins ou persiennés, ne demandent aucune peinture : nous en avons posé à Saint-Georges-de-Didonne, face aux embruns. Nous installons aussi des portes de garage sectionnelles Gypass, motorisées et assorties à la façade.',
        ],
      },
    ],
    points: [
      { title: 'Sans travaux', text: 'Une demi-journée par fenêtre en rénovation.' },
      { title: 'Somfy', text: 'Filaire, radio ou solaire, pilotage au téléphone.' },
      { title: 'Dépannage', text: 'Toutes marques, forfait diagnostic 121 € TTC.' },
      { title: 'Agence à Breuillet', text: 'À dix minutes de Royan, poseurs salariés LUZ.' },
    ],
    realisations: ['volets-battants-alu-persiennes-saint-georges-de-didonne', 'porte-garage-sectionnelle-gypass-verte-pays-royannais', 'fenetres-pvc-renovation-saint-sulpice-de-royan'],
    realisationsTitle: 'Volets et fermetures en pays royannais : nos chantiers',
    faq: [
      { q: 'Combien coûte un volet roulant motorisé à Royan ?', a: 'De 500 à 1 000 € posé par fenêtre selon les dimensions, le type de coffre et la motorisation. Les volets solaires, sans câblage, sont un peu plus chers mais évitent les travaux électriques.' },
      { q: 'Peut-on motoriser des volets roulants existants ?', a: 'Oui, dans la plupart des cas : le moteur Somfy remplace la manivelle ou la sangle dans le coffre existant. Nous vérifions sur place l’état du tablier et de l’axe.' },
      { q: 'Réparez-vous les volets roulants en panne à Royan ?', a: 'Oui : remplacement de moteur, de tablier, de sangle ou de manivelle, sur toutes les marques. Le forfait déplacement et diagnostic est de 121 € TTC ; les pièces sont chiffrées avant l’intervention.' },
      { q: 'Y a-t-il des aides pour poser des volets ?', a: 'Les volets isolants bénéficient de la TVA à 5,5 % en rénovation, sous conditions. Nous vous indiquons ce qui s’applique à votre projet au moment du devis.' },
    ],
    hero: { real: 'volets-battants-alu-persiennes-saint-georges-de-didonne' },
    heroAlt: 'Volets aluminium gris posés par LUZ sur une villa de Saint-Georges-de-Didonne',
    ctaTitle: 'Vos volets roulants à Royan&nbsp;: parlons-en.',
    formTitle: 'Vos volets à Royan',
  },
  {
    slug: 'fenetre-jonzac',
    projet: 'fenetres-portes',
    produit: 'Fenêtres',
    prestation: 'fenetres',
    ville: 'Jonzac',
    agence: 'jonzac',
    h1: 'Fenêtres à Jonzac : PVC, aluminium, bois ou bois-aluminium',
    metaTitle: 'Fenêtres à Jonzac — PVC, alu, bois, pose RGE | LUZ Jonzac',
    metaDescription:
      'Remplacement et pose de fenêtres PVC, aluminium, bois et bois-alu à Jonzac, Pons, Montendre, Mirambeau et en Haute-Saintonge. Fabricants français MéO et Janneau, entreprise RGE, showroom de 200 m². Devis gratuit.',
    lead: 'Maisons charentaises en pierre, pavillons à rénover, constructions neuves : depuis notre agence de Saint-Germain-de-Lusignan, nous remplaçons vos fenêtres à Jonzac et dans toute la Haute-Saintonge avec des menuiseries françaises MéO et Janneau.',
    sections: [
      {
        title: 'Quel matériau pour une maison charentaise ?',
        text: [
          'Le PVC est le choix le plus fréquent en rénovation : très bonne isolation, aucun entretien, et des petits bois qui respectent les proportions des façades anciennes. À Saint-Genis-de-Saintonge, nous avons remplacé toutes les menuiseries d’une maison en pierre par des fenêtres PVC blanches Janneau, associées à des volets battants aluminium bleu profond.',
          'L’aluminium permet des profils fins et de grandes baies : à Jonzac, une baie coulissante à trois vantaux ouvre le pignon d’une maison en pierre sur le jardin. Sur un domaine du Jonzacais, des fenêtres aluminium Janneau à parcloses moulurées reprennent le dessin des menuiseries bois d’origine.',
          'Pour les maisons de caractère, le bois garde moulures et petits bois, et le bois-aluminium MéO associe le bois à l’intérieur et un extérieur aluminium qui ne se repeint pas.',
        ],
      },
      {
        title: 'Pose en rénovation ou dépose totale',
        text: [
          'En rénovation, la fenêtre neuve se fixe sur le dormant existant s’il est sain : le chantier est rapide et les finitions intérieures restent intactes. C’est ainsi que nous avons remplacé les fenêtres bois d’une maison de maître à Montendre. En dépose totale, nous retirons l’ancien bâti jusqu’à la maçonnerie pour gagner du vitrage et traiter les ponts thermiques, comme à Pons sur une maison ancienne.',
          'Votre technico-commercial prend les premières cotes chez vous et vous indique la solution adaptée. Notre métreur vérifie les mesures avant la commande, puis nos poseurs salariés installent vos fenêtres.',
        ],
      },
      {
        title: 'Un showroom de 200 m² aux portes de Jonzac',
        text: [
          'À Saint-Germain-de-Lusignan, à deux minutes du centre de Jonzac, vous manipulez les ouvrants MéO et Janneau, comparez les matériaux, les coloris et les vitrages, et repartez avec un chiffrage clair. Le showroom est ouvert du lundi au vendredi, et le samedi sur rendez-vous.',
        ],
      },
      {
        title: 'Délais, aides et garanties',
        text: [
          'Les menuiseries sont fabriquées en France en 6 à 10 semaines après validation des cotes. En rénovation, une équipe pose en moyenne quatre à six fenêtres par jour.',
          'LUZ est certifiée RGE : MaPrimeRénov’, les primes CEE et la TVA à 5,5 % restent accessibles sous conditions, et nous montons le dossier avec vous. La pose est couverte par notre assurance décennale.',
        ],
      },
    ],
    points: [
      { title: 'MéO et Janneau', text: 'Deux fabricants français, garanties fabricant.' },
      { title: 'Showroom de 200 m²', text: 'Ouvrants à manipuler, coloris et vitrages à comparer.' },
      { title: 'Entreprise RGE', text: 'MaPrimeRénov’, CEE et TVA à 5,5 % sous conditions.' },
      { title: 'Poseurs salariés', text: 'Pas de sous-traitance, décennale Generali.' },
    ],
    realisations: ['fenetres-alu-janneau-domaine-jonzac', 'baie-vitree-alu-janneau-jonzac', 'fenetres-pvc-volets-alu-saint-genis-de-saintonge', 'fenetres-pvc-anthracite-clion', 'fenetres-pvc-renovation-montendre', 'fenetres-bois-alu-meo-saint-genis-de-saintonge'],
    faq: [
      { q: 'Combien coûte le remplacement d’une fenêtre à Jonzac ?', a: 'Pose comprise, comptez de 500 à 900 € pour une fenêtre PVC standard, de 800 à 1 500 € en aluminium et de 1 000 à 2 000 € en bois ou bois-alu, selon les dimensions, le vitrage et le type de pose. Le devis est gratuit, après métré à domicile.' },
      { q: 'Peut-on bénéficier d’aides pour changer ses fenêtres ?', a: 'Oui, sous conditions : MaPrimeRénov’, primes CEE, TVA à 5,5 % et éco-prêt à taux zéro. Ces aides exigent une entreprise certifiée RGE, ce qui est notre cas ; nous montons le dossier avec vous.' },
      { q: 'Posez-vous des fenêtres sur les maisons anciennes de Jonzac ?', a: 'Oui. Nous proposons des gammes bois, PVC à petits bois ou aluminium d’aspect traditionnel, et préparons les pièces de la déclaration préalable lorsque la maison est dans un périmètre protégé.' },
      { q: 'Dans quelles communes intervenez-vous ?', a: 'Jonzac, Saint-Germain-de-Lusignan, Pons, Montendre, Mirambeau, Archiac, Saint-Genis-de-Saintonge, Gémozac et toute la Haute-Saintonge, ainsi que le sud de la Charente et le nord de la Gironde. Le déplacement pour le devis est gratuit.' },
    ],
    hero: { real: 'fenetres-alu-janneau-domaine-jonzac' },
    heroAlt: 'Fenêtres aluminium posées par LUZ sur un domaine du Jonzacais',
    ctaTitle: 'Vos fenêtres à Jonzac&nbsp;: parlons-en.',
    formTitle: 'Vos fenêtres à Jonzac',
  },
  {
    slug: 'veranda-jonzac',
    projet: 'veranda-extension',
    produit: 'Véranda',
    prestation: 'verandas-extensions',
    ville: 'Jonzac',
    agence: 'jonzac',
    h1: 'Véranda à Jonzac : une pièce en plus, sur mesure',
    metaTitle: 'Véranda à Jonzac — Vérandas et extensions Concept Alu | LUZ Jonzac',
    metaDescription:
      'Vérandas et extensions aluminium à Jonzac, Pons, Montendre et en Haute-Saintonge. Partenaire Concept Alu, conception 3D, véranda exposée dans notre showroom de 200 m². Devis gratuit.',
    lead: 'Agrandir le séjour, créer une cuisine ouverte sur le jardin ou abriter une entrée : notre agence de Jonzac conçoit et pose des vérandas et des extensions Concept Alu, fabriquées en France sur mesure.',
    sections: [
      {
        title: 'Véranda ou extension à toit plat ?',
        text: [
          'La véranda privilégie le vitrage, en façade comme en toiture, pour un maximum de lumière. L’extension à toit plat se comporte comme une pièce maçonnée : toiture isolée, murs pleins possibles, confort en été comme en hiver. Entre les deux, les toitures mixtes associent panneaux isolants et vitrages.',
          'Trois gammes Concept Alu couvrent ces usages : HOMEA, véranda moderne à toit plat ; ARMONIA, aux lignes plus traditionnelles, qui s’accorde avec les maisons de caractère ; EXTANXIA, l’extension à toiture isolante avec finition intérieure en placo.',
        ],
      },
      {
        title: 'Des vérandas posées en Haute-Saintonge',
        text: [
          'À Saint-Georges-Antignac, une véranda ARMONIA blanche à toiture isolante s’adosse au pignon d’une maison charentaise en pierre. À Nieul-le-Virouil, une petite véranda HOMEA anthracite sert de sas d’entrée entre deux ailes de la maison. En pays jonzacais, une véranda à toit plat et une pergola bioclimatique prolongent d’une seule ligne une maison contemporaine jusqu’à la piscine.',
        ],
      },
      {
        title: 'Une véranda à visiter avant de décider',
        text: [
          'Une véranda, une extension et une pergola Concept Alu sont exposées dans notre showroom de Saint-Germain-de-Lusignan, à deux minutes de Jonzac. Steve Peponnet, responsable de l’activité Concept Alu, vous y reçoit, se déplace chez vous pour l’étude et vous présente le projet en 3D sur votre maison.',
        ],
      },
      {
        title: 'Autorisation, délais et confort',
        text: [
          'Jusqu’à 20 m² de surface créée (40 m² dans certaines zones urbaines couvertes par un PLU), une déclaration préalable suffit ; au-delà, il faut un permis de construire. Nous fournissons les plans, coupes et façades du dossier. Comptez 2 à 3 mois d’instruction, 8 à 12 semaines de fabrication, puis une à deux semaines de pose.',
          'Vitrages à contrôle solaire, stores de toiture ou brise-soleil orientables, volets roulants intégrés, ventilation et chauffage : la véranda se vit toute l’année. Le raccordement électrique et l’éclairage sont prévus dès la conception.',
        ],
      },
    ],
    points: [
      { title: 'Partenaire Concept Alu', text: 'Fabricant français, bureau d’études intégré.' },
      { title: 'Véranda exposée', text: 'À visiter dans notre showroom de 200 m².' },
      { title: 'Conception 3D', text: 'Vous visualisez la véranda sur votre maison avant de signer.' },
      { title: 'Pose LUZ', text: 'Équipes salariées, garantie décennale Generali.' },
    ],
    realisations: ['veranda-pergola-piscine-pays-jonzacais', 'veranda-armonia-blanche-saint-georges-antignac', 'sas-entree-homea-nieul-le-virouil', 'extension-extanxia-toit-plat-pays-jonzacais', 'veranda-sur-mesure-pays-jonzacais'],
    faq: [
      { q: 'Quel est le prix d’une véranda à Jonzac ?', a: 'Une véranda aluminium de 15 à 20 m² se situe généralement entre 25 000 et 45 000 € posée, hors dalle et électricité, selon la toiture, les ouvrants et les options de confort. Nous chiffrons précisément après une visite gratuite.' },
      { q: 'Faut-il un permis de construire ?', a: 'Une déclaration préalable suffit jusqu’à 20 m² de surface créée (40 m² dans certaines zones urbaines couvertes par un PLU). Au-delà, un permis de construire est nécessaire. Nous préparons les pièces graphiques du dossier.' },
      { q: 'Une véranda est-elle habitable été comme hiver ?', a: 'Oui, avec une toiture isolée ou mixte, des vitrages à contrôle solaire, des protections solaires et un chauffage adapté. Les gammes HOMEA et EXTANXIA sont conçues pour un usage toute l’année.' },
      { q: 'Peut-on financer une véranda ?', a: 'Oui : notre partenaire ARKEA propose des solutions de financement pour étaler l’investissement, sous réserve d’acceptation du dossier.' },
    ],
    hero: { real: 'veranda-pergola-piscine-pays-jonzacais' },
    heroAlt: 'Véranda à toit plat et pergola posées par LUZ au bord d’une piscine, en pays jonzacais',
  },
  {
    slug: 'pergola-jonzac',
    projet: 'pergola-carport',
    produit: 'Pergola bioclimatique',
    prestation: 'pergolas',
    ville: 'Jonzac',
    agence: 'jonzac',
    h1: 'Pergola bioclimatique à Jonzac',
    metaTitle: 'Pergola bioclimatique à Jonzac — Aluminium sur mesure | LUZ Jonzac',
    metaDescription:
      'Pergola bioclimatique aluminium à lames orientables à Jonzac, Pons, Montendre et en Haute-Saintonge : adossée ou autoportée, coulissants de verre, stores zip, LED. Pergola exposée en showroom. Devis gratuit.',
    lead: 'De l’ombre l’été, du soleil l’hiver et un abri quand il pleut : la pergola bioclimatique rend la terrasse utilisable une grande partie de l’année. Notre agence de Jonzac la conçoit sur mesure et la pose avec ses propres équipes.',
    sections: [
      {
        title: 'Comment fonctionne une pergola bioclimatique ?',
        text: [
          'La toiture est faite de lames aluminium orientables de 0 à 160°. Ouvertes, elles laissent passer le soleil et l’air ; inclinées, elles font de l’ombre tout en ventilant ; fermées, elles forment un toit étanche dont l’eau s’évacue par les poteaux. Un capteur de pluie peut les fermer automatiquement et un anémomètre les met en sécurité par grand vent.',
        ],
      },
      {
        title: 'Nos pergolas autour de Jonzac',
        text: [
          'À Jonzac, une pergola à lames adossée à la façade protège une baie vitrée : de l’ombre en été, l’apport du soleil en hiver. En pays jonzacais, deux modules anthracite reliés en L couvrent toute la terrasse d’une maison de plain-pied jusqu’à la piscine, avec lames motorisées et éclairage intégré.',
          'Adossée ou autoportée, la structure Concept Alu est fabriquée sur mesure. Steve Peponnet, responsable de l’activité Concept Alu, relève l’orientation, le vent dominant et le support de fixation avant de la dessiner.',
        ],
      },
      {
        title: 'Coulissants de verre, stores zip, éclairage',
        text: [
          'Coulissants de verre pour couper le vent sans perdre la vue, stores verticaux zip pour l’intimité et le soleil rasant, LED intégrées dans les lames, chauffage radiant : la pergola s’équipe au fil des saisons. Toutes ces options peuvent être ajoutées après la pose.',
          'Pour ombrager une terrasse à moindre coût, la pergola à toile Soliso, une toile rétractable sur structure aluminium, est une alternative plus légère.',
        ],
      },
      {
        title: 'À essayer au showroom, puis posée par nos équipes',
        text: [
          'Une pergola Concept Alu est exposée dans notre showroom de Saint-Germain-de-Lusignan : vous orientez les lames et essayez les stores avant de choisir. Au-delà de 5 m² d’emprise au sol, une déclaration préalable est nécessaire, et un permis au-delà de 20 m² : nous fournissons les plans. Nos poseurs installent la structure et raccordent moteurs, capteurs et éclairage.',
        ],
      },
    ],
    points: [
      { title: 'Sur mesure', text: 'Adossée, autoportée ou en modules accolés.' },
      { title: 'Évolutive', text: 'Coulissants, stores, LED, chauffage ajoutables après coup.' },
      { title: 'Pergola exposée', text: 'À essayer dans notre showroom de 200 m².' },
      { title: 'Pose LUZ', text: 'Raccordement électrique compris, équipes salariées.' },
    ],
    realisations: ['double-pergola-bioclimatique-pays-jonzacais', 'veranda-pergola-piscine-pays-jonzacais', 'pergola-bioclimatique-adossee-jonzac'],
    faq: [
      { q: 'Quel prix pour une pergola bioclimatique à Jonzac ?', a: 'De 8 000 à 15 000 € posée pour une pergola adossée de 12 à 20 m² à lames motorisées, hors options. Coulissants de verre, stores zip et LED viennent en supplément. Une pergola à toile Soliso démarre autour de 4 000 € posée.' },
      { q: 'Faut-il une autorisation pour une pergola ?', a: 'Une déclaration préalable en mairie au-delà de 5 m² d’emprise au sol, un permis de construire au-delà de 20 m². Nous fournissons les plans.' },
      { q: 'Une pergola bioclimatique est-elle étanche ?', a: 'Lames fermées, la toiture est étanche à la pluie et l’eau s’évacue par les poteaux. Ce n’est pas une pièce fermée comme une véranda : la pergola reste un espace extérieur.' },
      { q: 'Où voir une pergola avant de se décider ?', a: 'Dans notre showroom de Saint-Germain-de-Lusignan, à deux minutes de Jonzac, où une pergola Concept Alu est exposée avec ses stores.' },
    ],
    hero: { real: 'double-pergola-bioclimatique-pays-jonzacais' },
    heroAlt: 'Double pergola bioclimatique anthracite posée par LUZ en pays jonzacais',
  },
];

export const croiseeBySlug = (slug: string) => croisees.find((c) => c.slug === slug);
