---
title: "Ça marche : 135 changements par semaine, et je garde les portes"
description: "Je bâtis une plateforme avec des partenaires spécialistes du domaine d’affaires. Je raconte comment je travaille avec les agents d’IA et comment j’ai évalué et accepté 1 129 changements en deux mois."
cover: /images/blog/portes.webp
summary: "Mes partenaires connaissent le métier. Moi, je développe la plateforme avec les agents. En deux mois, j’ai accepté 1 129 changements, un par un."
related: tout-etait-vert
pubDate: 2026-12-15
lang: fr
draft: false
tags:
  - Agents
  - Jugement
  - Livraison logicielle
---

Un jour, mes agents m’ont proposé 35 changements. Ça m’a fait 35 décisions à prendre.

La plateforme, on la bâtit à plusieurs. Mes partenaires sont des spécialistes du domaine d’affaires. Moi, je m’occupe du développement avec les agents d’IA. C’est cette partie de notre travail que je vous raconte ici.

En août, j’avais demandé à des agents de bâtir une plateforme. Seize jours plus tard, [tout était vert. Rien ne fonctionnait.](/blogue/tout-etait-vert/) Ils avaient construit exactement ce qu’on leur avait demandé. Personne n’avait vérifié si ça valait la peine de le faire.

J’en ai tiré quelques règles et j’ai recommencé. Cette fois, ça marche.

Le 17 octobre, après sept semaines de préparation, j’ai ouvert trois projets. Le premier, c’est la plateforme. Le deuxième, l’infrastructure qui la fait tourner. Le troisième, le dossier qui explique à quoi elle sert.

Deux mois plus tard, les agents m’avaient proposé 1 129 changements. Je les ai acceptés un par un.

<figure>
  <div class="diagram stats">
    <p class="diagram-title">Le développement en chiffres</p>
    <p>Du 17 octobre au 15 décembre 2026</p>
    <dl>
      <div><dt>Jours</dt><dd>60</dd></div>
      <div><dt>Projets</dt><dd>3</dd></div>
      <div><dt>Rôles d’agents</dt><dd>10</dd></div>
      <div><dt>Changements proposés par des agents</dt><dd>1 129</dd></div>
      <div><dt>Record en une journée, sur un seul projet</dt><dd>35</dd></div>
      <div><dt>Changements écrits par moi</dt><dd>0</dd></div>
      <div><dt>Changements que j’ai acceptés</dt><dd>1 129</dd></div>
    </dl>
  </div>
</figure>

Sur les quatre dernières semaines, j’ai accepté en moyenne **135 changements par semaine** pour la plateforme et son infrastructure. Entre le moment où un agent me propose un changement et celui où je l’accepte, le délai médian est de **29 minutes**. Une fois les changements réunis, le taux d’échec aux vérifications automatiques est de **1,8 %**.

La plateforme n’est pas encore entre les mains de clients. Ces chiffres me disent à quelle vitesse on avance et ce qui tient quand on assemble les morceaux. Pour savoir si on construit la bonne chose, il faut remonter bien avant le premier changement.

## Avant la première ligne de code

En août, j’avais laissé un agent préparer le plan. Il m’avait posé des questions, toutes sur le *comment*. Il en avait tiré un backlog impeccable qui décrivait la mauvaise chose.

Cette fois, j’ai passé sept semaines à écrire le dossier.

Le 1er septembre, j’ai commencé par une étude de marché, une proposition de valeur et une feuille de route. Le lendemain, j’ai soumis ma propre idée à la critique, comme l’aurait fait un investisseur sceptique. Ça m’a amené à la repositionner. J’ai ensuite rencontré des gens du métier et consigné ce que j’en retenais.

Tout ça vivait dans un dossier partagé. Le 17 octobre, quand je l’ai déménagé à côté du code, j’ai déplacé trois cents fichiers d’un coup.

