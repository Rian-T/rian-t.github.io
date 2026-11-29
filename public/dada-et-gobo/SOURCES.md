# Dada et Gobo, sources et méthode

Page : https://rian-t.github.io/dada-et-gobo/
Dernière vérification des chiffres : 29 novembre 2026.

Ce fichier liste d'où vient chaque chiffre affiché, ce qui est mesuré, ce qui est estimé par nous, et les limites connues.

## Onglet « Les data »

Figures découpées telles quelles dans les rapports d'origine.

| # | Figure | Source primaire |
|---|---|---|
| 1 | Consommation des data centers en France, trajectoires 2035 | RTE, Bilan prévisionnel 2025, volet consommation, fig. 2.10 (déc. 2025) https://assets.rte-france.com/prod/public/2025-12/2025-12-23-bilan-previsionnel-2025-consommation.pdf |
| 2 | 14 GW de réseau réservés pour des data centers | RTE, Bilan électrique 2025, principaux résultats, p. 7 (fév. 2026) https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf |
| 3 | Répartition du calcul pré-entraînement / RL / inférence | SemiAnalysis (oct. 2026), estimation d'analyste, source payante |
| 4 | R&D contre entraînement final | Epoch AI, Gradient Updates (2026), CC-BY |
| 5 | Croissance du calcul d'OpenAI | Epoch AI, data insight « OpenAI compute spend » (2026), CC-BY |
| 6 | OpenAI 0,2 GW en 2023, 1,9 GW fin 2025 | OpenAI, repris par Epoch AI (2026) |
| 7-9 | Énergie, CO2, eau d'une requête Gemini et périmètre de mesure | Google, « Measuring the environmental impact of delivering AI at Google scale », arXiv 2508.15734 (août 2025) |
| 10 | ACV de Mistral Large 2 | Mistral AI avec Carbone 4 et l'ADEME (juil. 2025) |
| 11 | 2 274 kg CO2e pour une carte HGX B200 | NVIDIA, Product Carbon Footprint Summary HGX B200 (2025) |
| 12 | Intensité carbone du calcul par génération de TPU | Schneider et al. (Google), arXiv 2502.01671 (fév. 2025) |

Les figures 7 à 12 datent de 2025, faute d'équivalent 2026 publié. À présenter comme tel.

## Onglet « La situation en 2026 »

**Liste des projets.** 91 projets recensés (90 actifs, 1 abandonné), dont 17 contestés et 2 bloqués, à partir de la presse, des annonces des porteurs, des avis de l'autorité environnementale (MRAe), des décisions CNDP, des dossiers d'enquête publique, du recensement The Heron Collective / Catapulte pour Challenges (juin 2026) et de l'Observatoire GridReadiness (nov. 2026) https://gridreadiness.com/blog/observatoire-contestations-data-center-france.html. Fichier : `mock_data.json`, clé `projets`, chaque projet porte ses liens dans `links`.

GridReadiness est une source secondaire qui compile la presse locale. Les chiffres qui ne reposent que sur elle (Rantigny 300 MW, Trappes 300 MW, Villargondran, Tigery, Lachelle, Lannemezan, Le Bourget) sont à vérifier avant d'être cités à l'antenne.

**Puissance.** Celle annoncée « à terme » quand elle est publique. Une trentaine de projets publient un chiffre. Total 9,3 GW. OpCore Montereau (700 MW) est une pré-réservation RTE, pas un chiffre du porteur. Alixan : plus de 60 MW à terme, 40 MW au départ. Toutes les capacités annoncées ne verront pas le jour.

**Emprises au zoom fort.** Quatre projets ont un périmètre public, tracé d'après le PLU ou PLUi de la commune :

