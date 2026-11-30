/*
 * Le contenu du calendrier. C'est le seul fichier à modifier pour changer
 * un film, une année ou le petit mot du bas de page.
 *
 * Chaque film :
 *   day       numéro de la case (1 à 24)
 *   title     titre français
 *   year      année de sortie
 *   director  réalisateur·rice
 *   genre     genres, séparés par « · »
 *   minutes   durée en minutes
 *   emoji     icône affichée derrière la porte
 *   hue       teinte (0-360) de la fiche du film
 *   mood      ambiance en quelques mots
 *   synopsis  l'histoire, sans spoiler
 *   why       pourquoi c'est incontournable
 *   search    (optionnel) recherche à utiliser pour « Où le regarder »
 */
window.CALENDAR = {
  year: 2026,
  dedication: "Fait avec ❤️ rien que pour toi",
  films: [
    {
      day: 1,
      title: "Le Cinquième Élément",
      year: 1997,
      director: "Luc Besson",
      genre: "Science-fiction · Comédie",
      minutes: 126,
      emoji: "🚕",
      hue: 28,
      mood: "Fun & coloré",
      synopsis:
        "New York, 2263. Un ancien commando reconverti en chauffeur de taxi se retrouve embarqué, bien malgré lui, dans une course contre la montre pour sauver la Terre d’une menace venue de l’espace.",
      why:
        "Un space opera français flamboyant, plein de couleurs, d’humour et de costumes signés Jean Paul Gaultier. Bruce Willis, Milla Jovovich et un Gary Oldman complètement déchaîné. Tu comprendras enfin toutes les références.",
    },
    {
      day: 2,
      title: "Retour vers le futur",
      year: 1985,
      director: "Robert Zemeckis",
      genre: "Science-fiction · Comédie",
      minutes: 116,
      emoji: "🕰️",
      hue: 215,
      mood: "Feel-good",
      synopsis:
        "Marty McFly, lycéen des années 80, est projeté en 1955 à bord de la DeLorean bricolée par son ami le Dr Brown. Problème : il doit à tout prix faire se rencontrer ses futurs parents, sinon il n’existera jamais.",
      why:
        "Le scénario le mieux huilé du cinéma populaire : drôle, rythmé, émouvant, et plein de répliques culte. Un film qui rend heureux, à regarder sans modération.",
    },
    {
      day: 3,
      title: "Les Tontons flingueurs",
      year: 1963,
      director: "Georges Lautner",
      genre: "Comédie policière",
      minutes: 105,
      emoji: "🎩",
      hue: 40,
      mood: "Rires garantis",
      synopsis:
        "Un ex-truand rangé des voitures revient à Paris à la demande d’un ami mourant : il doit reprendre ses affaires et veiller sur sa fille. Mais cette succession ne fait pas que des heureux dans le milieu.",
      why:
        "Les dialogues de Michel Audiard sont devenus si célèbres que les Français les citent encore sans même s’en rendre compte. Avec Lino Ventura et Bernard Blier, une des plus grandes comédies françaises de tous les temps.",
    },
    {
      day: 4,
      title: "Les Aventuriers de l’arche perdue",
      year: 1981,
      director: "Steven Spielberg",
      genre: "Aventure",
      minutes: 115,
      emoji: "🏺",
      hue: 32,
      mood: "Aventure pure",
      synopsis:
        "1936. L’archéologue Indiana Jones, aussi à l’aise avec un fouet qu’avec un vieux grimoire, part à la recherche d’une relique légendaire avant que les nazis ne mettent la main dessus.",
      why:
        "Le blockbuster d’aventure parfait : poursuites, pièges, humour, et un héros qui n’est jamais sûr de s’en sortir. Sans oublier la musique de John Williams que tu fredonnes déjà sans le savoir.",
    },
    {
      day: 5,
      title: "Le Parrain",
      year: 1972,
      director: "Francis Ford Coppola",
      genre: "Drame · Policier",
      minutes: 175,
      emoji: "🌹",
      hue: 8,
      mood: "Le monument",
      synopsis:
        "New York, 1945. Le jour du mariage de sa fille, Don Vito Corleone, patriarche d’une des plus puissantes familles mafieuses de la ville, reçoit des demandes qu’il ne peut accepter. Une guerre se prépare, et son plus jeune fils, qui voulait rester à l’écart des affaires de famille, y est peu à peu entraîné.",
      why:
        "LE film dont tout le monde parle. Trois Oscars, dont celui du meilleur film, avec Marlon Brando et Al Pacino au sommet. Prévois toute la soirée : c’est long, et ça se savoure sans écran dans la main.",
    },
    {
      day: 6,
      title: "Pulp Fiction",
      year: 1994,
      director: "Quentin Tarantino",
      genre: "Policier · Comédie noire",
      minutes: 154,
      emoji: "🍔",
      hue: 48,
      mood: "Culte (un peu violent)",
      synopsis:
        "Deux tueurs à gages, un boxeur en fuite, la femme d’un parrain, un couple de braqueurs… Dans un Los Angeles décalé, leurs histoires se croisent dans le désordre.",
      why:
        "Palme d’or à Cannes en 1994, le film qui a changé la façon de raconter une histoire au cinéma. Dialogues cultes, bande-son géniale, scène de danse mythique. Attention : ça parle fort, et ça saigne un peu.",
    },
    {
      day: 7,
      title: "Casablanca",
      year: 1942,
      director: "Michael Curtiz",
      genre: "Romance · Drame",
      minutes: 102,
      emoji: "🎹",
      hue: 200,
      mood: "Romantique",
      synopsis:
        "Casablanca, 1941. Rick, propriétaire désabusé d’un café, voit débarquer une femme qu’il a aimée à Paris et qu’il pensait ne jamais revoir, accompagnée d’un homme dont la vie est menacée.",
      why:
        "Le grand film romantique par excellence : une histoire d’amour, la guerre, un piano, et des répliques entrées dans la langue. En noir et blanc, et pourtant il n’a pas pris une ride.",
    },
    {
      day: 8,
      title: "Le Silence des agneaux",
      year: 1991,
      director: "Jonathan Demme",
      genre: "Thriller",
      minutes: 118,
      emoji: "🦋",
      hue: 160,
      mood: "Glaçant",
      synopsis:
        "Pour retrouver un tueur en série, une jeune stagiaire du FBI doit demander l’aide de l’un des criminels les plus brillants et les plus dangereux du pays : le Dr Hannibal Lecter, enfermé derrière les barreaux.",
      why:
        "L’un des trois seuls films de l’histoire à avoir remporté les cinq Oscars majeurs (film, réalisateur, acteur, actrice, scénario). Un duel de regards inoubliable entre Jodie Foster et Anthony Hopkins. Pas de panique, la tension passe surtout par les mots.",
    },
    {
      day: 9,
      title: "Le Dîner de cons",
      year: 1998,
      director: "Francis Veber",
      genre: "Comédie",
      minutes: 80,
      emoji: "🍽️",
      hue: 25,
      mood: "Huis clos comique",
      synopsis:
        "Chaque mercredi, un groupe d’amis organise un dîner où chacun doit amener le plus grand imbécile qu’il ait déniché. Cette semaine, Pierre pense avoir trouvé la perle rare…",
      why:
        "Un huis clos comique où chaque minute est calibrée au millimètre. Jacques Villeret et Thierry Lhermitte au sommet, et seulement 1h20 : parfait pour une soirée sans prise de tête.",
    },
    {
      day: 10,
      title: "Star Wars, épisode IV : Un nouvel espoir",
      year: 1977,
      director: "George Lucas",
      genre: "Space opera",
      minutes: 121,
      emoji: "🌌",
      hue: 230,
      mood: "Épique",
      synopsis:
        "Il y a bien longtemps, dans une galaxie lointaine, très lointaine… Un jeune fermier rêveur, un contrebandier au grand cœur, une princesse rebelle et deux droïdes se retrouvent embarqués dans la lutte contre l’Empire galactique.",
      why:
        "Le film qui a inventé le blockbuster moderne et dont la culture pop n’est jamais sortie. Commence par celui-ci : c’est le premier sorti, et celui qui lance tout.",
      search: "Star Wars épisode IV Un nouvel espoir 1977",
    },
    {
      day: 11,
      title: "Alien, le huitième passager",
      year: 1979,
      director: "Ridley Scott",
      genre: "Science-fiction · Horreur",
      minutes: 117,
      emoji: "👽",
      hue: 130,
      mood: "Tension maximale",
      synopsis:
        "À bord d’un vaisseau cargo qui rentre vers la Terre, l’équipage est réveillé pour répondre à un signal de détresse. Ils n’auraient peut-être pas dû.",
      why:
        "Le huis clos spatial qui a défini le film de monstre. Sigourney Weaver y invente l’héroïne d’action moderne. Plus de quarante ans après, la tension n’a pas bougé d’un poil. À éviter si tu comptes dormir seule.",
    },
    {
      day: 12,
      title: "Les Évadés",
      year: 1994,
      director: "Frank Darabont",
      genre: "Drame",
      minutes: 142,
      emoji: "⛓️",
      hue: 195,
      mood: "Bouleversant",
      synopsis:
        "Condamné à perpétuité pour un crime qu’il jure ne pas avoir commis, un banquier tente de survivre à la prison de Shawshank et se lie d’amitié avec Red, un vieux détenu qui sait tout se procurer.",
      why:
        "Quasi absent du box-office à sa sortie, aujourd’hui régulièrement numéro 1 des classements des meilleurs films de tous les temps. Un film sur l’amitié et l’espoir qui fait un bien fou. Garde des mouchoirs, et ne te fais surtout pas raconter la fin.",
    },
    {
      day: 13,
      title: "Gladiator",
      year: 2000,
      director: "Ridley Scott",
      genre: "Péplum · Drame",
      minutes: 155,
      emoji: "🏛️",
      hue: 22,
      mood: "Épique",
      synopsis:
        "Rome, 180 après J.-C. Maximus, général adoré de ses soldats, est trahi et réduit en esclavage. Devenu gladiateur, il n’a plus qu’un but : se venger de l’homme qui a détruit sa famille.",
      why:
        "Cinq Oscars dont meilleur film et meilleur acteur pour Russell Crowe. De l’épopée, de l’émotion, la musique de Hans Zimmer. À voir sur le plus grand écran possible.",
    },
    {
      day: 14,
      title: "Certains l’aiment chaud",
      year: 1959,
      director: "Billy Wilder",
      genre: "Comédie",
      minutes: 120,
      emoji: "🎷",
      hue: 330,
      mood: "Pétillant",
      synopsis:
        "Chicago, 1929. Deux musiciens, témoins d’un règlement de comptes, n’ont qu’une solution pour échapper aux gangsters : se déguiser en femmes et s’engager dans un orchestre féminin en tournée en Floride.",
      why:
        "Souvent classée parmi les plus grandes comédies de tous les temps, avec Marilyn Monroe, Tony Curtis et Jack Lemmon. Elle se termine sur l’une des meilleures dernières répliques du cinéma : ne te la fais pas raconter !",
    },
    {
      day: 15,
      title: "Matrix",
      year: 1999,
      director: "Lana et Lilly Wachowski",
      genre: "Science-fiction · Action",
      minutes: 136,
      emoji: "🕶️",
      hue: 145,
      mood: "Vertigineux",
      synopsis:
        "Thomas Anderson, informaticien le jour et hacker la nuit, reçoit un message énigmatique : « Réveille-toi ». Il va découvrir que le monde dans lequel il vit n’est pas ce qu’il croit.",
      why:
        "Un choc visuel à sa sortie (le fameux « bullet time ») et un film qui a fait réfléchir toute une génération. Regarde-le sans rien savoir de l’intrigue : c’est bien meilleur comme ça.",
    },
    {
      day: 16,
      title: "Le Voyage de Chihiro",
      year: 2001,
      director: "Hayao Miyazaki",
      genre: "Animation · Fantastique",
      minutes: 125,
      emoji: "🏮",
      hue: 355,
      mood: "Féerique",
      synopsis:
        "Pendant un déménagement, Chihiro, dix ans, s’égare avec ses parents dans un étrange parc abandonné… qui cache un monde peuplé d’esprits, de sorcières et de créatures extraordinaires. Pour retrouver sa famille, elle devra travailler dans de grands bains publics réservés aux dieux.",
      why:
        "Oscar du meilleur film d’animation en 2003. Un conte poétique d’une beauté à couper le souffle, qui se savoure autant à vingt ans qu’à dix.",
    },
    {
      day: 17,
      title: "Les Dents de la mer",
      year: 1975,
      director: "Steven Spielberg",
      genre: "Thriller · Aventure",
      minutes: 124,
      emoji: "🦈",
      hue: 205,
      mood: "Frissons",
      synopsis:
        "Une station balnéaire américaine, le week-end du 4 juillet qui approche, et un requin qui rôde près des plages. Le chef de la police veut fermer, le maire refuse. Trois hommes finissent par partir en mer pour traquer l’animal.",
      why:
        "Le tout premier blockbuster de l’histoire. Spielberg fait plus peur en cachant le requin qu’en le montrant, et deux notes de musique suffisent à faire monter la tension. Évite de le regarder juste avant d’aller te baigner.",
    },
    {
      day: 18,
      title: "Fight Club",
      year: 1999,
      director: "David Fincher",
      genre: "Drame · Thriller",
      minutes: 139,
      emoji: "🧼",
      hue: 340,
      mood: "Dérangeant",
      synopsis:
        "Un employé insomniaque, las de sa vie bien rangée, rencontre un vendeur de savon charismatique. Ensemble, ils fondent un club très particulier, dont la première règle est de ne pas en parler.",
      why:
        "Un film culte qui divise, et dont il vaut mieux ne rien savoir avant de le voir. Tu comprendras pourquoi on en parle encore plus de vingt-cinq ans après. Sois prévenue : c’est violent et dérangeant.",
    },
    {
      day: 19,
      title: "Le Bon, la Brute et le Truand",
      year: 1966,
      director: "Sergio Leone",
      genre: "Western",
      minutes: 161,
      emoji: "🌵",
      hue: 35,
      mood: "Mythique",
      synopsis:
        "Pendant la guerre de Sécession, trois hommes sans scrupules se lancent à la recherche d’un trésor caché dans un cimetière. Chacun connaît un bout du secret, et aucun ne fait confiance aux deux autres.",
      why:
        "Le western le plus célèbre du monde : la musique d’Ennio Morricone, les gros plans sur les regards, et un duel final à trois qui fait battre le cœur. Un film de patience qui récompense chaque minute.",
    },
    {
      day: 20,
      title: "Forrest Gump",
      year: 1994,
      director: "Robert Zemeckis",
      genre: "Comédie dramatique",
      minutes: 142,
      emoji: "🍫",
      hue: 18,
      mood: "Émouvant",
      synopsis:
        "Forrest, un homme simple d’esprit mais au cœur immense, traverse trente ans d’histoire américaine au gré de rencontres improbables, avec une seule femme en tête : son amie d’enfance, Jenny.",
      why:
        "Six Oscars dont meilleur film, et un Tom Hanks inoubliable. Un film qui fait rire, qui fait pleurer, et dont tu connais déjà sûrement la réplique sur la boîte de chocolats.",
    },
    {
      day: 21,
      title: "Shining",
      year: 1980,
      director: "Stanley Kubrick",
      genre: "Horreur",
      minutes: 146,
      emoji: "🏨",
      hue: 5,
      mood: "Cauchemar en hiver",
      synopsis:
        "Jack Torrance accepte un poste de gardien d’hiver dans un immense hôtel isolé des montagnes du Colorado, où il s’installe avec sa femme et son fils. Plus la neige s’accumule, plus l’endroit révèle sa face sombre.",
      why:
        "Kubrick transforme un hôtel en piège mental, et presque chaque plan est devenu iconique. Idéal par une soirée d’hiver, couverture sur les genoux et lumière allumée.",
    },
    {
      day: 22,
      title: "Piège de cristal",
      year: 1988,
      director: "John McTiernan",
      genre: "Action",
      minutes: 132,
      emoji: "🏢",
      hue: 210,
      mood: "Action & répliques",
      synopsis:
        "La veille de Noël, un policier new-yorkais rejoint sa femme à Los Angeles pour la fête de fin d’année de son entreprise. Des terroristes prennent d’assaut la tour… et lui seul, pieds nus, peut les arrêter.",
      why:
        "Oui, c’est un film de Noël (le débat est ouvert, tu as le droit de participer). Bruce Willis y invente le héros d’action vulnérable, bavard et drôle, face à un Alan Rickman parfait en méchant.",
      search: "Piège de cristal 1988 Die Hard",
    },
    {
      day: 23,
      title: "Edward aux mains d’argent",
      year: 1990,
      director: "Tim Burton",
      genre: "Conte · Fantastique",
      minutes: 105,
      emoji: "✂️",
      hue: 275,
      mood: "Poétique",
      synopsis:
        "Dans une banlieue aux couleurs pastel, une vendeuse de cosmétiques recueille un jeune homme étrange, créé par un inventeur disparu, dont les mains sont faites de lames de ciseaux.",
      why:
        "Un conte gothique et tendre avec Johnny Depp et Winona Ryder, qui donne envie de pleurer et de sourire en même temps. L’un des plus beaux contes d’hiver du cinéma.",
    },
    {
      day: 24,
      title: "La vie est belle",
      year: 1946,
      director: "Frank Capra",
      genre: "Drame · Fantastique",
      minutes: 130,
      emoji: "🔔",
      hue: 45,
      mood: "Magie de Noël",
      synopsis:
        "La veille de Noël, dans la petite ville de Bedford Falls, les habitants prient pour George Bailey, un homme au bord du désespoir. Un ange est envoyé pour l’aider à retrouver goût à la vie.",
      why:
        "Le grand classique de Noël, rediffusé chaque année depuis des décennies aux États-Unis. Il fait pleurer (de bonheur) et rappelle l’essentiel. Pour le soir du 24, avec un chocolat chaud.",
      search: "La vie est belle Frank Capra 1946",
    },
  ],
};
