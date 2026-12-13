# Testeur 2 : Luca, 24 ans, vendeur à Milan, CDD terminé

Cas tapé : 17.000 € bruts par an, 40 semaines, 24 ans, sur la page « NASpI a fine contratto a termine ».
Sa question : « Mon contrat est fini. J'y ai droit ? Combien par mois, combien de temps, et je fais quoi ? »

## 1. Concept

**Après 5 secondes.** « C'est une page qui me dit si j'ai le chômage après un CDD, avec un calculateur. » Le titre reprend mot pour mot le résultat Google. La première phrase répond tout de suite : « A fine contratto a termine la NASpI spetta ». Il est rassuré.

**Après 2 minutes.** « Je toucherai environ 978 € nets par mois pendant 4 mois et 20 jours, du 21/12/2026 au 09/05/2027, et je dois faire la demande à l'INPS. » C'est exact par rapport à ce que la page affiche.

- **Clair ?** Oui, dès le premier écran.
- **Pour qui ?** Pour lui, sans ambiguïté : le CDD est dans le titre.
- **Bénéfice concret :** une durée, une date de fin et un montant net estimé, sans inscription visible.
- **Le manque :** le premier écran promet seulement « quanti giorni ti spettano e fino a quando ». Il ne dit pas que le montant en euros est calculé plus bas. Or c'est ce que Luca veut en premier.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel, non pour le détail du résultat.** Le droit et la durée sont compris par tous. Ça décroche à trois endroits :

1. La liste de résultats : le montant mensuel s'appelle « 75% della retribuzione media ». C'est la formule, pas le nom de ce qu'il reçoit.
2. La ligne « Poi cala del 3% al mese, a partire dal / non scatta » : la phrase ne se lit pas.
3. « Bonus fiscali stimati (pagati a parte) 723 € » : quel bonus, payé par qui, quand ? Rien ne le dit à l'écran.

## 3. Parcours écran par écran

### Son cas

| Écran | Compris | Coince |
|---|---|---|
| `04-…-17000-1` | Il y a droit. « Durata della NASpI 4 mesi e 20 giorni » est visible tout en haut. « Il risultato si aggiorna a ogni modifica » : pas de bouton à chercher. | Aucun euro affiché. Il hésite sur « Retribuzione lorda annua (RAL) » : il n'a travaillé que 40 semaines, doit-il mettre le salaire d'une année entière ou ce qu'il a vraiment touché ? « La cifra è » est une étiquette bizarre, posée après le montant. |
| `04-…-suite1` | Âge et date simples. Gros résultat, avec dates de début et de fin. | « Ultimo giorno di lavoro » contient 13/12/2026 alors qu'il n'a rien tapé là : s'il ne le voit pas, toutes ses dates sont fausses. « Da 55 anni il taglio parte dall'8° mese » : quel « taglio » ? Il a 24 ans, ça ne le concerne pas. « Settimane già indennizzate » : il comprend à peu près grâce à l'aide, et laisse vide. |
| `04-…-suite2` | « Netto stimato del primo mese 978,19 € » : voilà ce qu'il cherchait. « Totale netto stimato 4.565 € » : utile. | Neuf chiffres de même taille à la suite. Le montant net arrive en troisième, sans mise en valeur ; ce sont les lignes « 75% della retribuzione media » et « Totale netto stimato » qui sont en gras. « Durata 140 giorni » répète ce qui est juste au-dessus. « Poi cala… / non scatta » et les 723 € restent obscurs. |
| `04-…-suite3` | « Passo successivo: Fai domanda all'INPS entro 68 giorni dalla fine del lavoro. » C'est la bonne information. | Pas de date limite calculée, alors que le site a son dernier jour. Aucun lien visible dans l'encadré pour savoir comment faire la demande. Plus haut on lui parlait de l'8e jour, ici de 68 jours : lequel est le bon ? |
| `04-…-suite4` | « compreso il mancato rinnovo » : c'est son cas, il est confirmé dans son droit. | Titre « la scadenza è involontaria » : langage de juriste. Le paragraphe redit en grande partie celui de l'écran précédent. Il commence à zapper. |
| `04-…-suite5` et `suite6` | La ligne « 40 » donne « 140 » et « 4,7 » : cohérent avec son résultat. L'exemple « 60 settimane… di cui 20 » explique bien les contrats en série. | « 4,7 » mois ici, « 4 mesi e 20 giorni » en haut : même chose, mais il doit convertir. Le lien « Calcola la durata partendo dalle tue settimane » propose ce qu'il vient de faire. |
| `04-…-replis-1` et `replis-suite1` | Deux choix seulement dans la liste. | « Media mensile INPS » : il ne sait pas ce que c'est ni où la trouver. Pas de choix « par mois », alors qu'il connaît surtout sa paie mensuelle. |
| `04-…-replis-suite2` | Identique à l'écran fermé. | Mêmes remarques. |
| `04-…-replis-suite3` | Les périodes mois par mois sont claires, et la note sous le tableau explique le dernier mois. | Le tableau est coupé à droite : on lit « L », « 1.061 », « 707 ». La colonne des euros, la seule qui l'intéresse, est tronquée ; la colonne « Coefficiente », à 100,0% partout, prend la place. |

