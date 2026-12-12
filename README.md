# Tapis-RUN-500
Création de fractionné sur tapis de course

## Installation sur Android

Le dépôt contient une PWA installable déployée sur GitHub Pages : `https://mikyfaz59.github.io/Tapis-RUN-500/`.

Sur la tablette Honor Pad 10, ouvrez cette adresse dans Chrome, puis choisissez **Installer l’application** sur la page ou **⋮ > Installer l’application** dans le menu du navigateur. L’installation nécessite la connexion HTTPS et le navigateur Chrome; l’application pourra ensuite être lancée depuis l’écran d’accueil en plein écran.

Le shell de l’application est mis en cache pour permettre son ouverture hors ligne. Les fonctions Bluetooth nécessitent toutefois une connexion avec les appareils et un navigateur qui les prend en charge.

## Connexion au tapis

Sélectionnez le tapis une première fois avec **Connecter le tapis** et autorisez son accès Bluetooth. Aux démarrages suivants, l'application tente de retrouver ce tapis autorisé et réessaie toutes les 10 secondes jusqu'à la connexion. La sélection manuelle reste disponible. Si l'autorisation a été supprimée, sélectionnez à nouveau le tapis.

La reconnexion automatique nécessite un navigateur compatible avec `Bluetooth.getDevices()` et le stockage local ; sinon, utilisez le bouton de connexion. Les navigateurs peuvent suspendre ou ralentir les tentatives lorsque l'application est en arrière-plan.

## Export et import des séances

Dans **Choisir une séance**, **Exporter XML** télécharge le programme affiché, y compris les modifications non enregistrées. Le fichier peut être réimporté avec **Importer XML** ; il conserve le nom de la séance et les noms, durées, vitesses et pentes de ses étapes. Chaque étape doit avoir une durée supérieure à zéro.

## Gérer les séances

Choisissez une séance enregistrée ou utilisez **Nouvelle séance** : un échauffement de 5 minutes à 10 km/h, sans pente, est ajouté automatiquement. Nommez la séance dans **Séance en cours**, modifiez les étapes si besoin et enregistrez. Pour renommer une séance sélectionnée, choisissez **Renommer**, modifiez son nom et enregistrez. Deux séances ne peuvent pas porter le même nom. **Supprimer la séance** supprime la séance sélectionnée après confirmation.

Pendant la course, la fréquence cardiaque se trace en rouge en temps réel sur le profil de la séance. Son échelle s'adapte aux valeurs enregistrées ; la barre blanche indique la position dans la séance.

Le panneau **Programme** est replié par défaut et s'ouvre lors de la création d'une séance ; dépliez-le pour modifier les étapes ou ajouter des intervalles. Le bouton de démarrage se trouve sous la visualisation de la séance. Les annonces vocales sont programmées 10 secondes avant le prochain segment par défaut.

Un brouillon non enregistré est restauré automatiquement au démarrage. Les modifications du programme doivent être enregistrées pour mettre à jour la séance dans la bibliothèque.

## Versions

La version actuelle est la 1.16. La [version 1.15](./index.v1.15.html) reste accessible dans le navigateur ; l’application installée ouvre la version actuelle.
