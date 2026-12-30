#  TaskFlow — Application de Gestion de Tâches



## 🔗 Liens du projet
- ** Site déployé (Vercel) :** [https://task-flow-nine-umber.vercel.app]
- ** Dépôt GitHub :** [https://github.com/anassmoutaki66-debug/Task_Flow.git]



##  Description
**TaskFlow** est une application web moderne de gestion de tâches (To-Do List) développée avec **React.js** et **Redux Toolkit**.  
Elle permet aux utilisateurs de créer, organiser, filtrer et suivre l'avancement de leurs tâches quotidiennes.  
L'application est **responsive** (adaptée mobile/tablette/desktop).



##  Fonctionnalités principales

-  **Ajouter une tâche** avec titre et priorité (basse, moyenne, haute)
-  **Modifier une tâche** via une page dédiée (`/task/:id`)
-  **Supprimer une tâche**
-  **Marquer une tâche comme terminée** (checkbox)
-  **Rechercher** une tâche par titre
-  **Filtrer** les tâches : Toutes / En cours / Terminées
-  **Tableau de bord** avec statistiques (Total, Terminées, En cours)
-  **Mode sombre / clair**
-  **Interface responsive** avec menu burger sur mobile
-  **Navigation** fluide avec React Router (sans rechargement)



##  Technologies utilisées
| Technologie | Rôle |
|---|---|
| **React.js (Vite)** | Bibliothèque front-end |
| **Redux Toolkit** | Gestion de l'état global |
| **React Router DOM** | Navigation entre les pages |
| **CSS pur** | Design et responsive |
| **Vercel** | Hébergement et déploiement |



## 📁 Structure du projet
```text
src/
├── components/
│   ├── Navbar.jsx        # Barre de navigation, menu burger, mode sombre
│   └── TaskCard.jsx      # Carte réutilisable pour afficher une tâche
├── pages/
│   ├── Dashboard.jsx     # Statistiques, filtres, recherche, liste
│   ├── AddTask.jsx       # Formulaire d'ajout de tâche
│   └── TaskDetail.jsx    # Page dynamique de modification (/task/:id)
├── store.js              # Configuration Redux + persistance localStorage
├── tasksSlice.js         # État et actions Redux des tâches
├── App.jsx               # Définition des routes
├── main.jsx              # Point d'entrée (Provider Redux + Router)
└── index.css             # Styles globaux et responsive


## Captures d'écran

### Tableau de bord
![Dashboard](./src/assets/dashboard.png)

### Ajouter une tâche
![Ajouter](./src/assets/ajouter.png)

### Modifier une tâche
![Modifier](./src/assets/modifier.png)

### Mode sombre
![Mode sombre](./src/assets/modesombre.png)