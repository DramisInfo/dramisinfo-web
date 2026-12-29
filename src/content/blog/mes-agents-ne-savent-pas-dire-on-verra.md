---
title: "Mes agents ne savent pas dire « on verra »"
description: "Un lundi de décembre, mes agents m’ont posé quinze questions. Une dizaine portaient sur des cas rares. Toutes étaient bonnes, et c’était ça, le problème."
summary: "Mes agents m’ont posé quinze bonnes questions en une journée. Une dizaine portaient sur des cas rares. J’ai dû leur écrire ce qu’on a le droit de laisser faire."
cover: /images/blog/on-verra.webp
related: tout-deleguer-sauf-les-portes
pubDate: 2026-12-29
lang: fr
draft: false
tags:
  - Agents
  - Jugement
  - Livraison logicielle
---

Le lundi 28 décembre, mes agents m’ont posé quinze questions.

Que fait-on si l’adresse courriel de quelqu’un contient un accent ? Si une personne perd son accès au beau milieu d’une saisie, est-ce qu’on lui remontre la date qu’elle venait d’entrer ?

Prenez-les une par une, ce sont de bonnes questions. Un développeur qui me les poserait en réunion passerait pour quelqu’un de rigoureux.

Une dizaine des quinze portaient sur des cas rares. La plateforme, elle, n’a pas encore un seul client.

## Le prix d’une bonne question

Une question d’agent a l’air gratuite. Elle arrive bien rédigée, avec deux ou trois options et une recommandation. Je réponds en une minute.

Puis ma réponse se met en marche. Un agent reprend son travail. Un autre écrit les tests. Deux autres relisent. Les vérifications repartent au complet. Et moi, je reçois un changement de plus à accepter.

Tout ça pour un accent dans une adresse.

Dans [un texte précédent](/blogue/tout-deleguer-sauf-les-portes/), j’écrivais que la vitesse des agents se règle sur la mienne. C’est vrai, mais j’avais oublié quelque chose. Si je passe ma journée à trancher des cas rares, c’est à cette vitesse-là que la plateforme avance.

## Le compteur

Ce même lundi, j’en ai eu un exemple dont je suis l’auteur.

Un de nos écrans devait afficher un petit chiffre : combien de clients ont accepté la dernière version d’un document. Le chiffre était utile. Avant de retirer une version, on aurait su combien de monde ça touchait.

Sauf que chez nous, les données d’un client sont isolées de celles des autres. Personne ne peut les parcourir tous pour faire le total, et c’est voulu. Il fallait donc compter autrement.

<figure>
  <div class="diagram steps">
    <p class="diagram-title">Ce qu’il faut pour afficher un chiffre</p>
    <p>Chaque réponse amène la question suivante.</p>
    <ol>
      <li><span class="number" aria-hidden="true">01</span><strong>Un compteur à part</strong><span>Comment sait-il qu’un client vient d’accepter ?</span></li>
      <li><span class="number" aria-hidden="true">02</span><strong>Un message à chaque acceptation</strong><span>Et si le même message arrive deux fois ?</span></li>
      <li><span class="number" aria-hidden="true">03</span><strong>Une ligne par changement</strong><span>Et si un message se perd ?</span></li>
      <li><span class="number" aria-hidden="true">04</span><strong>Un recalcul au besoin</strong><span>Et quand un client s’en va ?</span></li>
      <li><span class="number" aria-hidden="true">05</span><strong>Un retrait du compte</strong><span>Et ainsi de suite…</span></li>
    </ol>
  </div>
  <figcaption>Aucune de ces questions n’est mauvaise. Il en manque une.</figcaption>
</figure>

C’était bien pensé. J’ai lu la proposition le 26 décembre et j’ai dit oui. Le 28, avant le dîner, j’ai approuvé une version encore plus soignée. À 13 h 20, le premier morceau était en place.

« Ne rien compter » faisait pourtant partie des options. C’était même la plus simple, et c’était écrit. Je l’ai écartée. Je me demandais comment bien compter, pas si on en avait besoin maintenant.

