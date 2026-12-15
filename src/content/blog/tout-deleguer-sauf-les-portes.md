---
title: "Ça marche : 135 changements par semaine, et je garde les portes"
description: "Deux mois, trois projets, 1 129 changements écrits par des agents et acceptés un par un. Après un échec en août, voici la façon de travailler qui tient : un dossier écrit avant le code, des écrans dessinés avant les spécifications, une équipe d'agents qui doit prouver son travail, et des portes que je garde moi-même."
pubDate: 2026-12-15
lang: fr
draft: false
tags:
  - Agents
  - Jugement
  - Livraison logicielle
---

En août, j'ai raconté un échec : une plateforme bâtie en seize jours par des agents,
[verte d'un bout à l'autre, et inutilisable](/blogue/tout-etait-vert/). Les agents avaient
fidèlement construit ce qu'on leur demandait. Personne n'avait vérifié que ça valait la
peine d'exister.

J'en ai tiré quelques règles simples, et j'ai recommencé. Ce texte-ci raconte la suite.
Elle est bonne.

Le 17 octobre, après sept semaines de préparation, j'ai ouvert trois projets : une
plateforme logicielle, l'infrastructure qui la fait tourner, et le dossier qui explique à
quoi elle sert. Deux mois plus tard, des
agents y ont proposé 1 129 changements. Aucun n'a été intégré sans que je l'accepte
moi-même.

<figure>
<div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
<svg viewBox="0 0 700 304" role="img" aria-labelledby="t-inv2 d-inv2" style="width:100%;min-width:660px;height:auto;background:#fbfaf7;border:1px solid #e6e6e6">
<title id="t-inv2">Inventaire du 17 octobre au 15 décembre 2026</title>
<desc id="d-inv2">Soixante jours, trois projets, dix rôles d'agents, 1 129 changements proposés par des agents, trente-cinq en une seule journée. Aucun n'a été accepté par quelqu'un d'autre que moi.</desc>
<text x="30" y="30" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">INVENTAIRE</text>
<text x="670" y="30" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#9a9a9a">17 OCTOBRE – 15 DÉCEMBRE 2026</text>
<line x1="30" y1="44" x2="670" y2="44" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="74" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Jours</text><text x="670" y="74" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">60</text><line x1="30" y1="84" x2="670" y2="84" stroke="#efefef" stroke-width="1"/><text x="30" y="103" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Projets</text><text x="670" y="103" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">3</text><line x1="30" y1="113" x2="670" y2="113" stroke="#efefef" stroke-width="1"/><text x="30" y="132" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Rôles d'agents</text><text x="670" y="132" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">10</text><line x1="30" y1="142" x2="670" y2="142" stroke="#efefef" stroke-width="1"/><text x="30" y="161" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Changements proposés par des agents</text><text x="670" y="161" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">1 129</text><line x1="30" y1="171" x2="670" y2="171" stroke="#efefef" stroke-width="1"/><text x="30" y="190" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Record en une journée, sur un seul projet</text><text x="670" y="190" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">35</text><line x1="30" y1="200" x2="670" y2="200" stroke="#efefef" stroke-width="1"/><text x="30" y="219" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Changements écrits par moi</text><text x="670" y="219" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">0</text><line x1="30" y1="229" x2="670" y2="229" stroke="#efefef" stroke-width="1"/>
<line x1="30" y1="250" x2="670" y2="250" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="278" font-family="ui-monospace,monospace" font-size="13" fill="#0b6a63">Changements acceptés par quelqu'un d'autre que moi</text>
<text x="670" y="282" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="700" font-size="30" fill="#0b6a63">0</text>
</svg>
</div>
</figure>

Et le rythme ne s'essouffle pas. Sur les quatre dernières semaines, pour la plateforme et
son infrastructure : **135 changements acceptés par semaine**, **29 minutes** de délai
médian entre le moment où un changement m'est proposé et celui où je l'accepte, et
seulement **1,8 %** d'échecs aux vérifications automatiques une fois les changements
réunis. Autrement dit, presque tout ce qui passe la porte fonctionne du premier coup.

La plateforme n'est pas encore entre les mains de clients. Ces chiffres mesurent la route
qui y mène, et cette route est solide.

Voici ce qui a changé depuis août. Ça commence bien avant le code.

## Avant la première ligne de code

En août, le plan venait d'un agent. Il m'avait posé des questions, toutes sur le *comment*,
et en avait tiré un backlog impeccable qui décrivait la mauvaise chose.

Cette fois, j'ai fait l'inverse. Avant d'écrire la moindre ligne de code, j'ai écrit le
dossier, pendant sept semaines. Le 1er septembre, une étude de marché et une proposition
de valeur, avec sa feuille de route. Le lendemain, une évaluation critique de ma propre
idée, écrite comme le ferait un investisseur sceptique, et le repositionnement qui en est
sorti. Puis des rencontres avec des gens du métier, et leur synthèse. Tout ça vivait dans
un simple dossier partagé. Le 17 octobre, je l'ai déménagé à côté du code : trois cents
fichiers d'un coup.

