# Mon budget

Appli de suivi de budget personnel en francs CFA, en français, pensée pour le téléphone.

- Toutes les données restent sur l'appareil (stockage local du navigateur). Rien n'est envoyé sur un serveur.
- Marche hors ligne et s'installe sur l'écran d'accueil (PWA).
- Sauvegarde : export et import d'un fichier JSON, export CSV pour Excel ou Sheets.

Un seul fichier `index.html`, sans dépendance ni étape de build. Pour la tester en local :

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.

Après une modification des fichiers, change `VERSION` dans `sw.js` pour que les téléphones récupèrent la nouvelle version.

Polices : Big Shoulders Display et Manrope, sous licence SIL Open Font License 1.1 (voir `fonts/OFL.txt`).