### Menu

| Écran | Compris | Coince |
|---|---|---|
| `02-menu-1` | Rubriques lisibles. Il retrouve sa page et repère « Domanda NASpI », « Mi spetta la NASpI? ». | Presque tous les libellés commencent par « NASpI » : il faut lire jusqu'au bout. « Contributi figurativi », « Massimale » : inconnus. |
| `02-menu-suite1` | « NASpI e lavoro part-time », « NASpI e lavoro occasionale » : utile s'il trouve un petit boulot. | « NASpI con 1.400 € » : 1.400 € de salaire ou de NASpI ? Net ou brut ? |

### Accueil

| Écran | Compris | Coince |
|---|---|---|
| `01-accueil-1` | « Quanto prendi di NASpI nel 2026, e per quanto tempo? » : meilleure phrase du site, directe. | Champs déjà remplis (28.000, 156, 40) sans avertissement à cet endroit. Pas de résultat visible en haut, contrairement à la page CDD. |
| `01-accueil-suite1` | L'encadré jaune « non è il tuo risultato » est très clair. Ici le gros chiffre est en euros, avec net et durée dessous : parfait. | L'avertissement n'arrive qu'après les champs. |
| `01-accueil-suite2`, `suite3` | Définition simple de la NASpI. Plafond et 68 jours bien visibles. | « 75% fino alla soglia + 25% dell'eccedenza » : charabia pour lui. |
| `01-accueil-suite4`, `suite5` | « 13 settimane – Contributi minimi in 4 anni » : il est à 40, donc tranquille. Les liens par thème sont pratiques. | Même liste que le menu. |
| `01-accueil-suite6` à `suite8` | L'exemple à 1.400 € (1.050 €) est proche de son cas. | Beaucoup de texte et de chiffres. Il ne lit plus. |
| `01-accueil-suite9` | « una RAL di 30.000 € diventa una media di 2.498,08 € » explique enfin pourquoi sa moyenne n'est pas 17.000 divisé par 12. | Explication absente des écrans vus de sa page CDD, où il voit « 1.415,58 € » sans comprendre. |
| `01-accueil-suite10` à `suite12` | « alla metà delle settimane » : la règle la plus simple du site, en une ligne. Lien vers la page CDD. | Il a déjà quitté la page depuis longtemps. |
| `01-accueil-replis-1` à `replis-suite3` | On voit la baisse à partir du 6e mois (97,0%). | Même tableau coupé à droite que sur la page CDD. |

## 4. Les fonctions

| Fonction | Trouvée ? | Comprise ? | Utile ? | Évidence |
|---|---|---|---|---|
| Savoir s'il y a droit | Oui, première phrase | Oui | Très | 5/5 |
| Calcul de la durée et date de fin | Oui, en haut et en grand | Oui | Très | 5/5 |
| Montant par mois | Oui, après deux défilements | À moitié : il faut deviner que « 75% della retribuzione media » est la NASpI brute | Très | 3/5 |
| Champs à remplir | Oui | Doute sur la RAL et la date préremplie | Oui | 3,5/5 |
| Choix « La cifra è » | Vu | « Media mensile INPS » non compris | Peu pour lui | 2/5 |
| Calendrier mois par mois | Oui, replié | Oui, mais montants coupés | Moyen | 2,5/5 |
| Étape suivante (demande INPS) | Oui | Oui, sans date ni chemin | Très | 3/5 |
| Tableau des semaines | Oui | Oui | Moyen, il a déjà son résultat | 4/5 |
| Menu | Oui | Oui | Oui | 4/5 |

## 5. Enchaînement et navigation

