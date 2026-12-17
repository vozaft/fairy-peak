# Fairy Peak! — site concept

> **Ceci est un site concept, non officiel.**
> Il s'agit d'une proposition de refonte du site de [Fairy Peak!](https://fairypeak.fr), réalisée de ma propre initiative. Elle n'est ni commandée, ni validée, ni affiliée à Fairy Peak!.

## Le projet

Fairy Peak! est un ancien joueur professionnel et coach de Rocket League, aujourd'hui tourné vers le streaming et le coaching personnalisé. Ce concept imagine un site centré sur son offre de coaching, ouverte à tous les joueurs qui veulent progresser sur Rocket League.

La page d'accueil comprend :
- la présentation du joueur
- la méthode
- les formules (Live, Privé et Équipe)
- le formulaire de réservation
- la F.A.Q.

Le statut Twitch de la barre du haut est récupéré via [decapi.me](https://decapi.me), un service public sans clé API, et actualisé toutes les 2 minutes.

Seule la page d'accueil est réalisée pour l'instant, les pages légales restent à concevoir.

## Crédits

- Design et développement : vozaft
- Le nom, l'avatar, la photo et les liens vers les réseaux appartiennent à Fairy Peak! et ne sont utilisés ici qu'à titre de démonstration.

## Structure

```
index.html      Page d'accueil
404.html        Page d'erreur
css/style.css   Styles compilés (ne pas modifier à la main)
scss/           Sources SCSS
js/             Scripts (statut Twitch en direct et année du copyright)
img/            Images
```

Compilation des styles :

```
sass scss/style.scss css/style.css
```
