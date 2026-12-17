---
title: "J'ai passé deux ans à régler un problème que personne n'avait encore"
description: "Un vendredi soir d'août 2024, je tournais un bouton dans mon sous-sol sans savoir pourquoi. Deux ans plus tard, les agents écrivent une application en une nuit — et c'est exactement là que le vrai problème commence."
cover: /images/blog/cadran.webp
related: deux-fois-le-mauvais-etage
pubDate: 2026-08-24
lang: fr
draft: false
tags:
  - Plateforme
  - Agents
  - Livraison logicielle
---

Le vendredi 2 août 2024, entre 20 h et 21 h, j’ai poussé vingt-huit fois le même projet.

<figure>
  <div class="diagram logbook">
    <p class="diagram-title">Une heure dans mon sous-sol</p>
    <p>Vendredi 2 août 2024</p>
    <div class="trials">
      <div>
        <p>Construire le gabarit</p>
        <dl>
          <div><dt><time>20:02</time></dt><dd>Un disque écrit à la main dans le fichier</dd></div>
          <div><dt><time>20:03</time></dt><dd>En fait, c’était un lecteur d’amorçage.</dd></div>
          <div><dt><time>20:06</time></dt><dd>La machine sort du fichier et devient un gabarit</dd></div>
          <div><dt><time>20:14</time></dt><dd>Chaque valeur figée devient un paramètre</dd></div>
          <div><dt><time>20:17</time></dt><dd>Une faute de frappe dans un nom de paramètre</dd></div>
          <div><dt><time>20:22</time></dt><dd>Le gabarit apprend à se répéter</dd></div>
          <div><dt><time>20:27</time></dt><dd>Chaque copie reçoit un identifiant unique</dd></div>
          <div><dt><time>20:29</time></dt><dd>Tout est détruit</dd></div>
        </dl>
      </div>
      <div>
        <p>Combien de machines d’un coup ?</p>
        <dl>
          <div><dt><time>20:35</time></dt><dd><span aria-hidden="true" style="width:30%"></span>6</dd></div>
          <div><dt><time>20:38</time></dt><dd><span aria-hidden="true" style="width:0%"></span>0</dd></div>
          <div><dt><time>20:39</time></dt><dd><span aria-hidden="true" style="width:15%"></span>3</dd></div>
          <div><dt><time>20:46</time></dt><dd><span aria-hidden="true" style="width:5%"></span>1</dd></div>
          <div><dt><time>20:47</time></dt><dd><span aria-hidden="true" style="width:20%"></span>4</dd></div>
          <div><dt><time>20:49</time></dt><dd>Mémoire par machine de 4 Go à 1 Go</dd></div>
          <div><dt><time>20:51</time></dt><dd><span aria-hidden="true" style="width:50%"></span>10</dd></div>
          <div class="personal"><dt><time>20:54</time></dt><dd><span aria-hidden="true" style="width:100%"></span>20</dd></div>
          <div><dt><time>20:59</time></dt><dd><span aria-hidden="true" style="width:20%"></span>4</dd></div>
          <div><dt><time>21:02</time></dt><dd><span aria-hidden="true" style="width:50%"></span>10</dd></div>
        </dl>
      </div>
    </div>
  </div>
  <figcaption>Une demi-heure à bâtir le gabarit. Une demi-heure à chercher jusqu’où il tient.</figcaption>
</figure>

Cette heure-là contient deux histoires.

Dans la première demi-heure, j’apprends à un serveur à se recopier lui-même. Dans la
seconde, je cherche combien de copies mes trois boîtiers peuvent porter avant de plier.

> Six. Puis dix. Puis vingt.

Vingt serveurs sur trois ordinateurs de la taille d’un livre. Je ne cherchais pas à en
faire vingt — je cherchais à savoir où ça cassait.

