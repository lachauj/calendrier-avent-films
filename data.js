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
  recipient: "Petit shat", // affiché « Pour … » sous le titre ; vide pour le masquer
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
      title: "Quand Harry rencontre Sally",
      year: 1989,
      director: "Rob Reiner",
      genre: "Comédie romantique",
      minutes: 96,
      emoji: "🗽",
      hue: 12,
      mood: "Romantique & drôle",
      synopsis:
        "Harry et Sally se rencontrent en 1977, le temps d’un trajet en voiture jusqu’à New York, et ne sont d’accord que sur une chose : un homme et une femme ne peuvent pas être amis. Le hasard va pourtant les remettre sur la route de l’autre pendant douze ans.",
      why:
        "La comédie romantique qui a donné le ton à toutes les autres. Des dialogues signés Nora Ephron, Meg Ryan et Billy Crystal irrésistibles, et une scène de restaurant devenue mythique. Un film qui se regarde avec le sourire du début à la fin.",
    },
    {
      day: 8,
      title: "Toy Story",
      year: 1995,
      director: "John Lasseter",
      genre: "Animation · Aventure",
      minutes: 81,
      emoji: "🤠",
      hue: 205,
      mood: "Tendre & drôle",
      synopsis:
        "Dans la chambre d’Andy, les jouets prennent vie dès que les humains tournent le dos. Woody, le cow-boy préféré du petit garçon, voit sa place menacée par l’arrivée de Buzz l’Éclair, un ranger de l’espace flambant neuf.",
      why:
        "Le premier long-métrage entièrement réalisé en images de synthèse, et toujours l’un des plus drôles et des plus touchants. Un film qui se regarde à tout âge et qui a lancé l’aventure Pixar.",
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
      title: "Vol au-dessus d’un nid de coucou",
      year: 1975,
      director: "Miloš Forman",
      genre: "Drame",
      minutes: 133,
      emoji: "🐦",
      hue: 165,
      mood: "Rebelle & bouleversant",
      synopsis:
        "Oregon, années 1960. Pour échapper à la prison, un petit délinquant se fait passer pour fou et se retrouve dans un hôpital psychiatrique, où il défie l’autorité de l’infirmière en chef et redonne de l’énergie aux autres patients.",
      why:
        "L’un des trois seuls films de l’histoire à avoir remporté les cinq Oscars majeurs (film, réalisateur, acteur, actrice, scénario). Jack Nicholson et Louise Fletcher y sont inoubliables, dans un film à la fois drôle, rebelle et bouleversant.",
    },
    {
      day: 11,
      title: "Dirty Dancing",
      year: 1987,
      director: "Emile Ardolino",
      genre: "Romance · Danse",
      minutes: 100,
      emoji: "💃",
      hue: 345,
      mood: "Romantique & dansant",
      synopsis:
        "Été 1963. Baby, 17 ans, passe ses vacances en famille dans une station des montagnes Catskills. Fascinée par les danseurs de l’hôtel, elle accepte de remplacer la partenaire de l’un d’eux, le séduisant Johnny, pour un spectacle.",
      why:
        "Un phénomène culturel : la bande-son, la scène du porté, Patrick Swayze et Jennifer Grey. Un film qui a marqué des générations, et qui donne envie de danser dans le salon.",
    },
    {
      day: 12,
      title: "Rain Man",
      year: 1988,
      director: "Barry Levinson",
      genre: "Drame · Comédie",
      minutes: 133,
      emoji: "🚙",
      hue: 48,
      mood: "Drôle & humain",
      synopsis:
        "À la mort de leur père, Charlie, jeune businessman égoïste, découvre qu’il a un frère aîné dont il ignorait l’existence : Raymond, autiste aux capacités hors du commun, qui hérite de toute la fortune. Charlie l’embarque dans un road trip à travers l’Amérique.",
      why:
        "Oscar du meilleur film, et Oscar du meilleur acteur pour Dustin Hoffman, formidable face à Tom Cruise. Un road movie drôle et profondément humain, qui se regarde avec le cœur autant qu’avec les yeux.",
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
      title: "La La Land",
      year: 2016,
      director: "Damien Chazelle",
      genre: "Comédie musicale · Romance",
      minutes: 128,
      emoji: "🎹",
      hue: 265,
      mood: "Romantique & coloré",
      synopsis:
        "À Los Angeles, Mia, aspirante actrice qui enchaîne les castings, et Sebastian, pianiste de jazz qui rêve d’ouvrir son propre club, se rencontrent et tombent amoureux. Mais leurs rêves vont mettre leur histoire à l’épreuve.",
      why:
        "Six Oscars, dont celui de la meilleure actrice pour Emma Stone, et des chansons qui restent en tête (« City of Stars »). Une comédie musicale moderne, colorée et romantique, avec Ryan Gosling et Emma Stone au sommet de leur charme, et un petit goût doux-amer.",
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
      title: "E.T. l’extra-terrestre",
      year: 1982,
      director: "Steven Spielberg",
      genre: "Science-fiction · Famille",
      minutes: 115,
      emoji: "🚲",
      hue: 250,
      mood: "Tendre & émouvant",
      synopsis:
        "Dans une banlieue californienne, un petit extraterrestre oublié sur Terre par son vaisseau est découvert par Elliott, dix ans. Entre eux naît une amitié improbable, mais il faut cacher E.T. au monde entier, et même à sa mère.",
      why:
        "L’un des films les plus tendres jamais tournés, pour toutes les générations. Sa silhouette de vélo devant la Lune est devenue le logo du studio de Spielberg. Prévois des mouchoirs.",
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
      title: "8 Mile",
      year: 2002,
      director: "Curtis Hanson",
      genre: "Drame musical",
      minutes: 110,
      emoji: "🎤",
      hue: 130,
      mood: "Énergique",
      synopsis:
        "Detroit, 1995. Jimmy « Rabbit » Smith vit dans une caravane avec sa mère, travaille à l’usine et rêve de devenir rappeur. Mais sur scène, face aux meilleurs MC de la ville, il se fige.",
      why:
        "Eminem y joue un rôle très proche de sa propre histoire, et la chanson « Lose Yourself » est la première chanson de rap à avoir remporté l’Oscar de la meilleure chanson originale. Un film sur la persévérance, avec des « battles » qui donnent des frissons. Attention, le langage est cru.",
    },
    {
      day: 21,
      title: "La Grande Vadrouille",
      year: 1966,
      director: "Gérard Oury",
      genre: "Comédie",
      minutes: 122,
      emoji: "🥖",
      hue: 215,
      mood: "Rires en famille",
      synopsis:
        "Paris, 1942. Des aviateurs britanniques parachutés en pleine Occupation tombent sur un peintre en bâtiment et un chef d’orchestre qui, malgré eux, vont tout faire pour les aider à passer en zone libre.",
      why:
        "Bourvil et Louis de Funès réunis : chaque scène est devenue culte. Longtemps le plus grand succès du cinéma français, avec plus de 17 millions d’entrées, il est rediffusé en famille depuis des décennies.",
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
      title: "Love Actually",
      year: 2003,
      director: "Richard Curtis",
      genre: "Comédie romantique",
      minutes: 135,
      emoji: "🎄",
      hue: 350,
      mood: "Magie de Noël",
      synopsis:
        "À Londres, pendant les cinq semaines qui précèdent Noël, plusieurs histoires d’amour s’entremêlent : un Premier ministre célibataire, une star du rock sur le déclin, un écrivain en quête de réconfort, un petit garçon amoureux…",
      why:
        "Le film de Noël romantique par excellence : un casting britannique de rêve (Hugh Grant, Emma Thompson, Colin Firth, Alan Rickman…) et des scènes devenues cultes. La meilleure façon de passer le soir du 24, avec un chocolat chaud.",
    },
  ],
};
