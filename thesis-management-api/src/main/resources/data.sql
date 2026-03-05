

/* *
 * This file is used to initialize the database with sample data for testing and development purposes.
 */
 /* 15 USERS */
INSERT INTO users (id, first_name, last_name, email, role) VALUES
(1, 'Rachid', 'Eljouhri', 'rachid@email.com', 'DOCTORANT'),
(2, 'Ali', 'Benali', 'ali@email.com', 'DOCTORANT'),
(3, 'Sara', 'Amrani', 'sara@email.com', 'DOCTORANT'),
(4, 'Youssef', 'Khalil', 'youssef@email.com', 'DOCTORANT'),
(5, 'Lina', 'Haddad', 'lina@email.com', 'DOCTORANT'),

(6, 'John', 'Smith', 'smith@email.com', 'SUPERVISOR'),
(7, 'Marie', 'Dupont', 'dupont@email.com', 'SUPERVISOR'),
(8, 'Ahmed', 'Bennani', 'ahmed@email.com', 'SUPERVISOR'),
(9, 'Sophie', 'Martin', 'sophie@email.com', 'SUPERVISOR'),
(10, 'David', 'Wilson', 'david@email.com', 'SUPERVISOR'),

(11, 'Admin', 'One', 'admin1@email.com', 'ADMIN'),
(12, 'Admin', 'Two', 'admin2@email.com', 'ADMIN'),
(13, 'Admin', 'Three', 'admin3@email.com', 'ADMIN'),
(14, 'Admin', 'Four', 'admin4@email.com', 'ADMIN'),
(15, 'Admin', 'Five', 'admin5@email.com', 'ADMIN');



/* 20 THESES */
INSERT INTO theses (id, title, start_date, expected_defense_date, status, student_id, supervisor_id) VALUES
(1, 'AI in Healthcare', '2024-10-01', '2027-10-01', 'IN_PROGRESS', 1, 6),
(2, 'Machine Learning in Finance', '2023-10-01', '2026-10-01', 'IN_PROGRESS', 2, 7),
(3, 'Cybersecurity with AI', '2022-10-01', '2025-10-01', 'DEFENDED', 3, 8),
(4, 'Deep Learning for Vision', '2024-09-01', '2027-09-01', 'IN_PROGRESS', 4, 9),
(5, 'NLP for Healthcare', '2023-09-01', '2026-09-01', 'IN_PROGRESS', 5, 10),

(6, 'Robotics and AI', '2024-01-01', '2027-01-01', 'IN_PROGRESS', 1, 7),
(7, 'AI in Autonomous Vehicles', '2023-01-01', '2026-01-01', 'IN_PROGRESS', 2, 8),
(8, 'AI for Smart Cities', '2022-01-01', '2025-01-01', 'DEFENDED', 3, 9),
(9, 'Reinforcement Learning', '2024-02-01', '2027-02-01', 'IN_PROGRESS',  4, 10),
(10, 'Graph Neural Networks', '2023-02-01', '2026-02-01', 'IN_PROGRESS', 5, 6),

(11, 'AI in Medicine', '2024-03-01', '2027-03-01', 'IN_PROGRESS',  1, 8),
(12, 'Cloud Computing AI', '2023-03-01', '2026-03-01', 'IN_PROGRESS',  2, 9),
(13, 'AI and Big Data', '2022-03-01', '2025-03-01', 'DEFENDED',  3, 10),
(14, 'AI and IoT', '2024-04-01', '2027-04-01', 'IN_PROGRESS', 1,  6),
(15, 'AI for Security', '2023-04-01', '2026-04-01', 'IN_PROGRESS', 2,  7),

(16, 'AI in Education', '2024-05-01', '2027-05-01', 'IN_PROGRESS',  1, 9),
(17, 'AI in Energy', '2023-05-01', '2026-05-01', 'IN_PROGRESS',  2, 10),
(18, 'AI Optimization', '2022-05-01', '2025-05-01', 'DEFENDED',  3, 6),
(19, 'AI and Blockchain', '2024-06-01', '2027-06-01', 'IN_PROGRESS', 1,  7),
(20, 'AI and Cloud Security', '2023-06-01', '2026-06-01', 'IN_PROGRESS',  5, 8);

