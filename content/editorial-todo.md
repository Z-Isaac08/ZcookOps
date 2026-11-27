# Repasse éditoriale : liste de travail

Note de travail (non publiée : `generate-index.js` n'indexe que les dossiers de catégories).
Générée automatiquement par heuristique : **des faux positifs sont possibles**, chaque point est à juger.

- **Capture après une commande** : la sortie décisive n'existe qu'en image. Coller la sortie texte au-dessus de la capture si elle justifie l'étape suivante.
- **Échec sans cause** : ajouter une ou deux phrases sur la raison probable de l'échec et ce qu'elle apprend sur la cible.
- **Sorties / Analyses** : nombre de blocs de sortie brute face au nombre de blocs « **Analyse :** ». Ajouter une analyse après les sorties clés uniquement.

38 fichiers concernés, triés par nombre de points.

## pentest-labs/lab-hsm-defense.mdx

Sorties brutes : 31 · Blocs Analyse : 0

- [ ] L177 capture après commande : « Résultat feroxbuster, rien d'intéressant » (3. Reconnaissance Web et Découverte du Sous-Domaine)
- [ ] L187 capture après commande : « Sous-domaine support découvert » (3. Reconnaissance Web et Découverte du Sous-Domaine)
- [ ] L213 capture après commande : « Lancement de msfconsole » (Génération du Fichier Piégé)
- [ ] L247 capture après commande : « Envoi du mail avec swaks » (Envoi et Capture)
- [ ] L251 capture après commande : « Hash NTLMv2 de kelly.johnson capturé par Responder » (Envoi et Capture)
- [ ] L259 capture après commande : « Mot de passe Lordofwar cracké » (Cassage)
- [ ] L306 capture après commande : « Compte builtin Administrator » (5. Énumération BloodHound et Accès au Portail Support)
- [ ] L336 capture après commande : « Hash Timeroast de HELPDESK01$ capturé » (6. Timeroasting sur HELPDESK01$)
- [ ] L344 capture après commande : « Mot de passe Password123 cassé » (6. Timeroasting sur HELPDESK01$)
- [ ] L458 capture après commande : « TGT de jason.caldwell obtenu » (Evil-WinRM en tant que jason.caldwell)
- [ ] L464 capture après commande : « Connexion Evil-WinRM réussie en tant que jason.caldwell » (Evil-WinRM en tant que jason.caldwell)
- [ ] L476 capture après commande : « Port 3306 MySQL en écoute uniquement sur 127.0.0.1 » (8. Énumération Locale et Découverte de MariaDB)
- [ ] L485 capture après commande : « MariaDB 10.6 installé » (8. Énumération Locale et Découverte de MariaDB)
- [ ] L510 capture après commande : « Base new_employees découverte » (Énumération MariaDB)
- [ ] L521 capture après commande : « Table employees dans la base new_employees » (Énumération MariaDB)
- [ ] L532 capture après commande : « Noms d'utilisateurs et hashs MD5 dans la table employees » (Énumération MariaDB)
- [ ] L542 capture après commande : « Un seul hash cassé : //newpassword123 » (Énumération MariaDB)
- [ ] L557 capture après commande : « Liste des utilisateurs nettoyée » (Énumération MariaDB)
- [ ] L566 capture après commande : « Spray réussi sur aaron.pierce et caleb.turner » (Énumération MariaDB)
- [ ] L590 capture après commande : « Connexion Evil-WinRM réussie en tant que caleb.turner » (9. Flag Utilisateur avec caleb.turner)
- [ ] L598 capture après commande : « Flag user récupéré sur le bureau de caleb.turner » (9. Flag Utilisateur avec caleb.turner)
- [ ] L661 capture après commande : « ACEs de caleb.turner sur oscar.mazerath » (ACEs sur oscar.mazerath)
- [ ] L674 capture après commande : « DACL de IT-Tier2 avec ACCESS_DENIED explicites » (ACEs sur les OUs IT-Tier2, 3, 4)
- [ ] L826 capture après commande : « Mot de passe napalmcrack cassé » (Downgrade vers RC4)
- [ ] L848 capture après commande : « Session RDP ouverte en tant que ryan.cole » (13. Session RDP en tant que ryan.cole et Interception SSH)
- [ ] L878 capture après commande : « Lancement de la connexion SSH » (SSH-Log : le Faux Serveur SSH)
- [ ] L1031 capture après commande : « Connexion Evil-WinRM réussie en tant qu'Administrator » (15. Flag Root)
- [ ] L786 échec sans cause : « Hashcat échoue malgré que le mot de passe soit dans rockyou.txt. L'échec est dû à un **salt mismatch**. » (Targeted Kerberoasting Initial)
- [ ] L856 échec sans cause : « ### Pourquoi tcpdump ne Fonctionne pas Ici » (Pourquoi tcpdump ne Fonctionne pas Ici)
- [ ] L870 échec sans cause : « SSH-Log (et sa version allégée SSHlog-mini) est un faux serveur SSH agissant comme un honeypot actif pour inte » (SSH-Log : le Faux Serveur SSH)

## pentest-labs/lab-forgery.mdx

Sorties brutes : 4 · Blocs Analyse : 0

- [ ] L230 capture après commande : « Contenu du module (premier flag) » (5. Accès au module rsync et premier flag)
- [ ] L294 capture après commande : « Dossier .ssh présent dans le module » (6. Accès SSH via dépôt de clé)
- [ ] L302 capture après commande : « Connexion SSH réussie en tant que tvanburen » (6. Accès SSH via dépôt de clé)
- [ ] L308 capture après commande : « Utilisateurs disposant d'un shell » (7. Post-exploitation et reconnaissance locale)
- [ ] L364 capture après commande : « Shell root obtenu sur ANVIL » (8. Élévation de privilèges via sudo git (GTFOBins))
- [ ] L373 capture après commande : « Second flag » (8. Élévation de privilèges via sudo git (GTFOBins))
- [ ] L410 capture après commande : « Démarrage du proxy Ligolo » (Mise en place du tunnel)
- [ ] L423 capture après commande : « Lancement de l'agent sur ANVIL » (Mise en place du tunnel)
- [ ] L427 capture après commande : « Réception de la session agent côté proxy » (Mise en place du tunnel)
- [ ] L508 capture après commande : « Contenu du partage SMB » (11. Énumération SMB)
- [ ] L560 capture après commande : « Dépôt des fichiers piégés via smbclient » (12. Exploitation tar wildcard → root)
- [ ] L572 capture après commande : « Connexion SSH root sur BELLOWS » (12. Exploitation tar wildcard → root)
- [ ] L580 capture après commande : « Troisième flag » (12. Exploitation tar wildcard → root)
- [ ] L610 capture après commande : « Listener actif sur l'agent ANVIL » (Étape 1 - Listener relais sur l'agent ANVIL)
- [ ] L623 capture après commande : « Lancement du 2e agent sur BELLOWS » (Étape 2 - Transfert et lancement du 2ᵉ agent sur BELLOWS)
- [ ] L636 capture après commande : « Second tunnel établi vers le Réseau 3 » (Étape 3 - Seconde interface et tunnel vers le Réseau 3)
- [ ] L668 capture après commande : « Interface de connexion de forgecatalog » (14. Énumération Web)
- [ ] L748 capture après commande : « Signal reçu sur le listener : exécution confirmée » (17. Exploitation (confirmation hors-bande))
- [ ] L777 capture après commande : « Construction du payload reverse shell » (18. Reverse shell et flag final)
- [ ] L787 capture après commande : « Shell root obtenu sur CRUCIBLE » (18. Reverse shell et flag final)
- [ ] L796 capture après commande : « Dernier flag » (18. Reverse shell et flag final)
- [ ] L263 échec sans cause : « La connexion SSH directe échoue : le serveur n'accepte que l'authentification par clé. » (6. Accès SSH via dépôt de clé)
- [ ] L470 échec sans cause : « ### 10. Énumération SSH (dead end) » (10. Énumération SSH (dead end))
- [ ] L487 échec sans cause : « Toutes les tentatives échouent. On passe à l'énumération SMB. » (10. Énumération SSH (dead end))
- [ ] L678 échec sans cause : « Côté boîte noire, rien d'exploitable à la main : on se reporte au code du dépôt lu sur ANVIL. » (14. Énumération Web)

