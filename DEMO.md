# 🎓 Guide de Démonstration

Pour montrer que le projet marche, suis ces étapes simples :

## 1️⃣ Démarrage
Ouvre un terminal dans le dossier du projet et lance :

```bash
docker-compose up
```

Attends que les logs s'affichent et que tout soit vert dans Docker Desktop.

## 2️⃣ Démonstration
Ouvre ton navigateur :

- **👉 Site Web (Frontend)** : http://localhost
- **👉 API (Backend)** : http://localhost:5000

## 3️⃣ Fin de la démo
Pour tout arrêter :

```bash
docker-compose down
```

---

### 💡 En cas de problème
Si quelque chose ne marche pas ou si tu as modifié le code récemment, force la reconstruction :

```bash
docker-compose up --build
```