Personne ne m’avait demandé ça. Je n’avais pas de client. J’avais trois petits ordinateurs
dans mon sous-sol et une idée fixe : je voulais que des serveurs se construisent tout
seuls, sans moi.

À minuit j’y étais encore. Je me suis relevé à quatre heures.

## Les deux factures

Quand une entreprise fait développer un logiciel, il y a deux factures. Il y a le
logiciel — et il y a l’endroit où il vit.

La deuxième, personne n’en parle avant de la recevoir. Il faut des serveurs. Il faut une
adresse, des certificats, une base de données, des copies de sauvegarde. Il faut une façon
de mettre à jour sans tout casser, et une façon de revenir en arrière quand on a tout
cassé quand même. Il faut que quelqu’un s’en occupe encore dans trois ans.

C’est cette deuxième facture qui tue les projets des petites entreprises. Le développement,
on peut le budgéter : il commence et il finit. L’hébergement, lui, saigne tous les mois, et
il exige quelqu’un.

Ce vendredi soir de 2024, sans savoir que c’était ça que je faisais, je m’attaquais à la
deuxième facture.

## Cinq jours

Le mardi 6 août à 14 h 58, ça a marché pour la première fois. Trois ensembles de serveurs
se sont construits d’affilée, sans que je touche à rien.

Le mercredi matin, j’étais debout à cinq heures. Entre 5 h 09 et 7 h 44, tout s’est
reconstruit une trentaine de fois pendant que je déjeunais.

À midi, j’ai ajouté la pièce qui manquait : un surveillant qui compare en permanence ce qui
tourne à ce qui devrait tourner, et qui corrige l’écart sans me demander la permission.

À 13 h 42, j’ai écrit noir sur blanc ce que « devrait tourner » voulait dire.

Cinq jours et dix-sept heures après ce vendredi soir.

C’est la seule partie de cette histoire qui est allée vite. Le reste a pris deux ans.

## Puis il ne s’est rien passé pendant dix-sept mois

<figure>
  <div class="diagram night activity">
    <p class="diagram-title">Changements par mois</p>
    <p>D’août 2024 à août 2026</p>
    <svg viewBox="0 0 624 190" role="img" aria-labelledby="activity-title activity-desc">
      <title id="activity-title">Deux ans d’activité sur l’infrastructure</title>
      <desc id="activity-desc">Un premier sommet de 1 397 changements en août 2024, puis dix-sept mois de faible activité, dont octobre 2025 à zéro. Un deuxième sommet en février et mars 2026, puis le calme.</desc>
      <rect x="3" y="10" width="18" height="180" rx="3" fill="var(--mint)" />
      <rect x="28" y="68" width="18" height="122" rx="3" />
      <rect x="53" y="181" width="18" height="9" rx="3" />
      <rect x="78" y="180" width="18" height="10" rx="3" />
      <rect x="103" y="166" width="18" height="24" rx="3" />
      <rect x="128" y="166" width="18" height="24" rx="3" />
      <rect x="153" y="185" width="18" height="5" rx="2.5" />
      <rect x="178" y="154" width="18" height="36" rx="3" />
      <rect x="203" y="139" width="18" height="51" rx="3" />
      <rect x="228" y="184" width="18" height="6" rx="3" />
      <rect x="253" y="131" width="18" height="59" rx="3" />
      <rect x="278" y="100" width="18" height="90" rx="3" />
      <rect x="303" y="181" width="18" height="9" rx="3" />
      <rect x="328" y="174" width="18" height="16" rx="3" />
      <circle cx="362" cy="184" r="5" fill="var(--mint)" />
      <rect x="378" y="183" width="18" height="7" rx="3" />
      <rect x="403" y="175" width="18" height="15" rx="3" />
      <rect x="428" y="154" width="18" height="36" rx="3" />
      <rect x="453" y="19" width="18" height="171" rx="3" fill="var(--mint)" />
      <rect x="478" y="52" width="18" height="138" rx="3" fill="var(--mint)" />
      <rect x="503" y="184" width="18" height="6" rx="3" />
      <rect x="528" y="188" width="18" height="2" rx="1" />
      <rect x="553" y="186" width="18" height="4" rx="2" />
      <rect x="578" y="187" width="18" height="3" rx="1.5" />
      <rect x="603" y="177" width="18" height="13" rx="3" />
      <path d="M1 24l22 -6M1 32l22 -6" stroke="var(--night)" stroke-width="4" />
    </svg>
    <div class="years" aria-hidden="true"><span>2024</span><span>2025</span><span>2026</span></div>
    <dl>
      <div><dt>Août 2024</dt><dd>1 397 changements</dd></div>
      <div><dt>Octobre 2025</dt><dd>Aucun changement</dd></div>
      <div><dt>Février et mars 2026</dt><dd>Deuxième pic d’activité</dd></div>
    </dl>
  </div>
  <figcaption>115 jours actifs sur 730. Le reste du temps, la machine a tourné seule.</figcaption>
