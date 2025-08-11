# 📝 Application ToDo avec Redux

Une application de gestion de tâches moderne construite avec React et Redux Toolkit.

## 🚀 Fonctionnalités

- **Ajouter des tâches** : Créez facilement de nouvelles tâches
- **Marquer comme terminé** : Cochez les tâches pour les marquer comme terminées
- **Modifier les tâches** : Éditez la description de vos tâches
- **Supprimer les tâches** : Supprimez les tâches dont vous n'avez plus besoin
- **Filtrer les tâches** : Visualisez toutes les tâches, seulement celles à faire, ou seulement celles terminées
- **Interface moderne** : Design responsive et intuitif

## 🛠️ Technologies utilisées

- **React** : Framework JavaScript pour l'interface utilisateur
- **Redux Toolkit** : Gestion d'état global simplifiée
- **React Redux** : Intégration React-Redux
- **CSS3** : Styles modernes avec animations et design responsive

## 📁 Structure du projet

```
src/
├── components/
│   ├── AddTask.js          # Composant pour ajouter des tâches
│   ├── AddTask.css         # Styles pour AddTask
│   ├── Task.js             # Composant pour afficher une tâche
│   ├── Task.css            # Styles pour Task
│   ├── ListTask.js         # Composant pour lister les tâches
│   └── ListTask.css        # Styles pour ListTask
├── store/
│   ├── store.js            # Configuration du store Redux
│   └── todoSlice.js        # Slice Redux pour la gestion des tâches
├── App.js                  # Composant principal
├── App.css                 # Styles principaux
└── index.js                # Point d'entrée de l'application
```

## 🎯 Composants principaux

### AddTask
- Formulaire pour ajouter de nouvelles tâches
- Validation pour éviter les tâches vides
- Interface utilisateur intuitive

### Task
- Affichage d'une tâche individuelle
- Checkbox pour marquer comme terminé
- Boutons pour modifier et supprimer
- Mode édition inline

### ListTask
- Liste de toutes les tâches
- Filtres pour afficher les tâches selon leur statut
- Messages informatifs quand aucune tâche n'est présente

## 🔧 Installation et démarrage

1. **Cloner le projet** :
   ```bash
   git clone <url-du-repo>
   cd todo-app
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Démarrer l'application** :
   ```bash
   npm start
   ```

4. **Ouvrir dans le navigateur** :
   L'application sera disponible à l'adresse `http://localhost:3000`

## 📊 État Redux

L'application utilise Redux Toolkit pour gérer l'état global :

```javascript
{
  todos: {
    tasks: [
      {
        id: 1234567890,
        description: "Exemple de tâche",
        isDone: false
      }
    ],
    filter: "all" // "all", "done", "notDone"
  }
}
```

### Actions disponibles :
- `addTask(description)` : Ajouter une nouvelle tâche
- `toggleTask(id)` : Basculer le statut d'une tâche
- `editTask({id, description})` : Modifier une tâche
- `deleteTask(id)` : Supprimer une tâche
- `setFilter(filter)` : Changer le filtre d'affichage

## 🎨 Design

- **Interface moderne** : Design épuré avec des ombres et des animations
- **Responsive** : S'adapte à tous les écrans (desktop, tablette, mobile)
- **Accessibilité** : Focus visible et navigation au clavier
- **Animations** : Transitions fluides pour une meilleure expérience utilisateur

## 🔮 Améliorations futures possibles

- Persistance des données (localStorage ou base de données)
- Catégories pour les tâches
- Dates d'échéance
- Priorités
- Recherche de tâches
- Export/import des tâches
- Mode sombre

## 📝 Licence

Ce projet est open source et disponible sous licence MIT.