/* ============================
   COMMITTEES
============================ */

INSERT INTO committees (id, thesis_id, created_date) VALUES
(1, 1, '2024-10-10'),
(2, 2, '2023-10-10'),
(3, 3, '2022-10-10'),
(4, 4, '2024-09-10'),
(5, 5, '2023-09-10'),
(6, 6, '2024-01-10'),
(7, 7, '2023-01-10'),
(8, 8, '2022-01-10'),
(9, 9, '2024-02-10'),
(10, 10, '2023-02-10');


/* ============================
   COMMITTEE MEMBERS
============================ */

INSERT INTO committee_members (committee_id, user_id, year, role) VALUES

-- committee 1
(1,6,2024,'PRESIDENT'),
(1,7,2024,'MEMBER'),
(1,8,2024,'REPORTER'),

-- committee 2
(2,7,2023,'PRESIDENT'),
(2,8,2023,'MEMBER'),
(2,9,2023,'REPORTER'),

-- committee 3
(3,8,2022,'PRESIDENT'),
(3,9,2022,'MEMBER'),
(3,10,2022,'REPORTER'),

-- committee 4
(4,9,2024,'PRESIDENT'),
(4,10,2024,'MEMBER'),
(4,6,2024,'REPORTER'),

-- committee 5
(5,10,2023,'PRESIDENT'),
(5,6,2023,'MEMBER'),
(5,7,2023,'REPORTER');


/* ============================
   COMMITTEE MEETINGS
============================ */

INSERT INTO committee_meetings
(id, committee_id, meeting_date, remarks, decision, report_content)
VALUES