En août, j’avais vu [un backlog se nourrir de lui-même](/blogue/tout-etait-vert/). J’en avais tiré une question, *est-ce que ça doit exister ?*, et je pensais être vacciné. Le compteur l’avait passée sans peine. Oui, il devait exister. Un jour.

## « On verra »

Dans une équipe, il y a toujours quelqu’un pour dire « on verra ».

On verra si quelqu’un le demande. On verra quand on aura dix clients. C’est souvent la personne la plus expérimentée autour de la table. Elle a déjà passé trois semaines à prévoir un cas qui n’est jamais arrivé, et elle s’en souvient.

Un agent n’a pas ce souvenir. Il ne se tanne pas non plus. Aucune échéance ne le stresse, et aucun collègue ne soupire quand il lève la main pour la quinzième fois. On lui a demandé d’être rigoureux, alors il trouve un cas de plus. Il y en a toujours un.

> Je leur avais appris à ne rien oublier. Je ne leur avais jamais dit ce qu’ils avaient le droit de laisser faire.

En novembre, j’avais réglé la moitié du problème. Trois fois dans la même journée, mon coordonnateur m’avait demandé la permission d’organiser le travail. J’avais fini par écrire *qui* décide de quoi.

Il restait à écrire ce qui mérite qu’on s’en occupe tout de suite.

## Six raisons de s’arrêter

La règle tient sur une page. Un point se traite maintenant s’il touche au moins une de ces six choses. Sinon, il attend.

<figure>
  <div class="diagram review">
    <p class="diagram-title">On s’en occupe maintenant si ça touche…</p>
    <dl>
      <div><dt>La sécurité</dt><dd>Un client pourrait voir ce qui appartient à un autre.</dd></div>
      <div><dt>La disponibilité</dt><dd>Un seul client pourrait arrêter le service pour tous.</dd></div>
      <div><dt>Les données</dt><dd>Quelque chose pourrait être effacé ou faussé.</dd></div>
      <div><dt>La loi</dt><dd>Un renseignement personnel se retrouverait au mauvais endroit.</dd></div>
      <div><dt>L’argent</dt><dd>Un coût pourrait s’emballer sans que personne le voie.</dd></div>
      <div><dt>La parole donnée</dt><dd>Le plan approuvé le demande noir sur blanc.</dd></div>
    </dl>
  </div>
  <figcaption>Tout le reste est noté, en priorité basse, sans question et sans tour de correction.</figcaption>
</figure>

L’adresse avec un accent ? Le refus est clair, la personne sait quoi corriger. On verra.

Un fichier piégé, déposé par quelqu’un de l’extérieur, qui ferait tomber le service ? On s’en occupe aujourd’hui.

Chaque plan a maintenant une rubrique obligatoire : **« Plus tard, selon les retours »**. C’est là que vont les bonnes idées qui n’ont pas encore de client. Elles ne sont pas refusées. Elles attendent qu’on en voie le besoin.

Et quand un relecteur veut bloquer un changement, il doit nommer laquelle des six raisons il invoque. S’il n’en trouve pas, sa remarque va dans la pile.

## D’où vient la règle

Le tri, je ne l’ai pas inventé. Des équipes se posent ces questions-là depuis longtemps, et plusieurs ont publié leurs réponses. On a pris un morceau à chacune.