</figure>

Voilà la partie que je ne raconterais pas si je cherchais à impressionner quelqu’un.

Sur les sept cent trente jours qu’a duré cette histoire, j’ai touché à ce projet **cent
quinze fois**. Un jour sur six. Huit changements dans tout le mois de février 2025. Un mois
complet à zéro en octobre suivant. Cinq pauses de plus de trente-cinq jours, dont une de
cinquante-quatre.

Il y a une job à temps plein derrière ces creux, et cinq enfants.

Et pendant ces cinquante-quatre jours où je n’ai pas ouvert le projet une seule fois, le
système a continué de tourner. C’est le seul test de fiabilité qui compte vraiment, et je
ne l’ai pas conçu : il m’est arrivé.

## Août 2026 : le code devient gratuit

Deux ans plus tard, presque jour pour jour, j’ai fait construire une plateforme complète
par des agents. Seize jours, vingt-huit mille lignes, aucune écrite par moi.

Je l’ai arrêtée avant la mise en production, et j’ai déjà raconté pourquoi
[dans un autre texte](/blogue/tout-etait-vert/) : elle réglait des problèmes que je n’avais
pas encore. Ce n’est pas l’objet ici. Ce qui compte, c’est ce que ces seize jours m’ont
montré sans que je le cherche.

> Écrire le logiciel n’était plus le travail.

## La lenteur faisait trois métiers

On a longtemps cru que le logiciel coûtait cher parce qu’il était difficile à écrire. C’est
vrai. Mais cette lenteur faisait trois choses que personne ne lui a jamais créditées.

**Elle rationnait.** On ne construisait pas une fonctionnalité à moins d’en avoir vraiment
besoin, parce que ça coûtait trois mois. Le prix était le filtre.

**Elle cadençait.** Le logiciel arrivait au rythme où l’entreprise pouvait l’absorber :
former le monde, ajuster les façons de faire, corriger le tir.

**Elle forçait à réfléchir.** Il fallait savoir ce qu’on voulait avant de payer pour
l’obtenir.

Les agents ont supprimé le prix. Les trois métiers sont restés vacants.

Ce n’est donc pas que la difficulté a changé de place. Elle a **disparu à un endroit
précis**, et son absence se paie ailleurs. On peut maintenant produire en une fin de
semaine plus de logiciel qu’on ne peut en héberger, en sécuriser et en entretenir dans une
année.

J’ai déjà écrit que le goulot d’étranglement avait changé de place. C’était vrai à moitié.
Il ne s’est pas déplacé — il s’est dédoublé. En amont : savoir ce qui mérite d’exister. En
aval : être capable de le faire vivre.

Le laboratoire règle l’aval. Les seize jours d’août m’ont enseigné l’amont, à mes dépens.

## Les trois choses qui séparent une idée d’un écran