Ce dossier répond aux questions qu'un agent ne se pose jamais tout seul. Pour qui on
construit. Quel problème disparaît. Ce que la plateforme doit faire, et surtout ce qu'elle
ne fera pas. Quelles règles elle doit respecter. Dans quel ordre on avance, et ce qui
bloque quoi.

Chaque choix important y est écrit sous forme de décision, avec sa raison : pourquoi
cette option, et pourquoi pas les autres. Il y en a quatre-vingt-onze aujourd'hui. Chaque
question encore ouverte, chaque risque, chaque hypothèse qu'on n'a pas encore vérifiée y a
aussi sa ligne.

Le dossier contient aussi une architecture détaillée, vue par vue : les données, les
accès, l'exécution, l'infrastructure, la sécurité. Et surtout, une trentaine de
recettes réutilisables. Chaque fois qu'un même problème revient (authentifier,
tracer, traiter en arrière-plan, brancher un service externe), la façon de le régler
est écrite une fois, avec ses raisons et ses pièges. Un agent qui tombe sur ce
problème ne réinvente rien : il ouvre la recette. Résultat, le centième module
ressemble au premier, même s'il a été écrit par un autre agent, trois semaines plus
tard.

Pourquoi est-ce que ça change tout ? Parce qu'un agent, c'est un employé brillant qui
arrive chaque matin sans aucun souvenir de la veille. Il ne connaît pas vos clients. Il ne
sait pas pourquoi vous avez écarté telle solution le mois dernier. Si vous ne lui donnez
pas ce contexte, il invente le sien, avec beaucoup d'application, et il construit très
bien la mauvaise chose. C'est exactement ce qui m'est arrivé en août.

Avec le dossier, chaque agent commence sa tâche en lisant pourquoi elle existe, ce qu'on a
déjà décidé, et ce qui doit être vrai à la fin. Il ne devine plus le contexte d'affaires :
il le lit.

La première ligne de code est arrivée le 23 octobre : six jours après le déménagement du
dossier, cinquante-deux jours après son premier document. Mais ce n'était pas la fin du
dossier, loin de là : sur les 645 modifications qu'il a reçues à ce jour, 614 sont
arrivées *après* le début du code. Chaque fois que la plateforme apprend quelque chose,
une décision prise, une recette corrigée, une question enfin réglée, le dossier
l'apprend aussi. Il ne vieillit pas dans un coin : il avance avec elle.

<figure>
<div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
<svg viewBox="0 0 700 323" role="img" aria-labelledby="t-dos d-dos" style="width:100%;min-width:660px;height:auto;background:#fbfaf7;border:1px solid #e6e6e6">
<title id="t-dos">Le dossier de proposition, au 15 décembre 2026</title>
<desc id="d-dos">Deux cent trente-deux pages, trente recettes d'architecture réutilisables, quatre-vingt-onze décisions écrites avec leur raison, cent soixante-deux questions, risques et hypothèses suivis, dix jalons, trois mille trois cent trente-six billets dans le backlog. Six cent quatorze de ses six cent quarante-cinq modifications sont arrivées après le début du code. Cinquante-deux jours entre le premier document du dossier et la première ligne de code.</desc>
<text x="30" y="30" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">LE DOSSIER</text>
<text x="670" y="30" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#9a9a9a">AU 15 DÉCEMBRE 2026</text>
<line x1="30" y1="44" x2="670" y2="44" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="74" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Pages de documentation</text><text x="670" y="74" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">232</text><line x1="30" y1="84" x2="670" y2="84" stroke="#efefef" stroke-width="1"/><text x="30" y="103" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Recettes d'architecture réutilisables</text><text x="670" y="103" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">30</text><line x1="30" y1="113" x2="670" y2="113" stroke="#efefef" stroke-width="1"/><text x="30" y="132" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Décisions écrites, chacune avec sa raison</text><text x="670" y="132" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">91</text><line x1="30" y1="142" x2="670" y2="142" stroke="#efefef" stroke-width="1"/><text x="30" y="161" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Questions, risques et hypothèses suivis</text><text x="670" y="161" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">162</text><line x1="30" y1="171" x2="670" y2="171" stroke="#efefef" stroke-width="1"/><text x="30" y="190" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Jalons de la feuille de route</text><text x="670" y="190" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">10</text><line x1="30" y1="200" x2="670" y2="200" stroke="#efefef" stroke-width="1"/><text x="30" y="219" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Billets dans le backlog</text><text x="670" y="219" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">3 336</text><line x1="30" y1="229" x2="670" y2="229" stroke="#efefef" stroke-width="1"/><text x="30" y="248" font-family="ui-monospace,monospace" font-size="13" fill="#6e6e6e">Modifications du dossier après la première ligne de code</text><text x="670" y="248" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#101010" style="font-variant-numeric:tabular-nums">614 / 645</text><line x1="30" y1="258" x2="670" y2="258" stroke="#efefef" stroke-width="1"/>
<line x1="30" y1="269" x2="670" y2="269" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="297" font-family="ui-monospace,monospace" font-size="13" fill="#0b6a63">Jours de dossier avant la première ligne de code</text>
<text x="670" y="301" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="700" font-size="30" fill="#0b6a63">52</text>
</svg>
</div>
<figcaption style="font-family:ui-monospace,monospace;font-size:12.5px;color:#6e6e6e;line-height:1.6;margin-top:10px">Le dossier n'a pas arrêté de grandir quand le code a commencé : presque toutes ses modifications sont venues après.</figcaption>
</figure>