- L'enchaînement Google → titre → phrase de réponse → calculateur est très bon. Il tombe directement sur sa situation.
- À l'intérieur du résultat, l'ordre suit le calcul (moyenne, 75%, net) et non ses questions (combien net, jusqu'à quand, quoi faire).
- Après le résultat, la suite logique est « comment je fais la demande ». Une page « Domanda NASpI » existe dans le menu, mais l'encadré « Passo successivo » n'y mène pas visiblement.
- La page CDD met la durée en avant, l'accueil met les euros en avant. Le même outil donne deux gros chiffres différents selon la page : surprenant s'il passe de l'une à l'autre.
- Le fil « Home / NASpI a fine contratto a termine » et le menu suffisent pour se repérer.

## 6. Difficultés classées

1. **Le montant en euros n'est pas sur le premier écran** (`04-…-1`, `suite2`). Il voit seulement la durée et croit un instant que la page ne calcule pas l'argent.
   Recommandation : ajouter le net dans le bandeau du haut et sous le gros résultat.
   Texte : « **Circa 978 € netti al mese per 4 mesi e 20 giorni** ». Introduction : « Inserisci la retribuzione annua e le settimane di contributi: vedi quanto prendi al mese e fino a quando. »

2. **Le montant de la NASpI porte le nom d'une formule** (`04-…-suite2`). « 75% della retribuzione media » ne lui dit pas que c'est ce que l'INPS verse.
   Texte : « **NASpI lorda al mese** (75% della tua media) ». Mettre le net en gras et en premier, et retirer la seconde ligne « Durata ».

3. **L'étape suivante reste vague** (`04-…-suite3`). Pas de date, pas de lien, et confusion entre 8e jour et 68 jours.
   Texte : « **Passo successivo:** fai domanda all'INPS **entro il 19/02/2027** (68 giorni). Se la fai entro l'8° giorno, la NASpI parte dal 21/12/2026; se la fai dopo, parte più tardi. Come fare domanda → »

4. **Calendrier coupé à droite** (`04-…-replis-suite3`). Les euros sont tronqués.
   Recommandation : sur téléphone, retirer « Coefficiente » ou passer en fiches, comme les autres tableaux du site : « Mese 1 · dal 21/12/2026 al 19/01/2027 · 1.061,69 € lordi ».

5. **Doute sur la RAL pour qui n'a pas travaillé toute l'année** (`04-…-1`). S'il tape ce qu'il a réellement touché en 40 semaines, son résultat sera trop bas, et rien ne l'avertit.
   Texte d'aide : « Lo stipendio lordo di un anno intero, tredicesima compresa, anche se hai lavorato meno di 12 mesi. »

6. **« Poi cala del 3% al mese, a partire dal / non scatta »** (`04-…-suite2`). Phrase cassée, alors que c'est une bonne nouvelle pour lui.
   Texte : « **Riduzione del 3% al mese:** nessuna, la tua NASpI finisce prima del 6° mese. »

7. **« Bonus fiscali stimati (pagati a parte) 723 € »** (`04-…-suite2`). Il ne sait pas s'il doit les ajouter, les demander, ni qui les paie.
   Recommandation : une ligne sous le chiffre disant quel bonus, qui le verse, quand, et qu'il n'est pas compris dans les 4.565 €. Sinon, sortir la ligne du résultat principal.

8. **Date du dernier jour déjà remplie** (`04-…-suite1`). Il peut la croire neutre et garder de fausses dates de début et de fin.
   Texte d'aide : « Abbiamo messo la data di oggi: cambiala con il tuo ultimo giorno. »

## 7. À garder

- La première phrase, qui répond avant tout calcul : « A fine contratto a termine la NASpI spetta ».
- Le titre identique au résultat Google.
- Le résultat rappelé au-dessus des champs, sans bouton « calculer ».
- Les dates exactes : « 140 giorni, dal 21/12/2026 al 09/05/2027 ».
- L'affichage du net en plus du brut, avec la limite du calcul écrite dessous.
- L'encadré jaune « non è il tuo risultato » de l'accueil.
- L'aide « Un anno pieno vale 52 settimane ».
- Les tableaux en fiches, lisibles sur téléphone, et l'exemple des contrats en série.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

**Pourquoi.** Clarté 8 : il sait dès le premier écran ce que fait la page et qu'elle est pour lui. Facilité 7 : la durée est immédiate, mais il doit descendre et décoder la liste pour trouver son montant, avec un doute sur la RAL. Utilité 8 : droit, durée, dates et net estimé sont là pour son cas ; il manque la date limite et le chemin pour faire la demande.