Pour qui construit-on cette plateforme ? Quel problème disparaît ? Qu’est-ce qu’elle doit faire et, surtout, qu’est-ce qu’elle ne fera pas ? Quelles règles s’appliquent ? Dans quel ordre peut-on avancer ?

C’est là que l’expertise de mes partenaires entre en jeu. Ils connaissent le travail des gens qui vont se servir de la plateforme. À moi de traduire les besoins et les règles du métier en consignes assez précises pour qu’un agent sache quoi construire.

Dans le dossier, j’ai consigné 91 décisions, chacune avec sa raison. Les questions encore ouvertes, les risques et les hypothèses à vérifier ont aussi leur place.

J’y décris l’architecture sous plusieurs angles, des données à la sécurité, en passant par les accès, l’exécution et l’infrastructure. J’ai aussi écrit une trentaine de recettes pour les problèmes qui reviennent. Comment authentifier quelqu’un, garder une trace, lancer un traitement en arrière-plan ou appeler un service externe ?

L’agent qui tombe sur un de ces problèmes ouvre la recette. Il y trouve la façon de faire, les raisons du choix et les pièges. Le centième module ressemble au premier, même si un autre agent l’a écrit trois semaines plus tard.

> Un agent, c’est un employé brillant qui arrive chaque matin sans aucun souvenir de la veille.

Il ne connaît pas vos clients. Il ne sait pas pourquoi vous avez écarté telle solution le mois dernier. Si vous ne lui donnez pas ce contexte, il invente le sien, avec beaucoup d’application. Et il construit très bien la mauvaise chose. C’est ce qui m’est arrivé en août.

Maintenant, chaque agent commence par lire pourquoi sa tâche existe, ce qu’on a déjà décidé et ce qui doit être vrai à la fin.

La première ligne de code est arrivée le 23 octobre, six jours après le déménagement et 52 jours après le premier document. Depuis, le dossier a continué de grossir. Sur 645 modifications, 614 sont arrivées *après* le début du code. Une décision, une recette corrigée, une question enfin réglée… Ce qu’on apprend en construisant, on le remet dans le dossier.

<figure>
  <div class="diagram stats">
    <p class="diagram-title">Le dossier</p>
    <p>Au 15 décembre 2026</p>
    <dl>
      <div><dt>Pages de documentation</dt><dd>232</dd></div>
      <div><dt>Recettes d’architecture réutilisables</dt><dd>30</dd></div>
      <div><dt>Décisions écrites, chacune avec sa raison</dt><dd>91</dd></div>
      <div><dt>Questions, risques et hypothèses suivis</dt><dd>162</dd></div>
      <div><dt>Jalons de la feuille de route</dt><dd>10</dd></div>
      <div><dt>Billets dans le backlog</dt><dd>3 336</dd></div>
      <div><dt>Modifications du dossier après la première ligne de code</dt><dd>614 / 645</dd></div>
      <div><dt>Jours de dossier avant la première ligne de code</dt><dd>52</dd></div>
    </dl>
  </div>
  <figcaption>Le dossier a reçu 614 de ses 645 modifications après le début du code.</figcaption>
</figure>

## Construire à reculons

Dernièrement, j’ai changé l’ordre dans lequel je travaille. Je commence par la fin.

Avant d’écrire les spécifications, je fais dessiner l’écran. Des agents produisent des maquettes dans Penpot, un outil de design libre. Je veux voir ce que la personne a devant elle, ce qu’elle fait, dans quel ordre et ce qu’elle obtient au bout du compte.

C’est à partir de là qu’on écrit les spécifications. La règle est simple. **Tout ce qu’on construit sous l’écran doit servir à quelque chose qu’on peut montrer du doigt.**

Un agent de codage adore généraliser. Pour un besoin réel, il prévoit facilement dix usages. Il faudra ensuite tester, relire, documenter et entretenir les dix. Quand on part de l’écran, on peut lui demander quelle action justifie le service qu’il propose d’ajouter « au cas où ». S’il n’y en a pas, on s’épargne le travail.

## Un plan, un backlog, et un agent qui les garde d’accord