## Construire à reculons

Dernièrement, j'ai changé une chose de plus, et elle a beaucoup simplifié le reste : je
construis à reculons.

Avant de spécifier quoi que ce soit, je fais dessiner l'écran. Des agents produisent des
maquettes dans Penpot, un outil de design libre : ce que la personne voit, ce qu'elle
fait, dans quel ordre, ce qu'elle obtient à la fin. C'est l'expérience souhaitée, décrite
avant qu'une seule ligne de code n'existe.

La spécification part ensuite de là. Pas des données, pas des services : de ce que
quelqu'un doit pouvoir accomplir à l'écran. Et la règle qui en découle est simple : **rien
ne se construit en dessous qui ne serve un cas précis au-dessus.** Pas de service « au cas
où », pas de fonction générique pour un besoin imaginé.

Un agent de codage adore généraliser. Laissé à lui-même, il prévoit dix usages pour un
seul besoin réel, et chacun de ces dix usages devra être testé, relu, documenté et
entretenu. Partir de l'écran coupe court : chaque morceau du système a une raison d'exister
qu'on peut montrer du doigt. La complexité baisse, et le travail garde son cap.

## Un plan, un backlog, et un agent qui les garde d'accord

Entre le dossier et le code, il y a le backlog : la liste de tout ce qui reste à faire. Je
le tiens dans Jira, un outil de gestion de tâches comme il en existe des dizaines. Il
compte aujourd'hui 3 336 billets. Chaque changement de code porte le numéro de son billet,
et chaque billet renvoie à la partie du dossier qui le justifie. De n'importe quelle ligne
de code, on remonte jusqu'à la décision qui l'a fait naître.

Le problème d'un plan et d'un backlog, c'est qu'ils divergent. Le plan évolue, le backlog
prend du retard, et un matin on construit quelque chose que le plan a abandonné la
semaine d'avant.

Alors un agent s'occupe seulement de ça. Il ne code pas, et il ne décide rien à ma place.
Avant qu'un chantier commence, il lit la feuille de route et tout ce qu'elle cite. Il
vérifie que tout ce qui le bloque est réellement terminé. Il regarde ce qui existe déjà
dans le code. Puis il me propose un découpage en tâches, chacune avec un critère de fin
vérifiable tiré du dossier, et la liste de ce qui manque encore à la documentation pour
commencer.

C'est le rôle du planificateur dans une usine : il ne lance pas un bon de travail sur le
plancher tant que les plans ne sont pas à jour et que le matériel n'est pas arrivé. Il
fait aussi le point quand je le demande : ce qui est terminé, ce qui peut commencer, ce
qui est bloqué, et les trois prochaines actions les plus utiles.

C'est, je crois, la pièce la plus sous-estimée de tout le dispositif. Les agents qui
codent vont vite. Celui qui s'assure qu'ils codent la bonne chose, dans le bon ordre, est
celui qui rend cette vitesse utile.

## Une équipe, pas un agent

En août, un seul agent faisait tout : il écrivait le code, puis les tests qui vérifiaient
ce code. C'est comme demander à un employé de corriger son propre examen. Il a toujours une
bonne note.

Cette fois, le travail de construction est découpé en dix rôles. Un agent prépare le plan
détaillé de la tâche. Un autre écrit les tests **avant** que le code existe, et sans
jamais le voir : il sait seulement ce qui doit être vrai à la fin. D'autres construisent,
chacun dans son coin du chantier. D'autres relisent, avec un
regard neuf.

Au-dessus d'eux, un agent coordonnateur distribue les tâches prêtes, suit leur
avancement, et me transmet leurs questions. Je ne parle pas à dix agents : je parle à
lui.

Le déroulement lui-même est une recette, écrite une fois et suivie à chaque tâche. Elle
dit qui passe après qui, ce que chacun reçoit à lire, et à quels moments tout le monde
s'arrête pour m'attendre.