(1,1,'2025-03-10',
'Presentation des resultats preliminaires sur les reseaux neuronaux appliques a analyse images medicales.',
'Le comite encourage poursuite du travail et recommande publication conference internationale.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : AI in Healthcare
Date reunion : 2025-03-10

2 Avancement scientifique
Doctorant presente premiers resultats utilisation reseaux neuronaux pour analyse images medicales.

3 Points positifs
Bonne maitrise deep learning
Resultats preliminaires prometteurs

4 Points a ameliorer
Augmenter taille dataset
Tester plusieurs architectures CNN

5 Recommandations du comite
Soumettre article conference internationale

6 Decision
Avis favorable poursuite travaux'),

(2,1,'2026-03-15',
'Discussion integration modeles dans environnement hospitalier.',
'Le comite valide avancement et demande evaluation dataset plus large.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : AI in Healthcare
Date reunion : 2026-03-15

2 Avancement scientifique
Integration modeles IA environnement hospitalier simulation.

3 Points positifs
Resultats reproductibles
Architecture modele stable

4 Points a ameliorer
Evaluation dataset plus large

5 Recommandations
Publier article journal scientifique

6 Decision
Poursuite travaux validee'),

(3,2,'2024-04-10',
'Presentation modeles prediction marche financier.',
'Le comite recommande ameliorer robustesse modele face donnees bruitees.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Machine Learning Finance
Date reunion : 2024-04-10

2 Avancement scientifique
Developpement modeles prediction marche financier.

3 Points positifs
Bonne performance modele base random forest

4 Points a ameliorer
Robustesse face volatilite marche

5 Recommandations
Tester modele deep learning

6 Decision
Travaux satisfaisants'),

(4,3,'2024-02-20',
'Analyse finale travaux cybersuite basee IA.',
'Le comite valide soutenance.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Cybersecurity AI
Date reunion : 2024-02-20

2 Avancement scientifique
Systeme detection intrusion base machine learning.

3 Points positifs
Contribution scientifique solide
Experiences reproductibles

4 Points a ameliorer
Documentation methodologie

5 Recommandations
Preparation soutenance

6 Decision
Avis favorable soutenance'),

(5,4,'2025-06-01',
'Presentation experiences vision ordinateur.',
'Le comite recommande ameliorer performance dataset complexe.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Deep Learning Vision
Date reunion : 2025-06-01

2 Avancement scientifique
Experiences detection objet deep learning.

3 Points positifs
Architecture CNN performante

4 Points a ameliorer
Optimisation hyperparametres

5 Recommandations
Augmenter taille dataset

6 Decision
Poursuite recherche'),

(6,5,'2025-05-20',
'Presentation systeme NLP dossiers medicaux.',
'Le comite recommande collaboration laboratoire hospitalier.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : NLP Healthcare
Date reunion : 2025-05-20

2 Avancement scientifique
Extraction information dossiers medicaux.

3 Points positifs
Bonne performance modele BERT

4 Points a ameliorer
Validation clinique

5 Recommandations
Collaboration hopital

6 Decision
Projet prometteur'),

(7,6,'2026-04-10',
'Discussion algorithmes navigation robots autonomes.',
'Le comite valide methodologie.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Robotics AI
Date reunion : 2026-04-10

2 Avancement scientifique
Algorithme navigation robot autonome.

3 Points positifs
Simulation stable

4 Points a ameliorer
Tests environnement reel

5 Recommandations
Experimentation robot physique

6 Decision
Validation methodologie'),

(8,7,'2026-05-01',
'Presentation simulation vehicules autonomes.',
'Le comite recommande environnements simulation plus complexes.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Autonomous Vehicles
Date reunion : 2026-05-01

2 Avancement scientifique
Simulation conduite autonome.

3 Points positifs
Modele decision robuste

4 Points a ameliorer
Tests scenarios trafic dense

5 Recommandations
Simulation ville intelligente

6 Decision
Travaux encourageants'),

(9,8,'2024-01-15',
'Analyse finale travaux smart cities.',
'Le comite valide soutenance.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Smart Cities AI
Date reunion : 2024-01-15

2 Avancement scientifique
Optimisation energie ville intelligente.

3 Points positifs
Approche innovante

4 Points a ameliorer
Evaluation grande echelle

5 Recommandations
Publication journal

6 Decision
Soutenance validee'),

(10,9,'2026-06-01',
'Presentation travaux reinforcement learning.',
'Le comite demande comparaison autres approches.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Reinforcement Learning
Date reunion : 2026-06-01

2 Avancement scientifique
Algorithme RL apprentissage politique.

3 Points positifs
Experiences bien structurees

4 Points a ameliorer
Comparaison algorithmes

5 Recommandations
Benchmark public

6 Decision
Projet avance correctement'),

(11,10,'2026-07-10',
'Presentation modele GNN analyse graphes.',
'Le comite recommande publication.',
'RAPPORT COMITE SUIVI

1 Informations generales
These : Graph Neural Networks
Date reunion : 2026-07-10

2 Avancement scientifique
Modele GNN analyse graphes complexes.

3 Points positifs
Resultats solides

4 Points a ameliorer
Optimisation calcul

5 Recommandations
Soumission conference internationale

6 Decision
Travaux scientifiquement pertinents');



/* ============================
   MEETING ATTENDANCES
============================ */

INSERT INTO meeting_attendances (meeting_id, user_id, present) VALUES

(1,6,true),
(1,7,true),
(1,8,true),

(2,6,true),
(2,7,true),
(2,8,true),

(3,7,true),
(3,8,true),
(3,9,true),

(4,8,true),
(4,9,true),
(4,10,true),

(5,9,true),
(5,10,true),
(5,6,true),

(6,10,true),
(6,6,true),
(6,7,true),

(7,7,true),
(7,8,true),
(7,9,true),

(8,8,true),
(8,9,true),
(8,10,true),

(9,9,true),
(9,10,true),
(9,6,true),

(10,6,true),
(10,7,true),
(10,8,true),

(11,7,true),
(11,8,true),
(11,9,true);