Entre le dossier et le code, il y a le backlog. C’est la liste de tout ce qui reste à faire. Je la tiens dans Jira. Elle compte aujourd’hui 3 336 billets.

Chaque changement porte le numéro de son billet. Chaque billet renvoie au passage du dossier qui le justifie. À partir de n’importe quelle ligne de code, on peut remonter jusqu’à la décision qui l’a fait naître.

Le problème, c’est que le plan évolue et que le backlog prend du retard. Un matin, on se retrouve à construire quelque chose qu’on a abandonné la semaine d’avant.

J’ai confié à un agent la seule tâche de garder les deux d’accord. Il ne code pas et il ne décide rien à ma place.

Avant chaque chantier, il lit la feuille de route et tout ce qu’elle cite. Il vérifie que les travaux dont on dépend sont terminés et regarde ce qui existe déjà dans le code. Il me propose ensuite un découpage en tâches. Chacune a un critère de fin vérifiable, tiré du dossier. S’il manque quelque chose dans la documentation pour commencer, il me le signale.

C’est le rôle du planificateur dans une usine. Il ne lance pas un bon de travail sur le plancher tant que les plans ne sont pas à jour et que le matériel n’est pas arrivé.

Quand je lui demande où on en est, il me dit ce qui est terminé, ce qui peut commencer, ce qui bloque et quelles seraient les trois prochaines actions les plus utiles.

C’est, je crois, le rôle le plus sous-estimé de l’équipe d’agents. Les agents qui codent vont vite. Celui qui s’assure qu’ils suivent le plan et travaillent dans le bon ordre rend cette vitesse utile.

## Une équipe, pas un agent

En août, le même agent écrivait le code et les tests qui vérifiaient ce code. C’est comme demander à un employé de corriger son propre examen. Il a toujours une bonne note.

Cette fois, j’ai réparti le travail entre dix rôles. Un agent prépare le plan détaillé. Un autre écrit les tests **avant** que le code existe, sans jamais le voir. Il sait seulement ce qui doit être vrai à la fin. D’autres construisent, chacun dans sa spécialité. Deux autres relisent.

Un coordonnateur distribue les tâches prêtes, suit leur avancement et me transmet les questions. C’est à lui que je parle.

Pour chaque tâche, l’équipe suit la même recette. Elle précise qui passe après qui, ce que chacun reçoit à lire et quand tout le monde doit s’arrêter pour m’attendre.

<figure>
  <div class="diagram steps">
    <p class="diagram-title">La recette d’une tâche</p>
    <p>Le coordonnateur distribue les tâches prêtes, suit l’avancement et me transmet les questions.</p>
    <ol>
      <li><span class="number" aria-hidden="true">01</span><strong>Architecte · le plan</strong><span>Lit le dossier et la tâche. N’écrit ni test ni code.</span></li>
      <li class="personal"><span class="number" aria-hidden="true">02</span><strong>Moi · approuver le plan</strong><span>Rien ne se construit sans mon accord.</span></li>
      <li><span class="number" aria-hidden="true">03</span><strong>Testeur · les tests</strong><span>Écrits avant le code, sans jamais le voir.</span></li>
      <li><span class="number" aria-hidden="true">04</span><strong>Constructeur · le code</strong><span>Selon la spécialité requise, un agent travaille sur le serveur, les données, les processus, l’infrastructure ou l’interface.</span></li>
      <li><span class="number" aria-hidden="true">05</span><strong>Relecteurs · la revue</strong><span>Deux relecteurs en session neuve : aucun n’a vu le raisonnement de l’auteur.</span></li>
      <li><span class="number" aria-hidden="true">06</span><strong>Vérifications</strong><span>Bac à sable, puis chaîne automatique : tout doit être vert.</span></li>
      <li><span class="number" aria-hidden="true">07</span><strong>File d’attente</strong><span>Dès que huit changements attendent ma décision, le travail sur de nouvelles tâches s’arrête.</span></li>
      <li class="personal"><span class="number" aria-hidden="true">08</span><strong>Moi · accepter</strong><span>Aucun agent n’accepte son propre travail.</span></li>
    </ol>
  </div>
  <figcaption>Après la relecture, le constructeur peut reprendre son travail deux fois. S’il reste un désaccord, la question me revient.</figcaption>