<figure>
<div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
<svg viewBox="0 0 700 518" role="img" aria-labelledby="t-recette d-recette" style="width:100%;min-width:660px;height:auto;background:#fbfaf7;border:1px solid #e6e6e6">
<title id="t-recette">La recette d'une tâche</title>
<desc id="d-recette">Un coordonnateur distribue les tâches. Pour chacune : l'architecte écrit le plan, j'approuve le plan, le testeur écrit les tests avant le code, un constructeur écrit le code, deux relecteurs en session neuve relisent, avec au plus deux tours de corrections avant que la question me revienne, puis les vérifications automatiques, la file d'attente limitée à huit changements, et enfin j'accepte le changement.</desc>
<text x="30" y="28" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">LA RECETTE D'UNE TÂCHE</text><text x="670" y="28" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">CE QUE ÇA GARANTIT</text>
<line x1="30" y1="40" x2="670" y2="40" stroke="#101010" stroke-width="1.5"/>
<rect x="30" y="54" width="640" height="34" fill="none" stroke="#9a9a9a" stroke-dasharray="4 3"/><text x="46" y="76" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="14" fill="#101010">Coordonnateur</text><text x="160" y="76" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">distribue les tâches prêtes, suit l'avancement, me transmet les questions</text>
<rect x="70" y="108" width="260" height="36" fill="#f4f2ed" stroke="#e6e6e6"/>
<text x="84" y="131" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">01</text><text x="112" y="131" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="14" fill="#101010">Architecte · le plan</text>
<text x="355" y="124" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">Lit le dossier et la tâche.</text>
<text x="355" y="139" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">N'écrit ni test ni code.</text>
<line x1="200" y1="144" x2="200" y2="154" stroke="#101010" stroke-width="1"/><path d="M196 151 L200 157 L204 151" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="158" width="260" height="36" fill="none" stroke="#0b6a63" stroke-width="1.5"/>
<text x="84" y="181" font-family="ui-monospace,monospace" font-size="11" fill="#0b6a63">02</text><text x="112" y="181" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="700" font-size="14" fill="#101010">Moi · approuver le plan</text>
<text x="355" y="181" font-family="ui-monospace,monospace" font-size="11.5" fill="#0b6a63">Rien ne se construit sans mon accord.</text>
<line x1="200" y1="194" x2="200" y2="204" stroke="#101010" stroke-width="1"/><path d="M196 201 L200 207 L204 201" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="208" width="260" height="36" fill="#f4f2ed" stroke="#e6e6e6"/>
<text x="84" y="231" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">03</text><text x="112" y="231" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="14" fill="#101010">Testeur · les tests</text>
<text x="355" y="231" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">Écrits avant le code, sans jamais le voir.</text>
<line x1="200" y1="244" x2="200" y2="254" stroke="#101010" stroke-width="1"/><path d="M196 251 L200 257 L204 251" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="258" width="260" height="36" fill="#f4f2ed" stroke="#e6e6e6"/>
<text x="84" y="281" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">04</text><text x="112" y="281" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="14" fill="#101010">Constructeur · le code</text>
<text x="355" y="274" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">Une des cinq spécialités : serveur,</text>
<text x="355" y="289" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">données, processus, infrastructure, interface.</text>
<line x1="200" y1="294" x2="200" y2="304" stroke="#101010" stroke-width="1"/><path d="M196 301 L200 307 L204 301" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="308" width="260" height="36" fill="#f4f2ed" stroke="#e6e6e6"/>
<text x="84" y="331" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">05</text><text x="112" y="331" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="14" fill="#101010">Relecteurs · la revue</text>
<text x="355" y="324" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">Deux relecteurs en session neuve : aucun</text>
<text x="355" y="339" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">n'a vu le raisonnement de l'auteur.</text>
<line x1="200" y1="344" x2="200" y2="354" stroke="#101010" stroke-width="1"/><path d="M196 351 L200 357 L204 351" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="358" width="260" height="36" fill="#f4f2ed" stroke="#e6e6e6"/>
<text x="84" y="381" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">06</text><text x="112" y="381" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="14" fill="#101010">Vérifications</text>
<text x="355" y="374" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">Bac à sable, puis chaîne automatique :</text>
<text x="355" y="389" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">tout doit être vert.</text>
<line x1="200" y1="394" x2="200" y2="404" stroke="#101010" stroke-width="1"/><path d="M196 401 L200 407 L204 401" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="408" width="260" height="36" fill="#f4f2ed" stroke="#e6e6e6"/>
<text x="84" y="431" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">07</text><text x="112" y="431" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="14" fill="#101010">File d'attente</text>
<text x="355" y="424" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">Au-delà de huit changements en attente,</text>
<text x="355" y="439" font-family="ui-monospace,monospace" font-size="11.5" fill="#6e6e6e">plus rien de nouveau ne commence.</text>
<line x1="200" y1="444" x2="200" y2="454" stroke="#101010" stroke-width="1"/><path d="M196 451 L200 457 L204 451" fill="none" stroke="#101010" stroke-width="1"/>
<rect x="70" y="458" width="260" height="36" fill="none" stroke="#0b6a63" stroke-width="1.5"/>
<text x="84" y="481" font-family="ui-monospace,monospace" font-size="11" fill="#0b6a63">08</text><text x="112" y="481" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="700" font-size="14" fill="#101010">Moi · accepter</text>
<text x="355" y="481" font-family="ui-monospace,monospace" font-size="11.5" fill="#0b6a63">Aucun agent n'accepte son propre travail.</text>
<path d="M70 326 L48 326 L48 276 L67 276" fill="none" stroke="#0b6a63" stroke-width="1.5"/><path d="M61 272 L68 276 L61 280" fill="none" stroke="#0b6a63" stroke-width="1.5"/>
<text x="40" y="305" text-anchor="end" font-family="ui-monospace,monospace" font-size="10" fill="#0b6a63">×2</text>
</svg>
</div>
<figcaption style="font-family:ui-monospace,monospace;font-size:12.5px;color:#6e6e6e;line-height:1.6;margin-top:10px">La même recette, à chaque tâche. La flèche de gauche, ce sont les corrections : deux tours au plus, ensuite la question me revient.</figcaption>
</figure>

