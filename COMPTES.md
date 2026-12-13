# Comptes de Mon Arcade (Supabase)

Connexion sans mot de passe : l'utilisateur reçoit un code par e-mail, le saisit, et il est connecté.
Champs du compte : e-mail, nom d'utilisateur, date de naissance, ville, code postal.

## 1. Créer le projet
1. Crée un compte sur supabase.com, puis **New project** (choisis une région européenne).
2. Menu **SQL Editor** → **New query** → colle le contenu de `supabase.sql` → **Run**.

## 2. Faire envoyer un CODE (et non un lien)
Dans **Authentication**, ouvre les modèles d'e-mails (« Email Templates » ou « Emails », selon la version du tableau de bord) et modifie **les deux** modèles suivants, en y mettant la variable `{{ .Token }}` :
- **Confirm sign up** (nouveaux comptes)
- **Magic link** (ou « Magic link or OTP ») (comptes existants)

Corps conseillé :

    <h2>Ton code de connexion</h2>
    <p>Entre ce code dans Mon Arcade :</p>
    <p style="font-size:28px;letter-spacing:4px"><b>{{ .Token }}</b></p>
    <p>Il expire dans 1 heure. Si tu n'as rien demandé, ignore cet e-mail.</p>

La longueur du code (6 à 10 chiffres) se règle dans **Authentication → Sign In / Providers → Email**. Le formulaire accepte 6 à 10 chiffres.

## 3. Envoi réel des e-mails (SMTP)
Le service d'e-mails intégré est réservé aux tests : 2 e-mails par heure, et seulement vers les membres de ton équipe Supabase. Pour de vrais utilisateurs, configure ton propre fournisseur d'e-mails dans **Authentication → SMTP Settings** (Resend, Brevo, AWS SES…). La plupart demandent de vérifier un domaine ou une adresse d'expédition : suis leur guide.

## 4. Relier le site
1. **Project Settings → API** : copie le **Project URL** et la clé **publique** (« anon » ou « publishable »). N'utilise jamais la clé « secret » / « service_role ».
2. Dans `index.html`, remplis `AUTH` :

       var AUTH={url:'https://kucqezzbaxnvzxjmthrn.supabase.co',key:'sb_publishable_HplT2NwvcuRBSUeK0evaDw_6RBC8ffI',minAge:15,guest:false,contact:'ton@email.fr'};

3. **Authentication → URL Configuration** : mets l'adresse de ton site dans **Site URL**.
4. Envoie `index.html` et `sw.js` sur GitHub (un seul commit).

## À savoir
- `minAge` : en France, un service en ligne exige l'accord d'un parent en dessous de 15 ans.
- Les comptes servent à identifier les joueurs : les fichiers des jeux restent publics sur GitHub Pages.
- Indique un contact (`contact`) : il apparaît dans le texte « En savoir plus » du formulaire.
