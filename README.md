# ERP Gestion des Pieces Automobiles (Tunisie)

Application web complete (ERP) pour magasin/societe de pieces automobiles : gestion commerciale, stock multi-references (OEM/equivalences/compatibilite vehicule), achats/fournisseurs, caisse & facturation, depenses, tresorerie, rapports TVA, et base API REST prete pour connecter des portails B2C/B2B.

## Modules couverts (selon le cahier des charges)

- **Catalogue pieces / TecDoc-ready** : reference interne, reference OEM constructeur, marque/equipementier, compatibilite vehicule (marque/modele/motorisation), equivalences (cross-references), code-barres, famille, emplacement rayon/casier, prix achat/vente, TVA.
- **Stock** : quantite en temps reel, seuil minimum & alertes, mouvements d'entree/sortie, ajustement inventaire, mise a jour automatique lors des achats/ventes, PMP (prix moyen pondere) en reception/facture achat.
- **Fournisseurs & achats** : fiche fournisseur (MF, coordonnees, RIB, conditions), commandes fournisseur, bons de reception, factures d'achat, suivi des dettes/reglements.
- **Ventes / comptoir / facturation** : devis, bon de livraison, facture, avoir, conversion (devis->BL/facture, BL->facture), remises/RS/timbre/TVA, impression (navigateur/PDF).
- **Caisse / paiements / tresorerie** : encaissements clients et paiements fournisseurs, modes (especes, carte TPE, cheque, traite, virement), statuts (recu/remis/encaisse/impaye), suivi des references.
- **Depenses** : saisie et categorisation des charges (loyer, transport, frais douaniers, fournitures, salaires, etc.).
- **Statistiques & rapports** : tableau de bord (CA, marge, creances/dettes, alertes stock), declaration TVA mensuelle, journaux ventes/achats (export CSV), recette journaliere, certificat de retenue a la source imprimable.
- **Web Service / B2C / B2B (extension)** : backend expose une API REST securisee (JWT) permettant de connecter un portail B2C (catalogue/commande public) et un portail B2B (tarifs pro/commandes/factures). La structure Angular/Spring Boot est prete pour ajouter ces modules.

## Structure du projet

`
erp-pieces-auto/
  .vscode/                 # Taches VS Code (DB/backend/frontend), launch, extensions, workspace
  backend/                 # Spring Boot 3 (Java 17), API REST, JPA/Hibernate, JWT
    .mvn/wrapper/          # Maven Wrapper
    mvnw / mvnw.cmd        # Maven Wrapper (Windows/Linux)
  frontend/                # Angular 17 (standalone components), UI responsive
    .vscode/               # Config VS Code Angular
    public/                # manifest/icon
  database/init.sql        # Script SQL d'aide (init)
  setup-database.ps1       # Script PowerShell de creation de la base PostgreSQL
  README.md
`

## Prerequis

- **Java 17+** (JDK)
- **Node.js 18+** et npm
- **PostgreSQL 14+**
- Maven optionnel (wrapper fourni : mvnw.cmd)

## Demarrage rapide (Windows / VS Code)

1. Ouvrir le dossier erp-pieces-auto dans VS Code.
2. Installer les extensions recommandees.
3. Creer la base PostgreSQL :
   - tache VS Code **"DB : creer erp_pieces_auto"** (ou setup-database.ps1)
   - ou SQL :

`sql
CREATE DATABASE erp_pieces_auto;
`

4. Configurer les identifiants DB si besoin dans ackend/src/main/resources/application.yml (ou variables d'environnement DB_URL, DB_USERNAME, DB_PASSWORD).

5. Demarrer le backend :

`powershell
cd backend
.\mvnw.cmd spring-boot:run
`

6. Installer les dependances frontend puis demarrer :

`powershell
cd frontend
npm install
npm start
`

7. Ouvrir : http://localhost:4200

### Taches VS Code disponibles

- DB : creer erp_pieces_auto
- Backend : demarrer Spring Boot
- Frontend : installer dependances
- Frontend : demarrer Angular (ng serve)
- Tout demarrer (Backend + Frontend)

## Configuration

### Backend (ackend/src/main/resources/application.yml)
Variables d'environnement supportees :
- DB_URL (defaut jdbc:postgresql://localhost:5432/erp_pieces_auto)
- DB_USERNAME (defaut postgres)
- DB_PASSWORD (defaut postgres)
- SERVER_PORT (defaut 8080)
- JWT_SECRET (a changer en production)

> Les tables sont creees automatiquement au demarrage (spring.jpa.hibernate.ddl-auto=update).

### Frontend
- API dev : rontend/src/environments/environment.ts (http://localhost:8080/api)
- API prod : rontend/src/environments/environment.prod.ts (/api)

## Compte par defaut

Cree automatiquement au premier demarrage du backend :
- **Utilisateur :** dmin
- **Mot de passe :** dmin123

⚠️ Changez ce mot de passe apres la premiere connexion.

## Build production

### Backend
`powershell
cd backend
.\mvnw.cmd clean package
java -jar target/erp-pieces-auto-1.0.0.jar
`

### Frontend
`powershell
cd frontend
npm install
npm run build
`

Les fichiers generes sont dans rontend/dist/frontend/browser/. Ils peuvent etre servis par Nginx/Apache avec un reverse proxy /api vers le backend.

## Deploiement (recommandation)

- **Serveur local/LAN** : PostgreSQL + backend (service Windows) + frontend via Nginx.
- **Cloud/VPS** : Nginx HTTPS (Let's Encrypt) + reverse proxy vers Spring Boot + PostgreSQL avec sauvegardes.
- **Nom de domaine** : ex. pieces-votresociete.tn.

### Sauvegarde PostgreSQL
`ash
pg_dump -U postgres -d erp_pieces_auto > backup_erp_pieces_auto_YYYYMMDD.sql
`

## Notes

- **TecDoc** : le modele produit inclut les champs OEM/equivalences/compatibilite pour integration TecDoc (connecteur/API a brancher selon licence TecDoc).
- **Douchette / imprimante ticket** : la saisie par code-barres est supportee via le champ code-barres/recherche; l'impression ticket/facture se fait via impression navigateur (compatible imprimantes A4/thermiques selon modele).
- **Web Service B2C/B2B** : API REST deja en place; ajouter modules publics B2C/B2B (catalogue, panier, comptes pro, tarifs remises) en s'appuyant sur les endpoints existants.
- **Securite production** : changer JWT_SECRET, mot de passe admin/DB, activer HTTPS, restreindre CORS.

## Roles
- **ADMIN** : acces complet, gestion utilisateurs, suppressions.
- **COMMERCIAL** : ventes/achats/stock/clients.
- **COMPTABLE** : rapports/paiements/consultation.

(Politique ajustable dans ackend/src/main/java/com/entreprise/gestion/config/SecurityConfig.java.)