Deux détails comptent plus qu'ils n'en ont l'air. Les relecteurs partent toujours d'une
session neuve : ils jugent le travail, pas le raisonnement qui l'a produit. Et la recette
surveille ma propre file d'attente : quand huit changements attendent déjà mon regard,
aucun agent n'en commence un nouveau. La vitesse des agents se règle sur la mienne, pas
l'inverse.

Rien de tout ça n'est nouveau. C'est la séparation des tâches de n'importe quel atelier qui
fonctionne : celui qui fabrique la pièce n'est pas celui qui la contrôle. Ce qui est
nouveau, c'est qu'une entreprise d'une personne peut maintenant se l'offrir.

## Les garde-fous sont dans l'outil

Une consigne écrite, un agent la respecte presque toujours. Mais « presque toujours », sur
mille changements, ça fait des surprises. J'ai donc mis les règles importantes là où elles
ne se discutent pas.

Un agent ne peut pas modifier la chaîne qui vérifie son propre travail. Il ne peut rien
mettre en service. Il n'a accès ni aux vraies données ni aux clés. Ce n'est pas qu'il ne
doit pas : c'est qu'il ne peut pas. Et quand l'outil lui dit non, il s'arrête et me le
signale.

Vous faites déjà ça. Vous ne dites pas au nouvel employé de ne pas ouvrir le coffre-fort :
vous ne lui donnez pas la combinaison.

L'architecture, elle aussi, est vérifiée par l'outil. Quatre-vingts règles tournent à
chaque changement : ce module n'a pas le droit d'appeler celui-là, ce type de donnée ne
sort jamais de sa zone. Un agent qui s'écarte du plan ne reçoit pas un reproche le
lendemain ; son changement est refusé sur-le-champ, avec la règle qu'il a enfreinte.

## Je garde les portes

Il reste trois moments où rien ne passe sans moi.

<figure>
<div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
<svg viewBox="0 0 700 430" role="img" aria-labelledby="t-portes d-portes" style="width:100%;min-width:660px;height:auto;background:#fbfaf7;border:1px solid #e6e6e6">
<title id="t-portes">Le chemin d'un changement, et les deux portes que je garde</title>
<desc id="d-portes">Huit étapes. Le plan, les tests, la construction, la revue et la vérification automatique sont faits par des agents. Décider quoi et pourquoi, approuver le plan et accepter le changement final sont faits par moi.</desc>
<text x="30" y="26" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">LE CHEMIN D'UN CHANGEMENT</text>
<text x="670" y="26" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">QUI</text>
<rect x="30" y="40" width="640" height="38" fill="none" stroke="#0b6a63" stroke-width="1.5"/><text x="48" y="64" font-family="ui-monospace,monospace" font-size="12" fill="#0b6a63">01</text><text x="80" y="64" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="15" fill="#101010">Décider quoi, et pourquoi : le dossier</text><text x="652" y="64" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" letter-spacing="1.2" fill="#0b6a63">MOI</text>
<rect x="30" y="86" width="640" height="38" fill="#f4f2ed" stroke="#e6e6e6"/><text x="48" y="110" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">02</text><text x="80" y="110" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="15" fill="#101010">Préparer le chantier : bloqueurs, découpage, critères de fin</text><text x="652" y="110" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">agents</text>
<rect x="30" y="132" width="640" height="38" fill="none" stroke="#0b6a63" stroke-width="1.5"/><text x="48" y="156" font-family="ui-monospace,monospace" font-size="12" fill="#0b6a63">03</text><text x="80" y="156" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="15" fill="#101010">Approuver le plan</text><text x="652" y="156" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" letter-spacing="1.2" fill="#0b6a63">MOI</text>
<rect x="30" y="178" width="640" height="38" fill="#f4f2ed" stroke="#e6e6e6"/><text x="48" y="202" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">04</text><text x="80" y="202" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="15" fill="#101010">Écrire les tests, avant le code et sans le voir</text><text x="652" y="202" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">agent</text>
<rect x="30" y="224" width="640" height="38" fill="#f4f2ed" stroke="#e6e6e6"/><text x="48" y="248" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">05</text><text x="80" y="248" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="15" fill="#101010">Construire</text><text x="652" y="248" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">agents</text>
<rect x="30" y="270" width="640" height="38" fill="#f4f2ed" stroke="#e6e6e6"/><text x="48" y="294" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">06</text><text x="80" y="294" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="15" fill="#101010">Relire</text><text x="652" y="294" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">agent</text>
<rect x="30" y="316" width="640" height="38" fill="#f4f2ed" stroke="#e6e6e6"/><text x="48" y="340" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">07</text><text x="80" y="340" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="500" font-size="15" fill="#101010">Vérifier automatiquement, à chaque changement</text><text x="652" y="340" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="#6e6e6e">machine</text>
<rect x="30" y="362" width="640" height="38" fill="none" stroke="#0b6a63" stroke-width="1.5"/><text x="48" y="386" font-family="ui-monospace,monospace" font-size="12" fill="#0b6a63">08</text><text x="80" y="386" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="15" fill="#101010">Accepter le changement</text><text x="652" y="386" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" letter-spacing="1.2" fill="#0b6a63">MOI</text>
</svg>
</div>
<figcaption style="font-family:ui-monospace,monospace;font-size:12.5px;color:#6e6e6e;line-height:1.6;margin-top:10px">Cinq étapes se font sans moi. Les trois autres, jamais.</figcaption>
</figure>