<figure>
  <div class="diagram layers">
    <p class="diagram-title">Trois couches, trois questions</p>
    <ol reversed>
      <li><span class="number" aria-hidden="true">3</span><strong>De l’idée à l’environnement</strong><span>Combien de temps avant le premier écran ?<b>Dix lignes de configuration</b></span></li>
      <li><span class="number" aria-hidden="true">2</span><strong>Ce qui tourne dessus</strong><span>Qu’arrive-t-il quand une composante vieillit ?<b>Vérification le vendredi à 17 h</b></span></li>
      <li><span class="number" aria-hidden="true">1</span><strong>La machine elle-même</strong><span>Combien de fois ai-je le droit de me tromper ?<b>Plus de 150 reconstructions</b></span></li>
    </ol>
  </div>
  <figcaption>Aucune des trois questions ne porte sur le code.</figcaption>
</figure>

**La machine elle-même.** Elle se reconstruit d’une commande. Je l’ai détruite et rebâtie
plus de cent cinquante fois en deux ans — une fois tous les cinq jours — et c’est
précisément ce qui me donne le droit de me tromper. Une équipe qui ne peut pas tout
recommencer n’essaie rien.

**Ce qui tourne dessus.** Une vingtaine de composantes communes que toute application finit
par exiger : base de données, certificats, surveillance, gestion des mots de passe,
contrôle des accès. Elles sont montées une fois, pas à chaque projet. Et tous les vendredis
à 17 h, un agent vérifie si l’une d’elles a vieilli, lit ce que ses auteurs ont publié
depuis, et me propose la mise à jour avec un résumé de ce qui risque de casser. Le 21 mars,
il en a monté dix-neuf d’un coup.

**De l’idée à l’environnement.** Un fichier de dix lignes : le nom du produit, le
responsable, le code de facturation. Le reste apparaît tout seul — l’environnement,
l’adresse, les certificats, la chaîne de déploiement.

Ces mêmes dix lignes ont servi à monter l’environnement d’une plateforme d’orchestration
d’agents. Et celui d’une petite application pour suivre l’apprentissage de la propreté de
mon garçon.

C’est le meilleur argument que j’aie. Le coût d’accueillir une nouvelle idée est devenu
indépendant de la taille de l’idée.

## « Ça existe déjà, ça s’appelle Vercel »

C’est l’objection juste, et il faut y répondre.

Oui. Pour une application web neuve, sans passé, qui ne parle à rien d’autre qu’à
elle-même, ces services sont excellents et ma pile est démesurée. Je le dirai moi-même à
quiconque se trouve dans cette situation.

Ils cessent de répondre le jour où le logiciel doit toucher à quelque chose. Lire le
système comptable installé au sous-sol. Parler à une machine sur le plancher de production.
Interroger une base de données que plus personne n’ose migrer. Garder les données au
Québec. Survivre à un audit.

C’est-à-dire : le jour où on parle d’une vraie PME, avec vingt ans d’histoire derrière
elle.

Je ne compétitionne pas avec ces services. Je sers les entreprises qu’ils ne peuvent pas
servir.

## Ce que ça change pour vous

Si vous dirigez une entreprise de trente ou de cent personnes, on vous a probablement déjà
dit qu’un logiciel sur mesure était hors de prix. C’était vrai. Ça ne l’est plus tout à
fait — mais pas pour la raison qu’on vous donne.

Ce n’est pas parce que l’intelligence artificielle écrit du code. C’est parce que tout ce
qu’il y a autour du code peut maintenant être monté une seule fois et servir indéfiniment.

> Ce qui coûte cher, aujourd’hui, ce n’est plus de construire. C’est de savoir quoi
construire, et d’être encore là dans trois ans pour l’entretenir.

Je n’ai pas de leçon à donner sur le premier point : j’ai perdu seize jours cet été à
construire quelque chose dont je n’avais pas besoin.

<p class="closing">Sur le deuxième, j’ai deux ans de preuves et cinquante-quatre jours de silence.</p>