- **Peser un risque.** [L’OWASP](https://owasp.org/www-community/OWASP_Risk_Rating_Methodology), une référence en sécurité, regarde deux choses : la probabilité que ça arrive et les dégâts si ça arrive. Mes relecteurs doivent donner les deux, et dire qui pourrait le faire.
- **Étiqueter une remarque.** Avec [Conventional Comments](https://conventionalcomments.org/), chaque commentaire annonce s’il bloque ou non. Fini de deviner le ton.
- **Accepter sans attendre la perfection.** [Le guide de revue de Google](https://google.github.io/eng-practices/review/reviewer/standard.html) demande d’approuver un changement dès qu’il améliore nettement l’ensemble, même s’il reste imparfait.
- **Dire « pas cette fois ».** [MoSCoW](https://en.wikipedia.org/wiki/MoSCoW_method) classe les besoins en quatre groupes, de l’indispensable à ce qu’on laisse de côté pour cette version.
- **Écrire ce qu’on ne fera pas.** [Shape Up](https://basecamp.com/shapeup/1.5-chapter-06), la méthode de Basecamp, met les exclusions dans le plan, pour que personne ne les ajoute en route.
- **Attendre le besoin.** [YAGNI](https://en.wikipedia.org/wiki/You_aren%27t_gonna_need_it), « tu n’en auras pas besoin », est un vieux principe de programmeurs. Mon compteur en est l’illustration parfaite.

Aucune de ces sources ne donne mes six raisons. Celles-là dépendent de ce qu’on construit et de ce qu’on ne peut pas se permettre de rater. Les vôtres seraient peut-être différentes.

Un développeur d’expérience applique tout ça sans y penser. Une bonne partie de la règle vit dans sa tête. Un agent n’a que ce qui est écrit.

## Simple ne veut pas dire temporaire

Il y a un piège, et je l’ai mis en gras dans la règle.

Dites « fais simple » à un agent, et il risque de vous livrer une maquette : un bouton qui ne fait rien, une donnée inventée, un « à compléter » dans un coin. Ce n’est pas ce que je veux.

Je veux la plus petite version *vraie*. Elle fait moins de choses, et elle les fait pour de bon.

## Trois heures et demie

La règle a été adoptée ce lundi-là, à 17 h 34.

On a repassé la conception avec une seule consigne, le plus simple d’abord. L’acceptation par chaque client est sortie de la première version. Il n’y avait donc plus rien à compter.

À 21 h 01, le compteur était sorti du plan. Il y était resté moins de trois jours.

Avec lui sont parties l’approbation par une deuxième personne et l’intelligence artificielle qui devait préparer les documents. Des règles simples feront l’affaire pour commencer, et elles laisseront plus de corrections à faire à la main. Je le sais, et je l’accepte.

## Ce que ça va me coûter

Cette règle a un jour. Je ne peux pas vous dire qu’elle fonctionne.

Je sais déjà ce qu’elle va coûter. Il y aura dans la plateforme des petits défauts que je connais et que je laisse là. Quelqu’un, un jour, tapera son adresse avec un accent et se la fera refuser. Et un point rangé dans « plus tard » finira peut-être par me mordre. Ce jour-là, il faudra revoir la règle.

Je peux vivre avec ces défauts-là. À une condition : le savoir avant qu’on me le dise.

## Je ne veux pas l’apprendre par un client

« On verra », ça suppose que quelqu’un regarde.

Je ne veux pas que ce soit le client. S’il doit m’écrire pour me dire que quelque chose cloche, il a déjà perdu son temps. Et pour un client qui écrit, combien haussent les épaules et s’en vont ?

La prochaine étape, c’est donc que la plateforme se surveille elle-même, en continu. Une adresse refusée laisse une trace, sans l’adresse. Si ça arrive une fois en six mois, on laisse faire. Si ça arrive douze fois dans la semaine, un item s’ajoute tout seul au backlog, avec ce qui s’est passé, combien de fois et depuis quand. À ce rythme-là, ce n’est plus un cas rare. Un agent prépare le correctif et, comme d’habitude, c’est moi qui l’accepte.

En août, le backlog se nourrissait de lui-même. Celui-là se nourrirait de ce qui arrive pour vrai.

Ce n’est pas encore en place. Mais ça change ce que « plus tard » veut dire. Un cas rare qu’on met de côté, on ne l’oublie pas : on le surveille.

## Le dernier mot

En août, j’ai appris à demander : *est-ce que ça doit exister ?*

<p class="closing">Il manquait un mot.<br>Est-ce que ça doit exister maintenant ?</p>