**Avant**, je décide de ce qui mérite d'être construit, et pourquoi : c'est le dossier,
puis les écrans dessinés.
**Au milieu**, les agents me présentent le chantier préparé et le plan détaillé : ce
qu'ils ont compris du besoin, comment ils découpent le travail, ce qui devra être vrai à
la fin. Je l'approuve, je le corrige, ou je le refuse. C'est ici que se règle la question
qui m'avait coûté seize jours en août : *est-ce que ça doit exister ?*

**À la fin**, un agent ne peut pas accepter son propre travail. Il prépare le changement,
le fait vérifier, le fait relire, puis il attend. C'est moi qui l'accepte.

Soyons honnêtes : je ne lis pas chaque ligne. Sur la seule plateforme, les agents ont
ajouté plus de 850 000 lignes en deux mois. Personne ne relit ça, et faire semblant
transformerait la porte en tampon. Alors j'ai changé ce qu'on me présente.

Un agent ne me demande pas de croire que ça marche : il doit le **prouver**. Chaque
critère d'acceptation écrit dans le plan doit être couvert par un test qui passe, et la
demande montre ses preuves : les tests ajoutés, les sorties des vérifications, des
captures d'écran. Le relevé de ce que les relecteurs ont trouvé y est transcrit tel quel,
et un programme vérifie qu'il n'a pas été retouché.

Et la description parle de **valeur**, pas de technique. Elle commence par le pourquoi,
écrit pour quelqu'un qui n'est pas développeur : quel problème disparaît, pour qui, ce que
ça apporte. Puis elle me dit où regarder : les quelques endroits qui méritent mes yeux, et
les zones sensibles touchées, celles-là lues ligne à ligne.

<figure>
<div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
<svg viewBox="0 0 700 388" role="img" aria-labelledby="t-pr d-pr" style="width:100%;min-width:660px;height:auto;background:#fbfaf7;border:1px solid #e6e6e6">
<title id="t-pr">Ce que je lis dans une demande de changement</title>
<desc id="d-pr">Une demande de changement commence par le pourquoi, écrit pour une personne qui n'est pas développeuse, puis ce qu'il faut regarder, puis les preuves. Elle ne peut m'être présentée que lorsque quatre cases sont cochées : critères d'acceptation couverts par des tests qui passent, contrôles bloquants au vert, remarques des relecteurs résolues, documentation à jour. Derrière, toute la chaîne de vérification automatique, au vert.</desc>
<text x="30" y="28" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">CE QUE JE LIS DANS UNE DEMANDE</text><text x="670" y="28" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">AU LIEU DU CODE</text>
<line x1="30" y1="40" x2="670" y2="40" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="66" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.2" fill="#0b6a63">POURQUOI</text>
<text x="150" y="66" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">Le problème, pour qui, et ce que le changement apporte.</text>
<text x="150" y="84" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#6e6e6e">Écrit pour quelqu'un qui n'est pas développeur.</text>
<line x1="30" y1="96" x2="670" y2="96" stroke="#efefef" stroke-width="1"/>
<text x="30" y="122" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.2" fill="#0b6a63">À REGARDER</text>
<text x="150" y="122" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">Où mettre mon attention en premier, et pourquoi.</text>
<text x="150" y="140" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#6e6e6e">Les zones sensibles touchées, à lire ligne à ligne.</text>
<line x1="30" y1="152" x2="670" y2="152" stroke="#efefef" stroke-width="1"/>
<text x="30" y="178" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.2" fill="#0b6a63">PREUVES</text>
<text x="150" y="178" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">Les tests ajoutés, les sorties des vérifications, des captures.</text>
<text x="150" y="196" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#6e6e6e">Le relevé des relecteurs, vérifié par un programme.</text>
<line x1="30" y1="208" x2="670" y2="208" stroke="#efefef" stroke-width="1"/>
<text x="30" y="234" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.2" fill="#0b6a63">TERMINÉ</text>
<rect x="150" y="223" width="13" height="13" fill="#0b6a63"/><path d="M153 230 L156 233 L161 226" fill="none" stroke="#fbfaf7" stroke-width="1.8"/><text x="174" y="234" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">Les critères d'acceptation sont couverts par des tests qui passent</text>
<rect x="150" y="247" width="13" height="13" fill="#0b6a63"/><path d="M153 254 L156 257 L161 250" fill="none" stroke="#fbfaf7" stroke-width="1.8"/><text x="174" y="258" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">Les contrôles bloquants sont au vert</text>
<rect x="150" y="271" width="13" height="13" fill="#0b6a63"/><path d="M153 278 L156 281 L161 274" fill="none" stroke="#fbfaf7" stroke-width="1.8"/><text x="174" y="282" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">Les remarques des relecteurs sont résolues, ou refusées avec une raison</text>
<rect x="150" y="295" width="13" height="13" fill="#0b6a63"/><path d="M153 302 L156 305 L161 298" fill="none" stroke="#fbfaf7" stroke-width="1.8"/><text x="174" y="306" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">La documentation touchée est à jour</text>
<line x1="30" y1="330" x2="670" y2="330" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="364" font-family="ui-monospace,monospace" font-size="12.5" fill="#0b6a63">Derrière chaque demande : toute la chaîne de vérification automatique</text>
<text x="670" y="366" text-anchor="end" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="700" font-size="24" fill="#0b6a63" >au vert</text>
</svg>
</div>
<figcaption style="font-family:ui-monospace,monospace;font-size:12.5px;color:#6e6e6e;line-height:1.6;margin-top:10px">Sans ses quatre cases cochées, une demande reste en brouillon : elle ne m'est même pas présentée.</figcaption>
</figure>