- Campus IA, Fouju : zone AUx du PLU (ex-ZAC des Bordes), environ 70 ha d'après le dossier de concertation PLU https://lafibre.info/images/datacenter/202509_plu_fouju_dossier_concertation_campus_ia.pdf
- Google, Étrechet (Parc d'Ozans) : zone 1AUy1 du PLUi, 345 ha, dont 195 ha achetés par Google.
- SoftBank et Sesterce, Le Bosquel : zone AUf du PLUi, 47 ha.
- Data4, Escaudain : zone AU2Ee du PLUi, périmètre probable.

Les projets sans parcelle publiée (SoftBank Dunkerque, Data4 E-Valley, OpCore Montereau, Nebius Béthune) restent un point avec la mention « parcelle non publiée ».

**Statuts et contestations, avec liens presse et décisions de justice.**

- Alixan (Sesterce) : permis suspendu en référé, TA de Grenoble, ordonnance n° 2605946 du 10/07/2026 https://grenoble.tribunal-administratif.fr/content/download/240702/document/2605946_Datacenter.pdf ; pourvoi annoncé le 27/07, pas de décision du Conseil d'État au 29/11/2026
- Le Bourget (Segro) : retrait du permis confirmé en référé (pas au fond) par le TA de Montreuil, ordonnance n° 2615465 du 28/07/2026 https://montreuil.tribunal-administratif.fr/Media/mediatheque-ta-montreuil/documents/docs-2026/ordonnance-jr-n-2615465
- Le Bosquel (Fluidstack) : abandon, Bloomberg 18/03/2026 https://www.bloomberg.com/news/articles/2026-03-18/fluidstack-drops-out-of-marquee-10-billion-ai-project-in-france
- Fouju : permis phase 1 du 28/08/2026, calendrier officiel https://www.briedesrivieresetchateaux.fr/wp-content/uploads/2026/09/Calendrier_du_projet_Campus_IA_.pdf ; recours annoncé par Stop Campus IA, Actu-Environnement 13/10/2026 https://www.actu-environnement.com/ae/news/recours-datacenter-campus-ia-fouju-48656.php4 ; FNE Île-de-France https://fne-idf.fr/communique-presse/dossier-de-presse-point-avec-la-presse-sur-les-actions-en-justice-du-collectif ; Sénat, question écrite 08929 https://www.senat.fr/questions/base/2026/qSEQ260508929.html
- Étrechet : décision CNDP 2026/37 https://www.debatpublic.fr/sites/default/files/2026-04/DECISION_2026_37_CENTRE%20DE%20DONNEES%20GOOGLE%20RTE_1%20Sign%C3%A9%20MP.pdf ; scénario réduit et nouveau maire, Next 05/11/2026 https://next.ink/265780/ ; Next https://next.ink/256650/ ; Sud Radio https://www.sudradio.fr/societe/la-fronde-sorganise-contre-le-projet-de-centre-de-donnees-google-pres-de-chateauroux
- Petit-Landau : Reporterre https://reporterre.net/IA-pas-moyen-ils-refusent-le-geant-data-center-de-Microsoft-en-Alsace ; MRAe Grand Est https://dcmag.fr/wp-content/uploads/2026/03/20260319-cp-mrae-grand-est.pdf
- Le Bosquel (SoftBank, Sesterce) : concertation CNDP du 02/11 au 18/12/2026, décision 2026/77 https://www.debatpublic.fr/sites/default/files/2026-09/DECISION_2026_77_LE%20BOSQUEL%20AI%20FACTORY_1%20Sign%C3%A9%20MP.pdf
- Bouchain : 400 MW, EDF 30/05/2026 https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases/edf-selects-softbank-group-as-preferred-bidder-for-the-development-of-a-large-scale-data-center-at-its-bouchain-site
- Réau (Verne, Ardian) : 500 MW, Data Centre Magazine https://datacentremagazine.com/news/ardian-and-verne-plan-500mw-ai-data-centre-hub-in-5bn-deal
- Rantigny : Reporterre https://reporterre.net/Dans-l-Oise-l-opposition-grandit-contre-un-projet-de-data-centers-On-a-investi-dans-une
- Marseille : Localtis https://www.banquedesterritoires.fr/datacenters-et-impact-environnemental-la-contestation-sancre-marseille ; Le nuage était sous nos pieds https://lenuageetaitsousnospieds.org/

Le recensement des contestations est partiel : le collectif marseillais en compte une quinzaine.

## Onglet « Plan Prométhée »

Opération Prométhée, Claret-Trentelivres, Doan, Roucher, Storchan, Le Grand Continent, 8 juillet 2026.
https://legrandcontinent.eu/fr/2026/07/08/operation-promethee-la-france-peut-gagner-la-course-a-lia-quel-en-se

- **Repris tels quels :**
  - 2, 7 et 12 GW de charge IT en 2027, 2028 et 2029 ;
  - 20, 71 et 121 TWh, PUE inclus ;
  - 170, 229 et 310 Md$ par an, soit environ 700 Md$ cumulés ;
  - 4,5, 6 et 8 % du PIB ;
  - 1 700 personnes, l'État à 25 % du capital ;
  - 5 sites de plus de 700 MW, sans localisation.
- **Suite :** « Le prix de l'indépendance à l'âge de l'IA », 15/09/2026, environ 620 Md€ dont 130 Md€ publics https://legrandcontinent.eu/fr/2026/09/15/le-prix-de-lindependance-a-lage-de-lia/
- **Estimés par nous :** puces et CO2e, avec les mêmes hypothèses que notre plan. Le texte ne donne pas de nombre de puces.
- **Limite de comparaison :** les GW de Prométhée sont de la charge IT, nos GW sont une pointe de modèle. La comparaison en TWh est la plus juste.

## Onglet « Un plan alternatif »

### Formules

```
tokens par an      = actifs × tokens par actif et par jour × 365
énergie inférence  = tokens par an × (part rapide × E_rapide + part frontière × E_frontière)
pointe inférence   = moyenne × 2,06
entraînement       = labos × 2,5 TWh × (52,14 / semaines entre deux modèles)
puces              = pointe totale × 550 000 par GW
CO2e               = TWh × intensité + puces × 280 kg / durée de vie
```

### Paramètres

| Paramètre | Valeur | Source et statut |
|---|---|---|
| Actifs | 30,9 millions | INSEE, recensement 2023, 15-64 ans actifs |
| E_rapide | 0,54 Wh par million de tokens | DeepSeek V4.1 Flash sur GB200, meilleur point mesuré par InferenceX (SemiAnalysis, 13/11/2026), mesure GPU × 1,7 pour le serveur complet |
| E_frontière | 17 Wh par million de tokens (13 sur GB300, 34 sur B200) | Kimi K3.1 Pro, mêmes conditions (InferenceX, 10-13/11/2026). **Corrigé le 29/11/2026 :** la valeur par défaut était 50 Wh, tirée d'une ancienne mesure de Kimi K3 à interactivité élevée, incohérente avec E_rapide |
| Facteur serveur complet | × 1,7 | Ordre de grandeur tiré des chiffres de Google (rapport Gemini 2025), à affiner |
| Pointe / moyenne | 2,06 | Hypothèse, heure la plus chargée de l'année |
| Énergie d'une génération de modèle frontière | 2,5 TWh (2 à 3,5) | Estimation : OpenAI ~3-4 GW en moyenne 2026, 50-60 % en R&D (SemiAnalysis), ~7 sorties par an |
| Rythme actuel | une sortie majeure toutes les 6 semaines | Anthropic et OpenAI en 2026. Anthropic, S-1/A du 02/11/2026 : 74 % du calcul des neuf premiers mois 2026 pour entraînement, recherche et gratuit, 26 % pour l'inférence payante |
| Puces par GW | 550 000 | Ordre de grandeur Blackwell. xAI vise 1,44 M GPU en service avec une centrale de 1,2 GW en construction (Tom's Hardware, 25/09/2026) |
| Fabrication | 280 kg CO2e par GPU | NVIDIA, PCF HGX B200 (2 274 kg / 8 GPU, carte seule). Plancher : serveurs, réseau, bâtiments non comptés |
| Intensité électrique | 30,2 g CO2e/kWh (marginal : 350 g) | RTE, cycle de vie, 2024. Le bilan 2025 donne 29,0 g, écart négligeable |
| Consommation électrique française | 451 TWh | RTE, bilan 2025, corrigée des aléas météo (446,2 TWh bruts) |
| Projets 2026 (repère des barres) | 9,3 GW à 70 % de charge | Notre recensement |

### Données de la carte

- Bassins hydrographiques : Sandre.
- Départements et populations : Etalab, INSEE.
- Restrictions d'eau 2017-2025 : VigiEau.
- Postes 225 et 400 kV : RTE, 16/06/2026.
- Réseaux de chaleur : France Chaleur Urbaine (API, nov. 2026).
- Fond de carte : Plan IGN (Géoplateforme). Parcelles agricoles : RPG 2025, IGN.

## Chiffres à citer avec précaution à l'oral

- RTE, bilan du 1er semestre 2026 : les 33 GW sont tous les consommateurs ayant contractualisé un accès au réseau, dont 72 % de data centers, soit environ 24 GW. Les 51 TWh sont un solde exportateur net. https://assets.rte-france.com/prod/public/2026-07/2026-07-16-bilan-semestre1.pdf
- Empreinte carbone : 8,3 t CO2e par habitant en 2025 (SDES, 13/10/2026), la série 2024 a été révisée. https://www.statistiques.developpement-durable.gouv.fr/lempreinte-carbone-de-la-france-de-1990-2025
- Epoch AI : le doublement en environ 9 mois porte sur la nouvelle capacité ajoutée chaque année, pas sur la capacité totale. OpenAI ×3 par an dans le texte (×3,5 sur le graphique), Anthropic ×4. https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth
- OpenAI « 10 GW » (avril 2026) : capacité contractée, pas en service.
- NVIDIA n'a publié aucune fiche carbone B300 ou GB300, seul le HGX B200 existe.

## Ce qui reste fragile

- La part du modèle rapide (95 % par défaut) est un choix, pas une mesure. C'est le réglage qui pèse le plus.
- 500 millions de tokens par actif et par jour correspond à un usage d'agents en continu. C'est un scénario haut.
- L'énergie d'une génération de modèle est une estimation indirecte.
- Les mesures InferenceX portent sur des traces d'agents de code avec beaucoup de cache. D'autres usages consomment plus par token.