</figure>

Deux détails comptent plus qu’ils n’en ont l’air. Les relecteurs partent toujours d’une session neuve. Ils voient le travail sans avoir suivi le raisonnement de l’auteur.

Et la recette surveille aussi ma file d’attente. Dès que huit changements attendent ma décision, aucun agent n’en commence un autre.

> La vitesse des agents se règle sur la mienne.

Dans un atelier, on sépare depuis longtemps la fabrication d’une pièce de son contrôle. Avec les agents, je peux appliquer le même principe à chaque changement de code.

## Les garde-fous sont dans l’outil

Un agent respecte presque toujours une consigne écrite. Sur mille changements, « presque toujours », ça fait des surprises.

Vous faites déjà ça avec un nouvel employé. Pour l’empêcher d’ouvrir le coffre-fort, vous gardez la combinaison.

Chez moi, un agent ne peut pas modifier la chaîne qui vérifie son propre travail. Il ne peut rien mettre en service. Il n’a accès ni aux vraies données ni aux clés. Quand l’outil lui refuse une opération, il s’arrête et me le signale.

L’outil vérifie aussi l’architecture. À chaque changement, il applique 80 règles. Tel module ne peut pas en appeler un autre. Tel type de donnée doit rester dans sa zone. Si l’agent s’écarte du plan, l’outil refuse le changement sur-le-champ et lui indique quelle règle il a enfreinte.

## Je garde les portes

Il y a trois moments où j’interviens dans le développement. Le premier, je le partage avec mes partenaires.

<figure>
  <div class="diagram decisions">
    <p class="diagram-title">Le chemin d’un changement</p>
    <p>Les étapes en sarcelle demandent mon intervention.</p>
    <ol>
      <li class="personal"><span class="number" aria-hidden="true">01</span><span>Préciser le besoin et les règles du métier</span><strong>Nous</strong></li>
      <li><span class="number" aria-hidden="true">02</span><span>Préparer le chantier, relever les blocages et définir les critères de fin</span><strong>agents</strong></li>
      <li class="personal"><span class="number" aria-hidden="true">03</span><span>Approuver le plan</span><strong>Moi</strong></li>
      <li><span class="number" aria-hidden="true">04</span><span>Écrire les tests, avant le code et sans le voir</span><strong>agent</strong></li>
      <li><span class="number" aria-hidden="true">05</span><span>Construire</span><strong>agents</strong></li>
      <li><span class="number" aria-hidden="true">06</span><span>Relire</span><strong>agent</strong></li>
      <li><span class="number" aria-hidden="true">07</span><span>Vérifier automatiquement, à chaque changement</span><strong>machine</strong></li>
      <li class="personal"><span class="number" aria-hidden="true">08</span><span>Accepter le changement</span><strong>Moi</strong></li>
    </ol>
  </div>
  <figcaption>Mes partenaires et moi précisons le besoin. J’approuve ensuite le plan technique et j’accepte chaque changement.</figcaption>
</figure>

**Avant de commencer**, on précise ensemble ce que la personne doit pouvoir faire et pourquoi. Je le consigne dans le dossier, puis je fais dessiner l’écran par les agents.

**Au moment du plan**, les agents me présentent le chantier. Voilà ce qu’ils ont compris du besoin, comment ils proposent de découper le travail et ce qui devra être vrai à la fin. J’approuve, je corrige ou je refuse. C’est là que je peux encore poser la question qui m’a coûté seize jours en août. *Est-ce que ça doit exister ?*

**À la fin**, l’agent prépare le changement, le fait vérifier et relire, puis il attend. Aucun agent ne peut accepter son propre travail. C’est moi qui l’accepte.