Derrière, la qualité ne dépend pas de mon attention. Une chaîne complète de
vérifications automatiques tourne sur chaque demande : compilation, tests, sécurité,
contrats entre les composants, règles d'architecture, infrastructure. Un seul en échec, et
la demande ne peut pas m'être présentée. Le code, ce sont les machines qui le vérifient. Moi,
je juge si ce qu'il fait valait la peine d'être fait.

Reste un problème : un vrai chantier est gros. Le présenter d'un seul bloc, c'est
revenir au tampon. Alors chaque chantier arrive **en étages**, empilés les uns sur les
autres, comme on monte un bâtiment : les fondations d'abord, puis ce qui repose dessus.

Chaque étage est une demande à part entière, avec ses preuves et ses vérifications. Je
peux donc le valider seul, couche par couche, plutôt que d'avaler la livraison entière
d'un coup. Et sa description ne dit pas seulement ce qu'il fait : elle dit ce qu'il
apporte **à l'ensemble**. Pourquoi cet étage existe, ce qu'il rend possible pour le
suivant, et où on en est dans la livraison. Je ne juge jamais une pièce sans savoir
quelle machine elle sert.

<figure>
<div style="overflow-x:auto;-webkit-overflow-scrolling:touch">
<svg viewBox="0 0 700 302" role="img" aria-labelledby="t-etages d-etages" style="width:100%;min-width:660px;height:auto;background:#fbfaf7;border:1px solid #e6e6e6">
<title id="t-etages">Une livraison en étages</title>
<desc id="d-etages">Une livraison découpée en quatre étages empilés : les fondations, les règles, le service, l'écran. Chaque étage est une demande de changement qui se valide seule et qui explique ce qu'elle apporte à l'ensemble. La livraison entière n'entre qu'une fois tous les étages acceptés.</desc>
<text x="30" y="28" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">UNE LIVRAISON EN ÉTAGES</text><text x="670" y="28" text-anchor="end" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6e6e6e">CE QUE CHAQUE ÉTAGE APPORTE</text>
<line x1="30" y1="40" x2="670" y2="40" stroke="#101010" stroke-width="1.5"/>
<rect x="30" y="56" width="200" height="40" fill="#f4f2ed" stroke="#e6e6e6"/><text x="46" y="81" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">ÉTAGE 4</text><text x="108" y="81" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="14.5" fill="#101010">L'écran</text>
<text x="250" y="81" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">ce que l'utilisateur voit enfin, et ce qu'il peut faire de plus</text>
<rect x="656" y="69" width="14" height="14" fill="#0b6a63"/><path d="M659 76 L662 80 L667 72" fill="none" stroke="#fbfaf7" stroke-width="1.8"/>
<rect x="30" y="104" width="200" height="40" fill="#f4f2ed" stroke="#e6e6e6"/><text x="46" y="129" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">ÉTAGE 3</text><text x="108" y="129" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="14.5" fill="#101010">Le service</text>
<text x="250" y="129" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">la fonction devient utilisable par le reste de la plateforme</text>
<rect x="656" y="117" width="14" height="14" fill="#0b6a63"/><path d="M659 124 L662 128 L667 120" fill="none" stroke="#fbfaf7" stroke-width="1.8"/>
<rect x="30" y="152" width="200" height="40" fill="#f4f2ed" stroke="#e6e6e6"/><text x="46" y="177" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">ÉTAGE 2</text><text x="108" y="177" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="14.5" fill="#101010">Les règles</text>
<text x="250" y="177" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">ce qui est permis, refusé, calculé, avant toute interface</text>
<rect x="656" y="165" width="14" height="14" fill="#0b6a63"/><path d="M659 172 L662 176 L667 168" fill="none" stroke="#fbfaf7" stroke-width="1.8"/>
<rect x="30" y="200" width="200" height="40" fill="#f4f2ed" stroke="#e6e6e6"/><text x="46" y="225" font-family="ui-monospace,monospace" font-size="11" fill="#6e6e6e">ÉTAGE 1</text><text x="108" y="225" font-family="Archivo,Helvetica,Arial,sans-serif" font-weight="600" font-size="14.5" fill="#101010">Les fondations</text>
<text x="250" y="225" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="14" fill="#101010">les données et ce qu'elles doivent garantir, dès le départ</text>
<rect x="656" y="213" width="14" height="14" fill="#0b6a63"/><path d="M659 220 L662 224 L667 216" fill="none" stroke="#fbfaf7" stroke-width="1.8"/>
<line x1="30" y1="252" x2="670" y2="252" stroke="#101010" stroke-width="1.5"/>
<text x="30" y="282" font-family="ui-monospace,monospace" font-size="12.5" fill="#0b6a63">La livraison entre d'un bloc, quand chaque étage a été accepté.</text>
</svg>
</div>
<figcaption style="font-family:ui-monospace,monospace;font-size:12.5px;color:#6e6e6e;line-height:1.6;margin-top:10px">Un exemple de découpage. Je juge chaque étage seul, en sachant toujours où il s'inscrit dans le tout.</figcaption>
</figure>

