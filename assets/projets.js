/* Projet fil rouge : cadre, dix projets et composition des groupes.
   Pour renseigner un groupe : remplir `groupe` du projet concerné, par exemple
   groupe: { nom: "Groupe 3", membres: ["Prénom Nom", "Prénom Nom", "Prénom Nom", "Prénom Nom"] }
   Tant que `groupe` vaut null, la page affiche « groupe à venir ». */
(function () {
  var NOMS = {
    1: 'Complexité', 2: 'Structures linéaires', 3: 'Arbres et tas', 4: 'Hachage et tris', 5: 'Glouton et programmation dynamique', 6: 'Graphes'
  };
  function D(s, titre, structure, enonce) { return { s: s, titre: titre, structure: structure, enonce: enonce }; }
  var L = 'File, pile ou liste chaînée', ABR = 'Arbre binaire de recherche', TAS = 'Tas (file de priorité)', HC = 'Table de hachage', TRI = 'Tri fusion ou tri rapide', OPT = 'Glouton ou programmation dynamique (à justifier)', G = 'Graphe';
  function P(n, titre, accroche, contexte, probleme, donnees, defis) { return { n: n, titre: titre, accroche: accroche, contexte: contexte, probleme: probleme, donnees: donnees, defis: defis, groupe: null }; }

  window.PROJETS = {
    cadre: {
      titre: 'Le projet fil rouge',
      langage: 'Python 3',
      resume: 'Dix groupes, dix problèmes différents, les mêmes principes. À chaque séance, un nouvel élément s’ajoute à votre projet.',
      etapes: [
        { t: 'Séance 4', d: 'Présentation du cadre, constitution des groupes (environ 4 étudiants), tirage au sort d’un projet par groupe.' },
        { t: 'Séances 4 à 6', d: 'Chaque séance apporte un nouvel outil. Vous l’intégrez à votre projet : structures linéaires, arbres et tas, hachage et tris, glouton et programmation dynamique, graphes.' },
        { t: 'Séance de soutenance', d: 'Chaque groupe soutient son projet : 8 minutes de présentation, 3 minutes de questions. Les dix soutenances tiennent en deux heures.' }
      ],
      regles: [
        'Le projet se programme en <b>Python 3</b>, et non en C.',
        'On ne vous donne <b>ni code ni solution</b> : on vous donne un problème. À vous de le modéliser et de choisir comment la structure imposée y répond.',
        'Vous <b>implémentez vous-mêmes</b> les structures (liste, file, arbre, tas, table de hachage, tris). Le <span class="mono">dict</span>, <span class="mono">sorted</span> ou <span class="mono">heapq</span> de Python ne servent qu’à <b>vérifier</b> vos résultats.',
        'Vous <b>mesurez</b> : pour chaque choix, un coût théorique en Θ(…) et un temps mesuré sur des données de tailles croissantes.',
        'Vous <b>justifiez</b> : pourquoi cette structure, pourquoi pas une autre, jusqu’où ça tient.'
      ],
      livrables: [
        'Le code Python du projet, commenté, avec un jeu de tests.',
        'Un rapport court (environ 4 pages) : modèle, choix de structures, analyse de complexité, mesures.',
        'Une soutenance de 8 minutes suivie de 3 minutes de questions.'
      ],
      evaluation: [
        ['Modélisation du problème', 'Les entités, les opérations et les contraintes sont bien identifiées.'],
        ['Choix et justification des structures', 'Chaque structure imposée est utilisée à bon escient, et on sait pourquoi.'],
        ['Complexité et mesures', 'Les coûts théoriques sont justes et confirmés par des mesures.'],
        ['Qualité du programme', 'Il fonctionne, il est testé, il est lisible.'],
        ['Soutenance', 'Clarté, respect du temps, réponses aux questions.']
      ]
    },
    seances: NOMS,
    projets: [
      P(1, 'Urgences hospitalières', 'Soigner d’abord les cas graves, sans oublier personne.',
        'Le service d’urgences d’un grand hôpital accueille environ 300 patients par jour. Chaque patient arrive à un moment imprévisible, avec une gravité de 1 (vital) à 5 (bénin). Médecins et lits sont en nombre limité.',
        'Comment organiser la prise en charge pour que les cas graves passent en premier, que personne n’attende indéfiniment, et que le système reste rapide quand l’afflux augmente ?',
        'Générez des patients synthétiques : identifiant national, heure d’arrivée, gravité, durée de soin. Prévoyez des jeux de 100, 1 000 et 100 000 patients.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la solution la plus simple possible : une liste que l’on parcourt en entier pour trouver le prochain patient. Mesurez son temps pour 100, 1 000 et 10 000 patients. À partir de quelle affluence devient-elle inutilisable, et pourquoi ?'),
          D(2, 'Ordre d’arrivée et retour en arrière', L, 'À gravité égale, les patients sont servis dans leur ordre d’arrivée. Un médecin doit aussi pouvoir annuler sa dernière décision d’orientation. Choisissez les structures linéaires qui correspondent à ces deux règles et justifiez.'),
          D(3, 'Retrouver un dossier', ABR, 'Le secrétariat doit retrouver un dossier par son numéro, en insérer de nouveaux, et lister les dossiers dans l’ordre. Appuyez-vous sur un arbre binaire de recherche. Que se passe-t-il quand les numéros arrivent déjà triés ? Mesurez la hauteur de l’arbre.'),
          D(3, 'Le plus urgent d’abord', TAS, 'Le prochain patient pris en charge est toujours le plus urgent, puis le plus ancien. Appuyez-vous sur un tas. Définissez précisément ce qu’est « le plus prioritaire » et montrez le coût d’une admission et d’une prise en charge.'),
          D(4, 'Retrouver un patient déjà venu', HC, 'À partir de son identifiant national, il faut retrouver en un temps quasi constant le dossier d’un patient déjà connu. Choisissez la fonction de hachage, la taille de la table et la gestion des collisions. Mesurez le facteur de charge et les temps.'),
          D(4, 'Le bilan du soir', TRI, 'Chaque soir, classez les patients du jour par service puis par temps d’attente. Écrivez le tri et comparez-le à la solution naïve. À gravité égale, comment garder l’ordre d’arrivée ? Que change la stabilité ?'),
          D(5, 'Affecter lits et médecins', OPT, 'Chaque patient a une durée de prise en charge et une échéance au-delà de laquelle son état s’aggrave. Avec un nombre de médecins limité, choisissez quels patients accepter pour en prendre en charge le plus possible à temps. Justifiez votre méthode : est-elle toujours optimale ?'),
          D(6, 'Orienter les ambulances', G, 'Les hôpitaux de la région sont reliés par des routes de durées connues. Une ambulance doit rejoindre le service compétent le plus proche. Modélisez le réseau, calculez le meilleur trajet, puis refaites le calcul quand une route est coupée.')
        ]),
      P(2, 'Bibliothèque numérique', 'Retrouver, réserver et recommander parmi 200 000 ouvrages.',
        'La bibliothèque d’une université propose 200 000 ouvrages à 10 000 étudiants. Il y a des prêts, des retours, des réservations, et un catalogue qui s’enrichit chaque semaine.',
        'Comment permettre de retrouver, de réserver et de recommander des ouvrages instantanément, malgré la taille du catalogue ?',
        'Générez un catalogue synthétique : ISBN, titre, auteur, année, thème, nombre d’exemplaires. Générez des lecteurs et des historiques de prêts.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la recherche la plus simple : comparer le titre demandé à chacun des ouvrages du catalogue. Mesurez pour 1 000, 10 000 et 100 000 ouvrages. Quelle taille de catalogue rend cette recherche inacceptable pour un étudiant ?'),
          D(2, 'Réservations et navigation', L, 'Les réservations d’un même ouvrage doivent être honorées équitablement. Un lecteur qui navigue doit pouvoir revenir à la page précédente. Choisissez les structures linéaires adaptées à chacun des deux besoins.'),
          D(3, 'Le catalogue ordonné', ABR, 'Le catalogue est tenu dans l’ordre alphabétique des titres. Appuyez-vous sur un arbre binaire de recherche pour retrouver un titre, insérer un ouvrage, et lister tous les titres entre deux bornes (par exemple de « Alg » à « Alp »). Mesurez la hauteur selon l’ordre d’insertion.'),
          D(3, 'Les plus empruntés', TAS, 'Le portail affiche les dix ouvrages les plus empruntés du mois. Appuyez-vous sur un tas pour les maintenir sans trier tout le catalogue à chaque emprunt. Quelle taille doit avoir le tas ?'),
          D(4, 'Accès direct', HC, 'Retrouvez un ouvrage par son ISBN et un lecteur par son numéro de carte, en temps quasi constant. Justifiez la fonction de hachage, la taille de table, le traitement des collisions, et montrez ce qui se passe quand la table se remplit.'),
          D(4, 'Classer et fusionner', TRI, 'Les résultats d’une recherche se classent par pertinence, année ou popularité. Plusieurs bibliothèques du réseau renvoient chacune une liste déjà triée : comment les fusionner en une seule, sans tout retrier ?'),
          D(5, 'Le budget d’achat', OPT, 'La bibliothèque dispose d’un budget fixe. Chaque ouvrage demandé a un prix et une utilité estimée. Choisissez la sélection d’achats qui maximise l’utilité sans dépasser le budget. Comparez une méthode gloutonne et une méthode plus exigeante : laquelle garantit la meilleure réponse ?'),
          D(6, 'Le réseau des ouvrages', G, 'Deux ouvrages sont reliés s’ils ont le même auteur, le même thème ou sont souvent empruntés ensemble. Modélisez ce réseau, proposez des recommandations à deux liens de distance, et trouvez la chaîne la plus courte entre deux ouvrages quelconques.')
        ]),
      P(3, 'Livraison de colis en ville', 'Livrer le plus de colis à temps en roulant le moins.',
        'Une entreprise livre 2 000 colis par jour dans une ville. Les colis arrivent à l’entrepôt toute la journée, chaque camionnette a une capacité limitée, et certains colis sont express.',
        'Comment charger les camionnettes et organiser les tournées pour livrer le maximum de colis dans les délais en parcourant le moins de distance ?',
        'Générez des colis synthétiques : numéro de suivi, volume, valeur, adresse (quartier), échéance. Générez un plan de ville avec des distances.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la méthode la plus simple pour choisir le prochain colis à charger : comparer l’échéance de tous les colis restants. Mesurez pour 100, 1 000 et 10 000 colis. À partir de quel volume la préparation du matin devient-elle trop longue ?'),
          D(2, 'Chargement et réception', L, 'Dans une camionnette, le dernier colis chargé doit être le premier livré. À l’entrepôt, les colis reçus partent dans l’ordre de réception. Choisissez les structures linéaires qui modélisent ces deux situations.'),
          D(3, 'Les colis selon l’échéance', ABR, 'Appuyez-vous sur un arbre binaire de recherche rangé par échéance pour retrouver un colis, en insérer de nouveaux, et lister tous les colis dont l’échéance tombe dans une plage donnée (par exemple entre 14 h et 16 h).'),
          D(3, 'Priorité aux express', TAS, 'Le prochain colis à charger est toujours celui dont l’échéance est la plus proche. Appuyez-vous sur un tas. Que se passe-t-il quand un colis express arrive en pleine journée ?'),
          D(4, 'Le suivi en temps réel', HC, 'Un client donne son numéro de suivi : retrouvez immédiatement l’état de son colis. Choisissez la fonction de hachage, la taille de la table et la gestion des collisions, puis mesurez sur 100 000 colis.'),
          D(4, 'Trier par quartier', TRI, 'Les colis d’un même quartier doivent être regroupés, puis ordonnés par heure. Écrivez le tri et comparez-le à la méthode naïve sur 100 000 colis. Comment couper la ville en zones en divisant le problème en deux ?'),
          D(5, 'Remplir une camionnette', OPT, 'Une camionnette a un volume limité. Chaque colis a un volume et une valeur. Choisissez les colis à charger pour maximiser la valeur livrée. Comparez la méthode « le plus rentable d’abord » et une méthode qui explore mieux : laquelle donne toujours la meilleure réponse ?'),
          D(6, 'Itinéraires et tournées', G, 'La ville est un réseau de routes avec des distances. Calculez le plus court chemin de l’entrepôt à un client, puis construisez une tournée visitant plusieurs clients. Évaluez la qualité de votre tournée par rapport à la meilleure que vous connaissez.')
        ]),
      P(4, 'Routeur de paquets', 'Acheminer chaque paquet vite, en respectant les priorités.',
        'Un nœud d’un réseau de télécommunications reçoit des milliers de paquets par seconde : appels vocaux, vidéo, pages web. Quand la charge dépasse la capacité, il faut choisir qui passe d’abord.',
        'Comment acheminer chaque paquet rapidement vers la bonne sortie, tout en respectant les priorités de service quand le réseau est saturé ?',
        'Générez un trafic synthétique : adresse source et destination, port, taille, classe de service, instant d’arrivée. Générez une topologie de réseau.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la recherche de route la plus simple : parcourir toute la table de routage pour chaque paquet. Mesurez pour 100, 1 000 et 10 000 routes. À quel débit de paquets cette méthode ne suit-elle plus ?'),
          D(2, 'Tampon et encapsulation', L, 'Les paquets en attente d’émission sont servis dans l’ordre d’arrivée. Par ailleurs, les en-têtes de protocoles sont imbriqués les uns dans les autres : vérifiez qu’ils sont refermés dans le bon ordre. Choisissez les structures linéaires qui correspondent.'),
          D(3, 'La table de routage', ABR, 'Les routes sont rangées par plages d’adresses. Appuyez-vous sur un arbre binaire de recherche pour trouver la route d’une adresse, en ajouter, en supprimer. Que devient la recherche si les routes sont ajoutées dans l’ordre croissant ?'),
          D(3, 'Priorités de service', TAS, 'La voix passe avant la vidéo, qui passe avant le web, et à priorité égale le plus ancien passe d’abord. Appuyez-vous sur un tas pour choisir le prochain paquet à émettre. Que se passe-t-il quand un flux de faible priorité attend très longtemps ?'),
          D(4, 'Les connexions actives', HC, 'Pour chaque paquet, retrouvez l’état de sa connexion à partir du couple (adresse, port) en temps quasi constant. Choisissez la fonction de hachage et gérez les collisions. Que faites-vous quand la table devient trop pleine ?'),
          D(4, 'Les journaux du réseau', TRI, 'Un million d’événements sont à trier par date. Chaque routeur fournit aussi son journal déjà trié : comment fusionner plusieurs journaux en un seul, efficacement ? Comparez deux tris sur le gros fichier.'),
          D(5, 'Partager la bande passante', OPT, 'La bande passante est limitée. Chaque flux demande un débit et rapporte un gain de qualité. Choisissez les flux à accepter pour maximiser le gain. Comparez une méthode gloutonne et une méthode qui garantit l’optimum : à quelles conditions donnent-elles le même résultat ?'),
          D(6, 'Topologie du réseau', G, 'Modélisez le réseau par un graphe pondéré par la latence. Trouvez le chemin le plus rapide entre deux nœuds, recalculez-le quand un lien tombe, puis cherchez le réseau le moins cher qui relie tous les sites.')
        ]),
      P(5, 'Emploi du temps de l’INPT', 'Placer cours, examens et salles sans conflit.',
        'Une école d’ingénieurs a plusieurs promotions, des dizaines de cours, des salles de capacités différentes et des enseignants aux disponibilités variées. Deux activités ne peuvent pas avoir lieu en même temps dans la même salle ou avec les mêmes personnes.',
        'Comment affecter les cours, les examens et les salles pour qu’il n’y ait aucun conflit, en utilisant au mieux les locaux ?',
        'Générez des activités synthétiques : heure de début, heure de fin, effectif, enseignant, promotion. Générez des salles avec des capacités.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la détection de conflits la plus simple : comparer chaque activité à toutes les autres. Mesurez pour 100, 1 000 et 5 000 activités. À partir de quel nombre cette méthode devient-elle trop lente pour une préparation de rentrée ?'),
          D(2, 'Réservations et annulations', L, 'Les demandes de salle sont traitées dans l’ordre où elles arrivent. Un responsable doit pouvoir annuler sa dernière modification, puis la rétablir. Choisissez les structures linéaires qui répondent à ces deux besoins.'),
          D(3, 'Occupation d’une salle', ABR, 'Les créneaux d’une salle sont rangés par heure de début. Appuyez-vous sur un arbre binaire de recherche pour savoir si un nouveau créneau en chevauche un autre et pour trouver le prochain créneau libre. Que se passe-t-il si les créneaux sont insérés dans l’ordre ?'),
          D(3, 'Les échéances d’abord', TAS, 'Certains examens doivent être planifiés avant une date limite. Appuyez-vous sur un tas pour toujours traiter en premier l’examen dont la date limite est la plus proche. Comment réagir à un examen de dernière minute ?'),
          D(4, 'Retrouver une personne ou une salle', HC, 'À partir d’un matricule ou d’un code de salle, retrouvez en temps quasi constant l’emploi du temps correspondant. Choisissez la fonction de hachage, la taille de table et la gestion des collisions, et mesurez.'),
          D(4, 'Trier les activités', TRI, 'Ordonnez toutes les activités par heure de fin, puis les salles par capacité. Écrivez le tri et comparez-le à la méthode naïve. Cette étape servira de préparation à l’affectation optimale.'),
          D(5, 'Remplir au mieux une salle', OPT, 'Une salle reçoit des demandes avec une heure de début et de fin. Choisissez les demandes à accepter pour en placer le plus possible, puis minimisez le nombre de salles nécessaires pour tout placer. Justifiez : votre stratégie est-elle toujours optimale ?'),
          D(6, 'Conflits et prérequis', G, 'Deux cours qui partagent des étudiants ne peuvent pas avoir lieu au même créneau. Modélisez ces conflits, cherchez à n’utiliser que peu de créneaux différents, et ordonnez les cours en respectant leurs prérequis.')
        ]),
      P(6, 'Éditeur de texte et correcteur', 'Rédiger vite, annuler à volonté, corriger instantanément.',
        'Un éditeur léger sert à rédiger des rapports. Il doit rester fluide sur de longs documents, permettre d’annuler et de rétablir, et proposer une correction orthographique avec un dictionnaire de 100 000 mots.',
        'Comment rendre l’éditeur réactif, capable d’annuler ses actions et de corriger les fautes sans ralentir l’écriture ?',
        'Utilisez une liste de mots français (dictionnaire libre) et générez des textes avec des fautes de frappe aléatoires. Prévoyez des documents de 1 000 à 100 000 mots.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la vérification d’orthographe la plus simple : comparer chaque mot du texte à tous les mots du dictionnaire. Mesurez pour 100, 1 000 et 10 000 mots de texte. Que se passe-t-il pour un document de 100 000 mots ?'),
          D(2, 'Texte et annulation', L, 'Insérer une ligne au milieu d’un très long texte doit être économique. Annuler puis rétablir les dernières actions doit être possible à volonté. Choisissez les structures linéaires adaptées au texte et à l’historique.'),
          D(3, 'Le dictionnaire ordonné', ABR, 'Appuyez-vous sur un arbre binaire de recherche pour vérifier un mot et proposer l’autocomplétion : tous les mots qui commencent par un préfixe donné. Que se passe-t-il si le dictionnaire est inséré dans l’ordre alphabétique ?'),
          D(3, 'Les meilleures suggestions', TAS, 'Parmi des centaines de suggestions possibles, n’en afficher que les cinq meilleures selon leur fréquence d’usage. Appuyez-vous sur un tas pour les maintenir sans tout classer.'),
          D(4, 'Fréquence des mots', HC, 'Comptez la fréquence de chaque mot d’un document et repérez les mots répétés. Choisissez la fonction de hachage, la taille de table et la gestion des collisions, et mesurez sur 100 000 mots.'),
          D(4, 'Index trié', TRI, 'Produisez un index des mots, trié alphabétiquement puis par fréquence. Écrivez le tri et comparez-le à la méthode naïve. Quel critère de tri doit rester stable, et pourquoi ?'),
          D(5, 'Corriger une faute', OPT, 'Pour un mot mal écrit, trouvez le mot du dictionnaire le plus proche : combien de modifications (ajout, suppression, remplacement d’une lettre) faut-il pour passer de l’un à l’autre ? Justifiez votre méthode et comparez-la à l’essai de toutes les possibilités.'),
          D(6, 'Passer d’un mot à un autre', G, 'Deux mots sont voisins s’ils ne diffèrent que d’une lettre. Modélisez le dictionnaire par un graphe et trouvez la plus courte transformation d’un mot en un autre (par exemple « chat » en « loup », une lettre à la fois).')
        ]),
      P(7, 'Aéroport', 'Faire décoller et atterrir à l’heure, malgré les imprévus.',
        'Un aéroport a trois pistes, quarante portes et environ 600 vols par jour. Des retards, des urgences carburant et des fermetures de piste perturbent le planning.',
        'Comment organiser les décollages, les atterrissages et l’affectation des portes pour limiter les retards, y compris quand un imprévu survient ?',
        'Générez des vols synthétiques : numéro, heure prévue, type d’appareil, passagers, priorité. Générez un plan d’aéroport avec pistes, voies de circulation et portes.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la méthode la plus simple pour trouver le prochain vol à autoriser : parcourir tous les vols en attente. Mesurez pour 100, 1 000 et 10 000 vols. À quelle densité de trafic cette méthode devient-elle dangereuse ?'),
          D(2, 'Pistes et bagages', L, 'Sur chaque piste, les avions décollent dans leur ordre d’arrivée au seuil. Les bagages d’un avion se déchargent dans l’ordre inverse de leur chargement. Choisissez les structures linéaires qui correspondent à ces deux situations.'),
          D(3, 'Créneaux d’atterrissage', ABR, 'Les créneaux d’atterrissage sont rangés par heure. Appuyez-vous sur un arbre binaire de recherche pour trouver le créneau libre le plus proche d’une heure souhaitée et vérifier qu’un nouveau créneau ne chevauche pas un autre.'),
          D(3, 'Urgence et priorité', TAS, 'Une urgence carburant passe avant tout, puis les vols les plus en retard. Appuyez-vous sur un tas pour autoriser toujours le bon avion. Comment gérer un avion dont la priorité change pendant l’attente ?'),
          D(4, 'Retrouver un vol ou un passager', HC, 'Retrouvez un vol par son numéro et un passager par son billet, en temps quasi constant. Justifiez la fonction de hachage, la taille de la table et le traitement des collisions.'),
          D(4, 'Le tableau des départs', TRI, 'Le tableau des départs est trié par heure. Deux terminaux fournissent chacun un planning déjà trié : comment fusionner les deux sans tout retrier ? Comparez deux tris sur un très gros planning.'),
          D(5, 'Affecter les portes', OPT, 'Chaque vol occupe une porte pendant un intervalle de temps. Minimisez le nombre de portes utilisées pour accueillir tous les vols, puis, avec peu de portes, choisissez les vols à accepter pour maximiser les recettes. Justifiez : votre méthode est-elle toujours optimale ?'),
          D(6, 'Voies de circulation et correspondances', G, 'Modélisez les pistes, voies et portes par un graphe : trouvez le chemin le plus court d’un avion de la piste à sa porte, et recalculez quand une voie est fermée. Modélisez aussi le réseau des vols pour proposer un itinéraire avec escales à un passager.')
        ]),
      P(8, 'Streaming musical', 'Proposer le bon morceau au bon moment.',
        'Une plateforme de musique propose un million de morceaux. Les utilisateurs écoutent, construisent des playlists et attendent des recommandations pertinentes, sans temps d’attente.',
        'Comment gérer les files de lecture, les playlists et les recommandations pour qu’elles réagissent instantanément, même avec un catalogue énorme ?',
        'Générez un catalogue synthétique : titre, artiste, album, durée, genre. Générez des utilisateurs avec des historiques d’écoute.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la recherche la plus simple d’un artiste : parcourir tout le catalogue. Mesurez pour 1 000, 10 000 et 100 000 morceaux. À quelle taille de catalogue l’utilisateur attend-il de manière visible ?'),
          D(2, 'Lecture, historique et playlists', L, 'La file de lecture joue les morceaux dans l’ordre où on les ajoute. Le bouton « précédent » ramène au morceau précédent. Une playlist accepte l’insertion d’un morceau n’importe où. Choisissez les structures linéaires pour ces trois besoins.'),
          D(3, 'Le catalogue ordonné', ABR, 'Appuyez-vous sur un arbre binaire de recherche rangé par artiste pour retrouver un artiste, insérer un nouveau morceau et lister les artistes entre deux lettres. Que se passe-t-il si le catalogue est importé déjà trié ?'),
          D(3, 'Les plus écoutés', TAS, 'Affichez en temps réel les dix morceaux les plus écoutés de la semaine, puis choisissez le prochain titre selon un score de priorité. Appuyez-vous sur un tas et dites comment il se met à jour à chaque écoute.'),
          D(4, 'Profils et compteurs', HC, 'Retrouvez immédiatement le profil d’un utilisateur et le nombre d’écoutes d’un morceau. Choisissez la fonction de hachage, la taille de table et la gestion des collisions, puis mesurez.'),
          D(4, 'Classements', TRI, 'Produisez les classements (plus écoutés, plus récents) en triant de grandes listes. Plusieurs serveurs fournissent chacun une liste d’écoutes déjà triée : comment les fusionner en un classement global ?'),
          D(5, 'Une playlist de durée limitée', OPT, 'Composez une playlist d’une durée maximale de 60 minutes qui maximise la satisfaction estimée de l’utilisateur. Comparez une méthode gloutonne et une méthode qui explore mieux. Laquelle garantit la meilleure playlist ?'),
          D(6, 'Le graphe des goûts', G, 'Deux artistes sont reliés s’ils sont souvent écoutés par les mêmes personnes. Modélisez ce graphe, proposez des recommandations par voisinage, trouvez la chaîne la plus courte entre deux artistes et repérez les communautés d’artistes.')
        ]),
      P(9, 'Détection de fraude bancaire', 'Repérer les opérations suspectes sans ralentir les paiements.',
        'Une banque traite des millions de virements par jour. Quelques-uns sont frauduleux : doublons, montants inhabituels, comptes qui se renvoient de l’argent en cercle. Il faut les repérer vite.',
        'Comment détecter rapidement les opérations suspectes sans ralentir le traitement normal des paiements ?',
        'Générez des comptes et des virements synthétiques : émetteur, bénéficiaire, montant, date. Injectez quelques fraudes connues pour tester votre détection.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la détection de doublons la plus simple : comparer chaque virement à tous les précédents. Mesurez pour 1 000, 10 000 et 100 000 virements. À quel volume quotidien cette méthode ne suit-elle plus ?'),
          D(2, 'File de traitement et annulation', L, 'Les virements sont traités dans l’ordre où ils arrivent. Un opérateur doit pouvoir annuler les dernières opérations d’un compte en remontant dans le temps. Choisissez les structures linéaires qui correspondent à ces deux besoins.'),
          D(3, 'Comptes et historiques', ABR, 'Appuyez-vous sur un arbre binaire de recherche pour retrouver un compte par son numéro et pour lister les opérations d’un compte entre deux dates. Que se passe-t-il quand les numéros de compte sont créés dans l’ordre croissant ?'),
          D(3, 'Les alertes à traiter d’abord', TAS, 'Chaque opération reçoit un score de risque. Les analystes traitent toujours l’alerte la plus risquée. Appuyez-vous sur un tas et dites comment gérer un afflux d’alertes que l’équipe ne peut pas toutes traiter.'),
          D(4, 'Doublons et soldes', HC, 'Repérez un virement identique (même émetteur, bénéficiaire et montant) émis deux fois en peu de temps, et retrouvez le solde d’un compte instantanément. Choisissez la fonction de hachage, la taille de table et la gestion des collisions, et mesurez.'),
          D(4, 'Relevés et gros fichiers', TRI, 'Triez les virements par date pour produire des relevés. Un fichier est trop gros pour être trié d’un coup : découpez-le, triez chaque morceau puis fusionnez. Comparez deux tris sur ce volume.'),
          D(5, 'Enquêteurs en nombre limité', OPT, 'L’équipe ne peut examiner qu’un nombre limité d’alertes par jour. Chaque alerte demande un temps d’analyse et peut permettre de récupérer un montant. Choisissez les alertes à traiter pour maximiser le montant récupéré. Justifiez votre méthode : est-elle toujours optimale ?'),
          D(6, 'Le réseau des virements', G, 'Un compte est un sommet, un virement une arête orientée. Détectez les cycles (argent qui tourne), repérez les comptes par lesquels passent beaucoup de flux, et trouvez le chemin d’un compte à un autre le long duquel l’argent a transité.')
        ]),
      P(10, 'Transport urbain', 'Trouver le meilleur trajet et fluidifier le réseau.',
        'Une ville a quatre lignes de bus et de tram, environ 120 arrêts et des milliers de voyageurs par heure. Les horaires, les correspondances et les pannes rendent les trajets difficiles à prévoir.',
        'Comment proposer le meilleur itinéraire à un voyageur et gérer en temps réel les passages, les cartes et les pannes ?',
        'Générez un réseau synthétique : arrêts, lignes, durées entre arrêts, horaires. Générez des voyageurs avec des cartes d’abonnement et des trajets.',
        [
          D(1, 'Partir d’une solution naïve', 'Mesure', 'Écrivez la recherche du prochain passage la plus simple : parcourir tous les horaires d’un arrêt. Mesurez pour 100, 1 000 et 10 000 horaires. À quelle densité d’horaires cette méthode ralentit-elle l’application ?'),
          D(2, 'Attente et navigation', L, 'Les voyageurs qui attendent à un arrêt montent dans l’ordre où ils sont arrivés. Dans l’application, l’utilisateur doit pouvoir revenir à l’écran précédent. Choisissez les structures linéaires adaptées à ces deux besoins.'),
          D(3, 'Les horaires ordonnés', ABR, 'Les passages d’un arrêt sont rangés par heure. Appuyez-vous sur un arbre binaire de recherche pour trouver le prochain bus après 8 h 42, en insérer de nouveaux et lister les passages d’une plage horaire.'),
          D(3, 'Le simulateur d’événements', TAS, 'Pour simuler une journée, il faut toujours traiter l’événement qui arrive le plus tôt : arrivée d’un bus, panne, fin de service. Appuyez-vous sur un tas et décrivez le coût de chaque événement ajouté ou traité.'),
          D(4, 'Cartes et arrêts', HC, 'Retrouvez immédiatement le solde et les validations d’une carte d’abonné, ainsi qu’un arrêt par son nom. Choisissez la fonction de hachage, la taille de table et la gestion des collisions, puis mesurez.'),
          D(4, 'Trajets et horaires', TRI, 'Triez les trajets proposés par durée. Chaque ligne fournit ses horaires déjà triés : comment fusionner ceux de plusieurs lignes en un tableau unique ? Comparez deux tris sur de grosses listes.'),
          D(5, 'Affecter les véhicules aux courses', OPT, 'Chaque course occupe un véhicule pendant un intervalle de temps. Minimisez le nombre de véhicules nécessaires, puis avec un nombre limité de véhicules choisissez les courses à assurer pour desservir le plus de voyageurs. Justifiez : votre stratégie est-elle toujours optimale ?'),
          D(6, 'Itinéraires et correspondances', G, 'Modélisez le réseau par un graphe pondéré par la durée. Trouvez le trajet le plus rapide entre deux arrêts, repérez les arrêts dont la fermeture déconnecterait le réseau, et construisez le réseau le moins cher qui relie tous les arrêts.')
        ])
    ]
  };

  /* Composition des groupes (liste fournie par l’enseignant). Le tirage au sort des projets n’est pas encore enregistré :
     une fois fait, renseigner projets[n-1].groupe = { nom: "Groupe 1", membres: […] } */
  window.PROJETS.groupes = [ { "nom": "Groupe 1", "membres": [ "Elidrissi", "Elkhalloufi", "Ouchami", "Ennaciri" ] },
     { "nom": "Groupe 2", "membres": [ "Ouhilal", "Jibouni", "Aachir", "Zouhair" ] },
     { "nom": "Groupe 3", "membres": [ "Akdim", "Askour", "Amiri", "Anouar" ] },
     { "nom": "Groupe 4", "membres": [ "Es-samaki", "Benradi", "Mokhtari", "Es-sadki" ] },
     { "nom": "Groupe 5", "membres": [ "Benatia", "Derkaoui", "Chatire", "Benadada" ] },
     { "nom": "Groupe 6", "membres": [ "Saoud", "Naji", "Ali" ] },
     { "nom": "Groupe 7", "membres": [ "Saaki", "Chemcham", "Benjouad" ] },
     { "nom": "Groupe 8", "membres": [ "Safae Elouarit", "Khadija Dhikli", "Fatima Zahra Mahjour" ] },
     { "nom": "Groupe 9", "membres": [ "Saad", "Adam", "Marouane Ngayr" ] },
     { "nom": "Groupe 10", "membres": [ "Douach", "Arejdal", "Laribia" ] } ];
  /* Tirage au sort des projets (aléatoire, effectué le 2026-12-09) */
  window.PROJETS.projets.forEach(function (p, i) { p.groupe = window.PROJETS.groupes[[8,1,4,2,7,5,0,9,3,6][i]]; });
})();