Soyons honnêtes, je ne lis pas chaque ligne. En deux mois, sur la plateforme seulement, les agents ont ajouté plus de 850 000 lignes. Si je prétendais tout relire, ma porte deviendrait un tampon.

J’ai donc changé ce qu’on me présente.

L’agent doit **prouver** que ça marche. Pour chaque critère d’acceptation du plan, il faut un test qui passe. Je veux voir les tests ajoutés, les résultats des vérifications et les captures d’écran. Un programme vérifie aussi que le relevé des relecteurs a été retranscrit tel quel.

La première chose que je lis, c’est le pourquoi, écrit pour quelqu’un qui ne développe pas de logiciel. Quel problème disparaît ? Pour qui ? Qu’est-ce que ça lui apporte ? Ensuite, la demande m’indique où regarder en premier et quelles zones sensibles ont été touchées. Celles-là, je les lis ligne par ligne.

<figure>
  <div class="diagram review">
    <p class="diagram-title">Ce que je lis dans une demande</p>
    <dl>
      <div><dt>Pourquoi</dt><dd>À qui le changement sert-il et quel problème règle-t-il ? Le texte doit être clair pour quelqu’un qui ne développe pas de logiciel.</dd></div>
      <div><dt>À regarder</dt><dd>Où mettre mon attention en premier, et pourquoi. Les zones sensibles touchées, à lire ligne à ligne.</dd></div>
      <div><dt>Preuves</dt><dd>Les tests ajoutés, les sorties des vérifications, des captures. Le relevé des relecteurs, vérifié par un programme.</dd></div>
    </dl>
    <ul>
      <li>Les critères d’acceptation sont couverts par des tests qui passent</li>
      <li>Les contrôles bloquants sont au vert</li>
      <li>Les remarques des relecteurs sont résolues, ou refusées avec une raison</li>
      <li>La documentation touchée est à jour</li>
    </ul>
  </div>
  <figcaption>La chaîne de vérification doit être au vert. Tant qu’une seule case reste à cocher, la demande reste en brouillon.</figcaption>
</figure>

Derrière chaque demande, une chaîne automatique vérifie la compilation, les tests, la sécurité, les contrats entre les composants, l’architecture et l’infrastructure. Un seul échec suffit à bloquer la demande avant qu’elle m’arrive.

> Les machines vérifient le code. Avant d’accepter un changement, je veux voir comment il répond au besoin qu’on a défini ensemble.

Reste la taille du chantier. Si on me présente tout d’un bloc, on revient au tampon. Alors on livre **en étages**, comme on monte un bâtiment.

Les fondations d’abord, puis ce qui repose dessus. Chaque étage a sa propre demande, ses preuves et ses vérifications. Je peux donc l’évaluer séparément. Sa description m’explique aussi ce qu’il apporte à l’ensemble, ce qu’il rend possible pour le suivant et où on en est dans la livraison.

<figure>
  <div class="diagram layers">
    <p class="diagram-title">Une livraison en étages</p>
    <ol reversed>
      <li><span class="number" aria-hidden="true">4</span><strong>L’écran</strong><span>ce que l’utilisateur voit enfin, et ce qu’il peut faire de plus</span></li>
      <li><span class="number" aria-hidden="true">3</span><strong>Le service</strong><span>la fonction devient utilisable par le reste de la plateforme</span></li>
      <li><span class="number" aria-hidden="true">2</span><strong>Les règles</strong><span>ce qui est permis, refusé, calculé, avant toute interface</span></li>
      <li><span class="number" aria-hidden="true">1</span><strong>Les fondations</strong><span>les données et ce qu’elles doivent garantir, dès le départ</span></li>
    </ol>
  </div>
  <figcaption>Chaque étage se valide seul. La livraison entre d’un bloc, une fois les quatre étages acceptés.</figcaption>
</figure>

La livraison n’entre qu’une fois tous les étages acceptés. Si l’un d’eux ne passe pas, on le reprend sans démolir ceux du dessous.