La livraison n'entre que lorsque tous ses étages ont été acceptés. Si l'un d'eux ne
passe pas, on le reprend, sans démolir ceux du dessous.

Et c'est là que construire à reculons prend tout son sens. Les étages se **conçoivent**
du haut vers le bas, à partir de l'écran dessiné. Ils se **construisent** du bas vers le
haut. Chaque fondation existe parce qu'un écran, quelque part au-dessus, en a besoin.

## Un tableau de production

Trente-cinq changements en une journée, c'est trente-cinq décisions. La limite n'était plus
la vitesse des agents : c'était ce qu'une personne peut regarder sérieusement.

Alors j'ai fait ce que fait n'importe quel directeur d'usine : un tableau de production.
Il tourne en permanence, à portée de regard.

<figure>
<img src="/images/blog/tableau-de-production.webp" alt="Le tableau de production : au centre, l'agent qui coordonne ; à droite, les agents au travail sur leurs tâches et les deux machines qui les font tourner ; à gauche, les indicateurs de livraison — 135 changements acceptés par semaine, 29 minutes de délai médian, 1,8 % d'échecs." width="1600" height="900" loading="lazy">
<figcaption style="font-family:ui-monospace,monospace;font-size:12.5px;color:#6e6e6e;line-height:1.6;margin-top:10px">Le tableau tel qu'il tourne. Le détail des tâches est flouté : il appartient au projet.</figcaption>
</figure>

Au centre, l'agent coordonnateur. Autour de lui, chaque agent affiche ce qu'il fait : il
travaille, il attend une réponse, ou il a terminé, avec l'avancement de sa tâche. À droite,
les deux machines qui les font tourner. À gauche, les indicateurs de livraison. D'un coup
d'œil, je sais où je suis attendu.

## Le prix de la qualité

Tout ça a un coût, et il faut le dire. Un agent de codage seul, à qui on demande une
fonction, lit un peu, écrit, et rend la main. Ici, chaque tâche passe par un architecte,
un testeur, un constructeur, deux relecteurs, des corrections, des vérifications, et
chacun commence par lire le dossier, le plan et les recettes qui le concernent. Chaque
lecture, chaque passe, chaque relecture consomme du calcul. Au total, la même tâche coûte
**beaucoup plus** de jetons, la monnaie des modèles d'IA, qu'avec un seul agent pressé.

C'est le prix à payer, et je le paie volontiers. L'agent seul est moins cher par tâche ;
il l'est beaucoup moins par tâche *réussie*. En août, la version bon marché m'a coûté
seize jours de travail jetés. Une relecture de plus coûte toujours moins qu'un mois
passé à construire la mauvaise chose.

Ça ne veut pas dire payer sans compter. La recette elle-même surveille la facture : les
passes purement mécaniques, comme recopier une décision déjà prise, tournent avec un
effort réduit ; un agent qui corrige son propre travail reprend sa session au lieu de
tout relire ; et une vérification déjà réussie sur un code identique n'est pas relancée.
On rogne sur la répétition, jamais sur les portes.

## Ce que je retiens

Les agents ne sont pas la partie difficile. Ils écrivent du bon code, vite, et ils
suivent les règles qu'on leur donne. Ce qui a fait la différence entre août et
aujourd'hui, ce n'est pas la machine. C'est tout ce qu'on écrit et dessine avant de la
démarrer, et la façon dont on la tient ensuite.

Si je recommençais demain, je garderais cinq choses :

1. **Écrire le pourquoi avant le code**, à la main, avec une architecture détaillée et
   des recettes réutilisables, le mettre là où chaque agent le lit avant chaque tâche, et
   le faire évoluer au même rythme que le code.
2. **Partir de l'écran**, et ne rien construire en dessous qui ne serve un cas précis
   au-dessus.
3. **Tenir le plan et le backlog d'accord**, avec quelqu'un, humain ou agent, dont c'est
   le seul travail.
4. **Mettre les règles dans l'outil**, pas dans une consigne.
5. **Garder les portes soi-même**, sur des preuves plutôt qu'en lisant chaque ligne : ce
   qui mérite d'exister, le plan de chaque chantier, et chaque changement accepté.

Le reste, les agents le font très bien. Et quand quelqu'un vous parle d'un logiciel
« construit par l'intelligence artificielle », les deux bonnes questions sont toujours les
mêmes : **qu'est-ce qui a été écrit avant le code ?** Et **qui tient les portes ?**
