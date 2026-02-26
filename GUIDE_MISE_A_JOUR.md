# 📝 Comment Mettre à Jour Vos Données TryHackMe

## 🎯 Données Automatiques (API)
Ces données sont récupérées automatiquement de l'API TryHackMe :
- ✅ **Username** : Lucha
- ✅ **Rank** : [0x5] 
- ✅ **Points Total** : Mis à jour en temps réel
- ✅ **Streak** : Nombre de jours consécutifs
- ✅ **Badges** : Nombre total de badges
- ✅ **Rooms Complétées** : Nombre total

## 📂 Données Manuelles (JSON)
Fichier : `src/data/thmData.json`

### 1️⃣ Rooms Récentes
Après chaque room complétée, ajoutez-la en haut de la liste `recentRooms` :

```json
{
  "name": "Nom de la Room",
  "difficulty": "Easy",  // Easy, Medium, Hard, Insane
  "date": "2024-02-24",
  "points": 150,
  "category": "Web"  // Web, Linux, Windows, Network, OSINT, Crypto
}
```

**💡 Tip :** Gardez seulement les 5-10 dernières rooms pour un affichage optimal.

### 2️⃣ Progression par Catégorie
Mettez à jour `categoryProgress` quand vous complétez des rooms :

```json
{
  "name": "Web",
  "value": 45,    // Pourcentage de progression
  "rooms": 7      // Nombre de rooms complétées dans cette catégorie
}
```

### 3️⃣ Progression Mensuelle
À la fin de chaque mois, ajoutez vos stats dans `monthlyProgress` :

```json
{
  "month": "Fév",
  "rooms": 5,       // Nombre de rooms ce mois
  "points": 650     // Points gagnés ce mois
}
```

## 🚀 Workflow Recommandé

### Après Chaque Room Complétée :
1. Ouvrez `src/data/thmData.json`
2. Ajoutez la room dans `recentRooms` (en haut)
3. Mettez à jour le compteur de la catégorie dans `categoryProgress`
4. Sauvegardez → Vite recharge automatiquement 🔄

### En Fin de Mois :
1. Calculez vos stats du mois (rooms + points)
2. Ajoutez-les dans `monthlyProgress`
3. Archivez les anciennes rooms de `recentRooms`

## 📊 Exemples de Catégories

| Catégorie | Exemples de Rooms THM |
|-----------|----------------------|
| **Web** | Vulnversity, OWASP Top 10, Injection |
| **Linux** | Linux Fundamentals, Kenobi, Basic Pentesting |
| **Windows** | Blue, Alfred, Active Directory |
| **Network** | Nmap, Protocols |
| **OSINT** | Google Dorking, Searchlight |
| **Crypto** | Crack The Hash, John The Ripper |

## 🔗 Ressources

- [Votre Profil THM](https://tryhackme.com/p/Lucha)
- [Dashboard Local](http://localhost:5175/dashboard)
- [API Badge THM](https://tryhackme.com/api/v2/badges/public-profile?userPublicId=6099036)

---

💡 **Pro Tip :** Créez un script personnel ou une extension browser pour automatiser la mise à jour du JSON depuis votre historique THM !