## pentest-labs/lab-shadowgate-2.mdx

Sorties brutes : 34 · Blocs Analyse : 0

- [ ] L130 capture après commande : « Page d'accueil du site ShadowGate » (2. Énumération Web et OSINT)
- [ ] L144 capture après commande : « Détail des rôles Bogdan et Milo liés à MSSQL » (2. Énumération Web et OSINT)
- [ ] L146 capture après commande : « Suite de la page équipe » (2. Énumération Web et OSINT)
- [ ] L162 capture après commande : « Découverte du sous-domaine dev » (2. Énumération Web et OSINT)
- [ ] L166 capture après commande : « Portail développeur dev.shadowgate.local » (2. Énumération Web et OSINT)
- [ ] L170 capture après commande : « Note du portail développeur » (2. Énumération Web et OSINT)
- [ ] L239 capture après commande : « Fichiers générés par hashgrab » (Exploitation)
- [ ] L243 capture après commande : « Upload du fichier piégé sur le portail » (Exploitation)
- [ ] L245 capture après commande : « Attente de la vérification du fichier » (Exploitation)
- [ ] L249 capture après commande : « Hash NTLM de mitch.r capturé » (Exploitation)
- [ ] L257 capture après commande : « Mot de passe de mitch.r cracké » (Cassage)
- [ ] L395 capture après commande : « Liste des bases de données MSSQL, dont ShadowGate » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L399 capture après commande : « Accès refusé à la base ShadowGate » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L403 capture après commande : « xp_cmdshell désactivé » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L407 capture après commande : « xp_dirtree fonctionnel » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L435 capture après commande : « Mot de passe de bogdan.r cracké » (Cassage)
- [ ] L535 capture après commande : « Flag utilisateur récupéré » (10. Enumération Locale et Flag Utilisateur)
- [ ] L539 capture après commande : « Dossier Mails trouvé dans l'espace de oscar.m » (10. Enumération Locale et Flag Utilisateur)
- [ ] L541 capture après commande : « Contenu du mail interne » (10. Enumération Locale et Flag Utilisateur)
- [ ] L1002 capture après commande : « Flag root récupéré » (15. Flag Root)
- [ ] L375 échec sans cause : « On tente une connexion avec l'outil `mssqlclient.py` d'impacket et elle échoue : » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L385 échec sans cause : « `svc_mssql` étant un compte de domaine, il faut explicitement forcer l'authentification Windows plutôt que l'a » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L391 échec sans cause : « Le flag `-windows-auth` corrige l'échec précédent » (7. Pentest MSSQL et Deuxième Coercition NTLM)
- [ ] L468 échec sans cause : « La validation des credentials échoue cependant avec un code d'erreur inattendu : » (8. Cartographie BloodHound 2 et Compromission de oscar.m)
- [ ] L630 échec sans cause : « L'échec est cohérent avec le mail interne, qui mentionnait qu'un firewall bloque le port LDAPS (636), le port  » (12. Découverte ADCS)

## pentest-labs/lab-ctos.mdx

Sorties brutes : 19 · Blocs Analyse : 0