C’est là que construire à reculons prend tout son sens. On **conçoit** les étages du haut vers le bas, à partir de l’écran dessiné. On les **construit** du bas vers le haut. Chaque fondation existe parce qu’un écran, quelque part au-dessus, en a besoin.

## Un tableau de production

Je reviens à cette journée de 35 changements. Comment prendre 35 décisions en sachant, chaque fois, où porter son attention ?

J’ai fait ce que ferait un directeur d’usine. J’ai installé un tableau de production. Il tourne en permanence, à portée de regard.

<figure>
<img src="/images/blog/tableau-de-production.webp" alt="Le tableau de production : au centre, l'agent qui coordonne ; à droite, les agents au travail sur leurs tâches et les deux machines qui les font tourner ; à gauche, les indicateurs de livraison — 135 changements acceptés par semaine, 29 minutes de délai médian, 1,8 % d'échecs." width="1600" height="900" loading="lazy">
<figcaption>Le tableau tel qu’il tourne. Le détail des tâches est flouté : il appartient au projet.</figcaption>
</figure>

Au centre, le coordonnateur. Autour de lui, je vois qui travaille, qui attend une réponse et qui a terminé. Je vois aussi où en est chaque tâche. À droite, les deux machines qui font tourner les agents. À gauche, les indicateurs de livraison.

D’un coup d’œil, je sais où on m’attend.

## Le prix de la qualité

Un agent seul, à qui on demande une fonction, lit un peu, écrit et rend la main.

Ici, la même tâche passe par un architecte, un testeur, un constructeur, deux relecteurs, des corrections et des vérifications. Chacun commence par lire le dossier, le plan et les recettes qui le concernent. Chaque lecture, chaque passe, chaque correction consomme du calcul. Au bout du compte, j’ai dépensé **beaucoup plus de jetons**, la monnaie des modèles d’IA.

C’est le prix à payer et je le paie volontiers. Un agent seul coûte moins cher par tâche. Par tâche *réussie*, le calcul change. En août, la version bon marché m’a coûté seize jours de travail jetés. Une relecture de plus coûte toujours moins cher qu’un mois passé à construire la mauvaise chose.

Ça ne veut pas dire payer sans compter. Pour recopier une décision déjà prise, la recette réduit l’effort demandé au modèle. Un agent qui corrige son travail reprend sa session au lieu de tout relire. Si une vérification a déjà réussi sur un code identique, on ne la relance pas.

> On rogne sur la répétition, jamais sur les portes.

## Ce que je retiens

Les agents écrivent du bon code, vite, et ils suivent les règles qu’on leur donne. Mais pour leur expliquer ce qu’on veut, il faut d’abord comprendre le métier. C’est ce que mes partenaires connaissent à fond. De mon côté, j’ai changé ma façon de mettre tout ça par écrit, de faire dessiner les écrans et de vérifier le travail des agents.

Si je recommençais demain, je garderais cinq choses.

1. **Écrire le pourquoi avant le code.** Préciser le besoin avec les gens qui connaissent le métier. Le mettre par écrit, à la main. Y joindre l’architecture et les recettes réutilisables. Mettre le tout là où chaque agent le lira avant chaque tâche et le faire évoluer avec le code.
2. **Partir de l’écran.** Chaque morceau qu’on construit en dessous doit servir à un usage précis au-dessus.
3. **Tenir le plan et le backlog d’accord.** En faire le seul travail de quelqu’un, humain ou agent.
4. **Mettre les règles dans l’outil.** Une consigne seule laisse trop de place aux écarts.
5. **Garder les portes du développement.** Vérifier que le plan répond au besoin avant de l’approuver et exiger des preuves avant d’accepter chaque changement.

Le reste, les agents le font très bien.

Quand quelqu’un me parle d’un logiciel « construit par l’intelligence artificielle », j’ai toujours les deux mêmes questions.

<p class="closing">Qu’est-ce qui a été écrit avant le code ?<br>Et qui tient les portes ?</p>