- [ ] L451 capture après commande : « Clé privée SSH de john récupérée dans les logs » (Comprendre l'Attaque par Symlink)
- [ ] L460 capture après commande : « Connexion SSH établie en tant que john » (Comprendre l'Attaque par Symlink)
- [ ] L468 capture après commande : « john membre du groupe disk » (8. Extraction du Keytab Kerberos via le Groupe disk)
- [ ] L500 capture après commande : « Fichier extrait mais illisible tel quel » (Contournement des Permissions via le Groupe disk)
- [ ] L517 capture après commande : « Extraction du hash NTLM du compte svc_web depuis le keytab » (Contournement des Permissions via le Groupe disk)
- [ ] L545 capture après commande : « PDF téléchargé depuis le partage » (9. Partage IT_Onboarding et Politique de Mot de Passe)
- [ ] L547 capture après commande : « Politique de construction du mot de passe par défaut » (9. Partage IT_Onboarding et Politique de Mot de Passe)
- [ ] L570 capture après commande : « Liste des comptes avec prénom et nom complets » (10. Password Spraying à Partir d'une Politique Reconstituée)
- [ ] L597 capture après commande : « Mot de passe de l_conrad validé » (10. Password Spraying à Partir d'une Politique Reconstituée)
- [ ] L615 capture après commande : « Connexion Evil-WinRM en tant que l_conrad » (11. Connexion à IT-WS01 et Élévation de Privilèges via un Service Mal Configuré)
- [ ] L630 capture après commande : « Exécution de PrivescCheck » (11. Connexion à IT-WS01 et Élévation de Privilèges via un Service Mal Configuré)
- [ ] L634 capture après commande : « Droits AllAccess du groupe Users sur CTOSInventorySvc » (11. Connexion à IT-WS01 et Élévation de Privilèges via un Service Mal Configuré)
- [ ] L636 capture après commande : « Détail de la configuration du service vulnérable » (11. Connexion à IT-WS01 et Élévation de Privilèges via un Service Mal Configuré)
- [ ] L706 capture après commande : « Shell SYSTEM obtenu sur l'écoute » (Exploitation)
- [ ] L714 capture après commande : « Fichier Database.kdbx trouvé » (12. Cassage d'une Base KeePass)
- [ ] L739 capture après commande : « Credentials svc_infra_mgr dans la base KeePass » (12. Cassage d'une Base KeePass)
- [ ] L743 capture après commande : « Détail du mot de passe révélé » (12. Cassage d'une Base KeePass)
- [ ] L806 capture après commande : « Hash NT de it_ops_lead obtenu via Shadow Credentials » (14. Compromission de IT_OPS_LEAD via Shadow Credentials)
- [ ] L836 capture après commande : « GPO ID de la Default Domain Controllers Policy » (15. Abus de la Chaîne AddMember et WriteOwner)
- [ ] L882 capture après commande : « Hash du compte krbtgt récupéré » (17. krbtgt et Compromission Finale)
- [ ] L31 échec sans cause : « Ctos est un lab multi-machines combinant un serveur web Linux Ubuntu (`WEB-01` - 10.1.30.55), une station de t » (Résumé)
- [ ] L188 échec sans cause : « Le compte invité est désactivé sur les deux machines Windows, et la session anonyme n'a aucun droit d'énumérat » (2. Énumération Active Directory)
- [ ] L617 échec sans cause : « L'énumération manuelle ne révèle rien d'exploitable directement, et **Microsoft Defender est actif**, imposant » (11. Connexion à IT-WS01 et Élévation de Privilèges via un Service Mal Configuré)

## pentest-labs/lab-uniphantom.mdx

Sorties brutes : 22 · Blocs Analyse : 0

- [ ] L96 capture après commande : « Interface réseau locale identifiée » (1. Découverte de l'IP et Reconnaissance)
- [ ] L104 capture après commande : « Adresse IP 192.168.235.129 découverte via netdiscover » (1. Découverte de l'IP et Reconnaissance)
- [ ] L187 capture après commande : « Liste des utilisateurs récupérés via RID Brute Force » (2. Énumération SMB)
- [ ] L247 capture après commande : « Aucun compte vulnérable à l'ASREPRoast » (ASREPRoast)
- [ ] L281 capture après commande : « svc.itadmin vulnérable au Kerberoasting » (Kerberoasting)
- [ ] L289 capture après commande : « Cassage échoué, rockyou.txt insuffisant » (Kerberoasting)
- [ ] L317 capture après commande : « Uniquement un administrateur du domaine : DC-UNIPHANTOM\Administrator dans BloodHound » (BloodHound)
- [ ] L321 capture après commande : « Droits de svc.helper96 : AddSelf sur StudentExchange et AddMember sur Restricted_Remote » (BloodHound)
- [ ] L362 capture après commande : « Contenu du partage Uploads » (6. Accès au Partage Uploads et Déchiffrement du Mot de Passe)
- [ ] L463 capture après commande : « Connexion Evil-WinRM réussie en tant que student.alvarez » (8. Evil-WinRM en tant que student.alvarez et Flag Utilisateur)
- [ ] L467 capture après commande : « Flag user récupéré sur le bureau d'alvarez » (8. Evil-WinRM en tant que student.alvarez et Flag Utilisateur)
- [ ] L475 capture après commande : « PrivescCheck uploadé » (8. Evil-WinRM en tant que student.alvarez et Flag Utilisateur)
- [ ] L484 capture après commande : « Credentials svc.support trouvés dans WinLogon via PrivescCheck » (8. Evil-WinRM en tant que student.alvarez et Flag Utilisateur)
- [ ] L526 capture après commande : « Connexion Evil-WinRM réussie, plusieurs fichiers présents dans le répertoire » (9. Evil-WinRM en tant que svc.support et Analyse du Logiciel de Support)
- [ ] L534 capture après commande : « Téléchargement du zip en cours » (9. Evil-WinRM en tant que svc.support et Analyse du Logiciel de Support)
- [ ] L553 capture après commande : « Interface de l'outil de support à distance UNIPHANTOM » (9. Evil-WinRM en tant que svc.support et Analyse du Logiciel de Support)
- [ ] L605 capture après commande : « Services configurés pour la délégation : ldap et cifs sur le DC » (Vérification de la Délégation)
- [ ] L141 échec sans cause : « Signature classique d'un contrôleur de domaine : Kerberos, LDAP, SMB, WinRM, DNS. Domaine `uniphantom.local`,  » (Scan des Ports)
- [ ] L249 échec sans cause : « Aucun résultat. On tente le username spraying. » (ASREPRoast)
- [ ] L469 échec sans cause : « L'énumération manuelle ne révèle rien d'exploitable directement. On upload puis lance PrivescCheck pour une co » (8. Evil-WinRM en tant que student.alvarez et Flag Utilisateur)

## pentest-labs/OSCP-LK/lab-forensics.mdx

Sorties brutes : 25 · Blocs Analyse : 0

- [ ] L297 capture après commande : « Mot de passe Blink182 cassé pour lion » (3. Takeover de lion via Targeted Kerberoasting)
- [ ] L337 capture après commande : « Connexion Evil-WinRM réussie en tant que lion » (4. Shell sur WS01 et Découverte d'une Base Microsoft Access)
- [ ] L345 capture après commande : « Fichier Database1.accdb dans Downloads de lion » (4. Shell sur WS01 et Découverte d'une Base Microsoft Access)
- [ ] L351 capture après commande : « Téléchargement en cours » (4. Shell sur WS01 et Découverte d'une Base Microsoft Access)
- [ ] L373 capture après commande : « Extraction du hash office2john » (Cassage du Mot de Passe)
- [ ] L381 capture après commande : « Mot de passe du fichier Access cassé » (Cassage du Mot de Passe)
- [ ] L442 capture après commande : « Connexion Evil-WinRM réussie en tant que kanon » (5. Escalade Locale sur WS01 via Binary Path Hijacking)
- [ ] L494 capture après commande : « Configuration du binary path sur wuauserv » (Exploitation)
- [ ] L502 capture après commande : « Service démarré » (Exploitation)
- [ ] L504 capture après commande : « Shell NT AUTHORITY\SYSTEM obtenu sur WS01 » (Exploitation)
- [ ] L595 capture après commande : « SeDebugPrivilege activé pour erika » (7. Dump LSASS sur FORENSICS01)
- [ ] L643 capture après commande : « Hash NT de l'administrateur local extrait via pypykatz » (Extraction des Credentials avec pypykatz)
- [ ] L659 capture après commande : « Connexion Evil-WinRM réussie en tant qu'administrateur local de FORENSICS01 » (8. Shell Administrateur Local sur FORENSICS01)
- [ ] L667 capture après commande : « Dossier iocs contenant notes.txt, administrator.kirbi et beacon_x64.exe » (8. Shell Administrateur Local sur FORENSICS01)
- [ ] L36 échec sans cause : « L'énumération initiale avec NetExec confirme les accès de base sans partages exploitables, et les attaques Ker » (Résumé)
- [ ] L211 échec sans cause : « Les deux attaques Kerberos classiques ne donnent rien. » (2. Énumération Initiale avec shannon)
- [ ] L361 échec sans cause : « DBeaver échoue avec `UCAExc:::5.0.1 Decoding not supported`, symptôme classique d'un fichier `.accdb` protégé  » (Comprendre le Format .accdb)
- [ ] L383 échec sans cause : « Malgré le mot de passe obtenu, DBeaver continue d'échouer : le driver UCanAccess qu'il utilise sous Linux a de » (Cassage du Mot de Passe)
- [ ] L404 échec sans cause : « Les credentials de `gap` échouent (compte inexistant ou désactivé dans l'AD). » (Cassage du Mot de Passe)

## pentest-labs/lab-404bank.mdx

Sorties brutes : 30 · Blocs Analyse : 0

- [ ] L129 capture après commande : « Page d'accueil de 404 Finance Group » (2. Énumération Web et SMB)
- [ ] L192 capture après commande : « Mot de passe cracké : Password123!! » (3. Reverse Engineering de CorpBankDialer.exe)
- [ ] L231 capture après commande : « Premiers usernames valides confirmés par Kerbrute » (4. Génération d'Identifiants et Password Spraying)
- [ ] L241 capture après commande : « Spray réussi sur karl.hackermann » (4. Génération d'Identifiants et Password Spraying)
- [ ] L336 capture après commande : « Résultat du Targeted Kerberoasting sur tom.reboot » (Compromission de tom.reboot)
- [ ] L344 capture après commande : « Mot de passe de tom.reboot cracké » (Compromission de tom.reboot)
- [ ] L472 capture après commande : « Connexion Evil-WinRM en tant que Daniel » (9. Compromission de Daniel Hoffmann et Flag Utilisateur)
- [ ] L476 capture après commande : « Flag utilisateur récupéré » (9. Compromission de Daniel Hoffmann et Flag Utilisateur)
- [ ] L480 capture après commande : « Processus en écoute sur le port 5000 » (9. Compromission de Daniel Hoffmann et Flag Utilisateur)
- [ ] L484 capture après commande : « Authentification requise sur le port 5000 » (9. Compromission de Daniel Hoffmann et Flag Utilisateur)
- [ ] L499 capture après commande : « Chisel uploadé sur la machine Windows » (10. Port Forwarding avec Chisel)
- [ ] L515 capture après commande : « Accès au port 5000 via le tunnel Chisel » (10. Port Forwarding avec Chisel)
- [ ] L544 capture après commande : « Archive protégée par mot de passe » (11. Accès en tant que webadmin et Récupération d'une Archive)
- [ ] L575 capture après commande : « Archive extraite avec succès » (12. Cassage de l'Archive avec un Dictionnaire Ciblé)
- [ ] L850 capture après commande : « Paramètres du template réécrits » (Exploitation)
- [ ] L873 capture après commande : « Certificat obtenu au nom de l'Administrateur » (Exploitation)
- [ ] L881 capture après commande : « Hash NTLM de l'Administrateur récupéré » (Exploitation)
- [ ] L893 capture après commande : « Flag root récupéré » (16. Flag Root)

## pentest-labs/lab-sharethepain.mdx

Sorties brutes : 10 · Blocs Analyse : 0

- [ ] L127 capture après commande : « Partages énumérés en session anonyme, dont Share en lecture/écriture » (2. Énumération SMB en Session Anonyme)
- [ ] L135 capture après commande : « Partage Share vide à la connexion » (2. Énumération SMB en Session Anonyme)
- [ ] L165 capture après commande : « Fichiers générés par hashgrab » (Exploitation)
- [ ] L179 capture après commande : « Upload du fichier SCF sur le partage » (Exploitation)
- [ ] L191 capture après commande : « Mot de passe de bob.ross cracké » (Cassage)
- [ ] L222 capture après commande : « Énumération rpcclient de bob.ross, rien d'exploitable directement » (4. Énumération des Utilisateurs et Investigation Ciblée)
- [ ] L327 capture après commande : « Connexion Evil-WinRM en tant que alice.wonderland » (6. Compromission de alice.wonderland et Flag Utilisateur)
- [ ] L331 capture après commande : « Flag utilisateur récupéré » (6. Compromission de alice.wonderland et Flag Utilisateur)
- [ ] L339 capture après commande : « Dossier SQL2019 avec accès refusé » (7. Découverte d'une Instance MSSQL en Local Uniquement)
- [ ] L347 capture après commande : « Processus sqlserver visible, PID 4268 » (7. Découverte d'une Instance MSSQL en Local Uniquement)
- [ ] L355 capture après commande : « Port 1433 en écoute uniquement sur 127.0.0.1 » (7. Découverte d'une Instance MSSQL en Local Uniquement)
- [ ] L399 capture après commande : « Serveur Chisel démarré sur Kali » (Exploitation)
- [ ] L407 capture après commande : « Tunnel établi entre Kali et la cible » (Exploitation)
- [ ] L481 capture après commande : « Élévation confirmée, NT AUTHORITY\SYSTEM » (11. Élévation à SYSTEM avec DeadPotato)
- [ ] L489 capture après commande : « Flag root récupéré sur le bureau de l'Administrateur » (12. Flag Root)

## pentest-labs/OSCP-LK/lab-induction.mdx

Sorties brutes : 4 · Blocs Analyse : 0

- [ ] L110 capture après commande : « Interface de gestion de scripts » (Enumération WEB)
- [ ] L114 capture après commande : « Interface de connexion Run Script » (Enumération WEB)
- [ ] L161 capture après commande : « Code source app.py » (2. Analyse du code source (app.py))
- [ ] L308 capture après commande : « Soumission du chemin UNC » (Exploitation)
- [ ] L312 capture après commande : « Reverse shell en tant que fyodor » (Exploitation)
- [ ] L340 capture après commande : « Payload encodé en base64 » (BinPath Hijacking)
- [ ] L360 capture après commande : « Démarrage du service tapisrv » (BinPath Hijacking)
- [ ] L364 capture après commande : « Shell NetworkService » (BinPath Hijacking)
- [ ] L372 capture après commande : « SeImpersonatePrivilege actif » (6. Privesc SYSTEM - PrintSpoofer)
- [ ] L398 capture après commande : « Upload de PrintSpoofer » (PrintSpoofer)
- [ ] L402 capture après commande : « Déclenchement du revshell SYSTEM » (PrintSpoofer)
- [ ] L406 capture après commande : « Shell SYSTEM obtenu » (PrintSpoofer)
- [ ] L27 échec sans cause : « L'énumération avec PrivescCheck révèle que le service `tapisrv` est contrôlable par l'utilisateur courant (per » (Résumé)
- [ ] L374 échec sans cause : « ### Dead End : DeadPotato » (Dead End : DeadPotato)
- [ ] L376 échec sans cause : « On va d'abord tenter d'exploiter cela à l'aide de DeadPotato afin d'avoir un accès complet en tant que `NT AUT » (Dead End : DeadPotato)

## pentest-labs/OSCP-LK/lab-messenger.mdx

Sorties brutes : 14 · Blocs Analyse : 0

- [ ] L236 capture après commande : « Hash cracké : ibm.2000 » (Kerberoasting)
- [ ] L255 capture après commande : « Un seul Domain Admin » (Collecte BloodHound)
- [ ] L263 capture après commande : « svc_backup → AddSelf → File Management » (Collecte BloodHound)
- [ ] L265 capture après commande : « Chemin vers Domain Admin » (Collecte BloodHound)
- [ ] L298 capture après commande : « Contenu du partage DEV » (Accès aux partages DEV et HR)
- [ ] L302 capture après commande : « Mot de passe dans la config Jupyter » (Accès aux partages DEV et HR)
- [ ] L306 capture après commande : « Fichiers du partage HR » (Accès aux partages DEV et HR)
- [ ] L341 capture après commande : « Shell nae sur FILESRV01 » (Accès initial)
- [ ] L366 capture après commande : « RunasCS fonctionne avec --bypass-uac --logon-type 8 » (RunasCS : exécution avec des credentials différents)
- [ ] L370 capture après commande : « Reverse shell svc_backup reçu » (RunasCS : exécution avec des credentials différents)
- [ ] L398 capture après commande : « Export des ruches SAM et SYSTEM » (SeBackupPrivilege et SeRestorePrivilege)
- [ ] L407 capture après commande : « Ruches copiées dans le partage DEV » (SeBackupPrivilege et SeRestorePrivilege)
- [ ] L453 capture après commande : « Shell moeka sur MSGSRV01 » (Shell en tant que moeka)
- [ ] L558 capture après commande : « Shell Administrator sur DC01 » (7. Flag root)
- [ ] L461 échec sans cause : « Un spray avec ce second mot de passe ne donne rien : » (Découverte d'Output Messenger)

## pentest-labs/lab-exception.mdx

Sorties brutes : 13 · Blocs Analyse : 0

- [ ] L93 capture après commande : « Résultat Feroxbuster port 80 » (Feroxbuster - Port 80)
- [ ] L116 capture après commande : « Résultat Feroxbuster port 3000 » (Feroxbuster - Port 3000 (Rocket.Chat))
- [ ] L124 capture après commande : « Dashboard Rocket.Chat après connexion » (Création de Compte & Reconnaissance Manuelle)
- [ ] L128 capture après commande : « Message dans #general » (Création de Compte & Reconnaissance Manuelle)
- [ ] L284 capture après commande : « Exploit en cours d'exécution » (Lancement de l'Exploit)
- [ ] L286 capture après commande : « Exploit terminé avec succès » (Lancement de l'Exploit)
- [ ] L323 capture après commande : « Connexion SSH Ron réussie » (4. Post-Exploitation - Découverte des Credentials SSH)
- [ ] L337 capture après commande : « Flag utilisateur » (5. Flag Utilisateur)
- [ ] L398 capture après commande : « Output strings check_log » (Inspection du Binaire)
- [ ] L486 capture après commande : « Shell root obtenu » (Nano Shell Escape - Le Vecteur Réel)
- [ ] L496 capture après commande : « Flag root » (7. Flag Root)
- [ ] L402 échec sans cause : « ### Dead Ends - Ce qui n'a Pas Marché » (Dead Ends - Ce qui n'a Pas Marché)
- [ ] L418 échec sans cause : « Ces échecs ont orienté la recherche vers google et c'est là que GTFOBins entre en jeu. » (Dead Ends - Ce qui n'a Pas Marché)

## pentest-labs/lab-welcome.mdx

Sorties brutes : 13 · Blocs Analyse : 1

- [ ] L126 capture après commande : « Attributs LDAP du compte e.hills » (2. Énumération Initiale avec les Credentials Fournis)
- [ ] L208 capture après commande : « Contenu du partage Human Resources » (3. Exploration du Partage Human Resources)
- [ ] L244 capture après commande : « Résultat du password spraying, a.harris authentifié » (4. Password Spraying)
- [ ] L261 capture après commande : « ldapsearch a.harris » (5. Accès WinRM et Flag Utilisateur)
- [ ] L269 capture après commande : « Evil-WinRM a.harris » (5. Accès WinRM et Flag Utilisateur)
- [ ] L273 capture après commande : « userFlag » (5. Accès WinRM et Flag Utilisateur)
- [ ] L289 capture après commande : « Builtin Administrator » (6. Cartographie BloodHound)
- [ ] L357 capture après commande : « Certipy ESC1 » (7. Cartographie des Certificats)
- [ ] L399 capture après commande : « ESC1-1 PFX » (Exploitation)
- [ ] L409 capture après commande : « ESC1-2 Authentification » (Exploitation)
- [ ] L421 capture après commande : « Flag Root » (9. Flag Root)

## pentest-labs/lab-arasaka.mdx

Sorties brutes : 16 · Blocs Analyse : 1

- [ ] L248 capture après commande : « Mot de passe de alt.svc cracké avec hashcat » (3. Kerberoasting Classique : Compromission de alt.svc)
- [ ] L277 capture après commande : « Attributs LDAP du compte alt.svc » (4. Énumération de alt.svc)
- [ ] L347 capture après commande : « Connexion Evil-WinRM en tant que Yorinobu » (6. Compromission de Yorinobu)
- [ ] L384 capture après commande : « Mot de passe de Soulkiller.svc cracké avec hashcat » (Exploitation)
- [ ] L463 capture après commande : « Échec de l'authentification Kerberos avec le certificat » (Exploitation ESC1)
- [ ] L477 capture après commande : « Session LDAP Shell authentifiée par certificat » (9. Contournement via LDAP Shell)
- [ ] L511 capture après commande : « Flag root récupéré sur le bureau d'Administrator » (10. Flag Root)
- [ ] L23 échec sans cause : « description: "Pentest Active Directory en scénario assumed breach avec un compte utilisateur standard : Kerber » ()
- [ ] L465 échec sans cause : « L'authentification échoue avec l'erreur **`KDC_ERR_KEY_EXPIRED`**. Ce code d'erreur Kerberos signifie que le m » (Exploitation ESC1)

## pentest-labs/lab-stellarcomms.mdx

Sorties brutes : 18 · Blocs Analyse : 0

- [ ] L235 capture après commande : « Unique Domain Admin dans stellarcomms.local » (4. BloodHound - Cartographie du Domaine)
- [ ] L241 capture après commande : « WriteOwner de junior.analyst sur stellarops-control » (Chemin 1 : vers ops.controller)
- [ ] L245 capture après commande : « ForceChangePassword du groupe sur ops.controller » (Chemin 1 : vers ops.controller)
- [ ] L249 capture après commande : « ops.controller membre de Remote Management Users » (Chemin 1 : vers ops.controller)
- [ ] L341 capture après commande : « Session evil-winrm établie en tant que ops.controller » (6. Accès WinRM - Flag User)
- [ ] L349 capture après commande : « Arborescence du profil ops.controller » (6. Accès WinRM - Flag User)
- [ ] L357 capture après commande : « Flag user récupéré » (6. Accès WinRM - Flag User)
- [ ] L515 capture après commande : « Output DCSync avec les hashes du domaine » (10. DCSync et Compromission du Domaine)
- [ ] L525 capture après commande : « Session Administrator établie - flag root récupéré » (10. DCSync et Compromission du Domaine)

## pentest-labs/lab-cyberlens.mdx

Sorties brutes : 12 · Blocs Analyse : 0

- [ ] L209 capture après commande : « Session Meterpreter ouverte » (Exploitation via Metasploit)
- [ ] L275 capture après commande : « PrivescCheck transféré » (Enumération avec PrivescCheck)
- [ ] L288 capture après commande : « Résultats PrivescCheck » (Enumération avec PrivescCheck)
- [ ] L292 capture après commande : « AlwaysInstallElevated détecté » (Enumération avec PrivescCheck)
- [ ] L338 capture après commande : « Génération du MSI avec msfvenom » (Exploitation -MSI Malveillant)
- [ ] L356 capture après commande : « Transfert du MSI via certutil » (Exploitation -MSI Malveillant)
- [ ] L370 capture après commande : « Shell SYSTEM obtenu » (Exploitation -MSI Malveillant)
- [ ] L235 échec sans cause : « On est `CYBERLENS\CyberLens` -utilisateur standard. Deux privilèges seulement, rien d'exploitable directement. » (Vérification post-exploitation)

## pentest-labs/lab-past.mdx

Sorties brutes : 22 · Blocs Analyse : 0

- [ ] L286 capture après commande : « Une seule empreinte cassée sur les quatre, celle de APPDEV01$ » (Cassage)
- [ ] L327 capture après commande : « Script cmd contenant les credentials de tyler en clair » (6. Compromission de tyler)
- [ ] L380 capture après commande : « Un seul admin de domaine, le compte builtin Administrator » (7. Cartographie BloodHound)
- [ ] L384 capture après commande : « Chemin BloodHound : tyler vers le compte machine du DC » (7. Cartographie BloodHound)
- [ ] L505 capture après commande : « Dump complet des hashs du domaine via le ticket Kerberos en cache » (9. Flag Root et Mot de Passe de ryan)
- [ ] L513 capture après commande : « Connexion Evil-WinRM en tant qu'Administrator » (9. Flag Root et Mot de Passe de ryan)
- [ ] L521 capture après commande : « Mot de passe de ryan visible dans l'historique PowerShell » (9. Flag Root et Mot de Passe de ryan)
- [ ] L343 échec sans cause : « L'erreur **`STATUS_ACCOUNT_RESTRICTION`** (0xC000006E) signifie que les identifiants sont corrects, mais qu'un » (Tentative de Connexion et Protected Users)

## pentest-labs/lab-filename.mdx

Sorties brutes : 21 · Blocs Analyse : 2

- [ ] L149 capture après commande : « Flag 1 » (Flag 1)
- [ ] L245 capture après commande : « Upload de test.txt confirmé » (Étape 1 : Confirmation du Comportement Normal)
- [ ] L253 capture après commande : « Output.txt avec test.txt indexé » (Étape 1 : Confirmation du Comportement Normal)
- [ ] L280 capture après commande : « Erreur SQL dans output.txt » (Étape 2 : Test avec une Apostrophe)
- [ ] L448 capture après commande : « Données de la table secret extraites » (Étape 7 : Extraire les Données de secret)
- [ ] L495 capture après commande : « Listing du home de reno » (Exploration du Home)
- [ ] L564 capture après commande : « Flag root » (Flag 4)

## pentest-labs/lab-hunter.mdx

Sorties brutes : 6 · Blocs Analyse : 1

- [ ] L76 capture après commande : « Aperçu usernames.txt » (1. Exploration de l'Asset)
- [ ] L233 capture après commande : « Résultat FFuF login » (6. Attaque 2 - FFuF sur /login (Différence de taille))
- [ ] L268 capture après commande : « FFuF reset sans filtre » (7. Attaque 3 - FFuF sur /reset (Timing Attack))
- [ ] L285 capture après commande : « Résultat timing attack - username trouvé » (7. Attaque 3 - FFuF sur /reset (Timing Attack))
- [ ] L175 échec sans cause : « **Observation clé :** Lorsqu'une requête échoue (mauvais credentials), la page est **rechargée sans message d' » (4. Analyse des Requêtes (Burp Suite))
- [ ] L214 échec sans cause : « Ce n'est pas un échec de technique - c'est une **limite mathématique**. Hydra avec rockyou.txt sur 301 usernam » (5. Attaque 1 - Hydra Brute-Force)

## pentest-labs/lab-ntdomix.mdx

Sorties brutes : 19 · Blocs Analyse : 1

- [ ] L196 capture après commande : « VE-NTDC01 vulnérable à l'ASREP Roasting » (Exploitation)
- [ ] L208 capture après commande : « Hash cracké » (Exploitation)
- [ ] L296 capture après commande : « En-tête du fichier engine.c » (Ce que Révèle le Fichier Source)
- [ ] L420 capture après commande : « Pass-the-Hash Pwn3d! » (Validation du Hash)
- [ ] L436 capture après commande : « Connexion Evil-WinRM en tant qu'Administrateur » (Connexion Evil-WinRM par Pass-the-Hash)
- [ ] L453 capture après commande : « Flag 3 » (Connexion Evil-WinRM par Pass-the-Hash)

## pentest-labs/OSCP-LK/lab-newhire.mdx

Sorties brutes : 33 · Blocs Analyse : 0

- [ ] L375 capture après commande : « Connexion EVILWINRM réussie, aucun privilège particulier pour fred.green » (6. Accès WinRM et Découverte du MSSQL)
- [ ] L383 capture après commande : « Arborescence de fred.green, user.txt présent mais hors objectif » (6. Accès WinRM et Découverte du MSSQL)
- [ ] L409 capture après commande : « Port 1433 en écoute sur 127.0.0.1 uniquement » (6. Accès WinRM et Découverte du MSSQL)
- [ ] L596 capture après commande : « DeadPotato confirme l'exécution en NT AUTHORITY\SYSTEM » (10. Escalade via SeImpersonatePrivilege : DeadPotato)
- [ ] L604 capture après commande : « LSA Secrets révélant le mot de passe en clair du service MSSQL tournant sous sysadmin » (10. Escalade via SeImpersonatePrivilege : DeadPotato)
- [ ] L302 échec sans cause : « Le fichier `Database.kdb` sort immédiatement du lot. Les PDF et exécutables (PsExec64, PuTTY, installers) n'ap » (5. Partage IT et Base KeePass)

## pentest-labs/lab-tech-support.mdx

Sorties brutes : 12 · Blocs Analyse : 1

- [ ] L149 capture après commande : « Connexion au partage websvr » (Exploration du partage websvr)
- [ ] L284 capture après commande : « Web shell obtenu via Subrion » (Application)
- [ ] L352 capture après commande : « Reconnaissance du serveur » (Enumération locale)
- [ ] L366 capture après commande : « Contenu du fichier de config » (Découverte de credentials)
- [ ] L441 capture après commande : « Flag root » (8. Flag Root)

## pentest-labs/lab-vulnnet-roasted.mdx

Sorties brutes : 28 · Blocs Analyse : 1

- [ ] L399 capture après commande : « Résultat ldapsearch confirmant le groupe Remote Management Users » (6. Accès WinRM en tant que enterprise-core-vn)
- [ ] L407 capture après commande : « Connexion Evil-WinRM réussie en tant que enterprise-core-vn » (6. Accès WinRM en tant que enterprise-core-vn)
- [ ] L413 capture après commande : « Flag utilisateur récupéré sur le bureau » (Flag Utilisateur)
- [ ] L417 échec sans cause : « ## 7. Impasse : PrivescCheck et BloodHound » (7. Impasse : PrivescCheck et BloodHound)
- [ ] L421 échec sans cause : « Après une revue manuelle infructueuse des vecteurs de privesc classiques (services mal configurés, tâches plan » (Énumération Locale Automatisée)

## pentest-labs/lab-healthsmarter.mdx

Sorties brutes : 7 · Blocs Analyse : 1

- [ ] L185 capture après commande : « Credential valide trouvé » (Mode ClusterBomb avec FFUF)
- [ ] L338 capture après commande : « HTML admin reçu sur le serveur » (Deuxième Tentative : Exfiltration HTML via fetch())
- [ ] L342 capture après commande : « Flag admin dans le HTML décodé » (Deuxième Tentative : Exfiltration HTML via fetch())
- [ ] L150 échec sans cause : « Aucun résultat. Pas de sous-domaine caché. L'application est entièrement sur `healthsmarter.hsm`. » (VHOST Fuzzing)

## pentest-labs/lab-solarix.mdx

Sorties brutes : 27 · Blocs Analyse : 1

- [ ] L465 capture après commande : « Exécution de DeadPotato confirmant un contexte SYSTEM » (Exploitation avec DeadPotato)
- [ ] L169 échec sans cause : « Trois échecs successifs : partages, RID brute force et énumération SAMR sont tous verrouillés pour la session  » (Tentatives d'Énumération)
- [ ] L301 échec sans cause : « Un SPN existe bien sur `bob` (`STS/TurbineMonitoring.solarix.energy`) un candidat idéal pour le Kerberoasting  » (6. Tentative de Kerberoasting)
- [ ] L467 échec sans cause : « Plusieurs tentatives de rebond direct (reverse shell, accès direct au profil Administrateur) échouent. L'appro » (Exploitation avec DeadPotato)

## pentest-labs/lab-vulnnet-active.mdx

Sorties brutes : 23 · Blocs Analyse : 1

- [ ] L240 capture après commande : « Hash cracké » (Craquage du Hash)
- [ ] L484 capture après commande : « GodPotato.exe transféré » (Exploitation avec GodPotato)
- [ ] L492 capture après commande : « GodPotato retournant NT AUTHORITY\SYSTEM » (Exploitation avec GodPotato)
- [ ] L144 échec sans cause : « Les trois approches échouent. La session nulle est acceptée mais sans droits suffisants pour énumérer. Le comp » (2. Énumération SMB (Première Passe))

## pentest-labs/lab-amaterasu.mdx

Sorties brutes : 13 · Blocs Analyse : 0

- [ ] L280 capture après commande : « Shell alfredo établi » (Connexion SSH)
- [ ] L447 capture après commande : « Shell root établi - flag root récupéré » (Exploitation)
- [ ] L119 échec sans cause : « La connexion anonyme est établie mais toute tentative de listing se solde par un timeout. Le serveur passe en  » (FTP - Connexion anonyme)

## pentest-labs/lab-cap.mdx

Sorties brutes : 9 · Blocs Analyse : 0

- [ ] L206 capture après commande : « users » (5. Accès SSH et Énumération Locale)
- [ ] L226 capture après commande : « capabilities » (Recherche des Capabilities)
- [ ] L102 échec sans cause : « La connexion anonyme est désactivée. Sans credentials, le FTP est pour l'instant une impasse. On passe au web. » (1. Reconnaissance)

## pentest-labs/lab-inked.mdx

Sorties brutes : 12 · Blocs Analyse : 0

- [ ] L140 capture après commande : « Page de login admin.inked.local » (Virtual Host Fuzzing)
- [ ] L405 capture après commande : « Flag » (8. Flag)

## pentest-labs/lab-newsforge.mdx

Sorties brutes : 10 · Blocs Analyse : 1

- [ ] L104 échec sans cause : « Aucun résultat. Pas de sous-domaine caché. L'application tient entièrement sur `newsforge.local`. » (VHOST Fuzzing)
- [ ] L322 échec sans cause : « La seule protection en place est l'URL elle-même : un hash de 40 caractères ajouté après le slug, `/9ead47a82a » (Lecture de server.js)

## pentest-labs/lab-soupe-decode.mdx

Sorties brutes : 22 · Blocs Analyse : 1

- [ ] L260 capture après commande : « Résultat password spraying » (Password Spraying)
- [ ] L452 capture après commande : « Résultat Pass-the-Hash » (6. Pass-the-Hash avec les Comptes Machines)

## pentest-labs/range-hooklink.mdx

Sorties brutes : 9 · Blocs Analyse : 0

- [ ] L83 capture après commande : « Output RustScan » (1. Reconnaissance)
- [ ] L217 capture après commande : « Flag 1 trouvé dans les résultats » (Flag 1 : Walk the guest list (IDOR))

## pentest-labs/lab-bombthreat.mdx

Sorties brutes : 9 · Blocs Analyse : 0

- [ ] L110 échec sans cause : « Aucun résultat. Pas de sous-domaine caché. » (VHOST Fuzzing)

## pentest-labs/lab-martiniad.mdx

Sorties brutes : 19 · Blocs Analyse : 1

- [ ] L194 capture après commande : « Connexion au partage notes » (Exploration du Partage notes)

## pentest-labs/lab-photostore.mdx

Sorties brutes : 6 · Blocs Analyse : 0

- [ ] L288 capture après commande : « Flag » (7. Flag)

## pentest-labs/lab-polution.mdx

Sorties brutes : 7 · Blocs Analyse : 2

- [ ] L99 capture après commande : « Résultat Feroxbuster » (2. Énumération Web)

## playbooks/kerberos.mdx

Sorties brutes : 0 · Blocs Analyse : 0

- [ ] L466 échec sans cause : « Cette distinction a une conséquence opérationnelle concrète : dans un environnement **RC4-disabled** (où le KD » (19. Pass-the-Key / Overpass-the-Hash)

## playbooks/ntlm.mdx

Sorties brutes : 13 · Blocs Analyse : 0

- [ ] L328 échec sans cause : « **Mécanisme d'exploitation** : Windows utilise une cascade de protocoles de résolution de noms quand le DNS éc » (4.1 Capture NTLMv2 (Responder / LLMNR-NBT-NS-mDNS Poisoning))

## playbooks/windows-local-credentials.mdx

Sorties brutes : 3 · Blocs Analyse : 0

- [ ] L69 échec sans cause : « SYSTEM seul ne donne rien. SAM ou SECURITY seuls ne donnent rien. Les deux ensemble donnent tout. » (La règle des deux ruches)
