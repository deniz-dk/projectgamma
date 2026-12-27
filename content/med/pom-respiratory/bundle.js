/* Respiratory & ENT: Airways, gas exchange, lung disease & head and neck. Copied from MedNotes blocks/pom-respiratory by tools/import_mednotes.js. Do not edit here. */
(function () {
"use strict";
const BK = {weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}}; const B4 = BK;
// Week 6 (first half) · Structure, function and airflow: building the airway, lungs and neck; moving air (Feb 5 to 11, 2027)
BK.weeks.push({n:6, title:"Structure, Function & Airflow", blurb:"How the airways, lungs and neck are built, how air moves in and out, how lung function is measured, and how obstructive disease narrows the airways and is treated.", groups:[
{name:"1 · Building the airway, lungs and neck", lectures:[
{id:"r6-histo", title:"Histology of the Lungs and Airway", who:"Dr. Kwan", y:2, mins:20,
big:"Air runs down 23 generations of branching tubes: cartilage, glands and a mucus-and-cilia blanket line the conducting airways, while gas exchange happens only in the acinus, across a wall of type 1 pneumocyte, interstitium and capillary endothelium; each lung disease is a disease of one of these compartments (airway, airspace or alveolar wall).",
los:["Not to make you a pathologist (the lecturer's own first objective)","Provide a basic understanding of the normal histology of the lung and airway","Show how an understanding of basic histology relates to diseases of the lung"],
secs:[
{t:"The airway tree: conducting zone and acinus", lo:[2], y:"H", h:`
<p class="why">Every later idea (dead space, where asthma narrows, where emphysema destroys) depends on knowing which part of the tree only moves air and which part exchanges gas.</p>
<p>The airways are a <b>series of branching tubes, about 23 generations</b> long, and the pulmonary vessels follow a similar path:</p>
<ol class="steps"><li><b>Trachea</b></li>
<li><b>Bronchi</b>: main (primary), then lobar and segmental branches</li>
<li><b>Bronchioles</b>: down to the <b>terminal bronchioles</b>, the last purely conducting tubes</li>
<li><b>Respiratory bronchioles</b>, the first tubes with alveoli in their walls</li></ol>
<div class="cmp"><div><h5>Conducting airways</h5><ul><li>Trachea → bronchi → bronchioles → terminal bronchioles</li><li>Move, warm and clean air; <span class="k">no gas exchange</span> (the anatomic dead space)</li></ul></div><div><h5>Acinus ("terminal respiratory unit")</h5><ul><li><span class="k">Respiratory bronchiole + alveolar ducts + alveolar sacs</span></li><li>Every part of it has alveolar wall, so this is where gas exchange happens</li></ul></div></div>
<p>The scanning electron micrograph on the slides shows a small airway running through a sponge of alveoli, and at low power normal lung is mostly thin-walled air spaces.</p>
`},
{t:"Airway walls and the mucociliary blanket", lo:[2], y:"M", h:`
<p class="why">The wall layers explain what each disease changes: glands and goblet cells make the mucus of chronic bronchitis, smooth muscle narrows the airway in asthma, and cartilage is what keeps a bronchus but not a bronchiole open.</p>
<div class="cmp"><div><h5>Major airway (bronchus)</h5><ul><li>Ciliated epithelium on the surface</li><li>Submucosal <b>glands</b> beneath it</li><li>Plates of <b>cartilage</b> in the wall</li></ul></div><div><h5>Minor airway (bronchiole)</h5><ul><li>Folded epithelium with a ring of smooth muscle</li><li>No cartilage and no glands (terminal bronchioles contain no cartilage)</li></ul></div></div>
<p>The <b>muco-ciliary "blanket"</b>: <span class="k">goblet cells</span> (and the glands of the bronchi) secrete mucus that sits on top of the cilia. The mucus traps inhaled particles and microorganisms, and the cilia sweep it up toward the pharynx, so <span class="k">debris is kept from reaching the distal airways</span>.</p>
<p class="small">The slides show these layers as images only; the labels above describe what the pictures show.</p>
`},
{t:"The alveolar wall and its cells", lo:[2], y:"H", h:`
<p class="why">Questions on this lecture are mostly "which cell does what"; the same wall is where fibrosis, edema and pneumonia block gas exchange later in the block.</p>
<p>The <b>alveolar wall ("alveolar septa")</b> is the site of gas transfer, which occurs across the <b>alveolar-capillary membrane</b>, made of three layers:</p>
<ol class="steps"><li><b>Type 1 and type 2 pneumocytes</b> (the alveolar epithelium)</li>
<li><b>Interstitial tissue</b> (with interstitial cells)</li>
<li><b>Endothelial cells</b> of the capillary</li></ol>
<table class="tbl"><tr><th>Cell</th><th>What it looks like and does</th></tr>
<tr><td><b>Type 1 pneumocyte</b></td><td>Very thin cell that <span class="k">wraps the capillaries and lines most of the alveolar wall</span>: the main structural cell and the surface for diffusion</td></tr>
<tr><td><b>Type 2 pneumocyte</b></td><td>Plumper cell with microvilli that <span class="k">secretes surfactant</span> (see Ventilation)</td></tr>
<tr><td><b>Alveolar macrophage</b></td><td>Large rounded cell lying free in the air space that <span class="k">phagocytoses</span> inhaled particles; the acinus has no mucociliary blanket, so this is its clearance</td></tr></table>
`},
{t:"Airway disease: asthma and chronic bronchitis", lo:[3], y:"L", h:`
<p class="why">Both are "diseases of the airway": each changes the wall layers above, and the changes explain the obstruction you will measure on spirometry.</p>
<div class="cmp"><div><h5>Asthma</h5><ul><li>The airway wall thickens and encroaches on the lumen</li><li>Hypersecretion of mucus plugs what is left</li></ul></div><div><h5>Chronic bronchitis</h5><ul><li><b>Goblet cell hyperplasia</b> and <b>mucous gland hyperplasia</b></li><li><b>Squamous metaplasia</b> of the epithelium</li><li>Basement membrane thickening, scattered lymphocytes and macrophages</li><li>Thick mucus and pus fill the bronchioles</li></ul></div></div>
<p class="small">These slides are pictures with headings; the disease itself is taught in Obstructive Lung Disease.</p>
`},
{t:"Airspace and alveolar wall disease: pneumonia and fibrosis", lo:[3], y:"M", h:`
<p class="why">Telling "airspace full" from "wall thickened" is the histology behind consolidation on a chest X-ray versus a stiff, restricted lung.</p>
<table class="tbl"><tr><th>Compartment</th><th>Disease</th><th>What the slides show</th></tr>
<tr><td>Airspaces</td><td><b>Pneumonia</b></td><td><span class="k">Alveoli packed with neutrophils</span>; in lobar pneumonia a whole lobe is solid (consolidated) on the cut lung and white on the chest X-ray</td></tr>
<tr><td>Alveolar wall</td><td><b>Pulmonary fibrosis</b></td><td>Septa thickened by fibrous tissue, distorting the air spaces, beside normal thin-walled lung</td></tr></table>
<p>So the same three compartments organise lung disease: <b>airway</b> (asthma, chronic bronchitis), <b>airspace</b> (pneumonia), <b>alveolar wall</b> (fibrosis).</p>
`}],
rr:["About 23 generations of branching airways; pulmonary vessels follow the same path.","Conducting: trachea → bronchi → bronchioles → terminal bronchioles; no gas exchange (anatomic dead space).","Acinus (terminal respiratory unit) = respiratory bronchiole + alveolar ducts + alveolar sacs.","Bronchus: ciliated epithelium, glands, cartilage; bronchiole: smooth muscle, no cartilage, no glands.","Mucociliary blanket: goblet cells and glands make mucus, cilia sweep it up; keeps debris out of distal airways.","Alveolar-capillary membrane: pneumocytes (type 1 and 2), interstitium, endothelium.","Type 1 wraps capillaries (structure, diffusion); type 2 secretes surfactant; alveolar macrophages phagocytose.","Asthma: thick wall + mucus; chronic bronchitis: goblet and gland hyperplasia, squamous metaplasia.","Pneumonia fills airspaces with neutrophils (lobar consolidation); fibrosis thickens the alveolar wall."],
cards:[["How many generations of branching does the airway tree have?","About 23."],["What do the pulmonary vessels do as the airways branch?","They follow a similar branching path."],["List the conducting airways in order.","Trachea → bronchi (main, lobar, segmental) → bronchioles → terminal bronchioles."],["Does gas exchange happen in the conducting airways?","No; they form the anatomic dead space."],["What is the acinus?","The terminal respiratory unit: respiratory bronchiole, alveolar ducts and alveolar sacs."],["Where along the airway tree is alveolar wall found?","In the acinus: respiratory bronchioles, alveolar ducts and alveolar sacs."],["Which is the first airway with alveoli in its wall?","The respiratory bronchiole."],["Name three wall features of a major airway (bronchus).","Ciliated epithelium, submucosal glands and cartilage."],["What does a bronchiole lack that a bronchus has?","Cartilage and glands."],["Which cells make the mucus of the mucociliary blanket?","Goblet cells (with the submucosal glands of the bronchi)."],["What is the function of the mucociliary blanket?","Trap inhaled particles and microbes and sweep them upward so they never reach the distal airways."],["Three layers of the alveolar-capillary membrane?","Type 1 and 2 pneumocytes, interstitial tissue, capillary endothelial cells."],["Which cell wraps the capillaries and is the main structural cell of the alveolus?","The type 1 pneumocyte."],["Which cell secretes surfactant?","The type 2 pneumocyte."],["Which cells phagocytose foreign material in the alveoli?","Alveolar macrophages."],["Why do alveoli need macrophages rather than cilia?","The acinus has no mucociliary blanket; macrophages clear it."],["Two airway wall changes in asthma?","Thickening of the wall that narrows the lumen, and mucus hypersecretion."],["Histological changes of chronic bronchitis?","Goblet cell and mucous gland hyperplasia, squamous metaplasia, basement membrane thickening, inflammatory cells, mucus and pus in bronchioles."],["What fills the alveoli in bacterial pneumonia?","Neutrophils (an airspace disease)."],["What does lobar pneumonia look like grossly and on X-ray?","A solid (consolidated) lobe; a white lobe on the chest X-ray."],["Which compartment does pulmonary fibrosis affect, and how?","The alveolar wall, thickened by fibrous tissue."],["Three compartments used to classify lung disease in this lecture?","Airway (asthma, chronic bronchitis), airspace (pneumonia), alveolar wall (fibrosis)."]]},

{id:"r6-thorax", title:"Anatomy of the Thorax and Lungs", who:"Dr. Martin", y:3, mins:30,
big:"The lungs hang free in two pleural sacs inside a rib cage that the diaphragm (phrenic, C3-C5) and intercostals move; know where the intercostal bundle runs (V-A-N under each rib, so the needle goes above the rib), where fluid collects (costodiaphragmatic recess), what sits in each lung root, why foreign bodies go right, and how pleural pain is referred.",
los:["Describe the bony thorax, its apertures and its surface landmarks","Describe the muscles of respiration and the neurovasculature of the intercostal spaces","Describe the pleura, pleural cavity and recesses and their clinical importance","Describe the lobes, fissures, impressions, root and surface projections of the lungs","Describe the tracheobronchial tree and the blood supply, lymphatics and innervation of the lungs","Explain how movements of the thoracic wall produce inspiration and expiration"],
secs:[
{t:"Bony thorax and apertures", lo:[1], y:"L", h:`
<p class="small">This module has no objectives slide; the objectives above are built from its section headings and mini text notes.</p>
<p class="why">The bony landmarks are how you find everything else from the outside: the sternal angle marks the carina and the 2nd rib, and the apertures say what can pass between neck, thorax and abdomen.</p>
<p>The thoracic cage = 12 thoracic vertebrae and discs, 12 pairs of ribs and costal cartilages, and the sternum. Its functions: <b>protection, respiration, attachment of the upper limb</b>.</p>
<table class="tbl"><tr><th>Part</th><th>Key facts</th></tr>
<tr><td>Manubrium</td><td>T3/T4; jugular notch above, clavicular notches at the sides</td></tr>
<tr><td><b>Sternal angle</b> (of Louis)</td><td>Manubrium-body joint at the <b>T4/T5 disc</b>; 2nd ribs attach here; deep to it lie the tracheal bifurcation, aortic arch, arch of the azygos and the superior/inferior mediastinum divide</td></tr>
<tr><td>Body; xiphoid</td><td>Body T5-T9; xiphoid T10 (cartilage in the young, can break with poor CPR)</td></tr>
<tr><td>Ribs</td><td>True 1-7 (own cartilage to sternum); false 8-10 (join the cartilage above); floating 11-12 (no sternal attachment, no neck or tubercle)</td></tr></table>
<div class="cmp"><div><h5>Superior thoracic aperture</h5><ul><li>T1, 1st ribs, top of manubrium</li><li>Great vessels, esophagus, trachea, vagus and phrenic nerves pass</li></ul></div><div><h5>Inferior thoracic aperture</h5><ul><li>T12, 12th ribs, xiphisternal joint</li><li>Closed by the diaphragm: IVC, esophagus, aorta, vagal trunks pass through or behind it</li></ul></div></div>
<p>Surface lines (anterior median, midclavicular, anterior/mid/posterior axillary, posterior median) are used for the lung and pleural projections below.</p>
<div class="box"><b>Clinical:</b> ribs break just anterior to the angle (weakest point). <b>Flail chest</b>: several fractured ribs let a segment move paradoxically, in on inspiration and out on expiration.</div>
`},
{t:"Muscles of respiration and breathing movements", lo:[2,6], y:"H", h:`
<p class="why">"Which muscles work in quiet versus forced breathing" and "what does a phrenic lesion do" are asked every year.</p>
<table class="tbl"><tr><th>Muscle</th><th>Fibres</th><th>Action</th><th>Nerve</th></tr>
<tr><td><b>Diaphragm</b></td><td>Dome from ribs 7-12, L1-3 to a central tendon</td><td><span class="k">Major muscle of inspiration</span>: contracts and descends</td><td><span class="k">Phrenic nerve (C3, 4, 5)</span></td></tr>
<tr><td><b>External intercostals</b></td><td>Inferomedially; external intercostal membrane anteriorly</td><td>Pull ribs up in inspiration (forced inspiration in the notes)</td><td>Intercostal nerves</td></tr>
<tr><td><b>Internal intercostals</b></td><td>Superomedially; internal intercostal membrane posteriorly</td><td>Pull ribs down in (forced) expiration</td><td>Intercostal nerves</td></tr>
<tr><td><b>Innermost intercostals</b></td><td>Superomedially, deep to the neurovascular bundle</td><td>Pull ribs down in expiration</td><td>Intercostal nerves</td></tr></table>
<div class="cmp"><div><h5>Inspiration (↑ volume, ↓ intrathoracic pressure, air in)</h5><ul><li><b>Quiet:</b> diaphragm only, lengthening the cavity</li><li><b>Forced:</b> diaphragm + intercostals and accessory muscles (scalenes, serratus posterior superior) raise the ribs and sternum</li></ul></div><div><h5>Expiration (↑ intrathoracic pressure, air out)</h5><ul><li><span class="k">Quiet: passive</span> (elastic recoil of the lungs, gravity lowers the cage, abdominal pressure lifts the relaxed diaphragm); no muscle contracts</li><li><b>Forced:</b> abdominal muscles push the diaphragm up and <b>internal intercostals</b> pull the cage in</li></ul></div></div>
<p>Three ways the cavity enlarges: <b>vertically</b> (diaphragm), <b>laterally</b> (lower ribs rise: <b>bucket handle</b>), <b>anteroposteriorly</b> (upper ribs push the sternum forward: <b>pump handle</b>).</p>
<div class="box"><b>Clinical:</b> because the phrenic roots are C3-C5, a lower thoracic cord injury spares the diaphragm. A cut phrenic nerve leaves that hemidiaphragm high and unmoving when the patient breathes in.</div>
<p class="small">Slide 4 says the external intercostals raise the ribs in inspiration; the notes table says forced inspiration and that quiet inspiration uses the diaphragm alone. Both agree the diaphragm does quiet breathing.</p>
`},
{t:"Intercostal spaces and the needle", lo:[2], y:"H", h:`
<p class="why">Where to put a thoracentesis or chest drain needle is the most-asked question from this lecture.</p>
<p>The <span class="k">intercostal vein, artery and nerve run in the costal groove on the underside of each rib</span>, between the internal and innermost intercostals, in the order <b>V-A-N</b> from top to bottom (vein highest, nerve lowest).</p>
<table class="tbl"><tr><th>Vessel or nerve</th><th>Source and course</th></tr>
<tr><td>Internal thoracic artery</td><td>From the subclavian, down inside the anterior wall; ends as musculophrenic (lateral) and superior epigastric (medial)</td></tr>
<tr><td>Anterior intercostal arteries</td><td>From the internal thoracic and musculophrenic</td></tr>
<tr><td>Posterior intercostal arteries</td><td>From the thoracic aorta</td></tr>
<tr><td>Intercostal veins</td><td>To the azygos/hemiazygos system and internal thoracic veins</td></tr>
<tr><td>Intercostal nerves</td><td>Anterior rami T1-T11; lateral cutaneous branch at the midaxillary line, anterior cutaneous at the parasternal line</td></tr></table>
<div class="warn"><b>Thoracentesis:</b> put the needle <span class="k">just above (superior to) the rib</span>, high enough to miss the collateral branches, so the bundle under the rib above is spared. The structure of most concern is the intercostal neurovasculature.</div>
`},
{t:"Pleura, recesses and pneumothorax", lo:[3], y:"H", h:`
<p class="why">Where fluid pools, which layer hurts and what a hole in the pleura does are the clinical core of the thorax.</p>
<p>The thoracic cavity has three compartments: right and left <b>pulmonary cavities</b> (lungs and pleura) and the <b>mediastinum</b> (everything else). Endothoracic fascia lines the cage outside the parietal pleura.</p>
<div class="cmp"><div><h5>Visceral pleura</h5><ul><li><span class="k">Covers the lung surface</span> and root</li><li><b>No pain sensation</b></li><li>Continuous with the parietal layer at the hilum</li></ul></div><div><h5>Parietal pleura</h5><ul><li>Lines the inside of the wall: <b>costal, mediastinal, diaphragmatic, cervical</b> parts</li><li><b>Very pain-sensitive</b>: costal by intercostal nerves; mediastinal and diaphragmatic by the <span class="k">phrenic nerves, referred to the shoulder (C3-C5)</span></li></ul></div></div>
<p>The <b>pleural cavity</b> is a potential space holding serous fluid that lubricates and provides <b>surface tension</b>, holding the layers together so the lungs expand with the chest. <b>Recesses</b> are parts the lung does not fill in quiet breathing:</p>
<ul><li><span class="k">Costodiaphragmatic recess</span>: the larger one, between costal and diaphragmatic pleura; the lung's lower border never fills it, and the pleura reflects 1-2 ribs below the lung edge. <b>Fluid (effusion, hemothorax) collects here in an upright patient</b>, so it is where you drain.</li>
<li><b>Costomediastinal recess</b>: between costal and mediastinal pleura; the anterior lung edges fill it in inspiration.</li></ul>
<div class="case"><b>Pneumothorax:</b> air enters the pleural cavity through a hole, surface tension is lost and the lung collapses; the space becomes real. <b>Open:</b> air goes in on inspiration and out through the wound on expiration. <b>Tension:</b> air cannot leave, builds with each breath, shifts the mediastinum to the opposite side and cuts venous return, leading to cardiac arrest. The lung apex rises above the 1st rib into the neck, so a neck wound or central line can cause one.</div>
<div class="box"><b>Pleuritis:</b> rough layers give a <b>pleural rub</b> and sharp, stabbing pain on exertion, possibly referred to the shoulder.</div>
`},
{t:"Lungs: lobes, fissures and surface projections", lo:[4], y:"M", h:`
<p class="why">Lobe anatomy tells you where a shadow on an X-ray is, and the projections tell you where to listen and where a needle will hit pleura but not lung.</p>
<p>Each lung has an apex, base, costal, mediastinal and diaphragmatic surfaces, and a <b>hilum</b> (where structures enter) that holds the <b>root</b> (the structures themselves).</p>
<div class="cmp"><div><h5>Right lung</h5><ul><li><b>3 lobes</b>: superior, middle, inferior; shorter, wider, concave base (liver)</li><li><b>Oblique fissure</b>: T2 spine → 5th rib in the midaxillary line → 6th costal cartilage</li><li><b>Horizontal fissure</b> along the 4th rib: separates superior and middle lobes</li><li>Impressions: <span class="k">esophagus</span>, heart</li></ul></div><div><h5>Left lung</h5><ul><li><b>2 lobes</b>, smaller (heart); oblique fissure only</li><li><b>Cardiac notch</b> and <b>lingula</b> (tongue of the superior lobe)</li><li>Impressions: heart, <b>aortic arch</b> (above the hilum), <b>descending aorta</b></li></ul></div></div>
<table class="tbl"><tr><th>Line</th><th>Lung reaches</th><th>Parietal pleura reaches</th></tr>
<tr><td>Along the sternum</td><td colspan="2">Right 2nd rib to 6th costal cartilage; left 2nd to 4th rib (both)</td></tr>
<tr><td>Midclavicular</td><td>6th rib</td><td>8th rib</td></tr>
<tr><td>Midaxillary</td><td>8th rib</td><td>10th rib</td></tr>
<tr><td>Scapular</td><td>10th rib</td><td>12th rib</td></tr></table>
<p>The <b>"2 rib rule"</b>: the pleura extends about two ribs below the lung. Percussion: resonant (air), dull (fluid), flat (solid).</p>
`},
{t:"The lung root and the two blood supplies", lo:[4,5], y:"H", h:`
<p class="why">Root identification ("is this a right or a left lung, and which hole is which?") and "which vessel brings oxygenated blood to lung tissue" are recurring questions.</p>
<table class="tbl"><tr><th>Root structure</th><th>Position</th></tr>
<tr><td>Pulmonary artery</td><td><span class="k">Most superior</span></td></tr>
<tr><td>Bronchi</td><td>Most central and posterior</td></tr>
<tr><td>Pulmonary veins</td><td>Most anterior and inferior</td></tr>
<tr><td>Exception</td><td>The <span class="k">eparterial bronchus</span> (right superior lobar bronchus) lies above the pulmonary artery, so it marks a <b>right</b> lung</td></tr></table>
<p>The root also carries bronchial vessels, nerves, lymphatics and bronchopulmonary lymph nodes; the <b>pulmonary ligament</b> hangs below it, and the pleural sleeve around it joins visceral to parietal pleura.</p>
<div class="cmp"><div><h5>Pulmonary system (gas exchange)</h5><ul><li>Pulmonary arteries: <b>deoxygenated</b> blood from the RV; arise at the sternal angle; branch with the bronchi, usually anterior to them</li><li>Pulmonary veins: <b>oxygenated</b> blood to the LA; 2 per lung; run <b>between</b> segments</li></ul></div><div><h5>Bronchial system (lung tissue)</h5><ul><li><span class="k">Bronchial arteries supply oxygenated blood to the non-alveolar tissue</span>: root, connective tissue, visceral pleura</li><li>Bronchial veins: to the azygos (right) and accessory hemiazygos (left); peripheral parts drain to pulmonary veins</li></ul></div></div>
<div class="box"><b>Pulmonary embolism:</b> a clot, fat or air blocks a pulmonary artery, leaving a segment ventilated but not perfused. A large one can kill in minutes; a medium one can infarct one bronchopulmonary segment.</div>
`},
{t:"Tracheobronchial tree and bronchopulmonary segments", lo:[5], y:"H", h:`
<p class="why">Why aspirated objects go right, and why a single segment can be removed, both come from this branching pattern.</p>
<ol class="steps"><li><b>Trachea</b>: begins below the cricoid at <b>C6</b>; C-shaped cartilage rings open posteriorly against the esophagus.</li>
<li>Divides at the <span class="k">sternal angle (T4/T5)</span>; the <b>carina</b> is the ridge at the split (a distorted, wide or fixed carina suggests enlarged tracheobronchial nodes at bronchoscopy).</li>
<li><b>Main (1°) bronchi</b>: right <span class="k">shorter, wider and more vertical</span>; left longer, narrower, less vertical, passing under the aortic arch and in front of the esophagus and aorta.</li>
<li><b>Lobar (2°) bronchi</b>: right 3 (superior = eparterial, middle, inferior); left 2.</li>
<li><b>Segmental (3°) bronchi</b>: right 10, left 8-10, one per <b>bronchopulmonary segment</b>.</li>
<li>Conducting bronchioles (20-25 generations, no glands or alveoli) → terminal bronchioles (no cartilage) → respiratory bronchioles → alveoli.</li></ol>
<div class="warn"><b>Aspirated foreign body:</b> <span class="k">more likely in the right main bronchus</span> because it is wider, shorter and more vertical.</div>
<p>A <b>bronchopulmonary segment</b> has its own segmental bronchus and tertiary pulmonary artery branch, is wrapped in connective tissue septa (with the draining veins in the septa between segments), and can be removed on its own (<b>segmentectomy</b>).</p>
`},
{t:"Lymphatics, nerves and referred pain", lo:[5], y:"M", h:`
<p class="why">Lymph routes explain where lung cancer spreads first, and the nerve routes explain bronchoconstriction drugs and where lung and pleural pain are felt.</p>
<p><b>Lymph:</b> lung → <b>bronchopulmonary nodes</b> (hilum) → <b>tracheobronchial nodes</b> (bifurcation) → lymphatic ducts → right or left venous angle (subclavian-internal jugular junction). Bronchogenic carcinoma (85% due to smoking) spreads early to bronchopulmonary nodes, then by blood to brain, bone and adrenal (suprarenal) glands.</p>
<div class="cmp"><div><h5>Sympathetic</h5><ul><li>Presynaptic cells in the IML of <b>T1-T6</b>, synapse in sympathetic ganglia at the same level</li><li>Postsynaptic fibres reach the pulmonary plexus by the <b>cardiopulmonary splanchnic nerves</b></li><li><span class="k">Bronchodilation</span> (by inhibiting parasympathetic constriction)</li></ul></div><div><h5>Parasympathetic</h5><ul><li><b>Vagus (CN X)</b>, passing behind the lung root, synapsing in the pulmonary plexus</li><li><span class="k">Bronchoconstriction and ↑ bronchial gland secretion</span></li></ul></div></div>
<table class="tbl"><tr><th>Source of pain</th><th>Pathway</th><th>Felt at</th></tr>
<tr><td>Lung (ischemia, chemical irritants, overstretch)</td><td>Visceral afferents running back along the sympathetics</td><td>Body wall of the <b>T1-T6</b> dermatomes</td></tr>
<tr><td>Costal parietal pleura</td><td>Intercostal nerves</td><td>Locally, on the chest wall</td></tr>
<tr><td>Mediastinal and diaphragmatic pleura</td><td>Phrenic nerves</td><td><span class="k">Shoulder and neck (C3-C5)</span></td></tr></table>
`}],
rr:["Sternal angle = T4/T5 disc, 2nd rib, tracheal bifurcation, aortic arch; true ribs 1-7, false 8-10, floating 11-12.","Diaphragm (phrenic C3-C5) does quiet inspiration; forced inspiration adds external intercostals, scalenes; quiet expiration is passive recoil; forced adds abdominals and internal intercostals.","Costal groove under each rib: vein, artery, nerve (V-A-N) between internal and innermost; needle goes just above the rib.","Visceral pleura covers the lung, feels no pain; parietal pleura is pain-sensitive (intercostal; phrenic → shoulder).","Fluid collects in the costodiaphragmatic recess; pleura lies 2 ribs below the lung (MCL 6/8, MAL 8/10, scapular 10/12); tension pneumothorax shifts the mediastinum away.","Right lung 3 lobes, horizontal + oblique fissures, esophageal impression; left 2 lobes, lingula, cardiac notch, aortic impressions.","Root: artery superior, bronchus posterior and central, veins anterior and inferior; eparterial bronchus = right lung.","Bronchial arteries bring oxygenated blood to lung tissue; pulmonary veins run between segments.","Right main bronchus is shorter, wider, more vertical: aspiration goes right.","Sympathetic T1-T6 bronchodilates; vagus bronchoconstricts and ↑ secretion; lung pain refers to T1-T6."],
cards:[["At what vertebral level is the sternal angle?","The T4/T5 intervertebral disc."],["Name four structures found deep to the sternal angle.","Tracheal bifurcation, aortic arch, arch of the azygos, the superior/inferior mediastinum divide (and the 2nd rib joins here)."],["Main muscle of inspiration and its nerve roots?","The diaphragm; phrenic nerve C3, C4, C5."],["Which muscles contract in quiet (unforced) expiration?","None: it is passive elastic recoil, gravity and abdominal pressure on the relaxed diaphragm."],["Which muscles work in forced expiration?","Abdominal muscles and the internal (and innermost) intercostals."],["Why can a patient with a lower thoracic spinal cord injury still breathe?","The diaphragm's phrenic nerves come from C3-C5, above the injury."],["What does a phrenic nerve lesion look like on an inspiratory X-ray?","That hemidiaphragm stays high (in its expiratory position) and does not descend."],["Bucket handle vs pump handle movement?","Bucket handle: lower ribs rise, widening the chest; pump handle: upper ribs push the sternum forward, deepening it."],["Order of structures in the costal groove?","Vein, artery, nerve (V-A-N) from superior to inferior."],["Where is a thoracentesis needle placed relative to the rib?","Just above (superior to) the rib, to avoid the bundle under the rib above."],["Which structure is of most concern during thoracentesis?","The intercostal neurovasculature."],["What covers the surface of the lung?","Visceral pleura."],["Which pleura senses pain?","The parietal pleura (visceral pleura has no pain fibres)."],["Where is pain from the diaphragmatic and mediastinal pleura felt?","Shoulder and neck (phrenic nerve, C3-C5)."],["Where does fluid collect in an upright patient with a hemothorax?","The costodiaphragmatic recess."],["How far below the lung does the parietal pleura extend?","About 2 ribs (2 rib rule): e.g. lung to 8th rib, pleura to 10th rib in the midaxillary line."],["What happens in a tension pneumothorax?","Air enters but cannot leave, pressure builds, the mediastinum shifts to the other side and venous return falls."],["Why can a central line in the neck cause a pneumothorax?","The lung apex and cervical pleura rise above the 1st rib into the root of the neck."],["Which lung has a horizontal fissure and an esophageal impression?","The right lung."],["Which lung has a lingula and cardiac notch?","The left lung."],["Positions of the pulmonary artery, bronchus and veins in the root?","Artery most superior; bronchus central and posterior; veins anterior and inferior."],["What is the eparterial bronchus?","The right superior lobar bronchus, lying above the pulmonary artery; it identifies a right lung."],["Which vessels supply oxygenated blood to the lung tissue itself?","The bronchial arteries."],["Where do the pulmonary veins run relative to segments?","Between bronchopulmonary segments (intersegmental)."],["At what level does the trachea begin and bifurcate?","Begins at C6 (below the cricoid); bifurcates at the sternal angle (T4/T5)."],["Why do aspirated foreign bodies usually enter the right main bronchus?","It is wider, shorter and more vertical."],["What supplies a bronchopulmonary segment, and why can it be resected?","Its own segmental bronchus and tertiary pulmonary artery branch; it is bounded by connective tissue septa."],["Lymph drainage path of the lung?","Bronchopulmonary (hilar) nodes → tracheobronchial nodes → lymphatic ducts → venous angles."],["Effect of sympathetic vs parasympathetic input on the airways?","Sympathetic (T1-T6, cardiopulmonary splanchnics) bronchodilates; vagal input bronchoconstricts and increases gland secretion."],["Where is visceral pain from the lung referred?","To the T1-T6 dermatomes of the body wall."]]},

{id:"r6-neck", title:"Anatomy of the Neck", who:"Dr. Willmore, Dr. Martin", y:3, mins:30,
big:"The neck is a conduit packed into fascial tubes: the investing layer wraps SCM and trapezius, the pretracheal layer wraps thyroid, trachea, esophagus and strap muscles, the prevertebral layer wraps the spine, and the carotid sheath holds carotid, IJV and vagus; the space behind the pharynx leads infection straight to the mediastinum, and operations on the thyroid or carotid risk the recurrent laryngeal nerve, ansa cervicalis and hypoglossal.",
los:["Describe the skeleton of the neck and its vertebral-level landmarks","Describe the landmark, posterior triangle, suprahyoid and infrahyoid muscles and their actions","Describe the arteries of the neck and the branches of the external carotid","Describe the veins of the neck","Describe the position, blood supply and relations of the thyroid gland","Describe the spinal, cranial and sympathetic nerves of the neck","Describe the cervical fascia and the spaces through which infection spreads","Describe the lymphatic drainage of the head and neck and the zones of neck dissection"],
secs:[
{t:"Skeleton, levels and triangles", lo:[1], y:"L", h:`
<p class="small">The slides tag each topic "Obj. 1" to "Obj. 8" but give no objectives list; the objectives above are built from those tagged headings and the mini text notes.</p>
<p class="why">Vertebral levels let you place the larynx, carotid bifurcation and thyroid by touch, and the triangles are the map surgeons use.</p>
<p>The neck is a <b>transitional region</b>, a conduit between head, thorax and upper limbs. Its skeleton: the <b>axial</b> part (7 cervical vertebrae) and the <b>visceral</b> part (hyoid, laryngeal and tracheal cartilages).</p>
<table class="tbl"><tr><th>Landmark</th><th>Level</th><th>Note</th></tr>
<tr><td>Hyoid</td><td>C3</td><td>From pharyngeal arches 2 and 3; mobile anchor for supra- and infrahyoid and pharyngeal constrictor muscles</td></tr>
<tr><td>Thyroid cartilage</td><td>C4-C5</td><td>Laryngeal prominence (Adam's apple), oblique line</td></tr>
<tr><td>Carotid bifurcation</td><td>C4</td><td>Inside the carotid triangle</td></tr>
<tr><td>Cricoid cartilage</td><td><b>C6</b></td><td>End of larynx, start of trachea</td></tr></table>
<p>The SCM divides the neck (in front of trapezius) into <b>anterior</b> and <b>posterior triangles</b>; the anterior is subdivided by digastric and omohyoid into <b>submental</b> (submental nodes), <b>submandibular</b> (submandibular gland and nodes, facial vessels, CN XII), <b>muscular</b> (strap muscles, thyroid, larynx) and <b>carotid</b> triangles. The slides stress these are "for organization only"; borders are not to be memorised.</p>
`},
{t:"Muscles of the neck", lo:[2], y:"M", h:`
<p class="why">Muscle actions plus their nerves let you localise a nerve injury: a patient who cannot depress the hyoid after neck surgery has lost the ansa cervicalis to the strap muscles.</p>
<table class="tbl"><tr><th>Group</th><th>Muscles and actions</th><th>Nerve</th></tr>
<tr><td><b>Landmark</b></td><td><b>SCM</b>: both sides flex the neck; one side flexes laterally to the same side and turns the head to the opposite side. <b>Trapezius</b>: elevates, retracts, rotates the scapula</td><td>Spinal accessory (CN XI)</td></tr>
<tr><td><b>Floor of posterior triangle</b></td><td>Anterior scalene (flexes head), middle and posterior scalenes (flex neck laterally), splenius capitis (extends head), levator scapulae (rotates scapula)</td><td>(not given)</td></tr>
<tr><td><b>Suprahyoid</b> (elevate hyoid in swallowing and speech)</td><td>Mylohyoid (raises floor of mouth and tongue), anterior and posterior digastric (depress mandible, raise hyoid), stylohyoid (raises, retracts hyoid), geniohyoid</td><td>By embryology: mylohyoid and anterior digastric V3; posterior digastric and stylohyoid CN VII; geniohyoid C1 via CN XII</td></tr>
<tr><td><b>Infrahyoid ("strap")</b> (depress hyoid and larynx)</td><td>Sternohyoid, omohyoid (superior and inferior bellies), sternothyroid (deep, depresses hyoid and larynx), thyrohyoid (deep, depresses hyoid or raises larynx)</td><td><span class="k">Ansa cervicalis (C1-C3)</span>; thyrohyoid by C1 fibres riding with CN XII</td></tr></table>
<p><b>Platysma</b> lies in the superficial fascia (a facial muscle, so <b>CN VII</b>): it draws the mouth corners down and tightens neck skin.</p>
`},
{t:"Arteries, veins and the carotid triangle", lo:[3,4], y:"M", h:`
<p class="why">Branch order tells you which artery an embolus has blocked (a numb, paralysed tongue means the lingual, a branch of the external carotid), and the carotid triangle is where the vessels and nerves meet.</p>
<p>The <b>common carotid</b> enters behind the sternoclavicular joint in the carotid sheath, runs deep to SCM and splits at about <b>C4</b> in the carotid triangle. The <b>subclavian</b> gives the <b>vertebral</b> artery and the <b>thyrocervical trunk</b>.</p>
<div class="cmp"><div><h5>Internal carotid</h5><ul><li>No branches in the neck; stays in the sheath, enters the skull by the carotid canal</li><li><b>Carotid sinus</b>: dilated origin, a <b>baroreceptor</b> (CN IX, X); pressure on it can cause syncope</li><li><b>Carotid body</b>: <b>chemoreceptor</b> for O2, CO2 and pH (mainly CN IX); low O2 → deeper breathing, faster heart, higher BP</li></ul></div><div><h5>External carotid branches</h5><ul><li>Superior thyroid (gives superior laryngeal a.), ascending pharyngeal, <span class="k">lingual</span>, facial, occipital, posterior auricular, maxillary, superficial temporal</li><li class="mn" style="list-style:none">"<b>S</b>ome <b>A</b>natomists <b>L</b>ike <b>F</b>reaking <b>O</b>ut <b>P</b>oor <b>M</b>edical <b>S</b>tudents"</li></ul></div></div>
<table class="tbl"><tr><th>Vein</th><th>Course</th></tr>
<tr><td><b>Internal jugular</b></td><td>Principal vein: from the jugular foramen (continuing the sigmoid sinus), the most lateral structure in the carotid sheath; joins the subclavian to form the brachiocephalic</td></tr>
<tr><td><b>External jugular</b></td><td>Posterior auricular + retromandibular veins; superficial to SCM, deep to platysma; drains to the subclavian</td></tr>
<tr><td>Anterior jugular</td><td>Variable, valveless, helps drain the thyroid</td></tr></table>
<p><b>Carotid triangle</b> (posterior digastric, superior omohyoid, anterior SCM) contains the internal and external carotids, IJV, vagus, hypoglossal, spinal accessory, ansa cervicalis and (deep to the sheath) the sympathetic trunk.</p>
<div class="box"><b>Carotid endarterectomy</b> can injure CN IX, the nerve to the carotid sinus, CN X and the superior laryngeal nerve, CN XI, CN XII, the ansa cervicalis and the sympathetic trunk.</div>
`},
{t:"The thyroid gland", lo:[5], y:"H", h:`
<p class="why">Thyroid surgery and biopsy questions test its layers, its blood supply and the nerves and glands that sit against it.</p>
<ul><li>Largest endocrine gland; two lobes from the oblique line of the thyroid cartilage down to about the <b>5th tracheal ring</b>, joined by an <b>isthmus over tracheal rings 2-4</b> (about C5-T1).</li>
<li>Wraps the front and sides of the trachea and the side of the esophagus, <span class="k">deep to the strap (infrahyoid) muscles</span>, which must be gone through to reach it.</li>
<li>Enclosed by the <span class="k">pretracheal fascia</span>, attached above to the thyroid and cricoid cartilages.</li>
<li>A <b>pyramidal lobe</b> may rise from the isthmus (thyroglossal duct remnant); a <b>thyroglossal cyst</b> lies near the midline, usually at or just below the hyoid.</li></ul>
<table class="tbl"><tr><th>Vessel</th><th>From / to</th></tr>
<tr><td>Superior thyroid artery</td><td>External carotid</td></tr>
<tr><td>Inferior thyroid artery</td><td>Subclavian (thyrocervical trunk); <b>closely related to the recurrent laryngeal nerve</b></td></tr>
<tr><td>Thyroid ima artery</td><td>Midline, in about 10%: a risk in tracheotomy</td></tr>
<tr><td>Superior and middle thyroid veins</td><td>Internal jugular (the middle has no matching artery)</td></tr>
<tr><td>Inferior thyroid veins</td><td>Brachiocephalic</td></tr></table>
<div class="warn"><b>Thyroidectomy risks:</b> cutting a <span class="k">recurrent laryngeal nerve</span> gives <b>hoarseness</b> (one side) or <b>loss of voice</b> (both sides); removing the <b>parathyroids</b> (usually 4, on the back of the gland) lowers blood calcium.</div>
`},
{t:"Nerves of the neck", lo:[6], y:"H", h:`
<p class="why">Most neck questions are a deficit after surgery: name the nerve from the lost function.</p>
<p><b>Cervical spinal nerves C1-C8</b> are mixed; their anterior rami form the <b>cervical plexus (C1-C4)</b> and the <b>brachial plexus (C5-T1)</b>.</p>
<table class="tbl"><tr><th>Cervical plexus part</th><th>Supplies</th><th>Where</th></tr>
<tr><td>Cutaneous nerves</td><td>Skin of neck, back of scalp, shoulder, part of face</td><td>Emerge along the posterior border of SCM</td></tr>
<tr><td><b>Ansa cervicalis</b> (C1-C3 loop)</td><td><span class="k">Motor to the infrahyoid (strap) muscles</span></td><td>Superior root rides with CN XII, loops around the IJV, on or in the carotid sheath</td></tr>
<tr><td><b>Phrenic nerve</b> (C3-C5)</td><td>Mixed supply to the central diaphragm</td><td>Down the <b>front of anterior scalene</b></td></tr></table>
<table class="tbl"><tr><th>Nerve</th><th>Course</th><th>Lesion</th></tr>
<tr><td><b>CN IX</b></td><td>Between internal and external carotids; branch to the carotid sinus</td><td>Lost gag reflex; impaired BP and breathing regulation</td></tr>
<tr><td><b>CN X</b></td><td><span class="k">In the carotid sheath, between and behind the internal carotid and IJV</span></td><td></td></tr>
<tr><td>Superior laryngeal: external</td><td>Motor to cricothyroid</td><td>Weak, tired voice</td></tr>
<tr><td>Superior laryngeal: internal</td><td>Sensory to the upper larynx (cough reflex)</td><td>Lost cough reflex</td></tr>
<tr><td><b>Recurrent laryngeal</b></td><td>Up between trachea and esophagus; right loops under the subclavian, <b>left under the aortic arch</b>; motor to most laryngeal muscles</td><td><span class="k">Hoarseness or loss of voice</span></td></tr>
<tr><td><b>CN XI</b></td><td>To SCM and trapezius, along levator scapulae across the posterior triangle</td><td>Cannot shrug or turn the head against resistance</td></tr>
<tr><td><b>CN XII</b></td><td>Deep to posterior digastric, loops forward into the floor of mouth</td><td>Cannot move the tongue sideways against resistance</td></tr></table>
<p><b>Sympathetic trunk</b>: <span class="k">behind (deep to) the carotid sheath</span>, on or in the prevertebral fascia; 3 ganglia: superior (C2-C3, largest), middle (C6), inferior (C7, often fused with T1 as the <b>stellate ganglion</b>). It supplies levator palpebrae, pupil dilator, sweat glands and vessels, so a lesion gives <b>Horner's syndrome</b>.</p>
`},
{t:"Cervical fascia and spaces of infection", lo:[7], y:"H", h:`
<p class="why">Fascial layers decide where pus or cancer can travel, and "which structure is inside which layer" is the most-tested neck question.</p>
<p>The <b>superficial fascia</b> holds platysma, superficial veins, nerves and lymphatics. The <b>deep cervical fascia</b> forms planes that limit and direct the spread of infection and cancer:</p>
<table class="tbl"><tr><th>Layer</th><th>Encloses</th></tr>
<tr><td><b>Investing</b></td><td>The whole neck; splits around <span class="k">trapezius and SCM</span>, the submandibular gland and the parotid capsule; continuous with the nuchal ligament</td></tr>
<tr><td><b>Pretracheal</b></td><td>Anterior neck only: muscular part around the <b>strap muscles</b>; visceral part around the <span class="k">thyroid, trachea and esophagus</span>; runs down into the thorax to blend with the fibrous pericardium</td></tr>
<tr><td><b>Prevertebral</b></td><td>The vertebral column and its muscles (e.g. the <b>scalenes</b>); extends laterally as the axillary sheath; the sympathetic trunk is embedded in it</td></tr>
<tr><td><b>Carotid sheath</b></td><td>Blend of all three layers: <span class="k">common (and internal) carotid, internal jugular vein, vagus nerve</span>, plus deep cervical nodes and the nerve to the carotid sinus; the sympathetic trunk is behind it, not in it</td></tr></table>
<div class="warn"><b>Retropharyngeal space:</b> between the buccopharyngeal fascia of the pharynx (front) and the prevertebral fascia (back). The largest and most important potential space, because it is <span class="k">continuous with the superior mediastinum</span>: a neck infection here can spread into the chest. The slides also mark the <b>alar "danger" space</b> just behind it.</div>
<p class="small">Slide 18 says the ansa cervicalis is "embedded within the carotid sheath"; the notes put its superior root on the front of the sheath and leave it off the list of sheath contents. Learn the sheath contents as carotid, IJV and vagus, with the ansa running on its wall.</p>
`},
{t:"Lymphatic drainage and neck dissection zones", lo:[8], y:"L", h:`
<p class="why">Nodes follow the internal jugular vein, so this is where head and neck cancers spread and where surgeons dissect.</p>
<ul><li>Lymph from the head drains to neck nodes that <b>follow the internal jugular vein</b>, then into the IJV-subclavian junction via the <b>thoracic duct (left)</b> or the <b>right lymphatic duct (right)</b>.</li>
<li>The neck is divided into <b>6 zones (levels I-VI)</b> by node group, with sublevels IA/IB, IIA/IIB and VA/VB; these guide <b>radical neck dissection</b> and its less invasive variations.</li></ul>
<p>The slides end by asking what is at risk in each zone. Reason it out from the map: the levels along the IJV and SCM put the IJV and the nerves of the carotid triangle (X, XII, ansa) at risk, the posterior triangle level puts CN XI at risk, and the central level (VI) sits on the thyroid, recurrent laryngeal nerves and parathyroids.</p>
<p class="small">The slides pose this as a question without an answer key; the reasoning above uses the nerve courses taught in this lecture.</p>
`}],
rr:["Hyoid C3, thyroid cartilage C4-C5, carotid bifurcation C4, cricoid C6 (larynx ends, trachea starts).","Suprahyoids raise the hyoid (V3, VII, C1); infrahyoid strap muscles lower it (ansa cervicalis C1-C3).","External carotid branches: superior thyroid, ascending pharyngeal, lingual, facial, occipital, posterior auricular, maxillary, superficial temporal; carotid sinus = baroreceptor, carotid body = chemoreceptor (CN IX).","Thyroid: deep to strap muscles, inside pretracheal fascia; isthmus over rings 2-4; superior a. (ECA), inferior a. (subclavian, next to RLN).","Thyroidectomy: RLN → hoarseness (one) or voice loss (both); parathyroids → low calcium.","Phrenic on anterior scalene; vagus between and behind carotid and IJV; CN XII deep to posterior digastric; CN XI across the posterior triangle.","Sympathetic trunk is behind the carotid sheath (3 ganglia; stellate = inferior + T1); lesion = Horner's.","Investing: SCM, trapezius, parotid, submandibular; pretracheal: thyroid, trachea, esophagus, straps; prevertebral: spine and scalenes; sheath: carotid, IJV, vagus.","Retropharyngeal space connects to the superior mediastinum: neck infection can reach the chest.","Nodes follow the IJV; thoracic duct left, right lymphatic duct right; 6 neck dissection levels."],
cards:[["Vertebral level of the cricoid cartilage, and what begins there?","C6; the trachea (end of the larynx)."],["Action of one SCM contracting?","Laterally flexes the neck to the same side and turns the head to the opposite side."],["Nerve to SCM and trapezius?","Spinal accessory nerve (CN XI)."],["General action of suprahyoid vs infrahyoid muscles?","Suprahyoids elevate the hyoid; infrahyoid (strap) muscles depress the hyoid and larynx."],["Which nerve supplies the strap muscles?","The ansa cervicalis (C1-C3)."],["After carotid endarterectomy a patient cannot depress the hyoid. Which nerve was hurt?","The ansa cervicalis."],["Branches of the external carotid in order?","Superior thyroid, ascending pharyngeal, lingual, facial, occipital, posterior auricular, maxillary, superficial temporal (Some Anatomists Like Freaking Out Poor Medical Students)."],["Sudden numb, paralysed tongue from an embolus: which carotid's branch is blocked?","The external carotid (lingual artery)."],["Carotid sinus vs carotid body?","Sinus: baroreceptor in the dilated ICA origin; body: chemoreceptor for O2, CO2, pH, mainly CN IX."],["Which layers must be passed to reach the thyroid from the front?","The strap (infrahyoid) muscles; the gland lies deep to them in the pretracheal fascia."],["Arterial supply of the thyroid?","Superior thyroid (external carotid) and inferior thyroid (thyrocervical trunk of the subclavian); thyroid ima in about 10%."],["Which artery is closely related to the recurrent laryngeal nerve?","The inferior thyroid artery."],["Effect of cutting one vs both recurrent laryngeal nerves?","One: hoarseness; both: loss of voice."],["Why can thyroidectomy cause hypocalcemia?","The parathyroid glands on the back of the thyroid may be removed."],["Where is a thyroglossal cyst found?","Near the midline, usually at or just below the hyoid."],["Three parts of the cervical plexus?","Cutaneous nerves, ansa cervicalis, phrenic nerve."],["Where does the phrenic nerve run in the neck?","Down the anterior surface of the anterior scalene."],["Where is the vagus in the neck?","In the carotid sheath, between and behind the internal carotid artery and IJV."],["Which nerve supplies cricothyroid and what does its lesion cause?","External branch of the superior laryngeal nerve; a weak, tired voice."],["How do the right and left recurrent laryngeal nerves differ?","Right loops under the subclavian artery; left loops under the aortic arch in the thorax."],["Where is the cervical sympathetic trunk?","Behind (deep to) the carotid sheath, on or in the prevertebral fascia."],["Lesion of the cervical sympathetic trunk?","Horner's syndrome (levator palpebrae, pupil dilator, sweat glands lose sympathetic supply)."],["Contents of the carotid sheath?","Common (and internal) carotid artery, internal jugular vein, vagus nerve (plus deep cervical nodes)."],["Which structure lies behind, not in, the carotid sheath?","The sympathetic trunk."],["What does the investing fascia enclose?","SCM, trapezius, submandibular gland and parotid capsule."],["What does the pretracheal fascia enclose?","Thyroid, trachea, esophagus and the strap muscles."],["What does the prevertebral fascia enclose?","The vertebral column and its muscles, such as the scalenes."],["How can a neck infection reach the mediastinum?","Through the retropharyngeal space, which is continuous with the superior mediastinum."],["Where do head and neck lymph nodes lie and drain?","Along the internal jugular vein; to the IJV-subclavian junction via the thoracic duct (left) or right lymphatic duct."],["What are the neck dissection zones based on?","Six groups of lymph nodes (levels I-VI)."]]}
]},
{name:"2 · Moving air", lectures:[
{id:"r6-vent", title:"Respiratory Physiology: Ventilation", who:"Dr. Bhalla", y:3, mins:35,
big:"Breathing in is active and breathing out is passive recoil; how much air reaches the alveoli (VA = VE − dead space ventilation) sets the alveolar PCO2, lung compliance depends on elastic tissue and on surfactant fighting surface tension, airway resistance peaks in medium-sized airways and dynamic compression limits forced expiration, and the brainstem drives it all mainly from CO2 sensed by central chemoreceptors.",
los:["Describe the Weibel model of the airways","Describe how lung volumes are measured","Use the alveolar ventilation equation","Explain lung mechanics: compliance, surface tension, regional differences and the chest wall","Explain airflow, airway resistance and dynamic compression","Describe respiratory control, centred in the brainstem and acting mainly through central chemoreceptors","Explain why ventilation is driven primarily by PCO2"],
secs:[
{t:"The Weibel model of the airways", lo:[1], y:"L", h:`
<p class="small">This module has no objectives slide; the objectives above are its closing "In this lecture we discussed" slide.</p>
<p class="why">The model sets two numbers you use all block: about 150 mL of every breath never reaches gas exchange, and the gas-exchanging zone holds most of the lung's volume.</p>
<table class="tbl"><tr><th>Generations</th><th>Zone</th><th>Meaning</th></tr>
<tr><td>0-16 (trachea → terminal bronchioles)</td><td><b>Conducting zone</b></td><td><span class="k">Anatomic dead space, about 150 mL</span></td></tr>
<tr><td>17-23 (respiratory bronchioles → alveolar ducts → alveolar sacs)</td><td><b>Transitional and respiratory zones</b> (acinus)</td><td>Largest volume in the lung; takes part in gas exchange</td></tr></table>
<p>Total cross-sectional area is smallest around generations 2-4 and rises steeply (logarithmically) after that, to about 10 000 cm² at the alveoli. This is why flow slows and resistance falls toward the periphery.</p>
<p><b>Ventilation</b> = getting inspired gas from the air to the alveoli for gas exchange.</p>
`},
{t:"Lung volumes and how they are measured", lo:[2], y:"M", h:`
<p class="why">Volumes and capacities are the vocabulary of every PFT, and which ones a spirometer can and cannot measure explains why some tests need a body box.</p>
<table class="tbl"><tr><th>Volume (one only)</th><th>Definition</th></tr>
<tr><td><b>Tidal volume (TV)</b></td><td>Air in and out with each quiet breath (about <span class="k">500 mL</span>)</td></tr>
<tr><td>Inspiratory reserve (IRV)</td><td>Extra air in above a resting inspiration</td></tr>
<tr><td>Expiratory reserve (ERV)</td><td>Extra air out below a resting expiration</td></tr>
<tr><td><b>Residual volume (RV)</b></td><td>Air left after a maximal expiration</td></tr></table>
<table class="tbl"><tr><th>Capacity (sum of volumes)</th><th>Parts</th></tr>
<tr><td>Inspiratory capacity (IC)</td><td>IRV + TV</td></tr>
<tr><td><b>Functional residual capacity (FRC)</b></td><td><span class="k">ERV + RV</span>: what is left after a quiet expiration</td></tr>
<tr><td>Vital capacity (VC)</td><td>IRV + TV + ERV</td></tr>
<tr><td><b>Total lung capacity (TLC)</b></td><td>All four volumes</td></tr></table>
<p>A <b>spirometer</b> records only air that moves, so it cannot measure <b>RV</b>, or therefore FRC and TLC. Two methods measure FRC:</p>
<div class="cmp"><div><h5>Helium dilution</h5><ul><li>Breathe from a spirometer with a known helium concentration and volume until it equilibrates with the lungs</li><li><span class="k">C1 × V1 = C2 × (V1 + FRC)</span></li></ul></div><div><h5>Body plethysmograph</h5><ul><li>Seated in a sealed box, the patient pants against a closed mouthpiece</li><li><span class="k">Boyle's law (PV = constant)</span>: box P1V1 = P2(V1 − ΔV); lung P3 × FRC = P4(FRC + ΔV)</li></ul></div></div>
`},
{t:"Total and alveolar ventilation", lo:[3], y:"H", h:`
<p class="why">Alveolar ventilation is what clears CO2, so it explains every high or low PaCO2 you will see: hypoventilation from opioids, rapid shallow breathing, night-time falls in ventilation.</p>
<p><b>Total (minute) ventilation</b>: collect all expired gas over time (L/min). With the slide's numbers: tidal volume 500 mL × frequency 15/min = <b>7500 mL/min</b>.</p>
<p>Each breath is split: <span class="k">V<sub>T</sub> = V<sub>D</sub> + V<sub>A</sub></span>; multiplying by frequency, <span class="k">V̇<sub>E</sub> = V̇<sub>D</sub> + V̇<sub>A</sub></span>, so <b>V̇<sub>A</sub> = V̇<sub>E</sub> − V̇<sub>D</sub></b>. With a 150 mL dead space: (500 − 150) × 15 = <b>5250 mL/min</b> alveolar ventilation, against pulmonary blood flow of 5000 mL/min (ratio about 1). Alveolar gas is about 3000 mL; pulmonary capillary blood about 70 mL.</p>
<p><b>The alveolar ventilation equation.</b> All expired CO2 comes from alveolar gas, so V̇CO2 = V̇<sub>A</sub> × F<sub>CO2</sub>, and since PCO2 = F<sub>CO2</sub> × K:</p>
<div class="box"><span class="k">V̇<sub>A</sub> = (V̇CO2 / P<sub>A</sub>CO2) × K</span>: at a steady CO2 production, <b>alveolar PCO2 is inversely proportional to alveolar ventilation</b>. Halve V̇<sub>A</sub> and P<sub>A</sub>CO2 doubles; double it and P<sub>A</sub>CO2 halves (the slide's curve is drawn for V̇CO2 = 200 mL/min).</div>
<ul><li>The same minute ventilation can give very different V̇<sub>A</sub>: rapid shallow breaths waste a larger share on dead space.</li>
<li>Hypoventilation (for example opioid overdose) → <b>↑ PaCO2</b>.</li></ul>
`},
{t:"Breathing mechanics, compliance and surface tension", lo:[4], y:"H", h:`
<p class="why">Compliance is what changes in emphysema (floppy) and fibrosis (stiff), and surfactant is why premature babies struggle to breathe.</p>
<ul><li><span class="k">Inspiration is active</span>: the diaphragm contracts and external intercostals lift the ribs, the chest and lungs expand, pressures inside fall and air flows in. <span class="k">Expiration is passive</span>: the muscles relax and the lungs recoil (internal intercostals and abdominals contract only in active expiration).</li>
<li>The lung's pressure-volume curve is <b>non-linear</b> and follows <b>different paths for inspiration and expiration (hysteresis)</b>.</li></ul>
<div class="box"><span class="k">Compliance = ΔV / ΔP</span>: how much volume a given pressure change buys. <b>COPD (emphysema): ↑ compliance</b>. <b>Fibrosis or pneumothorax: ↓ compliance</b>.</div>
<p>Compliance depends on (1) <b>lung tissue</b> (collagen, elastin) and its configuration, and (2) <b>surface tension</b> of the liquid lining the alveoli.</p>
<p><b>Laplace's law: ΔP = 2T/r.</b> With equal surface tension, a small alveolus has a higher pressure than a large one and would empty into it. Surfactant lowers tension more in the small alveolus, so the pressures equalise and both stay open.</p>
<table class="tbl"><tr><th>Surfactant (made by type 2 alveolar epithelial cells)</th><th>Without surfactant</th></tr>
<tr><td><span class="k">Reduces surface tension</span>; <b>increases compliance and alveolar stability</b>; reduces alveolar edema</td><td>Collapsed lung and alveolar edema: <b>respiratory distress syndrome</b> of premature babies (stiff lungs, more work to breathe)</td></tr></table>
`},
{t:"Regional differences and the chest wall", lo:[4], y:"M", h:`
<p class="why">The pleural pressure gradient is why the lung bases ventilate best, and the balance of lung and chest wall recoil is what sets FRC and what a pneumothorax undoes.</p>
<p><b>Intrapleural pressure is not uniform</b>: it is less negative toward the base because of the lung's weight ("sponge on a hook").</p>
<div class="cmp"><div><h5>At FRC</h5><ul><li>Apex about −10 cm H2O: relatively distended, on the flat top of the PV curve</li><li>Base about −2.5 cm H2O: relatively compressed, on the <span class="k">steep part of the curve, so it expands more on inspiration</span></li></ul></div><div><h5>At RV</h5><ul><li>Apex about −4 cm H2O; base about +3.5 cm H2O</li><li>The base is squeezed below the bottom of its curve, so at the start of a breath from RV the apex fills first</li></ul></div></div>
<p><b>Chest wall:</b> normally intrapleural pressure is about −5 because the lung pulls in and the chest wall springs out. In a <b>pneumothorax</b> pleural pressure becomes 0, the lung collapses inward and the chest wall springs outward.</p>
<table class="tbl"><tr><th>Volume</th><th>Set by (relaxation pressure-volume curves)</th></tr>
<tr><td><b>FRC</b></td><td><span class="k">Outward recoil of the chest wall balances inward recoil of the lungs</span></td></tr>
<tr><td>RV</td><td>Expiratory muscles, lung elastic recoil, chest wall compliance, airway collapse in disease</td></tr>
<tr><td>TLC</td><td>Inspiratory muscles, lung compliance, chest wall compliance</td></tr></table>
<p>So lung volumes overall are set by the respiratory muscles, lung compliance, lung elastic recoil and chest wall compliance.</p>
`},
{t:"Airflow, airway resistance and dynamic compression", lo:[5], y:"M", h:`
<p class="why">Resistance explains why bronchodilators work, why small-airway disease is silent early, and why a forced breath out cannot beat COPD.</p>
<p>Flow can be <b>laminar</b>, <b>turbulent</b> or transitional (at branches); airflow in the lung is complicated by airway size, branching and the change in radius with breathing. For laminar flow (Poiseuille): Flow = ΔPπr⁴/8ηl, so <span class="k">resistance = 8ηl/πr⁴</span>: halving the radius raises resistance 16-fold.</p>
<ul><li><span class="k">Resistance is highest in the medium-sized airways</span> (bronchi); the many small airways together have the lowest resistance, the <b>"silent zone"</b>.</li>
<li><b>Resistance falls as lung volume rises</b>: alveoli tether the airways and pull them open (radial traction).</li>
<li><b>Airway smooth muscle</b>: β2 receptors relax it (<b>salbutamol</b>).</li>
<li><b>Denser gas</b> raises resistance (e.g. underwater while diving).</li></ul>
<p><b>Dynamic compression.</b> On a flow-volume curve, peak flow early in expiration is <b>effort dependent</b>; the rest is <span class="k">effort independent</span>, set by dynamic compression. In forced expiration pleural pressure (about +30) exceeds the pressure inside the downstream airway, so the airway is squeezed and flow cannot rise however hard you push. Dynamic compression is <span class="k">increased in COPD</span>.</p>
`},
{t:"The controller, effectors and lung receptors", lo:[6], y:"M", h:`
<p class="why">Knowing which part senses, which decides and which acts lets you sort any question about the control loop.</p>
<p>The respiratory control system is a loop: <b>sensors</b> (chemoreceptors, lung and other receptors) → <b>central controller</b> (pons, medulla, other brain) → <b>effectors</b> (respiratory muscles), which change the gases the sensors measure.</p>
<table class="tbl"><tr><th>Controller</th><th>Role</th></tr>
<tr><td><b>Medulla</b></td><td>Dorsal and ventral respiratory groups (inspiration and expiration); <span class="k">pre-Bötzinger complex sets the rhythm</span></td></tr>
<tr><td>Pons</td><td>Apneustic and pneumotaxic centres</td></tr>
<tr><td>Cortex</td><td>Voluntary control</td></tr>
<tr><td>Limbic system, hypothalamus</td><td>Emotional states</td></tr></table>
<p><b>Effectors:</b> diaphragm (<span class="k">main muscle of inspiration</span>), intercostals, <b>abdominal muscles (main muscles of expiration)</b>, accessory muscles.</p>
<table class="tbl"><tr><th>Lung receptor</th><th>Effect</th></tr>
<tr><td>Pulmonary stretch receptors</td><td>Sense inflation</td></tr>
<tr><td>Irritant receptors</td><td>Can trigger bronchoconstriction (asthma)</td></tr>
<tr><td>J receptors</td><td>Near the alveolar wall; can cause rapid shallow breathing</td></tr>
<tr><td>Bronchial C fibres</td><td>(listed)</td></tr></table>
<p>Other receptors: upper airway, joint and muscle, pain and temperature, gamma system, arterial baroreceptors.</p>
`},
{t:"Chemoreceptors and the drive to breathe", lo:[6,7], y:"H", h:`
<p class="why">"Which receptor senses what" and "what drives breathing in COPD or acidosis" are heavily tested, and they explain why oxygen must be given carefully to CO2 retainers.</p>
<div class="cmp"><div><h5>Central chemoreceptors</h5><ul><li>In the <b>medulla</b></li><li><span class="k">Minute-to-minute control</span> of ventilation</li><li>Driven by <b>pH of the CSF, via changes in CO2</b>: CO2 crosses the blood-brain barrier, H+ and HCO3- do not, and lowers CSF pH</li><li><span class="k">Prolonged hypercapnia blunts them</span> (COPD)</li></ul></div><div><h5>Peripheral chemoreceptors</h5><ul><li><b>Carotid body</b> at the carotid bifurcation</li><li>Respond <span class="k">mainly to PaO2</span> (also pH and PaCO2)</li><li>Non-linear: <b>more sensitive as PaO2 falls</b></li><li><b>Fast</b> response</li></ul></div></div>
<table class="tbl"><tr><th>Stimulus</th><th>Response</th></tr>
<tr><td><b>CO2</b></td><td><span class="k">The primary control of ventilation</span>, mainly via central chemoreceptors; ventilation climbs steeply with alveolar PCO2, and more steeply when PO2 is low; altered by age, genetics and sleep</td></tr>
<tr><td><b>O2</b></td><td><b>Little response at normal PO2</b>; larger when PCO2 is high; this hypoxic drive is helpful in chronic lung disease with a raised PCO2</td></tr>
<tr><td><b>Low pH</b></td><td>Sensed by <span class="k">peripheral chemoreceptors</span>; important in <b>metabolic acidosis</b></td></tr>
<tr><td><b>Exercise</b></td><td>Heavy exercise adds lactate (acid), driving ventilation further</td></tr></table>
<p>Summary from the slides: respiratory control lies mainly in the brainstem, acts mainly through central chemoreceptors, and ventilation is driven primarily by PCO2.</p>
`}],
rr:["Conducting zone (generations 0-16) = anatomic dead space about 150 mL; acinus (17-23) holds most volume.","TV about 500 mL; FRC = ERV + RV; TLC = all four; RV, FRC and TLC need helium dilution or body plethysmography (Boyle's law).","VE = VT × f (500 × 15 = 7500 mL/min); VA = VE − VD (5250 mL/min); V/Q about 1.","VA = VCO2/PACO2 × K: PACO2 doubles if alveolar ventilation halves.","Inspiration active, expiration passive; compliance = ΔV/ΔP (non-linear, hysteresis): ↑ emphysema, ↓ fibrosis and pneumothorax.","Laplace ΔP = 2T/r; surfactant (type 2 cells) ↓ tension, ↑ compliance and stability, ↓ edema; lack = neonatal RDS.","Pleural pressure apex −10, base −2.5 at FRC: base expands more; FRC = chest wall out vs lung in.","Resistance = 8ηl/πr⁴; highest in medium airways (small = silent zone); ↓ with ↑ volume; β2 relaxes; dense gas ↑; dynamic compression limits forced expiration (worse in COPD).","Medulla (DRG, VRG, pre-Bötzinger rhythm), pons, cortex, limbic; diaphragm inspires, abdominals expire.","Central chemoreceptors: CSF pH via CO2, minute-to-minute, blunted by chronic hypercapnia; carotid body: mainly PaO2, fast, non-linear; low pH (metabolic acidosis) via peripheral."],
cards:[["Volume of the anatomic dead space?","About 150 mL."],["What is FRC and what is it made of?","Volume left after a quiet expiration: ERV + RV."],["Which volume can spirometry not measure?","Residual volume (and so FRC and TLC)."],["Which law does body plethysmography use?","Boyle's law: pressure × volume is constant."],["Minute ventilation with VT 500 mL and rate 15?","7500 mL/min."],["Alveolar ventilation with VT 500, VD 150, rate 15?","5250 mL/min."],["Alveolar ventilation equation?","VA = (VCO2 / PACO2) × K; PACO2 is inversely proportional to alveolar ventilation."],["What happens to PaCO2 if alveolar ventilation halves?","It doubles (at the same CO2 production)."],["Why is rapid shallow breathing inefficient?","A larger fraction of each breath is dead space, so alveolar ventilation falls even at the same minute ventilation."],["Expected ABG change in opioid hypoventilation?","Raised PaCO2."],["What is hysteresis of the lung PV curve?","Inspiration and expiration follow different pressure-volume paths."],["Compliance in emphysema vs fibrosis?","Increased in emphysema (COPD); decreased in fibrosis (and pneumothorax)."],["State Laplace's law and what it predicts without surfactant.","ΔP = 2T/r; small alveoli have higher pressure and empty into large ones (collapse)."],["Three effects of surfactant?","Reduces surface tension; increases compliance and stability; reduces alveolar edema."],["Findings in infant respiratory distress syndrome?","No surfactant: ↑ surface tension, ↓ compliance, collapsed lung, edema, ↑ work of breathing."],["Why does the lung base ventilate more than the apex?","Pleural pressure is less negative at the base, so the base sits on the steep part of the PV curve and expands more."],["What sets FRC?","Outward recoil of the chest wall balancing inward recoil of the lung."],["What happens to lung and chest wall in a pneumothorax?","Pleural pressure goes to 0; the lung collapses inward and the chest wall springs outward."],["Resistance formula for laminar flow?","R = 8ηl / πr⁴ (Poiseuille)."],["Where is airway resistance highest?","Medium-sized airways (bronchi)."],["Four things that change airway resistance?","Airway size (medium highest), lung volume, smooth muscle tone (β2 relaxes), gas density."],["Why is late forced expiration effort independent?","Dynamic compression: high pleural pressure squeezes the airways, limiting flow; increased in COPD."],["What sets the respiratory rhythm?","The pre-Bötzinger complex in the medulla."],["What do J receptors and irritant receptors do?","J receptors (alveolar wall) can cause rapid shallow breathing; irritant receptors can cause bronchoconstriction (asthma)."],["What do central chemoreceptors respond to?","CSF pH, changed by CO2 crossing the blood-brain barrier; they give minute-to-minute control."],["Why are central chemoreceptors blunted in some COPD patients?","Prolonged hypercapnia reduces their sensitivity."],["What do peripheral (carotid body) chemoreceptors mainly respond to?","PaO2 (also pH and PaCO2); fast and more sensitive at low PaO2."],["Primary chemical control of ventilation?","CO2, mainly through the central chemoreceptors."],["When does the O2 response matter?","Little at normal PO2; larger when PCO2 is high, as in chronic lung disease with CO2 retention."],["Which receptors drive breathing in metabolic acidosis?","Peripheral chemoreceptors (low pH)."]]}
]}
]});

// Week 6 (second half) · measuring and treating obstruction: pulmonary function tests, asthma and COPD, airway drugs
BK.weeks.find(w=>w.n===6).groups.push(
{name:"3 · Measuring and treating obstruction",lectures:[
{id:"r6-pft",title:"Pulmonary Function Testing",who:"M. Nicholson; Dr. Lisckai",y:3,mins:50,
big:"Read every pulmonary function report in three steps: spirometry (is FEV1/FVC low? then it is obstruction, graded by FEV1), static lung volumes (TLC high = hyperinflation, TLC low = restriction, RV high = gas trapping), and diffusion capacity (low DLCO in a restricted lung = the lung itself is diseased; a low DLCO on its own = anemia, a vascular problem or early parenchymal disease).",
los:["Review the basic performance of spirometry, static lung volume measurement and diffusion capacity","Identify common lung disease patterns: obstructive, restrictive (intra- and extra-parenchymal) and that of the pulmonary vasculature","Describe the historical origins of race-based adjustments in PFTs","Explain the scientific limitations of race-based adjustments and the transition toward race-neutral equations","Discuss implications for diagnosis, clinical decision-making and health equity","Reflect on the broader implications of using race as a biological variable in medicine"],
secs:[
{t:"What PFTs test, and when not to test",lo:[1],y:"L",h:`
<p class="small">This module has three files: the main PFT deck, a short deck on race-based adjustments, and a Lung Association guide to spirometry in primary care. They are combined here.</p>
<p class="why">Knowing what each test looks at tells you which one to order; the contraindications are the few situations where a hard forced breath could hurt.</p>
<p>PFTs assess the <b>airways</b> (large and small), the <b>alveoli</b>, the <b>mechanical function</b> of lung, diaphragm and chest wall, and the <b>pulmonary vasculature</b>.</p>
<div class="cmp"><div><h5>Indications</h5><ul><li>Diagnosis of dyspnea or cough not yet diagnosed (from asthma to pulmonary hypertension)</li><li>Prognosis and severity: obstructive disease (asthma and its control, COPD, bronchiectasis) and restrictive disease (interstitial, extra-parenchymal)</li><li>Monitoring treatment response; whether add-on therapy is needed</li><li>Preoperative evaluation; early detection of asthma and COPD</li></ul></div><div><h5>Contraindications</h5><ul><li>Aneurysms (cerebral, thoracic, abdominal)</li><li>Recent brain, eye (glaucoma), thorax or abdomen surgery</li><li>Severe hypertension (&gt;200/120); recent MI, arrhythmia or pulmonary embolus</li><li>Pneumothorax; hemoptysis of unknown origin; suspected TB or other contagious infection</li><li>Stress or strain syncope; inability (age, confusion)</li></ul></div></div>
<p><b>Who should be tested</b> (primary care guide): smokers &gt;20 pack-years; anyone over 40 who smokes or smoked and has symptoms; significant occupational exposure; recurrent or chronic respiratory symptoms; family history of respiratory disease. COPD and asthma are more than 20% of family physician visits, and COPD is the 4th leading cause of death in Canada.</p>
<p><b>Refer to a specialist</b> for diagnostic uncertainty, symptoms out of proportion to the obstruction, rapid decline, onset under 40, failure of aggressive treatment, need for rehabilitation or O2, or complex comorbidities.</p>
`},
{t:"Spirometry: the manoeuvre and its two curves",lo:[1],y:"M",h:`
<p class="why">Every obstructive pattern is read off these two curves, so you need to know where FEV1, FVC and peak flow sit on each.</p>
<p>Spirometry is <b>effort dependent</b> and convenient. The <b>FVC manoeuvre</b>: a deep breath in to full inspiration, a rapid blast out, then a prolonged expiratory effort, repeated to check it is reproducible.</p>
<div class="cmp"><div><h5>Volume-time curve</h5><ul><li>Volume breathed out (y) against time (x)</li><li><b>FEV1</b>: volume out in the first second</li><li><b>FVC</b>: the plateau, the total forcibly breathed out</li></ul></div><div><h5>Flow-volume loop</h5><ul><li>Flow (y) against volume (x); expiration above the line, inspiration below</li><li>Expiration rises to a sharp <b>peak expiratory flow (PEF)</b>, then falls in a nearly straight line to FVC</li><li>Inspiration is a rounded U below the line</li></ul></div></div>
<p>The <span class="k">Tiffeneau index is the FEV1/FVC ratio</span>. On the slide's volume-time example, FEV1 4 L and FVC 5 L give a ratio of 0.8 (normal).</p>
<p>Spirometry measures only what can be breathed out. <b>Residual volume, FRC and TLC cannot be measured by spirometry</b>; they need static lung volume testing.</p>
`},
{t:"Normal ranges: predicted values, LLN and z-scores",lo:[1,4],y:"M",h:`
<p class="why">"Abnormal" means outside the range of healthy people like this patient, so the reference equation you choose decides who gets called sick.</p>
<p>Predicted values depend on <b>age, sex at birth and height</b> (arm span if the patient cannot stand; never trust a stated height). FEV1, FVC and PEF rise until about 20 (females) or 25 (males), then fall with age; males have larger values for the same height and age.</p>
<ul><li><b>GLI (Global Lung Initiative) equations</b>: ages 3 to 95, a large number of subjects from multiple sources, rigorous statistics. The 2021 ATS/ERS standard recommends GLI for spirometry, lung volumes and DLCO.</li>
<li><span class="k">Lower limit of normal (LLN) = the 5th percentile</span> of healthy people (z-score about −1.65); upper limit (ULN) = 95th percentile. So 5% of people with normal lungs fall below the LLN.</li>
<li>Example: men aged 60, 180 cm, predicted FEV1 3.69 L; 80% of predicted is 2.95 L but the true LLN is 2.75 L. Using 80% predicted as the cut-off is a less than optimal substitute when no LLN is reported.</li>
<li><b>Severity by z-score</b> (2021 standard, all measures): mild −1.65 to −2.5; moderate −2.51 to −4.0; severe &lt; −4.1. The same % predicted can mean a different severity at different ages, which is why the z-score is preferred.</li></ul>
<div class="box"><b>Race-neutral equations:</b> the 2023 ATS statement recommends replacing race-specific equations; GLI Global equations are race-neutral, and LHSC/SJHC in London switched to race-neutral reference values in 2023.</div>
<p class="small">The slides mix old and new rules: the main deck and the primary-care guide use FEV1/FVC &lt;0.7, TLC &lt;80% and &gt;120% and a race adjustment of 10-15%, while the 2021 ATS/ERS table on the same deck says a fixed 0.7 ratio and 80% predicted are not recommended (use the LLN) and the race deck says race adjustment has been dropped. Learn both: the fixed numbers for quick reads, the LLN and z-score as the current standard.</p>
`},
{t:"Obstruction on spirometry",lo:[2],y:"H",h:`
<p class="why">This is the single most-asked PFT pattern: a low ratio defines obstruction, FEV1 grades it, and the bronchodilator response points to asthma or COPD.</p>
<ul><li><span class="k">Obstruction = reduced FEV1/FVC ratio (&lt;0.7, or &lt;LLN)</span>: flow is reduced relative to volume. The expiratory time is prolonged; causes are airway narrowing from bronchial smooth muscle, mucosal inflammation or mucus plugging.</li>
<li><span class="k">Flow-volume loop: a "scooped" (concave) expiratory limb</span> after a lower peak flow. The volume-time curve rises slowly and takes longer to plateau. FVC is reduced only if severe.</li>
<li><b>Severity is graded by FEV1</b> (z-score, or % predicted).</li></ul>
<table class="tbl"><tr><th>FEV1 (% predicted)</th><th>Severity of obstruction (ATS/ERS 2005)</th></tr>
<tr><td>≥70%</td><td>Mild</td></tr><tr><td>60-69%</td><td>Moderate</td></tr><tr><td>50-59%</td><td>Moderately severe</td></tr><tr><td>35-49%</td><td>Severe</td></tr><tr><td>&lt;35%</td><td>Very severe</td></tr></table>
<p><b>Bronchodilator response (reversibility):</b> <span class="k">FEV1 up &gt;12% and at least 200 mL after a bronchodilator</span> (ATS/ERS, adults over 11; the Canadian CACG version uses 180 mL). The 12% is a statistical cut-off (95% of normal people change less), not proof of disease.</p>
<div class="tree"><b>Primary-care flow for obstruction</b><ul><li>FEV1/FVC &lt;LLN → obstructive defect<ul><li>FVC normal → <b>pure obstruction</b>: reversible with a β-agonist → <b>suspect asthma</b>; not reversible → <b>suspect COPD</b></li><li>FVC low → combined obstruction and restriction, or hyperinflation: reversible with FEV1 improving → suspect asthma; otherwise → full PFTs</li></ul></li><li>Ratio normal but FVC low → possible restrictive defect → full PFTs, refer if moderate to severe</li></ul></div>
<div class="case"><b>Slide case:</b> 26-year-old non-smoker, exertional dyspnea for years, allergic to dust mites and moulds. FEV1 1.80 L (54%), FVC 3.30 L (85%), ratio 0.55. After bronchodilator FEV1 2.76 L, +960 mL (+53%). Moderate obstruction with a significant bronchodilator response: consistent with asthma.</div>
<p class="small">The guide's case slide calls this "moderate obstruction"; with FEV1 at 54% its own severity table would call it moderately severe, and the closing slide says "severe". The point is the same: obstruction that reverses.</p>
`},
{t:"Lung volumes: hyperinflation, gas trapping, restriction",lo:[1,2],y:"H",h:`
<p class="why">Spirometry cannot see the air left behind; static volumes tell you whether a lung is overfull (obstruction with trapping) or too small (restriction).</p>
<p><b>How:</b> most commonly the <span class="k">body box (body plethysmography), based on Boyle's law P1V1 = P2V2</span>: the patient pants against a closed shutter in a sealed box, and the pressure changes give the gas volume in the chest. The other methods use inert gases (helium and nitrogen).</p>
<ul><li><b>TLC</b> (total lung capacity): the maximum air the lungs can hold. <span class="k">TLC &gt;ULN (&gt;120%) = hyperinflated; TLC &lt;LLN (&lt;80%) = restricted</span>.</li>
<li><b>RV</b> (residual volume): air left after a full exhalation, i.e. how well the lungs empty. <span class="k">RV &gt;ULN (&gt;120%) = gas trapping</span>, which can lead to hyperinflation.</li></ul>
<div class="tree"><b>2021 ATS/ERS lung volume flow</b> (ratios: FRC/TLC or RV/TLC)<ul><li>TLC &lt;5th percentile → <b>restriction</b><ul><li>Ratios not high → <b>simple restriction</b></li><li>Ratios &gt;95th → FEV1/FVC &lt;5th: <b>mixed disorder</b>; otherwise <b>complex restriction</b></li></ul></li><li>TLC &gt;95th percentile → possible hyperinflation: ratios &gt;95th = <b>hyperinflation</b>; otherwise <b>large lungs</b></li><li>TLC normal → ratios &gt;95th = <b>hyperinflation</b> (trapping); otherwise <b>normal lung volumes</b></li></ul></div>
<p><b>Restriction</b> comes in two kinds: <b>parenchymal</b> (the lung itself, e.g. fibrosis) and <b>extra-parenchymal</b> (not the lung: chest wall such as kyphoscoliosis or gross obesity, or muscles). On spirometry FEV1 and FVC fall together, so the ratio is normal or high (the guide's restriction curve shows a ratio of 1.00, high flows, low vital capacity). <span class="k">Telling the two kinds apart requires the diffusion capacity.</span></p>
<table class="tbl"><tr><th>Slide example</th><th>Key numbers</th><th>Reading</th></tr>
<tr><td>23 F, smoker</td><td>Ratio 57 (below LLN); TLC 115%; RV 201%</td><td>Obstruction with gas trapping, TLC not hyperinflated</td></tr>
<tr><td>78 F, never smoker</td><td>Ratio 65 (at LLN, z −1.65); TLC 123%; RV 155%</td><td>Obstruction with hyperinflation and gas trapping</td></tr>
<tr><td>Hispanic patient, never smoker</td><td>Ratio 88 (normal); TLC 73% (z −2.20); RV 112%</td><td>Restriction</td></tr>
<tr><td>69 F, never smoker</td><td>Ratio 86; TLC 71%; DLCO 69% (z −2.08)</td><td>Restriction with low DLCO: parenchymal</td></tr></table>
`},
{t:"Diffusion capacity: which restriction, and isolated low DLCO",lo:[1,2],y:"H",h:`
<p class="why">DLCO is the only test that looks at the alveolar-capillary membrane and its blood flow, so it separates lung disease from chest wall disease and picks up vascular disease that spirometry misses.</p>
<p><b>Method:</b> the single-breath method (preferred): a TLC breath of a gas with a little carbon monoxide, held, then the fall in alveolar CO concentration is measured per unit time per unit CO driving pressure. CO crosses the same membrane as O2 and binds hemoglobin avidly, so its uptake depends on <b>perfusion</b> (and hemoglobin), <b>membrane thickness</b> and the <b>alveolar volume and surface area</b>. <span class="k">KCO = DLCO/VA</span> (transfer per litre of alveolar volume).</p>
<div class="cmp"><div><h5>Restriction + low DLCO</h5><ul><li><b>Parenchymal</b> (intra-parenchymal) restriction, e.g. interstitial lung disease or fibrosis</li></ul></div><div><h5>Restriction + preserved DLCO</h5><ul><li><b>Extra-parenchymal</b> restriction: chest wall, obesity, neuromuscular weakness</li></ul></div></div>
<p><b>Isolated low DLCO</b> (spirometry and volumes normal): <span class="k">anemia; pulmonary vascular disorders (pulmonary embolism, acute or chronic; pulmonary hypertension); early ILD without restriction; non-obstructive emphysema; pneumonia</span>.</p>
<p><b>2021 ATS/ERS DLCO flow:</b> DLCO &lt;LLN → look at VA: <b>VA normal</b> → pulmonary vascular problem (PH, PE, vasculitis), emphysema with preserved volume, early ILD, anemia; <b>VA low</b> → look at KCO: low or normal → loss of alveolar-capillary structure with loss of volume (emphysema, ILD); high → localised loss of volume (pneumonectomy) or incomplete expansion (poor deep breath, neuromuscular). <b>DLCO &gt;ULN</b> → increased blood flow (left-to-right shunt, asthma, obesity), erythrocytosis, alveolar hemorrhage (the slide's example: DLCO 140%).</p>
<div class="case"><b>Slide example (COPD):</b> 77 M, 64 pack-years. FEV1 62%, ratio 48 (z −2.89); after bronchodilator FEV1 +7%, ratio still 44 (not reversible). TLC 117%, RV 174% (gas trapping). DLCO 54% (low). Fixed obstruction with gas trapping and a low DLCO: emphysema.</div>
`},
{t:"Reading a full report in three steps",lo:[2],y:"M",h:`
<p class="why">The lecture's own interpretation strategy; doing it in order stops you calling a hyperinflated COPD lung "restricted" or missing a vascular cause.</p>
<ol class="steps"><li><b>Spirometry:</b> FEV1/FVC ratio (&lt;0.7 or &lt;LLN = obstruction), FEV1 for severity, pre/post bronchodilator for a response.</li>
<li><b>Static lung volumes:</b> hyperinflation (if obstruction present) or restriction.</li>
<li><b>Diffusion capacity:</b> reduced or preserved; it guides the anatomical site of a restriction, and an isolated low value needs its own cause.</li></ol>
<p>The 2021 spirometry flow: FEV1/FVC &gt;5th percentile and FVC &gt;5th → normal; ratio normal but FVC low → possible restriction or non-specific pattern; ratio low and FVC normal → airflow obstruction; both low → possible mixed disorder. The last two of these need lung volumes.</p>
<div class="box"><b>The lecture's three knowledge questions:</b> (1) the two spirometry signs of obstruction: <span class="k">FEV1/FVC &lt;0.7 and a scooped flow-volume loop</span>; (2) the two types of restriction, parenchymal and extra-parenchymal, told apart by <span class="k">DLCO</span>; (3) causes of an isolated low DLCO: anemia, pulmonary vascular disease (PE, PH), early ILD.</div>
<p class="small">The 2021 ATS/ERS table on the slides gives a newer bronchodilator response cut-off (&gt;10% of the predicted value in FEV1 or FVC) than the 12% and 200 mL used in the rest of this module and in the asthma criteria; the 12% and 200 mL rule is the one used throughout the block.</p>
`},
{t:"Race-based adjustments: history and why they are being dropped",lo:[3,4,5,6],y:"L",h:`
<p class="why">The reference equation can move a patient across the line between normal and abnormal without any change in their lungs, which changes who gets investigated and treated.</p>
<ul><li><b>Origins:</b> race-based interpretation of lung function dates back to 1785; early observers (Thomas Jefferson; later the slaveholder Samuel Cartwright, who quantified a 20% difference) attributed differences to inherent biology rather than social or environmental conditions. By 1920 race differences were in clinician handbooks; a 1999 study set the modern standards, and GLI 2012 had race- and ethnicity-specific groups built into PFT software.</li>
<li><b>What the adjustment did:</b> assumed 10-15% smaller lung capacity for Black patients and 4-6% smaller for Asian patients than for White patients with the same age, height and sex.</li>
<li><b>Why it is questioned:</b> race is a social classification; differences may reflect exposures, socioeconomic status and nutrition; racial groups contain genetic and physiological variation; categories vary between countries; unmeasured confounding; a good statistical fit is not a good clinical threshold. Race-based equations <b>normalize differences that come from preventable or modifiable exposures</b>.</li>
<li><b>Evidence (NEJM 2024):</b> race-neutral equations increased findings of obstruction in Black, Hispanic and White patients; non-obstructive findings more than doubled in Black patients and fell by a factor of 3 to 4 in White and Hispanic patients. Race-specific equations can make a low FVC (possible restriction) look normal in Black patients, leading to underdiagnosis.</li></ul>
<div class="case"><b>Worked example:</b> 45-year-old Black woman with progressive exertional dyspnea, FEV1 2.4 L. Race-specific predicted 2.8 L → 86%; race-neutral predicted 3.1 L → <b>77%</b>. The measurement did not change, only the percentage predicted.</div>
<p><b>Consequences:</b> delayed investigation, referral, assessment for pulmonary rehabilitation or lung transplant, employment eligibility and insurance benefits. Similar race adjustments have been used in kidney function estimation. <b>Take-home:</b> judge abnormality with symptoms, exposures, history, other findings and the LLN, not % predicted alone; current guidelines recommend race-neutral equations alongside a thorough clinical assessment.</p>
`}],
rr:["PFTs look at airways, alveoli, chest bellows (lung, diaphragm, chest wall) and pulmonary vessels.","Spirometry is effort dependent: full breath in, blast out, keep going; FEV1 = volume in 1 s, FVC = total; FEV1/FVC = Tiffeneau index.","LLN = 5th percentile (z ≈ −1.65); GLI equations ages 3-95, now race-neutral (LHSC since 2023); severity by z-score: mild to −2.5, moderate to −4.0, severe below.","Obstruction = FEV1/FVC <0.7 (or <LLN) + scooped flow-volume loop; severity by FEV1; significant bronchodilator response = FEV1 >12% and ≥200 mL.","Body box uses Boyle's law (P1V1 = P2V2); also inert gas (He, N2).","TLC >120% = hyperinflation; TLC <80% = restriction; RV >120% = gas trapping.","Restriction: FEV1 and FVC fall together, ratio normal or high; DLCO low = parenchymal (ILD), DLCO normal = extra-parenchymal (chest wall, obesity, muscle).","Isolated low DLCO: anemia, PE, pulmonary hypertension, early ILD, non-obstructive emphysema, pneumonia; high DLCO: shunt, asthma, obesity, erythrocytosis, alveolar hemorrhage.","Three steps: spirometry → volumes → diffusion.","Race-specific equations hid disease (FEV1 86% vs 77% predicted for the same 2.4 L); judge with symptoms and LLN."],
cards:[["Name three contraindications to spirometry.","Any of: aneurysm (cerebral, thoracic, abdominal), recent brain/eye/chest/abdominal surgery, BP >200/120, recent MI or arrhythmia or PE, pneumothorax, unexplained hemoptysis, contagious infection such as TB, strain syncope."],["What is the FEV1/FVC ratio also called?","The Tiffeneau index."],["Describe the FVC manoeuvre.","Deep inspiration to full, rapid forceful exhalation, prolonged expiratory effort, repeated for reproducibility."],["Which lung volumes can spirometry not measure?","Residual volume (and so FRC and TLC); these need body plethysmography or inert gas."],["What determines a patient's predicted values?","Age, sex at birth and height (arm span if unable to stand)."],["Define the lower limit of normal.","The 5th percentile of healthy people of the same age, sex and height (z-score about −1.65)."],["2021 z-score severity bands?","Mild −1.65 to −2.5; moderate −2.51 to −4.0; severe below −4.1."],["Which reference equations does the current standard recommend?","GLI equations (race-neutral GLI Global); LHSC/SJHC switched to race-neutral values in 2023."],["Two spirometry signs of obstruction?","FEV1/FVC <0.7 (or <LLN) and a scooped (concave) expiratory flow-volume loop."],["How is the severity of obstruction graded?","By FEV1 (z-score or % predicted)."],["FEV1 % predicted cut-offs for obstruction severity (ATS/ERS 2005)?","Mild ≥70, moderate 60-69, moderately severe 50-59, severe 35-49, very severe <35."],["Significant bronchodilator response in adults?","FEV1 rises >12% and at least 200 mL."],["Pure obstruction that reverses with a β-agonist suggests?","Asthma; obstruction that does not reverse suggests COPD."],["What law does body plethysmography use?","Boyle's law: P1V1 = P2V2."],["TLC above 120% predicted means?","Hyperinflation."],["TLC below 80% predicted means?","Restriction."],["RV above 120% predicted means?","Gas trapping."],["Spirometry pattern in restriction?","FEV1 and FVC both reduced, ratio normal or high, high flows for the volume."],["What test separates parenchymal from extra-parenchymal restriction?","Diffusion capacity (DLCO): low in parenchymal, preserved in extra-parenchymal."],["Examples of extra-parenchymal restriction?","Kyphoscoliosis, gross obesity, neuromuscular weakness (chest wall and muscles)."],["How is DLCO measured?","Single-breath method: a TLC breath with a little CO; the fall in alveolar CO per unit time per unit driving pressure."],["What is KCO?","DLCO divided by alveolar volume (VA)."],["Causes of an isolated low DLCO?","Anemia, pulmonary embolism, pulmonary hypertension, early ILD, non-obstructive emphysema, pneumonia."],["A patient with a recent PE and lingering dyspnea: which test is abnormal?","Diffusion capacity alone."],["Causes of a high DLCO?","Increased pulmonary blood flow (left-to-right shunt, asthma, obesity), erythrocytosis, alveolar hemorrhage."],["Fixed obstruction, high RV and low DLCO points to?","Emphysema (COPD)."],["Three-step order for reading PFTs?","Spirometry (ratio, FEV1, bronchodilator), then lung volumes, then diffusion capacity."],["How much smaller were lung capacities assumed for Black and Asian patients by race-based equations?","10-15% for Black and 4-6% for Asian patients."],["FEV1 2.4 L: % predicted with race-specific vs race-neutral equations in the slide case?","86% (predicted 2.8 L) vs 77% (predicted 3.1 L)."],["Main harm of race-specific equations?","They normalize lower values, so disease (e.g. restriction) is underdiagnosed and investigation, referral and benefits are delayed."]]},
{id:"r6-obstr",title:"Obstructive Lung Disease: Asthma and COPD",who:"Dr. Yamashita",y:3,mins:45,
big:"COPD and asthma both obstruct airflow, but COPD's obstruction is fixed (alveolar attachments destroyed, airways scarred, mostly from smoking) while asthma's is variable (inflamed, twitchy airways that open with a bronchodilator); so COPD is treated by emptying the lungs (long-acting bronchodilators) and stopping smoking, and asthma by treating the inflammation (inhaled corticosteroids), with biologics for severe phenotypes.",
los:["Understand the definitions, epidemiology and societal impact of obstructive lung diseases","Identify spirometric patterns in obstructive airway disease","Define the basic physiology and pathophysiology of obstructive airway diseases and understand the concept of dynamic hyperinflation","Define treatment strategies for obstructive lung diseases based on underlying pathophysiology"],
secs:[
{t:"Two obstructive diseases: fixed vs variable",lo:[1],y:"M",h:`
<p class="why">Every later choice (which test proves it, which drug comes first) follows from whether the obstruction is fixed or variable.</p>
<div class="cmp"><div><h5>COPD (GOLD definition)</h5><ul><li>A common, preventable and treatable disease of <b>persistent respiratory symptoms and airflow limitation</b> from airway and/or alveolar abnormalities</li><li>Usually caused by significant exposure to noxious particles or gases, with host factors (including abnormal lung development)</li><li>Main cause: smoking</li><li>Obstruction is <span class="k">fixed</span>: destruction of airways and alveoli</li></ul></div><div><h5>Asthma (GINA definition)</h5><ul><li>A heterogeneous disease, usually with <b>chronic airway inflammation</b></li><li>A history of wheeze, shortness of breath, chest tightness and cough that <b>vary over time and in intensity</b></li><li>With <b>variable expiratory airflow limitation</b></li><li>Obstruction is <span class="k">variable</span>: inflammation in the airways</li></ul></div></div>
<p>Because asthma varies, <b>a normal PFT between attacks does not exclude asthma</b>; persistent obstruction is the hallmark of COPD.</p>
`},
{t:"Burden and the smoking story",lo:[1],y:"L",h:`
<p class="why">The scale of these diseases, and how much of COPD is preventable, is why spirometry and smoking cessation matter in primary care.</p>
<ul><li><b>Smoking and COPD (US data):</b> smoking is linked to up to 90% of COPD deaths; male smokers are 26 times and female smokers 22 times more likely to die of COPD than non-smokers. The slides show decades of tobacco advertising aimed at women and doctors.</li>
<li><b>Fletcher-Peto curve:</b> FEV1 (as % of the value at 25) falls slowly in never smokers and in people not susceptible to smoke, and steeply in susceptible smokers, crossing the disability and death lines. Stopping at 45 or 65 does not restore lost function but returns the slope of decline toward normal.</li>
<li><b>Asthma in Canada:</b> 317 people diagnosed every day (115,832 a year); 290 a day need emergency care (105,927 visits a year); about $52 billion a year in economic burden. In Ontario, 1 in 4 children is affected and 1 in 3 people will develop asthma in their lifetime (2,044,161 living with asthma in 2015).</li></ul>
`},
{t:"COPD on spirometry: fixed obstruction and staging",lo:[2],y:"H",h:`
<p class="why">COPD cannot be diagnosed without spirometry, and its stage is simply the post-bronchodilator FEV1.</p>
<ul><li>Consider COPD in anyone with dyspnea, chronic cough or sputum, and/or exposure to risk factors. <span class="k">A post-bronchodilator FEV1/FVC &lt;0.70 confirms persistent airflow limitation</span>, and so COPD in a patient with appropriate symptoms and exposures. Peak flow alone is not enough (good sensitivity, weak specificity).</li>
<li>Flow-volume loop: the obstructive curve is the one with a low peak and a <b>scooped</b> fall (curve B on the slide; a tall narrow curve is restriction, a full triangle is normal).</li></ul>
<table class="tbl"><tr><th>COPD stage (CTS 2008)</th><th>Post-bronchodilator spirometry</th></tr>
<tr><td>Mild</td><td>FEV1 ≥80% predicted, FEV1/FVC &lt;0.7</td></tr>
<tr><td>Moderate</td><td><span class="k">50% ≤ FEV1 &lt;80%</span>, FEV1/FVC &lt;0.7</td></tr>
<tr><td>Severe</td><td>30% ≤ FEV1 &lt;50%, FEV1/FVC &lt;0.7</td></tr>
<tr><td>Very severe</td><td>FEV1 &lt;30%, FEV1/FVC &lt;0.7</td></tr></table>
<div class="case"><b>Slide example:</b> 51 M, 25 years of smoking. FEV1 1.11 L (35%), FEV1/FVC 29%; after bronchodilator FEV1 +4%. Severe obstruction that does not reverse: COPD. A CT from the same deck shows emphysema (black, destroyed lung).</div>
<p class="small">This staging (CTS/GOLD, by FEV1 % predicted with a 0.7 ratio) differs from the general ATS/ERS severity bands in the PFT module (mild ≥70%, moderate 60-69% and so on). Use this table when a question asks for the stage of COPD.</p>
`},
{t:"Asthma on spirometry: proving variable obstruction",lo:[2],y:"H",h:`
<p class="why">Asthma must be confirmed objectively; the criteria differ for adults and children, and a challenge test is the answer when spirometry is normal.</p>
<table class="tbl"><tr><th>Test</th><th>Children (6 and over)</th><th>Adults</th></tr>
<tr><td><b>Preferred:</b> spirometry with reversible obstruction: low FEV1/FVC</td><td>&lt;LLN (&lt;0.8-0.9)</td><td><span class="k">&lt;LLN (&lt;0.75-0.8)</span></td></tr>
<tr><td>AND FEV1 rise after a bronchodilator or a course of controller</td><td>≥12%</td><td><span class="k">≥12% and at least 200 mL</span></td></tr>
<tr><td><b>Alternative:</b> PEF rise after bronchodilator or controller</td><td>≥20%</td><td>60 L/min (minimum ≥20%)</td></tr>
<tr><td>OR PEF diurnal variation</td><td>Not recommended</td><td>&gt;8% (twice-daily readings); &gt;20% (multiple daily readings)</td></tr>
<tr><td><b>Alternative:</b> positive challenge</td><td colspan="2"><span class="k">Methacholine PC20 &lt;4 mg/mL</span> (4-16 borderline, &gt;16 negative); or exercise: ≥10-15% fall in FEV1 after exercise</td></tr></table>
<ul><li>The <b>peak flow diary</b> on the slides shows the variability: readings swing between the personal best (575 L/min) and deep dips below 80% of best.</li>
<li>Asthma example: FEV1 87% predicted, ratio 69; after bronchodilator FEV1 +18% (3.73 → 4.41 L). Reversible obstruction.</li>
<li>If spirometry is normal on the day but the story fits, a <b>methacholine challenge</b> (an inhaled bronchoconstrictor, given in rising doses while FEV1 is rechecked) shows hyperresponsive airways.</li>
<li>Hyperinflation (TLC ≥120%) is not diagnostic of asthma: any obstructive disease can cause it.</li></ul>
`},
{t:"Why the airways narrow",lo:[3],y:"M",h:`
<p class="why">The mechanism decides the drug: you cannot reinflate destroyed attachments, but you can calm inflamed, constricted airways.</p>
<div class="cmp"><div><h5>COPD</h5><ul><li>Normally small airways are <b>held open by alveolar attachments</b> pulling outward on their walls</li><li>In COPD the airway is obstructed by: <span class="k">loss of attachments</span> (disrupted alveolar walls, emphysema), <b>mucosal inflammation and fibrosis</b>, and <b>mucus hypersecretion</b> plugging the lumen</li><li>The narrowed airway collapses on expiration, so air is trapped</li></ul></div><div><h5>Asthma</h5><ul><li>Two processes: <span class="k">inflammation</span> (thickened, swollen bronchi filled with mucus) and bronchoconstriction (tight smooth muscle)</li><li>Type 2 pathway: allergen taken up by antigen-presenting cells → CD4 T cells become <b>Th2</b> cells (IL-4) → eosinophils, mast cells (histamine, leukotrienes) and plasma cells (IgE)</li><li>Result: airway edema, goblet cell hyperplasia, subepithelial fibrosis and smooth muscle hyperresponsiveness</li></ul></div></div>
`},
{t:"Dynamic hyperinflation",lo:[3],y:"H",h:`
<p class="why">This is why COPD (and asthma attacks) cause breathlessness on exertion: each breath starts from a higher volume, where breathing is harder, and there is no room left to breathe deeper.</p>
<ol class="steps"><li><b>Normal lung:</b> at rest the lung empties back to the same <b>end-expiratory lung volume (EELV)</b>, about 50% of TLC. With exercise the tidal volume grows and the lung still returns to that baseline, using the reserve above.</li>
<li><b>COPD:</b> the lung already starts higher (about 65% of TLC) because narrowed airways empty slowly. With exercise, breathing faster leaves <b>less time to exhale</b>, so each breath begins before the last one has finished emptying ("breath stacking"). <span class="k">EELV rises with exercise intensity: dynamic hyperinflation</span>.</li>
<li>Tidal breaths are pushed up toward TLC, so the inspiratory reserve shrinks and tidal volume cannot rise; the patient becomes breathless and stops.</li></ol>
<p><b>Why high volumes cost more work:</b> the lung pressure-volume curve flattens near TLC (and the inflation and deflation limbs differ, hysteresis). The same change in volume needs a much larger change in pressure at high lung volume, so breathing on the top of the curve is hard work.</p>
<div class="box">Dynamic hyperinflation can occur in <b>both COPD and asthma</b>. Bronchodilators act as "<b>lung emptyers</b>": by opening the airways they let the lung empty further and bring EELV down.</div>
`},
{t:"Treating COPD: empty the lungs, stop smoking",lo:[4],y:"H",h:`
<p class="why">COPD treatment is a staircase added as disease worsens; the first rung, smoking cessation, is the only thing that changes the course of lung function.</p>
<p><b>The CTS 2008 staircase</b> (as lung function and MRC dyspnea score worsen, from early diagnosis with spirometry to end-of-life care): <span class="k">smoking cessation, exercise and self-management education → PRN short-acting bronchodilator(s) → long-acting bronchodilator(s) → pulmonary rehabilitation → ICS/LABA → oxygen → surgery</span>.</p>
<p><b>COPD 2021</b> builds the same way: integrated care (smoking cessation, exercise, self-management, device technique, education) + vaccinations + short-acting bronchodilator PRN → inhaled long-acting therapies → pulmonary rehabilitation → oral therapies → long-term oxygen ± non-invasive ventilation → lung transplantation; with prevention and treatment of acute exacerbations (AECOPD) and assessment for features of asthma along the way.</p>
<ul><li><b>Long-acting bronchodilators</b> (the "lung emptyers"): <b>LABA</b>, <b>LAMA</b>, or both in one inhaler (LABA/LAMA). 1997 care was a short-acting inhaler, a LABA and oral theophylline.</li>
<li><span class="k">ICS in COPD</span> only for: moderate or severe COPD with persistent symptoms <b>despite optimal bronchodilators</b>; mild to severe COPD with <b>frequent exacerbations</b>; asthma/COPD overlap (ACOS).</li>
<li><b>Triple therapy:</b> long-acting anticholinergic + long-acting β-agonist + inhaled corticosteroid.</li>
<li><span class="k">Smoking cessation</span>: stopping at 45 or 65 flattens the decline in FEV1 (Fletcher-Peto); in a 2013 NEJM study, stopping by 25-34 gained about 10 years of life compared with continuing to smoke.</li></ul>
<p class="small">The current (2023) CTS COPD drug algorithm, by symptoms and exacerbation risk, is in the Respiratory Pharmacology lecture.</p>
`},
{t:"Treating asthma: inflammation first, then phenotype",lo:[4],y:"H",h:`
<p class="why">Because asthma is an inflammatory disease, the backbone is an inhaled corticosteroid; severe asthma is then split by its inflammation type into the patients who will respond to a biologic.</p>
<p><b>CTS 2021 asthma management continuum</b> (preschoolers, children and adults), bottom up:</p>
<ol class="steps"><li><b>Confirm the diagnosis</b>; environmental control, education and a written action plan.</li>
<li><b>Reliever:</b> SABA, or budesonide/formoterol (bud/form, ≥12 years), as needed.</li>
<li><span class="k">Inhaled corticosteroid (ICS)</span> controller; second line, a leukotriene receptor antagonist (LTRA). Doses (fluticasone propionate HFA or equivalent, mcg/day): low ≤250 (≥12 yrs), ≤200 (6-11), &lt;200 (1-5); medium 251-500, 201-400, 200-250; high &gt;500, &gt;400, refer.</li>
<li><b>Add-on:</b> ≥12 yrs add LABA; 1-11 yrs increase ICS. Then ≥12 yrs add LTRA and/or tiotropium; 6-11 yrs add LABA or LTRA.</li>
<li><b>Severe asthma</b>: refer (CTS 2017 severe asthma statement).</li></ol>
<p><b>Regularly reassess:</b> control, risk of exacerbation, spirometry or PEF, inhaler technique, adherence, triggers, comorbidities (sputum eosinophils in specialist centres).</p>
<p><b>Uncontrolled vs severe asthma</b> in five steps: confirm the diagnosis → assess adherence, inhaler technique and environment → rule out mimickers, comorbidities and alternative diagnoses → only then call it <b>severe asthma</b> → characterize the phenotype.</p>
<p><b>Severe asthma continuum (2017):</b> high-dose ICS + LABA ± LTRA ± tiotropium ± theophylline; assess phenotype (blood eosinophils, total IgE, aeroallergen testing ± sputum eosinophils ± FeNO); then tailor: <b>omalizumab</b> (sensitized to ≥1 perennial allergen and total IgE 30-1300 IU/mL at 6-12 yrs, 30-700 IU/mL ≥12 yrs), macrolides, <b>anti-IL-5</b> (eosinophils ≥150 cells/µL at initiation or ≥300 in the past 12 months for mepolizumab; ≥400 reslizumab; ≥300 benralizumab), and chronic prednisone last.</p>
<table class="tbl"><tr><th>Anti-IL-5 drug</th><th>Eosinophil cut-off</th><th>Exacerbation reduction vs placebo</th><th>FEV1 gain</th></tr>
<tr><td>Benralizumab</td><td>≥300 cells/µL</td><td>28-51%</td><td>116-159 mL</td></tr>
<tr><td>Mepolizumab</td><td>≥150 at screening or ≥300 in previous year</td><td>53%</td><td>98 mL</td></tr>
<tr><td>Reslizumab</td><td>≥400 cells/µL</td><td>50-59%</td><td>90-126 mL</td></tr></table>
<p><b>Personalized medicine:</b> one standard therapy for everyone leaves most patients with an inadequate response; testing to find each patient's type lets treatment match the individual.</p>
`}],
rr:["COPD: persistent symptoms + fixed airflow limitation from noxious exposure, mainly smoking; asthma: chronic inflammation + variable symptoms + variable expiratory airflow limitation.","Normal PFT between attacks does not rule out asthma; persistent obstruction is COPD's hallmark.","COPD confirmed by post-bronchodilator FEV1/FVC <0.70; stage by FEV1: mild ≥80, moderate 50-79, severe 30-49, very severe <30%.","Adult asthma: FEV1/FVC <LLN (0.75-0.8) + FEV1 ↑ ≥12% and ≥200 mL; children ≥12%; PEF ↑ 60 L/min (≥20%) or diurnal variation >8%/>20%; methacholine PC20 <4 mg/mL; exercise FEV1 ↓ ≥10-15%.","COPD narrowing: lost alveolar attachments, mucosal inflammation and fibrosis, mucus; asthma: inflammation (Th2, eosinophils, IgE) + bronchoconstriction.","Dynamic hyperinflation: fast breathing with slow emptying raises EELV with exercise (COPD and asthma); bronchodilators are lung emptyers.","COPD staircase: smoking cessation/exercise/education → PRN SABD → long-acting bronchodilator → pulmonary rehab → ICS/LABA → O2 → surgery.","ICS in COPD only for persistent symptoms despite optimal bronchodilators, frequent exacerbations or asthma/COPD overlap; triple = LAMA + LABA + ICS.","Asthma: confirm, educate, reliever (SABA or bud/form) + ICS (LTRA second line) → ≥12 add LABA → add LTRA/tiotropium → refer severe.","Severe asthma: check adherence and technique and mimickers first; phenotype → omalizumab (IgE), anti-IL-5 (eosinophils)."],
cards:[["Main cause of COPD?","Smoking."],["GOLD definition of COPD in one line?","A preventable, treatable disease of persistent respiratory symptoms and airflow limitation from airway and/or alveolar abnormalities, usually from noxious particles or gases."],["Key features of the asthma definition?","Chronic airway inflammation, variable respiratory symptoms, and variable expiratory airflow limitation."],["Fixed or variable: COPD and asthma?","COPD fixed (destruction of airways and alveoli); asthma variable (airway inflammation)."],["Does a normal PFT rule out asthma?","No: asthma is variable and spirometry can be normal between episodes."],["What confirms COPD on spirometry?","A post-bronchodilator FEV1/FVC below 0.70 in a patient with symptoms and exposures."],["COPD stage with FEV1 60% predicted and ratio <0.7?","Moderate (50% ≤ FEV1 <80%)."],["COPD stage with FEV1 <30%?","Very severe."],["Adult asthma spirometry criteria?","FEV1/FVC <LLN (about <0.75-0.8) and FEV1 rise ≥12% and at least 200 mL after bronchodilator or controller."],["Children's asthma spirometry criteria?","FEV1/FVC <LLN (about <0.8-0.9) and FEV1 rise ≥12%."],["Positive methacholine challenge?","PC20 <4 mg/mL (4-16 borderline, >16 negative)."],["Positive exercise challenge?","A fall in FEV1 of ≥10-15% after exercise."],["Adult PEF criteria for asthma?","Rise of 60 L/min (minimum ≥20%) after bronchodilator, or diurnal variation >8% (twice daily) or >20% (multiple readings)."],["Symptoms suggest asthma but today's spirometry is normal: next test?","Methacholine challenge."],["Three things that obstruct the airway in COPD?","Loss of alveolar attachments (emphysema), mucosal inflammation and fibrosis, mucus in the lumen."],["Two processes that narrow the airway in asthma?","Inflammation and bronchoconstriction."],["What is dynamic hyperinflation?","A rise in end-expiratory lung volume during exercise because fast breathing leaves too little time to empty narrowed airways."],["Can dynamic hyperinflation happen in asthma?","Yes, in both COPD and asthma."],["Why do bronchodilators help hyperinflation?","They are lung emptyers: open airways empty more fully, lowering EELV."],["Next step for COPD still breathless on PRN short-acting bronchodilator after quitting?","A long-acting bronchodilator (LAMA and/or LABA)."],["Order of the COPD staircase?","Smoking cessation/exercise/education → PRN SABD → long-acting bronchodilator → pulmonary rehab → ICS/LABA → oxygen → surgery."],["Indications for ICS in COPD?","Persistent symptoms despite optimal bronchodilators (moderate/severe), frequent exacerbations, or asthma/COPD overlap."],["What is triple therapy in COPD?","LAMA + LABA + ICS."],["Most effective long-term measure in early COPD?","Smoking cessation."],["Asthma on SABA alone with persistent symptoms: next step?","Keep the SABA as reliever and start an inhaled corticosteroid."],["Cornerstone controller in asthma?","Inhaled corticosteroid; LTRA is second line."],["First add-on to ICS in asthma at ≥12 years?","A LABA (1-11 years: increase the ICS)."],["Steps before labelling asthma severe?","Confirm diagnosis, check adherence, inhaler technique and environment, rule out mimickers and comorbidities, then characterize phenotype."],["Omalizumab criteria in severe asthma?","Sensitization to ≥1 perennial allergen and total IgE 30-700 IU/mL (≥12 yrs) or 30-1300 (6-12 yrs)."],["Which biomarker selects anti-IL-5 therapy?","Blood eosinophils (e.g. ≥150 at start or ≥300 in past year for mepolizumab; ≥400 reslizumab; ≥300 benralizumab)."]]},
{id:"r6-pharm",title:"Respiratory Pharmacology",who:"Dr. Mackenzie",y:2,mins:60,
big:"Airway drugs either open the airway (β2 agonists raise cAMP to relax smooth muscle; anticholinergics block the vagal M3 signal; xanthines are weak extras) or cool the inflammation (inhaled corticosteroids first, then leukotriene blockers, PDE4 inhibitors and biologics against IgE, IL-5, IL-4/13 or TSLP); inhaling them puts a high dose on the airway with little in the blood, unless something like ritonavir stops the liver clearing the swallowed part.",
los:["Review the classes and mechanisms of action of drugs used for airway diseases: bronchodilators, anti-inflammatory drugs and monoclonal antibodies","Understand the potential adverse effects of these drugs","Identify the potential for drug-drug interactions"],
secs:[
{t:"How airway tone is controlled",lo:[1],y:"M",h:`
<p class="small">The calendar lists Respiratory Pharmacology 1 and 2 as two modules; both use this one deck (Parts 1 to 3), so it is one lecture here.</p>
<p class="why">Each bronchodilator targets one of these receptors, so the receptor map predicts both what a drug does and its side effects.</p>
<p>Airway smooth muscle tone is set by triggers acting through the <b>epithelium</b> (which releases relaxing factors and constrictors such as endothelin-1), <b>inflammatory cell mediators</b> and <b>nerves</b>.</p>
<div class="cmp"><div><h5>Parasympathetic (cholinergic): constrict</h5><ul><li>ACh release causes <b>bronchoconstriction, mucus secretion and bronchial vasodilation</b></li><li>The major neural bronchoconstrictor mechanism and main determinant of airway calibre (normal cholinergic tone)</li><li>Fibres from the nucleus ambiguus run in the <b>vagus</b> to ganglia in the airway wall; short postganglionic fibres reach smooth muscle and glands</li><li>Innervation is greatest in <b>large airways</b>, but muscarinic receptors are on smooth muscle in all airways</li></ul></div><div><h5>Sympathetic: dilate</h5><ul><li>Sympathetic innervation is <b>sparse</b>; no functional innervation of human airway smooth muscle has been shown</li><li>Regulates bronchial blood flow (less so mucus) and modulates the parasympathetic ganglia</li><li>Yet <span class="k">β2 receptors are abundant on airway smooth muscle</span>; adrenergic tone comes mainly from <b>circulating epinephrine</b></li></ul></div></div>
<table class="tbl"><tr><th>Receptor</th><th>Effect in the lung (and elsewhere)</th></tr>
<tr><td><b>M3</b></td><td><span class="k">Bronchoconstriction</span>; mucus (with M1); vasodilation via endothelial NO</td></tr>
<tr><td>M2</td><td>Inhibitory autoreceptor on cholinergic nerves: limits ACh release and vagal bronchoconstriction</td></tr>
<tr><td><b>β2</b> (2/3 of lung β receptors)</td><td>Bronchodilation, vasodilation, uterine relaxation, glycolysis, direct effect on skeletal muscle; on smooth muscle, epithelium, vessels, glands</td></tr>
<tr><td>β1</td><td>Submucosal glands; heart: tachycardia, contractility</td></tr>
<tr><td>α</td><td>Smooth muscle contraction (arteries, veins, gut, uterus, bronchi)</td></tr>
<tr><td>β3</td><td>Lipolysis, insulin release, gut relaxation</td></tr></table>
<p>β agonists work equally well in <b>large and small airways</b>. Norepinephrine is cleared by neuronal reuptake (MAO) and by COMT.</p>
`},
{t:"Getting drug to the airway: inhalers and particle size",lo:[1,2],y:"H",h:`
<p class="why">Inhalation is why airway drugs are safe: the dose lands where it is needed and most of the rest is destroyed before reaching the blood.</p>
<ul><li><b>Inhaled (topical) delivery</b> gives high local concentrations with low systemic delivery, so maximal bronchodilation with the fewest side effects (oral and injected routes give more side effects for the same effect).</li>
<li><span class="k">Particle size: &gt;10 µm lands in the mouth and oropharynx; &lt;0.5 µm reaches the alveoli and is breathed out; 1-5 µm is most effective.</span></li>
<li><span class="k">Only about 10-20% of an inhaled dose reaches the lung; 80-90% is swallowed</span>. The lung fraction is absorbed completely into the blood; the swallowed fraction is absorbed from the gut and largely inactivated on first pass through the liver.</li>
<li>Good topical drugs: right particle size, lipophilicity, <b>low systemic activity of the swallowed drug (high first-pass metabolism)</b>, and a <b>high therapeutic ratio</b> (high local potency, low systemic potency after absorption).</li></ul>
<table class="tbl"><tr><th>Device</th><th>Key points</th></tr>
<tr><td><b>Metered dose inhaler (MDI)</b></td><td>Inert propellant; needs coordination. <b>Chambers/spacers</b> improve lung deposition and decrease systemic absorption</td></tr>
<tr><td><b>Dry powder inhaler (DPI)</b></td><td>Breath-actuated, less coordination, but needs a <span class="k">deep, forceful inspiration at ≥60 L/min</span>, so it is harder for a very breathless patient</td></tr>
<tr><td>Nebulizer</td><td>Wet nebulization: larger dose, probably more systemic absorption</td></tr>
<tr><td>Soft mist inhaler (SMI)</td><td>Third inhaler type (e.g. Respimat)</td></tr></table>
<p class="small">The deck's question asks how much inhaled drug reaches the lung (5, 30, 50 or 80%); its own figure says 10-20%, and the β-agonist slide says 10-15%. The budesonide figure shows a higher share, about 30%.</p>
`},
{t:"β2 agonists: SABA, LABA and tachyphylaxis",lo:[1,2],y:"H",h:`
<p class="why">The most used respiratory drugs; their two classic exam traps are tolerance from overuse and the deaths from LABA used without a steroid.</p>
<p><b>Mechanism:</b> β2 receptor → Gs → adenylate cyclase → <span class="k">↑ cAMP → smooth muscle relaxation</span>. (The M3 receptor does the opposite: Gq → PLCβ → IP3 → Ca2+ → contraction; PKC from that pathway can uncouple β2 receptors.)</p>
<p><b>Chemistry:</b> substituting the terminal amine gives β1, further substitution β2 selectivity; modifying the catechol ring makes the drug <b>COMT resistant</b>, extending action from 30 minutes to 4-6 hours.</p>
<div class="cmp"><div><h5>Pulmonary effects</h5><ul><li>Bronchodilation, central and peripheral airways</li><li>Enhances mucociliary clearance</li><li>Inhibits mast cell mediator release</li><li>Vasodilator; respiratory stimulant</li></ul></div><div><h5>Adverse effects</h5><ul><li>Pulmonary: hypoxemia</li><li>Skeletal muscle: <span class="k">tremor</span></li><li>CNS: nervousness, anxiety, insomnia</li><li>CV: palpitations, flushing, <b>tachycardia</b>, hypotension</li><li>Metabolic: hypokalemia</li></ul></div></div>
<ul><li><b>SABAs</b> (β2 selective, COMT resistant): <b>salbutamol, terbutaline</b>. <b>LABAs</b>: <b>formoterol, salmeterol, indacaterol</b>.</li>
<li><b>Routes:</b> inhaled preferred (powder, aerosol, nebulized; 10-15% delivered, needs technique, fewest side effects); oral slow with systemic effects, rarely used; parenteral only if critically ill.</li>
<li><b>Indications:</b> acute or recurrent bronchospasm; prophylaxis against induced bronchospasm (e.g. exercise); promoting mucociliary clearance.</li></ul>
<div class="case"><b>Slide case:</b> 32-year-old woman with asthma, URTI 2 months ago, now short of breath, coughing, waking at night; using salbutamol 2 puffs every 2 hours (more than 10 times a day) with little benefit. This is <span class="k">tachyphylaxis (tolerance)</span> with frequent β-agonist use, in both lung and systemic responses: scheduled SABA use gives a smaller FEV1 response by week 6. Her uncontrolled inflammation needs an inhaled steroid, which also reverses β2 tachyphylaxis.</div>
<div class="warn"><b>Clinical pearl:</b> <span class="k">never use LABA monotherapy for asthma</span>: it increased asthma-related deaths (SMART trial: asthma-related deaths 13 vs 3 on salmeterol vs placebo, RR 4.37, mostly in African-American patients). <b>A LABA must be combined with an inhaled steroid</b>, preferably in a single inhaler for adherence.</div>
`},
{t:"Anticholinergics: ipratropium and tiotropium",lo:[1,2],y:"M",h:`
<p class="why">They block the main neural constrictor, which matters most in COPD, and their side effects are simply what blocking acetylcholine everywhere would do.</p>
<ul><li><b>Action:</b> block muscarinic (M3) actions in the lung: <b>bronchoconstriction and mucus secretion</b>.</li>
<li><b>Side effects:</b> <span class="k">dry mouth</span>, raised intraocular pressure, urinary retention, tachycardia.</li></ul>
<table class="tbl"><tr><th>Drug</th><th>Features</th></tr>
<tr><td>Atropine</td><td>Limited by systemic side effects, decreased mucociliary clearance, drying of secretions</td></tr>
<tr><td><b>Ipratropium bromide</b> (SAMA)</td><td>Quaternary ammonium, not absorbed, preferred; generally well tolerated (occasional dry mouth, systemic effects rare); mucociliary clearance not affected; aerosol (MDI or nebulized), <span class="k">4-6 hours</span></td></tr>
<tr><td><b>Tiotropium</b> and other LAMAs</td><td>About 24 hours</td></tr></table>
<p><b>Indications:</b> acute and chronic asthma; COPD.</p>
`},
{t:"Xanthines: theophylline and caffeine",lo:[1],y:"L",h:`
<p class="why">An old oral bronchodilator, now a minor add-on; caffeine is a weak cousin that can affect lung function tests.</p>
<ul><li><b>Chemistry:</b> caffeine = 1,3,7-trimethylxanthine (minor bronchodilator); theophylline = 1,3-dimethylxanthine.</li>
<li><b>Caffeine:</b> even low doses (&lt;5 mg/kg) improve lung function in asthma for up to 2-4 hours, a 5-18% mean difference in FEV1 (modest).</li>
<li><b>Mechanism:</b> weak, non-selective <b>phosphodiesterase (PDE) inhibitor</b> (so more cAMP); <b>adenosine A1 and A2 receptor antagonism</b>; prevents mast cell mediator release; prostaglandin antagonism; inhibition of Ca2+ influx into smooth muscle.</li></ul>
`},
{t:"Glucocorticoids: the anti-inflammatory cornerstone",lo:[1,2],y:"H",h:`
<p class="why">Asthma is an inflammatory, remodelling disease, and inhaled steroids are the only drugs on the slides that treat that, cut exacerbations and reduce deaths.</p>
<p>Asthmatic airways are <b>remodelled</b>: mucous hyperplasia and hypersecretion, thickened basement membrane and more smooth muscle (histology slide).</p>
<p><b>Inhaled steroids</b> are the <span class="k">cornerstone of chronic maintenance therapy in asthma</span>: they reduce symptoms, improve quality of life and lung function, decrease airway hyper-responsiveness, reduce β-agonist tachyphylaxis, control inflammation, reduce the frequency and severity of exacerbations and <b>reduce asthma mortality</b>. On a peak flow chart they raise PEF and reduce its variability over weeks.</p>
<p><b>Mechanism:</b> bind the glucocorticoid receptor in airway epithelial cells → fewer and shorter-lived inflammatory cells, less mucus, less proinflammatory cytokine action. Cellular actions:</p>
<ul><li>Stimulate lipocortin synthesis → <b>phospholipase A2 inhibition</b></li>
<li><span class="k">Inhibit mast cell and basophil mediator release</span>; decrease microvascular permeability and mucus secretion</li>
<li>Inhibit migration and function of neutrophils, eosinophils and macrophages; fewer eosinophils, mast cells and dendritic cells; reduced cytokines (IL-1, IL-2) from lymphocytes</li>
<li>Airway smooth muscle: <b>↑ β2 receptors</b>, ↓ cytokines</li></ul>
<p><b>Pulmonary effects in asthma:</b> block the late (4-8 hour) reaction to allergen; reverse β2 tachyphylaxis; reduce airway hyperresponsiveness (chronic use); improve large and small airway patency.</p>
<p><b>Pharmacodynamics:</b> well absorbed, <b>slow onset (about 4-8 hours)</b>, 92% protein bound, hepatic metabolism, biological half-life 24 hours.</p>
<table class="tbl"><tr><th>Route</th><th>Drugs</th><th>Use and side effects</th></tr>
<tr><td>Inhaled (preferred)</td><td>Beclomethasone, fluticasone, budesonide, ciclesonide, mometasone</td><td>Technique dependent; <span class="k">modest local effects: sore mouth, hoarseness, thrush</span>; systemic effects only at very high doses</td></tr>
<tr><td>Oral</td><td>Prednisone</td><td>Acute exacerbations; minimized for maintenance; many side effects, dose- and time-dependent</td></tr>
<tr><td>Parenteral</td><td>Hydrocortisone, methylprednisolone</td><td>Acute, severe</td></tr></table>
<p><b>Indications:</b> asthma, acute and chronic (major role; caution in children); COPD: acute exacerbations, and maintenance only in a minority (about 15%: severe disease, frequent exacerbators).</p>
<p class="small">ICS dose bands (low, medium, high) are in the Obstructive Lung Disease lecture; the deck also shows the CTS table of equivalent daily doses for each ICS.</p>
`},
{t:"Drug interaction: ritonavir and iatrogenic Cushing's",lo:[2,3],y:"M",h:`
<p class="why">"Inhaled steroids are safe" only holds while the liver clears the swallowed dose; block that and an inhaler becomes systemic steroid therapy.</p>
<div class="case"><b>Slide case:</b> 46-year-old man on inhaled budesonide/formoterol for years. Over 7 months he gains 10 kg and develops a round face, edema and abdominal striae; BP 160/100, glucose 13. He was recently diagnosed with HIV and started antiretroviral therapy <b>including ritonavir</b>.</div>
<ul><li><span class="k">Corticosteroids are metabolized by CYP3A4</span>. For budesonide, about 30% is deposited in the lung and 70% swallowed; first-pass CYP3A4 leaves only about 11% of the swallowed dose orally bioavailable.</li>
<li><span class="k">Ritonavir is a potent CYP3A4 inhibitor</span>: it blocks corticosteroid metabolism, so systemic levels rise → <b>iatrogenic Cushing's syndrome</b>.</li>
<li>Strong CYP3A4 inhibitors: ritonavir, itraconazole, clarithromycin.</li></ul>
`},
{t:"Leukotriene antagonists and PDE4 inhibitors",lo:[1,2],y:"M",h:`
<p class="why">Two oral anti-inflammatory options, each with a narrow niche: leukotriene blockers for triggered bronchoconstriction and rhinitis, roflumilast for bronchitic COPD.</p>
<div class="cmp"><div><h5>Leukotriene receptor antagonists (LTRA)</h5><ul><li><b>Montelukast, zafirlukast</b></li><li>Leukotrienes are potent inflammatory mediators and bronchoconstrictors; LTRAs <b>block the cysteinyl leukotriene receptor (CysLT1)</b> for LTC4, LTD4, LTE4</li><li>Inhibit bronchoconstriction from many challenges (cold air, exercise); anti-inflammatory</li><li><b>Oral</b>; side effects rare (nausea)</li><li>Uses: allergic rhinitis; prevention of exercise-induced bronchoconstriction; post-viral bronchial hyperreactivity (children); second-line asthma controller</li></ul></div><div><h5>PDE4 inhibitor</h5><ul><li><b>Roflumilast</b>: selective phosphodiesterase-4 inhibitor, anti-inflammatory</li><li>Approved for <span class="k">severe COPD with chronic bronchitis</span> to reduce exacerbations</li><li>Common side effects: GI (nausea, vomiting, diarrhea)</li></ul></div></div>
`},
{t:"Monoclonal antibodies for severe asthma",lo:[1],y:"M",h:`
<p class="why">Biologics only work if they hit the inflammation the patient actually has, which is why severe asthma is phenotyped first.</p>
<p><b>Th2 asthma</b> (high periostin, high eosinophils): Th2 cells release IL-4, IL-5 and IL-13 → eosinophils, B cells (IgE), mast cells (leukotrienes) → <b>eosinophilic inflammation</b>, treated by anti-IL-5, anti-IL-13 and ICS. <b>Non-Th2 asthma</b> (Th1, Th17, high neutrophils) gives neutrophilic inflammation. The cascade starts at the epithelium, which releases IL-33, IL-25 and TSLP in response to microbes, pollutants and allergens.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th><th>Use and dosing</th></tr>
<tr><td><b>Omalizumab</b></td><td><span class="k">Anti-IgE</span>: binds free IgE</td><td>Allergic asthma with high total IgE; also chronic idiopathic urticaria, ABPA; SC every 2-4 weeks</td></tr>
<tr><td><b>Mepolizumab</b></td><td><span class="k">Anti-IL-5</span> (humanized)</td><td>Severe eosinophilic asthma; SC every 4 weeks</td></tr>
<tr><td>Reslizumab</td><td>Anti-IL-5</td><td>IV infusion every 4 weeks</td></tr>
<tr><td>Benralizumab</td><td>Anti-IL-5Rα receptor, kills eosinophils by ADCC</td><td>SC every 4 weeks × 3, then every 8 weeks</td></tr>
<tr><td>Dupilumab</td><td>IL-4 and IL-13 inhibitor (reduces type 2 inflammation)</td><td>SC every 2-4 weeks</td></tr>
<tr><td>Tezepelumab</td><td>Anti-TSLP, an epithelial cytokine at the top of the cascade</td><td>Severe asthma</td></tr></table>
`},
{t:"Current guideline algorithms: asthma 2021 and COPD 2023",lo:[1],y:"M",h:`
<p class="why">This is where the drug classes become a plan; COPD drug choice now depends on symptoms and exacerbation risk, not on FEV1 stage alone.</p>
<p><b>Asthma (CTS 2021):</b> the continuum in the Obstructive Lung Disease lecture: reliever SABA or bud/form as needed, ICS controller (LTRA second line), add LABA at ≥12 years, then LTRA and/or tiotropium, severe asthma referred.</p>
<p><b>COPD (CTS 2023 pharmacotherapy):</b></p>
<table class="tbl"><tr><th></th><th>Mild: CAT &lt;10, mMRC 1, FEV1 ≥80%</th><th colspan="2">Moderate and severe: CAT ≥10, mMRC ≥2, FEV1 &lt;80%</th></tr>
<tr><td>Group</td><td>Low symptom burden</td><td>Low AECOPD risk</td><td>High AECOPD risk (higher mortality)</td></tr>
<tr><td>Start</td><td>LAMA or LABA</td><td><span class="k">LAMA/LABA</span></td><td>LAMA/LABA/ICS (reduces mortality)</td></tr>
<tr><td>Escalate</td><td></td><td>LAMA/LABA/ICS</td><td>LAMA/LABA/ICS + prophylactic macrolide, PDE4 inhibitor or mucolytic</td></tr></table>
<ul><li><b>Short-acting bronchodilator as needed (SABD prn)</b> goes with every step.</li>
<li><b>Low risk</b> = ≤1 moderate exacerbation (needing antibiotics and/or oral steroids) in the last year and no ED visit or admission; <b>high risk</b> = ≥2 moderate or ≥1 severe (hospital or ED) exacerbation.</li>
<li><span class="k">LAMA/LABA is preferred over ICS/LABA</span> (better lung function, less pneumonia); ICS/LABA is for patients with concomitant asthma. Triple therapy preferably in a single inhaler.</li>
<li>The deck's charts list the Canadian inhaler brands by class: SAMA, SABA, LAMA, LABA, ICS/LABA, LAMA/LABA and ICS/LAMA/LABA.</li></ul>
`},
{t:"Inhalers and climate",lo:[1],y:"L",h:`
<p class="why">Inhaler choice has an environmental cost, and an equally effective low-carbon device is often available.</p>
<ul><li>Three inhaler types: <b>pressurised MDI (pMDI)</b>, <b>dry powder (DPI)</b>, <b>soft mist (SMI)</b>.</li>
<li>Propellants: the old chlorofluorocarbons (CFCs) damaged the ozone layer and were banned under the 1987 Montreal Protocol; today's hydrofluorocarbons (HFC-134a, HFC-227ea) spare the ozone but have <b>370-3350 times the global warming potential of CO2</b>.</li>
<li>One aerosol inhaler can equal the carbon of driving up to 170 km in a gas car; pMDIs are about 3% of health care emissions in the UK.</li>
<li>LHSC in 2022 dispensed 37,226 inhalers, 65.4% MDIs, with 686,551 kg CO2e from MDIs.</li>
<li>DPIs and SMIs (under 20 g CO2e per inhalation vs about 100 g for pMDIs) are effective and are reasonable choices for many patients.</li></ul>
`}],
rr:["Parasympathetic (vagal ACh, M3) = main neural bronchoconstrictor, strongest in large airways; M2 autoreceptors limit ACh; sympathetic innervation sparse, but β2 receptors abundant (circulating epinephrine).","Inhaled route: 1-5 µm particles best (>10 µm mouth, <0.5 µm exhaled); 10-20% reaches lung, 80-90% swallowed and cleared on first pass; spacers help MDIs; DPIs need ≥60 L/min.","β2 agonist → cAMP → relaxation; SE tremor, tachycardia, palpitations, hypokalemia, hypoxemia, anxiety.","SABA: salbutamol, terbutaline; LABA: formoterol, salmeterol, indacaterol; frequent SABA → tachyphylaxis.","Never LABA alone in asthma (↑ deaths); always with ICS, ideally one inhaler.","Ipratropium 4-6 h, tiotropium/LAMA ~24 h; SE dry mouth, ↑ IOP, urinary retention, tachycardia.","Theophylline: weak non-selective PDE inhibitor + adenosine antagonist; caffeine <5 mg/kg modestly helps.","ICS = asthma cornerstone; lipocortin → PLA2 inhibition, ↓ mast cell mediators, ↑ β2 receptors; onset 4-8 h; SE sore mouth, hoarseness, thrush.","Steroids cleared by CYP3A4: ritonavir, itraconazole, clarithromycin → iatrogenic Cushing's from an inhaler.","LTRA (montelukast) block CysLT1, oral; roflumilast (PDE4) for severe bronchitic COPD; omalizumab anti-IgE; mepolizumab/reslizumab anti-IL-5, benralizumab anti-IL-5Rα; dupilumab IL-4/13; tezepelumab TSLP.","COPD 2023: mild LAMA or LABA; low risk LAMA/LABA; high risk LAMA/LABA/ICS; SABD prn throughout."],
cards:[["Main neural bronchoconstrictor mechanism?","Parasympathetic cholinergic (vagal) nerves releasing ACh onto M3 receptors."],["Where is cholinergic innervation greatest?","In the large airways, diminishing peripherally."],["Which muscarinic receptor mediates bronchoconstriction?","M3."],["Role of M2 receptors in the airway?","Prejunctional autoreceptors that inhibit ACh release and limit vagal bronchoconstriction."],["Is airway smooth muscle sympathetically innervated?","No functional innervation shown; β2 receptors respond mainly to circulating epinephrine."],["What fraction of lung β receptors are β2?","About two thirds."],["Ideal particle size for inhaled drugs?","1-5 µm (>10 µm deposits in the mouth, <0.5 µm is exhaled)."],["How much of an inhaled dose reaches the lung?","About 10-20%; 80-90% is swallowed."],["Why is high first-pass metabolism good for an inhaled drug?","The swallowed fraction is inactivated by the liver, so systemic side effects are low."],["What do spacers do?","Improve lung deposition and decrease systemic absorption from MDIs."],["Why can a DPI be a poor choice in a very breathless patient?","It needs a deep forceful inspiration at ≥60 L/min."],["Mechanism of β2 agonists?","β2 receptor → Gs → adenylate cyclase → ↑ cAMP → smooth muscle relaxation."],["What chemical change makes salbutamol last 4-6 hours?","Catechol modification making it COMT resistant (vs 30 minutes)."],["Name two SABAs and three LABAs.","SABA: salbutamol, terbutaline. LABA: formoterol, salmeterol, indacaterol."],["Side effects of β2 agonists?","Tremor, nervousness, insomnia, palpitations, tachycardia, flushing, hypotension, hypokalemia, hypoxemia."],["Asthma patient using salbutamol >10 times a day with little effect?","Tachyphylaxis from overuse and uncontrolled inflammation: add an inhaled corticosteroid."],["Why never LABA monotherapy in asthma?","It increased asthma-related deaths (SMART); LABA must be combined with ICS."],["What should formoterol be paired with in asthma?","An inhaled corticosteroid such as budesonide, ideally in one inhaler."],["Side effects of anticholinergics?","Dry mouth, raised intraocular pressure, urinary retention, tachycardia."],["Why is ipratropium preferred over atropine?","It is a quaternary ammonium, poorly absorbed, so systemic effects are rare and mucociliary clearance is unaffected."],["Duration of ipratropium vs tiotropium?","4-6 hours vs about 24 hours."],["Mechanisms of theophylline?","Weak non-selective PDE inhibition, adenosine A1/A2 antagonism, prostaglandin antagonism, inhibition of Ca2+ influx."],["How do glucocorticoids inhibit phospholipase A2?","By stimulating lipocortin synthesis."],["Onset of glucocorticoid action?","Slow, about 4-8 hours."],["Local side effects of ICS?","Sore mouth, hoarseness, thrush."],["Name five inhaled corticosteroids.","Beclomethasone, fluticasone, budesonide, ciclesonide, mometasone."],["Do ICS block the cholinergic bronchoconstrictor signal?","No; they treat inflammation, and over time increase β2 receptors and improve airway patency."],["Cushingoid features in a patient on budesonide/formoterol who started HIV therapy?","Ritonavir inhibits CYP3A4, raising systemic steroid levels: iatrogenic Cushing's."],["Three strong CYP3A4 inhibitors from the slides?","Ritonavir, itraconazole, clarithromycin."],["Mechanism and route of montelukast?","Oral cysteinyl leukotriene receptor (CysLT1) antagonist."],["Indications for leukotriene receptor antagonists?","Allergic rhinitis, exercise-induced bronchoconstriction prevention, post-viral hyperreactivity in children; second-line asthma controller."],["Roflumilast: class and indication?","Selective PDE4 inhibitor for severe COPD with chronic bronchitis to reduce exacerbations; GI side effects."],["Omalizumab target and indication?","Free IgE; allergic asthma with high total IgE (SC every 2-4 weeks)."],["Target of mepolizumab and of benralizumab?","Mepolizumab: IL-5; benralizumab: the IL-5 receptor α (ADCC)."],["Targets of dupilumab and tezepelumab?","Dupilumab: IL-4 and IL-13; tezepelumab: TSLP."],["COPD 2023: first therapy for mild, low-symptom COPD?","LAMA or LABA, with SABD as needed."],["COPD 2023: high exacerbation risk?","LAMA/LABA/ICS (reduces mortality), then add macrolide, PDE4 inhibitor or mucolytic."],["Why is LAMA/LABA preferred over ICS/LABA in COPD?","Better lung function and fewer adverse effects such as pneumonia; ICS/LABA is for concomitant asthma."]]}
]});

// Week 7 · Gas Exchange, Dyspnea & Sleep (first half: gas exchange, blood gases, pulmonary hypertension)
BK.weeks.push({n:7, title:"Gas Exchange, Dyspnea & Sleep", blurb:"How oxygen and CO2 cross the lung and what goes wrong to cause hypoxia, how to read a blood gas, and the alveolar, interstitial, vascular and sleep-related causes of breathlessness.", groups:[
{name:"1 · Gas exchange and blood gases", lectures:[
{id:"r7-gas", title:"Gas Exchange and Hypoxia", who:"Dr. Reisman", y:3, mins:55,
big:"Blood carries oxygen almost entirely on hemoglobin, whose S-shaped curve protects loading in the lung and speeds unloading in the tissues; when arterial PO2 is low, the alveolar gas equation and the A-a gradient sort the four causes: a normal gradient means hypoventilation (or low inspired O2), a raised one means shunt, diffusion limitation or, most often, V/Q mismatch.",
los:["Review some of the fundamentals of gas transport, with a focus on oxygen transportation.","Define terms relevant to hypoxia and hypoxemia.","Describe the major categories of the causes of hypoxia and give examples of pathologies for each."],
secs:[
{t:"Why the body needs oxygen", lo:[1], y:"L", h:`
<p class="why">The reason the lungs exist: without oxygen, cells lose their main way of making ATP.</p>
<ul><li>Resting oxygen consumption at sea level is about <b>3.5 mL/min/kg</b>, which is defined as <b>1 MET</b> (metabolic equivalent).</li>
<li>Oxygen is the <b>terminal electron acceptor</b> of the electron transport chain: it is reduced to H2O, which lets NADH be oxidized back to NAD+ so cellular respiration can keep running.</li>
<li>This oxygen-dependent process makes <b>30-32 ATP per glucose</b>. Without oxygen the chain halts (NAD+ cannot be regenerated) and the cell falls back on an alternative, far less efficient pathway.</li></ul>
`},
{t:"Dissolved oxygen and hemoglobin", lo:[1], y:"M", h:`
<p class="why">Shows why dissolved oxygen is almost useless for delivery and why a low hemoglobin (anemia) starves tissues even with normal lungs.</p>
<p>Oxygen travels two ways: <b>dissolved</b> in plasma and <b>bound to a metalloprotein</b> (hemoglobin).</p>
<div class="cmp"><div><h5>Dissolved (Henry's law)</h5><ul><li>Amount dissolved is proportional to the partial pressure</li><li><b>0.003 mL O2 per 100 mL blood per mmHg</b></li><li>At PaO2 100: <span class="k">only 0.3 mL O2/100 mL</span></li><li>Even at a cardiac output of 30 L/min in heavy exercise this delivers about 90 mL/min, against a need of up to 3000 mL/min</li></ul></div><div><h5>Bound to hemoglobin</h5><ul><li>Metalloproteins hold metal ions that bind O2 reversibly</li><li>Hemoglobin raises the blood's O2-carrying capacity about <b>50-fold</b></li><li>Heme (an iron-porphyrin) joined to globin, which has <b>4 peptide chains: 2 alpha and 2 beta</b></li></ul></div></div>
<p class="small">Hemoglobin is not the only oxygen-carrying metalloprotein in the animal kingdom; the slides mention this only in passing.</p>
`},
{t:"The oxygen-hemoglobin dissociation curve", lo:[1], y:"H", h:`
<p class="why">The curve's shape explains why pulse oximetry can look reassuring while PaO2 falls, why high-V/Q lung cannot rescue low-V/Q lung, and why tissues can pull off so much oxygen.</p>
<ul><li><b>O2 capacity</b>: the most O2 that hemoglobin can hold (measured at very high PO2, minus the dissolved part). <span class="k">1 g Hb carries about 1.39 mL O2</span>; normal blood has about <b>15 g Hb/100 mL</b>, so capacity is about <b>20.8 mL O2/100 mL</b>.</li>
<li><b>O2 saturation</b> = (O2 combined with Hb ÷ O2 capacity) × 100: the percentage of binding sites holding O2.</li></ul>
<p><b>Why it is sigmoid, not straight.</b> The two alpha-beta dimers sit in a rigid, low-affinity <b>tense (T) state</b> when deoxygenated (salt bridges and hydrogen bonds). Binding O2 changes the iron's spin state and pulls it into the plane of the porphyrin ring, and the molecule shifts toward the <b>relaxed (R) state</b> (hydrogen bonds only). <span class="k">Each O2 that binds raises the affinity for the next</span>, so the curve climbs steeply then flattens.</p>
<div class="cmp"><div><h5>Flat upper part (PO2 above about 60 mmHg)</h5><ul><li>A fall in alveolar PO2 barely changes loading of Hb</li><li>The large alveolar-blood PO2 difference persists, speeding diffusion</li><li><span class="k">Pitfall: PO2 can fall a long way before the pulse oximeter shows any change</span></li></ul></div><div><h5>Steep lower part</h5><ul><li>In the tissues a large amount of O2 is released for only a small drop in PO2</li><li>This keeps a large blood-tissue PO2 difference, speeding diffusion into cells</li></ul></div></div>
<p class="small">The slide gives the capacity as "20.8 ml O2 per ml of blood"; it means per 100 mL (1.39 × 15 = 20.8). Carbon monoxide is the only cause of a curve shift that this lecture covers (it shifts the curve left).</p>
`},
{t:"Hypoxia, hypoxemia and ischemia", lo:[2,3], y:"M", h:`
<p class="why">The words are used loosely on the wards; separating them tells you whether to look at the lungs, the blood or the circulation.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Hypoxia</b></td><td><span class="k">Reduced oxygen delivery to the tissues</span></td></tr>
<tr><td><b>Hypoxemia</b></td><td><span class="k">Reduced partial pressure of oxygen in the blood</span> (normal arterial PaO2 about 80-100 mmHg); hypoxemia can cause hypoxia</td></tr>
<tr><td><b>Ischemia</b></td><td>Reduced blood flow to the tissues</td></tr></table>
<div class="tree"><b>Causes of hypoxia</b><ul><li><b>Hypoxemia</b> (low PaO2: four causes, below)</li><li><b>Anemia</b> (too little hemoglobin to carry O2)</li><li><b>Carbon monoxide poisoning</b> or other abnormalities of gas transport</li><li><b>Decreased cardiac output</b> (not enough blood delivered)</li></ul></div>
`},
{t:"Carbon monoxide poisoning", lo:[3], y:"L", h:`
<p class="why">The classic hypoxia with a normal PaO2 and a normal-looking pulse oximeter, so it is missed unless you think of it.</p>
<div class="case"><b>Case from the slides:</b> a man finds post-it notes around his apartment for over a week in handwriting he does not recognize as his own, and has bad headaches. When he finally turns on his boxed CO detector it reads <b>100 ppm</b> in the bedroom.</div>
<ul><li>CO is <b>odourless, tasteless and colourless</b>, slightly less dense than air; the commonest source is <b>thermal combustion</b> (small amounts are also made by enzymes in the body).</li>
<li>It binds hemoglobin to form <b>carboxyhemoglobin (COHb)</b>, which cannot carry O2. <b>CO has about 240 times the affinity of O2 for Hb</b>: a PCO of only 0.16 mmHg ties up about 75% of Hb.</li>
<li><b>PaO2 can be normal while the actual O2 content is greatly reduced</b>, because PaO2 measures dissolved O2, not what is on hemoglobin.</li>
<li>COHb also <b>shifts the dissociation curve to the left</b>, so the O2 that is bound is released less readily.</li>
<li><b>Pulse oximetry is unreliable</b>: it uses two wavelengths and cannot separate COHb from oxyhemoglobin. In one study SpO2 stayed at 96% or higher with COHb as high as 44%. Some oximeters (the slides name the Rad-57) can tell them apart.</li></ul>
`},
{t:"Hypoventilation", lo:[3], y:"M", h:`
<p class="why">The one lung cause of hypoxemia that is not a problem with the lung tissue, so it has a normal A-a gradient and is recognized by a high PaCO2.</p>
<p>Alveolar PO2 is a balance between O2 removed by the blood (set by the tissues' metabolic demand) and O2 replenished by ventilation. If alveolar ventilation falls, <span class="k">alveolar PO2 falls and alveolar (and arterial) PCO2 rises</span>, and the lower alveolar PO2 carries through to the tissues.</p>
<table class="tbl"><tr><th>Causes of hypoventilation</th><th>Examples</th></tr>
<tr><td>Drugs that suppress central respiratory drive</td><td><span class="k">Opioids, benzodiazepines</span></td></tr>
<tr><td>Chest wall</td><td>Damage or deformity of the chest wall</td></tr>
<tr><td>Muscles and nerves</td><td>Paralysis of respiratory muscles, neuromuscular disease</td></tr>
<tr><td>Obesity</td><td>Obesity hypoventilation syndrome</td></tr></table>
`},
{t:"The alveolar gas equation and the A-a gradient", lo:[2,3], y:"H", h:`
<p class="why">The calculation turns a blood gas into a diagnosis: it is asked as a number to compute and as "which cause fits this gas".</p>
<div class="box"><span class="k">PAO2 = FiO2 × (Patm − PH2O) − PaCO2 / R</span><br>FiO2 0.21 on room air · Patm 760 mmHg at sea level · PH2O 47 mmHg at body temperature · PaCO2 from the arterial gas · R (respiratory exchange ratio) about 0.8</div>
<p>At sea level on room air: 0.21 × (760 − 47) = 149.7, rounded to 150, so <span class="k">PAO2 = 150 − PaCO2/0.8</span>. With a normal PaCO2 of 40: 150 − 50 = <b>100 mmHg</b>.</p>
<p><b>A-a gradient</b> = alveolar PO2 (calculated) − arterial PO2 (measured on the gas). <span class="k">Normal is less than (age ÷ 4) + 4</span>: 11.5 mmHg at 30, 16.5 at 50.</p>
<div class="cmp"><div><h5>Normal A-a gradient</h5><ul><li><b>Hypoventilation</b></li><li>Low inspired O2 (low FiO2 or PiO2, e.g. altitude)</li></ul></div><div><h5>Raised A-a gradient</h5><ul><li><b>Shunt</b></li><li><b>Diffusion limitation</b></li><li><b>V/Q mismatch</b></li></ul></div></div>
<div class="case"><b>Worked example (slides):</b> 50-year-old man, room air, sea level: PaO2 56, PaCO2 65. PAO2 = 150 − 65/0.8 = 150 − 81.25 = 68.75. A-a = 68.75 − 56 = <b>12.75</b>; normal at 50 is below 16.5, so the gradient is normal. Of pneumonia, opiate overdose, influenza and cardiac shunt, only <b>opiate overdose</b> (hypoventilation) fits.</div>
<p class="small">Not tested, but useful: on nasal cannula, FiO2 ≈ (21 + 4 × flow in L/min) ÷ 100, so 2 L/min gives about 0.29. Some sources write the last term as 1.2 × PaCO2 rather than PaCO2 ÷ 0.8 (= 1.25 × PaCO2), which shifts answers by a few mmHg; the slides use ÷ 0.8.</p>
`},
{t:"Shunt and diffusion limitation", lo:[3], y:"H", h:`
<p class="why">Shunt has one signature you can test at the bedside (100% oxygen barely helps), and diffusion limitation is the hypoxemia of a thickened alveolar wall.</p>
<p><b>Shunt</b>: blood reaches the arterial system without passing ventilated lung, so PaO2 is lower than alveolar PO2.</p>
<ul><li><b>Normal (physiological) shunt:</b> bronchial artery blood that drains into the bronchial veins after supplying the bronchi, and coronary venous blood that drains straight into the left ventricle through the <b>thebesian veins</b>. This slightly depresses PaO2.</li>
<li><b>Pathological shunt:</b> a pulmonary arteriovenous fistula, or heart defects that send right-sided blood into the left heart.</li>
<li><span class="k">100% O2 does not correct shunt hypoxemia</span>: the shunted blood never meets the alveolar gas, so PaO2 rises only a little (from extra dissolved O2).</li>
<li>Shunt usually does <b>not raise PaCO2</b>: ventilation increases and lowers the CO2 of the unshunted blood.</li></ul>
<p><b>Diffusion limitation</b>: normally end-capillary PO2 almost equals alveolar PO2. Processes that <b>thicken or impair the alveolar-capillary membrane</b> cause hypoxemia: <span class="k">ILD and lung fibrosis, asbestosis, sarcoidosis</span>. At high blood flow (exercise) or at altitude, transfer may become diffusion limited even in healthier lungs. Imaging shows fibrosis and the <b>DLCO is low</b>.</p>
`},
{t:"The V/Q ratio: from shunt to dead space", lo:[3], y:"H", h:`
<p class="why">V/Q mismatch is the commonest cause of hypoxemia; seeing shunt and dead space as the two ends of one line makes every lung disease easy to place.</p>
<p>The gas in a lung unit is set by the ratio of <b>ventilation (V, which brings O2 in)</b> to <b>perfusion (Q, which carries it away)</b>, like dye poured in at rate V and washed out at rate Q. With inspired PO2 150, PCO2 0, and mixed venous blood PO2 40, PCO2 45:</p>
<table class="tbl"><tr><th>Unit</th><th>V/Q</th><th>Alveolar PO2 / PCO2</th><th>Same as</th></tr>
<tr><td>A: normal</td><td>about 1</td><td>100 / 40</td><td>Normal balance</td></tr>
<tr><td>B: airway blocked, blood flowing</td><td><b>0</b></td><td>40 / 45 (mixed venous)</td><td><span class="k">Shunt</span></td></tr>
<tr><td>C: ventilated, no blood flow</td><td><b>Infinity</b></td><td>150 / 0 (inspired air)</td><td><span class="k">Dead space</span></td></tr></table>
<p>Every unit in between lies on a curved line on the O2-CO2 diagram running from the venous point (V/Q 0) to the inspired point (V/Q infinity). Mismatch impairs the transfer of both O2 and CO2.</p>
<div class="cmp"><div><h5>Decreased V/Q (shunt-like)</h5><ul><li><span class="k">Pneumonia, pulmonary edema</span></li><li>Asthma or other airway obstruction, chronic bronchitis</li><li>Mucus plugs</li></ul></div><div><h5>Increased V/Q (dead space-like)</h5><ul><li><span class="k">Pulmonary embolism</span>: ventilated but not perfused</li><li><b>Emphysema (COPD)</b>: capillaries destroyed, so ventilation goes to what is essentially dead space</li></ul></div></div>
`},
{t:"Regional V/Q and why mismatch lowers PaO2", lo:[3], y:"M", h:`
<p class="why">Explains why even a normal upright lung has a slightly low PaO2 and why mismatch always costs oxygen, a common "apex vs base" question.</p>
<ul><li>In the upright lung both ventilation and perfusion fall toward the top, but <span class="k">perfusion falls much more steeply</span>, so <span class="k">V/Q is high at the apex and low at the base</span> (about 3 at the top, under 1 at the bottom on the slide's graph).</li>
<li>Alveolar PO2 can differ by about 40 mmHg between apex and base (about 132 at the apex, 89 at the base), but most blood leaving the lung comes from the poorly oxygenated base, so mixed arterial PO2 is depressed (97 in the slide's example).</li>
<li><b>Why high-V/Q units cannot compensate:</b> because of the flat top of the dissociation curve, a unit with a very high PO2 adds little O2 content. In the slide's three-alveolus example the effluent O2 contents are 16.0, 19.5 and 20.0 mL/100 mL (low, normal, high V/Q), and the mixed blood ends up at 17.9, below the normal unit.</li></ul>
`},
{t:"Putting it together: approach to hypoxemia", lo:[2,3], y:"H", h:`
<p class="why">The lecture's own algorithm: the sequence that every hypoxemia question walks you through.</p>
<ol class="steps"><li>Usually picked up first by <b>pulse oximetry</b>.</li>
<li>Decide whether the hypoxia is from hypoxemia or another cause (anemia, CO, low cardiac output). Get an <span class="k">arterial (or capillary) gas; a venous gas is not helpful</span>. It also gives the PaCO2 for the alveolar gas equation.</li>
<li>Is PaO2 low? <b>80-100 mmHg</b> is a good normal range. If low, consider the four causes.</li>
<li><b>Calculate the A-a gradient.</b> Normal: hypoventilation. High: diffusion limitation, shunt or V/Q mismatch.</li></ol>
<table class="tbl"><tr><th>Raised gradient</th><th>Clue</th></tr>
<tr><td>Diffusion limitation</td><td>Imaging shows fibrosis or other findings; <b>DLCO low</b></td></tr>
<tr><td>Shunt</td><td><span class="k">Does not improve on 100% O2</span>; think of blood going right to left without seeing ventilated lung</td></tr>
<tr><td>V/Q mismatch</td><td><span class="k">Most common</span>: pretty much every other cause of hypoxemia</td></tr></table>
<div class="mn"><b>The four causes of hypoxemia:</b> hypoventilation (normal gradient, high PaCO2), diffusion limitation, shunt, V/Q mismatch; add low inspired O2 (altitude), which also has a normal gradient.</div>
`}],
rr:["Hypoxia = low O2 delivery to tissues; hypoxemia = low PaO2 (normal 80-100); ischemia = low blood flow. Hypoxia causes: hypoxemia, anemia, CO, low cardiac output.","Dissolved O2 = 0.003 mL/100 mL per mmHg (0.3 mL at PaO2 100); Hb raises capacity about 50-fold.","1 g Hb carries 1.39 mL O2; 15 g/100 mL → capacity about 20.8 mL/100 mL; saturation = bound ÷ capacity × 100.","Sigmoid curve: T state (low affinity) → R state; each O2 bound raises affinity. Flat above 60 mmHg protects loading and hides falling PO2 from the pulse oximeter; steep part aids unloading.","CO: 240× the affinity of O2, normal PaO2 but low content, left shift, pulse ox falsely reassuring.","PAO2 = FiO2(Patm − 47) − PaCO2/0.8 = 150 − PaCO2/0.8 on room air at sea level (100 at PaCO2 40).","A-a normal < age/4 + 4. Normal gradient: hypoventilation (opioids, benzodiazepines, chest wall, neuromuscular, obesity) or low FiO2/altitude. High: shunt, diffusion, V/Q.","Shunt: not corrected by 100% O2, PaCO2 usually not raised; V/Q 0 = shunt, V/Q infinity = dead space.","Low V/Q: pneumonia, edema, asthma, mucus plugs; high V/Q: PE, emphysema. V/Q high at the apex, low at the base; V/Q mismatch is the commonest cause."],
cards:[["Resting O2 consumption and what it equals?","About 3.5 mL/min/kg at sea level, which is 1 MET."],["What does oxygen do in cellular respiration?","It is the terminal electron acceptor of the electron transport chain (reduced to H2O), letting NADH be reoxidized to NAD+."],["ATP from one glucose with oxygen?","30-32."],["How much O2 is dissolved per 100 mL of blood per mmHg PO2?","0.003 mL (so 0.3 mL/100 mL at a PaO2 of 100)."],["Which law governs dissolved O2?","Henry's law: dissolved amount is proportional to partial pressure."],["By how much does hemoglobin raise the blood's O2-carrying capacity?","About 50-fold."],["Structure of adult hemoglobin?","Heme (iron-porphyrin) joined to globin of 4 chains: 2 alpha and 2 beta."],["How much O2 does 1 g of Hb carry (this lecture)?","About 1.39 mL."],["Normal O2 capacity of blood?","About 20.8 mL O2 per 100 mL (15 g Hb × 1.39)."],["Why is the dissociation curve sigmoid?","Cooperative binding: deoxy Hb is in the low-affinity tense (T) state, and each O2 bound shifts it toward the relaxed (R) state, raising affinity for the next."],["Why is the flat part of the curve useful?","A fall in alveolar PO2 above about 60 mmHg barely changes Hb loading."],["Why can the pulse oximeter be misleading?","Saturation stays high on the flat part of the curve, so PO2 can fall a long way before SpO2 changes."],["What does the steep part of the curve allow?","Tissues can withdraw a large amount of O2 for a small drop in PO2."],["Define hypoxia.","Reduced oxygen delivery to the tissues."],["Define hypoxemia.","Reduced partial pressure of oxygen in the blood."],["Four causes of hypoxia?","Hypoxemia, anemia, carbon monoxide (or other gas-transport problems), decreased cardiac output."],["CO's affinity for Hb compared with O2?","About 240 times greater."],["Why is PaO2 normal in CO poisoning?","PaO2 measures dissolved O2; CO lowers the O2 bound to Hb, so content falls while PaO2 stays normal."],["Which way does COHb shift the dissociation curve?","To the left (O2 is released less readily)."],["Why is pulse oximetry unhelpful in CO poisoning?","Two-wavelength oximeters cannot tell COHb from oxyhemoglobin (SpO2 stayed ≥96% with COHb 44%)."],["Effect of hypoventilation on alveolar gases?","Alveolar PO2 falls and PCO2 rises."],["Causes of hypoventilation?","Opioids, benzodiazepines, chest wall damage or deformity, respiratory muscle paralysis, neuromuscular disease, obesity hypoventilation syndrome."],["Alveolar gas equation?","PAO2 = FiO2 × (Patm − PH2O) − PaCO2/R."],["Simplified alveolar gas equation on room air at sea level?","PAO2 = 150 − PaCO2/0.8."],["Normal A-a gradient?","Less than (age ÷ 4) + 4."],["Which causes of hypoxemia have a normal A-a gradient?","Hypoventilation and low inspired O2 (altitude)."],["Which causes of hypoxemia raise the A-a gradient?","Shunt, diffusion limitation and V/Q mismatch."],["PaO2 56, PaCO2 65 on room air in a 50-year-old: cause?","PAO2 68.75, A-a 12.75 (normal < 16.5): hypoventilation, e.g. opiate overdose."],["Which hypoxemia is not corrected by 100% O2?","Shunt."],["Two sources of normal physiological shunt?","Bronchial venous blood and coronary blood draining through the thebesian veins into the LV."],["Does shunt usually raise PaCO2?","No: ventilation increases and lowers CO2 in the unshunted blood."],["Diseases causing diffusion limitation?","ILD and lung fibrosis, asbestosis, sarcoidosis (DLCO low)."],["What is a lung unit with V/Q of zero equivalent to?","A shunt (perfused, not ventilated)."],["What is a lung unit with V/Q of infinity equivalent to?","Dead space (ventilated, not perfused)."],["Where is V/Q highest in the upright lung, and why?","At the apex, because perfusion falls much more steeply than ventilation toward the top."],["Why can high-V/Q units not make up for low-V/Q units?","The flat top of the dissociation curve means a high PO2 adds little O2 content."],["V/Q in pneumonia and pulmonary edema?","Decreased (shunt-like)."],["V/Q in pulmonary embolism and emphysema?","Increased (dead space-like)."],["Most common cause of hypoxemia?","V/Q mismatch."],["Which blood gas is used to work up hypoxemia?","Arterial (or capillary); a venous gas is not helpful."]]},

{id:"r7-abg", title:"Blood Gases and Acid-Base", who:"Dr. McCormack", y:3, mins:15,
big:"A blood gas answers two questions, oxygenation and acid-base: read the pH first, let the PaCO2 or HCO3- that moves the same way name the primary disorder, then check whether the other value has compensated by the expected amount, which tells acute from chronic and exposes a second, hidden disorder.",
los:["List the values reported on an arterial blood gas and their normal ranges.","Use the A-a gradient to identify the mechanism of hypoxaemia on a gas.","Identify the primary acid-base disorder and the direction of compensation.","Apply a stepwise approach, with expected compensation, to interpret blood gases in clinical cases."],
secs:[
{t:"What a blood gas tells you", lo:[1], y:"H", h:`
<p class="small">This module has no objectives slide; the objectives above are built from its headings and case slides.</p>
<p class="why">Every gas question starts by comparing the numbers with these normals, so they have to be automatic.</p>
<p>An ABG gives two kinds of information: <b>acid-base status</b> and <b>oxygenation</b>. (About 15,000 are run each year at LHSC.)</p>
<table class="tbl"><tr><th>Value</th><th>What it is</th><th>Normal</th></tr>
<tr><td><b>pH</b></td><td>− log [H+]</td><td><span class="k">7.40 (7.38-7.42)</span></td></tr>
<tr><td><b>PaCO2</b></td><td>Partial pressure of CO2 (mmHg)</td><td><span class="k">40 (38-42)</span></td></tr>
<tr><td><b>HCO3-</b></td><td>Bicarbonate, <b>calculated</b> (meq/L)</td><td><span class="k">24 (22-26)</span></td></tr>
<tr><td><b>PaO2</b></td><td>Partial pressure of O2 (mmHg)</td><td>80-100</td></tr>
<tr><td><b>SaO2</b></td><td>Hb saturation with O2, <b>calculated</b></td><td>Not given (the case slides write the FiO2 beside it, e.g. 83% (0.21))</td></tr></table>
<p class="small">The terms slide labels PaO2 as "partial pressure of CO2"; it means O2.</p>
`},
{t:"Oxygenation: the mechanism of hypoxaemia", lo:[2], y:"M", h:`
<p class="why">The same gas that gives the pH also tells you why the PaO2 is low, using the A-a gradient from the Gas Exchange lecture.</p>
<table class="tbl"><tr><th>Mechanism</th><th>A-a gradient</th><th>Clue on the gas</th></tr>
<tr><td>↓ FiO2 / PiO2</td><td>Normal</td><td>Altitude or low inspired O2</td></tr>
<tr><td><b>Hypoventilation</b></td><td><span class="k">Normal</span></td><td>High PaCO2 explains the low PaO2</td></tr>
<tr><td>Shunt</td><td>↑</td><td>Little response to 100% O2</td></tr>
<tr><td>V/Q mismatch</td><td>↑</td><td>The commonest cause</td></tr></table>
<p>On room air at sea level: PAO2 = 150 − PaCO2/0.8; A-a = PAO2 − PaO2; normal below age/4 + 4. A raised gradient can be present even with a normal PaO2 if the patient is hyperventilating (low PaCO2 raises PAO2).</p>
`},
{t:"The five steps and the primary disorder", lo:[3,4], y:"H", h:`
<p class="why">A fixed order stops you being misled by the compensating value; naming the primary disorder is the most-asked gas question.</p>
<ol class="steps"><li><b>Is there a primary acidosis or alkalosis?</b> Look at the pH (after the history and physical).</li>
<li><b>Is the primary disorder respiratory or metabolic?</b> Find which of PaCO2 or HCO3- explains the pH.</li>
<li><b>Is a respiratory disorder acute or chronic?</b> Compare the HCO3- with the expected compensation.</li>
<li><b>Are there other metabolic disorders present?</b> An HCO3- outside the expected range means a second process.</li>
<li><b>Is the respiratory system compensating appropriately for a metabolic disturbance?</b> A PaCO2 outside the expected range means a second respiratory problem.</li></ol>
<table class="tbl"><tr><th>pH</th><th>Then look for</th><th>Primary disorder</th></tr>
<tr><td rowspan="2">Low: <b>acidemia</b></td><td>Low HCO3-</td><td><span class="k">Metabolic acidosis</span></td></tr>
<tr><td>High PaCO2</td><td><span class="k">Respiratory acidosis</span> (hypoventilation)</td></tr>
<tr><td rowspan="2">High: <b>alkalemia</b></td><td>High HCO3-</td><td>Metabolic alkalosis</td></tr>
<tr><td>Low PaCO2</td><td><span class="k">Respiratory alkalosis</span> (hyperventilation)</td></tr></table>
<p><b>Compensation always moves the second value the same direction as the first</b>, which keeps the ratio and so the pH closer to normal:</p>
<div class="cmp"><div><h5>Primary respiratory</h5><ul><li>↑ PaCO2 → ↑ HCO3-</li><li>↓ PaCO2 → ↓ HCO3-</li></ul></div><div><h5>Primary metabolic</h5><ul><li>↑ HCO3- → ↑ PaCO2</li><li>↓ HCO3- → ↓ PaCO2</li></ul></div></div>
<p class="small">The normal-values slide gives pH 7.38-7.42, while the assessment flowchart uses acidemia below 7.35 and alkalemia above 7.45; use 7.38-7.42 as normal and remember the flowchart's wider cut-offs exist.</p>
`},
{t:"Expected compensation: acute vs chronic", lo:[3,4], y:"H", h:`
<p class="why">The expected change is how you tell an acute respiratory problem from a chronic one, and how you catch a mixed disorder.</p>
<table class="tbl"><tr><th>Primary disorder</th><th>Expected compensation (from the slide)</th></tr>
<tr><td><b>Respiratory acidosis</b></td><td><span class="k">Acute: HCO3- up 1 per 10 rise in PaCO2. Chronic: up 3 per 10</span></td></tr>
<tr><td><b>Respiratory alkalosis</b></td><td><span class="k">Acute: HCO3- down 2 per 10 fall in PaCO2. Chronic: down 5 per 10</span></td></tr>
<tr><td><b>Metabolic acidosis</b></td><td>PaCO2 down 1 per 1 fall in HCO3- (acute and chronic)</td></tr>
<tr><td><b>Metabolic alkalosis</b></td><td>PaCO2 up 0.5 per 1 rise in HCO3-</td></tr></table>
<p>The kidneys take time, so a respiratory disorder that has lasted long enough to be chronic shows a much bigger HCO3- change and a pH near normal; an acute one shows only the small buffering change and a pH well off normal.</p>
<div class="box"><b>How to use it:</b> work out the change from normal (PaCO2 40, HCO3- 24), multiply by the ratio, and compare with the measured value. Measured close to expected = simple disorder; well off = a second disorder (step 4 or 5).</div>
`},
{t:"The slide cases, worked", lo:[2,3,4], y:"M", h:`
<p class="why">The lecture ends with five gases that each pair an oxygenation question with an acid-base question; working them is the skill being tested.</p>
<p class="small">The slides give the cases without answers; the working below uses only the rules on the slides (all on room air, FiO2 0.21).</p>
<table class="tbl"><tr><th>Case</th><th>pH / PaCO2 / HCO3- / PaO2</th><th>Oxygenation</th><th>Acid-base</th></tr>
<tr><td>1: 23 M, ER, ↓ LOC</td><td>7.18 / 74 / 27 / 50</td><td>PAO2 57.5, A-a 7.5 (normal): <b>hypoventilation</b></td><td><b>Acute respiratory acidosis</b> (PaCO2 +34 → expected HCO3- about 27)</td></tr>
<tr><td>2: 38 F, sudden dyspnea</td><td>7.48 / 20 / 20 / 90</td><td>PAO2 125, A-a 35 (normal < 13.5): <b>V/Q mismatch</b> despite a normal PaO2</td><td><b>Acute respiratory alkalosis</b> (PaCO2 −20 → expected HCO3- 20)</td></tr>
<tr><td>3: 52 F, ER, ↓ LOC</td><td>7.30 / 52 / 26 / 46</td><td>PAO2 85, A-a 39 (normal < 17): more than hypoventilation; <b>V/Q mismatch</b> (or shunt) as well</td><td><b>Acute respiratory acidosis</b> (expected HCO3- about 25)</td></tr>
<tr><td>4: 65 M, clinic</td><td>7.38 / 74 / 33 / 50</td><td>PAO2 57.5, A-a 7.5 (normal): <b>hypoventilation</b></td><td><b>Chronic (compensated) respiratory acidosis</b> (expected HCO3- about 34; pH normal)</td></tr>
<tr><td>5: 43 M, ward, dyspnea</td><td>7.34 / 32 / 16 / 98</td><td>PAO2 110, A-a 12 (normal): <b>no oxygenation problem</b></td><td><b>Metabolic acidosis</b> with appropriate respiratory compensation (HCO3- −8 → PaCO2 −8 = 32)</td></tr></table>
`}],
rr:["ABG = acid-base status + oxygenation; HCO3- and SaO2 are calculated values.","Normals: pH 7.40 (7.38-7.42), PaCO2 40 (38-42), HCO3- 24 (22-26), PaO2 80-100.","Hypoxaemia: ↓FiO2 and hypoventilation have a normal A-a gradient; shunt and V/Q mismatch raise it.","Steps: acid or alkali? respiratory or metabolic? acute or chronic? other metabolic disorder? appropriate respiratory compensation?","Low pH + high PaCO2 = respiratory acidosis; low pH + low HCO3- = metabolic acidosis; high pH + low PaCO2 = respiratory alkalosis; high pH + high HCO3- = metabolic alkalosis.","Compensation moves the other value in the same direction as the primary change.","Respiratory acidosis: HCO3- +1 per 10 (acute), +3 per 10 (chronic). Respiratory alkalosis: −2 per 10 (acute), −5 per 10 (chronic).","Metabolic acidosis: PaCO2 −1 per 1 HCO3-; metabolic alkalosis: PaCO2 +0.5 per 1 HCO3-.","Measured value far from expected = a second (mixed) disorder."],
cards:[["Two kinds of information on an ABG?","Acid-base status and oxygenation."],["Which ABG values are calculated rather than measured?","HCO3- and SaO2."],["Normal pH range?","7.38-7.42 (7.40)."],["Normal PaCO2?","40 mmHg (38-42)."],["Normal HCO3-?","24 meq/L (22-26)."],["Normal PaO2?","80-100 mmHg."],["Which mechanisms of hypoxaemia have a normal A-a gradient?","Low FiO2/PiO2 and hypoventilation."],["Which mechanisms of hypoxaemia raise the A-a gradient?","Shunt and V/Q mismatch."],["First step in reading a gas?","Look at the pH: is there a primary acidosis or alkalosis?"],["Low pH with high PaCO2?","Respiratory acidosis."],["Low pH with low HCO3-?","Metabolic acidosis."],["High pH with low PaCO2?","Respiratory alkalosis."],["High pH with high HCO3-?","Metabolic alkalosis."],["Direction of compensation for a primary rise in PaCO2?","HCO3- rises."],["Direction of compensation for a primary fall in HCO3-?","PaCO2 falls."],["Expected HCO3- rise in acute respiratory acidosis?","1 meq/L per 10 mmHg rise in PaCO2."],["Expected HCO3- rise in chronic respiratory acidosis?","3 meq/L per 10 mmHg rise in PaCO2."],["Expected HCO3- fall in acute respiratory alkalosis?","2 meq/L per 10 mmHg fall in PaCO2."],["Expected HCO3- fall in chronic respiratory alkalosis?","5 meq/L per 10 mmHg fall in PaCO2."],["Expected PaCO2 change in metabolic acidosis (slide)?","Falls 1 mmHg per 1 meq/L fall in HCO3-."],["Expected PaCO2 change in metabolic alkalosis (slide)?","Rises 0.5 mmHg per 1 meq/L rise in HCO3-."],["What does an HCO3- outside the expected range mean in a respiratory disorder?","A second metabolic disorder is present."],["pH 7.18, PaCO2 74, HCO3- 27, PaO2 50 on room air: interpretation?","Acute respiratory acidosis with a normal A-a gradient: hypoventilation."],["pH 7.38, PaCO2 74, HCO3- 33 in clinic: interpretation?","Chronic, compensated respiratory acidosis."],["pH 7.48, PaCO2 20, HCO3- 20, PaO2 90 with sudden dyspnea: what is the PaO2 hiding?","A raised A-a gradient (about 35): V/Q mismatch despite a normal PaO2; acute respiratory alkalosis."],["pH 7.34, PaCO2 32, HCO3- 16: interpretation?","Metabolic acidosis with appropriate respiratory compensation."]]}
]},
{name:"2 · The pulmonary circulation", lectures:[
{id:"r7-pht", title:"Pulmonary Hypertension", who:"Dr. Mehta", y:1, mins:90,
big:"Pulmonary hypertension (mean PAP above 20 mmHg) is a load on the right ventricle, and the state of the RV decides symptoms and survival; it is usually a complication of left heart or lung disease, is diagnosed late because the dyspnea is non-specific, is screened for with echo and proven with right heart catheterization, and its rarer forms (PAH, and CTEPH, the only curable one) need expert-centre care.",
los:["Recognize the unique multi-disciplinary collaborative approach to a rare disease.","Understand the clinical manifestations and impact of PH.","Be able to diagnose specific causes of PH.","Be able to contribute to the management of patients with PH."],
secs:[
{t:"What pulmonary hypertension is", lo:[2], y:"M", h:`
<p class="small">This module came as a text-only file, so there are no slide images for it; two of its pages could not be read.</p>
<p class="why">The numbers define the disease, and knowing that PH is usually a complication of something else shapes the whole work-up.</p>
<p>PH is a <b>physiologic state of increased pulmonary artery pressure</b>: a serious, usually progressive and often fatal syndrome, complicated by <b>right ventricular (RV) failure</b>, with progressive symptoms (dyspnea, fatigue, edema, chest pain, syncope), disability and a high risk of death.</p>
<table class="tbl"><tr><th></th><th>Value</th></tr>
<tr><td>Normal mean PAP</td><td>15 ± 5 mmHg</td></tr>
<tr><td><b>Pulmonary hypertension</b></td><td><span class="k">Mean PAP > 20 mmHg at rest</span>; systolic PAP ≥ 40-50 mmHg; PVR > 2 Wood units</td></tr></table>
<ul><li>A <b>common complication of many disorders</b>: cardiac (CHF, congenital heart disease), lung (COPD, IPF, pulmonary emboli) and systemic (connective tissue disease). It can also be <b>idiopathic</b>.</li>
<li>It adds morbidity and mortality in every setting, and the clinical diagnosis is often difficult.</li></ul>
<p class="small">The definitions slide uses PVR > 2 Wood units, while the catheter table in the case lists a normal PVR as ≤ 1.5 Wood units.</p>
`},
{t:"The right ventricle decides the outcome", lo:[2], y:"M", h:`
<p class="why">Symptoms, exercise capacity and survival in PH all track the RV, so every assessment is really an assessment of the RV.</p>
<ul><li>High PAP and PVR are an <b>increased load on the RV</b>. The RV first <b>compensates</b> (hypertrophy) to keep cardiac output, and eventually <b>decompensates</b>: RV failure.</li>
<li>The heart shows pulmonary arterial remodeling, <b>RV hypertrophy, RV and RA dilation and LV compression</b>.</li>
<li><span class="k">The state of the RV is the most important determinant of symptoms, functional capacity and survival.</span></li></ul>
<table class="tbl"><tr><th>Stage</th><th>Features</th></tr>
<tr><td>Onset</td><td>No early symptoms</td></tr>
<tr><td>Symptomatic</td><td>Dyspnea on exertion, fatigue, edema, palpitations</td></tr>
<tr><td>Advanced (right heart failure)</td><td>Fatigue, exertional chest pain, <b>syncope</b>, anorexia, nausea, ascites</td></tr>
<tr><td>Death</td><td>Historically, median survival 2-3 years</td></tr></table>
`},
{t:"WHO classification and risk factors", lo:[3], y:"L", h:`
<p class="why">The group decides the treatment: only PAH and CTEPH have specific therapies, while the commonest groups are treated through their underlying disease.</p>
<table class="tbl"><tr><th>WHO group</th><th>Cause</th><th>Treatment</th></tr>
<tr><td><b>1</b></td><td>Pulmonary arterial hypertension (PAH)</td><td>Specific PH-targeted drugs</td></tr>
<tr><td><b>2</b></td><td><b>PH due to left heart disease</b></td><td rowspan="2">Limited options: treat the heart or lung disease</td></tr>
<tr><td><b>3</b></td><td><b>PH due to respiratory disease / hypoxemia</b></td></tr>
<tr><td><b>4</b></td><td>Chronic thromboembolic PH (CTEPH)</td><td>Specific treatments, potentially curative</td></tr>
<tr><td><b>5</b></td><td>Unclear or multifactorial mechanisms</td><td>Limited options</td></tr></table>
<div class="cmp"><div><h5>Most common causes</h5><ul><li>Chronic or significant <b>heart disease</b></li><li>Chronic or significant <b>respiratory disease</b></li></ul></div><div><h5>Clinically important risk factors</h5><ul><li>Hereditary: first-degree family history</li><li>Pulmonary emboli; connective tissue disease, liver disease, congenital heart disease, HIV</li><li>Recreational drugs (amphetamines, cocaine); medications (anorexigens, chemotherapy)</li></ul></div></div>
`},
{t:"Suspecting PH: exam, CXR, ECG and PFTs", lo:[2,3], y:"M", h:`
<p class="why">The signs are subtle and the dyspnea non-specific, so the diagnosis is usually delayed 6-24 months; these are the clues that should make you think of it.</p>
<div class="case"><b>The lecture's case:</b> a 37-year-old woman with 4-6 months of progressive dyspnea (2 flights, hurrying), first put down to being busy and "out of shape", then treated as asthma with salbutamol. Months later: dyspnea at 1 flight, chest heaviness, ankle edema and light-headedness on exertion, with a <b>loud P2</b> and signs of mild RV failure (RV heave, JVP 12 cm, edema).</div>
<table class="tbl"><tr><th>Test</th><th>Findings in PH</th></tr>
<tr><td><b>Exam</b></td><td>↑ JVP, <span class="k">loud P2</span>, RV heave, TR murmur, PR murmur, hepatic congestion, peripheral edema, cyanosis</td></tr>
<tr><td><b>CXR</b></td><td>Enlarged hilar pulmonary arteries, "pruned" peripheral arteries, RV enlargement (behind the sternum), plus any underlying disease (edema, emphysema, fibrosis)</td></tr>
<tr><td><b>ECG</b></td><td>Right axis deviation, RBBB pattern, P pulmonale (tall peaked P in II, III, aVF, V1), RVH (R > S in V1, R < S in V6, inverted or biphasic T in V1-2)</td></tr>
<tr><td><b>PFTs</b></td><td>No obstruction, normal volumes, but disturbed gas exchange: <span class="k">isolated reduction in DLCO</span>, hypoxaemia, hypocapnia (hyperventilation); or the pattern of an underlying lung disease</td></tr></table>
<p class="small">Why diagnosis is late: PH is uncommon and little known, symptoms are non-specific, exam findings are subtle, echo can overlook it, and proof needs a right heart catheter. Alternative labels it gets include asthma, stress, unfitness, heart disease, chronic fatigue and psychogenic dyspnea.</p>
`},
{t:"Confirming it: echo and right heart catheterization", lo:[3], y:"L", h:`
<p class="why">Echo is the screening test for anyone suspected, but only the catheter makes the diagnosis and separates left-heart PH from the rest.</p>
<p><b>Transthoracic echo</b> is recommended for the initial assessment of all patients with suspected PH or unexplained dyspnea. It estimates RV systolic pressure from the <b>tricuspid regurgitation velocity</b> and IVC size and collapse, and looks for secondary signs (RA/RV enlargement, RV hypertrophy, septal/LV flattening, RV systolic dysfunction).</p>
<table class="tbl"><tr><th>Estimated RV/PA systolic pressure</th><th>Secondary signs</th><th>Probability of PH</th></tr>
<tr><td>< 35 mmHg or undetectable</td><td>No</td><td>Low</td></tr>
<tr><td>< 35 mmHg or undetectable</td><td>Yes</td><td rowspan="2">Intermediate</td></tr>
<tr><td>35-50 mmHg</td><td>No</td></tr>
<tr><td>35-50 mmHg</td><td>Yes</td><td rowspan="2"><b>High</b></td></tr>
<tr><td>> 50 mmHg</td><td>Not required</td></tr></table>
<p>The work-up then looks for the cause: PFTs, CXR/CT, overnight oximetry or sleep study, <b>V/Q scan</b> (for chronic emboli), pulmonary angiography, and finally <b>right heart (Swan-Ganz) catheterization</b>, which:</p>
<ul><li>assesses LV disease by measuring the <b>PAWP</b> (and/or LVEDP);</li>
<li>excludes congenital heart disease (measures a left-to-right shunt);</li>
<li>sets severity and prognosis: PAP, RAP, CO, SvO2, and calculated PVR;</li>
<li>tests <b>vasodilator responsiveness</b> (the case used inhaled nitric oxide).</li></ul>
<table class="tbl"><tr><th>Catheter value</th><th>Normal</th><th>The case</th></tr>
<tr><td>Mean PAP</td><td>≤ 20 mmHg</td><td>84/30 (mean 48)</td></tr>
<tr><td>PAWP</td><td>≤ 15 mmHg</td><td>12 (so not left heart)</td></tr>
<tr><td>PVR</td><td>≤ 1.5 Wood units</td><td>10.0</td></tr>
<tr><td>RAP</td><td>≤ 8 mmHg</td><td>14</td></tr>
<tr><td>SvO2</td><td>≥ 70%</td><td>62</td></tr></table>
<p>Referral to a PH centre matters: in one study 51% of referred patients had their diagnosis changed and 57% had been inappropriately given PAH drugs.</p>
`},
{t:"PAH: biology and targeted drugs", lo:[4], y:"L", h:`
<p class="why">Group 1 is the form with a family of specific drugs; know the three pathways and their names more than the trial data.</p>
<p>In PAH the pulmonary arteries show abnormal growth of <b>endothelial and smooth muscle cells</b> with fibrosis, a "cancer" theory of the disease.</p>
<table class="tbl"><tr><th>Pathway</th><th>Drugs</th><th>Main side effects (monitoring)</th></tr>
<tr><td><b>Endothelin receptor antagonists (ERAs)</b></td><td>Bosentan, ambrisentan, macitentan</td><td>↑ LFTs, edema, anemia (monthly LFTs, Hb)</td></tr>
<tr><td><b>Nitric oxide pathway</b>: PDE-5 inhibitors, sGC stimulator</td><td>Sildenafil, tadalafil; riociguat</td><td>Headache, flushing, hypotension (BP; ophthalmic)</td></tr>
<tr><td><b>Prostanoids</b></td><td>IV epoprostenol, IV/SC treprostinil, oral selexipag (receptor agonist)</td><td>Catheter sepsis, infusion-site pain, headache, nausea, vomiting, diarrhea, muscle pains</td></tr></table>
<ul><li>Continuous IV epoprostenol improved short-term survival in idiopathic PAH; macitentan cut morbidity/mortality events (relative risk down 45%).</li>
<li><b>Goals:</b> NYHA class I-II, 6-minute walk > 440 m (> 500 m if young), better health-related quality of life; and fewer worsening events, hospitalizations, infusions and transplants, with longer survival.</li>
<li>Risk is reassessed regularly (clinical, exercise capacity, RV function); worsening calls for combination therapy (2 or 3 oral drugs), IV/SC prostanoids, and <b>referral for lung transplant</b> if NYHA III-IV or RV failure persists on maximal therapy.</li>
<li>Survival has improved but remains poor: most patients diagnosed today will still die of PAH.</li></ul>
`},
{t:"CTEPH: the curable form", lo:[3,4], y:"L", h:`
<p class="why">It is the one PH you can cure, and it is missed if you rely on a history of clots, so every PH work-up looks for it.</p>
<ul><li>WHO group 4: <b>unresolved pulmonary emboli</b> organize (inflammation, calcification, atherosclerosis) into chronic pulmonary artery obstruction, with a distal arteriopathy, progressive severe PH, RV failure and death.</li>
<li>A common cause of PH and <b>the only curable form</b>.</li>
<li><b>No history of DVT/PE does NOT rule it out</b>; blood tests and CXR do not help. It needs specific imaging: a <b>nuclear V/Q lung scan</b> (mismatched perfusion defects) or CT pulmonary angiogram.</li></ul>
<table class="tbl"><tr><th>Treatment</th><th>Notes</th></tr>
<tr><td>Anticoagulation</td><td>For all</td></tr>
<tr><td><b>Pulmonary endarterectomy (PEA)</b></td><td>Surgical removal of the organized material; or lung transplant</td></tr>
<tr><td>Balloon pulmonary angioplasty (BPA)</td><td>Staged, sized by intravascular ultrasound, to limit reperfusion injury</td></tr>
<tr><td>PH-targeted drugs</td><td>Riociguat (sGC stimulator), ERAs (macitentan, bosentan)</td></tr></table>
`},
{t:"Groups 2 and 3, and caring for the whole patient", lo:[1,4], y:"L", h:`
<p class="why">Most PH you meet will be from heart or lung disease, where the fix is the underlying disease, not PAH drugs; and PH care is a model of shared, collaborative care.</p>
<div class="cmp"><div><h5>Group 2: left heart disease</h5><ul><li>Disproportionate dyspnea and edema; echo shows PH or RV failure</li><li>Optimal heart failure care: <b>diurese aggressively</b></li><li>Treat contributors: hypoxemia, lung disease (COPD, sleep apnea), emboli</li></ul></div><div><h5>Group 3: lung disease / hypoxemia</h5><ul><li>Disproportionate dyspnea and edema; <b>severely reduced DLCO</b></li><li>Optimal lung disease care (inhalers, ILD treatment)</li><li><b>O2 for hypoxemia</b> at rest, on exertion and at night; CPAP/BiPAP; inhaled treprostinil</li></ul></div></div>
<p>PH-targeted drugs are used inappropriately in groups 2 and 3. As PAH patients live longer they are older with more co-morbidities (high BP, obesity, diabetes, CAD, atrial fibrillation, renal disease, OSA), more drug interactions, and more presentations elsewhere for other problems (surgery, heart failure, GI bleeds, sepsis).</p>
<table class="tbl"><tr><th>Co-morbidity worsening the RV</th><th>Management</th></tr>
<tr><td>Rest hypoxemia</td><td>O2</td></tr><tr><td>Nocturnal hypoxemia</td><td>O2, CPAP, NIV</td></tr>
<tr><td>CHF, fluid overload</td><td>Diuretics</td></tr><tr><td>Renal failure</td><td>Dialysis</td></tr>
<tr><td>Cardiac ischemia</td><td>Medical or surgical treatment</td></tr><tr><td>HFpEF (high BP, diabetes)</td><td>Optimal treatment</td></tr></table>
<p>Other considerations: exercise rehab, psychosocial support, immunizations, diuretics, long-term O2, anticoagulation, pregnancy. PH is an <b>orphan disease</b> (few patients, overlooked by doctors and drug makers); Canada has a network of <b>22 PH expert centres</b> sharing care with family doctors and local specialists, alongside patient groups (PHA Canada). Patient-reported outcomes and health-related quality of life (for example the emPHasis-10 score) are central goals.</p>
`}],
rr:["PH: mean PAP > 20 mmHg at rest (normal 15 ± 5); PVR > 2 Wood units; complicated by RV failure.","The RV decides symptoms, function and survival; advanced RV failure: exertional chest pain, syncope, ascites. Historic median survival 2-3 years.","WHO groups: 1 PAH, 2 left heart disease, 3 lung disease/hypoxemia, 4 CTEPH, 5 unclear/multifactorial; groups 2 and 3 are the commonest.","Risk factors: family history, PE, connective tissue disease, liver disease, congenital heart disease, HIV, amphetamines/cocaine, anorexigens, chemotherapy.","Clues: loud P2, RV heave, ↑JVP, TR murmur; CXR big hilar arteries, pruned periphery; ECG RAD, P pulmonale, RVH; PFTs isolated low DLCO.","Echo for all suspected PH (TR velocity → RVSP; > 50 mmHg = high probability); right heart cath confirms (PAWP ≤ 15 excludes left heart cause).","PAH drugs: ERAs (bosentan, ambrisentan, macitentan; LFTs), NO pathway (sildenafil, tadalafil, riociguat), prostanoids (epoprostenol, treprostinil, selexipag).","CTEPH: only curable PH; no clot history doesn't exclude it; screen with V/Q scan; anticoagulate, endarterectomy, balloon angioplasty, riociguat.","Groups 2/3: treat the disease (diurese; O2, CPAP); PAH drugs are inappropriate there."],
cards:[["Definition of pulmonary hypertension (this lecture)?","Mean pulmonary artery pressure > 20 mmHg at rest (PVR > 2 Wood units)."],["Normal mean PAP?","15 ± 5 mmHg."],["Most important determinant of symptoms and survival in PH?","The state of the right ventricle."],["How does the RV respond to PH over time?","It compensates first (to keep cardiac output), then decompensates into RV failure."],["Symptoms of advanced PH with right heart failure?","Fatigue, exertional chest pain, syncope, anorexia, nausea, ascites."],["Five WHO groups of PH?","1 PAH; 2 left heart disease; 3 lung disease/hypoxemia; 4 CTEPH; 5 unclear/multifactorial."],["Commonest causes of PH?","Chronic heart disease and chronic respiratory disease (groups 2 and 3)."],["Drug and toxin risk factors for PH?","Amphetamines, cocaine, anorexigens, chemotherapy."],["Classic heart sound in PH?","A loud P2."],["CXR signs of PH?","Enlarged hilar pulmonary arteries, pruned peripheral arteries, RV enlargement."],["ECG signs of PH?","Right axis deviation, RBBB pattern, P pulmonale, RVH (R > S in V1)."],["Typical PFT finding in PH without lung disease?","Normal spirometry and volumes with an isolated reduction in DLCO."],["Why is PH often diagnosed late?","Rare, non-specific symptoms, subtle signs, can be missed on echo, and needs a right heart cath; delay is 6-24 months."],["First test for suspected PH?","Transthoracic echocardiogram."],["What does echo use to estimate RV systolic pressure?","The tricuspid regurgitation velocity (plus IVC size and collapse)."],["Echo RVSP that gives a high probability of PH regardless of other signs?","> 50 mmHg."],["Test that confirms PH?","Right heart (Swan-Ganz) catheterization."],["Why measure PAWP on the right heart cath?","To assess left heart disease (normal ≤ 15 mmHg excludes a left-sided cause)."],["Three classes of PAH-targeted drugs?","Endothelin receptor antagonists, nitric oxide pathway drugs (PDE-5 inhibitors, sGC stimulator), prostanoids."],["Name the ERAs and what to monitor.","Bosentan, ambrisentan, macitentan; monthly LFTs and Hb."],["Name the NO-pathway PAH drugs.","Sildenafil, tadalafil (PDE-5 inhibitors); riociguat (sGC stimulator)."],["Name the prostanoids used in PAH.","IV epoprostenol, IV/SC treprostinil, oral selexipag; inhaled treprostinil for group 3."],["When to refer a PAH patient for lung transplant?","Persistent NYHA III-IV and/or RV failure despite maximal medical therapy."],["Only curable form of PH?","CTEPH (WHO group 4)."],["Does a negative DVT/PE history rule out CTEPH?","No."],["Screening imaging for CTEPH?","Nuclear V/Q lung scan (or CT pulmonary angiogram)."],["Curative surgery for CTEPH?","Pulmonary endarterectomy."],["Key management of group 2 PH?","Optimal heart failure care, especially aggressive diuresis."],["Key management of group 3 PH?","Treat the lung disease and give O2 for hypoxemia (rest, exertion, night); CPAP/BiPAP."]]}
]}
]});

// Week 7 (second half) · causes of dyspnea (alveolar and interstitial) and breathing during sleep
BK.weeks.find(w=>w.n===7).groups.push(
{name:"3 · Causes of dyspnea",lectures:[
{id:"r7-alv",title:"Alveolar Causes of Dyspnea",who:"Dr. McCormack",y:3,mins:20,
big:"When alveoli fill with fluid, pus or blood the patient is short of breath and hypoxemic; the history, JVP, fever and chest X-ray tell pulmonary edema from pneumonia, and the setting (community, hospital, aspiration, immunocompromised host) tells you which organisms to cover, because you cannot gram stain a chest X-ray.",
los:["Sort a patient with dyspnea into acute or chronic and cardiac, pulmonary or other causes, and name the life-threatening ones","Use the history, examination, ABG and chest X-ray to tell pulmonary edema from pneumonia and other alveolar filling","Outline the clinical workup of pneumonia","Compare bacterial and 'atypical' community-acquired pneumonia","Describe the cause, pathogens and coverage of nosocomial pneumonia","Recognise why pneumonia in the immunocompromised host needs invasive testing and broad therapy"],
secs:[
{t:"Dyspnea: acute or chronic, and where to look",lo:[1],y:"M",h:`
<p class="small">This module has no objectives slide; the objectives above are built from the slide headings, the three cases and the dyspnea algorithm that comes with the module.</p>
<p class="why">The algorithm is the frame for this whole group: first decide how fast it came on, then which compartment is failing, and treat the starred, life-threatening causes first.</p>
<div class="cmp"><div><h5>Acute (minutes to hours)</h5><ul><li><b>Cardiovascular:</b> <span class="k">MI*, cardiac tamponade*</span>, CHF</li><li><b>Pleural:</b> pneumothorax (tension*)</li><li><b>Parenchymal:</b> pneumonia</li><li><b>Vascular:</b> <span class="k">pulmonary embolism*</span></li><li><b>Lower airway (wheeze):</b> asthma*, AECOPD, CHF</li><li><b>Upper airway (stridor):</b> aspiration*, anaphylaxis*</li></ul></div><div><h5>Chronic</h5><ul><li><b>Cardiac:</b> pericardial (effusion, tamponade*, constriction), myocardial (systolic or diastolic dysfunction, restrictive cardiomyopathy), valvular, coronary (stable angina, ACS*), arrhythmia</li><li><b>Pulmonary:</b> airway obstruction (asthma, COPD, bronchiectasis); parenchyma: <b>alveoli</b> (pneumonia, ARDS, COPD, neoplasm), <b>interstitium</b> (ILD, CHF, sarcoidosis), <b>vessels</b> (PE*, pulmonary hypertension); pleura (effusion, thickening, masses); chest wall (neuromuscular weakness, kyphoscoliosis, abdominal distension)</li><li><b>Other:</b> anemia, anxiety, deconditioning, hyperthyroidism, metabolic acidosis</li></ul></div></div>
<p class="small">* = acutely life-threatening (the algorithm's own mark).</p>
`},
{t:"What fills the alveoli: reading the three cases",lo:[2],y:"H",h:`
<p class="why">The lecture is built on "most likely diagnosis?" cases with the same four options (pulmonary edema, pneumonia, pulmonary hemorrhage, lung cancer); the clues that separate them are what gets asked.</p>
<p>The alveoli sit at the end of the airway tree, wrapped in capillaries, with only a thin wall between air and blood. Anything that fills them (fluid, exudate, blood) blocks gas exchange: the patient is short of breath and hypoxemic, and the chest X-ray shows airspace opacity.</p>
<table class="tbl"><tr><th>Case</th><th>Key clues</th><th>Best fit</th></tr>
<tr><td><b>1.</b> 66-year-old, 7 days of dyspnea, cough, clear sputum with some blood streaking</td><td><span class="k">No fever</span> (T 37.5), RR 30, HR 100, <span class="k">JVP 8 cm, 2+ peripheral edema</span>, WBC normal; on FiO2 0.5 pO2 only 55 with pCO2 30, pH 7.48. CXR: large heart with increased markings, then bilateral airspace filling</td><td><span class="k">Pulmonary edema</span> (fluid from a failing heart)</td></tr>
<tr><td><b>2.</b> 26-year-old, acute cough, fever, purulent sputum, dyspnea</td><td>T 38.5, RR 28, <span class="k">crackles over the RML</span>; CXR: focal right-sided consolidation</td><td><span class="k">Pneumonia</span> (pus)</td></tr>
<tr><td><b>3.</b> 32-year-old, HIV positive, one day of cough, fever, white sputum, dyspnea</td><td>T 39, RR 34, <b>JVP normal</b>, <b>diffuse</b> crackles; room-air pO2 44, pCO2 32, pH 7.47; CXR: diffuse bilateral infiltrates</td><td>Pneumonia in an immunocompromised host</td></tr></table>
<ul><li>A raised JVP and edema without fever point to the heart; fever, purulent sputum and focal crackles point to infection.</li>
<li>All three ABGs show <b>hypoxemia with a low pCO2 and high pH</b>: the breathless patient over-breathes (acute respiratory alkalosis, HCO3 still 23).</li></ul>
<p class="small">The slides pose each question without printing the answer; the best fit column is what the clues and the next slide (pneumonia, then the immunocompromised host) point to. Pulmonary hemorrhage and lung cancer are offered as options but not taught in this module.</p>
`},
{t:"Pneumonia: definition and workup",lo:[3],y:"H",h:`
<p class="why">"What do you do first?" questions come straight from this six-step list: everyone gets the history, exam and chest X-ray; only severe patients get the rest.</p>
<div class="box"><b>Pneumonia</b> = inflammation of the lung parenchyma associated with <span class="k">alveolar filling by exudate</span>.</div>
<ol class="steps"><li><b>History (in all):</b> host risk factors, travel, important animal or environmental exposures.</li>
<li><b>Physical exam:</b> vitals and chest examination.</li>
<li><b>Chest X-ray:</b> <span class="k">confirms the diagnosis</span>, may uncover other lung disease, may document complications.</li>
<li><b>Find the pathogen:</b> sputum gram stain and culture; <b>blood culture if severe</b>.</li>
<li><b>Other blood work (severe only):</b> blood gases, CBC, electrolytes, BUN, creatinine.</li>
<li><b>Special investigations (severe only):</b> CT thorax.</li></ol>
<p>Pneumonia presents in four settings: <b>community-acquired</b> (bacterial or "atypical"), <b>nosocomial</b>, <b>anaerobic pneumonia and lung abscess</b>, and <b>pneumonia in the immunocompromised host</b>.</p>
`},
{t:"Community-acquired: bacterial vs atypical",lo:[4],y:"H",h:`
<p class="why">The bacterial vs atypical table is a favourite "which feature distinguishes?" question, and its punchline (you often cannot tell) is why therapy is empiric.</p>
<table class="tbl"><tr><th></th><th>Bacterial</th><th>"Atypical"</th></tr>
<tr><td>Symptoms</td><td>Pulmonary symptoms predominate</td><td><span class="k">Prominent extrapulmonary symptoms</span></td></tr>
<tr><td>Onset</td><td><span class="k">Abrupt</span></td><td><span class="k">Insidious</span></td></tr>
<tr><td>Sputum</td><td>Purulent</td><td>Dry cough, mucoid sputum</td></tr>
<tr><td>CXR</td><td>? consolidation</td><td>Diffuse pulmonary infiltrates</td></tr>
<tr><td>Major pathogens</td><td><i>Strep pneumoniae</i>, <i>H. influenzae</i>, Staph</td><td><i>Mycoplasma pneumoniae</i>, Chlamydia, viruses</td></tr></table>
<div class="warn"><b>Very hard to tell apart.</b> The X-ray pattern does not name the organism: <span class="k">"You cannot gram stain a CXR."</span></div>
`},
{t:"Nosocomial pneumonia",lo:[5],y:"H",h:`
<p class="why">A patient who has been in hospital (or ventilated) and then develops fever, purulent sputum and consolidation is the classic stem; the answer turns on gram-negative coverage.</p>
<ul><li>Usually due to <span class="k">microaspiration of oropharyngeal contents</span> (gram negatives).</li>
<li>Diagnosis may be difficult.</li></ul>
<table class="tbl"><tr><th>Major pathogens</th><th>Share</th></tr>
<tr><td><b>Aerobic gram-negative rods</b></td><td><span class="k">60%</span></td></tr>
<tr><td>Anaerobic bacteria</td><td>20%</td></tr>
<tr><td><i>Staph aureus</i></td><td>11%</td></tr>
<tr><td><i>Strep pneumoniae</i></td><td>3%</td></tr></table>
<div class="box"><span class="k">Gram-negative coverage needed.</span></div>
`},
{t:"The immunocompromised host",lo:[6],y:"L",h:`
<p class="why">Case 3 shows why this setting is handled differently: the list of possible organisms is too long to guess.</p>
<ul><li>Many different organisms, including unusual ones.</li>
<li>Often needs <b>invasive diagnostic testing</b>; the slides end on flexible bronchoscopy.</li>
<li>Empiric therapy would have to be very broad.</li></ul>
<p class="small">Anaerobic pneumonia and lung abscess are listed as a setting but not taught further here; pneumonia is covered in detail in the community and hospital-acquired pneumonia lecture.</p>
`}],
rr:["Dyspnea: acute (minutes to hours) vs chronic; then cardiac, pulmonary (airway, parenchyma, vessels, pleura, chest wall) or other.","Acute life-threatening: MI, tamponade, tension pneumothorax, PE, asthma, aspiration, anaphylaxis.","Chronic other causes: anemia, anxiety, deconditioning, hyperthyroidism, metabolic acidosis.","Alveolar filling = fluid (edema), exudate (pneumonia) or blood (hemorrhage): dyspnea, hypoxemia, airspace opacity.","Edema: no fever, raised JVP, peripheral edema; pneumonia: fever, purulent sputum, focal crackles.","Pneumonia workup: history, exam, CXR (confirms) in all; sputum gram stain and culture; blood culture, ABG, CBC, lytes, CT only if severe.","Bacterial CAP: abrupt, purulent, pulmonary, consolidation (S. pneumoniae, H. influenzae, Staph); atypical: insidious, dry, extrapulmonary, diffuse (Mycoplasma, Chlamydia, viruses).","You cannot gram stain a CXR: bacterial and atypical are very hard to tell apart.","Nosocomial: microaspiration; gram-negative rods 60%, anaerobes 20%, S. aureus 11%, S. pneumoniae 3%; cover gram negatives.","Immunocompromised host: many unusual organisms, invasive testing (bronchoscopy), very broad empiric therapy."],
cards:[["Time course that defines acute dyspnea on the algorithm?","Presents in minutes to hours."],["Name the acutely life-threatening causes of acute dyspnea on the algorithm.","MI, cardiac tamponade, tension pneumothorax, pulmonary embolism, asthma, aspiration and anaphylaxis."],["Acute dyspnea with stridor points to which compartment?","The upper airway (aspiration, anaphylaxis)."],["Acute dyspnea with wheeze: which causes?","Lower airway: asthma, AECOPD, CHF."],["Three parenchymal compartments in chronic dyspnea and an example of each?","Alveoli (pneumonia, ARDS, COPD, neoplasm); interstitium (ILD, CHF, sarcoidosis); vessels (PE, pulmonary hypertension)."],["Non-cardiac, non-pulmonary causes of chronic dyspnea?","Anemia, anxiety, deconditioning, hyperthyroidism, metabolic acidosis."],["Three things that can fill the alveoli?","Fluid (pulmonary edema), exudate (pneumonia) and blood (pulmonary hemorrhage)."],["Dyspnea, no fever, JVP 8 cm and 2+ edema: most likely alveolar cause?","Pulmonary edema."],["Fever, purulent sputum and crackles over one lobe: most likely?","Pneumonia."],["Why do the breathless patients in these cases have a low pCO2 and high pH?","They hyperventilate in response to hypoxemia: acute respiratory alkalosis."],["Define pneumonia.","Inflammation of the lung parenchyma associated with alveolar filling by exudate."],["Which parts of the pneumonia workup apply to all patients?","History (host risk factors, travel, exposures), physical exam (vitals, chest) and chest X-ray."],["What does the chest X-ray do in pneumonia?","Confirms the diagnosis, may uncover other lung disease and may document complications."],["How is the pathogen identified?","Sputum gram stain and culture, plus blood culture if severe."],["Which tests are reserved for severe pneumonia?","Blood cultures, blood gases, CBC, electrolytes, BUN, creatinine and CT thorax."],["Four clinical settings of pneumonia?","Community-acquired (bacterial or atypical), nosocomial, anaerobic pneumonia and lung abscess, and the immunocompromised host."],["Onset of bacterial vs atypical CAP?","Bacterial abrupt; atypical insidious."],["Sputum and CXR of atypical CAP?","Dry cough or mucoid sputum; diffuse pulmonary infiltrates."],["Major bacterial CAP pathogens?","Strep pneumoniae, H. influenzae, Staph."],["Major atypical CAP pathogens?","Mycoplasma pneumoniae, Chlamydia, viruses."],["Which CAP type has prominent extrapulmonary symptoms?","Atypical."],["Can the CXR tell bacterial from atypical pneumonia?","No: they are very hard to tell apart ('you cannot gram stain a CXR')."],["Usual mechanism of nosocomial pneumonia?","Microaspiration of oropharyngeal contents (gram negatives)."],["Most common nosocomial pneumonia pathogens and share?","Aerobic gram-negative rods, 60%."],["Coverage needed for nosocomial pneumonia?","Gram-negative coverage."],["Why is pneumonia in the immunocompromised host handled differently?","Many unusual organisms, so it often needs invasive testing (bronchoscopy) and very broad empiric therapy."]]},

{id:"r7-ild",title:"Interstitial Causes of Dyspnea",who:"Dr. McCormack",y:3,mins:20,
big:"Two patients with dry cough and interstitial disease look alike on paper but differ in every detail: IPF is an older patient's relentless fibrosis (crackles, clubbing, restriction, low DLCO, basal subpleural honeycombing, diagnosed clinically in most), while sarcoidosis is a younger patient's granulomatous disease with a normal chest exam, often normal lung function, hilar nodes on X-ray, and a diagnosis that always needs a biopsy.",
los:["Describe the lung interstitium and how fibrosis remodels it","Recognise the clinical, physiological and radiological picture of idiopathic pulmonary fibrosis (IPF)","Describe the pathology of IPF (UIP, honeycomb lung)","Know when IPF needs a biopsy, its prognosis, complications and treatment","Recognise the clinical presentation and radiographic types of sarcoidosis","Describe the pathology of sarcoidosis and the role of biopsy","Distinguish IPF from sarcoidosis"],
secs:[
{t:"The interstitium and how fibrosis remodels it",lo:[1],y:"L",h:`
<p class="small">This module has no objectives slide; the objectives above are built from its headings and its two cases.</p>
<p class="why">"Interstitial" means the disease is in the thin walls between alveoli, not in the air spaces: that is why these patients have stiff lungs and poor gas transfer but clear sputum.</p>
<ul><li>Normal lung: thin alveolar walls (the <b>interstitium</b>) around air spaces (<b>alveoli</b>), each wall carrying capillaries.</li>
<li>In fibrosis the walls thicken with inflammation and scar, the air spaces shrink and distort, and the end stage is a solid, scarred lung with cystic spaces.</li></ul>
`},
{t:"IPF: the clinical picture",lo:[2],y:"H",h:`
<p class="why">The IPF stem is one of the most predictable in the block: older patient, months of dyspnea and dry cough, crackles, clubbing, restriction and a low DLCO.</p>
<div class="case"><b>Case 1:</b> 65-year-old man, <b>months</b> of gradually progressive dyspnea and <b>dry cough</b>, no travel or exposures. Vitals normal, <b>clubbing</b>, no edema, JVP normal, <span class="k">bibasilar inspiratory crackles</span>.</div>
<table class="tbl"><tr><th>IPF presentation</th></tr>
<tr><td>Usually <b>middle-aged or elderly</b></td></tr>
<tr><td><span class="k">Insidiously progressive dyspnea ± dry cough</span></td></tr>
<tr><td><span class="k">Bibasilar inspiratory crackles ± clubbing</span></td></tr>
<tr><td><span class="k">Progressive restrictive and diffusion defects</span></td></tr>
<tr><td><b>Basal and cortical</b> X-ray and CT infiltrates</td></tr></table>
<table class="tbl"><tr><th>Case 1 PFT</th><th>% predicted</th><th>Reads as</th></tr>
<tr><td>FEV1 / FVC</td><td>62 / 63</td><td>Both reduced in proportion</td></tr>
<tr><td>FEV1/FVC</td><td>77% (100% of predicted)</td><td>Normal: not obstructive</td></tr>
<tr><td>TLC / RV</td><td><b>56 / 57</b></td><td><span class="k">Restriction</span> (small lungs)</td></tr>
<tr><td>DLCO</td><td><b>52</b></td><td><span class="k">Diffusion defect</span></td></tr></table>
<p>CT shows <b>peripheral (subpleural) cystic honeycombing</b>, worst at the bases.</p>
<div class="warn">By definition, <span class="k">other causes of diffuse interstitial lung disease must be ruled out</span> before calling it IPF.</div>
`},
{t:"What IPF is: UIP and honeycomb lung",lo:[3],y:"M",h:`
<p class="why">Knowing that the histology pattern (UIP) ends in honeycombing explains the CT and why the disease only moves one way.</p>
<ul><li><b>IPF:</b> an interstitial inflammatory fibrosing lung disease of <b>unknown cause</b>.</li>
<li><b>UIP</b> (usual interstitial pneumonia) is the histologic pattern of fibrosis: thickened, fibrotic, cellular alveolar walls replacing the thin normal ones.</li>
<li><span class="k">Honeycomb lung</span> is the end stage of IPF/UIP: diffuse interstitial fibrosis with cystic spaces, seen on the autopsy lung and on CT.</li></ul>
`},
{t:"IPF: biopsy, prognosis and treatment",lo:[4],y:"H",h:`
<p class="why">Two frequent questions: does this typical patient need a biopsy (usually not), and do steroids help (no).</p>
<div class="box">A <span class="k">clinical diagnosis of IPF can be made with a high degree of certainty in about 80%</span> of patients. With atypical symptoms or radiology, definitive diagnosis is by <b>surgical lung biopsy (gold standard)</b>.</div>
<div class="cmp"><div><h5>Prognosis and complications</h5><ul><li>Average survival <b>4-5 years</b>, but quite variable</li><li><span class="k">Respiratory failure, pulmonary hypertension, cor pulmonale</span></li></ul></div><div><h5>Treatment</h5><ul><li><span class="k">Corticosteroids are of no benefit</span> in classic IPF</li><li><span class="k">Pirfenidone, nintedanib</span></li><li>Transplantation</li></ul></div></div>
`},
{t:"Sarcoidosis: presentation and lung function",lo:[5],y:"H",h:`
<p class="why">Sarcoidosis is the contrast case: a younger patient who often looks well, with a normal chest exam despite an abnormal X-ray.</p>
<div class="case"><b>Case 2:</b> 35-year-old woman with a <b>dry cough</b>, no chest pain or dyspnea, <b>mild arthralgias</b>, no eye symptoms or rashes, no travel or exposures. <b>Physical exam normal.</b> CT: small nodules along the bronchovascular bundles and fissures.</div>
<ul><li><b>Constitutional complaints</b> are very common.</li>
<li>The <span class="k">thorax is involved in 90+% of cases, but the chest exam is often normal</span>.</li>
<li>Possible splenomegaly and peripheral lymphadenopathy.</li>
<li>Can present to any sub-specialist (a multisystem disease).</li></ul>
<p>Her PFTs are close to normal: FEV1 117%, FVC 108%, FEV1/FVC normal, TLC 86%, DLCO 78%. <span class="k">Lung function is often normal</span> in sarcoidosis even with an abnormal film.</p>
<p class="small">The PFT report used for case 2 on the slides is labelled with a different diagnosis; use it only for its near-normal numbers.</p>
`},
{t:"Sarcoidosis: radiographic types",lo:[5],y:"H",h:`
<p class="why">The four "stages" are a direct recall question, and the lecturer's warning (they are types, not a sequence) is a common distractor.</p>
<table class="tbl"><tr><th>Stage</th><th>Chest X-ray</th></tr>
<tr><td><b>1</b></td><td><span class="k">Bilateral hilar and mediastinal lymphadenopathy, no infiltrates</span></td></tr>
<tr><td><b>2</b></td><td>BHL + lung infiltrates</td></tr>
<tr><td><b>3</b></td><td><span class="k">Lung infiltrates alone</span></td></tr>
<tr><td><b>(4)</b></td><td>End-stage <b>upper lobe</b> fibrosis</td></tr></table>
<div class="warn">"Stages" is an inappropriate term: think <b>types</b>. A patient does not have to move from one to the next.</div>
<p class="small">Compare: IPF fibrosis is basal and peripheral; end-stage sarcoid fibrosis is in the upper lobes.</p>
`},
{t:"Sarcoidosis: pathology and biopsy",lo:[6],y:"H",h:`
<p class="why">Unlike IPF, sarcoidosis can never be called on the clinical picture alone, and that is tested.</p>
<ul><li>Pathology: <b>granulomas in a lymphatic pattern</b> in the lung interstitium (along the interlobular septa and bronchovascular bundles); granulomas can undergo fibrosis.</li></ul>
<div class="box">Sarcoidosis is a <span class="k">clinicopathologic diagnosis: biopsy is required</span>. Options: <b>transbronchial lung biopsy</b>, <b>mediastinal node biopsy</b>, or other sites (lymph nodes, liver, minor salivary glands, conjunctiva).</div>
`},
{t:"Case 1 vs case 2: telling them apart",lo:[7],y:"M",h:`
<p class="why">The lecture closes by putting the two cases side by side; questions often give two patients and ask which has which.</p>
<table class="tbl"><tr><th></th><th>Case 1: IPF</th><th>Case 2: sarcoidosis</th></tr>
<tr><td>Patient</td><td>65-year-old man</td><td>35-year-old woman</td></tr>
<tr><td>Symptoms</td><td>Months of progressive <b>dyspnea</b>, dry cough</td><td>Dry cough, <b>no dyspnea</b>, mild arthralgias</td></tr>
<tr><td>Exam</td><td>Clubbing, bibasilar inspiratory crackles</td><td>Normal</td></tr>
<tr><td>PFT</td><td><span class="k">Restriction (TLC 56%) and low DLCO (52%)</span></td><td>Near normal</td></tr>
<tr><td>CT</td><td>Peripheral basal honeycombing</td><td>Nodules along bronchovascular bundles</td></tr>
<tr><td>Diagnosis</td><td>Clinical in ~80%; biopsy if atypical</td><td>Always needs biopsy</td></tr>
<tr><td>Treatment</td><td>Steroids no benefit; pirfenidone, nintedanib, transplant</td><td>Not covered on the slides</td></tr></table>
`}],
rr:["Interstitium = the alveolar walls; fibrosis thickens them, shrinks air spaces and ends in honeycomb lung.","IPF: middle-aged or elderly, insidious dyspnea ± dry cough, bibasilar inspiratory crackles ± clubbing.","IPF physiology: restriction (TLC ~56%) with a diffusion defect (DLCO ~52%) and a normal FEV1/FVC.","IPF imaging: basal and cortical (subpleural) infiltrates, honeycombing on CT; other causes of DILD must be ruled out.","UIP is the histologic pattern of IPF; honeycomb lung is its end stage.","IPF: clinical diagnosis in ~80%; surgical lung biopsy (gold standard) if atypical.","IPF survival 4-5 years; complications respiratory failure, pulmonary hypertension, cor pulmonale; steroids no benefit; pirfenidone, nintedanib, transplant.","Sarcoidosis: constitutional symptoms; thorax involved in 90+% but chest exam often normal; lung function often normal.","Sarcoid types: 1 BHL alone, 2 BHL + infiltrates, 3 infiltrates alone, 4 upper lobe fibrosis; types, not a progression.","Sarcoidosis = granulomas in a lymphatic pattern; clinicopathologic diagnosis, biopsy required (transbronchial, mediastinal node, other sites)."],
cards:[["What is the lung interstitium?","The thin alveolar walls between the air spaces, carrying the capillaries."],["Define IPF.","An interstitial inflammatory fibrosing lung disease of unknown cause."],["Typical age of IPF?","Middle-aged or elderly."],["Classic exam findings in IPF?","Bibasilar inspiratory crackles ± clubbing."],["Cough in IPF: productive or dry?","Dry (± cough)."],["PFT pattern of IPF?","Progressive restrictive and diffusion defects: low TLC, low DLCO, normal FEV1/FVC."],["Case 1 TLC and DLCO (% predicted)?","TLC 56%, DLCO 52%."],["Where are IPF infiltrates on X-ray and CT?","Basal and cortical (peripheral, subpleural)."],["What must be done before calling a fibrosing lung disease IPF?","Rule out the other causes of diffuse interstitial lung disease."],["Histologic pattern of IPF?","UIP (usual interstitial pneumonia)."],["What is honeycomb lung?","The end stage of IPF/UIP: diffuse interstitial fibrosis with cystic spaces."],["In what proportion can IPF be diagnosed clinically?","About 80%, with a high degree of certainty."],["When is a surgical lung biopsy needed in suspected IPF?","When symptoms or radiology are atypical; it is the gold standard."],["Average survival in IPF?","4-5 years, but quite variable."],["Complications of IPF?","Respiratory failure, pulmonary hypertension, cor pulmonale."],["Do corticosteroids help classic IPF?","No."],["Drug treatments for IPF?","Pirfenidone and nintedanib; also transplantation."],["How often is the thorax involved in sarcoidosis?","In 90+% of cases."],["Chest exam in thoracic sarcoidosis?","Often normal."],["Lung function in sarcoidosis?","Often normal (case 2: TLC 86%, DLCO 78%)."],["Extrathoracic findings mentioned for sarcoidosis?","Constitutional complaints, splenomegaly, peripheral lymphadenopathy; it can present to any sub-specialist."],["Sarcoidosis stage 1 CXR?","Bilateral hilar and mediastinal lymphadenopathy with no infiltrates."],["Sarcoidosis stage 2 CXR?","Bilateral hilar lymphadenopathy plus lung infiltrates."],["Sarcoidosis stage 3 CXR?","Lung infiltrates alone."],["Sarcoidosis stage 4 CXR?","End-stage upper lobe fibrosis."],["Do sarcoid stages progress in order?","No: the lecturer calls them types, not stages."],["Pattern of granulomas in pulmonary sarcoidosis?","A lymphatic pattern in the interstitium (interlobular septa, bronchovascular bundles)."],["Can sarcoidosis be diagnosed clinically?","No: it is a clinicopathologic diagnosis and biopsy is required."],["Biopsy options in sarcoidosis?","Transbronchial lung biopsy, mediastinal node biopsy, or lymph nodes, liver, minor salivary glands, conjunctiva."],["65-year-old with crackles and clubbing vs 35-year-old with normal exam: which is IPF?","The 65-year-old with crackles and clubbing."]]}
]},
{name:"4 · Breathing during sleep",lectures:[
{id:"r7-sleep",title:"Sleep Disordered Breathing",who:"Dr. Reisman",y:1,mins:65,
big:"In obstructive sleep apnea the upper airway, held open by dilator muscles while awake, collapses with each sleeping breath; you suspect it from snoring, witnessed apneas and sleepiness (Epworth, STOP-BANG), prove it with an overnight polysomnogram graded by the AHI, and treat it with CPAP, while central apnea is a loss of breathing effort that needs the cause treated and sometimes NIV.",
los:["Define some of the basic terminology of sleep and review some of the aspects of what sleep is and its physiology","Discuss obstructive sleep apnea, its pathophysiology, diagnosis, and symptomatology","Review the treatment of obstructive sleep apnea","Briefly discuss central sleep apnea"],
secs:[
{t:"What sleep is and why we need it",lo:[1],y:"L",h:`
<p class="why">Background that frames the lecture; nothing here is tested.</p>
<ul><li>Sleep: a period of behavioural quiescence and non-responsiveness to the environment that is electroencephalographically, physiologically and behaviourally distinct from waking.</li>
<li>No single function is agreed. Proposed roles: development, energy conservation, brain waste clearance, immune modulation, cognition, performance and vigilance.</li>
<li>Deprivation: rats kept awake on a slowly rotating disk developed skin lesions and thermoregulatory changes and died at about 27 days. A 17-year-old who stayed awake 11 days in 1963 developed poor concentration, paranoia, hallucinations and short-term memory loss, then slept 14 hours and recovered.</li></ul>
`},
{t:"Measuring sleep: the polysomnogram",lo:[2],y:"M",h:`
<p class="why">The lecturer's own question asks which test diagnoses sleep apnea; the answer and the reasons the others fail are worth knowing.</p>
<p>A <b>polysomnogram (PSG)</b> records several channels of bioelectric signals from skin electrodes. The <b>EEG</b> (mainly from the cerebral cortex) identifies sleep vs wake and the sleep stage; extra sensors record airflow (nasal pressure transducer, thermistor), breathing effort (chest and abdominal bands), snoring, body position, oximetry, CO2, video and actigraphy. Technicians score stages and arousals in <b>30-second epochs</b> by standard rules.</p>
<table class="tbl"><tr><th>Test</th><th>Role in suspected OSA</th></tr>
<tr><td><b>Overnight PSG</b></td><td><span class="k">Gold standard</span>; in Ontario usually a level 1 (in-lab) study</td></tr>
<tr><td>Overnight pulse oximetry</td><td>Screening only; much less sensitive and cannot qualify for treatment</td></tr>
<tr><td>Arterial blood gas</td><td>Often normal in OSA; used for other hypoventilation syndromes</td></tr>
<tr><td>Sleep diary</td><td>For insomnia, not sleep apnea</td></tr></table>
`},
{t:"Breathing during sleep and upper airway collapse",lo:[2],y:"M",h:`
<p class="why">Sleep weakens the drive to breathe and relaxes the throat; that one idea explains both normal night-time desaturation and obstructive apnea.</p>
<ul><li>The respiratory centres are in the <b>pons and medulla</b>; CO2 and O2 are the two main signals.</li>
<li><span class="k">Sleep decreases the ventilatory response to hypoxia and hypercarbia</span> and changes muscle activation, most of all in the <b>upper airway</b>.</li></ul>
<p><b>Balance of forces.</b> Upper airway patency depends on the collapsing force of sub-atmospheric pressure during inspiration against the <b>dilator muscle</b> activity holding it open. Normally dilator force wins; in sleep apnea it does not (the concept of a "critical pressure").</p>
<ul><li><b>Obstructive apnea:</b> a decrease or complete halt in airflow <b>despite an ongoing effort to breathe</b>, from repetitive upper airway obstruction.</li>
<li>A narrower airway closes more easily, relies more on dilator muscles, and needs more negative pressure to move air, which pulls it shut further.</li></ul>
`},
{t:"Who gets OSA",lo:[2],y:"M",h:`
<p class="why">Risk factors are what you look for on exam and what surgery or weight loss can fix.</p>
<ul><li><b>Structural:</b> micrognathia, retrognathia, <span class="k">enlarged tonsils</span>, macroglossia.</li>
<li><span class="k">Obesity</span>: perhaps the largest single risk factor; risk rises with BMI (structural and endocrine effects).</li>
<li>Prevalence of OSA (AHI &gt;5) is 9-24% of the general population and 30-80% of the elderly; many are undiagnosed. It is by far the most common referral to the sleep lab.</li></ul>
`},
{t:"Clinical assessment: symptoms, Epworth, STOP-BANG",lo:[2],y:"M",h:`
<p class="why">The screening tools decide who gets referred for a sleep study; know what each measures and its limits.</p>
<p><b>Symptoms:</b> <span class="k">snoring, witnessed apneas, excessive daytime sleepiness</span>, morning headache, morning dry throat, changes in mood, memory and concentration, sometimes insomnia; at night also choking or gasping, nocturia, restless sleep.</p>
<p><b>History</b> also covers bed routine, sleepiness, occupation, narcolepsy symptoms, family, surgical and injury history.</p>
<div class="cmp"><div><h5>Epworth Sleepiness Scale</h5><ul><li>8 situations, each 0-3 for chance of dozing; total 0-24</li><li><span class="k">≥10 = clinically significant sleepiness</span></li><li>Correlates poorly with OSA severity</li></ul></div><div><h5>STOP-BANG</h5><ul><li>Snoring, Tired, Observed, Pressure (HTN); BMI &gt;35, Age &gt;50, Neck (collar ≥17 in male, ≥16 in female), male Gender</li><li><span class="k">≥3: sensitivity 93% for moderate OSA</span>; 0-2 low risk</li><li>Sensitivity 83.6% for mild OSA</li></ul></div></div>
<p><b>Exam:</b> height, weight, BMI; face and jaw; nose; mouth and upper airway; tonsils; <b>Mallampati score</b> (class I whole soft palate seen, II whole uvula, III only the base of the uvula, IV soft palate not seen); peripheral edema.</p>
<p>Snoring, daytime sleepiness and observed apneas warrant evaluation, especially with HTN, stroke, MI or diabetes. The slide case (BMI 31, HTN, type 2 diabetes, loud snoring, sleepy) scored ESS 12 and STOP-BANG 6.</p>
`},
{t:"Scoring events and grading severity (AHI)",lo:[2],y:"M",h:`
<p class="why">The definitions of apnea, hypopnea and AHI, and the obstructive vs central distinction on the effort channels, are the core vocabulary of every sleep report.</p>
<table class="tbl"><tr><th>Event</th><th>Scoring rule</th></tr>
<tr><td><b>Obstructive apnea</b></td><td>No airflow on nasal pressure and thermistor for <span class="k">&gt;10 s</span>, with an EEG arousal and/or desaturation ≥3%; effort continues</td></tr>
<tr><td><b>Hypopnea</b></td><td>Nasal pressure falls <span class="k">≥50%</span> for &gt;10 s, with an arousal and/or ≥3% desaturation</td></tr>
<tr><td><b>Central apnea</b></td><td>Apnea with <b>no inspiratory effort</b> through the whole event</td></tr>
<tr><td><b>Mixed apnea</b></td><td>No effort at first, then effort resumes before airflow returns</td></tr></table>
<div class="box"><span class="k">AHI = apneas + hypopneas per hour of sleep.</span> Severity: <b>5-15 mild, 15-30 moderate, 30 and up severe.</b></div>
<p class="small">The severity slide reads "5-30 = moderate"; that is a typo for 15-30, since mild already covers 5-15.</p>
<p>The slide case had an AHI of 26 (obstructive apneas and hypopneas, no central events): moderate OSA. Whether to treat depends on the AHI and on how severe the symptoms are.</p>
`},
{t:"Why treat: complications and benefits",lo:[3],y:"L",h:`
<p class="why">The reasons to treat that patients ask about; numbers are background.</p>
<ul><li>Untreated OSA: higher blood pressure and blood sugar, weight gain, pulmonary hypertension; in severe apnea more heart attack and stroke. Risk of heart failure up 140%, stroke 60%, coronary disease 30%.</li>
<li>Proven benefits of treatment: less sleepiness; BP down about 3.3 mmHg (most in HTN with AHI &gt;30); better LVEF in cardiomyopathy; after stroke possibly less depression; fewer diabetic complications.</li>
<li>OSA has usually been present for years; it will not make the patient stop breathing and never restart. Most treat it for relief of tiredness and snoring.</li></ul>
`},
{t:"Treating OSA",lo:[3],y:"M",h:`
<p class="why">CPAP is the default answer; know how it works and when the alternatives fit.</p>
<table class="tbl"><tr><th>Option</th><th>Key points</th></tr>
<tr><td><b>CPAP</b></td><td>Constant pressure through a mask acts as a <span class="k">pneumatic splint</span> holding the airway open in all phases (usually 5-15 cm H2O). Most common; rapidly fixes apneas and snoring; AHI &lt;5 in over 95% when used. Auto-titrating (APAP) devices set the pressure at home. Ontario funds 75% only with a <b>level 1 study</b>. Drawbacks: mask intolerance, nasal congestion, dry mouth, skin irritation, leak, needs power</td></tr>
<tr><td><b>Mandibular advancement device</b></td><td>Dentist-fitted, moves the mandible forward to widen the pharynx; evidence in <b>mild and moderate</b> OSA; not OHIP-covered (can exceed $3000)</td></tr>
<tr><td><b>Surgery</b></td><td><span class="k">Adenotonsillectomy can cure children</span> and may help adults with very large tonsils; correct a deviated septum; <b>UPPP</b> (tonsils and adenoids out, uvula, soft palate and pharynx remodelled): variable success, voice change and pain</td></tr>
<tr><td><b>Lifestyle</b></td><td>Weight loss (usually with another treatment), less alcohol before sleep; bariatric surgery can cure some</td></tr></table>
`},
{t:"Central sleep apnea and NIV",lo:[4],y:"L",h:`
<p class="why">The lecturer flags this as for interest: know only how it differs from OSA.</p>
<ul><li><b>Central sleep apnea:</b> repetitive cessation of airflow from <b>reduction or loss of ventilatory effort</b>; on PSG the chest and abdominal channels stop moving.</li>
<li>Causes: primary (idiopathic) or secondary to cardiac disease, neurological disease (stroke, head injury, brainstem lesion), chronic kidney disease, medications (<b>opiates</b>).</li>
<li>Treatment: treat the cause (heart failure, wean opioids). <b>CPAP is less effective</b> and can even bring out central events. Nocturnal <b>NIV (BiPAP)</b> helps: a higher inspiratory pressure (IPAP) and lower expiratory pressure (EPAP) drive ventilation, and a <b>backup rate</b> gives breaths if the rate falls.</li></ul>
`}],
rr:["Sleep decreases the ventilatory response to hypoxia and hypercarbia and relaxes upper airway muscles.","OSA: reduced or absent airflow despite ongoing effort, from upper airway collapse when dilator muscles lose to inspiratory suction.","Risk: obesity (largest), micrognathia, retrognathia, enlarged tonsils, macroglossia; prevalence 9-24% (30-80% elderly).","Symptoms: snoring, witnessed apneas, daytime sleepiness, morning headache and dry throat, mood and memory changes.","Epworth 0-24, ≥10 significant, poor correlation with severity; STOP-BANG ≥3: 93% sensitive for moderate OSA.","Gold standard: overnight in-lab polysomnogram (level 1); oximetry only screens, ABG often normal.","Apnea: no airflow >10 s; hypopnea: ≥50% drop >10 s; both with arousal or ≥3% desaturation; AHI = events per hour.","AHI 5-15 mild, 15-30 moderate, ≥30 severe.","CPAP (5-15 cm H2O) splints the airway; oral appliance for mild-moderate; adenotonsillectomy cures children; UPPP; weight loss.","Central apnea: no effort; heart failure, neuro, CKD, opiates; treat cause, CPAP less effective, NIV with IPAP, EPAP and backup rate."],
cards:[["Where are the respiratory control centres?","In the pons and medulla."],["How does sleep change the drive to breathe?","It decreases the ventilatory response to hypoxia and hypercarbia."],["Define obstructive sleep apnea.","Repetitive decrease or halt in airflow from upper airway obstruction despite an ongoing effort to breathe."],["What keeps the upper airway open while awake?","Upper airway dilator muscle force exceeding the sub-atmospheric pressure of inspiration."],["Why does a narrow airway collapse more easily?","It depends more on dilator muscles and needs more negative pressure to move air."],["Largest single risk factor for OSA?","Obesity."],["Structural risk factors for OSA?","Micrognathia, retrognathia, enlarged tonsils, macroglossia."],["Prevalence of OSA (AHI >5) in the general population?","9-24% (30-80% in the elderly)."],["Three symptoms that warrant evaluation for OSA?","Snoring, excessive daytime sleepiness and witnessed apneas."],["Epworth Sleepiness Scale range and threshold?","0-24; 10 or more is clinically significant sleepiness."],["Does the Epworth score track OSA severity?","Poorly: mild OSA can score high and severe OSA low."],["What does STOP-BANG stand for?","Snoring, Tired, Observed, Pressure, BMI >35, Age >50, Neck size, Gender male."],["STOP-BANG score with 93% sensitivity for moderate OSA?","3 or more."],["Mallampati class IV?","Soft palate not visible at all."],["Gold standard test for OSA?","Overnight in-lab polysomnogram (level 1 in Ontario)."],["Why not use overnight oximetry to diagnose OSA?","It is only a screen, much less sensitive, and cannot qualify a patient for treatment."],["Is the ABG useful in OSA?","Often normal; it is used to look for other hypoventilation syndromes."],["How long is a sleep-scoring epoch?","30 seconds."],["Scoring rule for an obstructive apnea?","Absent airflow >10 s with an EEG arousal and/or ≥3% desaturation."],["Scoring rule for a hypopnea?","≥50% drop in nasal pressure for >10 s with an arousal and/or ≥3% desaturation."],["Define the AHI.","Number of apneas plus hypopneas per hour of sleep."],["AHI cut-offs for mild, moderate and severe OSA?","5-15 mild, 15-30 moderate, 30 and up severe."],["Central vs obstructive apnea on PSG?","Central: no chest or abdominal effort; obstructive: effort continues without airflow."],["What is a mixed apnea?","Absent effort at the start of the event, then effort resumes."],["How does CPAP work?","Constant pressure through a mask splints the upper airway open in all phases (5-15 cm H2O)."],["What study does Ontario require to fund CPAP?","A level 1 sleep study showing OSA (not home studies or oximetry)."],["Which OSA severities does a mandibular advancement device help?","Mild and moderate."],["Which surgery can cure OSA in children?","Adenotonsillectomy."],["What is UPPP?","Uvulopalatopharyngoplasty: removing tonsils and adenoids and remodelling the uvula, soft palate and pharynx."],["Drug class that causes central sleep apnea?","Opiates."],["Why is CPAP a poor treatment for central apnea?","It is less effective and can bring out central events; NIV (BiPAP) with a backup rate is used instead."],["IPAP, EPAP and backup rate?","Higher inspiratory pressure, lower expiratory pressure, and a minimum breath rate the machine enforces."]]}
]}
);

// Week 8 · Hemoptysis, Infection, Masses & Children's Lungs (PoM 1 Respiratory, course week 8)
BK.weeks.push({n:8, title:"Hemoptysis, Infection, Masses & Children's Lungs", blurb:"Working up blood in the sputum, community and hospital pneumonia, TB and non-TB mycobacteria, the lung nodule or mass, and the two big chronic lung diseases of childhood: preschool asthma and cystic fibrosis.", groups:[
{name:"1 · Bleeding and infection", lectures:[
{id:"r8-hemop", title:"Hemoptysis", who:"Dr. Nicolson", y:3, mins:40,
big:"Blood coughed up comes from one of two circulations: the low-pressure pulmonary arteries that feed the alveoli or the high-pressure bronchial arteries that feed the airways, so ask whether the source is an airway (bronchitis, bronchiectasis), an infection that destroys tissue (abscess, TB, fungus), an alveolar or vascular disease (vasculitis, HHT) or a cancer; then stabilize (ABCs, reverse anticoagulation, bleeding side down), find the source (CXR, CT, bronchoscopy, arteriography) and stop it (treat the cause, bronchoscopic therapy, embolization, resection).",
los:["Identify airway and structural causes of hemoptysis (bronchitis, bronchiectasis).","Recognize common infectious causes of hemoptysis.","Identify alveolar causes of hemoptysis.","Identify vascular causes of hemoptysis.","Select diagnostic and therapeutic investigations required in a patient with hemoptysis.","Outline the role of CT scans for the management of hemoptysis.","Outline the role of bronchoscopy for the management of hemoptysis.","Briefly review therapeutic options for different etiologies."],
secs:[
{t:"Where the blood comes from: two circulations", lo:[1,3,4], y:"H", h:`
<p class="why">The pressure of the vessel that bleeds decides how dangerous the bleed is, and the commonest exam question here is why bronchiectasis bleeds so briskly.</p>
<p><b>Hemoptysis</b> = blood expectorated from the airway. That alone does <b>not</b> prove the blood originated in the lungs. To place the source, think about three things: <b>structure, pressure and location</b>.</p>
<div class="cmp"><div><h5>Pulmonary artery circulation</h5><ul><li><span class="k">Low-pressure system</span> from the right heart (pulmonary trunk)</li><li>Carries deoxygenated blood to the thin-walled alveoli; mostly supplies the <b>lung parenchyma</b> too</li><li>Becomes a dense capillary network at the alveolar ducts, then drains to the pulmonary veins</li><li>Low pressure, but the distal supply is so extensive that it can still bleed life-threateningly</li></ul></div><div><h5>Bronchial artery circulation</h5><ul><li><span class="k">High-pressure system</span> branching off the <b>aorta and intercostal arteries</b></li><li>Carries oxygenated blood to the <b>bronchi and visceral pleura</b></li><li>Ends at the terminal bronchioles, joining the pulmonary capillaries and venules</li></ul></div></div>
<p><b>Airways vs parenchyma:</b> the large airways (trachea, bronchi) bleed from inflamed, edematous mucosa; the small airways and alveoli have thin membranes wrapped in many capillaries, so alveolar disease bleeds diffusely.</p>
<p><b>Final diagnosis in patients with hemoptysis</b> (textbook figure on the slides): neoplasms 26%, bronchitis 18%, miscellaneous 18%, cryptogenic 12%, bronchiectasis 11%, bacterial pneumonia 8%, tuberculosis 7%.</p>
`},
{t:"Airway causes: bronchitis and bronchiectasis", lo:[1], y:"H", h:`
<p class="why">These are the two airway causes named in the objectives; one is usually trivial, the other causes some of the fastest, most dangerous bleeds.</p>
<div class="cmp"><div><h5>Acute bronchitis (large airways)</h5><ul><li>Inflamed, edematous trachea or bronchi (tracheitis/bronchitis)</li><li>Often comes with <b>URTI symptoms</b> and sick contacts; <b>usually viral</b> (more than bacterial; COVID-19 included)</li><li>Typical picture: <b>blood streaking on purulent sputum</b></li><li>Look for predisposing factors: <span class="k">blood thinners</span> and smoking (friable mucosa)</li><li>A <span class="k">diagnosis of exclusion</span></li></ul></div><div><h5>Bronchiectasis (medium and small airways)</h5><ul><li><b>Repeated damage</b> (infection and inflammation) leaves permanently dilated, distorted large and small airways</li><li>The mucociliary apparatus fails, mucus cannot be cleared, so it is a source of <b>chronic infection</b></li><li>Causes: post-infectious (acquired), congenital (including autoimmune), idiopathic</li><li>Extent: <span class="k">localized (one site), focused (upper lobe/central vs lower lungs) or diffuse</span></li></ul></div></div>
<div class="warn"><b>Why bronchiectasis bleeds badly:</b> chronic inflammation and remodeling expose <span class="k">tortuous bronchial arteries (high pressure)</span>, so it is a more common cause of rapid, life-threatening hemoptysis. In diffuse disease the source is hard to find; listen to where the patient feels it coming from.</div>
`},
{t:"Infections that bleed: pneumonia, abscess, TB and fungi", lo:[2], y:"H", h:`
<p class="why">Infection is the cause you must not miss: the ones that destroy lung tissue make cavities and bleed, while the atypicals usually don't.</p>
<ul><li><b>Primary</b> infection: acquired in "normal" airways, from the patient's own flora or an exposure inoculum. <b>Secondary</b>: underlying parenchymal disease (emphysema) or an immune defect raises the risk.</li>
<li>Risk factors for either: travel, drug use, social living situation, previous hospitalization.</li></ul>
<p><b>Pneumonia</b> bleeds from airway irritation (edema, reactive cells) and from parenchymal inflammation or destruction. Typical infectious symptoms; pleuritic chest pain is common. Typical organisms: <i>Streptococcus pneumoniae</i>, <i>Haemophilus influenzae</i>; atypical: <i>Mycoplasma pneumoniae</i>, <i>Chlamydia pneumoniae</i>. The sinister bleeds come with <span class="k">parenchymal destruction</span>, which atypicals such as Mycoplasma usually don't cause.</p>
<table class="tbl"><tr><th>Pulmonary abscess</th><th>Organisms</th></tr>
<tr><td>Community</td><td><span class="k"><i>Staph aureus</i>, <i>Strep pneumoniae</i>, <i>Klebsiella</i></span>; septic emboli are usually bilateral</td></tr>
<tr><td>"Self-induced" (aspiration)</td><td>Oral/GI anaerobes: <span class="k"><i>Bacteroides</i>, <i>Peptostreptococcus</i>, <i>Fusobacterium</i></span>; think of nausea/vomiting, poor dental hygiene, aspiration risk</td></tr></table>
<div class="tree"><b>Cavitary lung disease: the differential</b><ul><li><b>Mycobacterial:</b> tuberculosis and non-tuberculous mycobacteria</li><li><b>Fungal</b> (immunocompromised): <i>Aspergillus</i>, as an aspergilloma, invasive aspergillosis or chronic necrotizing disease</li><li><b>Vasculitis:</b> GPA (granulomatosis with polyangiitis)</li><li><b>Cancer</b></li></ul></div>
<p><b>TB:</b> primary infection looks like flu or pneumonia and resolves; <span class="k">reactivation TB</span> is the symptomatic, cavitating stage. A significant bleed is due to arterial ulceration in the cavity: <b>Rasmussen's aneurysm</b>.</p>
<p class="small">The slide calls the TB bleed "bronchial arterial ulceration"; a Rasmussen's aneurysm is usually described as a dilated pulmonary artery branch in the wall of a TB cavity. Either way, the bleed comes from an eroded artery in a cavity.</p>
`},
{t:"Alveolar causes: vasculitis and diffuse alveolar hemorrhage", lo:[3], y:"H", h:`
<p class="why">Autoimmune disease of the small vessels or basement membrane bleeds from the alveoli themselves; the stem gives it away with bleeding elsewhere in the body and a whited-out film.</p>
<p>Autoimmune disease can attack the <b>blood vessels</b> (vasculitis) or the <b>basement membrane</b>. Vasculitides are grouped by vessel size:</p>
<table class="tbl"><tr><th>Vessel size</th><th>Examples</th></tr>
<tr><td>Large</td><td>Takayasu arteritis, giant cell arteritis</td></tr>
<tr><td>Medium</td><td>Polyarteritis nodosa, Kawasaki disease</td></tr>
<tr><td>Small, ANCA-associated</td><td>Microscopic polyangiitis, <b>GPA</b> (Wegener's), EGPA (Churg-Strauss)</td></tr>
<tr><td>Small, immune complex</td><td>Anti-GBM disease, cryoglobulinemic, IgA vasculitis (Henoch-Schönlein), anti-C1q</td></tr></table>
<ul><li><span class="k">Systemic involvement</span>: epistaxis, chronic rhinosinusitis; skin lesions, conjunctivitis, photophobia; nervous system irritation; <b>renal involvement with hematuria</b>.</li>
<li>Pulmonary presentation is <span class="k">variable: pneumonia, nodules or cavitary disease</span>, or <b>diffuse alveolar hemorrhage</b> (DAH), which fills both lungs with diffuse opacity.</li></ul>
<div class="box"><b>Confirming DAH:</b> at bronchoscopy, <span class="k">serial washings of the same segment come back progressively bloodier</span> (each aliquot redder than the last), because blood keeps filling the alveoli.</div>
`},
{t:"Cancer and vascular malformations", lo:[1,4], y:"M", h:`
<p class="why">Neoplasms are the single largest group of final diagnoses, and a known tumour changes how the bleed is treated.</p>
<ul><li><b>Primary lung cancer:</b> <span class="k">non-small cell lung cancer</span> is the likelier cause, especially if the lesion cavitates (about 22% do); <b>squamous cell carcinoma and adenocarcinoma</b> most likely.</li>
<li><b>Carcinoid tumour:</b> found in <b>younger patients</b>, with specific findings on imaging and bronchoscopy.</li>
<li><b>Vascular: Osler-Weber-Rendu syndrome</b> (hereditary hemorrhagic telangiectasia, HHT): malformed blood vessels in many organs (nasal cavity, GI tract, brain), so look for nosebleeds and GI bleeding too.</li></ul>
`},
{t:"Massive hemoptysis and stabilization", lo:[5,8], y:"H", h:`
<p class="why">The definition of "massive" and the bleeding-side-down position are asked directly, and the first minutes decide whether the patient drowns in their own blood.</p>
<p><b>First judge stability:</b> vitals, amount (the <b>perceived</b> volume matters) and appearance.</p>
<div class="box"><b>Massive hemoptysis:</b> definitions vary, from <span class="k">100 up to 650 mL over 24 hours</span>, or a <span class="k">bleeding rate of 100 cc per hour</span>.</div>
<ol class="steps"><li><b>ABCs.</b></li>
<li><b>Reverse anticoagulation</b> (warfarin, dabigatran, heparin).</li>
<li><b>Tranexamic acid:</b> a synthetic drug that stops breakdown of the fibrin matrix, so clots hold.</li>
<li><b>Protect the airway:</b> find which side is bleeding and lie the patient <span class="k">bleeding side down</span> (lateral decubitus), so blood stays in the sick lung and the good lung keeps ventilating. Further protection can be simple or complex; the slide shows an endotracheal tube with an endobronchial blocker inflated in the bleeding main bronchus.</li></ol>
<p>Tailor the plan to what your centre offers (small peripheral vs large tertiary): is it a recurrence with known disease or a known site, are supportive measures in place, and are enough staff available?</p>
`},
{t:"Finding the source: CXR, CT, arteriography, bronchoscopy", lo:[5,6,7], y:"M", h:`
<p class="why">Each test answers a different question: where, what, and can it be fixed at the same time.</p>
<table class="tbl"><tr><th>Test</th><th>Role</th></tr>
<tr><td>Chest radiograph</td><td>First look (compare with previous films); <b>limited localization</b>, gives a differential</td></tr>
<tr><td>Chest CT</td><td><span class="k">Anatomical location</span> of the source; <b>guides the interventional (vascular) radiologist</b></td></tr>
<tr><td>Arteriography</td><td>Localizes the bleeding vessel <b>and treats it by embolization</b></td></tr>
<tr><td>Bronchoscopy</td><td>Direct visualization to localize; <span class="k">sampling (infection, serial washes for DAH) and biopsies</span>; can treat directly or guide the next step. Most need sedation.</td></tr></table>
<p class="small">A massive bleed is managed in hospital with these tests urgently; an outpatient CT is for the stable, small-volume patient.</p>
`},
{t:"Stopping the bleed and treating the cause", lo:[8], y:"M", h:`
<p class="why">Once the source is known, the treatment follows the cause; the procedures are reserved for bleeding that persists or threatens life.</p>
<div class="cmp"><div><h5>Disease-specific</h5><ul><li>Antibiotics (pneumonia, abscess, bronchiectasis)</li><li>TB medications</li><li><span class="k">Pulse steroids with immunosuppressants</span> (vasculitis, DAH)</li></ul></div><div><h5>Intervention</h5><ul><li><b>Bronchoscopic:</b> argon plasma coagulation for known (neoplastic) lesions</li><li><b>Embolization</b> by interventional radiology: coils or plugs placed in the feeding artery <b>upstream</b> of the bleed</li><li><b>Surgical resection</b> of the bleeding lobe</li></ul></div></div>
`}],
rr:["Hemoptysis = blood expectorated from the airway; it does not prove a lung origin.","Pulmonary arteries: low pressure, right heart → alveoli and parenchyma. Bronchial arteries: high pressure, from aorta and intercostals → bronchi and visceral pleura.","Commonest final diagnoses: neoplasm 26%, bronchitis 18%, bronchiectasis 11%, bacterial pneumonia 8%, TB 7%.","Acute bronchitis: viral, URTI symptoms, streaks on purulent sputum, worse on blood thinners or smoking; diagnosis of exclusion.","Bronchiectasis: repeated damage → dilated airways, chronic infection; localized, focused or diffuse; tortuous high-pressure bronchial arteries → life-threatening bleeds.","Abscess: community S. aureus, S. pneumoniae, Klebsiella; aspiration anaerobes Bacteroides, Peptostreptococcus, Fusobacterium. Cavities: mycobacteria, fungi, GPA, cancer.","Reactivation TB cavitates and can bleed from a Rasmussen's aneurysm; Mycoplasma rarely destroys tissue.","Vasculitis (GPA): epistaxis, sinusitis, hematuria; lungs show pneumonia, nodules, cavities or DAH; DAH = serial washings get bloodier; treat with pulse steroids + immunosuppressants.","Massive = 100-650 mL/24 h or 100 cc/h. ABCs, reverse anticoagulation, tranexamic acid, bleeding side down.","CT localizes and guides IR; arteriography localizes and embolizes; bronchoscopy sees, samples, biopsies and can treat (APC); resection last."],
cards:[["Which circulation is low pressure, and what does it supply?","The pulmonary artery circulation (from the right heart); it supplies the alveoli and most of the lung parenchyma."],["Which circulation is high pressure, and where does it arise?","The bronchial arteries, off the aorta and intercostal arteries."],["What do the bronchial arteries supply?","The bronchi and visceral pleura, ending at the terminal bronchioles."],["Does hemoptysis prove the blood came from the lungs?","No: it is blood expectorated from the airway; the source may lie elsewhere."],["Three features used to locate the source of hemoptysis?","Structure, pressure and location."],["Most common final diagnosis group in hemoptysis (per the slides)?","Neoplasms (about 26%), then bronchitis and miscellaneous (18% each)."],["Typical acute bronchitis bleed?","Blood streaking on purulent sputum, with URTI symptoms, usually viral."],["Two predisposing factors that make bronchitis bleed?","Blood thinners and smoking (friable mucosa)."],["Why is acute bronchitis called a diagnosis of exclusion?","More serious causes of hemoptysis must be ruled out first."],["What causes bronchiectasis?","Repeated damage from infection and inflammation that permanently dilates the airways (post-infectious, congenital/autoimmune, or idiopathic)."],["Why does bronchiectasis cause chronic infection?","The mucociliary apparatus fails, so mucus cannot be cleared."],["Three anatomical distributions of bronchiectasis?","Localized (one site), focused (e.g. upper lobe/central vs lower) or diffuse."],["Why can bronchiectasis cause massive hemoptysis?","Chronic inflammation and remodeling expose tortuous high-pressure bronchial arteries."],["Community organisms that cause lung abscess?","Staph aureus, Strep pneumoniae and Klebsiella."],["Anaerobes behind aspiration (\"self-induced\") abscesses?","Bacteroides, Peptostreptococcus and Fusobacterium from oral/GI flora."],["Differential of cavitary lung disease?","Mycobacteria (TB, NTM), fungi (Aspergillus, immunocompromised), vasculitis (GPA) and cancer."],["Which common pneumonia organism usually does not cause necrotizing, bleeding lesions?","Mycoplasma pneumoniae (atypical)."],["Which stage of TB cavitates and bleeds?","Reactivation TB; the significant bleed is from an eroded artery (Rasmussen's aneurysm)."],["Three ways Aspergillus affects the lung in the immunocompromised?","Aspergilloma, invasive aspergillosis, chronic necrotizing aspergillosis."],["Systemic clues to vasculitis in a patient with hemoptysis?","Epistaxis, chronic rhinosinusitis, hematuria (renal involvement), skin lesions, conjunctivitis, photophobia, nervous system irritation."],["Pulmonary presentations of vasculitis on imaging?","Variable: pneumonia-like opacity, nodules, cavities or diffuse alveolar hemorrhage."],["What do serial bronchoscopic washings show in diffuse alveolar hemorrhage?","Each wash comes back bloodier than the last."],["Long-term treatment of vasculitic alveolar hemorrhage?","Pulse steroids with immunosuppressants."],["Which lung cancers most often cause hemoptysis?","NSCLC, especially squamous cell carcinoma and adenocarcinoma (more so if cavitating, about 22%)."],["Lung tumour of younger patients with typical imaging and bronchoscopy findings?","Carcinoid tumour."],["What is Osler-Weber-Rendu syndrome?","Hereditary hemorrhagic telangiectasia: malformed vessels in many organs (nose, GI tract, brain)."],["Definition of massive hemoptysis?","100 to 650 mL over 24 hours, or a bleeding rate of 100 cc per hour."],["First stabilization steps in hemoptysis?","ABCs, reverse anticoagulation (warfarin, dabigatran, heparin), tranexamic acid, protect the airway."],["How should a patient with a known one-sided bleed be positioned?","Lateral decubitus, bleeding side down, to protect the good lung."],["How does tranexamic acid help?","It prevents breakdown of the fibrin matrix so clots hold."],["What does CT add in hemoptysis?","The anatomical location of the source, which guides the interventional radiologist."],["What can arteriography do in hemoptysis?","Localize the bleeding vessel and treat it by embolization (occluding it upstream of the bleed)."],["Roles of bronchoscopy in hemoptysis?","Localize by direct view, sample (infection, serial washes), biopsy, and treat directly (e.g. argon plasma coagulation of a tumour) or guide next steps."]]},
{id:"r8-pna", title:"Community and Hospital Acquired Pneumonia", who:"Dr. Serajeddini", y:2, mins:40,
big:"Pneumonia is alveolar filling by exudate in response to infection, diagnosed by clinical infection plus a new infiltrate on CXR; where it was caught (community vs 48 h or more into a hospital stay or intubation), how it looks on film (lobar, interstitial, bronchopneumonia, aspiration) and the host predict the organism, while comorbidity and severity (CURB-65, PSI, ATS/IDSA) decide the setting and the empiric antibiotics, started at once and narrowed by cultures.",
los:["List host defenses that protect from developing pneumonia.","Identify signs and symptoms of pneumonia.","Understand risk factors and relevant comorbidities.","Describe diagnostic and radiologic features of pneumonias.","Compare common organisms for typical, atypical, community-acquired, and nosocomial pneumonia.","Understand the management of pneumonia, including main classes of antibiotics used for treatment.","List pneumonia complications."],
secs:[
{t:"Cough, host defenses and when to think pneumonia", lo:[1], y:"L", h:`
<p class="why">Most acute coughs are viral URTIs that settle; knowing the defenses and the red flags tells you when a cough has become a lower respiratory infection.</p>
<ul><li>Cough by duration: <b>acute &lt; 3 weeks</b>, subacute 3-8 weeks, chronic &gt; 8 weeks. Infection (upper or lower tract, viral or bacterial) is the likeliest acute cause; keep heart, obstructive, restrictive and pulmonary vascular disease in mind.</li>
<li><b>Natural host defenses:</b> nasal cavity, hypopharynx, tonsils and adenoids; nasal and bronchial cilia; a good cough; T and B lymphocytes; IgA, IgM, IgG; bronchial and alveolar macrophages.</li></ul>
<div class="case"><b>Case 1:</b> a woman in her 40s with 3 days of dry cough, subjective fever and aches, normal vitals and a clear chest: a viral URTI that self-resolves in 5-7 days. Reassure, reassess and say when to return. <b>Red flags:</b> hemoptysis, purulent sputum, lethargy, decreased level of consciousness, hypotension. A week later she has purulent sputum, dyspnea, fever 38.5 and right lower lobe coarse crackles: now think bacterial lower respiratory tract infection.</div>
`},
{t:"What pneumonia is: CAP, HAP and VAP", lo:[4,5], y:"H", h:`
<p class="why">The label (where it was acquired) is the first branch point for the likely organisms and their resistance.</p>
<p><b>Pneumonia</b> = an inflammatory condition of the lung with <b>alveolar filling by exudate</b> in response to infection; it can cause sepsis and death. Caused by common (bacteria, viruses) and uncommon (mycobacteria, fungi) pathogens. <span class="k">Diagnosis = clinical evidence of infection + a new lung infiltrate on imaging.</span></p>
<table class="tbl"><tr><th>Term</th><th>Definition</th></tr>
<tr><td><b>CAP</b> (community-acquired)</td><td>Acquired outside hospital</td></tr>
<tr><td><b>HAP</b> (hospital-acquired, nosocomial)</td><td>Onset <span class="k">48 hours or more after admission</span></td></tr>
<tr><td><b>VAP</b> (ventilator-associated, nosocomial)</td><td>Onset <span class="k">48 hours or more after endotracheal intubation</span></td></tr>
<tr><td>Healthcare-associated (old)</td><td>Used for patients from dialysis, nursing homes and other facilities to flag multidrug-resistant organisms; <b>no longer recommended</b> (2019 ATS/IDSA)</td></tr></table>
<p>Nosocomial organisms are <b>more often resistant</b> than community ones, and gram-negatives (e.g. <i>Pseudomonas</i>) and MRSA matter more.</p>
<p class="small">Older questions call a pneumonia caught soon after a recent hospital stay "nosocomial"; this year's slides define HAP by onset 48 h or more after admission and treat a recent hospitalization as a risk factor for resistant organisms instead.</p>
`},
{t:"Symptoms, signs and the elderly patient", lo:[2], y:"M", h:`
<p class="why">Young adults look classic; the elderly often present with confusion or a fall and no fever, so the diagnosis is missed.</p>
<div class="cmp"><div><h5>Symptoms</h5><ul><li>Fever, dyspnea, cough with <b>purulent sputum</b> (thick green, yellow or brown) and/or hemoptysis</li><li>Pleuritic chest pain</li><li>Confusion, loss of appetite</li></ul></div><div><h5>Signs</h5><ul><li>Diaphoresis, fever, tachypnea, tachycardia</li><li>Dullness to percussion, tactile fremitus</li><li>Inspiratory coarse crackles, diminished or bronchial breath sounds, egophony, rubs</li><li><b>Late:</b> cyanosis, respiratory distress, hypoxia, hypotension (emergent care)</li></ul></div></div>
<table class="tbl"><tr><th>Feature</th><th>Young</th><th>Elderly</th></tr>
<tr><td>Fever; cough and sputum</td><td>+++</td><td>+/-</td></tr>
<tr><td>Pleuritic chest pain</td><td>++</td><td>+/-</td></tr>
<tr><td>Tachypnea/tachycardia</td><td>++</td><td>++</td></tr>
<tr><td>Confusion</td><td>+/-</td><td><span class="k">+++</span></td></tr>
<tr><td>Loss of self-care</td><td>-</td><td>++</td></tr>
<tr><td>Incontinence; falls</td><td>-</td><td><span class="k">+++</span></td></tr></table>
`},
{t:"Risk factors and comorbidities", lo:[3], y:"M", h:`
<p class="why">The history of host and exposure is what turns "pneumonia" into a likely organism and a choice of antibiotic.</p>
<div class="cmp"><div><h5>Host factors</h5><ul><li>Age (<b>&lt; 1 year and &gt; 65 years</b>)</li><li>Immunocompetence (opportunistic pathogens)</li><li>Comorbidities, alcohol intake, aspiration risk</li></ul></div><div><h5>Environment and pathogen</h5><ul><li>Community vs nosocomial</li><li>Exposures and occupation (animals, sick contacts, health care)</li><li>Travel and country of origin: resistance (e.g. MRSA endemic in the USA), pathogens (e.g. TB endemic in Asia)</li></ul></div></div>
<p><b>Comorbidities</b> that raise the risk and change antimicrobial choice: COPD/emphysema, steroid use, diabetes, coronary artery disease, malignancy, HIV, transplantation, renal insufficiency, other active infection (hematogenous spread), immunosuppression or immunodeficiency, previous aspiration, alcohol or substance use, intravenous access (illicit or medical).</p>
`},
{t:"Making the diagnosis: X-ray, labs and special tests", lo:[4], y:"H", h:`
<p class="why">CXR is the first and confirming test; the special tests are chosen by the story (travel, alcohol, severity), and cultures often fail, which is why treatment is empiric.</p>
<ol class="steps"><li>Clinical signs and symptoms.</li>
<li><span class="k">CXR: the "gold standard"</span> to confirm the infiltrate and its pattern.</li>
<li>Labs: WBC, Na+, creatinine/urea, ABG; nasopharyngeal swab (viral panel); <b>sputum C&amp;S with Gram stain</b>; blood cultures.</li>
<li>Special: <b>urine antigen tests</b> (Legionella, pneumococcus), serological antigens (immunocompromised), bronchial/BAL cultures, lung biopsy.</li></ol>
<div class="box"><b>Send a Legionella urine antigen test</b> for: a Legionella outbreak, <span class="k">recent travel (within 2 weeks)</span>, or severe CAP.</div>
<p><b>More extensive testing</b> (2007 guideline table): ICU admission gets blood and sputum cultures and both urine antigens; failure of outpatient antibiotics gets sputum culture and both urine antigens; <b>cavitary infiltrates</b> get blood and sputum cultures plus fungal and TB cultures; <b>active alcohol abuse</b> gets all four; recent travel gets a Legionella UAT; a pleural effusion gets all four plus thoracentesis.</p>
<p><b>Why cultures often fail:</b> about 30% cannot produce sputum, about 30% have already had antibiotics, and about 25% have organisms sputum culture doesn't readily grow (e.g. anaerobes). So <b>treat empirically</b>.</p>
`},
{t:"X-ray patterns and the organisms behind them", lo:[4,5], y:"H", h:`
<p class="why">The pattern of spread on the film points to typical or atypical organisms, and the top three CAP causes are a reliable exam question.</p>
<table class="tbl"><tr><th>Pattern</th><th>X-ray</th><th>Classic cause</th></tr>
<tr><td><b>Lobar</b> ("typical")</td><td>Homogeneous, dense opacity filling a lobe or segment, sharply limited by the fissures</td><td>Bacterial, <span class="k"><i>Strep pneumoniae</i></span></td></tr>
<tr><td><b>Interstitial</b> ("atypical")</td><td>Reticular markings, hazy opacity, more bronchovascular markings (inflamed interstitium and peribronchiolar tissue)</td><td>Viral or atypical bacteria (<span class="k"><i>Mycoplasma</i></span>)</td></tr>
<tr><td><b>Bronchopneumonia</b></td><td>Multifocal, patchy small nodular or reticulonodular opacities around bronchi and bronchioles</td><td>Typical bacteria or atypical pathogens (fungi, mycobacteria)</td></tr>
<tr><td><b>Aspiration</b></td><td>Lower lobes (posterior upper lobes if supine); can cavitate or form an abscess</td><td>Polymicrobial, including oral/gastric <b>anaerobes</b></td></tr></table>
<div class="cmp"><div><h5>Typical (lobar) CAP</h5><ul><li><span class="k"><i>Strep pneumoniae</i></span> (top 3)</li><li><span class="k"><i>Haemophilus influenzae</i></span> (top 3)</li><li>Less likely: <i>Staph aureus</i>, <i>Moraxella catarrhalis</i>; <i>Pseudomonas</i>, <i>E. coli</i>, <i>Klebsiella</i></li></ul></div><div><h5>Atypical (interstitial) CAP</h5><ul><li><span class="k"><i>Mycoplasma pneumoniae</i></span> (top 3; "walking pneumonia")</li><li><i>Chlamydia pneumoniae</i>; respiratory viruses</li><li><i>Legionella</i> (unless travel or an outbreak suggests it)</li><li>Usually a more <b>insidious</b> onset</li></ul></div></div>
<table class="tbl"><tr><th>Condition</th><th>Pathogens to think of</th></tr>
<tr><td>Alcoholism</td><td><i>S. pneumoniae</i>, <b>oral anaerobes</b>, <i>Klebsiella</i>, <i>Acinetobacter</i>, <b><i>M. tuberculosis</i></b></td></tr>
<tr><td>COPD and/or smoking</td><td><i>H. influenzae</i>, <i>Pseudomonas</i>, <i>Legionella</i>, <i>S. pneumoniae</i>, <i>Moraxella</i>, <i>Chlamydophila</i></td></tr>
<tr><td>Aspiration</td><td>Gram-negative enterics, oral anaerobes</td></tr>
<tr><td>Lung abscess</td><td>CA-MRSA, oral anaerobes, endemic fungi, <i>M. tuberculosis</i>, atypical mycobacteria</td></tr></table>
`},
{t:"Empiric CAP treatment by setting", lo:[6], y:"H", h:`
<p class="why">Treatment is chosen by setting and comorbidity, not by guessing typical vs atypical; the antibiotic classes in each row are what gets tested.</p>
<table class="tbl"><tr><th>Setting</th><th>Options</th></tr>
<tr><td><b>Outpatient, no comorbidity</b></td><td><span class="k">Macrolide</span> (if local pneumococcal resistance &lt; 25%) <b>or</b> doxycycline <b>or</b> amoxicillin</td></tr>
<tr><td><b>Outpatient with comorbidity</b> (chronic heart, lung, liver or renal disease; diabetes; alcoholism; cancer; asplenia; immunosuppression)</td><td><span class="k">Respiratory fluoroquinolone</span> (levofloxacin, moxifloxacin) <b>or</b> amoxicillin/clavulanate + macrolide (azithromycin) or doxycycline <b>or</b> cephalosporin (e.g. cefuroxime) + macrolide or doxycycline</td></tr>
<tr><td><b>Inpatient, non-severe</b> (ward)</td><td>Fluoroquinolone <b>or</b> <span class="k">IV β-lactam + macrolide</span></td></tr>
<tr><td><b>Inpatient, severe (ICU)</b></td><td><span class="k">IV β-lactam + macrolide</span> <b>or</b> IV β-lactam + fluoroquinolone (levofloxacin)</td></tr></table>
<p class="small">IV β-lactams here: ceftriaxone, cefotaxime, ampicillin/sulbactam.</p>
<ul><li><b>Timing:</b> first dose as soon as possible, in the emergency department, <b>after blood cultures are drawn</b>.</li>
<li><b>Duration:</b> <span class="k">at least 5 days</span>, afebrile for 48-72 hours and clinically improving.</li>
<li><b>Prevention:</b> yearly influenza vaccine, pneumococcal polysaccharide vaccine (over 65 and high risk), smoking cessation.</li></ul>
<div class="case"><b>Case 1 continued:</b> no comorbidities, so azithromycin 500 mg on day 1 then 250 mg daily for 4 days, reassessed in a few days. CXR: right lower lobe airspace infiltrate; WBC 13, urea 9; Legionella UAT negative.</div>
`},
{t:"Severity scores: CURB-65, PSI and ATS/IDSA", lo:[3,6], y:"M", h:`
<p class="why">Pneumonia kills, so these rules decide who goes home, who is admitted and who needs the ICU, and that in turn sets the antibiotic row.</p>
<div class="box"><b>CURB-65</b> (1 point each; validated for mortality in CAP, used for setting of care and discharge):<ul><li><b>C</b>onfusion</li><li><b>U</b>rea &gt; 7 mmol/L</li><li><b>R</b>espiratory rate ≥ 30/min</li><li><b>B</b>lood pressure: SBP &lt; 90 or DBP ≤ 60 mmHg</li><li>Age ≥ <b>65</b></li></ul>
<span class="k">0-1 = low: home treatment; 2 = moderate: consider hospital-supervised care (admit or supervised outpatient); ≥ 3 = high: manage in hospital as severe pneumonia, assess for ICU especially at 4-5.</span></div>
<ul><li><b>Pneumonia Severity Index (PORT):</b> points for age (+ age in years), nursing home, comorbid illness (neoplasm +30, liver +20, CHF, cerebrovascular, renal +10 each), exam (altered mental state, RR &gt; 30, SBP &lt; 90 +20 each; temperature &lt; 35 or &gt; 40 +15; pulse &gt; 125 +10) and labs (pH &lt; 7.35 +30; BUN &gt; 10.7, Na &lt; 130 +20 each; glucose &gt; 13.9, hematocrit &lt; 30%, PO2 &lt; 60, effusion +10 each). Classes I-III low (mortality 0.1-2.8%), IV moderate (8.2%), V high (&gt; 131 points, 29.2%).</li>
<li><b>ATS/IDSA severe CAP:</b> <span class="k">1 major or 3 minor criteria</span>. Major: septic shock needing vasopressors; respiratory failure needing mechanical ventilation. Minor: RR ≥ 30, PaO2/FiO2 ≤ 250, multilobar infiltrates, confusion, uremia (BUN ≥ 20 mg/dL), WBC &lt; 4,000, platelets &lt; 100,000, temperature &lt; 36 °C, hypotension needing aggressive fluids. Separates "severe" (ICU) from "non-severe" and so guides antibiotics.</li></ul>
<div class="case"><b>Case 1 at day 3:</b> worse, RR 28, BP 100/56, urea 9, opacity spreading to the right middle lobe: CURB-65 = 2, admitted; treatment failure, so switched to levofloxacin 750 mg daily for 5-7 days. Sputum grew macrolide-resistant <i>S. pneumoniae</i>.</div>
<p class="small">The PSI slide gives classes as &lt; 70, 71-90, 91-130 and &gt; 131 points without a cut-off for class I; learn the idea (points → class → mortality and setting), not the table.</p>
`},
{t:"Not improving, resistance and HAP/VAP treatment", lo:[5,6], y:"H", h:`
<p class="why">A patient who fails to improve needs a reason, and hospital pneumonia needs broader cover for resistant organisms from the start.</p>
<div class="tree"><b>Why no improvement?</b><ul><li><b>Wrong drug:</b> resistance</li><li><b>Wrong bug:</b> an atypical organism</li><li><b>Complication:</b> parapneumonic effusion or empyema; abscess, cavitation or necrotizing pneumonia; ARDS</li><li><b>Wrong diagnosis:</b> PE, CHF and others</li><li><b>Poor host:</b> immunosuppressed</li></ul></div>
<p><b>Risks for multidrug-resistant pneumonia:</b> high local resistance (community or hospital); <span class="k">antibiotics in the last 90 days</span>; hospitalization &gt; 5 days; health-care exposure (hospitalized 2 days or more in the preceding 90 days, nursing home or extended care, chronic dialysis within 30 days, home wound care, a family member with an MDR pathogen); immunosuppressing illness or treatment.</p>
<table class="tbl"><tr><th>Resistant organism</th><th>Risk factors</th><th>Empiric options</th></tr>
<tr><td><i>Pseudomonas aeruginosa</i> (treat empirically if severe/ICU)</td><td>Previous culture, HAP/VAP, structural lung disease</td><td><span class="k">Piperacillin-tazobactam</span> (consider dual cover with levofloxacin), imipenem/meropenem, ceftazidime</td></tr>
<tr><td>MRSA (treat empirically if severe/ICU)</td><td>Previous culture, HAP/VAP, positive nasal swab</td><td><span class="k">Vancomycin</span> or linezolid</td></tr></table>
`},
{t:"Cavitation, anaerobes and complications", lo:[5,6,7], y:"M", h:`
<p class="why">A cavity changes three things at once: infection control (could it be TB?), the organisms (anaerobes) and the antibiotic.</p>
<div class="case"><b>Case 2:</b> a woman in her 60s with alcoholism and a 15 pack-year history, 5 days of fever and green sputum, 10 lb weight loss, cachexia, RUL and RML crackles; CXR and CT show a <b>right upper lobe cavity</b>. Hb 104, platelets 772, WBC 14, Na 132, urea 12; urine antigens negative. CURB-65 = 2: admit. <span class="k">Airborne precautions</span>, because upper lobe cavitation plus alcohol raises the risk of TB. Expect a <b>polymicrobial</b> infection; CT and bronchoscopy (BAL for bacterial, fungal and mycobacterial cultures, galactomannan for <i>Aspergillus</i>, cell count, cytology). BAL grew <i>Enterobacter cloacae</i> (ESBL, penicillin and cephalosporin resistant), so piperacillin-tazobactam was changed to imipenem.</div>
<p><b>Infectious cavitary lesions</b> are usually polymicrobial, with <span class="k">anaerobes in about 60%</span>: anaerobic and pyogenic bacteria; fungi (histoplasmosis, coccidioidomycosis, aspergillosis, blastomycosis); mycobacteria (MTB, NTM).</p>
<p><b>Anaerobic cover</b> (risk: aspiration, alcoholism, recent hospitalization, cavitation): β-lactam + β-lactamase inhibitor (IV piperacillin-tazobactam or oral amoxicillin-clavulanate), a carbapenem (imipenem, meropenem) or moxifloxacin (the only fluoroquinolone with anaerobic cover). IV clindamycin is rarely used locally (C. difficile risk, poor gram-negative cover). The slide's table is labelled "don't memorize".</p>
<p><b>Complications of pneumonia:</b> <span class="k">sepsis</span> (high mortality), parapneumonic effusion or <b>empyema</b>, cavitation or <b>abscess</b>, bronchiectasis (chronic or very severe), ARDS, organizing pneumonia.</p>
`}],
rr:["Pneumonia = alveolar exudate from infection; diagnosis = clinical infection + new infiltrate; CXR is the gold standard.","CAP outside hospital; HAP 48 h or more after admission; VAP 48 h or more after intubation; HCAP dropped in 2019.","Elderly: little fever or cough, but confusion, falls, incontinence, loss of self-care.","Top 3 CAP: S. pneumoniae, H. influenzae, Mycoplasma. Lobar = typical (pneumococcus); interstitial = atypical (Mycoplasma, viruses); aspiration = lower lobes, anaerobes.","Legionella UAT: outbreak, travel within 2 weeks, severe CAP. Cultures often fail (no sputum, prior antibiotics, anaerobes): treat empirically.","Outpatient healthy: macrolide, doxycycline or amoxicillin; with comorbidity: fluoroquinolone or β-lactam + macrolide/doxy; ward: FQ or IV β-lactam + macrolide; ICU: IV β-lactam + macrolide or FQ.","First dose in the ED after blood cultures; at least 5 days, afebrile 48-72 h.","CURB-65: confusion, urea > 7, RR ≥ 30, SBP < 90 or DBP ≤ 60, age ≥ 65; 0-1 home, 2 consider admission, ≥ 3 severe (ICU at 4-5). ATS/IDSA severe = 1 major or 3 minor.","Not improving: wrong drug, wrong bug, complication, wrong diagnosis, poor host. MDR risk: antibiotics in 90 days, recent hospitalization. Pseudomonas → pip-tazo; MRSA → vancomycin or linezolid.","Cavity + alcohol: airborne precautions for TB, cover anaerobes (pip-tazo, amox-clav, carbapenem, moxifloxacin). Complications: sepsis, effusion/empyema, abscess, bronchiectasis, ARDS, organizing pneumonia."],
cards:[["Definition of pneumonia?","An inflammatory condition of the lung with alveolar filling by exudate in response to infection."],["Two requirements for the diagnosis of pneumonia?","Clinical evidence of infection plus a new lung infiltrate on imaging."],["Gold-standard test to confirm pneumonia?","Chest X-ray."],["Definition of hospital-acquired pneumonia?","Onset 48 hours or more after admission to hospital."],["Definition of ventilator-associated pneumonia?","Onset 48 hours or more after endotracheal intubation."],["Status of the healthcare-associated pneumonia category?","No longer recommended (2019 ATS/IDSA CAP guideline)."],["Are nosocomial organisms more or less sensitive to antibiotics than community ones?","Less sensitive: resistance is more frequent in hospital."],["Cough durations: acute, subacute, chronic?","Acute < 3 weeks, subacute 3-8 weeks, chronic > 8 weeks."],["Red flags in a patient with a presumed viral URTI?","Hemoptysis, purulent sputum, lethargy, decreased level of consciousness, hypotension."],["How does pneumonia often present in the elderly?","Confusion, falls, incontinence and loss of self-care, with little fever or cough."],["Late signs of pneumonia needing emergent care?","Cyanosis, respiratory distress, hypoxia, hypotension."],["Age groups at higher risk of pneumonia?","Under 1 year and over 65 years."],["Three most common causes of CAP?","Streptococcus pneumoniae, Haemophilus influenzae and Mycoplasma pneumoniae."],["Classic organism of lobar pneumonia?","Streptococcus pneumoniae."],["X-ray of interstitial (atypical) pneumonia?","Reticular markings, hazy opacity and increased bronchovascular markings."],["Typical onset of atypical pneumonia?","Insidious (more gradual than typical bacterial pneumonia)."],["Where does aspiration pneumonia appear on X-ray?","Lower lobes, or posterior upper lobes if aspirated while supine; it can cavitate or form an abscess."],["When should a Legionella urine antigen test be sent?","Legionella outbreak, recent travel within 2 weeks, or severe CAP."],["Why are sputum cultures often unhelpful in pneumonia?","About 30% can't produce sputum, about 30% have had antibiotics, about 25% have organisms not grown on sputum culture (e.g. anaerobes)."],["Empiric therapy for an outpatient with CAP and no comorbidities?","Macrolide (if local pneumococcal resistance < 25%), doxycycline or amoxicillin."],["Empiric therapy for an outpatient with CAP and comorbidities?","Respiratory fluoroquinolone (levofloxacin, moxifloxacin), or amox/clav or a cephalosporin plus a macrolide or doxycycline."],["Empiric therapy for severe CAP in the ICU?","IV β-lactam (e.g. ceftriaxone) plus azithromycin, or IV β-lactam plus levofloxacin."],["Minimum duration of CAP treatment?","At least 5 days, afebrile for 48-72 hours and clinically improving."],["When should the first antibiotic dose be given?","As soon as possible, in the emergency department, after blood cultures are drawn."],["Components of CURB-65?","Confusion, urea > 7 mmol/L, RR ≥ 30, SBP < 90 or DBP ≤ 60 mmHg, age ≥ 65."],["Management by CURB-65 score?","0-1 home; 2 consider hospital-supervised care; ≥ 3 severe pneumonia in hospital, assess for ICU especially at 4-5."],["What defines severe CAP by ATS/IDSA criteria?","1 major (septic shock on vasopressors or mechanical ventilation) or 3 minor criteria."],["Five reasons a pneumonia fails to improve?","Wrong drug (resistance), wrong bug (atypical), complication (effusion/empyema, abscess, ARDS), wrong diagnosis (PE, CHF), poor host."],["Empiric cover for Pseudomonas and for MRSA?","Pseudomonas: piperacillin-tazobactam (or a carbapenem, ceftazidime); MRSA: vancomycin or linezolid."],["Why airborne precautions for an upper lobe cavity in a patient with alcoholism?","Risk of tuberculosis."],["Antibiotics that cover anaerobes in cavitary or aspiration pneumonia?","Piperacillin-tazobactam or amoxicillin-clavulanate, a carbapenem, or moxifloxacin (the only FQ with anaerobic cover)."],["Complications of pneumonia?","Sepsis, parapneumonic effusion or empyema, cavitation or abscess, bronchiectasis, ARDS, organizing pneumonia."]]},
{id:"r8-tb", title:"TB and Non-TB Mycobacterial Infections", who:"Dr. Maccormack", y:1, mins:15,
big:"Mycobacterium tuberculosis spreads by airborne droplets; most infected people hold it latent (90% never get sick, 10% do, mostly within 1-2 years), the skin test shows infection but is useless for active disease, smear and culture plus a fast amplification test prove it, latent TB is cured with one drug and active TB with four (RIPE for 2 months, then isoniazid and rifampin for 4) under directly observed therapy; non-tuberculous mycobacteria look the same on imaging but differ in public health, treatment and prognosis.",
los:["Name Mycobacterium tuberculosis and the main non-tuberculous mycobacteria.","Outline the burden and epidemiology of TB, worldwide and in Canada.","Describe the natural history of TB: infection, latent and active disease.","Describe how TB is diagnosed: skin test, radiology, smear, culture and amplification.","Outline the treatment of latent and active TB, including DOT.","Compare MTB with NTM."],
secs:[
{t:"Burden and epidemiology", lo:[1,2], y:"L", h:`
<p class="why">TB is common in the people you will see who were born in high-incidence countries, which is why it is on the differential of every cavity and chronic cough.</p>
<p class="small">This module has no objectives slide; the objectives above are taken from its outline (organism, epidemiology, natural history, diagnosis, treatment, MTB vs NTM).</p>
<ul><li>Called the biggest killer of all time: more than 1,000,000,000 deaths in the last two centuries, and more cases now than at any time in the past. <b>One third of the world is infected.</b></li>
<li>In Canada, cases and deaths fell steeply after the 1950s. <span class="k">Most cases are in foreign-born people (&gt; 60%)</span>; most cases are in Ontario, but incidence is highest in the North (NWT, Iqaluit).</li></ul>
`},
{t:"Natural history: infection, latent and active disease", lo:[3], y:"M", h:`
<p class="why">Telling infection from disease is the whole logic of TB testing and treatment.</p>
<ol class="steps"><li><b>Contact with infectious TB</b> (airborne). Whether infection follows depends on bacterial load, aerosol generation, intensity and duration of exposure, and ventilation. Some contacts are never infected.</li>
<li><b>Infection.</b> Whether it progresses depends on innate defences, <b>cell-mediated immunity</b> and malnutrition.</li>
<li><b>Latent disease:</b> <span class="k">90% of infected people never develop active disease</span>.</li>
<li><b>Active disease:</b> <span class="k">10% develop disease during their lifetime</span>: 5-8% within 5-7 years (the majority within 1-2 years), then a small residual risk after 7 years due to immune suppression.</li></ol>
<p><b>Primary</b> infection resembles flu or pneumonia and usually resolves; <b>reactivation</b> (adult pulmonary TB) is the symptomatic stage that forms cavities. TB can involve almost any organ: hilar nodes and lungs (collapse, effusion, pneumonia, <b>miliary TB</b>), meninges, eye, lymph nodes, pericardium (constrictive pericarditis), skin (lupus vulgaris, erythema nodosum), adrenals (Addison's disease), kidney, peritoneum (ascites), GI tract, fallopian tubes, bones and joints, epididymis.</p>
`},
{t:"Diagnosis: skin test, imaging and the lab", lo:[4], y:"M", h:`
<p class="why">Each test answers a different question, and the classic trap is using the skin test to diagnose active TB.</p>
<ul><li><b>TB skin test:</b> tuberculin is injected into the skin of the forearm and the induration is measured with a ruler a few days later. It shows <b>infection</b>, and <span class="k">the skin test is useless for active disease</span>.</li>
<li><b>Radiology:</b> the slides show upper-lobe-predominant nodular and fibrotic opacities with multiple upper lobe cavities on CT, patchy upper lobe consolidation with nodules, and small scattered nodules. A young asymptomatic health-care worker from a high-incidence country and a recent immigrant with cough, fever and dyspnea were the two cases.</li>
<li><b>Smear:</b> red acid-fast bacilli (AFB) on stained sputum. <span class="k">AFB ≠ MTB infection</span>: NTM are acid-fast too.</li>
<li><b>Culture:</b> <span class="k">isolation (growth) = infection</span>, but culture is <b>slow</b>; the amplified MTB direct test (AMTD, a nucleic acid amplification test) is <b>fast</b>.</li></ul>
`},
{t:"Treatment: one drug for latent, four for active", lo:[5], y:"M", h:`
<p class="why">TB is curable, but only with the right number of drugs for long enough, taken reliably.</p>
<div class="cmp"><div><h5>Latent TB</h5><ul><li><b>Single-drug</b> treatment</li></ul></div><div><h5>Active TB</h5><ul><li><b>Multidrug</b>, prolonged course</li><li><span class="k">Directly observed therapy (DOT)</span>: standard of care in Ontario, 5 days a week</li></ul></div></div>
<table class="tbl"><tr><th>Phase</th><th>Drugs</th></tr>
<tr><td>Initial (while susceptibility is unknown)</td><td>Isoniazid, rifampin, pyrazinamide, ethambutol</td></tr>
<tr><td>First 2 months</td><td>Isoniazid, rifampin, pyrazinamide</td></tr>
<tr><td>Next 4 months</td><td><span class="k">Isoniazid, rifampin</span></td></tr></table>
<p class="small">This regimen is for patients with no previous TB treatment and no increased risk of resistant organisms. The slide lists ethambutol only in the "initial" column, implying it is stopped once the organism is known to be susceptible.</p>
<p>The search for a cure was the most urgent medical problem facing the world at the start of the 20th century; the disease is now <b>curable</b>.</p>
`},
{t:"MTB vs non-tuberculous mycobacteria", lo:[1,6], y:"L", h:`
<p class="why">The same cavity on CT can be TB, which needs isolation and public health, or an NTM, which does not.</p>
<p><b>NTM</b> are also called atypical TB infections or MOTT (mycobacteria other than tuberculosis): <i>Mycobacterium avium intracellulare</i> (MAI), <i>M. kansasii</i>, <i>M. abscessus</i>.</p>
<ul><li><span class="k">Radiology almost indistinguishable</span></li>
<li>Public health issues very different</li>
<li>Treatment very different</li>
<li>Prognosis very different</li></ul>
`}],
rr:["M. tuberculosis; NTM (MOTT, \"atypical TB\") = MAI, M. kansasii, M. abscessus.","One third of the world is infected; in Canada > 60% of cases are foreign-born, most cases in Ontario, highest incidence in the North.","Exposure risk: bacterial load, aerosol, intensity and duration, ventilation. Progression risk: innate defences, cell-mediated immunity, malnutrition.","90% of infected never get active TB; 10% lifetime, 5-8% within 5-7 years (mostly 1-2 years).","Primary TB resolves; reactivation is symptomatic and cavitates; TB can involve nearly any organ (miliary, meningitis, pericarditis, Addison's).","Skin test shows infection; useless for active disease. AFB ≠ MTB; culture isolation = infection but slow; AMTD fast.","Latent: single drug. Active: RIPE initially, isoniazid + rifampin + pyrazinamide for 2 months, then isoniazid + rifampin for 4 months, by DOT 5 days/week.","MTB vs NTM: radiology almost the same; public health, treatment and prognosis very different."],
cards:[["Three common non-tuberculous mycobacteria named in the lecture?","Mycobacterium avium intracellulare (MAI), M. kansasii and M. abscessus."],["Other names for NTM?","Atypical TB infections; MOTT (mycobacteria other than tuberculosis)."],["What fraction of the world is infected with TB?","About one third."],["Who accounts for most TB cases in Canada?","Foreign-born people (more than 60%)."],["Where in Canada is TB incidence highest?","The North (NWT, Iqaluit); Ontario has the most cases."],["Exposure factors that decide whether a contact becomes infected?","Bacterial load, aerosol generation, intensity and duration of exposure, ventilation."],["Host factors that decide whether infection progresses?","Innate defences, cell-mediated immunity, malnutrition."],["What proportion of infected people never develop active TB?","90%."],["Lifetime risk of active disease after TB infection, and when is it highest?","10%; 5-8% within 5-7 years, mostly within 1-2 years."],["Why is there a small residual risk of TB after 7 years?","Later immune suppression can reactivate latent infection."],["Does a TB cavity appear at the onset of infection?","No: primary TB usually resolves; cavities form in reactivation (adult pulmonary) TB."],["Name four extrapulmonary sites of TB.","Any of: meninges, lymph nodes, pericardium (constrictive pericarditis), adrenals (Addison's), kidney, peritoneum, GI tract, bone and joint, skin, eye, epididymis, fallopian tubes."],["What does a positive TB skin test tell you?","Infection with TB; it is useless for diagnosing active disease."],["Does a positive AFB smear prove MTB?","No: AFB ≠ MTB, since NTM are acid-fast too."],["What does isolating MTB in culture mean?","Infection is proven (isolation = infection), but culture is slow."],["Fast lab test for MTB named in the lecture?","AMTD (amplified MTB direct test)."],["Treatment of latent TB?","A single drug."],["Initial drugs for active TB (no prior treatment, no resistance risk)?","Isoniazid, rifampin, pyrazinamide, ethambutol (RIPE)."],["Drugs in the first 2 months and the next 4 months of active TB treatment?","First 2 months isoniazid, rifampin, pyrazinamide; next 4 months isoniazid and rifampin."],["What is DOT?","Directly observed therapy: standard of care for active TB in Ontario, 5 days a week."],["Four ways MTB and NTM compare?","Radiology almost indistinguishable; public health issues, treatment and prognosis very different."]]}
]}
]});

// Week 8 (second half) · the lung nodule and mass; children's lungs (preschool and paediatric asthma, cystic fibrosis)
BK.weeks.find(w=>w.n===8).groups.push(
{name:"2 · The lung nodule and mass",lectures:[
{id:"r8-nodule",title:"Lung Mass and Pulmonary Nodule",who:"Dr. Dhaliwal",y:3,mins:20,
big:"A spot on the lung is a nodule under 3 cm and a mass over 3 cm; judge a nodule's malignant risk from the patient (age, smoking, emphysema, family history) and the nodule (size, spiculation, upper lobe, semisolid density, no benign calcification), follow small ones with CT by size and risk, and for a likely cancer first rule out spread (PET/CT, brain MRI) and then biopsy the one site that gives both stage and diagnosis, because the stage decides surgery, chemoradiation or palliation.",
los:["Identify a differential diagnosis for pulmonary nodule(s)","Outline the risk assessment for a patient with a solitary pulmonary nodule","Outline the diagnostic/management approach for a high-risk nodule","Outline the basic approach to staging and diagnosis of a lung mass","Outline the basic approach to treatment of non-small cell cancers"],
secs:[
{t:"Nodule, mass and the differential",lo:[1],y:"M",h:`
<p class="why">The first questions about any focal opacity are its size (nodule or mass) and whether there is one or many, because each opens a different list of causes.</p>
<div class="cmp"><div><h5>Nodule</h5><ul><li>Focal opacity <span class="k">&lt; 3 cm</span></li><li>Solitary or multiple</li></ul></div><div><h5>Mass</h5><ul><li>Focal opacity <span class="k">&gt; 3 cm</span></li><li>Treated as a likely cancer: go straight to staging and diagnosis</li></ul></div></div>
<p><b>How a solitary nodule presents:</b> constitutional symptoms, cough and sputum, hemoptysis, or (very often) <b>no symptoms at all</b>: it is found incidentally on a scan done for something else.</p>
<table class="tbl"><tr><th></th><th>Malignant</th><th>Benign</th></tr>
<tr><td><b>Solitary</b></td><td>Primary or metastatic: lung cancer, <b>lymphoma</b>, carcinoid tumour</td><td><span class="k">Hamartoma, granuloma</span>, lung abscess, rheumatoid nodule, infarction</td></tr>
<tr><td><b>Multiple</b></td><td>Primary or metastatic</td><td>The four I's: <b>infectious, inflammatory, inhalational, idiopathic</b></td></tr></table>
<div class="mn"><b>Multiple benign nodules, 4 I's:</b> Infectious, Inflammatory, Inhalational, Idiopathic.</div>
`},
{t:"Malignant risk: patient and nodule features",lo:[2],y:"H",h:`
<p class="why">"Which patient's nodule is most likely cancer?" is the most-asked question from this lecture: you add up features of the person and of the nodule.</p>
<div class="cmp"><div><h5>Patient raises risk</h5><ul><li>Older <b>age</b></li><li><b>Smoking</b> history</li><li><b>Emphysema</b></li><li><b>Family history</b> of lung cancer</li></ul></div><div><h5>Nodule raises risk</h5><ul><li>Larger <b>size</b></li><li><b>Spiculation</b> (spiky edge)</li><li><b>Upper lobe</b> location</li><li>Density: <span class="k">semisolid &gt; solid &gt; ground glass</span></li></ul></div></div>
<p><b>Density on CT:</b> a <b>ground-glass</b> nodule is a hazy patch you can still see vessels through; a <b>semisolid</b> (part-solid) nodule has a dense core inside a ground-glass halo; a <b>solid</b> nodule is uniformly dense. Semisolid carries the highest risk.</p>
<p><b>Benign feature, calcification:</b> <span class="k">a calcified nodule is more likely benign</span>. The benign patterns are <b>diffuse, central, laminated</b> (concentric rings) and <b>popcorn</b>.</p>
<div class="case"><b>Case:</b> a 76-year-old woman, a heavy smoker, has a 1.7 cm spiculated, non-calcified, left upper lobe nodule found incidentally. Every feature points the same way (age, smoking, size, spiculation, upper lobe, no calcification), so the probability is high: the slide asks you to work it out with a nodule risk app (choices 5%, 20%, 60%, 100%) rather than guess.</div>
<p class="small">The slides recommend a lung nodule app ("Lung nodule follow-up manager" on iOS, "Lung nodule" on Android) to put a number on the risk; the slide does not print the answer to the case.</p>
`},
{t:"Following a nodule: size and risk",lo:[2,3],y:"H",h:`
<p class="why">Most incidental nodules are small; the size and the patient's risk tell you whether to do nothing, repeat a CT, or move on to PET and biopsy.</p>
<table class="tbl"><tr><th>Single solid nodule (Fleischner 2017)</th><th>&lt; 6 mm (&lt; 100 mm³)</th><th>6-8 mm (100-250 mm³)</th><th>&gt; 8 mm (&gt; 250 mm³)</th></tr>
<tr><td><b>Low risk</b></td><td>No routine follow-up</td><td>CT at 6-12 months, then consider CT at 18-24 months</td><td>Consider CT at 3 months, PET/CT, or tissue sampling</td></tr>
<tr><td><b>High risk</b></td><td>Optional CT at 12 months</td><td><span class="k">CT at 6-12 months, then CT at 18-24 months</span></td><td><span class="k">Consider CT at 3 months, PET/CT, or tissue sampling</span></td></tr></table>
<p><b>Why small nodules are watched rather than worked up.</b> Nodules <b>&lt; 8 mm</b>:</p>
<ul><li>have <b>reduced sensitivity for FDG uptake</b> (a PET can miss them)</li>
<li>are <b>more challenging to biopsy</b></li>
<li>have a <span class="k">significantly lower risk of malignancy</span></li></ul>
<div class="box">A small nodule in a high-risk smoker gets a <b>repeat CT</b>, not an immediate PET or biopsy. If it <b>grows</b> on follow-up, growth itself is a malignant feature: move to staging (PET/CT) and tissue diagnosis.</div>
`},
{t:"Staging and diagnosis: rule out spread, then biopsy",lo:[3,4],y:"H",h:`
<p class="why">For any suspected lung cancer the order matters: you look for spread first, because the right biopsy is the one that proves the highest stage.</p>
<div class="box"><b>The two most important principles</b> for a suspected lung malignancy:<ol><li><span class="k">Rule out regional or distant metastasis</span></li><li><span class="k">Biopsy a site that provides stage and diagnosis</span></li></ol></div>
<p><b>The staging tests:</b> <span class="k">PET/CT of the body plus MRI of the brain</span>. The case also lists CT abdomen-pelvis and bone scan; the combination the slides teach is PET/CT of the body plus brain MRI.</p>
<ul><li><b>PET/CT</b> works on the <b>Warburg effect</b>: cancer cells take up glucose avidly, so the tracer <b>18-fluorodeoxyglucose (FDG)</b> lights them up. It scans from neck to femur, finds <b>unsuspected metastasis in up to 30%</b> and <b>changes management in 20%</b> of lung cancer patients. Uptake is reported as a standardized uptake value (SUV).</li>
<li>The <b>brain</b> is not judged on PET (it uses glucose normally), which is why a separate MRI is added.</li></ul>
<p><b>Most common sites of lung cancer metastasis:</b> <span class="k">pleura, liver, bone, brain, adrenals</span>.</p>
<div class="case"><b>Case continued:</b> PET shows SUV 8 in the nodule with <b>no regional or distant uptake</b>; biopsy confirms <b>adenocarcinoma</b>. A 1.7 cm tumour with no nodes and no metastasis is early disease (stage I on the TNM guide), so the slides' preferred treatment is <b>surgical resection</b>.</div>
`},
{t:"Biopsy options",lo:[3,4],y:"L",h:`
<p class="why">The route depends on where the target is: a peripheral nodule, an airway lesion, a lymph node, or none of these reachable without surgery.</p>
<table class="tbl"><tr><th>Modality</th><th>Use and note</th></tr>
<tr><td>Percutaneous (CT-guided) lung biopsy</td><td>Peripheral nodules <b>&gt; 1 cm</b>; risk of <b>pneumothorax 15-20%</b></td></tr>
<tr><td>Bronchoscopy with endobronchial or transbronchial biopsy</td><td>Lesions reached through the airways</td></tr>
<tr><td>Endobronchial ultrasound (EBUS)</td><td>Needle sampling of mediastinal and hilar lymph nodes through the airway wall</td></tr>
<tr><td>Surgical biopsy</td><td>Video-assisted thoracoscopic (stapled) wedge resection</td></tr></table>
`},
{t:"The lung mass: stage and diagnose in one procedure",lo:[4],y:"M",h:`
<p class="why">A mass with enlarged nodes is approached the same way as a high-risk nodule, but the node is usually the best biopsy target because one needle gives both answers.</p>
<div class="case"><b>Case:</b> a 67-year-old man, 50 pack-year active smoker, with 5 weeks of hemoptysis, weight loss and night sweats. CT: a <b>4.6 cm partially cavitating right upper lobe lesion</b> with significant <b>ipsilateral mediastinal adenopathy</b>, no other lesions. PET: uptake in the mass, multiple right paratracheal and right hilar nodes, <b>no distant uptake</b>; brain MRI clear.</div>
<ul><li>Clinical stage: of the options given, this fits <b>T2N2M0, stage IIIa</b> (a tumour of this size, same-side mediastinal nodes, no metastasis).</li>
<li>Next most important step: <span class="k">endobronchial ultrasound and nodal biopsy</span>. A positive mediastinal node proves both the diagnosis and the N2 stage in one procedure; a CT-guided biopsy of the mass would give the diagnosis but not the stage.</li></ul>
<div class="box"><b>General principles for a lung mass:</b> (A) the same staging investigations as for a nodule; (B) <b>try to stage and diagnose with one procedure</b>; (C) <b>assess goals of care before invasive procedures</b>.</div>
<p class="small">The slides send you to the TNM 8th edition reference module for the staging tables rather than reproducing them; learn the principle (higher N or any M changes the treatment) and use the guide for the exact cut-offs.</p>
`},
{t:"Treatment of non-small cell cancer by stage",lo:[5],y:"H",h:`
<p class="why">Stage is the strongest predictor of survival and it decides the treatment, so the staging work-up is what earns the patient the right therapy.</p>
<table class="tbl"><tr><th>Stage</th><th>60-month overall survival</th><th>Treatment</th></tr>
<tr><td>IA1 / IA2 / IA3</td><td>92% / 83% / 77%</td><td rowspan="3"><span class="k">Surgery or radiation</span></td></tr>
<tr><td>IB</td><td>68%</td></tr>
<tr><td>IIA / IIB</td><td>60% / 53%</td></tr>
<tr><td>IIIA / IIIB / IIIC</td><td>36% / 26% / 13%</td><td><span class="k">Combined chemotherapy and radiotherapy</span></td></tr>
<tr><td>IVA / IVB</td><td>10% / 0%</td><td><span class="k">Palliative chemotherapy ± radiotherapy</span></td></tr></table>
<p>Metastasis (M) worsens prognosis far more than tumour size (T) or nodes (N): any M1 disease is stage IV and moves the patient to palliative treatment.</p>
<p class="small">The survival chart on the slide labels the last curve "ICB"; it is the stage IVB curve.</p>
`},
{t:"Important lung cancer presentations",lo:[4],y:"M",h:`
<p class="why">Some lung cancers announce themselves by what they compress or by hormones they make, not by a spot found on a scan.</p>
<table class="tbl"><tr><th>Presentation</th><th>What it means</th></tr>
<tr><td><b>Central airway obstruction</b></td><td>Tumour narrowing a main airway</td></tr>
<tr><td><b>Superior vena caval obstruction</b></td><td>Tumour or nodes compressing the SVC (facial and upper-body swelling and plethora)</td></tr>
<tr><td><b>Pancoast tumour</b></td><td>An apical (superior sulcus) tumour</td></tr>
<tr><td><b>Paraneoplastic syndromes</b></td><td><span class="k">SIADH, hyper PTH (hypercalcemia), Eaton Lambert syndrome, hypertrophic osteoarthropathy</span></td></tr></table>
`}],
rr:["Nodule < 3 cm, mass > 3 cm; a solitary nodule is often asymptomatic and incidental.","Solitary malignant: lung cancer, lymphoma, carcinoid. Solitary benign: hamartoma, granuloma, abscess, rheumatoid nodule, infarction. Multiple benign: infectious, inflammatory, inhalational, idiopathic.","Risk up: age, smoking, emphysema, family history; size, spiculation, upper lobe; density semisolid > solid > ground glass.","Calcification (diffuse, central, laminated, popcorn) favours benign.","Fleischner, single nodule: < 6 mm low risk no follow-up (high risk optional CT 12 mo); 6-8 mm CT at 6-12 mo then 18-24 mo; > 8 mm consider CT 3 mo, PET/CT or tissue.","Nodules < 8 mm: less FDG uptake, harder to biopsy, much lower malignant risk; growth on follow-up → PET/CT and biopsy.","Two principles: rule out regional and distant metastasis (PET/CT + brain MRI), then biopsy the site that gives stage and diagnosis.","Metastases: pleura, liver, bone, brain, adrenals. Percutaneous biopsy for peripheral nodules > 1 cm, pneumothorax 15-20%.","Mass with mediastinal nodes → EBUS nodal biopsy; stage I-II surgery or radiation; III chemoradiation; IV palliative chemo ± radiation.","Presentations: central airway obstruction, SVC obstruction, Pancoast, paraneoplastic (SIADH, hyper PTH, Eaton Lambert, hypertrophic osteoarthropathy)."],
cards:[
["Size cut-off between a pulmonary nodule and a mass?","3 cm: nodule < 3 cm, mass > 3 cm."],
["Four ways a solitary pulmonary nodule presents?","Constitutional symptoms, cough and sputum, hemoptysis, or asymptomatic (incidental)."],
["Three malignant causes of a solitary nodule?","Lung cancer, lymphoma, carcinoid tumour (primary or metastatic)."],
["Five benign causes of a solitary nodule?","Hamartoma, granuloma, lung abscess, rheumatoid nodule, infarction."],
["Benign causes of multiple nodules (4 I's)?","Infectious, inflammatory, inhalational, idiopathic."],
["Patient features that raise a nodule's malignant risk?","Older age, smoking history, emphysema, family history of lung cancer."],
["Nodule features that raise malignant risk?","Larger size, spiculation, upper lobe location, semisolid (or solid) density."],
["Rank nodule densities by malignant risk.","Semisolid > solid > ground glass."],
["Which nodule feature suggests a benign cause?","Calcification."],
["Four benign calcification patterns?","Diffuse, central, laminated and popcorn."],
["Single nodule < 6 mm in a low-risk patient?","No routine follow-up."],
["Single nodule < 6 mm in a high-risk patient?","Optional CT at 12 months."],
["Single 6-8 mm nodule in a high-risk smoker?","CT at 6-12 months, then CT at 18-24 months."],
["Single nodule > 8 mm?","Consider CT at 3 months, PET/CT, or tissue sampling."],
["Three reasons nodules < 8 mm are followed rather than worked up?","Reduced FDG sensitivity on PET, harder to biopsy, and much lower malignant risk."],
["A followed nodule grows from 7 mm to 1 cm. Next step?","Treat as suspicious: staging with PET/CT and a biopsy."],
["Two most important principles in staging and diagnosing a suspected lung cancer?","Rule out regional or distant metastasis, then biopsy a site that gives both stage and diagnosis."],
["Best staging tests for a suspected lung cancer?","PET/CT of the body and MRI of the brain."],
["Principle and tracer of PET?","Warburg effect (tumours take up glucose avidly); 18-fluorodeoxyglucose."],
["How often does PET find unsuspected metastasis, and change management?","Up to 30%; changes management in 20%."],
["Why add a brain MRI to PET?","The brain normally takes up glucose avidly, so PET cannot judge it."],
["Five commonest sites of lung cancer metastasis?","Pleura, liver, bone, brain, adrenals."],
["Indication and main risk of percutaneous lung biopsy?","Peripheral nodules > 1 cm; pneumothorax in 15-20%."],
["Mass with ipsilateral mediastinal nodes and no distant spread: next step?","Endobronchial ultrasound with nodal biopsy (stage and diagnosis in one procedure)."],
["Three general principles for a lung mass?","Same staging tests as for a nodule; stage and diagnose with one procedure; assess goals of care before invasive procedures."],
["Treatment of stage I-II non-small cell lung cancer?","Surgery or radiation."],
["Treatment of stage III NSCLC?","Combined chemotherapy and radiotherapy."],
["Treatment of stage IV NSCLC?","Palliative chemotherapy ± radiotherapy."],
["Which TNM component worsens prognosis most?","M (metastasis): any M1 is stage IV."],
["Four paraneoplastic syndromes of lung cancer on the slides?","SIADH, hyper PTH (hypercalcemia), Eaton Lambert syndrome, hypertrophic osteoarthropathy."],
]}
]},
{name:"3 · Children's lungs",lectures:[
{id:"r8-asthma",title:"Paediatric Preschool Asthma",who:"Dr. Mullowney",y:2,mins:30,
big:"In a school-aged child asthma is proven with spirometry and judged by the CTS control criteria (symptoms and reliever use no more than 2 days or doses a week, nights under 1 a week, normal activity, no missed school); when it is uncontrolled you check diagnosis, technique, adherence, triggers and comorbidities before stepping up ICS along an age-specific ladder; under 6 the diagnosis is clinical (documented obstruction, documented reversibility, no red flags), and the modified Asthma Predictive Index only predicts who will keep wheezing into school age.",
los:["Describe the pathophysiology, diagnosis and management of paediatric asthma","Differentiate a history suggestive of, describe the clinical diagnosis and management of preschool asthma"],
secs:[
{t:"What asthma is",lo:[1],y:"M",h:`
<p class="why">Every diagnostic test and drug in this lecture targets one of the three parts of the definition: inflammation, variable obstruction and reversibility.</p>
<p><b>Asthma</b> (2003 Canadian Asthma Guideline): an <b>inflammatory disorder of the airways</b> with paroxysmal or persistent symptoms (<b>dyspnea, chest tightness, wheeze, cough</b>), associated with <span class="k">variable airflow limitation and airway hyper-responsiveness</span>, and <span class="k">reversibility</span>.</p>
<ul class="tree"><li><b>Inflammation</b><ul><li>→ airway <b>hyperresponsiveness</b></li><li>→ airway <b>obstruction</b> (tight smooth muscle, swelling and mucus clog the lumen)</li><li>both → <b>clinical symptoms</b></li></ul></li></ul>
`},
{t:"Diagnosing asthma at 6 and over",lo:[1],y:"M",h:`
<p class="why">From age 6 a child can do spirometry, so the diagnosis needs an objective test, and the child thresholds differ from adults'.</p>
<p><b>Diagnosis = a compatible clinical history + an objective measure of lung function</b> (over 6 years old).</p>
<table class="tbl"><tr><th>Test (CTS 2012)</th><th>Children ≥ 6</th><th>Adults</th></tr>
<tr><td><b>Preferred: spirometry</b>, reduced FEV1/FVC</td><td>&lt; lower limit of normal (<span class="k">&lt; 0.8-0.9</span>)</td><td>&lt; lower limit of normal (&lt; 0.75-0.8)</td></tr>
<tr><td>AND FEV1 rise after bronchodilator or controller course</td><td><span class="k">≥ 12%</span></td><td>≥ 12% <b>and ≥ 200 mL</b></td></tr>
<tr><td>Alternative: PEF rise after bronchodilator or controller</td><td>≥ 20%</td><td>60 L/min (minimum ≥ 20%)</td></tr>
<tr><td>PEF diurnal variation</td><td><b>Not recommended</b></td><td>&gt; 8% (twice daily) or &gt; 20% (multiple daily readings)</td></tr>
<tr><td>Alternative: methacholine challenge</td><td colspan="2">PC20 <b>&lt; 4 mg/mL</b> (4-16 borderline; &gt; 16 negative)</td></tr>
<tr><td>Alternative: exercise challenge</td><td colspan="2">≥ 10-15% fall in FEV1 after exercise</td></tr></table>
<p class="small">On one copy of this table the lecturer wrote "10%" beside the children's ≥ 12% bronchodilator response; the printed CTS 2012 value is ≥ 12%. The adult 200 mL minimum is the main child-adult difference to remember.</p>
`},
{t:"Is it controlled? The CTS criteria",lo:[1],y:"H",h:`
<p class="why">Control, not severity, drives every treatment decision; a child who fails even one criterion has uncontrolled asthma.</p>
<table class="tbl"><tr><th>Well-controlled asthma</th><th>Frequency or value</th></tr>
<tr><td>Daytime symptoms</td><td><span class="k">≤ 2 days/week</span></td></tr>
<tr><td>Night-time symptoms</td><td><span class="k">&lt; 1 night/week</span> and mild</td></tr>
<tr><td>Physical activity</td><td>Normal</td></tr>
<tr><td>Exacerbations</td><td>Mild and infrequent</td></tr>
<tr><td>Absence from work or school due to asthma</td><td>None</td></tr>
<tr><td>Need for a reliever (SABA or bud/form)</td><td><span class="k">≤ 2 doses/week</span></td></tr>
<tr><td>FEV1 or PEF</td><td>≥ 90% of personal best</td></tr>
<tr><td>PEF diurnal variation</td><td>&lt; 10-15%</td></tr>
<tr><td>Sputum eosinophils</td><td>&lt; 2-3% (adults in specialist centres)</td></tr></table>
<p>A <b>mild exacerbation</b> is an increase in symptoms that does not need systemic steroids, an ED visit or admission.</p>
<div class="case"><b>The four children on the slide:</b> A has 1-2 mild exacerbations a year (meets the criteria); B needs Ventolin 2-3 times a week (3 times breaks "≤ 2"); C wakes one night a week (breaks "&lt; 1 night"); D needs Ventolin daily before activity (breaks the reliever criterion). <span class="k">One failed criterion = uncontrolled</span>.</div>
<p class="small">Older versions of these criteria allowed fewer than 4 days of symptoms and fewer than 4 reliever doses a week; this year's slide uses ≤ 2. With the old cut-offs only C and D fail; with the slide's, B fails too.</p>
`},
{t:"Poor response to ICS: five things to check",lo:[1],y:"M",h:`
<p class="why">Before adding drugs, find out why the current ones are not working; most "treatment failures" are one of these five.</p>
<ol class="steps"><li><b>Erroneous diagnosis</b> (see "not all that wheezes")</li>
<li><b>Poor inhaler technique</b></li>
<li><b>Poor adherence to ICS</b></li>
<li><b>Ongoing exposure to environmental triggers</b></li>
<li><b>Comorbidities</b></li></ol>
<div class="cmp"><div><h5>Triggers</h5><ul><li><b>Allergens:</b> more admissions, medication use and symptoms; higher risk of fatal or severe exacerbation; persistent lung function deficit into adulthood; reduced steroid sensitivity</li><li><b>Second-hand smoke:</b> clearly linked to poor control and exacerbations; reduces steroid sensitivity; inhibits neutrophil phagocytosis</li></ul></div><div><h5>Comorbidities</h5><ul><li><b>GERD:</b> linked to poor control (poor control may worsen GERD; GERD may worsen cough and asthma, controversial)</li><li><b>Allergic rhinitis:</b> better control of it improves asthma control</li></ul></div></div>
<p><b>Adherence and technique are poor:</b> mean ICS adherence 57.8% (complete adherence 42% by parental report but 10% by dose counter). In 71 children with problematic asthma, 30% of families filled &lt; 50% of prescriptions, 27% had no or expired medication, 38% had average or poor technique and 15% an inappropriate device; medication delivery contributed in 48%.</p>
<table class="tbl"><tr><th>Age</th><th>Device</th></tr>
<tr><td>0-18 months</td><td>MDI with spacer and infant mask</td></tr>
<tr><td>1-5 years</td><td>MDI with spacer and child mask</td></tr>
<tr><td>&gt; 5 years</td><td>MDI with spacer and mouthpiece</td></tr>
<tr><td>Developmental or learning difficulties</td><td>Spacer with mask</td></tr>
<tr><td>&gt; 6 years</td><td>Dry powder devices (Diskus, Turbuhaler) possible</td></tr></table>
<p><span class="k">An MDI alone (no spacer) is not recommended</span> in children.</p>
`},
{t:"Stepping up treatment by age",lo:[1,2],y:"H",h:`
<p class="why">The 2021 continuum is one ladder with age-specific rungs; questions ask which add-on is right for a 4-, 9- or 14-year-old.</p>
<ol class="steps"><li><b>Confirm the diagnosis.</b></li>
<li><b>Environmental control, education and a written action plan</b> for everyone.</li>
<li><b>SABA (or bud/form, ≥ 12 years) as needed.</b></li>
<li><span class="k">Inhaled corticosteroid (ICS)</span> is the controller; <b>LTRA is second-line</b>.</li>
<li>Uncontrolled → step up by age, and <b>regularly reassess</b> control, exacerbation risk, spirometry or PEF, technique, adherence, triggers and comorbidities.</li></ol>
<table class="tbl"><tr><th>ICS dose (fluticasone or equivalent, mcg/day)</th><th>Low</th><th>Medium</th><th>High</th></tr>
<tr><td>≥ 12 years</td><td>≤ 250</td><td>251-500</td><td>&gt; 500</td></tr>
<tr><td>6-11 years</td><td>≤ 200</td><td>201-400</td><td>&gt; 400 (not approved in Canada)</td></tr>
<tr><td>1-5 years</td><td>&lt; 200</td><td>200-250</td><td>Refer</td></tr></table>
<table class="tbl"><tr><th>Age</th><th>Ladder after low-dose ICS</th></tr>
<tr><td><b>&lt; 5 years</b></td><td>Medium-dose ICS → <span class="k">medium-dose ICS + LTRA</span> (then refer)</td></tr>
<tr><td><b>6-11 years</b></td><td><span class="k">Increase to medium-dose ICS</span> → add LABA or LTRA → prednisone</td></tr>
<tr><td><b>≥ 12 years</b></td><td><span class="k">Add LABA</span> (combination inhaler) → increase ICS to medium dose → add LTRA (atopy) and/or tiotropium → prednisone → consider anti-IgE</td></tr></table>
<p><b>Combination products (ICS + LABA):</b> fluticasone/salmeterol (Advair), budesonide/formoterol (Symbicort), mometasone/formoterol (Zenhale).</p>
<p class="small">The age-ladder slides are older than the 2021 continuum: the &lt; 5 ladder gives "medium dose" as 201-400 mcg/day, but the 2021 chart gives 200-250 mcg/day for 1-5 years; learn the 2021 numbers. Prednisone sits at the top of the 6-11 and ≥ 12 ladders as a last resort.</p>
<p class="small">ICS equivalents (CTS 2012): low dose for 6-11 years is ≤ 200 for beclomethasone (Qvar), fluticasone (Flovent) and ciclesonide (Alvesco) but ≤ 400 for budesonide (Pulmicort); budesonide is also available as nebulised Respules.</p>
`},
{t:"Not all that wheezes is asthma: red flags",lo:[2],y:"M",h:`
<p class="why">In a preschooler the diagnosis is clinical, so it rests on excluding the conditions that mimic asthma; red flags tell you to look for them.</p>
<div class="cmp"><div><h5>Differential of wheeze</h5><ul><li>Asthma; transient wheeze/viral illness</li><li>Bronchiectasis: <b>CF</b>, PCD, immunodeficiency</li><li><b>Foreign body aspiration</b>; chronic aspiration/GERD</li><li>Vocal cord dysfunction; infectious adenopathy (TB, fungal)</li><li>Cardiac disease</li><li>Anatomic/congenital: tracheomalacia, vascular ring</li><li>Chronic lung disease of prematurity</li></ul></div><div><h5>Red flags</h5><ul><li><span class="k">Symptoms before 6 months of age</span></li><li><span class="k">Productive daily cough</span></li><li>No benefit from medications</li><li>Acute onset with no previous history</li><li><b>Stridor</b></li><li>Coughing with drinking/eating (aspiration)</li><li>Asymmetric sounds and imaging (foreign body)</li><li>Family history of cystic fibrosis</li><li>Constitutional symptoms; <b>failure to thrive</b>; <b>digital clubbing</b></li></ul></div></div>
`},
{t:"Diagnosing asthma at 1 to 5 years",lo:[2],y:"H",h:`
<p class="why">Preschoolers cannot do reliable spirometry, but asthma can still be diagnosed (CTS/CPS 2015) and should not be called "just viral wheeze" by default.</p>
<div class="box"><b>Clinical diagnosis in children 1-5</b> needs all three:<ol><li><span class="k">Documentation of airflow obstruction</span></li><li><span class="k">Documentation of reversibility of airflow obstruction</span></li><li><span class="k">No clinical evidence of an alternative diagnosis</span></li></ol>Preferred when done by a health care professional; a <b>convincing parental report</b> can be used.</div>
<table class="tbl"><tr><th></th><th>Preferred</th><th>Alternative</th></tr>
<tr><td><b>Obstruction</b></td><td>Wheeze or other signs documented by a physician or trained HCP</td><td>Convincing parental report of wheeze or other symptoms</td></tr>
<tr><td><b>Reversibility</b></td><td>Documented improvement with <b>SABA ± oral corticosteroid</b> by a physician or trained HCP</td><td>Convincing parental report of response to a <b>3-month trial of medium-dose ICS</b> (with as-needed SABA), or to SABA</td></tr></table>
<p><b>The 2015 algorithm in brief:</b> a child seen <b>during</b> an exacerbation gets a therapeutic trial (mild: SABA; moderate or severe: SABA + oral steroid); clear improvement after a first episode = suspected asthma, after <b>≥ 2 episodes = asthma</b>. A child seen <b>between</b> episodes with frequent symptoms or a moderate-severe exacerbation gets a <b>3-month trial of medium-dose ICS</b>, reassessed at 6 weeks and 3 months: clear improvement = asthma; no clear improvement → unclear diagnosis, consider an alternative, refer if symptoms persist.</p>
<p class="small">Spirometry and methacholine challenge are not part of the preschool diagnosis.</p>
`},
{t:"Predicting school-age asthma: the modified API",lo:[2],y:"H",h:`
<p class="why">Parents ask "will my child grow out of it?"; the index answers that question and nothing else.</p>
<div class="box"><b>Modified Asthma Predictive Index</b> (children 1-3 years): in the past 12 months <span class="k">≥ 4 wheezing episodes (&gt; 24 h), at least 1 physician-confirmed</span>, PLUS <b>1 major OR 2 minor</b> criteria.</div>
<div class="cmp"><div><h5>Major (any 1)</h5><ul><li><span class="k">Parent with asthma</span></li><li><span class="k">Atopic dermatitis</span></li><li>Allergic sensitization to ≥ 1 <b>aeroallergen</b> (house dust mite, cockroach, dog, cat, mould, grass, tree, weed)</li></ul></div><div><h5>Minor (need 2)</h5><ul><li><b>Wheezing apart from colds</b></li><li><b>Eosinophilia (≥ 4%)</b></li><li>Allergic sensitization to <b>milk, egg or peanuts</b></li></ul></div></div>
<div class="warn">It is <b>not</b> a test of who has asthma now, and <b>not</b> a test of who should be treated: it <span class="k">predicts who will continue to wheeze into school age</span>.</div>
<div class="case"><b>Slide question:</b> three 2-year-olds. A: peanut allergy (minor) + father with eczema (a parent's eczema is not a criterion). B: egg allergy (minor) + wheeze outside viral illness (minor) = 2 minor. C: milk allergy (minor) + mother with allergic rhinitis (not a criterion). Only <b>B</b> has enough criteria (assuming the wheeze count is met).</div>
`},
{t:"Preschool wheezing patterns",lo:[2],y:"L",h:`
<p class="why">Most wheezy toddlers do not have lifelong asthma; the curves show why prediction is needed.</p>
<table class="tbl"><tr><th>Pattern (Martinez 2002)</th><th>Course</th></tr>
<tr><td>Transient early wheezing</td><td>Peaks around age 2-3, gone by about 6</td></tr>
<tr><td>Persistent early-onset (non-atopic) wheezing</td><td>Starts early, slowly fades through school age</td></tr>
<tr><td>Late-onset, IgE-associated wheeze (asthma)</td><td>Rises through the preschool years and stays high</td></tr></table>
<p><b>Conclusions:</b> asthma can be diagnosed under 6 years; effective options exist for most asthmatics; focus on adherence, triggers and environment; guidelines give a "cookbook" approach.</p>
`}],
rr:["Asthma: airway inflammation with variable airflow limitation, hyper-responsiveness and reversibility; symptoms dyspnea, chest tightness, wheeze, cough.","≥ 6 years: history + objective test. Child spirometry FEV1/FVC < 0.8-0.9 and FEV1 rise ≥ 12% (adults also ≥ 200 mL); PEF rise ≥ 20%; methacholine PC20 < 4 mg/mL; exercise FEV1 fall ≥ 10-15%.","Controlled: day symptoms ≤ 2 days/wk, nights < 1/wk, normal activity, mild infrequent exacerbations, no absences, reliever ≤ 2 doses/wk, FEV1/PEF ≥ 90% best; fail one = uncontrolled.","Poor ICS response: wrong diagnosis, technique, adherence (mean 57.8%), triggers (allergens, second-hand smoke), comorbidities (GERD, allergic rhinitis).","Devices: spacer + mask under 5, spacer + mouthpiece over 5, dry powder over 6; no MDI alone.","Ladder: confirm diagnosis → environment, education, action plan → SABA prn → ICS (LTRA second-line). < 5: medium ICS → + LTRA. 6-11: medium ICS → + LABA or LTRA. ≥ 12: + LABA → medium ICS → + LTRA/tiotropium → anti-IgE.","Low-dose ICS: ≥ 12 ≤ 250, 6-11 ≤ 200, 1-5 < 200 mcg/day fluticasone equivalent.","Red flags: onset < 6 months, productive daily cough, no response to meds, stridor, coughing with feeds, asymmetric signs, family history of CF, failure to thrive, clubbing.","1-5 years: documented obstruction + documented reversibility (SABA ± OCS, or 3-month medium-dose ICS trial) + no alternative diagnosis; parental report acceptable.","mAPI (1-3 y): ≥ 4 wheezes/yr (1 MD-confirmed) + 1 major (parent asthma, atopic dermatitis, aeroallergen) or 2 minor (wheeze apart from colds, eosinophils ≥ 4%, milk/egg/peanut); predicts persistence, not diagnosis or treatment."],
cards:[
["CTS definition of asthma: three associated features?","Variable airflow limitation, airway hyper-responsiveness and reversibility (on a background of airway inflammation)."],
["From what age can asthma be diagnosed with objective lung function tests?","Over 6 years."],
["Spirometry criteria for asthma in a child ≥ 6?","FEV1/FVC below the lower limit of normal (< 0.8-0.9) and FEV1 rise ≥ 12% after bronchodilator or controller."],
["What does the adult bronchodilator criterion add that the child's does not?","A minimum rise of ≥ 200 mL (adults: ≥ 12% and ≥ 200 mL)."],
["PEF criterion for asthma in a child?","PEF rise ≥ 20% after bronchodilator or controller; diurnal variation is not recommended in children."],
["Positive methacholine challenge?","PC20 < 4 mg/mL (4-16 borderline, > 16 negative)."],
["CTS limit for daytime symptoms in controlled asthma?","≤ 2 days a week."],
["CTS limit for night-time symptoms?","Fewer than 1 night a week, and mild."],
["CTS limit for reliever use?","≤ 2 doses a week."],
["A child wakes one night a week with cough. Controlled?","No: night symptoms must be fewer than 1 night a week."],
["A child uses Ventolin daily before activity. Controlled?","No: reliever use exceeds 2 doses a week."],
["Five factors to check when asthma responds poorly to ICS?","Erroneous diagnosis, poor inhaler technique, poor adherence, ongoing trigger exposure, comorbidities."],
["Mean ICS adherence in children on the slide?","57.8% (complete adherence 42% by parental report, 10% by dose counter)."],
["Two comorbidities linked to asthma control?","GERD and allergic rhinitis."],
["Inhaler device for a 3-year-old?","MDI with spacer and mask (MDI alone not recommended)."],
["First step on every asthma ladder after confirming the diagnosis?","Environmental control, education and a written action plan, with SABA as needed."],
["Preferred controller and second-line controller?","ICS; LTRA second-line."],
["Low-dose ICS for 6-11 years and ≥ 12 years?","≤ 200 mcg/day and ≤ 250 mcg/day (fluticasone equivalent)."],
["Uncontrolled on low-dose ICS at age 9: next step?","Increase to medium-dose ICS (then add LABA or LTRA)."],
["Uncontrolled on low-dose ICS at age 14: next step?","Add a LABA (ICS/LABA combination)."],
["Uncontrolled on medium-dose ICS at age 4: next step?","Add an LTRA (medium-dose ICS + LTRA)."],
["Three ICS/LABA combination products?","Advair (fluticasone/salmeterol), Symbicort (budesonide/formoterol), Zenhale (mometasone/formoterol)."],
["Name five red flags in a wheezy child.","Any five: onset before 6 months, productive daily cough, no benefit from medications, acute onset with no history, stridor, coughing with eating/drinking, asymmetric signs/imaging, family history of CF, constitutional symptoms, failure to thrive, clubbing."],
["Asymmetric breath sounds and imaging in a wheezy toddler suggest?","Foreign body aspiration."],
["Three criteria for diagnosing asthma at 1-5 years?","Documented airflow obstruction, documented reversibility, and no clinical evidence of an alternative diagnosis."],
["Two accepted ways to document reversibility in a preschooler?","Improvement with SABA ± oral steroid seen by a clinician, or convincing parental report of response to a 3-month medium-dose ICS trial (or to SABA)."],
["Modified API entry criterion?","≥ 4 wheezing episodes (> 24 h) in the past year, at least 1 physician-confirmed (children 1-3)."],
["mAPI major criteria?","Parent with asthma, atopic dermatitis, sensitization to ≥ 1 aeroallergen (any 1)."],
["mAPI minor criteria?","Wheezing apart from colds, eosinophilia ≥ 4%, sensitization to milk, egg or peanut (need 2)."],
["What does a positive mAPI tell you?","The child is likely to keep wheezing into school age; it is not a test for asthma now or for who to treat."],
]},
{id:"r8-cf",title:"Cystic Fibrosis",who:"Dr. Price, Dr. Mullowney",y:3,mins:60,
big:"Cystic fibrosis is an autosomal recessive loss of the CFTR chloride channel (chromosome 7, F508del the commonest mutation): too little salt and water on epithelial surfaces makes thick, inspissated secretions that block airways, pancreatic and bile ducts, gut and vas deferens, while sweat stays salty; it is found by newborn screening or symptoms, proven by sweat chloride > 60 mmol/L plus mutation analysis, and treated with airway clearance, antibiotics (especially for Pseudomonas), mucolytics, enzymes and nutrition, and now CFTR modulators such as Trikafta that have transformed survival.",
los:["Recognise cystic fibrosis in its typical presentations (newborn, infant, school-aged child)","Explain why timely diagnosis and intervention matter","Review CF epidemiology and genetics","Describe the pathophysiology of CF and its organ manifestations","Outline the diagnosis and management of CF","Discuss newborn screening, new therapies and prognosis in 2026"],
secs:[
{t:"Genetics and epidemiology",lo:[3],y:"H",h:`
<p class="small">The module's overview slide lists case presentations, timely diagnosis, "the usual" CF stats and practical pearls for 2026; the objectives above are built from it and from the slide headings.</p>
<p class="why">Inheritance questions (what is the risk for this couple's baby?) and "which statement about the CF gene is true" are classic.</p>
<ul><li>CF is the <span class="k">most common life-limiting recessive genetic disorder in Caucasians</span>. Incidence varies with ethnic origin: <b>1 in 3600 Canadian newborns</b>, 1 in 17 000 African Americans, 1 in 31 000 Asian Americans. The high frequency may reflect a carrier advantage (disease protection).</li>
<li><span class="k">Autosomal recessive</span>; <b>carrier rate 1 in 25 to 1 in 30</b> in white populations; <b>1 in 4</b> chance of an affected child if both parents are carriers.</li>
<li>Gene on the <span class="k">long arm of chromosome 7</span>. The major mutation is a <b>3 base-pair deletion</b> causing loss of <b>phenylalanine 508 (ΔF508, F508del)</b>, found in <span class="k">70% of CF chromosomes</span>; upwards of 2000 mutations are known (2124 in the CF mutation database).</li>
<li>Canada 2024 (4,571 people): <b>45.1% homozygous</b> F508del, 41.7% heterozygous, 12.2% other; 91.2% white.</li></ul>
<div class="box"><b>Working out risk:</b> a parent with CF always passes on a mutated allele; a carrier passes it half the time. So a mother with CF and a carrier partner have a <b>50%</b> chance of an affected child (and every child is at least a carrier).</div>
<p class="small">The incidence slide gives 1 in 3600 Canadian newborns; a world map later in the deck shows 1:2500 for Canada (and 1:900 in northeastern Quebec). Use 1 in 3600 for Canada.</p>
`},
{t:"CFTR: the channel, its mutation classes and how much is enough",lo:[3,4],y:"H",h:`
<p class="why">The class of mutation explains why some patients are sicker than others and decides which modulator can help ("theratyping").</p>
<p><b>CFTR</b> is a <span class="k">chloride channel</span> found in <b>all epithelial cells</b>: lung, pancreas, sweat glands, liver, large intestine, testes and brain. It also takes part in Cl⁻/HCO₃⁻ secretion and absorption, epithelial differentiation and polarization, <b>regeneration and wound healing</b>, development (branching morphogenesis), epithelial-mesenchymal transition, and may act as a <b>tumour suppressor</b>.</p>
<table class="tbl"><tr><th>Class</th><th>Defect</th><th>Result</th><th>Example</th></tr>
<tr><td colspan="4"><b>Severe mutations</b></td></tr>
<tr><td>I</td><td>Defective synthesis</td><td>No protein</td><td>G542X</td></tr>
<tr><td>II</td><td>Defective traffic (misfolded, stuck before the membrane)</td><td>No traffic</td><td><span class="k">Phe508del</span></td></tr>
<tr><td>III</td><td>Impaired gating</td><td>No function</td><td>G551D</td></tr>
<tr><td colspan="4"><b>Mild mutations</b></td></tr>
<tr><td>IV</td><td>Defective conductance</td><td>Less function</td><td>R117H</td></tr>
<tr><td>V</td><td>Reduced synthesis</td><td>Less protein</td><td>3849+10kb C&gt;T</td></tr>
<tr><td>VI</td><td>Reduced half-life at the membrane</td><td>Less stable</td><td>Q1412X</td></tr></table>
<p><b>How much CFTR is enough?</b> <span class="k">Only a little working CFTR prevents the complications</span>: organs show severe disease mainly when function falls below about 5%.</p>
<table class="tbl"><tr><th>CFTR function</th><th>&lt; 5%</th><th>&lt; 10-20%</th><th>~50%</th></tr>
<tr><td>Sinus</td><td>Severe chronic rhinosinusitis, sinus hypoplasia</td><td>Moderate/mild CRS</td><td>Increased rate of CRS</td></tr>
<tr><td>Lung</td><td>Severe lung disease</td><td>Variable lung disease</td><td>Increased rate of lung disease</td></tr>
<tr><td>Pancreas</td><td><b>Pancreatic insufficiency</b></td><td>Pancreatic sufficiency</td><td>Increased rate of pancreatitis</td></tr>
<tr><td>Intestine</td><td><b>Meconium ileus</b></td><td colspan="2">Distal intestinal obstruction syndrome</td></tr>
<tr><td>Vas deferens</td><td colspan="2">CBAVD</td><td>Increased risk of CBAVD</td></tr>
<tr><td>Sweat gland</td><td><b>Sweat chloride &gt; 60 mmol/L</b></td><td colspan="2">Sweat chloride may range 30-60 mmol/L</td></tr></table>
<ul><li>Genotype-phenotype correlation is imperfect: a higher sweat chloride usually means more disease, organs express dysfunction to differing degrees, not all salt channels are CFTR-regulated (Ca²⁺-activated, ENaC, voltage), and modifier genes matter.</li>
<li>Some mutations give variable or even negative sweat tests (for example R117H/5T, D1152H, A455E, 3849+10kbC&gt;T).</li></ul>
`},
{t:"Pathogenesis and lung disease",lo:[4],y:"M",h:`
<p class="why">One defect, salt and water that cannot get onto the airway surface, explains every lung complication and why the treatments target mucus, bugs and inflammation.</p>
<ol class="steps"><li><b>Abnormal ion transport:</b> no Cl⁻ secretion, Na⁺ still absorbed, so the <b>airway surface fluid is depleted</b>.</li>
<li><b>Impaired ciliary clearance:</b> cilia cannot move dehydrated, <span class="k">inspissated</span> (thick, dried-out) mucus.</li>
<li><b>Respiratory tract infections</b> take hold in the retained mucus.</li>
<li>A vigorous <b>inflammatory response</b> damages the airway wall, which leads to more mucus and more infection.</li></ol>
<div class="cmp"><div><h5>Upper airway (small duct obstruction)</h5><ul><li>Sinusitis</li><li><b>Nasal polyposis</b> from mucous membrane hypertrophy</li></ul></div><div><h5>Lower airway</h5><ul><li>Atelectasis, emphysema</li><li>Infections: bronchitis, <b>bronchiectasis</b>, bronchopneumonia, lung abscess</li><li>Respiratory failure, right heart failure, death</li></ul></div></div>
<p><b>Complications of CF lung disease:</b> <span class="k">allergic bronchopulmonary aspergillosis (ABPA), pneumothorax, hemoptysis, cor pulmonale from pulmonary hypertension, bronchiectasis</span>. Other listed manifestations include reactive airway disease, mucoid impaction of the bronchi, RV hypertrophy and pulmonary artery dilation.</p>
<p><b>Lung disease starts in infancy:</b> on infant CT, 19% already have bronchial dilatation, 45% bronchial thickening and 67% air trapping. Spirometry shows an <b>obstructive</b> pattern, a scooped expiratory flow-volume curve that worsens from mild to severe.</p>
`},
{t:"Beyond the lungs: gut, pancreas, glands and bone",lo:[1,4],y:"H",h:`
<p class="why">CF is a multisystem disease; "which of these is not a complication of CF?" is a favourite question, and a newborn bowel obstruction may be the first sign.</p>
<div class="case"><b>Newborn case:</b> a term baby in the NICU vomits at 24 hours, has <b>not passed meconium</b> and has increasing abdominal distension; the antenatal ultrasound showed <b>echogenic bowel</b>. This is <span class="k">meconium ileus</span> (it can perforate, giving meconium peritonitis), a presentation of CF until proven otherwise.</div>
<table class="tbl"><tr><th>System</th><th>Manifestations</th></tr>
<tr><td><b>Pancreas</b></td><td><span class="k">Pancreatic insufficiency</span> → nutritional failure: maldigestion, loss of bile salts, <b>steatorrhea and azotorrhea</b>, <b>fat-soluble vitamin deficiencies (A, D, E, K)</b>; calcification; pancreatitis; diabetes</td></tr>
<tr><td><b>Intestine</b></td><td>Meconium ileus; <b>DIOS</b> (distal intestinal obstruction syndrome, the "meconium-ileus equivalent": fecal masses, intussusception, obstruction); <b>rectal prolapse</b> (the rectum is still patent); volvulus, atresia, inguinal hernia</td></tr>
<tr><td><b>Liver and gallbladder</b></td><td>Hepatobiliary disease: gallstones, biliary cirrhosis, steatosis, portal hypertension, neonatal obstructive jaundice</td></tr>
<tr><td><b>Endocrine</b></td><td><span class="k">CF-related diabetes (CFRD)</span>: insulin insufficiency from β-cell loss and dysfunction plus insulin resistance; about 25% by their 20s, almost 50% by their 40s</td></tr>
<tr><td><b>Reproductive</b></td><td>Females: thick vaginal (cervical) mucus, decreased fertility. Males: <span class="k">sterility with absent ductus deferens</span>, epididymis and seminal vesicles (CBAVD)</td></tr>
<tr><td><b>Skeletal</b></td><td>Delayed bone age, demineralization, hypertrophic pulmonary osteoarthropathy</td></tr>
<tr><td><b>Other</b></td><td>GERD, growth failure, hypersplenism</td></tr></table>
<p>DIOS abdominal pain is hard to tell from <b>appendicitis, ovarian cyst</b> or a true (surgical) obstruction.</p>
<div class="mn"><b>Odd one out:</b> on the slide's list, "hot dog fingers" (clubbing) is the one item that is <b>not</b> a GI complication.</div>
`},
{t:"Examining the child: clubbing and other signs",lo:[1,5],y:"M",h:`
<p class="why">The exam finds the complications: polyps in the nose, clubbing on the fingers, a failing right heart, an abdominal mass and poor growth.</p>
<p><b>On general examination look for:</b> <span class="k">nasal polyps, clubbing, signs of right ventricular failure, DIOS or hepatobiliary disease, general nutrition</span>.</p>
<p><b>Signs of clubbing:</b> increased "ballotability" of the nail bed; loss of the normal hyponychial angle; <b>Schamroth sign</b> (loss of the diamond-shaped window when the backs of opposing fingers are pressed together); digital index (sum of 10 nail-bed to DIP ratios); <b>phalangeal depth ratio DPD:IPD &gt; 1</b>.</p>
<table class="tbl"><tr><th>Diseases with clubbing</th><th></th></tr>
<tr><td>Pulmonary</td><td><b>Suppurative lung disease</b> (bronchiectasis, CF, lung abscess), chronic ILD, chronic infection (TB, immunodeficiency), lung cancer</td></tr>
<tr><td>Cardiac</td><td>Cyanotic congenital heart disease, infective endocarditis, pulmonary hypertension</td></tr>
<tr><td>Liver / bowel</td><td>Cirrhosis; inflammatory bowel disease</td></tr>
<tr><td>Other</td><td>Hyperthyroidism, familial/racial, pseudoclubbing, HPOA</td></tr></table>
`},
{t:"The sweat test and making the diagnosis",lo:[2,5],y:"H",h:`
<p class="why">The sweat test is the one number everyone remembers, and the diagnostic rule (a clinical trigger plus lab proof of CFTR dysfunction) is what the cases test.</p>
<p><b>Why sweat is salty in CF:</b> sweat is made isotonic (Cl⁻ about 105 mEq, like serum) in the coil; in the duct, CFTR normally <b>reabsorbs Cl⁻</b> (and ENaC Na⁺) so normal sweat reaching the skin is hypotonic. Without CFTR the salt stays in: sweat arrives slightly hypotonic to isotonic.</p>
<table class="tbl"><tr><th>Sweat chloride</th><th>Interpretation</th></tr>
<tr><td><span class="k">&gt; 60 mmol/L</span></td><td>Consistent with CF</td></tr>
<tr><td>30-60 mmol/L</td><td>Borderline</td></tr>
<tr><td>&lt; 30 mmol/L</td><td>Negative</td></tr></table>
<div class="warn"><span class="k">All positive sweat tests must be confirmed by mutation analysis.</span></div>
<div class="box"><b>CF is diagnosed when</b> a patient has (a) one or more <b>phenotypic features</b>, OR a <b>history of CF in a sibling</b>, OR a <b>positive newborn or antenatal screen</b>, AND (b) <b>laboratory evidence of CFTR abnormality</b>: elevated sweat chloride, two disease-causing gene mutations, or characteristic abnormal ion transport across the nasal epithelium.</div>
<p><b>Ancillary investigations:</b> CBC, electrolytes, glucose; albumin, liver function, INR/PTT, fat-soluble vitamins (A, D, E), Ca, immunoglobulins; sputum C&amp;S or throat swab (CF culture); <b>fecal elastase</b> (pancreatic function); sinus CT.</p>
<div class="case"><b>Infant case:</b> a 5-month-old admitted with a third right lower lobe pneumonia, slowing growth for 2 months and a "chronic cough" since infancy (normal pregnancy and birth). Work-up: <b>sweat chloride 104</b>, all fat-soluble vitamins low, <b>fecal elastase 23</b> (pancreatic insufficiency), <b>dF508 × 2</b>. A missed diagnosis.</div>
<div class="case"><b>School-aged case:</b> a 10-year-old boy with chronic wet cough, repeated sinusitis, colds that "go to his chest", good growth and no abdominal symptoms; <b>sweat chloride 45</b> is borderline. Milder CFTR dysfunction can present late with sinus and lung disease and pancreatic sufficiency (a CFTR-related disorder): it needs genetic testing, not reassurance.</div>
`},
{t:"Newborn screening and CF-SPID",lo:[2,6],y:"M",h:`
<p class="why">Most Canadian CF is now found by the newborn screen, before symptoms, because outcomes are better when treatment starts early.</p>
<ul><li><b>Newborn Screening Ontario</b> tests the blood spot for 6 disease groups (metabolic, endocrine, sickle cell disease, <b>cystic fibrosis</b>, SCID, spinal muscular atrophy), plus heart disease, biliary atresia and hearing by other methods.</li>
<li><b>Ontario CF screen:</b> <span class="k">immunoreactive trypsinogen (IRT) &gt; 96th percentile</span> → a <b>39 + 2 CFTR mutation panel</b> → now <b>CFTR sequencing</b> as a third tier. The IRT/DNA strategy has a sensitivity of 90-95%.</li>
<li>In 2024, 65 of 98 new Canadian diagnoses came through newborn screening.</li></ul>
<p><b>Why screen (Wisconsin RCT, 650,000 newborns):</b> improved growth and cognitive development; pulmonary outcomes uncertain; less expense and anxiety from a later work-up. Lung disease already starts in infancy, so new treatments for early inflammation and infection are needed.</p>
<div class="box"><b>CF-SPID</b> (CF screen positive, indeterminate diagnosis): a descriptive term, not a diagnosis, for screen-positive infants with a <b>sweat chloride of 30-60</b> and one or no mutations, or a normal sweat with two mutations (one of uncertain significance). Follow with annual sweat tests, clinic every 3 months or less, oral antibiotics for URTIs, annual flu vaccine, smoke avoidance and surveillance cultures: <b>at least 10% (perhaps up to 44%)</b> develop symptoms or a higher sweat chloride.</div>
<p>A new problem: a <b>false-negative newborn screen</b> has been reported in a baby whose mother took a CFTR modulator during pregnancy.</p>
`},
{t:"Treating the lungs: bugs, drugs and airway clearance",lo:[5],y:"H",h:`
<p class="why">Chronic infection drives lung decline, so CF care is built around clearing mucus and suppressing the organisms, especially Pseudomonas.</p>
<ul><li><b>Microbiology changes with age:</b> <i>S. aureus</i> dominates in childhood; <span class="k"><i>P. aeruginosa</i> rises through adolescence to about 80% of adults</span>. Others: <i>H. influenzae</i>, MRSA, <i>S. maltophilia</i>, <i>A. fumigatus</i>, atypical mycobacteria and <i>B. cepacia</i> complex. In 2021, 53.3% of Canadians with CF grew <i>S. aureus</i> and 38.3% <i>P. aeruginosa</i>; in 2024, 23% had Pseudomonas.</li>
<li><span class="k"><i>B. cepacia</i></span> is the pathogen associated with <b>rapid decline</b>.</li></ul>
<table class="tbl"><tr><th>Anti-Pseudomonas antibiotics</th><th>Route</th></tr>
<tr><td>Ciprofloxacin</td><td>Oral</td></tr>
<tr><td>Tobramycin, aztreonam</td><td>Inhaled</td></tr>
<tr><td>Colistin</td><td>Inhaled or IV</td></tr>
<tr><td>Ceftazidime, meropenem, piperacillin/tazobactam</td><td>IV</td></tr></table>
<div class="cmp"><div><h5>Other lung medications</h5><ul><li>Bronchodilators</li><li>Anti-inflammatory: <b>azithromycin</b></li><li>Mucolytics: <span class="k">DNase (Pulmozyme)</span>, <span class="k">hypertonic saline</span> (an osmotic agent that pulls water back onto the airway surface)</li><li>CFTR modulators</li></ul></div><div><h5>Mechanical airway clearance</h5><ul><li><b>Chest physiotherapy</b> ("ketchup bottle" approach): percussion, postural drainage</li><li>PEP, flutter, therapy vest</li><li>Physical exercise</li><li>BiPAP</li></ul></div></div>
`},
{t:"Nutrition and transplantation",lo:[5],y:"M",h:`
<p class="why">Growth and lung function rise and fall together in CF, and transplant is the last step for end-stage lungs.</p>
<p><b>Nutrition:</b> <span class="k">pancreatic enzyme supplementation</span>, vitamin supplementation, extra calories (oral supplements, then tube feeds by NG or G tube, then TPN).</p>
<p><b>Lung transplant candidate when:</b> <span class="k">FEV1 &lt; 30%</span>, severe hypoxemia and/or hypercapnia, multiple admissions, major hemoptysis. <b>Liver transplant</b> is an option for CF liver disease.</p>
`},
{t:"CFTR modulators and the new CF",lo:[6],y:"H",h:`
<p class="why">Modulators fix the faulty protein rather than its consequences, and they are changing every number in CF, including who gets pregnant and what the newborn screen shows.</p>
<p><b>CF modulators:</b> ivacaftor (Kalydeco); ivacaftor/lumacaftor (Orkambi); ivacaftor/tezacaftor (Symdeko); <span class="k">ivacaftor/tezacaftor/elexacaftor (Trikafta)</span>; deutivacaftor/vanzacaftor/tezacaftor (the newest). They act on the patient's own CFTR protein (helping it reach the membrane and open), unlike gene therapy, which adds a working gene.</p>
<ul><li><b>Ivacaftor</b> trial: about 10 points' rise in % predicted FEV1, fewer exacerbations (event-free 67% vs 41% at 48 weeks), better respiratory symptom scores, about 3 kg weight gain.</li>
<li><b>Trikafta</b> in 6-11-year-olds (F508del/F508del or F508del/minimal): ppFEV1 +10.2 points, <b>sweat chloride −60.9 mmol/L</b>, BMI +1.02 kg/m². In older patients FEV1 rose 14.3 points vs placebo.</li>
<li><b>Real-world Trikafta</b> (&gt; 16,000 US patients): 87% lower risk of lung transplant, 77% fewer pulmonary exacerbations, 74% lower risk of death.</li>
<li>2025 data: &gt; 70% lower progression of CF liver disease; a 2-3 log fall in Pseudomonas burden with close to 30% clearing cultures; only modest effect on blood sugar and CFRD.</li></ul>
<div class="warn"><b>Side effects of Trikafta:</b> <span class="k">serious liver damage and liver failure</span> (check liver tests before starting, monthly for 6 months, every 3 months for the next year, then at least yearly); rash; neuropsychological effects (insomnia, brain fog, headaches/migraines, memory loss).</div>
<p>Modulators raise fertility (a CF "baby boom"), can cause a false-negative newborn screen in babies exposed in pregnancy, and given to a carrier mother have treated meconium ileus in an F508del-homozygous fetus (and reduced it in an animal model).</p>
`},
{t:"History, survival and the future",lo:[6],y:"L",h:`
<p class="why">The story of CF is a story of progress: from death in infancy to a median survival in the sixties.</p>
<table class="tbl"><tr><th>Year</th><th>Milestone</th></tr>
<tr><td>1938</td><td>"Cystic fibrosis of the pancreas" described (Dorothy Andersen); 80% died within the first year</td></tr>
<tr><td>1946</td><td>Inheritance pattern recognised</td></tr>
<tr><td>1953</td><td>New York heat wave: salty sweat loss in affected children</td></tr>
<tr><td>1970 / 1993</td><td>US median survival 20 / 30 years</td></tr>
<tr><td>1989</td><td>CFTR gene discovered</td></tr>
<tr><td>2024</td><td>Canada: 4,571 people with CF (66% adults), 98 new diagnoses; half of Canadians born with CF today are expected to live beyond <span class="k">64 years</span>; 32% of adults have CFRD</td></tr></table>
<p><b>Looking forward:</b> <b>gene therapy</b> (repeated nebulisation of non-viral CFTR gene therapy has been tested in a phase 2b trial) and modulators given in infancy or before birth.</p>
`}],
rr:["Most common life-limiting recessive disorder in Caucasians; 1 in 3600 Canadian newborns; carriers 1 in 25-30; both parents carriers → 1 in 4; CF parent × carrier → 1 in 2.","CFTR gene on the long arm of chromosome 7; F508del (3 bp deletion, loss of phenylalanine 508) on 70% of CF chromosomes; > 2000 mutations.","CFTR = chloride channel in all epithelia; classes I synthesis, II traffic (F508del), III gating, IV conductance, V less protein, VI unstable; I-III severe.","Little working CFTR is enough: < 5% function → pancreatic insufficiency, meconium ileus, sweat Cl > 60, severe lung disease.","Pathogenesis: abnormal ion transport → impaired ciliary clearance of inspissated mucus → infection → inflammation; bronchiectasis, ABPA, pneumothorax, hemoptysis, cor pulmonale.","Outside the lung: meconium ileus, DIOS, rectal prolapse, pancreatic insufficiency (steatorrhea, ADEK deficiency), pancreatitis, CFRD (~25% by 20s, ~50% by 40s), hepatobiliary disease, CBAVD, low fertility, bone disease.","Sweat Cl > 60 consistent, 30-60 borderline, < 30 negative; confirm any positive with mutation analysis. Diagnosis = phenotype, sibling or positive screen + lab proof of CFTR dysfunction.","Ontario screen: IRT > 96th percentile → 39 + 2 mutation panel → sequencing; CF-SPID = screen positive with sweat 30-60 (≥ 10% develop CF features).","Pseudomonas rises with age (~80% of adults); B. cepacia → rapid decline. Treat: anti-Pseudomonal antibiotics, azithromycin, DNase, hypertonic saline, chest physio, enzymes; transplant if FEV1 < 30%.","Modulators (Trikafta = elexacaftor/tezacaftor/ivacaftor) fix the protein: FEV1 +10-14 points, sweat Cl −60; watch the liver; median survival now > 64 years in Canada."],
cards:[
["Carrier rate of CF in white populations?","1 in 25 to 1 in 30."],
["Risk of an affected child if both parents are carriers?","1 in 4 (25%)."],
["Mother has CF, partner is a carrier: risk of an affected baby?","50%."],
["Where is the CFTR gene?","Long arm of chromosome 7."],
["What is the F508del mutation and how common is it?","A 3 base-pair deletion losing phenylalanine 508; on about 70% of CF chromosomes."],
["What does CFTR do?","It is a chloride channel in all epithelial cells (lung, pancreas, sweat glands, liver, large intestine, testes, brain)."],
["Which CFTR mutation classes are severe?","Classes I (no protein), II (no traffic) and III (no function, gating)."],
["Which class is F508del?","Class II: defective trafficking (misfolded protein does not reach the membrane)."],
["Does a patient need a lot of working CFTR to avoid complications?","No: only a little; severe disease appears mainly below about 5% function."],
["What happens to the airway surface in CF?","Cl⁻ is not secreted while Na⁺ is still absorbed, so the airway surface fluid is depleted and mucus becomes inspissated."],
["Four steps of CF lung pathogenesis?","Abnormal ion transport → impaired ciliary clearance → respiratory infection → inflammatory response."],
["Five complications of CF lung disease?","ABPA, pneumothorax, hemoptysis, cor pulmonale from pulmonary hypertension, bronchiectasis."],
["Newborn with no meconium, vomiting and distension; echogenic bowel antenatally?","Meconium ileus: think CF."],
["What is DIOS?","Distal intestinal obstruction syndrome, the 'meconium-ileus equivalent' (fecal masses, intussusception, obstruction) in older CF patients."],
["Which is not a GI complication: pancreatic insufficiency, diabetes, pancreatitis, DIOS, hepatobiliary, rectal prolapse, hot dog fingers?","Hot dog fingers (clubbing)."],
["Consequences of pancreatic insufficiency in CF?","Maldigestion with steatorrhea and azotorrhea, loss of bile salts, fat-soluble vitamin (A, D, E, K) deficiency, nutritional failure."],
["Why are most men with CF infertile?","Absent ductus (vas) deferens, epididymis and seminal vesicles (CBAVD)."],
["Five things to look for on examining a child with CF?","Nasal polyps, clubbing, signs of RV failure, DIOS or hepatobiliary disease, general nutrition."],
["What is the Schamroth sign?","Loss of the diamond-shaped window between opposed dorsal fingertips: a sign of clubbing."],
["Sweat chloride consistent with CF?","> 60 mmol/L (30-60 borderline, < 30 negative)."],
["What must follow any positive sweat test?","Confirmation by mutation analysis."],
["Requirements for a CF diagnosis?","A phenotypic feature, an affected sibling or a positive newborn/antenatal screen, plus lab evidence of CFTR abnormality (sweat chloride, mutations or nasal ion transport)."],
["Ontario's three-tier CF newborn screen?","IRT > 96th percentile → 39 + 2 CFTR mutation panel → CFTR sequencing."],
["What is CF-SPID?","CF screen positive, indeterminate diagnosis: screen-positive infant with sweat Cl 30-60 and 0-1 mutations, or normal sweat with 2 mutations (one uncertain)."],
["Which organism dominates CF airways in adults?","Pseudomonas aeruginosa (about 80% of adults)."],
["Which pathogen is associated with rapid decline in CF?","Burkholderia cepacia."],
["Two mucolytics used in CF?","DNase (Pulmozyme) and hypertonic saline."],
["Lung transplant criteria in CF?","FEV1 < 30%, severe hypoxemia/hypercapnia, multiple admissions, major hemoptysis."],
["What is Trikafta?","Elexacaftor/tezacaftor/ivacaftor, a CFTR modulator combination."],
["How do CFTR modulators work?","They act on the mutated CFTR protein to restore its function (not by changing the gene)."],
["Main serious side effect of Trikafta and its monitoring?","Liver damage or failure: liver tests before starting, monthly for 6 months, every 3 months for a year, then yearly."],
]}
]}
);

// Week 9 · Head & Neck (Mar 1 to 4, 2027)
BK.weeks.push({n:9, title:"Head & Neck", blurb:"Where breathing and swallowing share a tract, how to approach a lump in the neck or thyroid in an adult, deep neck infections, and the child with a neck mass or noisy breathing.", groups:[
{name:"1 · The shared upper tract", lectures:[
{id:"r9-integ", title:"Integrative Upper Respiratory and GI", who:"Dr. Martin", y:2, mins:35,
big:"Air and food share the pharynx: the tongue's body and root are wired by different nerves (motor all CN XII except palatoglossus), the vagus moves almost every pharyngeal and palatal muscle (except stylopharyngeus, IX, and tensor palati, V3), and the esophagus runs C6 to T10 behind the trachea with three natural narrowings and a nerve, artery and vein supply that changes by thirds.",
los:["Describe the oral cavity, the parts, muscles, innervation and blood supply of the tongue, and the salivary glands and their ducts","Describe the attachment, three parts and tonsils of the pharynx","Describe the muscles of the pharynx and soft palate and the stages of swallowing","Describe the blood supply and the sensory and motor innervation of the pharynx and palate","Describe the course, relations, constrictions, nerve and blood supply and histology of the esophagus"],
secs:[
{t:"Oral cavity, tongue and floor of the mouth", lo:[1], y:"M", h:`
<p class="small">This module has no objectives slide (only one slide is tagged "Obj. 1"); the objectives above are built from the slides' headings and the lecture notes.</p>
<p class="why">The tongue's two parts come from different embryology, which is why they have different nerves, and the pit between them (foramen cecum) is where the thyroid started its descent: the origin of a thyroglossal duct cyst later this week.</p>
<div class="cmp"><div><h5>Oral vestibule</h5><ul><li>Space between the teeth and gums and the lips and cheeks</li></ul></div><div><h5>Oral cavity proper</h5><ul><li>Space inside the dental arches, in front of the palatoglossal arch</li><li>Roof = the palate; the tongue fills it when the mouth is closed</li></ul></div></div>
<table class="tbl"><tr><th>Part of tongue</th><th>Where</th><th>Features</th></tr>
<tr><td><b>Body</b> (anterior 2/3)</td><td>Oral cavity; mobile</td><td>Papillae: circumvallate (large, just in front of the sulcus, taste buds), foliate, fungiform (taste buds), filiform (touch)</td></tr>
<tr><td><b>Root</b> (posterior 1/3)</td><td><b>Oropharynx</b></td><td>Rough from the lingual tonsil underneath</td></tr></table>
<p>The V-shaped <b>terminal sulcus</b> divides them, and at its apex is the <span class="k">foramen cecum, the remnant of the thyroglossal duct</span> from which the thyroid developed. The tongue forms words, helps form and push the bolus, cleans the mouth and tastes.</p>
<table class="tbl"><tr><th>Extrinsic muscle (moves the tongue)</th><th>Action</th></tr>
<tr><td>Genioglossus</td><td>Sticks the tongue out (protrudes); one side alone deviates it to the opposite side</td></tr>
<tr><td>Styloglossus</td><td>Pulls it back and up (makes a trough for swallowing)</td></tr>
<tr><td>Hyoglossus</td><td>Pulls it back and down</td></tr>
<tr><td>Palatoglossus</td><td>Elevates the back of the tongue or pulls the soft palate down; narrows the oropharyngeal isthmus. Counted as both a tongue and a pharyngeal muscle, so it follows pharyngeal innervation (vagus)</td></tr></table>
<p>The four paired <b>intrinsic</b> muscles change the tongue's <b>shape</b> (lengthen, shorten, curl, flatten), not its position. "Glossus" = tongue; extrinsic muscles are named for origin and insertion (you are not expected to learn attachments).</p>
<div class="cmp"><div><h5>Mylohyoid (floor of mouth)</h5><ul><li>Elevates the hyoid in swallowing and speaking; supports the tongue</li><li>Counted with the muscles of mastication: <b>CN V3</b></li></ul></div><div><h5>Geniohyoid</h5><ul><li>Supports the tongue; pulls the hyoid up and forward</li><li><b>Cervical spinal nerve (C1)</b></li></ul></div></div>
`},
{t:"Tongue innervation and blood supply", lo:[1], y:"H", h:`
<p class="why">The tongue's nerve map is the classic exam grid (which nerve carries taste from the front, touch from the back, motor to which muscle), and its artery is the reason a carotid embolus can numb and paralyse it.</p>
<table class="tbl"><tr><th></th><th>Body (anterior 2/3)</th><th>Root (posterior 1/3)</th></tr>
<tr><td><b>General sensation</b> (touch, temperature)</td><td><span class="k">Lingual nerve (CN V3)</span></td><td rowspan="2"><span class="k">Glossopharyngeal nerve (CN IX)</span> for both</td></tr>
<tr><td><b>Taste</b></td><td><span class="k">Facial nerve (CN VII)</span>, via the chorda tympani riding with the lingual nerve</td></tr>
<tr><td><b>Motor</b></td><td colspan="2"><span class="k">Hypoglossal nerve (CN XII) to all tongue muscles except palatoglossus (CN X)</span></td></tr></table>
<ul><li>The small area just in front of the epiglottis: general and taste sensation by the <b>internal laryngeal nerve (CN X)</b>.</li>
<li>The lingual nerve also carries parasympathetic fibres from VII to the <b>submandibular ganglion</b>, for the submandibular and sublingual glands.</li>
<li><b>Gag reflex:</b> touching the front of the tongue is comfortable, the back makes you gag. CN IX gives the sensory (afferent) limb; IX and X contract the oropharynx.</li></ul>
<p><b>Blood:</b> the <span class="k">lingual artery, a branch of the external carotid</span>, is the main supply; it runs <b>deep to hyoglossus</b>. The facial and maxillary arteries (also external carotid branches) supply the rest of the mouth. Dorsal and deep lingual veins drain to the internal jugular vein.</p>
<div class="box"><b>Relations on hyoglossus</b> (the landmark on the side of the tongue): lingual nerve (V3), submandibular ganglion, submandibular (Wharton's) duct, hypoglossal nerve and lingual artery. <span class="k">The lingual nerve loops under the submandibular duct</span>; the slides' limerick: "The lingual nerve took a swerve upon the hyoglossus; Wharton's duct said what the heck? The rascal's double crossed us."</div>
`},
{t:"Salivary glands and their ducts", lo:[1], y:"M", h:`
<p class="why">Where each duct opens is where you look for pus or a stone in the salivary infections taught in the neck-mass lecture.</p>
<table class="tbl"><tr><th>Gland</th><th>Where</th><th>Duct and opening</th></tr>
<tr><td><b>Parotid</b> (largest)</td><td>In front of the ear, between the mandible and the styloid and mastoid processes</td><td>Parotid duct, opens <span class="k">opposite the upper 2nd molar</span></td></tr>
<tr><td><b>Submandibular</b></td><td>Along the mandible, wrapped around (part above, part below) mylohyoid; part in the mouth, part in the neck</td><td><span class="k">Submandibular (Wharton's) duct</span> to the <b>sublingual papillae</b> either side of the frenulum</td></tr>
<tr><td><b>Sublingual</b> (smallest, deepest)</td><td>Floor of the mouth, below the tongue</td><td>Many small ductules, no single duct</td></tr></table>
<p>Saliva moistens the mucosa, lubricates chewing, starts carbohydrate (starch) digestion and helps prevent tooth decay.</p>
`},
{t:"The pharynx: attachment, three parts and tonsils", lo:[2], y:"M", h:`
<p class="why">The pharynx is the crossroads of air and food: its three parts organise the nerves, the cancers (oropharynx = HPV), and where swallowed objects lodge.</p>
<p>The pharynx is the cranial part of the gut, behind the nose and mouth, from the <b>cranial base</b> to the <b>lower border of the cricoid</b> in front (C6 behind). It hangs from the skull along lines from the medial pterygoid plates back to the carotid canals, joined across at the <b>pharyngeal tubercle</b> (attachment of the superior constrictor).</p>
<table class="tbl"><tr><th>Part</th><th>Limits</th><th>Contains</th></tr>
<tr><td><b>Nasopharynx</b></td><td>Sphenoid body to the soft palate; behind the nasal cavity (choanae)</td><td>Pharyngeal tonsil (adenoids), opening of the pharyngotympanic (Eustachian) tube with the tubal tonsil</td></tr>
<tr><td><b>Oropharynx</b></td><td>Soft palate to the base of the tongue/epiglottis; front limit the palatoglossal arch</td><td><span class="k">Palatine tonsils</span> (between palatoglossal and palatopharyngeal arches), lingual tonsil</td></tr>
<tr><td><b>Laryngopharynx</b></td><td>Epiglottis to the <b>cricoid</b>; continues as trachea in front, esophagus behind</td><td>Laryngeal inlet, aryepiglottic folds, <span class="k">piriform recesses</span></td></tr></table>
<ul><li><b>Tonsils</b> are lymphoid masses, the first defence against organisms entering by nose and mouth; they mostly shrink with age and are frequent sites of infection. Pharyngeal, tubal, palatine and lingual tonsils form <b>Waldeyer's ring</b>.</li>
<li><b>Adenoiditis</b> blocks the choanae (mouth breathing) and can spread to the tubal tonsils, closing the Eustachian tubes: hearing loss and <b>otitis media</b>.</li>
<li>Foreign bodies lodge in the <b>piriform recess</b>; a sharp one (or the instrument removing it) can injure the <b>internal laryngeal nerve</b>, numbing the laryngeal mucosa down to the vocal folds.</li>
<li><b>Tonsillectomy</b> bleeding usually comes from the external palatine vein (less often the tonsillar artery); CN IX on the thin lateral wall and a tortuous internal carotid just lateral to the tonsil are at risk.</li></ul>
`},
{t:"Pharyngeal and palatal muscles and swallowing", lo:[3], y:"M", h:`
<p class="why">Swallowing needs the palate to seal the nose and the constrictors to squeeze in sequence; the exceptions to their nerve supply are the next section's favourite question.</p>
<div class="cmp"><div><h5>Constrictors (outer, circular)</h5><ul><li>Superior, middle, inferior: paired semicircular muscles that overlap like stacking cups</li><li>Squeeze the bolus down (peristaltic action)</li><li>All <b>vagus</b>; the inferior's cricopharyngeal part encircles the pharyngoesophageal junction</li></ul></div><div><h5>Longitudinal (inner)</h5><ul><li>Stylopharyngeus (<b>CN IX</b>), salpingopharyngeus, palatopharyngeus (both X)</li><li>Elevate and shorten the pharynx and larynx in speaking and swallowing</li><li>Salpingopharyngeus opens the Eustachian tube in swallowing</li></ul></div></div>
<p>The <b>palate</b> is the roof of the mouth and floor of the nose; it separates the oral and nasal cavities in front and the oropharynx and nasopharynx behind. <b>Hard palate</b> (anterior 2/3) is bony; <b>soft palate</b> (posterior 1/3) is muscular, with the uvula hanging from its free margin.</p>
<table class="tbl"><tr><th>Soft palate muscle</th><th>Action</th><th>Nerve</th></tr>
<tr><td><b>Tensor (veli) palati</b></td><td><span class="k">Tenses</span> the palate so the tongue can push food against it; opens the Eustachian tube (swallowing, yawning)</td><td><span class="k">CN V3</span></td></tr>
<tr><td>Levator (veli) palati</td><td><b>Elevates</b> the palate to seal off the nasopharynx</td><td>X</td></tr>
<tr><td>Palatoglossus, palatopharyngeus</td><td><b>Depress</b> the palate after swallowing</td><td>X</td></tr>
<tr><td>Musculus uvulae</td><td>Tenses, shortens and lifts the uvula</td><td>X</td></tr></table>
<p><b>Three stages of swallowing (deglutition):</b></p>
<ol class="steps"><li><b>Voluntary:</b> the tongue and soft palate muscles press the bolus against the (tensed) palate and push it into the oropharynx.</li>
<li><b>Involuntary, rapid:</b> the soft palate rises and seals the nasopharynx; suprahyoid and longitudinal pharyngeal muscles widen and shorten the pharynx to receive the bolus.</li>
<li><b>Involuntary:</b> the three constrictors contract in sequence and force the bolus into the esophagus.</li></ol>
`},
{t:"Nerves and vessels of the pharynx and palate", lo:[4], y:"M", h:`
<p class="why">One rule plus two exceptions covers nearly all the motor supply here; sensation changes by the part of the pharynx, which is why pain in one part can be referred along that nerve.</p>
<p>The <b>pharyngeal plexus</b>, on the middle constrictor, supplies most of the pharynx and palate. It gets fibres from the <b>vagus (X)</b>, <b>glossopharyngeal (IX)</b> and the <b>sympathetic trunk</b> (superior cervical ganglion).</p>
<div class="cmp"><div><h5>Sensory</h5><ul><li>Nasopharynx and palate: <b>maxillary nerve (V2)</b></li><li>Oropharynx: <b>glossopharyngeal (IX)</b></li><li>Laryngopharynx: <b>vagus (X)</b></li></ul></div><div><h5>Motor</h5><ul><li><span class="k">Vagus (X) supplies almost all pharyngeal and palatal muscles</span></li><li>Exception 1: <span class="k">stylopharyngeus = IX</span></li><li>Exception 2: <span class="k">tensor palati = V3</span></li></ul></div></div>
<p class="small">The module's text notes say IX supplies most of the pharyngeal mucosa through the plexus, while the slide splits sensation V2 / IX / X by part; learn the slide's split.</p>
<ul><li><b>Pharyngeal arteries:</b> many external carotid branches (ascending pharyngeal, facial, maxillary, descending palatine, superior thyroid), with tonsillar branches; veins of the same names drain (pterygoid plexus, facial, internal jugular).</li>
<li><b>Palatal arteries:</b> branches of the <b>maxillary artery</b> through foramina in the hard palate: greater palatine (posterior hard palate), lesser palatine (soft palate), sphenopalatine (anterior hard palate).</li></ul>
`},
{t:"Esophagus: course, relations and constrictions", lo:[5], y:"H", h:`
<p class="why">"Which structure lies in front of, behind or beside the esophagus" and "where do things get stuck" are asked directly, and the relations explain why a big left atrium or an aortic aneurysm can press on it.</p>
<ul><li>A fibromuscular tube from the pharynx to the stomach, <span class="k">about C6 to T10</span>; food normally passes in seconds.</li>
<li><b>Muscle:</b> inner circular and outer longitudinal layers. <span class="k">Upper 1/3 skeletal, middle 1/3 mixed, lower 1/3 smooth</span> (the first part of swallowing is voluntary).</li>
<li>Ends at the <b>gastroesophageal junction</b>, where the mucosa changes abruptly to gastric. Just above it the <b>lower esophageal sphincter</b> prevents reflux, but it is <b>not a true sphincter</b>: the diaphragm around the esophageal hiatus acts as a physiological one, and the collapsed lumen helps.</li></ul>
<table class="tbl"><tr><th>Relation</th><th>Structure</th></tr>
<tr><td>Esophagus is <b>posterior</b> to</td><td><span class="k">Trachea</span> (through the thoracic inlet); left atrium (separated by the pericardium)</td></tr>
<tr><td><b>Anterior</b> to the esophagus</td><td><span class="k">Left main bronchus and aortic arch</span></td></tr>
<tr><td><b>Posterior</b> to the esophagus</td><td>Thoracic duct, azygos and hemiazygos veins, aorta (lower down)</td></tr>
<tr><td>Beside the aorta</td><td>Runs <span class="k">anterolateral (right) to the thoracic aorta</span>, then swerves left in mid-thorax to lie in front of it</td></tr>
<tr><td>Right side</td><td>Covered by mediastinal pleura</td></tr>
<tr><td>Leaves the thorax</td><td>Esophageal hiatus of the diaphragm at <b>T10</b></td></tr></table>
<table class="tbl"><tr><th>Normal constriction</th><th>Caused by</th></tr>
<tr><td><b>Cervical</b> (upper esophageal sphincter)</td><td>Cricopharyngeus muscle</td></tr>
<tr><td><b>Thoracic</b> (compound)</td><td>Crossing of the <b>left main bronchus and aortic arch</b></td></tr>
<tr><td><b>Diaphragmatic</b></td><td>Passage through the esophageal hiatus (the phrenic ampulla sits just above)</td></tr></table>
<p>These matter when passing a scope or tube and when reading a barium swallow in someone with dysphagia.</p>
`},
{t:"Esophagus: nerves, blood supply and varices", lo:[5], y:"H", h:`
<p class="why">The supply changes by thirds; the top third shares its nerve with the larynx, and the bottom third shares veins with the portal system, which is where varices form.</p>
<table class="tbl"><tr><th>Third</th><th>Nerves</th><th>Arteries</th><th>Veins</th></tr>
<tr><td><b>Upper</b></td><td><span class="k">Recurrent laryngeal nerves</span> (lie in front of the esophagus, in the groove with the trachea)</td><td><span class="k">Inferior thyroid arteries</span></td><td>Inferior thyroid veins</td></tr>
<tr><td><b>Middle</b></td><td rowspan="2"><b>Esophageal plexus</b>: parasympathetic from both vagus nerves + sympathetic from the greater splanchnic nerves; leaves as the anterior and posterior vagal trunks through the hiatus</td><td>Esophageal branches of the aorta</td><td>Azygos system</td></tr>
<tr><td><b>Lower</b></td><td>Left gastric and inferior phrenic arteries</td><td>Left gastric and inferior phrenic veins</td></tr></table>
<div class="warn"><b>Esophageal varices:</b> the esophageal veins are a site of <b>portocaval anastomosis</b>, so <span class="k">portal hypertension</span> can enlarge them into varices. They cause no symptoms unless they bleed.</div>
`},
{t:"Esophageal histology", lo:[5], y:"L", h:`
<p class="why">The layers explain how the tube stretches for a bolus and why the muscle type changes down its length.</p>
<table class="tbl"><tr><th>Layer</th><th>Features</th></tr>
<tr><td>Mucosa</td><td>Thick protective <b>stratified squamous epithelium</b>; deeply folded at rest so it can distend</td></tr>
<tr><td>Submucosa</td><td>Loose, many elastin fibres; <b>seromucous glands</b> for lubrication (most in the upper and lower thirds)</td></tr>
<tr><td>Muscularis propria</td><td>Thick inner circular and outer longitudinal layers: skeletal above, gradual mix in the middle third, smooth below</td></tr>
<tr><td>Adventitia</td><td>Loose connective tissue; <b>no serosa</b></td></tr></table>
`}],
rr:["Oral vestibule = between teeth and cheeks/lips; oral cavity proper = inside the arches, in front of the palatoglossal arch.","Tongue body (anterior 2/3, mouth) vs root (posterior 1/3, oropharynx), split by the terminal sulcus; foramen cecum = thyroglossal duct remnant.","Genioglossus protrudes; styloglossus back and up; hyoglossus back and down; palatoglossus is a palatal muscle (X).","Tongue: motor XII (except palatoglossus, X); body touch V3 (lingual), taste VII (chorda tympani); root touch and taste IX; gag afferent IX.","Lingual artery (external carotid) runs deep to hyoglossus; the lingual nerve loops under Wharton's duct.","Parotid duct opposite upper 2nd molar; Wharton's duct to the sublingual papillae; sublingual gland uses ductules.","Nasopharynx (adenoids, Eustachian tube) → oropharynx (palatine tonsils) → laryngopharynx (piriform recess, to the cricoid).","Pharynx and palate motor = X, except stylopharyngeus (IX) and tensor palati (V3); sensation V2 naso, IX oro, X laryngo.","Esophagus C6-T10; upper 1/3 skeletal, mid mixed, lower smooth; LES not a true sphincter.","Behind trachea, in front of thoracic duct/azygos; left bronchus and arch in front; anterolateral right of aorta then in front; constrictions at cricopharyngeus, arch/bronchus, hiatus.","Upper esophagus: recurrent laryngeal nerves and inferior thyroid vessels; lower: vagal plexus, left gastric vessels; varices from portal hypertension."],
cards:[["Which part of the tongue lies in the oropharynx?","The root, the posterior 1/3."],["What is the foramen cecum?","A pit at the apex of the terminal sulcus: the remnant of the thyroglossal duct from which the thyroid developed."],["Which muscle protrudes the tongue?","Genioglossus."],["What do styloglossus and hyoglossus do?","Styloglossus pulls the tongue back and up; hyoglossus pulls it back and down."],["Which tongue muscle is not supplied by the hypoglossal nerve?","Palatoglossus (vagus, via the pharyngeal plexus)."],["General sensation from the anterior 2/3 of the tongue?","Lingual nerve (CN V3)."],["Taste from the anterior 2/3 of the tongue?","Facial nerve (CN VII), via the chorda tympani running with the lingual nerve."],["General and taste sensation from the posterior 1/3?","Glossopharyngeal nerve (CN IX) for both."],["Which nerve gives the sensory limb of the gag reflex?","Glossopharyngeal nerve (CN IX)."],["Main artery of the tongue, and what is it a branch of?","Lingual artery, a branch of the external carotid; it runs deep to hyoglossus."],["What crosses under the submandibular duct on hyoglossus?","The lingual nerve loops under it."],["Where does the parotid duct open?","Into the mouth opposite the upper 2nd molar."],["Where does the submandibular (Wharton's) duct open?","At the sublingual papillae beside the sublingual frenulum."],["Limits of the oropharynx?","Soft palate to the base of the tongue/epiglottis; in front, the palatoglossal arch."],["Where do the palatine tonsils sit?","In the tonsillar sinus between the palatoglossal and palatopharyngeal arches."],["Where do swallowed foreign bodies often lodge, and what nerve can be injured there?","The piriform recess; the internal laryngeal nerve."],["Which nerve supplies almost all muscles of the pharynx and palate?","The vagus (CN X) via the pharyngeal plexus."],["The two motor exceptions in the pharynx and palate?","Stylopharyngeus (CN IX) and tensor palati (CN V3)."],["What does tensor palati do?","Tenses the soft palate so the tongue can push food against it, and opens the Eustachian tube."],["Sensory nerves of the nasopharynx, oropharynx and laryngopharynx?","V2 (with the palate), IX, X."],["Vertebral levels of the esophagus?","About C6 to T10."],["Muscle type in each third of the esophagus?","Upper skeletal, middle mixed, lower smooth."],["Is the lower esophageal sphincter a true sphincter?","No; the diaphragm at the esophageal hiatus acts as a physiological sphincter."],["What lies directly anterior to the esophagus in the thorax?","The trachea above, then the left main bronchus and aortic arch (and the left atrium, separated by pericardium)."],["What lies posterior to the esophagus?","Thoracic duct, azygos and hemiazygos veins and the aorta."],["The three normal constrictions of the esophagus?","Cervical (cricopharyngeus), thoracic (left main bronchus and aortic arch), diaphragmatic (hiatus)."],["Nerve and artery of the upper esophagus?","Recurrent laryngeal nerves; inferior thyroid arteries."],["Nerve supply of the mid-lower esophagus?","Esophageal plexus: vagus parasympathetics and greater splanchnic sympathetics."],["What causes esophageal varices?","Portal hypertension, because esophageal veins are a portocaval anastomosis."],["Epithelium of the esophagus? Outer layer?","Stratified squamous; adventitia (no serosa)."]]}
]},
{name:"2 · The adult neck mass", lectures:[
{id:"r9-thyroid", title:"Thyroid Masses and Thyroid Pathology", who:"Dr. Morrison, Dr. Weir, Dr. Wehrli", y:3, mins:70,
big:"A thyroid nodule is common and usually benign, so work it up in a fixed order that adds risk at each step: history and exam for cancer risk, local and hormonal effects; TSH (low → radioactive iodine scan, normal or high → ultrasound scored by TI-RADS); fine needle aspiration graded by Bethesda; then risk-adapted management, knowing that papillary cancer is the common, indolent one, follicular cancer can only be told from an adenoma by invasion, anaplastic is the lethal one and medullary comes from calcitonin-making C-cells.",
los:["Evaluate a patient with a thyroid nodule for risk of malignancy: build a diagnostic pathway, outline the key history and physical exam, develop a differential, and select investigations (biochemistry, imaging, nodule sampling) using a Choosing Wisely approach","Justify when to refer a patient with a thyroid nodule for surgical consultation: explain how ultrasound stratification and cytopathology guide management, and list the common urgent presentations of thyroid cancer","Propose follow up plans for patients with benign or successfully treated thyroid neoplasms","Describe the prevalence, typical features, pathophysiology, key histology, prognosis and basic management of hyperplastic, inflammatory and neoplastic thyroid nodules"],
secs:[
{t:"The diagnostic pathway and the differential", lo:[1], y:"M", h:`
<p class="small">Objectives 1-3 are the clinical deck's outcomes; objective 4 is built from the pathology deck's outline slide, which has no objectives of its own.</p>
<p class="why">Nodules are common (about 0.1% a year, 10% lifetime) and often found by chance on neck imaging, so the job is to find the few that are cancer without over-investigating the rest.</p>
<ol class="steps"><li><b>ABCs first:</b> is the airway, breathing or circulation threatened? Vital signs?</li>
<li><b>History and physical</b>, each through three lenses: <span class="k">risk of cancer, local effects, hormonal effects</span>.</li>
<li><b>Differential diagnosis.</b></li>
<li><b>Investigations</b>, limited by what the history and exam show: lab medicine, imaging, pathology.</li></ol>
<p><b>Don't forget the anatomy:</b> a lump in the thyroid area is not just thyroid. Parathyroid, lymph node, skin and soft tissue can all present as a nodule there. A general template (VITAMIN C &amp; D: vascular, infection/inflammation, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital/cyst, degenerative) turns into specific names:</p>
<table class="tbl"><tr><th>Category</th><th>Thyroid example</th></tr>
<tr><td>Inflammation, infection</td><td>Thyroiditis, abscess</td></tr>
<tr><td>Autoimmune</td><td>Hashimoto's thyroiditis, Graves' disease</td></tr>
<tr><td>Metabolic (iodine deficiency, sporadic)</td><td>Multinodular goitre (nodular hyperplasia)</td></tr>
<tr><td>Neoplasm</td><td>Adenoma (benign), carcinoma</td></tr>
<tr><td>Cyst</td><td>Cyst</td></tr></table>
<div class="cmp"><div><h5>Common</h5><ul><li>Hyperplasia (sporadic)</li><li>Cyst</li><li>Hashimoto's (real and pseudonodules)</li><li>Adenoma</li></ul></div><div><h5>Life or quality-of-life threatening</h5><ul><li>Differentiated carcinoma (papillary, follicular)</li><li>Poorly differentiated carcinoma</li><li>Medullary carcinoma</li><li><b>Urgent:</b> anaplastic carcinoma, lymphoma</li></ul></div></div>
`},
{t:"Red flags and urgent presentations", lo:[1,2], y:"H", h:`
<p class="why">These are the features that move a nodule from "common and benign" to "possible cancer", and the urgent ones are what you must not send home.</p>
<table class="tbl"><tr><th>Cancer risk in a patient with a nodule</th><th></th></tr>
<tr><td><b>Risk factors</b></td><td><span class="k">Child, male, family history in a first-degree relative, neck radiation exposure</span></td></tr>
<tr><td><b>Symptoms</b></td><td><span class="k">Dysphagia, hoarseness, stridor, growth</span></td></tr>
<tr><td><b>Signs</b></td><td><span class="k">Firm and/or fixed mass, suspicious lymph nodes</span></td></tr></table>
<p>The history also asks about thyrotoxicosis; the exam notes size, mobility, firmness, tenderness and the cervical nodes.</p>
<table class="tbl"><tr><th>Urgent presentation</th><th>Think of</th></tr>
<tr><td>Rapid growth</td><td>Malignancy, cyst</td></tr>
<tr><td>Progressive (severe) dysphagia</td><td>Malignancy &gt; progressive goitre</td></tr>
<tr><td>Stridor</td><td>Malignancy &gt; progressive goitre</td></tr>
<tr><td>Large, solid, fixed, firm mass</td><td>Malignancy</td></tr>
<tr><td>Diffuse enlargement + thyrotoxicosis</td><td>Graves' &gt; toxic multinodular goitre (urgent because of the hyperthyroidism)</td></tr></table>
`},
{t:"TSH first, then radioactive iodine or ultrasound", lo:[1], y:"H", h:`
<p class="why">TSH is the only blood test the work-up needs, and its result decides which scan comes next.</p>
<ul><li><b>Biochemistry:</b> <span class="k">TSH</span>. Microbiology and hematology have no role in the work-up.</li>
<li><b>Choosing Wisely:</b> start with the least invasive test, and order only tests that will change management.</li></ul>
<div class="cmp"><div><h5>Low TSH (hyperfunction)</h5><ul><li><span class="k">Radioactive iodine (RAI) scan</span></li><li><b>Hot</b> nodule = benign → address the hyperthyroidism</li><li><b>Cold</b> nodule = indeterminate → ultrasound</li></ul></div><div><h5>Normal or high TSH</h5><ul><li><span class="k">Ultrasound</span>, scored by TI-RADS</li><li>Low risk → no follow-up</li><li>Indeterminate → FNAB or monitor</li><li>High risk → FNAB</li></ul></div></div>
<div class="case"><b>From the slides:</b> a 2 cm palpable, enlarging nodule, normal TSH, father had thyroid cancer. Next step = <b>ultrasound</b>: least invasive and cost-effective, and it decides whether to sample. Not CT (expensive, and you cannot sample with it), not needle core biopsy, not surgery, and not "re-examine in 2 months" for a growing nodule with a family history.</div>
`},
{t:"Ultrasound: ACR TI-RADS", lo:[2], y:"H", h:`
<p class="why">TI-RADS turns an ultrasound report into a number that tells you whether to aspirate, follow or leave the nodule, using size thresholds that shrink as suspicion rises.</p>
<p>Add points from five features (choose one in each, except echogenic foci, where all that apply count):</p>
<table class="tbl"><tr><th>Feature</th><th>0</th><th>1</th><th>2</th><th>3</th></tr>
<tr><td><b>Composition</b></td><td>Cystic or almost; spongiform</td><td>Mixed cystic and solid</td><td>Solid or almost</td><td></td></tr>
<tr><td><b>Echogenicity</b></td><td>Anechoic</td><td>Hyper- or isoechoic</td><td>Hypoechoic</td><td>Very hypoechoic</td></tr>
<tr><td><b>Shape</b></td><td>Wider than tall</td><td></td><td></td><td><span class="k">Taller than wide</span></td></tr>
<tr><td><b>Margin</b></td><td>Smooth; ill-defined</td><td></td><td>Lobulated or irregular</td><td><span class="k">Extra-thyroidal extension</span></td></tr>
<tr><td><b>Echogenic foci</b></td><td>None; large comet-tail</td><td>Macrocalcifications</td><td>Peripheral (rim) calcifications</td><td><span class="k">Punctate echogenic foci</span></td></tr></table>
<table class="tbl"><tr><th>Level</th><th>Points</th><th>What to do</th></tr>
<tr><td>TR1 benign</td><td>0</td><td>No FNA or follow-up</td></tr>
<tr><td>TR2 not suspicious</td><td>2</td><td>No FNA or follow-up</td></tr>
<tr><td>TR3 mildly suspicious</td><td>3</td><td>&lt; 1.5 cm nothing; 1.5-2.4 cm US at 1, 3, 5 years; <span class="k">FNA if ≥ 2.5 cm</span></td></tr>
<tr><td>TR4 moderately suspicious</td><td>4-6</td><td>&lt; 1 cm nothing; 1.0-1.4 cm US at 1, 2, 3, 5 years; <span class="k">FNA if ≥ 1.5 cm</span></td></tr>
<tr><td>TR5 highly suspicious</td><td>≥ 7</td><td>&lt; 0.5 cm nothing; 0.5-0.9 cm US yearly for 5 years; <span class="k">FNA if ≥ 1 cm</span></td></tr></table>
<p>Follow-up stops if the nodule is stable; if it grows, keep following until there is no growth over 5 years.</p>
<p class="small">The slide's chart gives no level for a total of exactly 1 point; it sits between TR1 and TR2, both of which need no FNA or follow-up.</p>
`},
{t:"Sampling: FNAB and the other biopsies", lo:[1,2], y:"M", h:`
<p class="why">Fine needle aspiration is the sampling test for the thyroid; knowing why the other biopsies are wrong here is a common question.</p>
<table class="tbl"><tr><th>Specimen type</th><th>Needle and fixative</th><th>Use</th></tr>
<tr><td><b>Fine needle aspiration biopsy (FNAB)</b>: cells</td><td>22 G or smaller (23, 25, 27); alcohol fixative</td><td>Any palpable superficial lesion (breast, thyroid, lymph node, salivary gland), or a deep one reached with imaging</td></tr>
<tr><td>Needle core biopsy: tissue</td><td>Large bore, 21 G or larger (20, 19, 18); formalin</td><td>Deeper lesions; preferred for breast cancer (shows invasion); may be preferred for lymphoma in a neck node</td></tr>
<tr><td>Punch biopsy</td><td></td><td>Skin lesions only</td></tr>
<tr><td>Incisional or excisional biopsy</td><td></td><td>More invasive and painful, needs an operating room and stitches</td></tr></table>
<ul><li>FNAB is minimally invasive, quick, inexpensive, safe and well tolerated, but needs expertise.</li>
<li><span class="k">In the neck, do FNA: safer, no tumour seeding</span>. Core needles risk seeding and hematoma.</li>
<li>The thyroid is vascular, so <b>incisional biopsy is not done</b>: surgery would be a lobectomy or thyroidectomy. FNAB comes first to stratify risk before any decision about surgery. A very ill patient also gets FNA.</li>
<li>The aspirate goes to the lab (preps, stains), a cytotechnologist screens, a pathologist interprets, and the report is posted to the chart.</li></ul>
<div class="case"><b>From the slides:</b> a 2.7 cm mildly symptomatic nodule, normal TSH, a mixed cyst with TI-RADS 2. FNA removes clear fluid, the cyst disappears and does not return: a <b>benign cyst</b>. An abscess would give pus and signs of inflammation; a cystic papillary carcinoma or adenoma would leave a solid part or grow back; lymphoma is firm and solid.</div>
`},
{t:"Bethesda reporting and risk-adapted management", lo:[2,3], y:"H", h:`
<p class="why">The Bethesda category is the pathology half of the risk equation; put it together with the TI-RADS level and the clinical picture and the next step follows.</p>
<table class="tbl"><tr><th>Bethesda category</th><th>Risk</th><th>Risk of malignancy</th></tr>
<tr><td>I Non-diagnostic</td><td>Indeterminate</td><td>5-20%</td></tr>
<tr><td><b>II Benign</b></td><td>Low</td><td><span class="k">2-7%</span></td></tr>
<tr><td>III Atypia of undetermined significance (AUS)</td><td>Indeterminate</td><td>12-30%</td></tr>
<tr><td>IV Follicular neoplasm</td><td>Indeterminate</td><td>23-34%</td></tr>
<tr><td>V Suspicious for malignancy</td><td>High</td><td>67-83%</td></tr>
<tr><td><b>VI Malignant</b></td><td>High</td><td><span class="k">97-100%</span></td></tr></table>
<p class="small">The sample reports on the next slides quote different numbers (benign 0-3%, malignant 97-99%); learn the table's ranges. The pathology deck's case uses the older term "FLUS" (follicular lesion of undetermined significance), now part of AUS (category III).</p>
<p><b>Reading a report:</b> <b>adequacy</b> (satisfactory = a good aspirate), <b>diagnosis</b> (e.g. benign follicular nodule, or positive for malignancy: papillary carcinoma), <b>observations</b> (what is seen: colloid and sheets of follicular cells; or nuclear criteria such as powdery chromatin, grooves, pseudoinclusions), then <b>correlate</b> with symptoms and the TI-RADS level. A papillary carcinoma result means surgery.</p>
<table class="tbl"><tr><th>Management</th><th>When</th></tr>
<tr><td>Clinical follow-up</td><td><span class="k">Low-risk US (TR3) + benign cytology</span></td></tr>
<tr><td>US surveillance ± repeat biopsy</td><td>Moderate-risk US (TR4) + benign cytology</td></tr>
<tr><td>Repeat biopsy</td><td>Insufficient or some indeterminate cytology; <span class="k">benign cytology but high-risk US (TR5)</span></td></tr>
<tr><td>Surgery</td><td><span class="k">Malignancy</span>; some indeterminate cytology; benign but symptomatic</td></tr></table>
<p class="small">This table, the TI-RADS follow-up intervals and calcitonin monitoring after medullary carcinoma are the only follow-up plans the slides give for objective 3.</p>
`},
{t:"Normal thyroid and the benign nodules", lo:[4], y:"M", h:`
<p class="why">Most nodules are hyperplasia or inflammation; their histology explains their function (hot or cold, hyper or hypo) and why they rarely need an operation.</p>
<p><b>Normal thyroid:</b> follicles of <b>follicular cells</b> around <b>colloid</b> (stored hormone, resorbed and broken down to T4 and T3); a few <b>parafollicular (C) cells</b> outside the follicles make calcitonin (not visible on routine stains).</p>
<table class="tbl"><tr><th></th><th>Multinodular hyperplasia (goitre)</th><th>Graves' disease</th><th>Hashimoto thyroiditis</th></tr>
<tr><td>How common</td><td>6-23% F, 1.5-5% M; sporadic or endemic (iodine deficiency)</td><td>1% of people, F:M 8:1; common cause of <b>hyperthyroidism</b></td><td>1-2%, F:M 4:1; common cause of <b>hypothyroidism</b></td></tr>
<tr><td>Mechanism</td><td>Hyperplastic nodules with different function levels; net usually <b>euthyroid</b></td><td><span class="k">Antibodies stimulate the TSH receptor</span>: more hormone and follicle-cell proliferation</td><td><span class="k">Autoimmune destruction</span>; released colloid can cause transient thyrotoxicosis</td></tr>
<tr><td>Gland</td><td>Nodules of varying size; cystic change, hemorrhage, fibrosis, calcification</td><td>Diffusely enlarged, cellular; papillary projections ± chronic inflammation</td><td>Enlarged or nodular early, later small and fibrotic</td></tr>
<tr><td>Histology</td><td>Enlarged colloid-rich follicles, uniform nuclei, <b>no atypia</b></td><td>Hyperplastic cells, <b>no atypia</b></td><td>Chronic inflammation, fibrosis, <b>Hurthle cells</b></td></tr>
<tr><td>Treatment</td><td>Surgery if symptomatic, worrisome on US or FNA, growing or disfiguring</td><td>β-blockers for symptoms, antithyroid drugs; RAI or surgery if uncontrolled or compressive</td><td>Thyroid replacement</td></tr></table>
<ul><li>Graves' also gives ophthalmopathy (25-50%) and pretibial myxedema (0.5-4%).</li>
<li><b>Hurthle cells</b> are follicular cells changed by inflammation (metaplasia): abundant pink cytoplasm and larger nuclei.</li></ul>
`},
{t:"Thyroid neoplasms and the follicular pair", lo:[4], y:"H", h:`
<p class="why">Almost all thyroid tumours come from follicular cells; the one pair FNA cannot separate (adenoma vs follicular carcinoma) is why "follicular neoplasm" on cytology leads to surgery.</p>
<table class="tbl"><tr><th>Origin</th><th>Tumour</th><th>Share</th></tr>
<tr><td rowspan="5">Follicular cell (the great majority)</td><td>Follicular adenoma (benign)</td><td></td></tr>
<tr><td><span class="k">Papillary carcinoma</span> and variants</td><td><span class="k">85-90%</span></td></tr>
<tr><td>Follicular carcinoma</td><td>5-10%</td></tr>
<tr><td>Poorly differentiated carcinoma</td><td>&lt; 5%</td></tr>
<tr><td>Anaplastic (undifferentiated) carcinoma</td><td>&lt; 5%</td></tr>
<tr><td>Parafollicular C-cell</td><td>Medullary carcinoma</td><td>2%</td></tr>
<tr><td>Other (rarer)</td><td>Lymphoma, soft tissue tumours, metastases</td><td></td></tr></table>
<p>Papillary and follicular are the <b>differentiated</b> cancers; going down the list they become less differentiated and more aggressive.</p>
<div class="cmp"><div><h5>Follicular adenoma</h5><ul><li>Benign; 3-5%, F:M 5:1, 40s-50s</li><li>US: solid, well circumscribed, homogeneous</li><li>Most <b>cold</b> (non-functioning) on RAI; some hot</li><li>Encapsulated, pushing border, <b>no capsular or vascular invasion</b>; microfollicles</li><li>RAS mutations; cured by hemithyroidectomy, no recurrence</li></ul></div><div><h5>Follicular carcinoma</h5><ul><li>Like an adenoma <b>plus</b> invasion into adjacent thyroid (focal or diffuse) and/or lymphatic or <b>angioinvasion</b></li><li>Spreads by <b>blood</b></li><li>No nuclear atypia</li><li>RAS mutations suggest it arises from adenomas</li></ul></div></div>
<div class="warn"><span class="k">Adenoma and follicular carcinoma have the same nuclei, so FNA cannot tell benign from malignant</span>: only invasion, seen on the resected nodule, decides.</div>
`},
{t:"Papillary carcinoma", lo:[4], y:"H", h:`
<p class="why">The commonest thyroid cancer, the one FNA can diagnose from its nuclei, and the one with a very good prognosis.</p>
<ul><li><span class="k">Most common primary thyroid malignancy</span>; F:M 3:1, age 40-60.</li>
<li><span class="k">Good prognosis</span> in most (93% at 10 years); often <b>multifocal</b>.</li>
<li>Spreads by <span class="k">lymphatics to locoregional nodes</span>, which may be how it first presents.</li>
<li>Diagnosis rests on <b>nuclear features</b>: enlarged, elongated, irregular contours, <b>grooves</b>, <b>clearing</b>, <b>inclusions</b>. <span class="k">These can be seen on FNA</span>.</li>
<li>The classic type has <b>papillae</b>: fibrovascular cores lined by tumour cells.</li>
<li>Molecular: BRAF mutation, RET-PTC translocation. Treatment: surgery ± RAI.</li></ul>
<div class="case"><b>From the slides:</b> asked the prognosis of a sister's papillary carcinoma after hemithyroidectomy, the right answer is "malignant, and generally a very good prognosis". It is not benign (that is an adenoma) and not aggressive (that is anaplastic), and without the report you cannot say what further treatment is needed.</div>
`},
{t:"Anaplastic and medullary carcinoma", lo:[4], y:"M", h:`
<p class="why">These are the two cancers that break the "thyroid cancer does well" rule, each for a different reason.</p>
<div class="cmp"><div><h5>Anaplastic (undifferentiated)</h5><ul><li><b>Very aggressive, often lethal</b>; a rapidly expanding neck mass in older people</li><li>A well-differentiated cancer that has progressed to undifferentiated</li><li>Sheets of malignant cells, no follicles; extends into neck soft tissue and vessels, often too far to remove</li><li>Does not respond to RAI: consider external beam radiotherapy; test BRAF (BRAF inhibitors)</li></ul></div><div><h5>Medullary</h5><ul><li>From <span class="k">calcitonin-producing parafollicular C-cells</span></li><li>Sporadic 75%; MEN 2A/2B 25%; <b>RET point mutations</b> (not translocation)</li><li>Infiltrative nests, cords, trabeculae (not papillae); <b>amyloid = calcitonin</b></li><li>Negative for thyroid (follicular) markers; frequent metastasis, poorer prognosis</li><li>Monitor <b>serum calcitonin</b> for recurrence</li></ul></div></div>
`},
{t:"Treating thyroid cancer", lo:[2,3], y:"M", h:`
<p class="why">The extent of surgery and the need for radioactive iodine are set by the cancer's risk, which is why the pathology report matters so much.</p>
<ul><li><b>Surgery</b> for established (FNA-positive) or suspected cancer &gt; 1 cm: <span class="k">hemithyroidectomy for low risk, total thyroidectomy for high risk</span>; lymph node dissection if there is nodal disease.</li>
<li><b>Postoperative RAI (I-131)</b> for well-differentiated cancers with a high risk of recurrence.</li>
<li><b>External beam radiotherapy</b> for extensive extrathyroidal extension.</li>
<li><b>Chemotherapy and kinase inhibitors</b> for some advanced cancers.</li></ul>
`},
{t:"The pathology report, recurrence risk and staging", lo:[3,4], y:"L", h:`
<p class="why">The resected nodule gives the definitive diagnosis; each reported element feeds a decision about more treatment and prognosis.</p>
<p><b>Reported:</b> tumour type; unifocal or multifocal; size; encapsulated or not; capsular invasion (focal or extensive); lymphatic and angioinvasion; extrathyroidal extension; node metastases (size of the largest, extranodal extension); margins. These decide the need for more surgery, RAI, external radiation or chemotherapy, and the risk of recurrence and prognosis.</p>
<ul><li><b>American Thyroid Association recurrence risk:</b> <b>low</b> (intrathyroidal differentiated cancer, ≤ 5 nodal micrometastases &lt; 0.2 cm), <b>intermediate</b> (aggressive histology, minor extrathyroidal extension, vascular invasion, or &gt; 5 nodes 0.2-3 cm), <b>high</b> (gross extrathyroidal extension, incomplete resection, distant metastases, or a node &gt; 3 cm).</li>
<li><b>Staging of differentiated cancer (AJCC 8th edition)</b> depends on age: under 55, stage I without distant metastasis and II with it; at 55 or over, size, nodes and gross extrathyroidal extension push it from I to IV.</li>
<li>10-year disease-specific survival: stage I 98-100%, II 85-90%, III 60-70%, IV &lt; 50%.</li></ul>
`}],
rr:["Pathway: ABCs → history and exam (cancer risk, local effects, hormonal effects) → differential (not just thyroid) → limited investigations.","Risk factors: child, male, first-degree relative, neck radiation; symptoms dysphagia, hoarseness, stridor, growth; signs firm/fixed mass, suspicious nodes.","Urgent: rapid growth, progressive dysphagia, stridor, large fixed firm mass (malignancy); diffuse goitre + thyrotoxicosis (Graves').","TSH is the only lab test; low TSH → RAI scan (hot = benign, cold → US); normal/high → US.","TI-RADS points: composition, echogenicity, shape (taller than wide 3), margin (extrathyroidal 3), foci (punctate 3); TR3 FNA ≥ 2.5 cm, TR4 ≥ 1.5 cm, TR5 ≥ 1 cm.","FNAB (22 G or smaller) for the neck: safe, no seeding; no core or incisional biopsy of the thyroid.","Bethesda II benign 2-7%; VI malignant 97-100%; TR3 + benign → clinical follow-up; benign + TR5 → repeat biopsy; malignant → surgery.","Graves' = stimulating TSH-receptor antibodies (hyper); Hashimoto = destruction with Hurthle cells (hypo); goitre = mixed nodules, euthyroid.","Papillary 85-90%, nuclear features on FNA, lymphatic spread, 93% 10-year survival; follicular = adenoma plus invasion, blood spread, FNA cannot tell them apart.","Anaplastic: rapid, lethal, no RAI response; medullary: C-cells, calcitonin, amyloid, RET, MEN 2."],
cards:[["Four risk factors for cancer in a patient with a thyroid nodule?","Child, male, family history in a first-degree relative, neck radiation exposure."],["Symptoms and signs that raise concern for thyroid cancer?","Dysphagia, hoarseness, stridor, growth; a firm and/or fixed mass and suspicious lymph nodes."],["Which blood test belongs in the thyroid nodule work-up?","TSH only; microbiology and hematology have no role."],["Next test for a nodule with a low TSH?","A radioactive iodine scan."],["What does a hot nodule on RAI scan mean?","Benign: treat the hyperthyroidism."],["First imaging for a nodule with normal or high TSH?","Ultrasound, scored with TI-RADS."],["Why is CT not the first test for a thyroid nodule?","It is expensive and you cannot sample the nodule with it."],["Which ultrasound shape scores 3 TI-RADS points?","Taller than wide."],["Which echogenic foci score 3 points?","Punctate echogenic foci."],["TI-RADS points for TR3, TR4 and TR5?","3; 4-6; 7 or more."],["Size for FNA in TR3, TR4, TR5?","≥ 2.5 cm, ≥ 1.5 cm, ≥ 1 cm."],["Do TR1 and TR2 nodules need FNA or follow-up?","No."],["Preferred biopsy for a thyroid nodule, and why?","Fine needle aspiration: safe, minimally invasive, no tumour seeding or hematoma, and it stratifies risk before surgery."],["Why is incisional biopsy not done on the thyroid?","It is a vascular organ, so surgery would be a lobectomy or thyroidectomy instead."],["A cyst drained by FNA that disappears and does not return, TI-RADS 2?","A benign cyst."],["Bethesda categories I to VI?","Non-diagnostic, benign, AUS, follicular neoplasm, suspicious for malignancy, malignant."],["Risk of malignancy for Bethesda II and VI?","2-7% and 97-100%."],["Management of TR3 + benign cytology?","Clinical follow-up."],["Management of benign cytology with a TR5 ultrasound?","Repeat biopsy."],["When does a thyroid nodule go to surgery?","Malignant cytology, some indeterminate cytology, or benign but symptomatic."],["Mechanism of Graves' disease?","Autoantibodies stimulate TSH receptors: more hormone and follicular hyperplasia."],["Mechanism and histology of Hashimoto thyroiditis?","Autoimmune destruction; chronic inflammation, fibrosis and Hurthle cells."],["Most common thyroid cancer and its share?","Papillary carcinoma, 85-90%."],["Nuclear features of papillary carcinoma?","Enlarged, elongated, irregular contours, grooves, clearing and inclusions."],["How does papillary carcinoma spread?","Lymphatics to locoregional nodes (may be the first sign)."],["10-year survival in papillary carcinoma?","About 93%; generally a very good prognosis."],["What separates follicular carcinoma from follicular adenoma?","Capsular, lymphatic or vascular invasion; the nuclei are the same, so FNA cannot tell them apart."],["Which thyroid cancer is rapidly growing, lethal and unresponsive to RAI?","Anaplastic carcinoma."],["Cell of origin and tumour marker of medullary carcinoma?","Parafollicular C-cells; calcitonin (also the amyloid in the tumour)."],["Genetics of medullary carcinoma?","RET point mutations; 25% with MEN 2A/2B."],["Extent of surgery for thyroid cancer?","Hemithyroidectomy for low risk, total thyroidectomy for high risk, plus node dissection if nodal disease."],["When is postoperative RAI given?","For well-differentiated cancers with a high risk of recurrence."]]},
{id:"r9-hnmass", title:"Approach to Head and Neck Masses", who:"Dr. Paradis", y:3, mins:70,
big:"Know what lives in the neck and what can spread to its nodes, then sort a mass by where it is (midline is a thyroid thing 90% of the time), how old the patient is and how long it has been there (rule of 7s); in an older adult a lateral neck mass is a cancer until proven otherwise, any tumour in a salivary gland comes out, and a head and neck cancer is found by asking about the unilateral, persistent symptom and the ear pain, then referring.",
los:["Determine a differential diagnosis for a neck mass and elaborate on the treatment plan for each (including the salivary glands)","List and interpret clinical signs and symptoms: a history focusing on risk factors for malignancy, time course and red flags, and a physical exam","Identify investigations used in the diagnosis of a neck mass","Compare and contrast the presentation, investigation, differential diagnosis and treatment of a neck mass in an adult versus a paediatric patient","Describe the history and physical exam for a patient presenting with a mouth lesion, and the approach to investigating it further","Describe the management plan for leukoplakia","Discuss oropharyngeal causes of dysphagia"],
secs:[
{t:"What lives in the neck, and the normal lumps", lo:[1], y:"L", h:`
<p class="small">These notes come from the lecture's text only (it was supplied without slide images), and one of its 108 pages could not be read; objectives 6 and 7 (leukoplakia management, oropharyngeal causes of dysphagia) have no teaching text in what was supplied, beyond leukoplakia being listed as premalignant.</p>
<p class="why">The whole approach rests on two questions: what normally lives in the neck, and what can spread to its nodes.</p>
<ul><li>The <b>triangles of the neck</b> and the <b>lymphatic drainage</b> (over 300 lymph nodes in the head and neck) are the map (see the Anatomy of the Neck module).</li>
<li>What lives in the neck: skin, air passages, food passages, salivary glands, thyroid and parathyroids, nerves, arteries and veins, muscles and fascia, lymphatics, and congenital remnants.</li></ul>
<p><b>The "normal" neck mass</b>: structures a patient (or student) may feel and mistake for a lump:</p>
<ol class="steps"><li>Submandibular gland</li><li>Transverse process of C2</li><li>Carotid bulb</li><li>Sternocleidomastoid muscle</li><li>Hyoid bone</li><li>Cervical rib</li></ol>
`},
{t:"Midline or lateral, age and the rule of 7s", lo:[1,2,4], y:"H", h:`
<p class="why">Three quick facts (where it is, how old the patient is, how long it has been there) narrow the differential before you touch the patient, and they are the most-tested idea in this lecture.</p>
<p><b>Differential (KITTENS):</b> <b>K</b> congenital, <b>I</b> infectious, <b>T</b>oxins and <b>T</b>rauma (hematoma), <b>E</b>ndocrine, <b>N</b>eoplasm, <b>S</b>ystemic.</p>
<div class="cmp"><div><h5>Midline (ish)</h5><ul><li><span class="k">A "thyroid thing" 90% of the time</span>: thyroid goitre, thyroid tumour, <b>thyroglossal duct cyst</b></li><li>The other 10%: lymph node, <b>dermoid cyst</b>, <b>lymphatic malformation</b>, a superficial mass, rare things</li></ul></div><div><h5>Lateral</h5><ul><li>Sorted by time course and age (below)</li><li>Congenital: branchial cleft cyst (also thyroglossal duct cyst, lymphatic malformation; taught in Paediatric Neck Masses)</li><li>Infectious: lymph nodes</li><li>Neoplastic: the 80% rule</li></ul></div></div>
<table class="tbl"><tr><th>Rule of 7s (duration)</th><th>Think</th></tr>
<tr><td><span class="k">7 days</span></td><td>Infection</td></tr>
<tr><td><span class="k">7 weeks to 7 months</span></td><td>Neoplasm</td></tr>
<tr><td><span class="k">7 years</span></td><td>Congenital</td></tr></table>
<p><b>Age rule:</b> <span class="k">younger (&lt; 16) = more likely congenital; older (&gt; 40) = more likely neoplastic</span>.</p>
<p><b>Infection and nodes:</b> a node may <b>react to</b> a regional or systemic infection (reactive node, doing its job), or the node itself may become infected (<b>suppurative lymphadenitis</b>: viral, bacterial or mycobacterial).</p>
<div class="box"><b>The 80% rule</b> for a lateral mass: 80% are neoplastic, 80% of those are malignant, 80% of those are metastatic to cervical nodes, and 80% of those have a primary above the clavicles (a head and neck primary).<br><span class="k">Age rule + 80% rule: in an elderly patient, a lateral neck mass is a cancer until proven otherwise.</span></div>
`},
{t:"History, examination and investigations", lo:[2,3], y:"M", h:`
<p class="why">The history looks for the time course and the cancer risk; the exam's main job is to look for a primary tumour that may have seeded the node.</p>
<div class="cmp"><div><h5>History</h5><ul><li>Character: onset, duration, growth, pain</li><li>Recent head and neck infections</li><li>Exposures: pets and animals, travel, TB</li><li><b>Malignancy risk:</b> skin cancer, smoking and alcohol, radiation therapy, family history of cancer, immunodeficiency</li><li>Age</li></ul></div><div><h5>Physical exam</h5><ul><li>The mass: size, mobility, tenderness, fluctuance; firm, soft or compressible; solitary or generalised lymphadenopathy; overlying skin</li><li><span class="k">Look for a primary</span>: nasal cavity, nasopharynx, oral cavity, oropharynx (base of tongue, tonsillar fossa), ear canal, skin and scalp, thyroid and salivary glands; palpate where you can</li><li>Cervical node exam; refer to Otolaryngology for the parts you cannot see (nasal endoscopy)</li></ul></div></div>
<table class="tbl"><tr><th>Investigation</th><th>For</th></tr>
<tr><td>Labs: CBC with differential, monospot, serology by exposure</td><td>Infectious causes</td></tr>
<tr><td><b>Ultrasound</b></td><td>Cystic masses, lymph nodes</td></tr>
<tr><td><b>Fine needle aspiration</b></td><td>Fluid for culture and sensitivity (infection?); cytology (malignancy?)</td></tr>
<tr><td>CT or MRI of the neck</td><td>Abscess, tumour, vascular lesion, congenital lesion, node involvement</td></tr>
<tr><td>Open neck biopsy</td><td>Persistent lymphadenopathy and/or high suspicion of malignancy with <b>no obvious primary</b></td></tr>
<tr><td>Panendoscopy</td><td>A direct look under anaesthesia for the primary (oropharynx, larynx, esophagus, trachea and bronchi)</td></tr></table>
`},
{t:"Salivary glands: basics and functional problems", lo:[1], y:"M", h:`
<p class="why">Salivary disorders come in only four kinds (functional problems, stones, infections, tumours), and the gland's anatomy explains several of their quirks.</p>
<ul><li>The glands develop in week 6 from oral ectoderm; the submandibular gland encapsulates early, the parotid late, so the <span class="k">parotid contains lymph nodes</span>.</li>
<li><b>Major:</b> parotid (Stenson's duct), submandibular, sublingual (and lacrimal). <b>Minor:</b> 600-1000 scattered through the upper aerodigestive tract.</li>
<li>About <b>1.5 L of saliva a day</b>, 99.5% water with salts, organic compounds and enzymes; <b>parasympathetic</b> innervation. Functions: lubrication, digestion, protection (IgA, lysozymes, lactoferrin), taste.</li></ul>
<p class="small">The slide names the submandibular duct "Warthin's duct"; it is Wharton's duct (as in the Integrative Upper Respiratory and GI module). Warthin is the tumour.</p>
<table class="tbl"><tr><th>Functional problem</th><th>Notes</th></tr>
<tr><td>Hypersecretion</td><td>Almost never</td></tr>
<tr><td>Drooling</td><td>Common with poor oral-motor coordination</td></tr>
<tr><td><b>Dry mouth</b> (very common)</td><td>Drugs (β-blockers, chemotherapy, psychotropics), diseases (<b>Sjogren's</b>), dehydration, stress or anxiety, radiation therapy</td></tr></table>
<p>Treatment: address the underlying cause.</p>
`},
{t:"Stones and acute sialadenitis", lo:[1], y:"H", h:`
<p class="why">Both start with stagnant saliva, and both are treated mostly by getting saliva flowing again; the question is usually which one, and what not to do.</p>
<div class="cmp"><div><h5>Stones (sialolithiasis)</h5><ul><li><span class="k">Submandibular gland most common</span></li><li>Thicker saliva → ductal injury and inflammation → stagnation → salts precipitate → obstruction</li><li><span class="k">Pain and swelling, worse with meals (salivary colic)</span></li></ul></div><div><h5>Acute sialadenitis (infection)</h5><ul><li>Stasis or obstruction + <b>retrograde</b> spread of organisms</li><li>Bacteria: <b>S. aureus</b> (most), strep viridans, H. influenzae, E. coli; viruses: HIV, mumps, coxsackie, influenza</li><li>Risks: <span class="k">dehydration</span>, after surgery, radiation or chemotherapy, Sjogren's</li></ul></div></div>
<table class="tbl"><tr><th></th><th>Stones</th><th>Acute sialadenitis</th></tr>
<tr><td>Findings</td><td>Often palpable; multiple stones possible</td><td>Rapid painful swelling, induration, warmth, <span class="k">pus at the duct opening</span>, exquisitely tender, in the shape of the gland; often fever and systemic symptoms; 25% bilateral</td></tr>
<tr><td>Tests</td><td>Sialography (X-ray): <span class="k">90% of submandibular stones radiopaque, 90% of parotid stones radiolucent</span>; ultrasound, CT, rarely sialendoscopy</td><td>Clinical</td></tr>
<tr><td>Complications</td><td>Fistula, acute suppurative sialadenitis, ductal stricture</td><td>Fistula, abscess (parotid abscess), deep neck space infection</td></tr>
<tr><td>Treatment</td><td>Gland massage, bimanual expression of the stone, <b>hydration</b>, sialagogues, antibiotics if infected; surgery (sialendoscopy, transoral excision, gland excision)</td><td><span class="k">Gland massage, warm compresses, hydration, sialagogues, antibiotics</span> (may need IV); no better in 3 days → look for complications</td></tr></table>
<p class="small">Sjogren's syndrome: autoimmune lymphocytic infiltration that destroys exocrine glands. The slides recommend warm compresses for infection and do not mention compresses for stones.</p>
`},
{t:"Salivary gland tumours", lo:[1], y:"H", h:`
<p class="why">One rule covers management (a mass in a salivary gland comes out), and one counter-intuitive rule covers risk (the smaller the gland, the likelier the cancer).</p>
<table class="tbl"><tr><th>Gland</th><th>Share of salivary tumours</th><th>Malignant</th></tr>
<tr><td>Parotid</td><td><span class="k">&gt; 80%</span></td><td>25%</td></tr>
<tr><td>Submandibular</td><td>15%</td><td>50%</td></tr>
<tr><td>Other (sublingual, minor)</td><td>&lt; 5%</td><td>75%</td></tr></table>
<p><span class="k">The smaller the gland, the greater the chance of cancer.</span> Risk factor: radiation (latency 7-30 years). <span class="k">Not associated with smoking or alcohol, except Warthin's tumour.</span></p>
<div class="cmp"><div><h5>Benign parotid mass</h5><ul><li>Neoplasms: <b>pleomorphic adenoma</b>, <b>Warthin's tumour</b>, other adenomas</li><li>Non-neoplastic: first branchial cleft cyst, salivary cysts, inflammatory</li></ul></div><div><h5>Malignant</h5><ul><li>Primary: high or low grade</li><li>Secondary: <b>never forget skin cancer</b> (spread to parotid nodes); lymphoma</li><li>Minor salivary gland tumours in the oral cavity and lip</li></ul></div></div>
<p><b>Presentation:</b> usually a <b>painless lump</b>. Worrisome: abnormal growth, <span class="k">facial nerve weakness</span>, pain, overlying skin changes, a hard fixed mass, neck nodes.</p>
<p><b>Approach:</b> complete history and exam including the <b>skin</b> (skin cancer) and the <b>facial nerve</b>; ultrasound, CT, fine needle biopsy (by Otolaryngology).</p>
<div class="box"><b>Management:</b> <span class="k">a mass arising in a salivary gland is removed surgically, even if benign</span> (continued growth, symptoms, risk of malignant change); excision is both diagnostic and therapeutic. Goals: complete resection and <b>preservation of the facial nerve</b>. Cancers usually need post-op radiation. <b>Superficial parotidectomy</b> removes the gland superficial to the facial nerve; <b>total</b> removes it on both sides of the nerve.</div>
`},
{t:"Head and neck cancer: types, HPV and risk factors", lo:[5], y:"H", h:`
<p class="why">HPV has changed who gets oropharyngeal cancer: a young, healthy non-smoker can have it, and does better than the classic patient.</p>
<ul><li><b>Skin cancers:</b> most occur in the head and neck; non-melanoma skin cancer is the most common cancer (1 in 6 Canadians); about 7,200 melanomas a year, rising 2% a year. Early detection and treatment are key, including the node metastasis years after a removed skin cancer.</li>
<li><b>Squamous cell carcinoma (SCC):</b> an aggressive malignancy of the <b>mucosal lining of the upper aerodigestive tract</b> (nose, sinuses, oral cavity, pharynx, larynx, esophagus, ear). Worldwide the 5th most common; oral cavity cancer is the commonest malignancy in men in India, nasopharyngeal carcinoma common in Southeast Asia (20-30 per 100,000).</li></ul>
<p><b>HPV:</b> a DNA virus of human epithelia. Benign types <b>6, 11</b> (papillomas, warts); oncogenic <b>16, 18, 31, 33, 35</b> (cervical, anorectal, head and neck). <span class="k">Type 16 causes about 90% of HPV-positive head and neck SCC</span>, and <span class="k">tonsil and base of tongue are the commonest sites</span>.</p>
<table class="tbl"><tr><th>HPV-negative</th><th>HPV-positive</th></tr>
<tr><td>Older, poorer health, poor oral hygiene, less educated</td><td><span class="k">Younger, good health</span>, better educated, higher socioeconomic status</td></tr>
<tr><td>Smoker, drinker</td><td><span class="k">Non-smokers, non-drinkers</span>; more sexual partners</td></tr>
<tr><td>Advanced T stage, poor prognosis</td><td>Lower T stage, <span class="k">good prognosis</span></td></tr></table>
<p><b>Risk factors for head and neck cancer:</b> smoking (and other tobacco), alcohol, sun (skin), HPV, previous cancers (including skin cancer removal), radiation, family history, wood dust and heavy metals (sinonasal), immunosuppression.</p>
<p>Head and neck cancer patients have the <b>poorest health-related quality of life</b> of all cancer patients (talking, eating, breathing, appearance; nearby brain and major vessels), so <b>early detection is key</b>.</p>
`},
{t:"Red-flag symptoms by site and the examination", lo:[2,5], y:"H", h:`
<p class="why">Most of these symptoms are common and many sites cannot be seen without a scope, so the clue is persistence, one-sidedness and referred ear pain.</p>
<table class="tbl"><tr><th>Site</th><th>Ask about</th></tr>
<tr><td>Ear</td><td><span class="k">Persistent otalgia with a normal ear exam (referred pain)</span>; persistent otitis media with effusion; hearing loss, aural fullness, pulsatile tinnitus</td></tr>
<tr><td>Nose, sinuses, nasopharynx</td><td>Recurrent epistaxis, <b>unilateral</b> nasal obstruction, persistent rhinorrhea or sinusitis</td></tr>
<tr><td>Mouth and pharynx</td><td><span class="k">Sore throat &gt; 3 weeks</span>, odynophagia, dysphagia, trismus, non-healing ulcers, halitosis, numb teeth, hemoptysis</td></tr>
<tr><td>Larynx</td><td><span class="k">Hoarseness and throat pain &gt; 3 weeks</span>; difficulty breathing, stridor</td></tr>
<tr><td>Neck</td><td>Character and duration of a neck mass</td></tr>
<tr><td>Nerves</td><td>Facial nerve, asymmetry, diplopia, cranial nerve palsies, mental status change</td></tr>
<tr><td>Constitutional</td><td>Unintentional <b>weight loss</b>, bone pain, malaise, anorexia, night sweats</td></tr></table>
<table class="tbl"><tr><th>Subsite</th><th>Presentation and exam</th></tr>
<tr><td><b>Oral cavity</b> ("say AAAHHH": the key exam)</td><td>White patch (<b>leukoplakia</b>), red patch (<b>erythroplasia</b>), both <b>premalignant</b>; ulcer; pain; denture or tooth problems. Advanced disease can reach jaw bone and skin.</td></tr>
<tr><td><b>Oropharynx</b> (tonsil, base of tongue, soft palate, posterior wall)</td><td>Neck mass, dysphagia, odynophagia; <span class="k">always ask about ear pain (referred otalgia)</span></td></tr>
<tr><td>Larynx and laryngopharynx</td><td>Listen for hoarseness and stridor</td></tr>
<tr><td>Nasopharynx</td><td>Not visible without a scope</td></tr></table>
<div class="box"><b>Fundamentals:</b> a good history, ask about ear pain, <span class="k">beware the unilateral symptom</span>; then <b>look</b> (say AHHH), <b>listen</b> (for stridor), <b>feel</b> (don't forget the neck nodes).</div>
`},
{t:"When to refer, the specialist work-up and treatment", lo:[3,5], y:"M", h:`
<p class="why">A family doctor's job is to recognise the pattern and refer; the scopes, biopsies and staging scans happen in the otolaryngology clinic.</p>
<ul><li><b>The "no brainer":</b> an obvious lesion needs <b>no investigations before referral</b>.</li>
<li><b>"3 strikes and you're out":</b> <span class="k">risk factors + a positive symptom + a positive finding = refer</span>.</li></ul>
<table class="tbl"><tr><th>The otolaryngologist will</th><th></th></tr>
<tr><td>In clinic</td><td>Complete history and exam, <b>flexible endoscopy</b>, FNAB, tissue biopsy if accessible</td></tr>
<tr><td>Investigations</td><td>CT or MRI of head and neck, <b>CT chest</b>, examination under anaesthesia</td></tr></table>
<p><b>Treatment</b> aims at the best oncologic cure combined with the best function, planned by a <b>multidisciplinary</b> team (surgery, radiation oncology, medical oncology). It depends on site and stage:</p>
<div class="cmp"><div><h5>By stage</h5><ul><li><span class="k">Early: single modality</span> (surgery or radiation)</li><li><span class="k">Advanced: multimodality</span> (surgery + radiation, or chemotherapy + radiation)</li></ul></div><div><h5>By site</h5><ul><li>Oral cavity: surgery ± post-op radiation</li><li>Oropharynx: radiation with chemotherapy</li><li>Larynx: radiation (advanced: surgery and radiation)</li><li>Neck nodes: surgery and/or radiation</li></ul></div></div>
`}],
rr:["What lives in the neck + what spreads to its nodes (over 300 in the head and neck) = the approach.","Normal lumps: submandibular gland, C2 transverse process, carotid bulb, SCM, hyoid, cervical rib.","KITTENS: congenital, infectious, toxins/trauma, endocrine, neoplasm, systemic.","Midline = thyroid 90% (goitre, tumour, thyroglossal duct cyst); other 10% node, dermoid, lymphatic malformation.","Rule of 7s: 7 days infection, 7 weeks-7 months neoplasm, 7 years congenital; age < 16 congenital, > 40 neoplastic.","80% rule (neoplastic, malignant, metastatic, H&N primary): an elderly lateral neck mass is cancer until proven otherwise.","Stones: submandibular, colic with meals, 90% submandibular radiopaque / parotid radiolucent; sialadenitis: S. aureus, dehydration, pus at the duct, massage + warm compresses + hydration + sialagogues + antibiotics.","Salivary tumours > 80% parotid; malignant 25% parotid, 50% submandibular, 75% minor; all removed surgically, preserve CN VII.","HPV-16 → ~90% of HPV+ HNSCC, tonsil and base of tongue; HPV+ = younger, healthy non-smokers, better prognosis.","Red flags: unilateral, > 3 weeks, referred otalgia, weight loss; 3 strikes (risk, symptom, finding) → refer; early disease single modality, advanced multimodality."],
cards:[["Name the 'normal' neck masses.","Submandibular gland, transverse process of C2, carotid bulb, sternocleidomastoid, hyoid bone, cervical rib."],["KITTENS stands for?","Congenital, infectious, toxins/trauma, endocrine, neoplasm, systemic."],["Most common cause of a midline neck mass?","A thyroid problem (90%): goitre, tumour or thyroglossal duct cyst."],["Rule of 7s?","7 days = infection; 7 weeks to 7 months = neoplasm; 7 years = congenital."],["The age rule for neck masses?","Under 16 more likely congenital; over 40 more likely neoplastic."],["The 80% rule for lateral neck masses?","80% neoplastic, 80% of those malignant, 80% of those metastatic, 80% of those from a head and neck primary."],["An 80-year-old with a lateral neck mass for 3 months: most likely cause?","A malignant neoplasm (cancer until proven otherwise)."],["When is an open neck biopsy used?","Persistent lymphadenopathy and/or high suspicion of malignancy with no obvious primary."],["Which gland most often forms stones?","The submandibular gland."],["Classic symptom of a salivary stone?","Pain and swelling worse with meals (salivary colic)."],["Are salivary stones radiopaque?","90% of submandibular stones are radiopaque; 90% of parotid stones are radiolucent."],["Most common bacterium in acute sialadenitis?","Staphylococcus aureus."],["Risk factors for acute sialadenitis?","Dehydration, after surgery, radiation or chemotherapy, Sjogren's syndrome."],["Exam findings of acute parotitis?","Warm, tender, diffusely enlarged gland with pus at Stenson's duct; often fever."],["Treatment of bacterial sialadenitis?","Gland massage, warm compresses, hydration, sialagogues and antibiotics; reassess for complications if not better in 3 days."],["Where do most salivary tumours arise?","Parotid (over 80%)."],["Chance a tumour is malignant in parotid, submandibular, minor glands?","25%, 50%, 75%: the smaller the gland, the greater the chance of cancer."],["Which salivary tumour is linked to smoking?","Warthin's tumour (salivary tumours otherwise are not linked to smoking or alcohol)."],["Two common benign parotid neoplasms?","Pleomorphic adenoma and Warthin's tumour."],["Worrisome features of a salivary gland mass?","Abnormal growth, facial nerve weakness, pain, skin changes, a hard fixed mass, neck nodes."],["Management of a benign parotid tumour?","Surgical excision (growth, symptoms, risk of malignant change), preserving the facial nerve."],["Which HPV type causes most HPV-positive head and neck cancer, and where?","HPV-16 (about 90%); tonsil and base of tongue."],["Profile and prognosis of HPV-positive oropharyngeal cancer?","Younger, healthy, non-smoking and non-drinking; lower T stage and good prognosis."],["Main risk factors for head and neck cancer?","Smoking, alcohol, sun, HPV, previous cancer, radiation, family history, wood dust/heavy metals, immunosuppression."],["Why ask about ear pain in a suspected head and neck cancer?","Oropharyngeal (and other) cancers cause referred otalgia with a normal ear exam."],["How long must hoarseness or sore throat last to be a red flag?","More than 3 weeks."],["Premalignant oral patches?","Leukoplakia (white) and erythroplasia (red)."],["The '3 strikes' for referral?","Risk factors, a positive symptom and a positive finding."],["Treatment of early vs advanced head and neck cancer?","Early: single modality (surgery or radiation). Advanced: surgery + radiation or chemotherapy + radiation."],["First-line treatment of oropharyngeal cancer?","Radiation with chemotherapy."]]}
]}
]});

// Week 9 (second half) · neck infections; children's neck masses and airway
BK.weeks.find(w=>w.n===9).groups.push(
{name:"3 · Neck infections", lectures:[
{id:"r9-neckinf", title:"Neck Infections: Microbiology, Systemic Features and Therapy", who:"Dr. Devlin", y:2, mins:20,
big:"Most neck infections are caused by the patient's own mouth flora (streptococci plus oral anaerobes), so a deep neck infection is found on CT, drained, and covered with ceftriaxone plus metronidazole (Flagyl), adding vancomycin for MRSA risk and piperacillin-tazobactam for pseudomonal risk; two named infections not to miss are Lemierre's syndrome (Fusobacterium thrombophlebitis of the internal jugular vein) and rhinocerebral mucormycosis (an angio-invasive mold in diabetics and the immunocompromised).",
los:["Recall the normal flora of the skin and oropharynx","Familiarize self with bacteria which can cause sinusitis/otitis media","Understand mechanism of development of neck space infections","Choose empiric therapy for a patient with neck space infection","Familiarize self with Lemierre's Syndrome","Familiarize self with Mucormycosis"],
secs:[
{t:"Who lives where: skin and oral flora", lo:[1], y:"M", h:`
<p class="why">Every empiric antibiotic choice in this lecture starts from one question: which bugs normally live at the site the infection came from?</p>
<div class="cmp"><div><h5>Skin (cause soft tissue infection)</h5><ul><li><span class="k">Staphylococcus aureus</span> (MSSA and MRSA)</li><li><span class="k">Group A Streptococcus</span></li></ul></div><div><h5>Normal oral flora</h5><ul><li>Streptococcal species: <b>viridans group streptococci</b> (the ones that cause infective endocarditis), <i>Streptococcus anginosus</i></li><li><b>Oral anaerobes:</b> Peptostreptococcus (Finegoldia, Gram positive), <b>Fusobacterium</b> (Gram negative), Parvimonas micra (Gram positive), many others</li><li>Occasionally yeast</li></ul></div></div>
<p><b>A two-axis map</b> helps (aerobe vs anaerobe, Gram positive vs Gram negative):</p>
<table class="tbl"><tr><th></th><th>Gram positive</th><th>Gram negative</th></tr>
<tr><td><b>Aerobes</b></td><td>MRSA, <i>S. aureus</i>, viridans group strep, <i>S. pyogenes</i> (mouth and skin)</td><td><i>E. coli</i>, Klebsiella, Proteus (consider drug resistance); Pseudomonas</td></tr>
<tr><td><b>Anaerobes</b></td><td>Peptostreptococcus (mouth); Clostridium/Clostridioides</td><td>Fusobacterium, Prevotella (mouth); <i>B. fragilis</i> (lower GI tract)</td></tr></table>
<p>The <span class="k">mouth's organisms cluster on the left and lower part of the map</span> (streptococci and oral anaerobes); Gram negative aerobes and <i>B. fragilis</i> are usually lower GI organisms.</p>
<p class="small">The slide's Gram positive flow chart (from the microbiology unit) is a recap: Staphylococcus (clusters, catalase positive; coagulase positive = <i>S. aureus</i>), Streptococcus (chains) sorted by hemolysis (β: Lancefield groups A, B, C, G; α: viridans group and <i>S. pneumoniae</i>; γ: enterococci), and Gram positive bacilli (Listeria, Bacillus, Corynebacterium; anaerobic Clostridium; branching Actinomyces, Nocardia).</p>
`},
{t:"Ear, sinus and throat infections and their organisms", lo:[2], y:"M", h:`
<p class="why">These are the common infections that seed the deep neck spaces, and each has a short, testable organism list.</p>
<table class="tbl"><tr><th>Infection</th><th>Organisms</th></tr>
<tr><td><b>Otitis externa</b></td><td><span class="k">Pseudomonas</span> (the severe, invasive form is malignant otitis externa)</td></tr>
<tr><td><b>Bacterial sinusitis / otitis media</b> ("pneumonia of the face")</td><td><span class="k"><i>Streptococcus pneumoniae</i>, <i>H. influenzae</i>, <i>Moraxella catarrhalis</i></span>, <i>S. aureus</i></td></tr>
<tr><td><b>Pharyngitis, bacterial</b></td><td>Group A Streptococcus (also groups C and G); less often gonorrhea, chlamydia, Fusobacterium, <i>Arcanobacterium haemolyticum</i></td></tr>
<tr><td><b>Pharyngitis, viral</b></td><td>URTI viruses: rhinovirus, coronavirus, influenza, parainfluenza; EBV, CMV</td></tr>
<tr><td><b>Periodontal disease, tooth abscess</b></td><td>Oral bacteria</td></tr></table>
<p>Sinusitis and otitis media share pneumonia's organisms because the <b>sinuses, middle ear (by the Eustachian tube), nasopharynx, oropharynx and tracheobronchial tree are one continuous, colonized mucosal surface</b>.</p>
<p><b>No longer common, thanks to vaccines:</b></p>
<ul><li><b>Epiglottitis:</b> <span class="k"><i>Haemophilus influenzae</i> type B</span>.</li>
<li><b>Diphtheria:</b> <i>Corynebacterium diphtheriae</i> (Gram positive bacillus): <b>grey membranes on the pharynx</b> that cause respiratory compromise, and a toxin-mediated <b>myocarditis</b>. Cases still occur in Canada in travellers from endemic countries and people who are not fully immunized.</li></ul>
<p class="small">"Neck infections" here excludes skin infections (cellulitis, erysipelas, impetigo) and lymphadenopathy, which can be infectious.</p>
`},
{t:"Deep neck space infections: where they come from", lo:[3], y:"M", h:`
<p class="why">Knowing the source tells you the organisms, and the organisms tell you the antibiotics.</p>
<p>Deep neck space infections <span class="k">arise from a focus of (bacterial) infection</span>: the <b>teeth, tonsils, parotid gland, deep cervical lymph nodes, middle ear or sinuses</b>.</p>
<ul><li>Typical path: an <b>odontogenic infection</b> (an abscessed tooth) → uncontrolled inflammation that spreads into the neck spaces. Ask for a <b>dentistry consult</b>.</li>
<li>The other classic patient: a <b>person who injects drugs</b> (skin organisms, including MRSA).</li></ul>
<p><b>Workup and source control:</b></p>
<ol class="steps"><li><span class="k">CT is the imaging modality of choice.</span></li>
<li>Treat the <span class="k">focus of infection by incision and drainage</span>.</li>
<li>Start systemic antimicrobial therapy (next section); steroids are a "?" on the slides.</li></ol>
`},
{t:"Empiric antibiotics for a deep neck infection", lo:[4], y:"H", h:`
<p class="why">"Which regimen for this patient?" is the question this lecture is built to answer, and it comes down to two yes/no questions.</p>
<p>Usually you are dealing with <b>oral flora</b> (streptococci and oral anaerobes), unless the infection started in the skin or soft tissue.</p>
<div class="tree"><ol class="steps"><li><b>Everyone:</b> <span class="k">ceftriaxone + metronidazole (Flagyl)</span>, plus <b>drainage</b> (± steroids).</li>
<li><b>MRSA risk factors</b> (MRSA colonized, or a person who injects drugs)? <span class="k">Add vancomycin</span>: vancomycin + ceftriaxone + Flagyl.</li>
<li><b>Immunocompromised, or a health-care associated infection?</b> Needs pseudomonal coverage: <span class="k">piperacillin-tazobactam</span> in place of ceftriaxone + Flagyl.</li></ol></div>
<table class="tbl"><tr><th>Likely source</th><th>Regimen (slide 13)</th></tr>
<tr><td>Oral or pharyngeal</td><td>Ceftriaxone / Flagyl (or pip-tazo)</td></tr>
<tr><td>Sinus (sino-genic)</td><td>Ceftriaxone (± Flagyl)</td></tr>
<tr><td>External, from the skin</td><td>If MRSA risk factors: vancomycin</td></tr></table>
<p><b>Why each drug</b> (from the slide's coverage map):</p>
<ul><li><b>Ceftriaxone</b> (3rd generation cephalosporin): aerobic streptococci, <i>S. aureus</i> (not MRSA) and Gram negative aerobes like <i>E. coli</i>; <b>not</b> anaerobes, Pseudomonas or MRSA.</li>
<li><b>Metronidazole (Flagyl):</b> the anaerobes (Peptostreptococcus, Fusobacterium, <i>B. fragilis</i>).</li>
<li><b>Vancomycin:</b> Gram positives including <b>MRSA</b> (oral options for MRSA: TMP/SMX, clindamycin).</li>
<li><b>Piperacillin-tazobactam</b> and the carbapenems (meropenem, imipenem): broad, including <b>Pseudomonas</b> and anaerobes.</li>
<li>Others on the map: cefazolin/cloxacillin (anti-staphylococcal), penicillin and amoxicillin, amoxicillin-clavulanic acid (an <b>oral</b> option that covers oral anaerobes), aminoglycosides (Gram negatives; also used as a synergistic agent in some Gram positive infections).</li></ul>
<p class="small">The lecturer warns to "beware of UpToDate" for these regimens; follow the two-question rule above.</p>
`},
{t:"Lemierre's syndrome and other named infections", lo:[5], y:"H", h:`
<p class="why">Lemierre's is the named neck infection that kills young, previously well people after a sore throat; recognising the story is the whole skill.</p>
<p><b>Lemierre's syndrome</b> = <span class="k">infectious thrombophlebitis of the internal jugular vein</span>, classically caused by the oral anaerobe <span class="k"><i>Fusobacterium necrophorum</i></span>.</p>
<div class="case"><b>Typical story:</b> pharyngitis, then <b>less than a week later</b> fever, chills and rigors, and the patient looks toxic.</div>
<div class="cmp"><div><h5>Symptoms and signs</h5><ul><li><span class="k">Fever and rigors (despite antibiotics)</span></li><li>Neck pain and systemically unwell (septic)</li><li>Respiratory distress</li><li><b>Induration along the IJ vein</b></li></ul></div><div><h5>Diagnosis and treatment</h5><ul><li><b>CT head and neck with contrast</b></li><li><span class="k">Ceftriaxone + Flagyl</span></li><li>Drain any local abscesses</li><li>? anticoagulation</li></ul></div></div>
<p><b>Complications:</b> <b>septic emboli</b> (the infected clot sits in a vein draining to the right heart, so they go to the lungs) and intravascular abscess.</p>
<div class="warn"><b>Anaerobes are hard to culture</b>, so they may not grow. If Fusobacterium (or a similar anaerobe) does grow from a blood culture, it is significant: do not ignore it.</div>
<p><b>Other historical/named syndromes</b> on the slide (named only, not taught): <b>Bezold's abscess</b> (from the mastoid), <b>Quinsy</b> (peritonsillar abscess), <b>Ludwig's angina</b> (floor of the mouth), <b>Vincent's angina</b> (necrotizing gum and throat infection).</p>
<p class="small">The slides list these four by name only; the words in brackets are brief identifiers, not lecture content.</p>
`},
{t:"Fungi in the mouth, sinuses and neck: a recap", lo:[6], y:"L", h:`
<p class="why">Places mucormycosis among the fungi you already know, so you can tell it from the common, mild ones.</p>
<table class="tbl"><tr><th>Yeasts</th><th>Dimorphic</th><th>Molds ("filamentous fungi")</th></tr>
<tr><td>Candida, Cryptococcus</td><td>Histoplasmosis, blastomycosis, coccidioidomycosis</td><td>Aspergillus, <b>Mucormycoses</b></td></tr></table>
<ul><li><b>Oral thrush:</b> oncology and HIV patients.</li>
<li><b>Acute invasive fungal sinusitis:</b> Aspergillus, in immunocompromised patients.</li></ul>
<p><b>Antifungal classes:</b> <b>azoles</b> (fluconazole, voriconazole, itraconazole); <b>echinocandins</b>, the "-fungins" (caspofungin); <b>polyenes</b> (amphotericin, liposomal amphotericin).</p>
<p><b>Amphotericin B</b> ("amphoterrible", for its toxicity) <b>binds ergosterol</b> in the fungal cell membrane and forms pores, so ions such as K+ leak out rapidly and the cell dies.</p>
`},
{t:"Rhinocerebral mucormycosis", lo:[6], y:"H", h:`
<p class="why">A rare infection with very high mortality that moves in hours to days; it is only caught if you think of it in the right patient.</p>
<p><b>The organism:</b> an <span class="k">aseptate mold</span>, ubiquitous (especially in decaying plant matter, which releases spores). Agents: <i>Mucor</i>, <i>Rhizopus</i>, <i>Rhizomucor</i>, <i>Absidia</i>. Called "plate lifters" (they grow fast in the lab); <span class="k">angio-invasive</span>, so it invades vessels and the tissue dies.</p>
<div class="cmp"><div><h5>At-risk patients</h5><ul><li><span class="k">Severe immune compromise</span> (leukemia)</li><li><span class="k">Diabetes, especially ketoacidosis</span>: some strains (Rhizopus) have ketone reductase and like a ketone-rich, acidic environment</li><li>Steroid use</li><li>Iron chelator: <b>deferoxamine</b></li></ul></div><div><h5>Presentation</h5><ul><li><b>Rapid evolution</b> of fever, sinus pain, headache and nasal discharge</li><li>The slide shows a black necrotic area on the hard palate</li><li>Needs a <b>high index of suspicion</b> in the right patient</li></ul></div></div>
<div class="warn"><b>Aggressive management:</b> <span class="k">surgical debridement + liposomal amphotericin</span>. Mortality is very high. Ceftriaxone + Flagyl (the bacterial regimen) does nothing here.</div>
`}],
rr:["Skin flora: S. aureus (MSSA, MRSA) and group A strep; oral flora: streptococci (viridans group, S. anginosus) and oral anaerobes (Peptostreptococcus, Fusobacterium, Parvimonas), occasionally yeast.","Otitis externa: Pseudomonas; sinusitis and otitis media: S. pneumoniae, H. influenzae, Moraxella catarrhalis, S. aureus.","Pharyngitis: group A strep (C, G) or URTI viruses, EBV, CMV; epiglottitis (Hib) and diphtheria (grey membrane, myocarditis) are rare thanks to vaccines.","Deep neck infections come from teeth, tonsils, parotid, deep cervical nodes, middle ear or sinuses, or injection drug use.","CT is the imaging of choice; incision and drainage of the focus; ± steroids.","Empiric: ceftriaxone + Flagyl; add vancomycin for MRSA risk (colonized, PWID); pip-tazo for immunocompromised or health-care associated (Pseudomonas).","Lemierre's: Fusobacterium necrophorum IJ thrombophlebitis < 1 week after pharyngitis; rigors despite antibiotics, IJ induration, septic emboli; CT with contrast, ceftriaxone + Flagyl, drain, ? anticoagulate.","Anaerobes are hard to culture: a positive Fusobacterium blood culture is significant.","Mucormycosis: aseptate angio-invasive mold; DKA, leukemia, steroids, deferoxamine; rapid fever, sinus pain, headache, discharge; debridement + liposomal amphotericin; very high mortality.","Amphotericin binds ergosterol and forms pores; other antifungals: azoles, echinocandins (-fungins)."],
cards:[["Two skin organisms that cause soft tissue infection?","Staphylococcus aureus (MSSA, MRSA) and group A Streptococcus."],["Main groups of normal oral flora?","Streptococci (viridans group, S. anginosus) and oral anaerobes (Peptostreptococcus, Fusobacterium, Parvimonas micra); occasionally yeast."],["Is Fusobacterium Gram positive or negative?","Gram negative (an oral anaerobe)."],["Which normal oral streptococci cause infective endocarditis?","Viridans group streptococci."],["Classic organism of otitis externa?","Pseudomonas (malignant otitis externa is the invasive form)."],["Organisms of bacterial sinusitis and otitis media?","Streptococcus pneumoniae, Haemophilus influenzae, Moraxella catarrhalis and S. aureus (\"pneumonia of the face\")."],["Main bacterial cause of pharyngitis?","Group A Streptococcus (also groups C and G)."],["Cause of epiglottitis, now rare thanks to vaccines?","Haemophilus influenzae type B."],["Two features of diphtheria?","Grey membranes on the pharynx causing respiratory compromise, and toxin-mediated myocarditis."],["Foci from which deep neck space infections arise?","Teeth, tonsils, parotid gland, deep cervical lymph nodes, middle ear or sinuses."],["Imaging modality of choice for a deep neck infection?","CT."],["Source control for a deep neck space infection?","Incision and drainage of the focus (dentistry consult if odontogenic)."],["Empiric regimen for a healthy patient with a deep neck infection and no MRSA risk?","Ceftriaxone + metronidazole (Flagyl), plus drainage."],["When do you add vancomycin?","MRSA risk factors: MRSA colonized or a person who injects drugs."],["When do you use piperacillin-tazobactam?","Immunocompromised patient or health-care associated infection (Pseudomonas coverage)."],["Why add Flagyl to ceftriaxone?","Ceftriaxone does not cover anaerobes; Flagyl covers the oral anaerobes."],["Oral options for MRSA?","TMP/SMX or clindamycin."],["What is Lemierre's syndrome?","Infectious thrombophlebitis of the internal jugular vein, classically from Fusobacterium necrophorum."],["Typical timeline of Lemierre's?","Pharyngitis, then less than a week later fever, chills and rigors in a toxic-looking patient."],["Signs of Lemierre's?","Fever and rigors despite antibiotics, neck pain, sepsis, respiratory distress, induration along the IJ vein."],["Diagnosis and treatment of Lemierre's?","CT head and neck with contrast; ceftriaxone + Flagyl, drain local abscesses, consider anticoagulation."],["Complications of Lemierre's?","Septic emboli (to the lungs) and intravascular abscess."],["Why take a Fusobacterium blood culture seriously?","Anaerobes are hard to culture, so a positive result is significant."],["What kind of organism causes mucormycosis?","An aseptate, angio-invasive mold (Mucor, Rhizopus, Rhizomucor, Absidia)."],["Risk factors for mucormycosis?","Severe immune compromise (leukemia), diabetes especially ketoacidosis, steroids, deferoxamine."],["Why does Rhizopus thrive in DKA?","It has ketone reductase and likes a ketone-rich, acidic environment."],["Presentation of rhinocerebral mucormycosis?","Rapidly evolving fever, sinus pain, headache and nasal discharge."],["Treatment of mucormycosis?","Aggressive surgical debridement plus liposomal amphotericin; mortality is very high."],["Mechanism of amphotericin B?","Binds ergosterol in the fungal membrane and forms pores, so ions (K+) leak and the cell dies."],["Three antifungal classes?","Azoles (fluconazole, voriconazole, itraconazole), echinocandins (caspofungin) and polyenes (amphotericin)."]]}
]},
{name:"4 · Children's neck and airway", lectures:[
{id:"r9-paedmass", title:"Paediatric and Congenital Head and Neck Masses", who:"Dr. Husein", y:3, mins:30,
big:"An adult neck mass is cancer until proven otherwise, but a child's is usually congenital (over half), inflammatory or only then neoplastic; site sorts the congenital cysts: a midline mass that rises with tongue protrusion is a thyroglossal duct cyst, a lateral mass or lower-neck sinus that swells with colds is a second branchial cleft anomaly, and a soft, lobulated posterior-triangle mass present from infancy is a lymphatic malformation, and all are cured by complete excision.",
los:["Compare and contrast the presentation, investigation, differential diagnosis and treatment plan for a neck mass in an adult versus paediatric patient."],
secs:[
{t:"Children are not small adults: congenital first", lo:[1], y:"H", h:`
<p class="why">The single biggest difference from the adult neck mass lecture: the pre-test probability flips, so the whole workup is different.</p>
<div class="cmp"><div><h5>Adult</h5><ul><li>Neck mass = think <b>neoplastic</b></li></ul></div><div><h5>Child</h5><ul><li>Other factors decide: <b>location, age, presentation</b></li><li>Order of likelihood: <span class="k">congenital vs inflammatory vs neoplastic</span></li><li><span class="k">Congenital is over 50%</span> in some series: <b>branchial cleft lesions 17%</b>, <b>thyroglossal duct cysts 16%</b></li></ul></div></div>
<div class="warn"><span class="k">Congenital does not mean diagnosed at birth.</span> Many congenital masses first show up later, often after an upper respiratory infection makes them swell.</div>
`},
{t:"History and examination clues", lo:[1], y:"M", h:`
<p class="why">In a child the story and the feel of the mass usually narrow the differential before any test.</p>
<div class="cmp"><div><h5>History</h5><ul><li><b>Temporal relationships</b>: did it follow an infection?</li><li><b>Infectious exposure</b>: travel, TB, cats</li><li><b>Change in size with eating</b></li><li><b>Growth</b>: <span class="k">slow → benign; rapid → infectious or malignant</span></li><li><b>B symptoms</b></li><li>Changes related to <b>feeding and respiration</b></li></ul></div><div><h5>Physical exam</h5><ul><li>Not limited to the head and neck: <b>spleen, axilla, groin</b></li><li><b>Lymph nodes &gt; 2 cm are not typical</b></li><li><b>Location</b>: anterior vs posterior triangle</li><li><b>Consistency</b>: <span class="k">firm → infection or malignancy</span>; <b>fluctuant → cyst or abscess</b></li><li><b>Fixation → malignancy</b></li></ul></div></div>
`},
{t:"Imaging, laboratory tests and biopsy", lo:[1], y:"M", h:`
<p class="why">Go from simple to complex, and remember that the best adult test (CT) often needs sedation in a small child.</p>
<table class="tbl"><tr><th>Test</th><th>What it adds</th><th>Catch</th></tr>
<tr><td><b>CXR</b></td><td>TB, sarcoidosis, malignancy</td><td></td></tr>
<tr><td><span class="k"><b>Ultrasound</b></span></td><td><b>Solid vs cystic</b>; quick and easy to arrange</td><td>Limited for deeper locations</td></tr>
<tr><td><b>CT with contrast</b></td><td>Cellulitis vs abscess; mass architecture and lymph nodes; relation to surrounding structures</td><td>Usually needs <b>sedation if under 5</b></td></tr>
<tr><td><b>MRI</b></td><td>Better soft tissue detail</td><td>Often needs sedation</td></tr></table>
<p><b>Laboratory:</b> CBC with differential, <b>cat-scratch serology</b>, tumour markers (<b>VMA</b>, for neuroblastoma). <b>Biopsy:</b> incisional vs excisional.</p>
`},
{t:"Sorting a mass by character and site", lo:[1], y:"M", h:`
<p class="why">Character plus location is the "organized approach" the summary slide asks for: it turns a long list into two or three possibilities.</p>
<p><b>Character:</b> cystic, solid, or vascular malformation. <b>Location:</b> anterior/midline, lateral, laryngeal.</p>
<table class="tbl"><tr><th>Cystic masses by site</th><th></th></tr>
<tr><td><b>Anterior / midline</b></td><td><span class="k">Dermoid cyst, thyroglossal duct cyst</span></td></tr>
<tr><td><b>Lateral</b></td><td>Branchial cleft cyst, thymic cyst</td></tr>
<tr><td><b>Laryngeal</b></td><td>Saccular cyst, laryngocele</td></tr>
<tr><td><b>Anterior or lateral</b></td><td><span class="k">Lymphatic malformations</span></td></tr></table>
`},
{t:"Thyroglossal duct cyst", lo:[1], y:"H", h:`
<p class="why">The commonest congenital neck cyst, with one sign that clinches it on exam.</p>
<p><b>Embryology:</b> the thyroid gland appears as an epithelial proliferation at the <b>foramen cecum</b> of the tongue and <b>descends into the neck</b> (complete by the 7th week). A remnant of that track can form a cyst anywhere along it.</p>
<ul><li><span class="k">70% of all congenital cysts</span> (16% of paediatric neck masses).</li>
<li>Position along the track: <span class="k">65% infrahyoid</span>, 15% at the hyoid, 20% suprahyoid.</li>
<li><span class="k">Midline</span>; <b>enlarges after a URI</b>; <span class="k">elevates on tongue protrusion</span> (it is tethered to the tongue base by the duct).</li></ul>
<p class="small">The slides show surgical drawings of the cyst being dissected out together with its duct up to the hyoid bone, but do not describe the operation or its recurrence rate.</p>
`},
{t:"Pharyngeal clefts: the embryology", lo:[1], y:"L", h:`
<p class="why">Background that explains why branchial anomalies sit where they do and why the second cleft causes almost all of them.</p>
<ul><li>A 5-week embryo has <b>4 pharyngeal clefts</b> (outside, ectoderm) between the arches, matching pouches inside (endoderm); each arch has its own nerve, artery and cartilage.</li>
<li>Only one cleft contributes to a definitive structure: the <b>1st cleft</b> gives the <b>external auditory meatus</b> and helps form the tympanic membrane.</li>
<li>The <b>2nd arch proliferates and overlaps the 3rd and 4th</b>, fusing with the epicardial ridge low in the neck. The buried 2nd to 4th clefts form a temporary <b>cervical sinus</b>; if it persists, a cyst, sinus or fistula results.</li></ul>
`},
{t:"Second branchial cleft anomalies", lo:[1], y:"H", h:`
<p class="why">The lateral congenital mass you will meet, with a typical age, a typical story and a surgical rule about recurrence.</p>
<ul><li><span class="k">Over 90% of branchial cleft anomalies</span> are second cleft.</li>
<li>10% bilateral; usually on the right if unilateral; M:F 1:1.</li>
<li><span class="k">80% present by age 5</span>.</li>
<li>Story: <span class="k">recurrent neck swelling with URIs</span> and <b>recurrent discharge from an opening in the lower neck</b>.</li>
<li>Forms: second branchial <b>cleft cyst</b>, <b>sinus</b> or <b>fistula</b>. The tract runs up from the lower neck between the internal and external carotid arteries, close to cranial nerves IX, X, XI and XII (slide drawing). A sinogram shows the tract; histology shows an epithelial lining with lymphoid tissue.</li></ul>
<div class="box"><b>Management:</b> <span class="k">complete excision of the sinus and tract</span>. The external opening is excised with an elliptical incision, with stepladder incisions if the tract is long. <b>Recurrence 3%</b>, rising to <span class="k">20% after previous partial excision or drainage of an abscess</span>.</div>
`},
{t:"Lymphatic and other vascular malformations", lo:[1], y:"H", h:`
<p class="why">The soft, changing, deep-fixed mass of infancy; testable for its classification, its imaging and why surgery wins.</p>
<p><b>Vascular malformations</b> (venous, arteriovenous, lymphatic) are <b>present at birth and grow with the child</b>; growth is altered by various factors, specific to each lesion.</p>
<p><b>Lymphatic malformations:</b></p>
<ul><li><b>60% apparent at birth, 90% present before age 2</b>; M = F; no racial differences. <span class="k">Head and neck is the most common site</span> (neck triangles, submandibular triangle, buccal mucosa, supraglottis, salivary glands, mediastinum).</li>
<li><b>Histology:</b> multiple dilated lymphatic channels lined by a single layer of flattened endothelium.</li>
<li><b>Classification by cyst size:</b> <span class="k">macrocystic (spaces &gt; 2 mL) vs microcystic (&lt; 2 mL)</span>.</li>
<li><b>Diagnosis:</b> <span class="k">soft mass in the posterior triangle</span> that may change size; dysphagia, airway obstruction, infection or trauma. Usually <b>fluctuant, lobulated, not attached to skin but fixed to deep tissues</b>. DDx: hemangioma, solid tumour, ranula, other vascular malformation.</li>
<li><b>Imaging:</b> ultrasound for superficial lesions; CT for extent; <b>MRI superior</b> for nature and extent (multiplanar).</li></ul>
<table class="tbl"><tr><th>Option</th><th>Notes</th></tr>
<tr><td>Expectant</td><td>Not well accepted: <b>unlikely to resolve spontaneously</b></td></tr>
<tr><td>Aspiration</td><td>Repeated aspirations needed; symptom control only</td></tr>
<tr><td><span class="k">Sclerotherapy</span></td><td>Injection into the cysts</td></tr>
<tr><td><span class="k">Surgery</span></td><td>Considered the <b>treatment of choice</b> (benign tumour); recurrence <b>15-50% after incomplete vs 10% after complete excision</b></td></tr></table>
`}],
rr:["Adult neck mass: neoplastic until proven otherwise; child: congenital > inflammatory > neoplastic, decided by location, age and presentation.","Congenital > 50% of paediatric masses (branchial 17%, TGDC 16%); congenital ≠ diagnosed at birth, often unmasked by a URI.","Slow growth → benign; rapid → infection or malignancy; nodes > 2 cm not typical; firm → infection or malignancy; fluctuant → cyst or abscess; fixed → malignancy.","Imaging simple to complex: CXR, ultrasound (solid vs cystic), CT with contrast (sedation if < 5), MRI; labs CBC, cat-scratch serology, VMA.","Midline cysts: dermoid, TGDC; lateral: branchial, thymic; laryngeal: saccular cyst, laryngocele; lymphatic malformations anterior or lateral.","TGDC: from the foramen cecum track; 70% of congenital cysts; 65% infrahyoid; midline, enlarges after URI, rises on tongue protrusion.","Second branchial anomaly: > 90% of branchial anomalies, 80% by age 5, recurrent swelling with URI and lower-neck discharge; complete excision (3% recurrence, 20% after prior partial excision or abscess drainage).","Lymphatic malformation: 90% before age 2, H&N commonest; macrocystic > 2 mL vs microcystic; soft posterior-triangle mass fixed deep; MRI best; won't resolve; sclerotherapy or surgery (10% vs 15-50% recurrence)."],
cards:[["Most likely category for a neck mass in an adult vs a child?","Adult: neoplastic. Child: congenital, then inflammatory, then neoplastic."],["What proportion of paediatric neck masses are congenital?","Over 50% in some series."],["Share of paediatric neck masses that are branchial cleft lesions vs thyroglossal duct cysts?","About 17% and 16%."],["Does congenital mean diagnosed at birth?","No: many present later, often after a URI."],["What does rapid growth of a neck mass in a child suggest?","An infectious or malignant process (slow growth suggests benign)."],["Three exposures to ask about for a child's neck mass?","Travel, TB, cats."],["Where else to examine in a child with a neck mass?","Spleen, axilla and groin."],["Is a 2.5 cm lymph node typical in a child?","No: nodes over 2 cm are not typical."],["What does a firm mass suggest? A fluctuant one? A fixed one?","Firm: infection or malignancy; fluctuant: cyst or abscess; fixed: malignancy."],["First imaging to tell solid from cystic?","Ultrasound (quick, easy, limited for deep lesions)."],["Drawback of CT for a small child?","Usually needs sedation under age 5."],["Lab tests for a paediatric neck mass?","CBC with differential, cat-scratch serology, tumour markers (VMA)."],["Midline cystic neck masses?","Dermoid cyst and thyroglossal duct cyst."],["Lateral cystic neck masses?","Branchial cleft cyst and thymic cyst."],["Laryngeal cysts?","Saccular cyst and laryngocele."],["Where does the thyroid begin to form?","As an epithelial proliferation at the foramen cecum, descending into the neck by the 7th week."],["Share of congenital cysts that are thyroglossal duct cysts?","70%."],["Most common position of a thyroglossal duct cyst?","Infrahyoid (65%); hyoid 15%, suprahyoid 20%."],["Classic exam sign of a thyroglossal duct cyst?","Midline mass that elevates on tongue protrusion (and enlarges after a URI)."],["Which branchial cleft causes most anomalies?","The second (over 90%)."],["What does the first pharyngeal cleft become?","The external auditory meatus (and part of the tympanic membrane)."],["Typical presentation of a second branchial cleft anomaly?","Recurrent lateral neck swelling with URIs and recurrent discharge in the lower neck; 80% by age 5."],["Treatment of a second branchial anomaly and its recurrence rate?","Complete excision of sinus and tract: 3%, rising to 20% after prior partial excision or abscess drainage."],["When do lymphatic malformations present?","60% apparent at birth, 90% before age 2."],["Histology of a lymphatic malformation?","Multiple dilated lymphatic channels lined by a single layer of flattened endothelium."],["Macrocystic vs microcystic lymphatic malformation?","Spaces over 2 mL vs under 2 mL."],["Typical lymphatic malformation on exam?","Soft, fluctuant, lobulated posterior-triangle mass that changes size, not attached to skin but fixed to deep tissue."],["Best imaging for a lymphatic malformation's nature and extent?","MRI (multiplanar)."],["Why not just observe a lymphatic malformation?","It is unlikely to resolve spontaneously."],["Treatment of choice for a lymphatic malformation?","Surgery (recurrence 10% if complete, 15-50% if incomplete); sclerotherapy is the alternative; aspiration only controls symptoms."]]},
{id:"r9-stridor", title:"Paediatric Stridor and Airway", who:"Dr. Husein", y:3, mins:25,
big:"A child's airway is small, high and narrowest at the cricoid, a complete ring that cannot expand, so a little subglottic swelling causes stridor; the timing of the stridor points to the level of obstruction, croup (viral, 6 months to 3 years, barking cough, steeple sign) is by far the commonest cause, and an aspirated foreign body (ages 1 to 3, often unwitnessed, then a silent phase) must be taken out by rigid bronchoscopy whenever the history, the exam or the x-ray points to it.",
los:["Compare and contrast the adult and paediatric airway in terms of anatomy.","List upper airway causes of paediatric respiratory distress, their presentations, investigations and management."],
secs:[
{t:"Stridor and what its timing tells you", lo:[2], y:"H", h:`
<p class="why">The phase of the noise is the quickest clue to where the airway is blocked, and it is asked directly.</p>
<p><b>Stridor</b> is the harsh noise of turbulent airflow through a narrowed large airway. It is described as <span class="k">inspiratory, expiratory or biphasic, based on the location of the obstruction</span>.</p>
<table class="tbl"><tr><th>Timing</th><th>Usual level</th><th>Examples from this lecture</th></tr>
<tr><td><b>Inspiratory</b></td><td>At or above the glottis (supraglottis, glottis)</td><td>Epiglottitis; vocal cord paralysis</td></tr>
<tr><td><b>Biphasic</b></td><td>Subglottis, upper trachea</td><td>Subglottic stenosis, subglottic hemangioma</td></tr>
<tr><td><b>Expiratory</b> (wheeze)</td><td>Lower, intrathoracic airways</td><td>Foreign body in a bronchus</td></tr></table>
<p class="small">The slides give only the principle ("based on location of obstruction"); the levels in the table are the standard ones used to apply it. Croup is subglottic but the slides list its stridor as inspiratory.</p>
`},
{t:"The child's airway versus the adult's", lo:[1], y:"H", h:`
<p class="why">Each difference makes the child's airway easier to block and harder to manage, and the narrowest point is the classic exam fact.</p>
<table class="tbl"><tr><th>Child's upper airway</th><th>Consequence</th></tr>
<tr><td>Tongue larger in proportion to the mouth</td><td>Obstructs more easily</td></tr>
<tr><td>Pharynx smaller</td><td></td></tr>
<tr><td>Epiglottis <b>larger and floppier</b></td><td></td></tr>
<tr><td>Larynx <span class="k">anterior and superior: C4 in the child, descending to C6/7</span></td><td></td></tr>
<tr><td><span class="k">Narrowest at the cricoid</span></td><td>The subglottis is surrounded by the cricoid, the <b>only complete cartilage ring</b>, so swelling there narrows the lumen with nowhere to expand</td></tr>
<tr><td>Trachea narrow and less rigid</td><td>Collapses more easily</td></tr></table>
`},
{t:"Differential diagnosis of stridor", lo:[2], y:"M", h:`
<p class="why">A short list ranked by likelihood keeps you from missing the rare, dangerous causes.</p>
<ul><li><b>Most likely:</b> <span class="k">croup</span>, epiglottitis.</li>
<li><b>Less likely:</b> foreign body, <b>subglottic stenosis</b>, <b>subglottic hemangioma</b>, vocal cord paralysis.</li></ul>
<p>The slides show endoscopic views for "what's the diagnosis?": the narrowed subglottis and lesions of the larynx are seen directly on laryngoscopy.</p>
<p><b>Epiglottitis</b> is now rare because of the <span class="k">Hib vaccine</span> (see the neck infections lecture); think of it in an unvaccinated child.</p>
<p class="small">The slides do not describe the features of subglottic stenosis, hemangioma or vocal cord paralysis beyond naming them.</p>
`},
{t:"Croup (laryngotracheobronchitis)", lo:[2], y:"H", h:`
<p class="why">The commonest cause of stridor in children: you will see it every winter, and its management is a frequent question.</p>
<ul><li><span class="k">Most common cause of stridor</span>; 3-5% of children develop croup.</li>
<li><span class="k">Subglottic obstruction</span>, <b>viral</b>: parainfluenza, RSV, influenza, other viruses.</li>
<li>Spring and fall; <span class="k">age 6 months to 3 years</span>.</li></ul>
<div class="cmp"><div><h5>Signs and symptoms</h5><ul><li>Low-grade fever</li><li>Respiratory distress, <b>gradual onset</b></li><li><span class="k">Inspiratory stridor</span></li><li>Hoarseness</li><li><span class="k">Barking cough ("seal")</span></li></ul></div><div><h5>Management</h5><ul><li><span class="k">Hydration, cold humidification</span></li><li>Moderate to severe: <b>nebulized epinephrine</b>, <b>steroids</b></li><li>Intubation (rare)</li></ul></div></div>
<div class="box"><b>X-ray:</b> the <span class="k">steeple sign</span> on a frontal neck film: the subglottic air column tapers to a point like a church steeple (the slides compare it to the spire of the Chrysler Building rather than the flat-shouldered Empire State Building).</div>
`},
{t:"Foreign body aspiration", lo:[2], y:"H", h:`
<p class="why">A toddler with a cough that won't settle may have an aspirated foreign body; it is a history diagnosis with a firm rule for when to scope.</p>
<ul><li><span class="k">History is very important</span>. Most common at <span class="k">ages 1-3</span>; boys more than girls.</li>
<li>Acute episode of gagging and choking, <b>often unwitnessed</b>: eating nuts, playing with small plastic toys.</li>
<li>Objects: <span class="k">vegetable matter 70-80%</span> (peanuts in the US, watermelon seeds in Egypt, pumpkin seeds in Greece).</li>
<li>It may <b>mimic other conditions</b>: consider it in any patient with prolonged or unusual pulmonary symptoms.</li></ul>
<table class="tbl"><tr><th>Phase</th><th>What happens</th></tr>
<tr><td><b>1. Acute</b></td><td>Choking, gagging, paroxysms of coughing or airway obstruction at the moment of aspiration</td></tr>
<tr><td><b>2. Asymptomatic</b></td><td>The object lodges and reflexes fatigue; can last <b>hours to weeks</b></td></tr>
<tr><td><b>3. Complication</b></td><td>Obstruction, erosion or infection</td></tr></table>
<p><b>Location:</b> right mainstem bronchus, left mainstem bronchus, larynx, trachea (listed in that order on the slide).</p>
<p><b>Exam</b> is <b>often normal</b>; there may be stridor, wheezing or decreased breath sounds.</p>
<p><b>Workup:</b> <span class="k">inspiratory/expiratory CXR</span>: the obstructed lung traps air, so on expiration it stays inflated and dark while the normal lung empties. <b>Lateral decubitus films</b> show the same thing in a child who cannot cooperate: the dependent lung should deflate, and a trapping lung does not.</p>
<div class="warn"><b>Rule of thumb:</b> <span class="k">perform rigid bronchoscopy if 1 of 3 is positive</span>: history, physical examination or radiography. Retrieval is done in a controlled setting in the OR by <b>laryngoscopy and bronchoscopy</b>, even if the child now looks well.</div>
`}],
rr:["Stridor: inspiratory, expiratory or biphasic, depending on where the obstruction is (roughly: inspiratory at or above the glottis, biphasic subglottic, expiratory intrathoracic).","Child's airway: bigger tongue, smaller pharynx, larger floppier epiglottis, larynx high and anterior (C4 → C6/7), narrowest at the cricoid, trachea narrow and soft.","Cricoid = only complete ring, so subglottic swelling cannot be accommodated.","Stridor DDx: croup, epiglottitis; less likely foreign body, subglottic stenosis, subglottic hemangioma, vocal cord paralysis.","Croup: commonest cause of stridor, viral (parainfluenza, RSV, influenza), subglottic, 6 months-3 years, spring/fall.","Croup: low fever, gradual distress, inspiratory stridor, hoarseness, barking cough; steeple sign; hydration, cold humidification; nebulized epinephrine and steroids if moderate-severe; intubation rare.","Foreign body: ages 1-3, boys > girls, often unwitnessed; vegetable matter 70-80%; acute, asymptomatic (hours to weeks), complication phases.","FB exam often normal; inspiratory/expiratory CXR or lateral decubitus films show air trapping.","Rigid bronchoscopy if any 1 of history, exam or x-ray is positive; retrieve in the OR."],
cards:[["What determines whether stridor is inspiratory, expiratory or biphasic?","The location of the obstruction."],["Stridor timing for a supraglottic or glottic obstruction?","Inspiratory."],["Stridor timing for a subglottic obstruction?","Biphasic."],["Where is the narrowest point of a child's airway?","The cricoid (subglottis)."],["Why does subglottic swelling hurt a child so much?","The cricoid is a complete ring, so the swollen mucosa can only narrow the lumen."],["Vertebral level of the child's larynx vs later?","C4, descending to C6/7: higher and more anterior in the child."],["Four other ways a child's upper airway differs from an adult's?","Larger tongue for the mouth, smaller pharynx, larger and floppier epiglottis, narrow and less rigid trachea."],["Two most likely causes of stridor in a child?","Croup and epiglottitis."],["Less likely causes of paediatric stridor?","Foreign body, subglottic stenosis, subglottic hemangioma, vocal cord paralysis."],["Organism of epiglottitis and why it is rare now?","Haemophilus influenzae type B; vaccination."],["Most common cause of stridor in children?","Croup (laryngotracheobronchitis)."],["Viruses that cause croup?","Parainfluenza, RSV, influenza (and others)."],["Age and season of croup?","6 months to 3 years; spring and fall."],["Level of obstruction in croup?","Subglottic."],["Clinical features of croup?","Low-grade fever, gradual respiratory distress, inspiratory stridor, hoarseness, barking (seal-like) cough."],["X-ray sign of croup?","Steeple sign: the subglottic air column tapers to a point."],["First-line management of mild croup?","Hydration and cold humidification."],["Management of moderate to severe croup?","Nebulized epinephrine and steroids; intubation rarely."],["Peak age for foreign body aspiration?","1-3 years; boys more than girls."],["Most common type of aspirated foreign body?","Vegetable matter (70-80%), e.g. peanuts."],["Three clinical phases of foreign body aspiration?","Acute (choking, coughing), asymptomatic (reflexes fatigue, hours to weeks), complication (obstruction, erosion, infection)."],["Why can a child with an aspirated foreign body look well?","The asymptomatic phase: the object lodges and reflexes fatigue, for hours to weeks."],["Commonest site for an aspirated foreign body on the slide?","Right mainstem bronchus."],["Physical exam in foreign body aspiration?","Often normal; sometimes stridor, wheezing or decreased breath sounds."],["Imaging for a suspected aspirated foreign body?","Inspiratory/expiratory CXR (lateral decubitus films if the child cannot cooperate): look for air trapping."],["What does air trapping look like on an expiratory film?","The obstructed lung stays inflated and dark while the other lung empties."],["When should you do rigid bronchoscopy for a suspected foreign body?","If any 1 of 3 is positive: history, physical exam or radiography."],["Where and how is an airway foreign body retrieved?","In a controlled setting in the OR by laryngoscopy and bronchoscopy."]]}
]}
);

// Week 6 (first half) · exam calibration (from the Respiratory question bank, searched by topic; the module objectives and summary slides; and the high-yield notes)
Object.assign(BK.cal,{
"r6-histo":{exam:{ask:"Mostly matching a cell to its job (wraps capillaries, makes surfactant, eats particles, makes mucus), placing alveolar wall along the airway tree, and naming a disease from its histology (neutrophil-filled alveoli, honeycomb fibrosis).",know:["Conducting airways (trachea → terminal bronchioles) do no gas exchange; the acinus = respiratory bronchiole + alveolar ducts + alveolar sacs","Alveolar-capillary membrane = pneumocytes (type 1 and 2), interstitium, endothelium","Type 1 wraps capillaries (main structural cell); type 2 secretes surfactant; alveolar macrophages phagocytose","Goblet cells and glands make the mucus of the mucociliary blanket, which keeps debris out of distal airways","Pneumonia = airspace full of neutrophils; fibrosis = thickened alveolar wall"],recog:["Bronchus: cartilage and glands; bronchiole: smooth muscle, no cartilage","Chronic bronchitis: goblet and mucous gland hyperplasia, squamous metaplasia","Lobar consolidation on a gross slice or chest X-ray"],skip:"The images of lung gross specimens and the detailed pathogenesis drawings; the diseases are taught in their own lectures."}},
"r6-thorax":{exam:{ask:"Clinical anatomy: where to put a thoracentesis needle and what it might hit, which recess fills with fluid, why a foreign body goes right, which lung a medial view shows, which vessel brings oxygenated blood to lung tissue, where pleural pain is felt, and which muscles act in quiet versus forced breathing.",know:["Costal groove V-A-N (vein, artery, nerve) under each rib between internal and innermost intercostals: needle just above the rib","Fluid collects in the costodiaphragmatic recess; pleura extends about 2 ribs below the lung","Diaphragm (phrenic C3-C5) for quiet inspiration; quiet expiration is passive; forced expiration uses abdominals and internal intercostals","Visceral pleura covers the lung, painless; parietal pleura pain via intercostals (costal) and phrenic (mediastinal, diaphragmatic → shoulder C3-C5)","Right main bronchus shorter, wider, more vertical → aspirated objects go right; carina at the sternal angle T4/T5","Root: artery superior, bronchus posterior, veins anterior-inferior; eparterial bronchus = right lung; bronchial arteries supply lung tissue","Right lung 3 lobes, horizontal fissure, esophageal impression; left lung 2 lobes, lingula, cardiac notch, aortic impressions"],recog:["High, still hemidiaphragm on inspiration = phrenic nerve lesion on that side","Tension pneumothorax: mediastinum pushed to the opposite side","Paradoxical chest segment = flail chest"],skip:"Origins and insertions of the intercostals (the notes say not to memorise them), surface-line definitions and the details of the internal thoracic artery branches."}},
"r6-neck":{exam:{ask:"Deficit-after-surgery questions (cannot depress the hyoid, hoarse after thyroidectomy, tongue deviates), contents of each fascial layer and the carotid sheath, and how a neck infection reaches the mediastinum.",know:["Investing: SCM, trapezius, parotid, submandibular; pretracheal: thyroid, trachea, esophagus, strap muscles; prevertebral: spine and scalenes","Carotid sheath: common/internal carotid, IJV, vagus; sympathetic trunk lies behind it","Retropharyngeal space is continuous with the superior mediastinum","Ansa cervicalis (C1-C3) supplies the strap muscles that depress the hyoid","Thyroid deep to strap muscles; superior thyroid a. from ECA, inferior from the subclavian (next to the RLN)","RLN cut: hoarseness (one) or voice loss (both); parathyroid removal → low calcium","Phrenic on anterior scalene; vagus between and behind carotid and IJV; CN XI to SCM and trapezius; CN XII to tongue"],recog:["Numb, paralysed tongue after an embolus → lingual branch of the external carotid","Horner's syndrome → cervical sympathetic trunk","Weak, tired voice → external branch of the superior laryngeal nerve"],skip:"Borders of the anterior triangle subdivisions (the notes say not to memorise them), the posterior triangle floor muscle actions and the exact boundaries of the neck dissection levels."}},
"r6-vent":{exam:{ask:"Physiology reasoning: what happens to PaCO2 when ventilation changes, what surfactant does and what its absence causes, compliance in emphysema versus fibrosis, what raises or lowers airway resistance, what a pneumothorax does to the lung and chest wall, and which chemoreceptor senses CO2, O2 or pH.",know:["VE = VT × f; VA = VE − VD; dead space about 150 mL; PACO2 is inversely proportional to VA (VA = VCO2/PACO2 × K)","Inspiration active, quiet expiration passive; compliance = ΔV/ΔP, ↑ emphysema, ↓ fibrosis and pneumothorax","Surfactant from type 2 cells ↓ surface tension, ↑ compliance and stability, ↓ edema; absence = neonatal RDS with stiff lungs and more work of breathing","Laplace ΔP = 2T/r","FRC = chest wall outward recoil balances lung inward recoil; lung bases ventilate more (less negative pleural pressure)","Resistance highest in medium airways, falls with higher lung volume, β2 agonists relax smooth muscle, denser gas raises it; dynamic compression makes late forced expiration effort independent, worse in COPD","Central chemoreceptors (medulla) respond to CSF pH via CO2 and give minute-to-minute control, blunted by chronic hypercapnia; carotid body responds mainly to PaO2, fast; metabolic acidosis acts via peripheral chemoreceptors"],recog:["Bronchoconstriction or a denser gas raises resistance; a less dense gas lowers it","Rapid shallow breathing (J receptors) with the same VE but lower VA","Hypoventilation at night or from opioids → high PaCO2"],skip:"The derivation of the plethysmograph equations and the exact intrapleural pressures at RV."}}
});

// Week 6 (second half) · exam calibration (from the Respiratory question bank by topic search, the module objectives and summary slides, and the high-yield notes)
Object.assign(BK.cal,{
"r6-pft":{exam:{ask:"Mostly a table of PFT results (FEV1, FVC, ratio, TLC, RV, DLCO as % predicted) and \"which pattern or diagnosis?\": obstruction, hyperinflation, parenchymal vs extra-parenchymal restriction, or an isolated low DLCO; also reading FEV1/FVC off a volume-time curve, picking the scooped flow-volume loop, and which test separates the two kinds of restriction.",know:["Obstruction = FEV1/FVC <0.7 (or <LLN) + scooped expiratory flow-volume loop; severity by FEV1","Bronchodilator response = FEV1 ↑ >12% and ≥200 mL","Body box = Boyle's law (P1V1 = P2V2); spirometry cannot measure RV, FRC or TLC","TLC >120% hyperinflation; TLC <80% restriction; RV >120% gas trapping","Restriction: FEV1 and FVC both down, ratio normal or high; DLCO low = parenchymal, DLCO normal = extra-parenchymal (chest wall, obesity, muscle)","Isolated low DLCO: anemia, PE, pulmonary hypertension, early ILD, non-obstructive emphysema, pneumonia","Read in order: spirometry → volumes → diffusion"],recog:["Low ratio + very high TLC/RV + normal DLCO: obstruction with hyperinflation (asthma or bronchitic COPD); low DLCO points to emphysema","Normal spirometry and volumes, low DLCO after a PE: isolated diffusion abnormality","LLN = 5th percentile; race-neutral equations change % predicted, not the measurement"],skip:"Inert gas methods, DLCO algorithm sub-branches (VA, KCO), z-score bands and the history of race correction."}},
"r6-obstr":{exam:{ask:"Compare-and-contrast stems (fixed vs variable obstruction, which feature both share), a PFT table to stage COPD or call asthma, the next test when asthma is suspected but spirometry is normal, and the next step on the COPD or asthma treatment ladder.",know:["COPD = fixed obstruction, mainly smoking; asthma = variable obstruction from airway inflammation","COPD confirmed by post-bronchodilator FEV1/FVC <0.70; stage by FEV1: mild ≥80, moderate 50-79, severe 30-49, very severe <30%","Adult asthma: ratio <LLN (0.75-0.8) + FEV1 ↑ ≥12% and ≥200 mL; children ratio <0.8-0.9 + ≥12%; methacholine PC20 <4 mg/mL","Normal PFT does not rule out asthma; methacholine challenge when spirometry is normal","Dynamic hyperinflation occurs in both COPD and asthma; bronchodilators are lung emptyers","COPD ladder: smoking cessation/exercise/education → PRN SABD → long-acting bronchodilator → pulmonary rehab → ICS/LABA → O2 → surgery","ICS in COPD for persistent symptoms despite optimal bronchodilators or frequent exacerbations; asthma: keep SABA, add ICS"],recog:["Persistent symptoms + low ratio + little bronchodilator response = COPD","Intermittent symptoms, atopy, large bronchodilator response = asthma","Hyperinflation (TLC ≥120%) is not specific to asthma"],skip:"Canadian burden statistics, tobacco advertising, exact anti-IL-5 efficacy figures."}},
"r6-pharm":{exam:{ask:"Which drug or class fits a scenario (what to pair with a LABA, why salbutamol stopped working), mechanism and side-effect matching, how much inhaled drug reaches the lung and why, and the ritonavir-steroid interaction.",know:["Inhaled delivery: 1-5 µm particles; >10 µm mouth, <0.5 µm exhaled; most of the dose is swallowed, and high first-pass metabolism keeps it safe; DPIs need ≥60 L/min","β2 agonist → ↑ cAMP → relaxation; SE tremor, tachycardia, hypokalemia; SABA salbutamol, LABA formoterol/salmeterol","SABA overuse → tachyphylaxis; never LABA monotherapy in asthma (↑ deaths), always with ICS","Anticholinergics block M3 (constriction, mucus); ipratropium 4-6 h, tiotropium 24 h; SE dry mouth, ↑ IOP, urinary retention","ICS = asthma cornerstone; inhibit mast cell mediator release, ↓ mucus, ↑ β2 receptors; act on inflammation rather than the cholinergic signal; SE thrush, hoarseness","Steroids metabolized by CYP3A4: ritonavir (also itraconazole, clarithromycin) → iatrogenic Cushing's","Omalizumab anti-IgE; mepolizumab anti-IL-5; montelukast CysLT1 blocker; roflumilast PDE4 for bronchitic COPD"],recog:["Cushingoid patient on budesonide who started HIV therapy","Asthmatic using salbutamol many times a day with little effect","Very breathless patient who cannot generate a forceful inhalation for a dry powder inhaler"],skip:"Xanthine chemistry, catecholamine structure, inhaler brand charts and inhaler greenhouse gas figures."}}
});

// Week 7 · exam calibration, first half (from the Respiratory question bank, searched by topic; the module objectives and summary slides; and the high-yield notes)
Object.assign(BK.cal,{
"r7-gas":{exam:{ask:"Mostly calculation and matching: work out PAO2 and the A-a gradient from a room-air gas and pick the cause, match a clinical picture (mucus plug, PE, narcotics, fibrosis) to a mechanism of hypoxemia, say which way V/Q changes in a disease or between apex and base, and explain why SpO2 holds up on the flat part of the curve.",know:["PAO2 = FiO2(Patm − 47) − PaCO2/0.8 = 150 − PaCO2/0.8 on room air at sea level; A-a = PAO2 − PaO2; normal < age/4 + 4","Normal A-a: hypoventilation (opioids, benzodiazepines, neuromuscular, chest wall, obesity) and low FiO2/altitude; raised A-a: shunt, diffusion limitation, V/Q mismatch","Shunt (V/Q 0) is not corrected by 100% O2 and usually has a normal PaCO2; dead space is V/Q infinity","Low V/Q: pneumonia, edema, asthma, mucus plugs; high V/Q: PE, emphysema; V/Q mismatch is the commonest cause","V/Q is high at the apex and low at the base because perfusion falls more steeply than ventilation up the lung","Dissolved O2 0.003 mL/100 mL/mmHg (0.3 at PaO2 100); 1 g Hb carries 1.39 mL; capacity about 20.8 mL/100 mL","Sigmoid curve (T → R state): flat above 60 mmHg protects loading and hides falling PO2 from the oximeter; steep part aids unloading","Hypoxia = low tissue O2 delivery; hypoxemia = low PaO2 (80-100 normal); hypoxia also from anemia, CO, low cardiac output"],recog:["High PaCO2 with a normal A-a gradient = hypoventilation (overdose)","CO poisoning: headaches, confusion, normal PaO2 and falsely normal SpO2, left-shifted curve","Hypoxemia that fails to rise on 100% O2 = shunt","Fibrosis on imaging with low DLCO = diffusion limitation"],skip:"The ATP count, MET definition, the nasal-cannula FiO2 estimate (stated as not tested) and the exact numbers in the textbook V/Q figures."}},
"r7-abg":{exam:{ask:"Give a full gas and ask the primary disorder, whether it is acute or chronic, which compensation is under way, which set of values fits a named disorder, or (with the same gas) why the PaO2 is low.",know:["Normals: pH 7.38-7.42, PaCO2 38-42, HCO3- 22-26, PaO2 80-100","Low pH + high PaCO2 = respiratory acidosis; low pH + low HCO3- = metabolic acidosis; high pH + low PaCO2 = respiratory alkalosis; high pH + high HCO3- = metabolic alkalosis","Compensation moves the other value in the same direction as the primary change","Respiratory acidosis: HCO3- +1 per 10 PaCO2 acute, +3 per 10 chronic","Respiratory alkalosis: HCO3- −2 per 10 acute, −5 per 10 chronic","Metabolic acidosis: PaCO2 falls 1 per 1 fall in HCO3-; metabolic alkalosis: PaCO2 rises 0.5 per 1","A measured value well off the expected one means a second disorder","Hypoventilation and low FiO2 have a normal A-a gradient; shunt and V/Q mismatch raise it"],recog:["Decreased LOC with high PaCO2, near-normal HCO3- and a normal A-a = acute respiratory acidosis from hypoventilation (drug overdose)","Clinic patient with high PaCO2, high HCO3- and normal pH = chronic compensated respiratory acidosis","Sudden dyspnea with low PaCO2, normal PaO2 but wide A-a gradient = acute respiratory alkalosis with V/Q mismatch","Low HCO3- with a low PaCO2 matched 1:1 = metabolic acidosis with appropriate respiratory compensation"],skip:"How many gases LHSC runs each year; anion gap and the causes of metabolic disorders are not on these slides."}},
"r7-pht":{exam:{ask:"Rarely asked directly: most likely as a complication of lung disease (PH and cor pulmonale in fibrosis), as a cause of an isolated low DLCO on PFTs, or as a definition, WHO group or first-test question.",know:["Mean PAP > 20 mmHg at rest (normal 15 ± 5); PVR > 2 Wood units","The RV state decides symptoms and survival; RV failure: edema, exertional chest pain, syncope","WHO groups 1 PAH, 2 left heart, 3 lung/hypoxemia, 4 CTEPH, 5 multifactorial; 2 and 3 are commonest","Echo first (TR velocity → RVSP), right heart cath to confirm (PAWP ≤ 15 excludes left heart)","CTEPH is the only curable form; screen with a V/Q scan even without a clot history","Isolated reduction in DLCO with normal spirometry and volumes"],recog:["Young woman with progressive exertional dyspnea, loud P2, RV heave and raised JVP","CXR with large hilar arteries and pruned periphery; ECG with RAD, P pulmonale, RVH"],skip:"Trial results, survival-registry figures, drug tolerability percentages, quality-of-life instruments and the organisation of the Canadian PH network."}}
});

// Week 7 (second half) · exam calibration (from the Respiratory question bank by topic search, the module objectives and summary slides, and the high-yield notes)
Object.assign(BK.cal,{
"r7-alv":{exam:{ask:"Usually a short case (hospital stay or ventilation, fever and consolidation; heart failure with dyspnea) asking the most likely diagnosis, the next investigation, or which organisms or coverage apply; also 'which feature distinguishes atypical from bacterial pneumonia?'.",know:["Pneumonia = parenchymal inflammation with alveolar filling by exudate","Workup in all: history (host risk factors, travel, exposures), vitals and chest exam, chest X-ray (confirms the diagnosis)","Sputum gram stain and culture; blood cultures, ABG, CBC, lytes, CT only when severe","Bacterial CAP: abrupt, purulent, pulmonary symptoms, consolidation (S. pneumoniae, H. influenzae, Staph)","Atypical CAP: insidious, dry or mucoid, extrapulmonary symptoms, diffuse infiltrates (Mycoplasma, Chlamydia, viruses); very hard to tell apart","Nosocomial: microaspiration of oropharyngeal contents; aerobic gram-negative rods 60%; gram-negative coverage needed"],recog:["No fever, raised JVP and peripheral edema with hypoxemia: pulmonary edema","Fever, purulent sputum, crackles over one lobe, focal consolidation: pneumonia","Recent hospital stay or ventilation then new consolidation: nosocomial pneumonia","HIV or immunosuppression with diffuse infiltrates: broad differential, invasive testing"],skip:"The full chronic dyspnea tree beyond its main branches, and the bronchoscopy pictures."}},
"r7-ild":{exam:{ask:"Usually a case or a pair of cases (older man with crackles and clubbing vs younger woman with a normal exam) asking the diagnosis, the PFT pattern, whether a biopsy is needed, the radiographic stage of sarcoidosis, or IPF complications and treatment.",know:["IPF: middle-aged or elderly, insidious dyspnea ± dry cough, bibasilar inspiratory crackles ± clubbing","IPF PFT: restriction (low TLC) and diffusion defect (low DLCO), normal FEV1/FVC; basal and cortical honeycombing","IPF can be diagnosed clinically in ~80%; surgical lung biopsy (gold standard) only if atypical","IPF: survival 4-5 years; respiratory failure, pulmonary hypertension, cor pulmonale; steroids no benefit; pirfenidone, nintedanib, transplant","Sarcoidosis: constitutional symptoms, thorax involved in 90+% but exam often normal, lung function often normal","Sarcoid types: 1 BHL alone, 2 BHL + infiltrates, 3 infiltrates alone, 4 upper lobe fibrosis; biopsy always required"],recog:["Peripheral, basal cystic spaces on CT: honeycombing (IPF/UIP end stage)","Bilateral hilar lymphadenopathy in a well young adult: sarcoidosis","Granulomas along interlobular septa and bronchovascular bundles: sarcoidosis","Stages do not progress in order: they are types"],skip:"The histology slides beyond the UIP and granuloma patterns, and the full PFT report lines."}},
"r7-sleep":{exam:{ask:"If tested, a short stem (obese patient who snores, has witnessed apneas and is sleepy) asking the best diagnostic test, or a definition: AHI, apnea vs hypopnea, obstructive vs central, or the first-line treatment.",know:["Gold standard for OSA: overnight in-lab polysomnogram; oximetry only screens, ABG often normal","Sleep decreases the ventilatory response to hypoxia and hypercarbia and relaxes upper airway muscles","OSA: reduced or absent airflow despite effort; obesity is the largest risk factor; enlarged tonsils, retrognathia","AHI = apneas + hypopneas per hour; 5-15 mild, 15-30 moderate, ≥30 severe","CPAP splints the airway (first line); adenotonsillectomy can cure children","Central apnea: no effort; heart failure, neuro, CKD, opiates; CPAP less effective, use NIV"],recog:["Snoring, witnessed apneas, daytime sleepiness, morning headache","Epworth ≥10 significant; STOP-BANG ≥3 high sensitivity for moderate OSA","Chest and abdominal bands still moving during an apnea: obstructive; flat: central"],skip:"Sleep function theories, the deprivation experiments, PSG equipment lists, funding figures and the complication percentages."}}
});

// Week 8 (part 1) · exam calibration (from the Respiratory question bank, searched by topic; the module objectives and summary slides; and the high-yield notes)
Object.assign(BK.cal,{
"r8-hemop":{exam:{ask:"The most-tested lecture of the week. Expect a short vignette asking for the cause (bloodier serial washings, epistaxis plus hematuria, a cavity, tortuous bronchial arteries in bronchiectasis), the definition of massive hemoptysis, the correct position, what bronchoscopy offers, or which step does not belong in managing a massive bleed.",know:["Bronchial arteries: high pressure, from aorta and intercostals, supply bronchi and visceral pleura; pulmonary arteries: low pressure, supply alveoli and parenchyma","Bronchiectasis: repeated damage, chronic infection, localized, focused or diffuse; massive bleeds from tortuous high-pressure bronchial arteries","Acute bronchitis: viral, streaks on purulent sputum, worse with blood thinners or smoking, diagnosis of exclusion","Abscess organisms: S. aureus, S. pneumoniae, Klebsiella; aspiration anaerobes Bacteroides, Peptostreptococcus, Fusobacterium; Mycoplasma usually not necrotizing","Cavities: TB/NTM, fungi (Aspergillus), GPA, cancer; reactivation (not primary) TB cavitates","Vasculitis: systemic (epistaxis, sinusitis, hematuria); lungs show pneumonia, nodules, cavities or DAH; DAH = progressively bloodier serial washings; pulse steroids + immunosuppressants","Massive = 100-650 mL/24 h or 100 cc/h; ABCs, reverse anticoagulation, tranexamic acid, lateral decubitus bleeding side down","CT localizes and guides IR; arteriography localizes and embolizes upstream; bronchoscopy localizes, samples, biopsies, treats (APC)"],recog:["Diffuse bilateral alveolar opacity plus renal findings = pulmonary-renal vasculitis with DAH","Young patient with a central lesion: carcinoid","Nosebleeds, GI bleeding and lung bleeding: HHT (Osler-Weber-Rendu)","An outpatient CT has no place in a massive bleed"],skip:"The vasculitis vessel-size chart beyond GPA, and the percentages of each cause."}},
"r8-pna":{exam:{ask:"Vignettes asking how to classify a pneumonia (community vs nosocomial), what to order first (CXR), what separates atypical from typical, which organisms cause abscesses, or which factor is not used to choose CAP treatment (typical vs atypical is not; setting, severity and comorbidity are).",know:["Diagnosis = clinical infection + new infiltrate; CXR is the gold standard","HAP 48 h or more after admission; VAP 48 h or more after intubation; nosocomial organisms are more resistant (gram-negatives, Pseudomonas, MRSA)","Top 3 CAP: S. pneumoniae, H. influenzae, Mycoplasma; lobar = pneumococcus; interstitial = atypical; atypical onset is insidious","Empiric CAP by setting: healthy outpatient macrolide/doxy/amoxicillin; comorbid outpatient FQ or β-lactam + macrolide; ward FQ or IV β-lactam + macrolide; ICU IV β-lactam + macrolide or FQ","CURB-65 items and cut-offs (0-1 home, 2 consider admission, ≥ 3 severe)","MDR risks (antibiotics in 90 days, recent hospitalization); Pseudomonas → pip-tazo; MRSA → vancomycin","Complications: sepsis, effusion/empyema, abscess, bronchiectasis, ARDS"],recog:["Elderly patient with confusion or falls and no fever","Recent travel (within 2 weeks): send a Legionella urine antigen","Upper lobe cavity plus alcoholism: airborne precautions for TB, cover anaerobes","Kerley B lines with heart failure is pulmonary edema, not pneumonia"],skip:"The full PSI point table, the 2007 special-tests grid and exact azithromycin dosing."}},
"r8-tb":{exam:{ask:"Rarely asked on its own; TB appears as a cause of cavities, abscesses and hemoptysis, or as a one-line fact (what the skin test can and cannot show, the RIPE regimen, latent vs active risk).",know:["90% of infected never get active TB; 10% lifetime, mostly within 1-2 years","Primary TB resolves; reactivation is symptomatic and cavitates","Skin test shows infection, useless for active disease; AFB ≠ MTB; culture slow, AMTD fast","Latent: one drug; active: RIPE, then isoniazid + rifampin + pyrazinamide 2 months, isoniazid + rifampin 4 months, by DOT","NTM (MAI, M. kansasii, M. abscessus): same radiology, different public health, treatment and prognosis"],recog:["Upper lobe cavities with nodules in someone born in a high-incidence country","Most Canadian cases are foreign-born"],skip:"Historical burden figures and the Canadian incidence curve."}}
});

// Week 8 (second half) · exam calibration (from the Respiratory question bank by topic search, the module objectives and summary slides, and the high-yield notes)
Object.assign(BK.cal,{
"r8-nodule":{exam:{ask:"Usually a set of patients or nodules and which one carries the highest cancer risk, the next step for an incidental nodule of a given size (repeat CT, PET/CT, biopsy), which staging tests to order, a TNM stage from a short description, or the treatment for that stage.",know:["Nodule < 3 cm, mass > 3 cm; hamartoma and granuloma are benign, lymphoma and carcinoid malignant","Risk: older age, smoking, emphysema, family history; larger size, spiculation, upper lobe; semisolid > solid > ground glass","Calcification (diffuse, central, laminated, popcorn) points to benign","Fleischner single nodule: < 6 mm low risk no follow-up; 6-8 mm CT at 6-12 then 18-24 months; > 8 mm consider CT at 3 months, PET/CT or tissue","< 8 mm: low FDG sensitivity, hard to biopsy, low risk; growth on follow-up → PET/CT and biopsy","Rule out metastasis (PET/CT + brain MRI), then biopsy the site that gives stage and diagnosis (EBUS of a mediastinal node)","Stage I-II surgery or radiation; III chemoradiation; IV palliative chemo ± radiation; M1 worsens prognosis most"],recog:["Incidental small spiculated nodule in a smoker on a CT done for PE or chest pain","Mass with same-side mediastinal or subcarinal nodes: N2, sample by EBUS","Malignant pleural effusion = M1 (stage IV) even without distant organ spread","SIADH, hypercalcemia, Eaton Lambert or hypertrophic osteoarthropathy as a paraneoplastic clue"],skip:"Exact PET statistics, biopsy technique detail, the stage-by-stage survival percentages and the full TNM tables (the slides send you to the TNM guide)."}},
"r8-asthma":{exam:{ask:"Usually a set of children and which has uncontrolled asthma by the CTS criteria, which toddler meets the modified Asthma Predictive Index, how to diagnose asthma in a preschooler, or the next treatment step for a child of a given age.",know:["Controlled: daytime ≤ 2 days/week, night < 1/week, reliever ≤ 2 doses/week, normal activity, no absences, mild infrequent exacerbations, FEV1/PEF ≥ 90% best","≥ 6 years: spirometry FEV1/FVC < 0.8-0.9 with ≥ 12% FEV1 rise (adults also ≥ 200 mL)","Poor ICS response: check diagnosis, technique, adherence, triggers, comorbidities first","1-5 years: documented obstruction + documented reversibility (SABA ± OCS or 3-month medium-dose ICS trial) + no alternative diagnosis; parental report acceptable","mAPI (1-3 y): ≥ 4 wheezes/year (1 MD-confirmed) + 1 major (parent asthma, atopic dermatitis, aeroallergen) or 2 minor (wheeze apart from colds, eosinophils ≥ 4%, milk/egg/peanut); predicts persistence only","Ladders: < 5 medium ICS → + LTRA; 6-11 medium ICS → + LABA or LTRA; ≥ 12 + LABA → medium ICS → + LTRA; prednisone last"],recog:["Red flags: onset before 6 months, productive daily cough, stridor, coughing with feeds, asymmetric signs (foreign body), family history of CF, failure to thrive, clubbing","Food allergy alone is only a minor API criterion; a parent's eczema or rhinitis is not a criterion","Daily reliever before sport or one night waking a week already means uncontrolled"],skip:"The adherence study numbers, the full ICS equivalence table and the wheeze phenotype curves."}},
"r8-cf":{exam:{ask:"Usually a statement-picking question about the CF gene or CFTR, an inheritance risk, 'which is not a complication of CF', the sweat chloride cut-off and how to confirm it, the organism linked to rapid decline, which therapy is least useful, or how Trikafta works.",know:["Autosomal recessive, carriers 1 in 25-30; chromosome 7 long arm; F508del (3 bp deletion) on 70% of CF chromosomes; > 2000 mutations","CFTR = chloride channel in all epithelia; classes I-III severe (F508del is class II, trafficking); little working CFTR prevents complications","Lung: abnormal ion transport → impaired ciliary clearance of inspissated mucus → infection → inflammation; bronchiectasis, ABPA, pneumothorax, hemoptysis, cor pulmonale","GI: meconium ileus, DIOS, rectal prolapse, pancreatic insufficiency (ADEK deficiency), pancreatitis, CFRD, hepatobiliary disease; males CBAVD","Sweat Cl > 60 consistent, 30-60 borderline, < 30 negative; every positive confirmed by mutation analysis","Ontario screen IRT → 39 + 2 panel → sequencing; CF-SPID = sweat 30-60 after a positive screen","Pseudomonas rises with age; B. cepacia → rapid decline; DNase, hypertonic saline, azithromycin, chest physio, enzymes; transplant if FEV1 < 30%","Trikafta (elexacaftor/tezacaftor/ivacaftor) restores function of the mutated protein; watch the liver"],recog:["Newborn with delayed meconium, distension and echogenic bowel = meconium ileus","Infant with recurrent pneumonias, poor growth and chronic cough (missed CF)","School-age child with chronic wet cough, sinusitis, good growth and a borderline sweat (milder CFTR dysfunction)","Nasal polyps and clubbing in a child"],skip:"CF history dates, Canadian registry percentages, trial graphs and the full list of mutations with variable sweat tests."}}
});

// Week 9 · exam calibration (from the Respiratory question bank, searched by topic; the module objectives and summary slides; and the high-yield notes)
Object.assign(BK.cal,{
"r9-integ":{exam:{ask:"Anatomy questions in clinical dress: which nerve carries taste or touch from part of the tongue, which artery a tongue embolus blocked, which palatal or pharyngeal muscle is the nerve exception, which structure lies in front of or behind the esophagus, and which nerve or artery supplies its upper third.",know:["Tongue motor = XII except palatoglossus (X); body: touch V3 (lingual), taste VII (chorda tympani); root: touch and taste IX","Lingual artery is a branch of the external carotid and runs deep to hyoglossus; the hypoglossal nerve runs with it","Pharynx and palate motor = X, except stylopharyngeus (IX) and tensor palati (V3); tensor palati tenses the palate, levator elevates it","Esophagus C6-T10; upper 1/3 skeletal, middle mixed, lower smooth; LES is not a true sphincter","Esophagus is posterior to the trachea, anterolateral (right) to the thoracic aorta, and has the left bronchus and aortic arch in front; thoracic duct and azygos behind","Upper esophagus: recurrent laryngeal nerves and inferior thyroid arteries; lower: vagal esophageal plexus, left gastric vessels; varices from portal hypertension"],recog:["Numb, paralysed tongue after an embolus = external carotid branch (lingual artery)","Food stuck in the piriform recess; internal laryngeal nerve injury numbs the larynx","Foramen cecum = thyroglossal duct origin"],skip:"Muscle origins and insertions (the notes say they are not to be memorised), the soft palate's minor muscles and esophageal histology detail."}},
"r9-thyroid":{exam:{ask:"Usually a nodule case: the next step (TSH, then RAI scan for a low TSH or ultrasound otherwise, then FNA), which features are concerning for malignancy, which biopsy to choose and why, what a TI-RADS or Bethesda result means for management, or which cancer fits a description.",know:["Risk factors: child, male, first-degree relative, neck radiation; symptoms dysphagia, hoarseness, stridor, growth; signs firm/fixed mass, suspicious nodes","TSH is the only lab test; low TSH → RAI scan (hot = benign, treat hyperthyroidism; cold → ultrasound); normal or high → ultrasound","TI-RADS: taller than wide, extrathyroidal extension and punctate echogenic foci score 3 each; FNA at ≥ 2.5 cm (TR3), ≥ 1.5 cm (TR4), ≥ 1 cm (TR5)","FNAB, not core or incisional biopsy, for thyroid nodules (vascular, seeding, hematoma)","Bethesda II benign (low risk), VI malignant (97-100%); benign + TR3 → follow-up, benign + TR5 → repeat FNA, malignant → surgery","Papillary 85-90%: nuclear grooves, clearing and inclusions on FNA, lymphatic spread, good prognosis; follicular carcinoma = adenoma plus capsular/vascular invasion, hematogenous","Anaplastic: rapid, lethal, no RAI response; medullary: C-cells, calcitonin, amyloid, RET, MEN 2"],recog:["Low TSH with a nodule → nuclear (RAI) scan, not surgery","A cyst that vanishes with FNA and does not return = benign cyst","Diffuse goitre + thyrotoxicosis = Graves'; hypothyroid with Hurthle cells = Hashimoto"],skip:"AJCC staging tables, the ATA recurrence percentages, needle gauges and fixatives, and the Choosing Wisely list wording."}},
"r9-hnmass":{exam:{ask:"Mostly cases: the most likely cause of a neck mass from age, site and duration; the exam and red flags for a head and neck cancer; HPV-positive vs negative statements; and salivary questions (stone vs infection, its treatment, what to do with a benign parotid tumour).",know:["Midline mass = thyroid 90% of the time; lateral mass by rule of 7s (days infection, weeks-months neoplasm, years congenital) and age (< 16 congenital, > 40 neoplastic)","80% rule: an elderly patient's lateral neck mass is cancer until proven otherwise","Stones: submandibular, pain worse with meals, 90% submandibular radiopaque; complications fistula, suppurative sialadenitis, stricture","Acute sialadenitis: S. aureus, dehydration, pus at the duct; massage, warm compresses, hydration, sialagogues, antibiotics","Salivary tumours > 80% parotid; smaller gland = more likely malignant (25 / 50 / 75%); all salivary gland masses are excised, preserving the facial nerve; only Warthin's links to smoking","HPV-16 causes ~90% of HPV+ HNSCC, at tonsil and base of tongue; HPV+ patients are younger, healthier non-smokers with better prognosis","Red flags: unilateral, persistent > 3 weeks, referred otalgia, odynophagia, dysphagia, weight loss, hoarseness, stridor → refer to Otolaryngology"],recog:["Warm, tender, diffusely enlarged parotid with pus at Stenson's duct after dehydration = acute parotitis","Sore throat and ear pain on one side with a normal ear and mouth = oropharyngeal cancer until proven otherwise","Facial nerve weakness with a parotid mass = worrisome for malignancy"],skip:"Global SCC incidence figures, salivary embryology and saliva composition numbers."}}
});

// Week 9 (second half) · exam calibration (from the Respiratory question bank, searched by topic; the module objectives and summary slides; and the high-yield notes)
Object.assign(BK.cal,{
"r9-neckinf":{exam:{ask:"Usually a management stem (otherwise healthy patient with a deep neck infection: which regimen, drain or not) or a recognition item that sets Lemierre's syndrome against rhinocerebral mucormycosis; sometimes an organism-matching question (unvaccinated child with drooling and stridor, organism of otitis externa or sinusitis).",know:["Oral flora: streptococci (viridans group) + oral anaerobes (Peptostreptococcus, Fusobacterium); skin: S. aureus, group A strep","Otitis externa = Pseudomonas; sinusitis/otitis media = S. pneumoniae, H. influenzae, M. catarrhalis, S. aureus","Epiglottitis = Hib; diphtheria = grey pharyngeal membrane + toxin myocarditis","Deep neck infection: CT, incision and drainage, ceftriaxone + Flagyl; add vancomycin for MRSA risk; pip-tazo if immunocompromised or health-care associated","Lemierre's: Fusobacterium necrophorum IJ thrombophlebitis after pharyngitis; rigors despite antibiotics, IJ induration, septic emboli; CT with contrast; ceftriaxone + Flagyl, drain","Mucormycosis: aseptate angio-invasive mold; DKA, leukemia, steroids, deferoxamine; debridement + liposomal amphotericin; very high mortality"],recog:["Sore throat a few days ago, now rigors and a tender, indurated neck along the IJ = Lemierre's","Diabetic in DKA with fast fever, sinus pain, headache, nasal discharge and a black palate = mucormycosis","Drooling, febrile, stridulous unvaccinated toddler = epiglottitis (Hib)","Fusobacterium in a blood culture is real, not a contaminant"],skip:"The Gram positive flow chart recap, the fungal classification table and the names of the historical syndromes beyond Lemierre's."}},
"r9-paedmass":{exam:{ask:"Short case stems: a child's midline, fluctuant mass after a URI that rises with tongue protrusion; a differential for a midline mass; true/false on how often paediatric masses are malignant or congenital, whether they are diagnosed at birth, and how lymphatic malformations are treated.",know:["Adult = neoplastic; child = congenital (> 50%) > inflammatory > neoplastic; branchial 17%, TGDC 16%","Congenital does not mean diagnosed at birth","Firm = infection or malignancy; fluctuant = cyst or abscess; fixed = malignancy; nodes > 2 cm not typical; rapid growth = infection or malignancy","Midline: dermoid, TGDC (also lymphatic malformation); lateral: branchial, thymic; laryngeal: saccular cyst, laryngocele","TGDC: 70% of congenital cysts, 65% infrahyoid, midline, enlarges after URI, elevates on tongue protrusion","Second branchial: > 90% of branchial anomalies, 80% by age 5, complete excision (3% vs 20% recurrence after prior incomplete surgery or drainage)","Lymphatic malformation: 90% before 2, posterior triangle, soft, changes size, macrocystic > 2 mL; MRI; sclerotherapy or surgery (treatment of choice)"],recog:["Midline mass that moves up when the tongue is protruded = thyroglossal duct cyst","Lateral neck swelling with each cold and a draining pinhole low in the neck = second branchial anomaly","Soft, lobulated posterior-triangle mass in an infant, fixed deep = lymphatic malformation","Ultrasound first to tell solid from cystic; CT needs sedation under 5"],skip:"Pharyngeal arch embryology details beyond the 1st cleft (ear canal) and 2nd arch overgrowth, and the stepladder incision technique."}},
"r9-stridor":{exam:{ask:"Anatomy true/false (narrowest point, complete ring), 'where is the obstruction' from the timing of the stridor, croup recognition and first-line management, and foreign body stems: the most common object, and the next step when the child looks fine after a witnessed choking episode.",know:["Stridor type depends on level: inspiratory supraglottic/glottic, biphasic subglottic, expiratory lower airway","Child: larynx high and anterior (C4 → C6/7), large floppy epiglottis, narrowest at the cricoid (the only complete ring)","Croup: commonest cause of stridor; viral (parainfluenza, RSV, influenza); 6 months-3 years; barking cough, inspiratory stridor, hoarseness, low fever; steeple sign","Croup treatment: hydration, cold humidification; nebulized epinephrine and steroids if moderate-severe; intubation rare","FB: ages 1-3, boys, vegetable matter 70-80%; acute, asymptomatic (hours-weeks), complication phases","Inspiratory/expiratory CXR or decubitus films for air trapping; rigid bronchoscopy if 1 of history, exam or x-ray is positive"],recog:["Barking cough and inspiratory stridor in a 2-year-old with a low fever = croup","Steeple sign on a frontal neck film = croup","Biphasic stridor after a past intubation = subglottic stenosis","Choked on a nut or carrot, now well = still scope (asymptomatic phase)","Unilateral decreased breath sounds or wheeze after an unwitnessed choking episode = foreign body"],skip:"The NYC building analogies and the instruments used for rigid bronchoscopy."}}
});

// Week 6 (first half) · plain-English primers
Object.assign(BK.story,{
"r6-histo":`<p>Think of the lung as an upside-down tree. The trunk is the trachea, the big branches are the bronchi, the twigs are the bronchioles, and the leaves are the alveoli. From trachea to alveoli the tubes split about 23 times, and the blood vessels branch right alongside them.</p>
<p>Most of the tree is plumbing. The trachea, bronchi and bronchioles down to the terminal bronchioles only carry air; no oxygen crosses their walls. Only at the very end, in the acinus (respiratory bronchioles, alveolar ducts and alveolar sacs), do the walls become thin enough for gas to pass into blood.</p>
<p>The big airways are built to stay open and stay clean. They have cartilage to hold them open, glands and goblet cells to make mucus, and a carpet of cilia that beats the mucus upward like an escalator, carrying trapped dust and germs away from the deep lung. The small bronchioles have no cartilage or glands, just a ring of muscle that can squeeze.</p>
<p>The alveolar wall is a sandwich only a few cells thick: a flat type 1 cell on the air side, a little connective tissue in the middle, and the capillary's lining cell on the blood side. Type 2 cells, scattered among the flat ones, make surfactant. Macrophages wander the air spaces and eat whatever gets that far, because there are no cilia down there.</p>
<p>Once you know these parts, lung disease sorts itself out. Asthma and chronic bronchitis are airway diseases: a thickened, mucus-filled wall. Pneumonia fills the air spaces with pus cells. Fibrosis thickens the alveolar wall with scar.</p>`,
"r6-thorax":`<p>The lungs live inside a cage of 12 pairs of ribs, the sternum and the spine. The bump where the top of the sternum joins its body, the sternal angle, is a handy landmark: it is level with the 2nd rib and with the point where the trachea splits.</p>
<p>The diaphragm, a dome of muscle under the lungs, does almost all the work of a quiet breath in. Its nerve, the phrenic, comes from the neck (C3 to C5), which is why a back injury lower down does not stop breathing. Breathing out quietly needs no muscle at all: the stretched lungs simply recoil. Only when you blow hard do the abdominal muscles and internal intercostals squeeze.</p>
<p>Between the ribs, a vein, an artery and a nerve run in a groove on the underside of each rib, in that order from top to bottom. So when you put a needle into the chest to drain fluid, you slide it in just above a rib, well away from the bundle under the rib above.</p>
<p>Each lung sits in a double-layered bag, the pleura. The inner layer is stuck to the lung and feels nothing; the outer layer lines the chest wall and is very sensitive. A thin film of fluid between them holds the lung against the wall, the way two wet glass slides stick together. If air gets in (a pneumothorax), the seal breaks and the lung collapses. Fluid in the chest sinks to the lowest corner, the costodiaphragmatic recess, so that is where you drain it.</p>
<p>The right lung has three lobes and the left two, because the heart takes up room on the left. At each lung's root, the pulmonary artery sits on top, the veins at the front and bottom, and the bronchus at the back; on the right, one extra bronchus climbs above the artery. The right main bronchus is short, wide and nearly vertical, so a swallowed toy that goes down the wrong way usually ends up on the right.</p>
<p>The lung has two blood supplies: pulmonary arteries bring dark blood to pick up oxygen, while small bronchial arteries feed the lung's own tissue. Pain from the lung itself is felt vaguely on the chest wall, but pain from the pleura over the diaphragm travels in the phrenic nerve and is felt at the shoulder.</p>`,
"r6-neck":`<p>The neck is a crowded corridor: everything going between the head, chest and arms squeezes through it. To keep order, the structures are wrapped in sleeves of tough fascia, and those sleeves also decide where an infection can travel.</p>
<p>There is an outer sleeve around the whole neck (investing fascia) that also wraps the big strap-like SCM and trapezius muscles. In front, another sleeve (pretracheal) wraps the windpipe, gullet, thyroid gland and the thin strap muscles over them. At the back, a sleeve around the spine (prevertebral) wraps the spinal muscles such as the scalenes. On each side, a tube called the carotid sheath carries the carotid artery, the internal jugular vein and the vagus nerve.</p>
<p>Between the throat and the spine is a potential space, the retropharyngeal space, that runs straight down into the chest. That is why a neck infection can turn into a chest infection.</p>
<p>The thyroid sits low in the front of the neck, under the strap muscles, wrapped around the windpipe. Its arteries come from above (external carotid) and below (subclavian), and the lower one runs right beside the recurrent laryngeal nerve, which moves the vocal cords. Cut that nerve in thyroid surgery and the voice turns hoarse; take out the tiny parathyroid glands on the back of the thyroid and blood calcium falls.</p>
<p>Many neck questions are really nerve questions. The ansa cervicalis, a little loop from C1 to C3, works the strap muscles that pull the voice box down when you swallow. The spinal accessory nerve shrugs the shoulders and turns the head. The hypoglossal moves the tongue. The phrenic runs down the front of the anterior scalene on its way to the diaphragm. The sympathetic chain lies behind the carotid sheath; damage it and the eyelid droops and the pupil shrinks (Horner's syndrome).</p>
<p>Finally, lymph from the whole head drains into nodes along the internal jugular vein. Surgeons divide these into six levels when they remove nodes for cancer.</p>`,
"r6-vent":`<p>Breathing in is work: the diaphragm pulls down, the chest gets bigger, the pressure inside drops, and air rushes in. Breathing out at rest is free: the lungs are elastic and simply spring back.</p>
<p>Not all of each breath is useful. The first 150 mL or so fills the windpipe and bronchi, where no gas exchange happens, and is breathed straight back out. So with a 500 mL breath, only about 350 mL reaches the alveoli. Breathing fast and shallow wastes a bigger share on this dead space. What matters for clearing CO2 is the air that actually reaches the alveoli each minute: halve it and the CO2 in the blood doubles.</p>
<p>How easily the lungs stretch is their compliance. Floppy, emphysematous lungs stretch too easily; scarred, fibrotic lungs barely stretch at all. Part of what makes lungs stiff is surface tension in the wet lining of the alveoli, which tries to make them collapse, especially the small ones. Surfactant, made by type 2 cells, cancels much of that tension. Premature babies without it have stiff lungs that collapse, and they work very hard to breathe.</p>
<p>Gravity matters too. The lung hangs in the chest like a wet sponge, so the bottom is squashed and the top stretched. The squashed bottom has more room to expand, so it gets more of each breath. At rest, the lung's pull inward and the chest wall's spring outward balance each other; that balance point is FRC. Let air into the pleura and both sides get their way: the lung collapses and the chest wall springs out.</p>
<p>Air meets most resistance in the medium-sized bronchi, not in the tiny airways, because there are so many tiny ones side by side. Bigger lung volumes pull the airways open, and salbutamol relaxes their muscle. When you blow out hard, though, the pressure around the airways squeezes them shut partway, so beyond a point blowing harder does not blow faster. This squeeze is much worse in COPD.</p>
<p>The brainstem runs breathing automatically. Its main input is CO2: sensors in the medulla feel the acid that CO2 makes in the brain fluid and adjust breathing minute by minute. Sensors in the carotid body watch oxygen and acid in the blood; they matter when oxygen is low, when CO2 has been high so long that the brain sensors are blunted (some COPD patients), and in metabolic acidosis.</p>`
});

// Week 6 (second half) · plain-English primers
Object.assign(BK.story,{
"r6-pft":`<p>Pulmonary function tests ask three questions about the lungs: can air get out quickly, how much air do the lungs hold, and does gas cross into the blood? Each question has its own test, and you read them in that order.</p>
<p>Spirometry is the first. The patient takes the deepest breath they can and blows it all out as hard and as long as possible. The machine records how much comes out in the first second (FEV1) and in total (FVC). Healthy lungs push out most of their air in that first second, so FEV1/FVC is high. When the airways are narrowed, as in asthma or COPD, air trickles out slowly: the ratio falls below about 0.7 and the flow-volume loop looks scooped out. How low the FEV1 is tells you how severe it is, and a big jump after a puff of bronchodilator (more than 12% and 200 mL) suggests asthma.</p>
<p>Spirometry cannot see the air that never leaves, so the next test measures total lung volumes, usually by sitting the patient in a sealed glass box and using Boyle's law. Too much air (TLC above about 120%) means hyperinflation; too much left behind after a full breath out (high RV) means gas trapping; too little (TLC below about 80%) means restriction.</p>
<p>A small lung can be small for two reasons: the lung tissue itself is stiff and scarred, or the chest wall and muscles cannot expand a normal lung. The diffusion test (DLCO), a breath of air with a trace of carbon monoxide, tells them apart. If the tissue is diseased, less carbon monoxide gets into the blood; if only the chest wall is the problem, DLCO is normal.</p>
<p>Sometimes DLCO is the only abnormal result. Then the airways and volumes are fine but something is wrong where gas meets blood: too little hemoglobin (anemia), blocked or high-pressure pulmonary vessels (embolism, pulmonary hypertension), or very early lung disease.</p>
<p>All of this is judged against "normal" for a person of the same age, sex and height. For decades the equations also lowered expectations for Black and Asian patients, which hid disease. Current guidelines, and London's hospitals since 2023, use race-neutral equations.</p>`,
"r6-obstr":`<p>COPD and asthma both make it hard to breathe out, but for different reasons. In COPD, usually after years of smoking, the tiny elastic attachments that hold small airways open are destroyed and the airways are scarred and full of mucus. The damage is permanent, so the obstruction is fixed. In asthma the airways are inflamed and twitchy: they swell, fill with mucus and clamp down, then open again, so the obstruction comes and goes.</p>
<p>That difference shows on spirometry. COPD is confirmed when the FEV1/FVC ratio is still below 0.7 after a bronchodilator, and its stage depends on how low the FEV1 is. Asthma is proven by showing the obstruction is variable: a 12% and 200 mL rise in FEV1 after a bronchodilator, swings in peak flow, or a positive methacholine challenge if spirometry happens to be normal that day.</p>
<p>Narrow airways empty slowly. During exercise people breathe faster, so there is less time to breathe out, and each breath starts before the last one has finished leaving. The lungs climb to a higher and higher volume, where breathing is stiff and hard work, and there is no room left for a bigger breath. This is dynamic hyperinflation, and it is why these patients stop on exertion. Bronchodilators help by letting the lungs empty.</p>
<p>COPD treatment is a staircase. Stopping smoking comes first, because it is the only thing that slows the loss of lung function. Then come a reliever inhaler, long-acting bronchodilators, pulmonary rehabilitation, inhaled steroids for those who keep having flare-ups, oxygen and, for a few, surgery or transplant.</p>
<p>Asthma treatment starts from the inflammation. After confirming the diagnosis and teaching the patient, the backbone is a daily inhaled steroid, with a reliever as needed, and add-ons such as a long-acting β-agonist when that is not enough. If asthma stays bad, first check the basics (is the inhaler used, and used properly? is it really asthma?) before calling it severe and testing which inflammation drives it, so a targeted biologic can be chosen.</p>`,
"r6-pharm":`<p>Airway muscle is pulled two ways. The vagus nerve releases acetylcholine onto M3 receptors and tightens the airways; adrenaline in the blood acts on β2 receptors and relaxes them. Most bronchodilators simply boost the β2 side or block the M3 side.</p>
<p>The best way to get these drugs in is to breathe them. Particles of 1-5 micrometres land in the airways; bigger ones stick in the mouth and smaller ones are breathed back out. Only a small fraction of each puff reaches the lungs and most is swallowed, but good inhaled drugs are destroyed by the liver on the way through, so very little reaches the rest of the body. Spacers help puffers work better; dry powder inhalers need a strong, fast breath.</p>
<p>β2 agonists such as salbutamol (short acting) and formoterol or salmeterol (long acting) raise cAMP in the muscle and relax it. Their side effects follow from β receptors elsewhere: shaking, a racing heart, low potassium. Use them too often and they stop working as well. A long-acting β-agonist on its own in asthma increased deaths, so it must always come with an inhaled steroid. Anticholinergics such as ipratropium (a few hours) and tiotropium (a whole day) block the vagal signal; they mostly cause a dry mouth. Theophylline and even coffee are weak extras.</p>
<p>Inhaled steroids treat the inflammation underneath asthma: fewer inflammatory cells, less mucus, calmer airways, fewer attacks and fewer deaths. They work slowly, over hours to days, and their main local side effects are a sore mouth, hoarse voice and thrush. They are cleared by the liver enzyme CYP3A4. If a drug such as ritonavir blocks that enzyme, the steroid builds up in the blood and a patient on only an inhaler can become Cushingoid.</p>
<p>Other anti-inflammatories have narrow roles: montelukast blocks leukotrienes (useful for rhinitis and exercise-triggered symptoms), roflumilast helps severe bronchitic COPD. For severe asthma, injected antibodies target one piece of the type 2 cascade: IgE (omalizumab), IL-5 or its receptor (mepolizumab, reslizumab, benralizumab), IL-4 and IL-13 (dupilumab) or TSLP (tezepelumab). Current COPD guidelines pick long-acting bronchodilators by symptoms and flare-up risk, adding an inhaled steroid only for those at high risk.</p>`
});

// Week 7 · plain-English primers (first half)
Object.assign(BK.story,{
"r7-gas":`<p>Every cell burns fuel with oxygen: oxygen sits at the end of the electron transport chain and lets it keep making ATP. At rest you use about 3.5 mL of oxygen per kilogram per minute, and in hard exercise many times that. Plasma can only dissolve a tiny amount (0.3 mL per 100 mL at a normal PaO2), nowhere near enough, so almost all oxygen rides on hemoglobin.</p>
<p>Hemoglobin's four chains help each other. The first oxygen is hard to load, but each one that binds relaxes the molecule and makes the next easier, so the saturation curve is an S shape. That shape is clever: in the lungs you sit on the flat top, where a drop in PO2 barely changes loading; in the tissues you are on the steep slope, where a small drop in PO2 releases a lot of oxygen. The catch is that a pulse oximeter, which reads saturation, stays reassuring while PO2 falls quite far.</p>
<p>Hypoxia means the tissues are not getting enough oxygen. That can be because the blood's PO2 is low (hypoxemia), because there is too little hemoglobin (anemia), because hemoglobin is blocked (carbon monoxide, which binds 240 times more tightly than oxygen and fools the pulse oximeter), or because the heart is not pumping enough blood.</p>
<p>When PaO2 is low there are four lung reasons. If you simply breathe too little (opioids, weak muscles), CO2 builds up in the alveoli and pushes oxygen out. The alveolar gas equation (150 minus PaCO2 divided by 0.8, on room air) tells you what the alveolar PO2 should be; if the arterial value is close to it, the lung itself is fine and the problem is hypoventilation.</p>
<p>If the gap between alveolar and arterial oxygen (the A-a gradient) is bigger than age/4 + 4, the lung is failing to transfer oxygen. Either blood is bypassing ventilated alveoli (shunt, which extra oxygen cannot fix), the membrane is thickened (diffusion limitation, as in fibrosis), or, most often, air and blood are going to different places (V/Q mismatch).</p>
<p>Think of each alveolus as a balance between air coming in and blood washing gas away. Block the air and the unit looks like venous blood: a shunt. Block the blood and it looks like room air: dead space. Pneumonia and edema push units toward shunt; a pulmonary embolus or emphysema pushes them toward dead space. Even a healthy upright lung has high V/Q at the top and low at the bottom, and because the curve is flat at the top, the over-ventilated units cannot make up for the under-ventilated ones.</p>`,
"r7-abg":`<p>An arterial blood gas tells you two things at once: whether the blood is too acid or too alkaline, and how well it is being oxygenated. Know the normals cold: pH 7.40, PaCO2 40, bicarbonate 24 and PaO2 80 to 100.</p>
<p>Start with the pH. Below normal is acidemia, above is alkalemia. Then ask which value explains it. CO2 acts as an acid, so a high PaCO2 with a low pH is a respiratory acidosis (breathing too little); a low PaCO2 with a high pH is a respiratory alkalosis (breathing too much). Bicarbonate is a base, so a low bicarbonate with a low pH is a metabolic acidosis and a high bicarbonate with a high pH is a metabolic alkalosis.</p>
<p>The body then tries to pull the pH back by moving the other value in the same direction. If CO2 rises, the kidneys hold on to bicarbonate; if bicarbonate falls, you breathe faster to blow off CO2. Compensation never fully corrects the pH.</p>
<p>How much the other value moves tells you the timing. In the first hours of a respiratory acidosis bicarbonate only rises about 1 for every 10 of CO2; after days of kidney work it rises about 3 per 10. If the measured value is far from what you expect, there is a second problem hiding behind the first.</p>
<p>Finally use the same gas for oxygenation: calculate the A-a gradient. A sleepy overdose patient with a high CO2 and a normal gradient is simply hypoventilating; a breathless patient with a low CO2 and a normal-looking PaO2 can still have a wide gradient, which points to a V/Q problem such as a pulmonary embolus.</p>`,
"r7-pht":`<p>The lungs normally run at low pressure: the mean pressure in the pulmonary artery is about 15 mmHg. Pulmonary hypertension means that mean pressure is above 20 at rest. The problem is not the number itself but what it does to the right ventricle, a thin-walled pump built for low pressure.</p>
<p>At first the right ventricle thickens and keeps up. Eventually it dilates and fails, and the patient gets breathless on exertion, tired and swollen, and later has chest pain, fainting and fluid in the abdomen. How well the right ventricle copes decides how the patient feels and how long they live.</p>
<p>Most pulmonary hypertension is a complication of something else: left heart disease backing pressure into the lungs, or chronic lung disease and low blood oxygen. Rarer forms are pulmonary arterial hypertension, where the artery walls themselves overgrow, and chronic clots that never dissolved (CTEPH), which is the one form that surgery can cure.</p>
<p>Because the breathlessness is vague, patients are often told they are unfit or have asthma for months. Clues are a loud second heart sound, a heaving right ventricle, a raised JVP, big pulmonary arteries on the chest X-ray, right-sided strain on the ECG, and breathing tests that are normal except for a low DLCO. An echo is the first test; a catheter in the right heart proves it and checks that the left heart is not the cause.</p>
<p>Treatment depends on the cause. Heart-related and lung-related cases are treated through the heart or lung (diuretics, oxygen, CPAP). Pulmonary arterial hypertension has its own drugs, which block endothelin or boost the nitric oxide and prostacyclin pathways. Chronic clots are anticoagulated and, where possible, removed surgically or opened with balloons. Because the disease is rare, care is shared with specialist PH centres.</p>`
});

// Week 7 (second half) · plain-English primers
Object.assign(BK.story,{
"r7-alv":`<p>Breathlessness has a long list of causes, so the first job is to sort it. Did it come on over minutes to hours, or over weeks to months? Is the problem in the heart, the lungs, or elsewhere (anemia, anxiety, an overactive thyroid)? Inside the lungs, is it the airways, the air sacs, the tissue between them, the blood vessels, the pleura or the chest wall? A few causes can kill quickly (heart attack, tamponade, tension pneumothorax, pulmonary embolism, severe asthma, choking, anaphylaxis) and come first.</p>
<p>This lecture is about the air sacs, the alveoli. They are tiny balloons wrapped in capillaries, and gas crosses a wall only a cell or two thick. If the balloons fill with something other than air, oxygen cannot get in. The three usual fillers are fluid, pus and blood.</p>
<p>Fluid usually comes from a failing heart backing up into the lungs. The clues are a high neck vein pressure, swollen legs and no fever. Pus means pneumonia: fever, coloured sputum, and crackles over one part of the lung, with a patch of white on the X-ray.</p>
<p>Pneumonia work-up is simple for most people: a history (who is this person, where have they been, what have they been exposed to), an exam and a chest X-ray, plus sputum tests. Only sicker patients need blood cultures, blood gases, blood work and a CT scan.</p>
<p>The setting tells you the likely germs. Out in the community, classic bacteria cause a sudden illness with purulent sputum, while "atypical" organisms like Mycoplasma cause a slower illness with a dry cough and symptoms outside the chest; in practice they are very hard to tell apart, and the X-ray cannot name the germ. Pneumonia caught in hospital usually comes from silently inhaling mouth bacteria, mostly gram-negative rods, so treatment must cover them. In someone with a weak immune system the list of possible germs is so long that doctors often need a bronchoscopy to find the cause.</p>`,
"r7-ild":`<p>Between the air sacs is a thin layer of tissue called the interstitium. Interstitial lung diseases thicken and scar this layer, so the lungs become small and stiff and oxygen has a harder time crossing. People get slowly more breathless and have a dry cough, because the air spaces are not full of pus.</p>
<p>Idiopathic pulmonary fibrosis is the classic example: scarring of unknown cause in an older adult. The doctor hears fine crackles at the bottom of both lungs, may see clubbed fingers, and breathing tests show small lungs with poor gas transfer while airflow itself is not blocked. The CT shows a lacework of small cysts at the edges and bases of the lungs, called honeycombing, which is the end stage of the scarring.</p>
<p>Because the picture is so typical, IPF can usually be diagnosed without a lung biopsy, once other causes of lung scarring have been ruled out. Only unusual cases need surgery to get tissue. The outlook is poor (on average 4 to 5 years), steroids do not help, and the main treatments are two drugs that slow scarring (pirfenidone and nintedanib) and lung transplant.</p>
<p>Sarcoidosis is different. It usually affects younger adults and causes clumps of immune cells (granulomas) along the lymph channels of the lung and in the lymph nodes. People may feel tired or achy and have a cough, but the chest often sounds normal and breathing tests may be normal too.</p>
<p>On X-ray sarcoidosis is described in four types: swollen lymph nodes at both lung roots only, nodes plus lung shadows, lung shadows only, and scarring of the upper lobes. These are types, not steps a patient must pass through. Unlike IPF, sarcoidosis always needs a biopsy to confirm it, usually through a bronchoscope or from a lymph node.</p>`,
"r7-sleep":`<p>When we fall asleep our brain cares less about rising carbon dioxide or falling oxygen, and the muscles that hold the throat open relax. For most people this only means slightly shallower breathing.</p>
<p>In obstructive sleep apnea the throat is narrow or floppy enough that it collapses with each breath in: the chest keeps trying to breathe, but no air (or too little) gets through until the brain briefly wakes up and the throat reopens. This can happen dozens of times an hour. Being overweight is the biggest risk, along with a small or set-back jaw, big tonsils or a large tongue.</p>
<p>The clues are loud snoring, a partner who sees pauses in breathing, waking up gasping, and feeling sleepy in the day. Two short questionnaires help: the Epworth score asks how likely you are to doze in everyday situations, and STOP-BANG adds snoring, tiredness, observed pauses, high blood pressure, BMI, age, neck size and sex to estimate risk.</p>
<p>The proper test is an overnight sleep study in a lab, which records brain waves, airflow, chest movement and oxygen. Each pause in breathing (apnea) and each partial drop (hypopnea) is counted, and the number per hour, the AHI, grades the apnea as mild, moderate or severe. An oximeter alone or a blood gas can miss it.</p>
<p>The usual treatment is CPAP: a quiet pump blows air through a mask to hold the throat open like a splint. It works very well if worn, though some find the mask hard. Others use a dental device that pulls the jaw forward, have surgery (removing big tonsils cures many children), and lose weight. Treatment mainly makes people less tired and stops the snoring, and lowers blood pressure a little.</p>
<p>Central sleep apnea is different: the brain stops sending the signal to breathe, so the chest does not even try. It is linked to heart failure, strokes, kidney disease and opioid painkillers. The cause is treated first, and a ventilator mask (BiPAP) that can give breaths on its own is used rather than plain CPAP.</p>`
});

// Week 8 (part 1) · plain-English primers
Object.assign(BK.story,{
"r8-hemop":`<p>The lung has two blood supplies. The pulmonary arteries bring all the blood from the right heart to the alveoli to pick up oxygen; they run at low pressure. The bronchial arteries are small branches of the aorta that feed the airway walls themselves; they run at full systemic pressure. When someone coughs up blood, one of these is leaking, and a leak from the high-pressure bronchial side can be fast and deadly.</p>
<p>Start with the airways. A simple chest cold (acute bronchitis) inflames the bronchial lining so it oozes streaks of blood into the phlegm, especially in smokers or people on blood thinners. Bronchiectasis is different: years of infection and inflammation have stretched the airways into floppy tubes that can't clear mucus, and the bronchial arteries around them become enlarged and twisted. When one of those breaks, the bleed can be massive.</p>
<p>Next, infections that eat lung tissue. A lung abscess (from Staph, pneumococcus, Klebsiella, or mouth bacteria after aspiration), reactivated TB, or a fungus like Aspergillus can hollow out a cavity and erode an artery in its wall. Ordinary atypical pneumonia, like Mycoplasma, inflames but rarely destroys, so it seldom causes a big bleed.</p>
<p>Then the alveoli themselves. In small-vessel vasculitis such as GPA, the immune system attacks the tiny capillaries in many organs, so the patient may also have nosebleeds, sinus trouble and blood in the urine. When the lung capillaries leak everywhere, both lungs fill with blood (diffuse alveolar hemorrhage); at bronchoscopy each wash comes back redder than the last. Cancer (especially squamous cell and adenocarcinoma) and malformed vessels (HHT) complete the list.</p>
<p>Managing a big bleed is about not drowning. Secure the airway, breathing and circulation, reverse any blood thinner, give tranexamic acid to help clots hold, and lie the patient on the bleeding side so blood pools in the bad lung and the good lung keeps working. Then find the source: CT shows where, bronchoscopy lets you look, sample and sometimes burn the bleeding spot, and an angiogram lets the radiologist plug the feeding artery with coils. Surgery to remove the bleeding part of the lung is the remaining option.</p>`,
"r8-pna":`<p>Pneumonia means the tiny air sacs have filled with pus and fluid because of an infection. You diagnose it when someone looks infected (fever, cough, purulent sputum, crackles) and a chest X-ray shows a new white patch. Most coughs are just viral colds; pneumonia is the one that comes with real lung signs, shortness of breath, or warning signs like confusion or low blood pressure.</p>
<p>Where the infection was caught matters. Community-acquired pneumonia comes from everyday germs: pneumococcus, Haemophilus and Mycoplasma top the list. Pneumonia that starts two or more days into a hospital stay, or on a ventilator, is caused by hospital germs that are more often resistant to antibiotics, such as Pseudomonas and MRSA.</p>
<p>The X-ray pattern gives a hint. Pneumococcus tends to fill a whole lobe with dense white (lobar pneumonia). Viruses and atypical bacteria like Mycoplasma cause a hazy, lacy pattern and a slower, milder illness (the "walking pneumonia"). Aspiration of mouth or stomach contents lands in the lowest parts of the lungs and can form abscesses.</p>
<p>Because cultures often come back empty, doctors treat empirically, choosing antibiotics by where the patient will be treated and how sick and frail they are. A healthy person at home gets a single simple antibiotic; someone with heart or lung disease gets a broader one; a hospitalized patient gets an IV β-lactam plus a macrolide, or a respiratory fluoroquinolone. CURB-65 (confusion, urea, breathing rate, blood pressure, age 65) helps decide who can go home and who needs admission or the ICU.</p>
<p>If the patient isn't better in a few days, ask why: the germ may be resistant, it may be a different germ, a complication such as an empyema or abscess may have formed, the diagnosis may be wrong, or the patient's immunity may be poor. A cavity in the upper lobe of someone who drinks heavily raises the worry of TB, so they go into airborne isolation while you look.</p>`,
"r8-tb":`<p>Tuberculosis is caused by Mycobacterium tuberculosis, which spreads through the air when someone with active lung TB coughs. About a third of the world carries it. In Canada most cases are in people born in countries where TB is common, and the highest rates are in the North.</p>
<p>Breathing in the germ doesn't always mean getting sick. The immune system usually walls it off: this is latent TB, and 90% of people with it never become ill. One in ten will develop active disease at some point, most often in the first year or two, or later if their immunity drops. Active TB in adults usually means the old infection has reawakened in the upper lungs, where it can hollow out cavities, cause weight loss and night sweats, and even spread to bones, kidneys, the brain's lining and other organs.</p>
<p>The skin test shows that someone has been infected, but it cannot tell you whether they have active disease. For that you need the germ itself: a stained sputum smear shows red "acid-fast" rods (though other mycobacteria look the same), a culture proves it but takes weeks, and a DNA amplification test gives a fast answer.</p>
<p>TB is curable. Latent TB needs one drug. Active TB needs several drugs together for six months (four at first, then isoniazid and rifampin for the last four), and in Ontario a health worker watches the patient take each dose, five days a week, so the germ never gets a chance to become resistant.</p>
<p>Other mycobacteria (MAI, M. kansasii, M. abscessus) can make lungs look exactly like TB on a scan, but they raise very different public health issues, are treated differently and have a different outlook.</p>`
});

// Week 8 (second half) · plain-English primers
Object.assign(BK.story,{
"r8-nodule":`<p>CT scans are done for all sorts of reasons, and they often catch a small round spot on the lung that nobody was looking for. A spot under 3 cm is a nodule; anything bigger is a mass. Most small nodules are harmless scars, old infections (granulomas) or benign growths such as hamartomas, but some are early lung cancers, which are the ones you most want to catch.</p>
<p>So the first job is to judge the risk. Some of it comes from the person: older, a smoker, emphysema, a relative with lung cancer. Some comes from the nodule itself: bigger, spiky-edged, in an upper lobe, and partly solid with a hazy rim. Calcium inside the nodule in a smooth, central, ringed or popcorn pattern is reassuring.</p>
<p>A tiny nodule is too small to biopsy and too small for a PET scan to see reliably, and it is rarely cancer, so the safe move is to repeat the CT after a set number of months. The Fleischner table tells you when, based on size and risk. If the nodule grows, it is behaving like a cancer and needs to be investigated.</p>
<p>When cancer is likely, the order of the work-up matters. First look for spread: a PET/CT (cancers burn glucose and light up) plus an MRI of the brain, which PET cannot assess. Then biopsy the spot that proves the highest stage, often an enlarged lymph node in the middle of the chest sampled with a needle through the airway (EBUS), so one procedure gives both the diagnosis and the stage.</p>
<p>The stage decides the treatment. Early cancers that have not spread are cut out or treated with radiation; cancers in the mediastinal nodes get chemotherapy and radiation together; cancers that have spread elsewhere get palliative treatment. Lung cancer can also show up as a blocked airway, a swollen face from a squashed superior vena cava, an apical (Pancoast) tumour, or a hormone-like syndrome such as SIADH.</p>`,
"r8-asthma":`<p>Asthma is inflamed airways that overreact: the muscle around them tightens and the lining swells and makes mucus, so the child coughs, wheezes and feels tight-chested, and it gets better with treatment. That swing, worse and then better, is what doctors try to show when they make the diagnosis.</p>
<p>From about age 6 a child can blow into a spirometer. Asthma shows as a low FEV1/FVC ratio that improves by at least 12% after a puffer. Peak flow and a methacholine or exercise challenge are back-up tests.</p>
<p>Once a child has asthma, the question at every visit is whether it is controlled. The rule is strict: symptoms or reliever use on no more than 2 days a week, waking less than once a week, normal activity, no missed school and only mild, rare flare-ups. Miss one and the asthma is uncontrolled. Before adding medicine, check whether the diagnosis is right, the inhaler is used properly with a spacer, the medicine is actually taken (often only about half of it is), and triggers like smoke, allergens, reflux or a runny nose are dealt with.</p>
<p>Treatment climbs a ladder: everyone gets education, trigger control, a written plan and a rescue puffer; the main controller is an inhaled steroid. If that is not enough, younger children have the steroid dose raised (and under 5, a leukotriene blocker added), while children 12 and up usually get a long-acting bronchodilator added in a combination inhaler.</p>
<p>Under 6, there is no breathing test, so the diagnosis is clinical: someone (ideally a clinician, but a convincing parent counts) has to see the wheeze, see it get better with a puffer, steroids or a 3-month steroid trial, and nothing should point to another cause. Red flags such as symptoms from early infancy, a wet cough every day, stridor, choking with feeds, one-sided signs, poor growth or clubbing mean look for something else, such as CF or an inhaled object.</p>
<p>Many toddlers wheeze only with colds and outgrow it. The modified Asthma Predictive Index helps tell parents which ones will probably still wheeze at school: frequent wheezing plus one strong marker (a parent with asthma, eczema, or an allergy to something breathed in) or two weaker ones (wheeze without colds, high eosinophils, a food allergy).</p>`,
"r8-cf":`<p>Cystic fibrosis is caused by a broken salt channel called CFTR. A child gets CF only when both copies of the gene, one from each parent, are faulty; parents who carry one copy are healthy. The commonest mistake in the gene, F508del, makes a misfolded protein that never reaches the cell surface.</p>
<p>CFTR normally lets chloride out onto surfaces such as the airway lining, and water follows. Without it the surface dries out and the mucus becomes thick and sticky. The cilia cannot sweep it away, bacteria settle in, and the body's inflammation damages the airways, which widen and scar (bronchiectasis). Over years this leads to infections with Pseudomonas, coughing blood, collapsed lung and finally a strained right heart.</p>
<p>The same thick secretions block other tubes. A newborn's bowel can be plugged with sticky meconium. The pancreas cannot deliver its enzymes, so fat and the vitamins A, D, E and K are not absorbed and the child does not grow. Later come diabetes, liver and gallbladder disease, sinus disease with nasal polyps, and in boys an absent vas deferens. The sweat gland does the opposite: it cannot pull salt back, so sweat is salty.</p>
<p>That salty sweat is the test. A sweat chloride above 60 means CF, 30 to 60 is borderline, and every positive result is confirmed by finding the gene mutations. In Ontario almost every baby is screened at birth: a high pancreatic enzyme in the blood spot leads to a gene panel and then gene sequencing, so most children are diagnosed before they are sick. Babies with an unclear result are followed closely because some go on to develop CF features.</p>
<p>Treatment works on every link of the chain: clearing mucus (chest physiotherapy, vests, exercise, DNase and salty-water nebulisers), fighting bacteria (especially Pseudomonas, with inhaled and IV antibiotics), calming inflammation (azithromycin), and feeding the child (enzymes, vitamins and extra calories). Transplant is for end-stage lungs.</p>
<p>The biggest change is CFTR modulators such as Trikafta, pills that help the patient's own faulty protein reach the surface and open. Lung function jumps, sweat salt falls, weight rises and deaths and transplants drop sharply, though the liver must be watched. Half of Canadians born with CF today are expected to live past 64.</p>`
});

// Week 9 · plain-English primers
Object.assign(BK.story,{
"r9-integ":`<p>Behind your nose and mouth is one shared tube, the pharynx, that air and food both use. Air goes forward into the larynx and trachea; food goes back into the esophagus. Swallowing is the trick of sending each down the right path: the soft palate lifts to seal off the nose, the larynx rises, and three overlapping constrictor muscles squeeze the food downward like a hand closing from the top.</p>
<p>The tongue is really two organs stuck together. The front two-thirds sits in the mouth and moves; the back third sits in the throat. Because they grew from different parts of the embryo, they are wired differently: the front feels touch through a branch of the trigeminal nerve and tastes through the facial nerve, while the back does both through the glossopharyngeal nerve. Almost every tongue muscle is moved by the hypoglossal nerve. The little pit where the two parts meet is where the thyroid gland started before it moved down into the neck.</p>
<p>The pharynx has three floors: the nasopharynx behind the nose (with the adenoids and the opening of the ear tube), the oropharynx behind the mouth (with the palatine tonsils), and the laryngopharynx around the entrance to the larynx, where two side pockets catch fish bones. The vagus nerve moves nearly all its muscles; there are just two exceptions, one small muscle each from the glossopharyngeal and the trigeminal nerves.</p>
<p>Three salivary glands on each side pour saliva into the mouth: the big parotid through a duct opening by the upper second molar, the submandibular through a duct opening under the tongue, and the small sublingual through many tiny ducts.</p>
<p>The esophagus runs from the neck (C6) down behind the trachea and heart to pass through the diaphragm at T10. Its top third is voluntary muscle and its bottom third is smooth muscle. It narrows in three places (at the top, where the aorta and left bronchus cross it, and at the diaphragm), and its blood and nerves come from whatever is nearby at each level: thyroid vessels and the recurrent laryngeal nerves above, the aorta and vagus in the middle, and the stomach's vessels below, which is where high pressure in the liver's veins can make varices.</p>`,
"r9-thyroid":`<p>Lumps in the thyroid are very common and most are harmless, so the skill is finding the few cancers without operating on everyone. You do it in a set order, and each step adds information about risk.</p>
<p>First, the person: are they a child or a man, do they have a parent or sibling with thyroid cancer, was their neck ever irradiated? Is the lump growing, hard, stuck down, or causing trouble swallowing, hoarseness or noisy breathing? Are there lumpy nodes beside it? Those features raise the risk.</p>
<p>Second, one blood test: TSH. If TSH is low, the gland is overactive, and a radioactive iodine scan shows whether the lump is the overactive part ("hot", which is almost always benign) or not ("cold"). Otherwise, ultrasound scores the lump with TI-RADS: solid, dark, taller than wide, ragged edges or tiny bright specks each add points, and the more points, the smaller the lump you aspirate.</p>
<p>Third, a fine needle pulls out cells, which are graded by the Bethesda system from I (not enough cells) to VI (cancer). Benign cells with a reassuring ultrasound mean watching; worrying cells, or a suspicious ultrasound despite benign cells, mean another sample or surgery.</p>
<p>Under the microscope, the common benign lumps are a patchwork goitre, the evenly overgrown gland of Graves' disease (antibodies switch the gland on) and the inflamed, scarring gland of Hashimoto's (antibodies destroy it). Among cancers, papillary is by far the most common; its nuclei look so distinctive that a needle sample can diagnose it, it spreads to nearby nodes, and most people do very well. Follicular cancer looks exactly like a benign adenoma in a needle sample; only finding it breaking through its capsule or into vessels after removal proves it is cancer. Anaplastic cancer is rare and deadly, and medullary cancer comes from the calcitonin-making C-cells and sometimes runs in families.</p>
<p>Surgery is a half or the whole thyroid depending on risk, sometimes followed by radioactive iodine, and the pathology report decides what comes next.</p>`,
"r9-hnmass":`<p>A lump in an adult's neck can be anything from a normal structure (the hyoid bone, the carotid bulb, a submandibular gland) to a cancer that started somewhere else in the head and neck and spread to a node. Two questions guide you: what normally lives in the neck, and what can spread to its nodes?</p>
<p>Start with where the lump is. In the middle of the neck it is almost always the thyroid. On the side, ask how long it has been there and how old the patient is. A lump that appeared over a week with a cold is usually an infected or reacting node. One that has grown over weeks to months is a tumour until shown otherwise. One that has been there for years, especially in a child, is usually congenital. In an older adult, most lateral lumps are tumours, most of those are malignant, and most of those are spread from a cancer of the mouth, throat or skin.</p>
<p>The salivary glands have four kinds of trouble. Dry mouth is common (drugs, Sjogren's, dehydration, radiation). Stones, usually in the submandibular gland, cause swelling and pain at mealtimes. Infection, often in a dehydrated older patient, makes the gland hot, tender and swollen with pus at its duct; you get saliva flowing again with massage, warmth, fluids and sour sweets, plus antibiotics. Tumours are mostly in the parotid and mostly benign, but the smaller the gland, the likelier the cancer, and any tumour in a salivary gland is removed while protecting the facial nerve.</p>
<p>Head and neck cancers are mostly squamous cell cancers of the lining of the mouth, throat and voice box. The classic patient smokes and drinks; a newer group is younger, healthier and non-smoking, with cancers of the tonsil or tongue base caused by HPV-16, and they do better.</p>
<p>The warning signs are ordinary symptoms that will not go away, especially on one side: a sore throat or hoarseness for more than three weeks, pain on swallowing, ear pain with a normal ear, weight loss, a white or red patch in the mouth. Look in the mouth, listen for stridor, feel the neck, and refer: the ear, nose and throat surgeon has the scope, the needle and the scans, and treatment balances cure against the ability to talk, eat and breathe.</p>`
});

// Week 9 (second half) · plain-English primers
Object.assign(BK.story,{
"r9-neckinf":`<p>Your mouth is full of bacteria all the time: streptococci and a crowd of anaerobes, bugs that hate oxygen and live in the crevices around the teeth and tonsils. Your skin carries different ones, mainly Staphylococcus aureus and group A strep. Most neck infections are simply these normal residents getting into a place they should not be.</p>
<p>The ear, sinuses, nose, throat and airways are one continuous lining, so the same bugs that cause pneumonia (pneumococcus, H. influenzae, Moraxella) also cause sinusitis and middle ear infections. The outer ear canal is the odd one out: its infection is Pseudomonas.</p>
<p>A deep neck infection usually starts from a bad tooth, a tonsil, a salivary gland or a lymph node, and spreads into the tissue planes of the neck. You find it with a CT, you drain the pus, and you pick antibiotics that cover mouth bugs: ceftriaxone for the streptococci and metronidazole (Flagyl) for the anaerobes. If the patient might carry MRSA (known colonization, or injecting drugs), add vancomycin. If they are immunocompromised or caught it in hospital, switch to piperacillin-tazobactam to cover Pseudomonas.</p>
<p>Lemierre's syndrome is the one to remember by name. A young person has a sore throat; a few days later an anaerobe, Fusobacterium necrophorum, infects the internal jugular vein and the clot inside it. They get rigors, a sore, swollen neck along the vein, and infected bits of clot fly off to the lungs. Anaerobes are hard to grow, so if one does grow in a blood culture, believe it.</p>
<p>Mucormycosis is a mold, not a bacterium. It grows into blood vessels and kills the tissue they supply, often starting in the sinuses and palate. It attacks people whose defences are down: diabetics in ketoacidosis (some strains love the acidic, ketone-rich blood), leukemia patients, people on steroids or deferoxamine. It moves fast and is often fatal, so the treatment is aggressive: cut out the dead tissue and give liposomal amphotericin.</p>`,
"r9-paedmass":`<p>When an adult has a new lump in the neck, the worry is cancer. In a child the odds are reversed: more than half of neck masses are things the child was born with, the next most common are infections, and cancer comes last. But "born with" does not mean "noticed at birth"; many of these cysts stay hidden until a cold makes them swell.</p>
<p>The story and the feel of the lump do most of the work. Slow growth is reassuring; fast growth means infection or tumour. A soft, squishy lump is a cyst or abscess, a hard one is infection or tumour, and one stuck to everything is worrying. Then you think about where it is: in the middle of the neck, off to the side, or in the larynx.</p>
<p>The thyroid starts life at the back of the tongue and travels down the front of the neck to its final spot. If a bit of that travel route stays open, it can fill with fluid and form a thyroglossal duct cyst: a lump in the midline, usually just below the hyoid bone, that moves up when the child sticks out their tongue because it is still tied to the tongue's base.</p>
<p>The side of the neck is built from folds called pharyngeal arches, with grooves (clefts) between them. The second arch grows down over the ones below it, and if the buried groove does not close, the child is left with a cyst, a pinhole that leaks low in the neck, or a full tract running up toward the throat. These second branchial cleft anomalies swell with every cold and are cured by removing the whole tract; a partial job, or an earlier drainage, makes them far more likely to come back.</p>
<p>Lymphatic malformations are spongy clusters of dilated lymph channels, usually noticed before age two and most often in the back of the neck. They change size, can press on the airway or swallowing, and almost never go away by themselves. MRI shows how far they reach, and they are treated by injecting them (sclerotherapy) or, ideally, removing them completely.</p>`,
"r9-stridor":`<p>Stridor is the harsh, high-pitched noise air makes when it is forced through a narrowed big airway. When you hear it matters: a blockage at or above the vocal cords is pulled shut on breathing in, a blockage deep in the chest is squeezed on breathing out, and one in the fixed ring just below the cords is noisy both ways.</p>
<p>A child's airway is not a mini adult airway. The tongue is big for the mouth, the epiglottis is large and floppy, the larynx sits higher, and the narrowest point is just below the vocal cords, inside the cricoid cartilage, the only complete ring of cartilage in the airway. That ring cannot stretch, so even a millimetre of swelling there takes a big bite out of an already small opening.</p>
<p>That is why croup causes so much noise. It is a viral infection (parainfluenza, RSV, influenza) in children from 6 months to 3 years that makes the subglottis swell. The child has a low fever, a hoarse voice, a cough like a barking seal and stridor on breathing in, and a neck x-ray shows the air column narrowing to a point like a church steeple. Most need only fluids and cool, humid air; worse cases get nebulized epinephrine and steroids, and very few need a breathing tube.</p>
<p>Toddlers (1 to 3 years old) put everything in their mouths, and sometimes it goes down the airway instead, most often a piece of food like a peanut. There is a choking fit, which nobody may see, then a quiet phase lasting hours to weeks while the object sits in a bronchus, and only later do pneumonia or obstruction appear. So a child who choked and now seems fine is not in the clear.</p>
<p>The exam is often normal. An x-ray taken breathing in and breathing out (or lying on each side, for a child who will not cooperate) can show one lung that stays puffed up because air gets in but cannot get out. The rule is simple: if the story, the exam or the x-ray suggests a foreign body, take the child to the OR for a rigid bronchoscopy to look and remove it.</p>`
});

// Week 6 (first half) · glossary
BK.gloss.push(...[
["Conducting zone","Airways from the trachea to the terminal bronchioles that carry air but do no gas exchange; the anatomic dead space.",["conducting airways"]],
["Acinus","The terminal respiratory unit: respiratory bronchiole, alveolar ducts and alveolar sacs, where gas exchange occurs.",["terminal respiratory unit","respiratory zone"]],
["Terminal bronchiole","The smallest purely conducting bronchiole; contains no cartilage.",[]],
["Respiratory bronchiole","The first bronchiole with alveoli in its wall; the start of the acinus.",[]],
["Mucociliary blanket","Mucus from goblet cells and glands carried upward by cilia, keeping particles and microbes out of the distal airways.",["mucociliary escalator"]],
["Goblet cell","Mucus-secreting cell of the airway epithelium.",["goblet cells"]],
["Alveolar-capillary membrane","The gas exchange barrier: pneumocytes, interstitial tissue and capillary endothelium.",["blood-gas barrier"]],
["Type 1 pneumocyte","Thin alveolar lining cell that wraps the capillaries; the main structural cell and diffusion surface.",["type I pneumocyte","type 1 alveolar cell"]],
["Type 2 pneumocyte","Alveolar epithelial cell that secretes surfactant.",["type II pneumocyte","type 2 alveolar cell"]],
["Alveolar macrophage","Phagocytic cell lying free in the alveoli that clears inhaled particles.",["dust cell"]],
["Squamous metaplasia","Replacement of the normal airway epithelium by squamous epithelium, seen in chronic bronchitis.",[]],
["Consolidation","Air spaces filled with fluid or cells (e.g. neutrophils in pneumonia), making lung solid and white on X-ray.",[]],
["Sternal angle","Manubrium-body junction at the T4/T5 disc, level with the 2nd rib and the tracheal bifurcation.",["angle of Louis"]],
["Flail chest","Several rib fractures leaving a segment that moves paradoxically with breathing.",[]],
["Costal groove","Groove under each rib holding the intercostal vein, artery and nerve (V-A-N).",[]],
["Thoracentesis","Needle drainage of the pleural cavity, placed just above a rib.",["thoracocentesis","pleurocentesis"]],
["Visceral pleura","Pleura covering the lung surface; has no pain sensation.",[]],
["Parietal pleura","Pleura lining the thoracic wall (costal, mediastinal, diaphragmatic, cervical parts); very sensitive to pain.",[]],
["Costodiaphragmatic recess","Lowest pleural recess between costal and diaphragmatic pleura, where fluid collects in an upright patient.",["costophrenic recess"]],
["Pneumothorax","Air in the pleural cavity, causing the lung to collapse.",["tension pneumothorax"]],
["Hilum","The area on the lung's medial surface where structures enter and leave.",[]],
["Lung root","The structures (bronchi, pulmonary and bronchial vessels, nerves, lymphatics) passing through the hilum.",["root of the lung"]],
["Eparterial bronchus","The right superior lobar bronchus, which lies above the pulmonary artery.",[]],
["Lingula","Tongue-like part of the left superior lobe below the cardiac notch.",[]],
["Carina","Cartilage ridge at the tracheal bifurcation.",[]],
["Bronchopulmonary segment","Lung unit supplied by one segmental bronchus and artery, bounded by septa and surgically resectable.",["BPS"]],
["Bronchial arteries","Arteries bringing oxygenated blood to the lung's own tissue (root, connective tissue, visceral pleura).",[]],
["Investing fascia","Outer deep cervical fascia surrounding the neck and enclosing SCM, trapezius, parotid and submandibular glands.",[]],
["Pretracheal fascia","Deep cervical fascia enclosing the thyroid, trachea, esophagus and strap muscles.",[]],
["Prevertebral fascia","Deep cervical fascia surrounding the vertebral column and its muscles.",[]],
["Carotid sheath","Fascial tube containing the common and internal carotid arteries, internal jugular vein and vagus nerve.",[]],
["Retropharyngeal space","Potential space between the pharynx and prevertebral fascia, continuous with the superior mediastinum.",[]],
["Ansa cervicalis","C1-C3 nerve loop that supplies the infrahyoid (strap) muscles.",[]],
["Infrahyoid muscles","Strap muscles (sternohyoid, omohyoid, sternothyroid, thyrohyoid) that depress the hyoid and larynx.",["strap muscles"]],
["Recurrent laryngeal nerve","Vagus branch that ascends between trachea and esophagus and supplies most laryngeal muscles.",["RLN"]],
["Carotid body","Chemoreceptor at the carotid bifurcation sensing O2, CO2 and pH, mainly via CN IX.",[]],
["Carotid sinus","Baroreceptor dilation at the origin of the internal carotid artery.",[]],
["Stellate ganglion","Fused inferior cervical and first thoracic sympathetic ganglia.",["cervicothoracic ganglion"]],
["Horner's syndrome","Drooping eyelid, small pupil and loss of sweating from a lesion of the cervical sympathetic trunk.",["Horner syndrome"]],
["Thyroglossal cyst","Cyst of a persistent thyroglossal duct, near the midline at or below the hyoid.",[]],
["Anatomic dead space","Volume of the conducting airways (about 150 mL) that takes no part in gas exchange.",["dead space"]],
["Tidal volume","Air moved in or out in a quiet breath, about 500 mL.",["VT","TV"]],
["Functional residual capacity","Volume left in the lungs after a quiet expiration (ERV + RV).",["FRC"]],
["Residual volume","Air left in the lungs after a maximal expiration; not measurable by spirometry.",["RV"]],
["Total lung capacity","Volume in the lungs after a maximal inspiration (all four volumes).",["TLC"]],
["Helium dilution","Measuring FRC from the dilution of a known helium concentration: C1V1 = C2(V1 + FRC).",[]],
["Minute ventilation","Total air breathed per minute, tidal volume × frequency.",["total ventilation","VE"]],
["Alveolar ventilation","Air reaching the alveoli per minute: minute ventilation minus dead space ventilation; inversely related to PACO2.",["VA"]],
["Compliance","Change in volume per change in pressure (ΔV/ΔP); high in emphysema, low in fibrosis.",["lung compliance"]],
["Hysteresis","The different pressure-volume paths of the lung during inflation and deflation.",[]],
["Laplace's law","ΔP = 2T/r: pressure in a bubble rises with surface tension and falls with radius.",["law of Laplace"]],
["Surfactant","Secretion of type 2 cells that lowers alveolar surface tension, raising compliance and stability.",["pulmonary surfactant"]],
["Radial traction","Pull of surrounding alveoli that holds airways open, so resistance falls as lung volume rises.",[]],
["Dynamic compression","Squeezing of airways by high pleural pressure in forced expiration, making flow effort independent; worse in COPD.",["airway compression"]],
["Pre-Bötzinger complex","Medullary group of neurons that generates the respiratory rhythm.",["pre-Botzinger complex"]],
["Central chemoreceptors","Medullary sensors of CSF pH (changed by CO2) that give minute-to-minute control of ventilation.",[]],
["Peripheral chemoreceptors","Carotid body sensors responding mainly to PaO2, also pH and PaCO2; fast and non-linear.",[]],
["J receptors","Receptors near the alveolar wall that can cause rapid shallow breathing.",["juxtacapillary receptors"]]
]);

// Week 6 (second half) · glossary
BK.gloss.push(...[
["Pulmonary function tests","Tests of airflow (spirometry), lung volumes (plethysmography) and gas transfer (diffusion capacity).",["PFT","PFTs"]],
["Spirometry","Effort-dependent test of forced expiration that measures FEV1, FVC and the flow-volume loop.",[]],
["FEV1","Forced expiratory volume in 1 second: the volume breathed out in the first second of a forced exhalation.",["forced expiratory volume in 1 second"]],
["FVC","Forced vital capacity: the total volume forcibly breathed out after a full inspiration.",["forced vital capacity"]],
["Tiffeneau index","The FEV1/FVC ratio; below 0.7 (or the LLN) defines obstruction.",["FEV1/FVC","FEV1/FVC ratio"]],
["Flow-volume loop","Plot of flow against volume during forced expiration and inspiration; scooped in obstruction.",["flow volume loop"]],
["Peak expiratory flow","The highest flow reached early in a forced exhalation.",["PEF","peak flow"]],
["Lower limit of normal","The 5th percentile of healthy people of the same age, sex and height (z-score about −1.65).",["LLN"]],
["Z-score","Number of standard deviations a result lies from the predicted value; used to grade severity.",["z score"]],
["Global Lung Initiative","Reference equations for lung function covering ages 3 to 95; the race-neutral GLI Global version is now recommended.",["GLI"]],
["Gas trapping","Air retained after full expiration, shown by a residual volume above the ULN (>120%).",["air trapping"]],
["Hyperinflation","Abnormally large lungs, with TLC above the ULN (>120%).",[]],
["Bronchodilator response","Rise in FEV1 after a bronchodilator; significant if >12% and at least 200 mL in adults.",["reversibility","BDR"]],
["Diffusion capacity","Uptake of inhaled carbon monoxide into the blood per unit time and driving pressure; reflects the alveolar-capillary membrane and its blood flow.",["DLCO","diffusing capacity"]],
["KCO","Transfer coefficient: DLCO divided by alveolar volume (VA).",["DLCO/VA"]],
["Parenchymal restriction","Small lungs from disease of the lung tissue itself (e.g. fibrosis); DLCO is low.",["intra-parenchymal restriction"]],
["Extra-parenchymal restriction","Small lungs from the chest wall, obesity or muscle weakness, with normal lung tissue; DLCO is preserved.",[]],
["Race-neutral equations","Reference equations that do not adjust predicted lung function for race or ethnicity.",["race-based adjustment"]],
["Chronic obstructive pulmonary disease","Preventable, treatable disease of persistent symptoms and fixed airflow limitation from airway and/or alveolar damage, mainly from smoking.",["COPD"]],
["Asthma","Heterogeneous disease of chronic airway inflammation with variable symptoms and variable expiratory airflow limitation.",[]],
["Variable airflow obstruction","Obstruction that changes over time or reverses with a bronchodilator; the hallmark of asthma.",["VAO"]],
["Methacholine challenge","Inhaled bronchoconstrictor given in rising doses; PC20 <4 mg/mL indicates airway hyperresponsiveness.",["PC20","provocation test"]],
["Alveolar attachments","Alveolar walls that tether small airways open; lost in emphysema.",[]],
["Dynamic hyperinflation","Rise in end-expiratory lung volume during exercise because narrowed airways cannot empty in the shorter expiratory time.",["breath stacking"]],
["End-expiratory lung volume","Lung volume at the end of a tidal breath out.",["EELV"]],
["Pulmonary rehabilitation","Structured exercise and education program for chronic lung disease, a rung on the COPD treatment ladder.",[]],
["Triple therapy","LAMA + LABA + ICS, preferably in a single inhaler.",[]],
["Acute exacerbation of COPD","A flare-up of COPD; moderate if treated with antibiotics or oral steroids, severe if it needs ED or hospital.",["AECOPD"]],
["Severe asthma","Asthma that stays uncontrolled despite confirmed diagnosis, good adherence and technique, and treatment of comorbidities.",[]],
["Short-acting beta agonist","Rapid β2 agonist reliever such as salbutamol or terbutaline.",["SABA"]],
["Long-acting beta agonist","β2 agonist lasting about 12-24 hours, such as formoterol, salmeterol or indacaterol; never alone in asthma.",["LABA"]],
["Long-acting muscarinic antagonist","Anticholinergic bronchodilator lasting about 24 hours, such as tiotropium.",["LAMA"]],
["Ipratropium bromide","Short-acting quaternary anticholinergic (4-6 hours), poorly absorbed.",["ipratropium","SAMA"]],
["Inhaled corticosteroid","Inhaled glucocorticoid such as fluticasone or budesonide; the cornerstone of asthma control.",["ICS"]],
["Tachyphylaxis","Rapidly falling response to a drug with repeated use, as with frequent β-agonists.",["tolerance"]],
["Spacer","Chamber attached to an MDI that improves lung deposition and reduces systemic absorption.",["aerochamber","chamber"]],
["Metered dose inhaler","Pressurised canister delivering a measured dose with a propellant.",["MDI","pMDI"]],
["Dry powder inhaler","Breath-actuated inhaler needing a forceful inspiration of at least 60 L/min.",["DPI"]],
["Therapeutic ratio","Ratio of a drug's local (airway) potency to its systemic potency after absorption.",[]],
["COMT","Catechol-O-methyltransferase, which breaks down catecholamines; resistance prolongs β-agonist action.",["catechol-O-methyltransferase"]],
["Theophylline","Xanthine bronchodilator: weak non-selective PDE inhibitor and adenosine antagonist.",["xanthines","methylxanthine"]],
["Leukotriene receptor antagonist","Oral drug that blocks the cysteinyl leukotriene receptor, such as montelukast.",["LTRA","montelukast"]],
["Roflumilast","Selective PDE4 inhibitor for severe COPD with chronic bronchitis.",["PDE4 inhibitor"]],
["CYP3A4","Liver enzyme that metabolizes corticosteroids; inhibited by ritonavir, itraconazole and clarithromycin.",[]],
["Iatrogenic Cushing's syndrome","Cushing's syndrome caused by medication, e.g. inhaled steroid plus a CYP3A4 inhibitor.",[]],
["Omalizumab","Anti-IgE monoclonal antibody for allergic asthma with high IgE.",[]],
["Anti-IL-5 therapy","Biologics for eosinophilic asthma: mepolizumab, reslizumab (IL-5) and benralizumab (IL-5 receptor α).",["mepolizumab","benralizumab","reslizumab"]],
["TSLP","Thymic stromal lymphopoietin, an epithelial cytokine at the top of the asthma inflammatory cascade; target of tezepelumab.",["tezepelumab"]]
]);

// Week 7 · glossary (first half)
BK.gloss.push(...[
["Hypoxia","Reduced oxygen delivery to the tissues; caused by hypoxemia, anemia, CO poisoning or low cardiac output.",[]],
["Hypoxemia","Reduced partial pressure of oxygen in the blood (arterial PaO2 below about 80 mmHg).",["hypoxaemia"]],
["Henry's law","The amount of a gas dissolved in a liquid is proportional to its partial pressure (0.003 mL O2/100 mL blood per mmHg).",[]],
["Oxygen capacity","The most O2 hemoglobin can hold: about 1.39 mL per g Hb, or about 20.8 mL/100 mL blood.",["O2 capacity"]],
["Oxygen saturation","O2 bound to hemoglobin as a percentage of the O2 capacity.",["SaO2","SpO2","O2 saturation"]],
["Oxygen-hemoglobin dissociation curve","The sigmoid plot of hemoglobin saturation against PO2: flat above about 60 mmHg, steep below.",["dissociation curve","oxyhemoglobin curve"]],
["Tense and relaxed states","The low-affinity (T, deoxygenated) and high-affinity (R, oxygenated) conformations of hemoglobin that make O2 binding cooperative.",["T state","R state"]],
["Carboxyhemoglobin","Hemoglobin bound to carbon monoxide; cannot carry O2 and shifts the dissociation curve left.",["COHb"]],
["Alveolar gas equation","PAO2 = FiO2(Patm − PH2O) − PaCO2/R; about 150 − PaCO2/0.8 on room air at sea level.",["PAO2"]],
["A-a gradient","Alveolar PO2 (calculated) minus arterial PO2 (measured); normal below age/4 + 4. Raised in shunt, diffusion limitation and V/Q mismatch.",["alveolar-arterial gradient","A-a"]],
["Respiratory exchange ratio","R in the alveolar gas equation, the ratio of CO2 produced to O2 used; taken as 0.8.",["respiratory quotient","RQ"]],
["FiO2","Fraction of inspired oxygen; 0.21 on room air.",[]],
["Hypoventilation","Too little alveolar ventilation: alveolar PO2 falls and PCO2 rises, with a normal A-a gradient.",[]],
["Shunt","Blood that reaches the arterial side without passing ventilated alveoli (V/Q of 0); not corrected by 100% O2.",["right-to-left shunt"]],
["Thebesian veins","Small cardiac veins that drain directly into the heart chambers, including the left ventricle, adding to normal shunt.",[]],
["Diffusion limitation","Hypoxemia from a thickened or damaged alveolar-capillary membrane, as in fibrosis; DLCO is low.",["diffusion impairment"]],
["Ventilation-perfusion ratio","Ratio of alveolar ventilation (V) to blood flow (Q) in a lung unit; 0 = shunt, infinity = dead space; high at the apex, low at the base.",["V/Q","V/Q ratio"]],
["V/Q mismatch","Uneven matching of ventilation and blood flow across the lung; the commonest cause of hypoxemia.",["ventilation-perfusion mismatch"]],
["Arterial blood gas","Arterial sample reporting pH, PaCO2, PaO2 and calculated HCO3- and SaO2.",["ABG","blood gas"]],
["Acidemia","Arterial pH below normal.",["acidaemia"]],
["Alkalemia","Arterial pH above normal.",["alkalaemia"]],
["Respiratory acidosis","Low pH from a raised PaCO2 (hypoventilation); compensated by a rise in HCO3-.",[]],
["Respiratory alkalosis","High pH from a low PaCO2 (hyperventilation); compensated by a fall in HCO3-.",[]],
["Metabolic acidosis","Low pH from a low HCO3-; compensated by a fall in PaCO2.",[]],
["Metabolic alkalosis","High pH from a high HCO3-; compensated by a rise in PaCO2.",[]],
["Compensation","The secondary change in PaCO2 or HCO3-, in the same direction as the primary change, that moves pH back toward normal.",["expected compensation"]],
["Pulmonary hypertension","Mean pulmonary artery pressure above 20 mmHg at rest.",["PH"]],
["Pulmonary arterial hypertension","WHO group 1 PH from remodeling of the pulmonary arteries; treated with PH-targeted drugs.",["PAH"]],
["Pulmonary vascular resistance","Resistance of the pulmonary circulation, in Wood units; above 2 in PH.",["PVR","Wood units"]],
["CTEPH","Chronic thromboembolic pulmonary hypertension (WHO group 4): unresolved, organized emboli; the only curable form.",["chronic thromboembolic pulmonary hypertension"]],
["Right heart catheterization","Swan-Ganz catheter study measuring PAP, PAWP, RAP, CO and SvO2 and calculating PVR; confirms PH.",["Swan-Ganz","RHC"]],
["Pulmonary artery wedge pressure","Pressure measured with the catheter wedged in a pulmonary artery, reflecting left heart filling; normal ≤ 15 mmHg.",["PAWP","wedge pressure"]],
["P pulmonale","Tall, peaked P waves in II, III, aVF and V1 from right atrial enlargement.",[]],
["Endothelin receptor antagonists","PAH drugs (bosentan, ambrisentan, macitentan); monitor liver enzymes and hemoglobin.",["ERAs","ERA"]],
["Pulmonary endarterectomy","Surgery that removes organized clot from the pulmonary arteries in CTEPH.",["PEA"]]
]);

// Week 7 (second half) · glossary
BK.gloss.push(...[
["Dyspnea","The sensation of shortness of breath; sorted first as acute (minutes to hours) or chronic.",["shortness of breath","SOB","dyspnoea"]],
["Pulmonary edema","Fluid filling the alveoli, usually from a failing heart; dyspnea and hypoxemia with a raised JVP and peripheral edema, no fever.",[]],
["Pneumonia","Inflammation of the lung parenchyma associated with alveolar filling by exudate.",[]],
["Community-acquired pneumonia","Pneumonia acquired outside hospital; bacterial (S. pneumoniae, H. influenzae, Staph) or atypical.",["CAP"]],
["Atypical pneumonia","Community-acquired pneumonia with insidious onset, dry cough, prominent extrapulmonary symptoms and diffuse infiltrates; Mycoplasma, Chlamydia, viruses.",["atypical CAP"]],
["Nosocomial pneumonia","Pneumonia acquired in hospital, usually by microaspiration of oropharyngeal contents; mostly aerobic gram-negative rods, so needs gram-negative coverage.",["NP","hospital-acquired pneumonia"]],
["Microaspiration","Silent inhalation of small amounts of oropharyngeal secretions; the usual route of nosocomial pneumonia.",[]],
["Immunocompromised host","A patient with weakened immunity (such as HIV) in whom pneumonia can be due to many unusual organisms and often needs invasive testing.",["PIH"]],
["Bronchoscopy","Passing a flexible scope through the airway to look, sample or biopsy; used for invasive diagnosis in the immunocompromised host and for transbronchial biopsy.",["bronchoscope"]],
["Interstitium","The thin alveolar walls between the air spaces, containing the capillaries; the site of interstitial lung disease.",["lung interstitium"]],
["Diffuse interstitial lung disease","Disease that thickens and scars the interstitium throughout both lungs; IPF and sarcoidosis are examples.",["DILD","ILD","interstitial lung disease"]],
["Idiopathic pulmonary fibrosis","An interstitial inflammatory fibrosing lung disease of unknown cause in middle-aged or elderly patients; crackles, clubbing, restriction and low DLCO.",["IPF"]],
["Usual interstitial pneumonia","The histologic pattern of fibrosis seen in IPF.",["UIP"]],
["Honeycomb lung","End stage of IPF/UIP: diffuse interstitial fibrosis with cystic spaces, seen at the lung bases and periphery on CT.",["honeycombing"]],
["Clubbing","Bulbous enlargement of the fingertips with loss of the nail angle; seen with the crackles of IPF.",["digital clubbing"]],
["Pirfenidone","Antifibrotic drug used to treat IPF.",[]],
["Nintedanib","Antifibrotic drug used to treat IPF.",[]],
["Cor pulmonale","Right heart failure caused by lung disease and pulmonary hypertension; a complication of IPF.",[]],
["Sarcoidosis","A multisystem disease with granulomas in a lymphatic pattern in the lung interstitium; thorax involved in 90+%, chest exam and lung function often normal; diagnosis needs a biopsy.",["sarcoid"]],
["Bilateral hilar lymphadenopathy","Enlarged lymph nodes at both lung roots on chest X-ray; stage 1 (alone) or 2 (with infiltrates) sarcoidosis.",["BHL"]],
["Granuloma","A compact collection of immune cells; in sarcoidosis they lie along the interlobular septa and bronchovascular bundles and can fibrose.",["granulomas"]],
["Transbronchial lung biopsy","Lung tissue taken through a bronchoscope; a common way to confirm sarcoidosis.",["TBLB"]],
["Obstructive sleep apnea","Repetitive decrease or halt in airflow from upper airway collapse during sleep despite ongoing effort to breathe.",["OSA"]],
["Central sleep apnea","Repetitive cessation of airflow during sleep from reduction or loss of ventilatory effort; no chest or abdominal movement on PSG.",["CSA"]],
["Apnea","Cessation of airflow for 10 seconds or more (scored with an arousal and/or ≥3% desaturation).",["apnoea"]],
["Hypopnea","A ≥50% drop in nasal pressure airflow for more than 10 seconds with an arousal and/or ≥3% desaturation.",["hypopnoea"]],
["Apnea-hypopnea index","Number of apneas plus hypopneas per hour of sleep; 5-15 mild, 15-30 moderate, 30 and up severe OSA.",["AHI"]],
["Polysomnogram","Overnight recording of EEG, airflow, breathing effort, oximetry and other channels; the in-lab study is the gold standard for OSA.",["PSG","sleep study","polysomnography"]],
["Epworth Sleepiness Scale","8-item questionnaire (each 0-3, total 0-24) of the chance of dozing; 10 or more is significant sleepiness.",["ESS","Epworth"]],
["STOP-BANG","OSA risk score: Snoring, Tired, Observed apneas, Pressure, BMI >35, Age >50, Neck size, Gender male; 3 or more is high sensitivity for moderate OSA.",["STOP BANG"]],
["Mallampati score","Class I-IV grading of how much of the soft palate and uvula is visible with the mouth open; class IV shows no soft palate.",["Mallampati"]],
["Continuous positive airway pressure","A mask-delivered constant pressure (usually 5-15 cm H2O) that splints the upper airway open; first-line OSA treatment.",["CPAP","APAP"]],
["Mandibular advancement device","Dentist-fitted oral appliance that moves the jaw forward to widen the pharynx; for mild to moderate OSA.",["oral appliance"]],
["Uvulopalatopharyngoplasty","OSA surgery removing tonsils and adenoids and remodelling the uvula, soft palate and pharynx.",["UPPP"]],
["Non-invasive ventilation","Mask ventilation with a higher inspiratory (IPAP) and lower expiratory (EPAP) pressure and a backup rate; used for central sleep apnea.",["NIV","BiPAP","IPAP","EPAP"]]
]);

// Week 8 (part 1) · glossary
BK.gloss.push(...[
["Hemoptysis","Blood expectorated from the airway; it does not by itself prove the blood came from the lungs.",[]],
["Massive hemoptysis","A large bleed from the airway: definitions range from 100 to 650 mL over 24 hours, or a bleeding rate of 100 cc per hour.",[]],
["Bronchial circulation","High-pressure arteries from the aorta and intercostal arteries that supply the bronchi and visceral pleura; a source of brisk, large bleeds.",["bronchial artery circulation"]],
["Pulmonary circulation","Low-pressure system from the right heart that carries deoxygenated blood to the alveoli and supplies the lung parenchyma.",["pulmonary artery circulation"]],
["Bronchiectasis","Permanent dilation and distortion of the airways after repeated infection and inflammation, with failed mucus clearance and chronic infection.",[]],
["Acute bronchitis","Inflammation of the trachea and bronchi, usually viral, that can streak purulent sputum with blood; a diagnosis of exclusion in hemoptysis.",["tracheitis"]],
["Lung abscess","A pus-filled cavity in the lung, from community organisms (S. aureus, S. pneumoniae, Klebsiella) or aspirated anaerobes.",["pulmonary abscess"]],
["Cavitary lung disease","Lung disease that hollows out cavities: mycobacteria, fungi, vasculitis (GPA) or cancer.",["cavitation"]],
["Rasmussen's aneurysm","An eroded, dilated artery in the wall of a TB cavity that can cause a significant bleed.",[]],
["Aspergilloma","A fungal ball of Aspergillus growing in a lung cavity.",["fungus ball"]],
["Granulomatosis with polyangiitis","ANCA-associated small-vessel vasculitis (formerly Wegener's) that can cause sinus, lung (nodules, cavities, hemorrhage) and kidney disease.",["GPA","Wegener's"]],
["Diffuse alveolar hemorrhage","Bleeding into the alveoli of both lungs, often from vasculitis; serial bronchoscopic washings come back progressively bloodier.",["DAH"]],
["Hereditary hemorrhagic telangiectasia","Osler-Weber-Rendu syndrome: inherited malformed blood vessels in many organs (nose, GI tract, brain, lung).",["HHT","Osler-Weber-Rendu syndrome"]],
["Carcinoid tumour","A neuroendocrine lung tumour of younger patients with specific imaging and bronchoscopy findings; can cause hemoptysis.",["carcinoid"]],
["Tranexamic acid","Synthetic antifibrinolytic that prevents breakdown of the fibrin matrix, used to help stop bleeding.",["TXA"]],
["Bronchial artery embolization","Interventional radiology procedure that places coils or plugs in the feeding artery upstream of a bleed.",["embolization"]],
["Argon plasma coagulation","Bronchoscopic technique that coagulates a known bleeding (often neoplastic) lesion.",["APC"]],
["Hospital-acquired pneumonia","Nosocomial pneumonia with onset 48 hours or more after admission to hospital.",["HAP","nosocomial pneumonia"]],
["Ventilator-associated pneumonia","Nosocomial pneumonia with onset 48 hours or more after endotracheal intubation.",["VAP"]],
["Lobar pneumonia","Typical pneumonia with dense, homogeneous opacity in a lobe or segment, sharply limited by fissures; classically Strep pneumoniae.",["typical pneumonia"]],
["Bronchopneumonia","Multifocal, patchy inflammation of bronchi and bronchioles with small nodular or reticulonodular opacities.",[]],
["Aspiration pneumonia","Pneumonia from aspirated oral or gastric contents, in the dependent lower lobes, often polymicrobial with anaerobes.",[]],
["CURB-65","CAP severity score: confusion, urea > 7 mmol/L, RR ≥ 30, SBP < 90 or DBP ≤ 60, age ≥ 65; 0-1 home, 2 consider admission, ≥ 3 severe.",[]],
["Pneumonia Severity Index","Points-based CAP score (PORT) from age, comorbidities, exam and labs, giving risk classes I-V and mortality.",["PSI","PORT score"]],
["Urine antigen test","Urine test for Legionella or pneumococcal antigen; Legionella UAT for outbreaks, travel within 2 weeks or severe CAP.",["UAT"]],
["Empyema","Pus in the pleural space, a complication of pneumonia.",[]],
["Latent TB","TB infection held in check by the immune system without symptoms; 90% never develop active disease.",["latent tuberculosis","LTBI"]],
["Reactivation TB","Symptomatic adult pulmonary TB arising from latent infection, often with upper lobe cavities.",["secondary TB"]],
["Miliary TB","Widespread blood-borne TB seeding the lungs (and other organs) with many tiny nodules.",[]],
["Tuberculin skin test","Intradermal tuberculin with the induration read days later; shows TB infection but is useless for active disease.",["TST","Mantoux test","PPD"]],
["Acid-fast bacilli","Mycobacteria that stain red on an acid-fast smear; a positive smear does not prove MTB, since NTM are acid-fast too.",["AFB"]],
["AMTD","Amplified M. tuberculosis direct test: a fast nucleic acid amplification test, in contrast to slow culture.",[]],
["Directly observed therapy","Health worker watches each TB dose taken; standard of care in Ontario, 5 days a week.",["DOT"]],
["Non-tuberculous mycobacteria","Mycobacteria other than TB (MAI, M. kansasii, M. abscessus) with similar radiology but different public health, treatment and prognosis.",["NTM","MOTT","atypical mycobacteria"]]
]);

// Week 8 (second half) · glossary
BK.gloss.push(...[
["Pulmonary nodule","A focal lung opacity under 3 cm, solitary or multiple.",["solitary pulmonary nodule","SPN","lung nodule"]],
["Lung mass","A focal lung opacity over 3 cm; treated as a likely cancer.",["mass"]],
["Spiculation","A spiky, irregular nodule edge on CT; raises the chance of malignancy.",["spiculated"]],
["Ground-glass nodule","A hazy nodule through which vessels are still visible; lower risk than solid or semisolid.",["ground glass"]],
["Semisolid nodule","A nodule with a solid core inside a ground-glass halo; the highest-risk density.",["part-solid nodule","semi-solid"]],
["Hamartoma","A benign lung tumour of disorganised normal tissue, often with popcorn calcification.",[]],
["Fleischner guidelines","2017 recommendations for following incidental lung nodules by size and patient risk.",["Fleischner"]],
["PET/CT","Positron emission tomography with CT, using FDG to show glucose-avid tumour and spread.",["PET","positron emission tomography"]],
["FDG","18-fluorodeoxyglucose, the glucose tracer taken up by metabolically active tumour cells.",["fluorodeoxyglucose"]],
["Warburg effect","The high glucose uptake and glycolysis of cancer cells, the basis of FDG-PET.",[]],
["Endobronchial ultrasound","Bronchoscopy with an ultrasound probe and needle to sample mediastinal and hilar lymph nodes.",["EBUS"]],
["TNM staging","Tumour size and extent (T), regional nodes (N) and distant metastasis (M), combined into stages I-IV.",["TNM"]],
["Pancoast tumour","A lung cancer at the apex (superior sulcus).",["superior sulcus tumour"]],
["Eaton Lambert syndrome","A paraneoplastic neuromuscular weakness linked to lung cancer.",["Lambert-Eaton syndrome","Lambert-Eaton"]],
["Hypertrophic osteoarthropathy","Clubbing with periosteal new bone and joint pain, a paraneoplastic or suppurative-lung finding.",["HPOA","hypertrophic pulmonary osteoarthropathy"]],
["CTS asthma control criteria","Canadian Thoracic Society limits that define well-controlled asthma (e.g. symptoms ≤ 2 days/week, reliever ≤ 2 doses/week).",["asthma control"]],
["Long-acting beta-agonist","A bronchodilator given with ICS in a combination inhaler (salmeterol, formoterol).",["LABA"]],
["Bud/form","Budesonide/formoterol, approved as an as-needed reliever from 12 years.",["budesonide/formoterol","Symbicort"]],
["Written action plan","An individual plan telling the family how to adjust treatment as symptoms change.",["asthma action plan"]],
["Modified Asthma Predictive Index","In 1-3-year-olds with ≥ 4 wheezes a year, 1 major or 2 minor criteria predict wheeze persisting into school age.",["mAPI","API","asthma predictive index"]],
["Transient early wheezing","Preschool wheeze with viral colds that peaks around age 2-3 and resolves by about 6.",["viral wheeze"]],
["Cystic fibrosis","Autosomal recessive CFTR channel disease causing thick secretions in lungs, pancreas, gut and other epithelia.",["CF"]],
["CFTR","Cystic fibrosis transmembrane conductance regulator, an epithelial chloride channel.",["cystic fibrosis transmembrane conductance regulator"]],
["F508del","Deletion of phenylalanine 508 in CFTR; the commonest CF mutation, a class II trafficking defect.",["delta F508","ΔF508","dF508","Phe508del"]],
["Theratyping","Matching CFTR modulator therapy to a patient's mutation type.",[]],
["Inspissated","Thickened and dried out, as CF mucus becomes.",["inspissation"]],
["Meconium ileus","Bowel obstruction in a newborn from thick meconium; a classic first sign of CF.",[]],
["Distal intestinal obstruction syndrome","Fecal obstruction of the distal small bowel in CF, the 'meconium-ileus equivalent'.",["DIOS"]],
["CF-related diabetes","Diabetes from insulin insufficiency (β-cell loss) plus insulin resistance in CF.",["CFRD"]],
["CBAVD","Congenital bilateral absence of the vas deferens, the cause of male infertility in CF.",["absent vas deferens"]],
["Schamroth sign","Loss of the diamond-shaped window between opposed dorsal fingertips; a sign of clubbing.",[]],
["Sweat chloride test","Measures chloride in stimulated sweat: > 60 mmol/L consistent with CF, 30-60 borderline, < 30 negative.",["sweat test"]],
["Immunoreactive trypsinogen","Pancreatic enzyme precursor raised in CF newborns; the first tier of the newborn screen.",["IRT"]],
["CF-SPID","CF screen positive, indeterminate diagnosis: a screen-positive infant with an intermediate sweat or uncertain genetics.",[]],
["Fecal elastase","Stool pancreatic enzyme; low in pancreatic insufficiency.",[]],
["Burkholderia cepacia","A CF pathogen associated with rapid decline.",["B. cepacia","B. cepacia complex"]],
["DNase","Inhaled mucolytic (Pulmozyme) that thins CF sputum by breaking down DNA.",["Pulmozyme"]],
["Hypertonic saline","Inhaled salty solution that draws water onto the airway surface to help clear mucus.",[]],
["CFTR modulator","A drug that improves the processing or opening of the patient's own mutant CFTR protein.",["modulator","modulators"]],
["Trikafta","Elexacaftor/tezacaftor/ivacaftor, a triple CFTR modulator; monitor liver tests.",["elexacaftor/tezacaftor/ivacaftor","ETI"]]
]);

// Week 9 · glossary
BK.gloss.push(...[
["Terminal sulcus","V-shaped groove dividing the tongue's body (anterior 2/3) from its root (posterior 1/3).",["sulcus terminalis"]],
["Palatoglossus","Muscle in the palatoglossal arch that draws palate and tongue together; the one tongue muscle supplied by the vagus.",["palatoglossal arch"]],
["Lingual nerve","Branch of CN V3 carrying touch from the anterior 2/3 of the tongue, with chorda tympani taste fibres from CN VII.",[]],
["Chorda tympani","Branch of the facial nerve carrying taste from the anterior 2/3 of the tongue via the lingual nerve.",[]],
["Hypoglossal nerve","CN XII, motor to all tongue muscles except palatoglossus.",["CN XII"]],
["Lingual artery","External carotid branch, the main blood supply of the tongue; runs deep to hyoglossus.",[]],
["Wharton's duct","The submandibular duct, opening at the sublingual papillae beside the frenulum.",["submandibular duct"]],
["Stenson's duct","The parotid duct, opening opposite the upper 2nd molar.",["parotid duct"]],
["Nasopharynx","Part of the pharynx behind the nose, from the sphenoid to the soft palate; holds the adenoids and Eustachian tube opening.",[]],
["Oropharynx","Part of the pharynx behind the mouth, from the soft palate to the epiglottis; holds the palatine and lingual tonsils.",[]],
["Laryngopharynx","Part of the pharynx from the epiglottis to the cricoid, behind the larynx.",["hypopharynx"]],
["Piriform recess","Pocket on each side of the laryngeal inlet where swallowed objects lodge.",["piriform fossa","piriform sinus"]],
["Waldeyer's ring","Incomplete ring of pharyngeal, tubal, palatine and lingual tonsils around the upper pharynx.",["pharyngeal lymphoid ring"]],
["Pharyngeal plexus","Nerve plexus on the middle constrictor from CN IX, CN X and sympathetics; supplies most of the pharynx and palate.",[]],
["Tensor palati","Soft palate muscle that tenses the palate and opens the Eustachian tube; supplied by CN V3.",["tensor veli palatini"]],
["Stylopharyngeus","Longitudinal pharyngeal muscle that elevates the pharynx; the one pharyngeal muscle supplied by CN IX.",[]],
["Lower esophageal sphincter","Physiological (not true) sphincter above the gastroesophageal junction formed mainly by the diaphragm at the hiatus.",["LES"]],
["Esophageal varices","Dilated esophageal veins at a portocaval anastomosis, caused by portal hypertension.",["varices"]],
["TSH","Thyroid stimulating hormone; the only blood test in the nodule work-up (low TSH means hyperfunction).",["thyroid stimulating hormone"]],
["Radioactive iodine scan","Nuclear scan for a nodule with low TSH: hot (functioning) = benign, cold = indeterminate.",["RAI scan","nuclear scintigraphy"]],
["TI-RADS","ACR ultrasound scoring of a thyroid nodule (composition, echogenicity, shape, margin, echogenic foci) into TR1-TR5 with size thresholds for FNA.",["ACR TI-RADS","TIRADS"]],
["Fine needle aspiration biopsy","Sampling cells with a 22 G or smaller needle; the biopsy of choice for neck and thyroid masses.",["FNAB","FNA"]],
["Needle core biopsy","Tissue sampling with a 21 G or larger needle; avoided for thyroid nodules.",["core biopsy"]],
["Bethesda system","Six-category reporting of thyroid FNA, from non-diagnostic (I) to malignant (VI), each with a risk of malignancy.",["Bethesda"]],
["Atypia of undetermined significance","Bethesda category III, an indeterminate result (formerly also FLUS).",["AUS","FLUS"]],
["Multinodular goitre","Nodular hyperplasia of follicles with different activity, usually euthyroid.",["multinodular hyperplasia","MNG"]],
["Graves' disease","Autoimmune hyperthyroidism from antibodies that stimulate the TSH receptor; diffuse hyperplasia.",["diffuse toxic hyperplasia"]],
["Hashimoto thyroiditis","Autoimmune destructive thyroiditis causing hypothyroidism; chronic inflammation, fibrosis and Hurthle cells.",["chronic lymphocytic thyroiditis"]],
["Hurthle cells","Follicular cells with abundant pink cytoplasm and larger nuclei, a metaplasia caused by inflammation.",["Hurthle cell metaplasia"]],
["Follicular adenoma","Benign encapsulated follicular-cell tumour with no invasion; cured by hemithyroidectomy.",[]],
["Follicular carcinoma","Follicular-cell cancer defined by capsular, lymphatic or vascular invasion; spreads by blood.",["FTC"]],
["Papillary carcinoma","Most common thyroid cancer, diagnosed by nuclear grooves, clearing and inclusions; spreads to nodes; good prognosis.",["PTC","papillary thyroid carcinoma"]],
["Anaplastic carcinoma","Undifferentiated, rapidly growing, often lethal thyroid cancer that does not respond to RAI.",["undifferentiated thyroid carcinoma"]],
["Medullary carcinoma","Thyroid cancer from C-cells that makes calcitonin (amyloid); RET mutations, MEN 2.",["MTC","medullary thyroid carcinoma"]],
["Parafollicular cells","Calcitonin-producing C-cells outside the thyroid follicles.",["C-cells"]],
["KITTENS","Neck-mass differential: congenital, infectious, toxins/trauma, endocrine, neoplasm, systemic.",[]],
["Rule of 7s","Neck mass duration: 7 days infection, 7 weeks to 7 months neoplasm, 7 years congenital.",[]],
["80% rule","For a lateral neck mass: 80% neoplastic, 80% malignant, 80% metastatic, 80% from a head and neck primary.",[]],
["Suppurative lymphadenitis","Infection of the lymph node itself (viral, bacterial or mycobacterial), not just a reactive node.",[]],
["Panendoscopy","Examination under anaesthesia of the upper aerodigestive tract to find a primary tumour.",[]],
["Sialolithiasis","Salivary stones, most often submandibular; pain and swelling with meals.",["salivary stones","salivary calculi"]],
["Sialadenitis","Infection or inflammation of a salivary gland, often from stasis with retrograde bacteria.",["parotitis"]],
["Sialagogues","Agents that stimulate saliva flow, used for stones and sialadenitis.",[]],
["Sjogren's syndrome","Autoimmune lymphocytic infiltration and destruction of exocrine glands; dry mouth and sialadenitis risk.",["Sjogren syndrome"]],
["Pleomorphic adenoma","Common benign parotid tumour.",[]],
["Warthin's tumour","Benign parotid tumour, the one salivary tumour linked to smoking.",["Warthin tumour"]],
["Head and neck squamous cell carcinoma","Aggressive cancer of the mucosal lining of the upper aerodigestive tract.",["HNSCC","SCC"]],
["HPV-positive oropharyngeal cancer","SCC of the tonsil or base of tongue caused mostly by HPV-16, in younger non-smokers, with good prognosis.",["HPV-16"]],
["Referred otalgia","Ear pain with a normal ear exam, referred from the oropharynx or larynx; a red flag for cancer.",[]],
["Leukoplakia","A white patch in the mouth; premalignant, like erythroplasia (a red patch).",["erythroplasia"]]
]);

// Week 9 (second half) · glossary
BK.gloss.push(...[
["Normal flora","Organisms that normally colonize a body site without causing disease; the source of most neck infections.",["commensal flora","colonization"]],
["Viridans group streptococci","Alpha-hemolytic streptococci of the normal mouth flora; a cause of infective endocarditis.",["viridans streptococci","VGS"]],
["Oral anaerobes","Bacteria of the mouth that grow without oxygen, e.g. Peptostreptococcus (Gram positive) and Fusobacterium (Gram negative); hard to culture.",["anaerobes"]],
["Malignant otitis externa","Severe, invasive Pseudomonas infection of the external ear canal.",["necrotizing otitis externa"]],
["Deep neck space infection","Infection spreading into the deep tissue planes of the neck from a tooth, tonsil, parotid, deep cervical node, middle ear or sinus.",["deep neck infection","neck space infection"]],
["Odontogenic infection","Infection arising from a tooth, such as a tooth abscess.",["dental infection"]],
["Lemierre's syndrome","Infectious thrombophlebitis of the internal jugular vein, classically from Fusobacterium necrophorum after pharyngitis.",["Lemierre syndrome"]],
["Fusobacterium necrophorum","Gram negative oral anaerobe that classically causes Lemierre's syndrome.",["Fusobacterium"]],
["Septic emboli","Infected fragments of clot that break off and lodge downstream, e.g. in the lungs in Lemierre's syndrome.",["septic embolism"]],
["Quinsy","Historical name for a peritonsillar abscess.",["peritonsillar abscess"]],
["Mucormycosis","Infection by aseptate, angio-invasive molds (Mucor, Rhizopus, Rhizomucor, Absidia); rhinocerebral form in DKA and immunocompromise.",["zygomycosis","mucormycoses","rhinocerebral mucormycosis"]],
["Angio-invasive","Growing into blood vessel walls, causing thrombosis and tissue death.",["angioinvasive"]],
["Deferoxamine","Iron chelator; a risk factor for mucormycosis.",["desferrioxamine"]],
["Amphotericin B","Polyene antifungal that binds ergosterol and forms membrane pores; the liposomal form treats mucormycosis.",["amphotericin","liposomal amphotericin"]],
["Echinocandins","Antifungal class ending in -fungin, e.g. caspofungin.",["-fungins"]],
["Diphtheria","Toxin-producing Corynebacterium diphtheriae infection: grey pharyngeal membrane, airway compromise and myocarditis.",["Corynebacterium diphtheriae"]],
["Thyroglossal duct cyst","Midline congenital cyst along the thyroid's descent from the foramen cecum; rises on tongue protrusion.",["TGDC","thyroglossal cyst"]],
["Foramen cecum","Pit on the tongue base where the thyroid gland begins to form.",[]],
["Branchial cleft anomaly","Cyst, sinus or fistula from a pharyngeal cleft that failed to close; second cleft in over 90%.",["branchial cleft cyst","branchial anomaly","second branchial cleft cyst"]],
["Pharyngeal arches","Paired embryonic folds of the neck, each with its own nerve, artery and cartilage, separated outside by clefts and inside by pouches.",["branchial arches","pharyngeal clefts"]],
["Cervical sinus","Temporary cavity left when the 2nd arch overgrows the 3rd and 4th; its persistence gives branchial anomalies.",[]],
["Fistula","An abnormal tract connecting two epithelial surfaces, e.g. skin to pharynx.",[]],
["Lymphatic malformation","Congenital mass of dilated lymphatic channels lined by flat endothelium; macrocystic or microcystic.",["cystic hygroma","lymphangioma"]],
["Sclerotherapy","Injection of an agent into a malformation's spaces to make them scar and shrink.",[]],
["Dermoid cyst","Midline congenital cyst of the neck.",["dermoid"]],
["Laryngocele","Air- or fluid-filled dilation of the laryngeal saccule; a laryngeal cyst.",["saccular cyst"]],
["VMA","Vanillylmandelic acid, a urine tumour marker (neuroblastoma).",["vanillylmandelic acid"]],
["Stridor","Harsh noise from turbulent airflow through a narrowed large airway; inspiratory, expiratory or biphasic.",["inspiratory stridor","biphasic stridor"]],
["Subglottis","The airway just below the vocal folds, inside the cricoid ring; the narrowest point in a child.",["subglottic"]],
["Cricoid cartilage","The only complete cartilage ring of the airway, below the thyroid cartilage.",["cricoid"]],
["Croup","Viral laryngotracheobronchitis with subglottic obstruction: barking cough, inspiratory stridor, hoarseness; 6 months to 3 years.",["laryngotracheobronchitis"]],
["Steeple sign","Tapering of the subglottic air column on a frontal neck x-ray in croup.",[]],
["Epiglottitis","Infection of the epiglottis, classically Haemophilus influenzae type B; rare since vaccination.",[]],
["Subglottic stenosis","Narrowing of the subglottis, congenital or acquired, causing biphasic stridor.",[]],
["Subglottic hemangioma","Vascular tumour of the subglottis causing stridor in infants.",[]],
["Air trapping","Air that enters a lung segment past an obstruction but cannot leave, so it stays inflated on expiration.",[]],
["Rigid bronchoscopy","Inspection and retrieval through a rigid metal scope under general anaesthesia in the OR.",["bronchoscopy"]]
]);

// Week 6 (first half) · study sheet (organised by idea, not by lecture)
BK.sheets[6]={center:"Structure, function and airflow",sub:"How are the airways, lungs, chest wall and neck built, how does air get in and out, how is lung function measured, and what narrows the airways in obstructive disease?",
branches:[
{t:"Airways, alveoli and the lung itself",q:"Which parts of the tree carry air and which exchange gas, which cell does what, and what sits in each lung and its root?",img:"img/r6-thorax-02_p18.jpg",cap:"Lung root: artery superior, bronchus posterior, veins anterior and inferior",n:[
["Zones","Trachea → bronchi → terminal bronchioles = conducting, <span class='k'>no gas exchange (dead space about 150 mL)</span>; acinus = respiratory bronchiole + alveolar ducts + sacs."],
["Walls","Bronchus: cilia, glands, cartilage; bronchiole: muscle, no cartilage. <span class='k'>Goblet cells + cilia = mucociliary blanket</span>."],
["Alveolus","Membrane = pneumocytes, interstitium, endothelium. <span class='k'>Type 1 wraps capillaries; type 2 makes surfactant; macrophages eat particles</span>."],
["Lobes","Right 3 lobes, horizontal + oblique fissures, esophageal impression; left 2, lingula, cardiac notch, aortic impressions."],
["Tree","Trachea C6 → carina at sternal angle T4/T5. <span class='k'>Right main bronchus shorter, wider, more vertical: aspiration goes right</span>. Segments are resectable."],
["Root and blood","Artery superior, bronchus posterior, veins anterior-inferior; <span class='k'>eparterial bronchus = right</span>. Bronchial arteries feed lung tissue; pulmonary veins run between segments."]]},
{t:"Chest wall, pleura and neck",q:"Where does the needle go, where does fluid pool and pain spread, and which fascial sleeve and nerve hold each neck structure?",img:"img/r6-neck-04_p21.jpg",cap:"Investing, pretracheal and prevertebral fascia and the carotid sheaths",n:[
["Muscles","<span class='k'>Diaphragm (phrenic C3-C5) does quiet inspiration</span>; quiet expiration passive; forced: abdominals + internal intercostals."],
["Needle","Costal groove V-A-N under each rib: <span class='k'>enter just above the rib</span>. Fluid pools in the <span class='k'>costodiaphragmatic recess</span>; pleura 2 ribs below lung."],
["Pleura and pain","Visceral painless; parietal: costal via intercostals, <span class='k'>diaphragmatic/mediastinal via phrenic → shoulder</span>. Lung pain → T1-T6. Tension pneumothorax shifts the mediastinum away."],
["Fascia","Investing: SCM, trapezius; pretracheal: thyroid, trachea, esophagus, straps; prevertebral: spine, scalenes. <span class='k'>Sheath: carotid, IJV, vagus</span>; sympathetic trunk behind it."],
["Spread","<span class='k'>Retropharyngeal space → superior mediastinum</span>. Nodes follow the IJV; 6 dissection levels."],
["Nerves","<span class='k'>Ansa cervicalis (C1-C3) → strap muscles</span>; phrenic on anterior scalene; XI SCM/trapezius; XII tongue. Thyroidectomy: RLN → hoarseness; parathyroids → ↓ Ca."]]},
{t:"Moving air",q:"What decides how much air reaches the alveoli, how easily the lung stretches and the airways conduct, and what tells the brainstem to breathe?",img:"img/r6-vent-03_p22.jpg",cap:"Compliance: ↑ in COPD, ↓ in fibrosis or pneumothorax",n:[
["Volumes","TV 500 mL; FRC = ERV + RV; TLC = all four. <span class='k'>RV, FRC, TLC need helium dilution or plethysmography (Boyle)</span>."],
["Ventilation","VE = VT × f (7.5 L/min); <span class='k'>VA = VE − VD</span>; VA = VCO2/PACO2 × K, so <span class='k'>halving VA doubles PACO2</span>."],
["Compliance","<span class='k'>ΔV/ΔP: ↑ emphysema, ↓ fibrosis</span>; hysteresis. Laplace ΔP = 2T/r; <span class='k'>surfactant ↓ tension, ↑ compliance</span>; none = neonatal RDS."],
["Gravity and recoil","Base on steep part of the curve → ventilates more. <span class='k'>FRC = chest wall out vs lung in</span>; pneumothorax: lung collapses, wall springs out."],
["Resistance","8ηl/πr⁴; <span class='k'>highest in medium airways</span>, small = silent zone; ↓ with volume; β2 relaxes; dense gas ↑. Dynamic compression limits forced expiration (COPD)."],
["Control","Medulla (pre-Bötzinger rhythm), pons, cortex. <span class='k'>Central chemoreceptors: CSF pH via CO2, the main drive</span>; carotid body: mainly PaO2, fast; low pH (metabolic acidosis) peripheral."]],
x:"Ventilation is driven primarily by PCO2; the hypoxic (peripheral) drive matters when PO2 is low or CO2 has been high for a long time."}
]};

// Week 6 (second half) · study sheet branches (organised by idea, not by lecture)
BK.sheets[6].branches.push(
{t:"Reading PFTs",q:"Is airflow obstructed, are the lungs too big or too small, and does gas cross into the blood?",img:"img/r6-pft-05c_p16.jpg",cap:"Normal, obstructive and restrictive flow-volume loops",n:[
["Spirometry","<span class='k'>FEV1/FVC &lt;0.7 (or &lt;LLN) = obstruction</span>, scooped loop; severity by FEV1. Bronchodilator response = FEV1 ↑ &gt;12% and ≥200 mL."],
["Normal for whom","Predicted by age, sex at birth, height; LLN = 5th percentile (z ≈ −1.65). Race-neutral GLI equations (LHSC since 2023)."],
["Volumes","Body box (Boyle's law). <span class='k'>TLC &gt;120% hyperinflated; &lt;80% restricted; RV &gt;120% gas trapping</span>."],
["Which restriction","Ratio normal or high, FEV1 and FVC both down. <span class='k'>DLCO low = parenchymal (ILD); preserved = chest wall, obesity, muscle</span>."],
["Isolated low DLCO","Anemia, PE, pulmonary hypertension, early ILD, non-obstructive emphysema, pneumonia. High DLCO: shunt, asthma, obesity, erythrocytosis, hemorrhage."],
["Order","Spirometry → static volumes → diffusion; never call a hyperinflated lung restricted."]]},
{t:"Obstruction: COPD vs asthma",q:"Is the obstruction fixed or variable, how do you prove it, and why does exercise make it worse?",img:"img/r6-obstr-07_p44.jpg",cap:"End-expiratory volume rising with exercise in COPD",n:[
["Fixed vs variable","COPD: lost alveolar attachments, fibrosis, mucus; mainly smoking. Asthma: inflammation + bronchoconstriction (Th2, eosinophils, IgE). <span class='k'>Normal PFT does not exclude asthma.</span>"],
["COPD stage","<span class='k'>Post-BD FEV1/FVC &lt;0.70</span>; FEV1 ≥80 mild, 50-79 moderate, 30-49 severe, &lt;30% very severe."],
["Asthma proof","Adults: ratio &lt;LLN + FEV1 ↑ ≥12% and ≥200 mL (children ≥12%); PEF ↑ 60 L/min or diurnal variation; <span class='k'>methacholine PC20 &lt;4 mg/mL</span>; exercise FEV1 ↓ ≥10-15%."],
["Dynamic hyperinflation","Fast breathing, slow emptying → EELV climbs with exercise (COPD and asthma); breaths ride the stiff top of the curve. Bronchodilators = lung emptyers."],
["COPD ladder","<span class='k'>Smoking cessation</span>/exercise/education → PRN SABD → LAMA/LABA → rehab → ICS (persistent symptoms, frequent exacerbations) → O2 → surgery."],
["Asthma ladder","Confirm, educate, action plan → SABA or bud/form prn + <span class='k'>ICS</span> (LTRA second line) → add LABA (≥12) → LTRA/tiotropium → severe: check adherence and technique, phenotype, biologic."]]},
{t:"Airway drugs",q:"Which receptor or mediator does each drug hit, what are its side effects, and what can go wrong?",img:"img/r6-pharm-08_p78.jpg",cap:"Biologic targets in type 2 asthma",n:[
["Delivery","<span class='k'>1-5 µm particles</span>; 10-20% to lung, rest swallowed and cleared on first pass. Spacer for MDI; DPI needs ≥60 L/min."],
["β2 agonists","↑ cAMP → relaxation. SABA salbutamol; LABA formoterol, salmeterol. SE tremor, tachycardia, hypokalemia. Overuse → tachyphylaxis. <span class='k'>Never LABA alone in asthma.</span>"],
["Anticholinergics","Block M3 (constriction, mucus). Ipratropium 4-6 h; tiotropium 24 h. SE dry mouth, ↑ IOP, urinary retention."],
["Steroids","<span class='k'>ICS = asthma cornerstone</span>: ↓ inflammatory cells and mucus, ↑ β2 receptors, reverse tachyphylaxis; onset 4-8 h. SE thrush, hoarseness. COPD: exacerbations, ~15% maintenance."],
["Interaction","<span class='k'>CYP3A4 inhibitors (ritonavir, itraconazole, clarithromycin)</span> + inhaled steroid → iatrogenic Cushing's."],
["Others","Montelukast (CysLT1, oral); theophylline (weak PDE inhibitor); roflumilast (PDE4, bronchitic COPD); omalizumab (IgE), mepolizumab (IL-5), benralizumab (IL-5Rα), dupilumab (IL-4/13), tezepelumab (TSLP). COPD 2023: LAMA or LABA → LAMA/LABA → triple if high risk."]]}
);

// Week 7 · study sheet (organised by idea, not by lecture); the second half adds three branches
BK.sheets[7]={center:"Gas exchange and breathlessness",sub:"How does oxygen get from air to tissue and why does PaO2 fall, how do you read a blood gas, and which alveolar, interstitial, vascular and sleep problems make people short of breath?",
branches:[
{t:"Oxygen delivery and hypoxemia",q:"How is oxygen carried, why does PaO2 fall, and how does the A-a gradient sort the causes?",img:"img/r7-gas-11_p67.jpg",cap:"Lung units from V/Q 0 (shunt) to infinity (dead space)",n:[
["Carrying O2","Dissolved 0.003 mL/100 mL/mmHg (0.3 at PaO2 100); <span class='k'>1 g Hb = 1.39 mL</span>, capacity about 20.8 mL/100 mL."],
["The curve","Sigmoid (T → R state). <span class='k'>Flat above 60 mmHg</span>: loading protected, SpO2 hides falling PO2. Steep part: tissues unload a lot for a small PO2 drop."],
["Hypoxia","Low tissue O2 delivery: hypoxemia, anemia, CO, low cardiac output. <span class='k'>CO: 240× affinity, normal PaO2, falsely normal SpO2</span>, left shift."],
["A-a gradient","<span class='k'>PAO2 = 150 − PaCO2/0.8</span>; A-a = PAO2 − PaO2; normal &lt; age/4 + 4. Normal: hypoventilation, low FiO2. Raised: shunt, diffusion, V/Q."],
["Shunt and diffusion","Shunt (V/Q 0): <span class='k'>not fixed by 100% O2</span>, PaCO2 usually normal. Diffusion: fibrosis, asbestosis, sarcoidosis; low DLCO."],
["V/Q","Low: pneumonia, edema, asthma, plugs. High (dead space): PE, emphysema. <span class='k'>Apex high, base low</span>; V/Q mismatch is the commonest cause."]]},
{t:"Reading a blood gas",q:"What is normal, what is the primary disorder, and has the other value compensated as expected?",img:"img/r7-abg-14_p9.jpg",cap:"Assessment of acid-base disturbances",n:[
["Normals","<span class='k'>pH 7.38-7.42, PaCO2 38-42, HCO3- 22-26, PaO2 80-100</span>; HCO3- and SaO2 are calculated."],
["Five steps","Acid or alkali? Respiratory or metabolic? Acute or chronic? Another metabolic disorder? Respiratory compensation appropriate?"],
["Primary","Low pH + high PaCO2 = respiratory acidosis; low pH + low HCO3- = metabolic acidosis; high pH + low PaCO2 = respiratory alkalosis; high pH + high HCO3- = metabolic alkalosis."],
["Compensation","Same direction as the primary change. <span class='k'>Resp acidosis +1 per 10 (acute), +3 per 10 (chronic); resp alkalosis −2 (acute), −5 (chronic)</span>; metabolic acidosis PaCO2 −1 per 1; alkalosis +0.5 per 1."],
["Mixed","Measured value far from expected = a second disorder."],
["Oxygenation","Same gas: high PaCO2 + normal A-a = hypoventilation (overdose); low PaCO2 + wide A-a with normal PaO2 = V/Q problem."]]},
{t:"The pulmonary circulation under pressure",q:"What is pulmonary hypertension, why does the right ventricle matter, and how is it found and sorted?",n:[
["Definition","<span class='k'>Mean PAP &gt; 20 mmHg at rest</span> (normal 15 ± 5); PVR &gt; 2 Wood units."],
["The RV","Load → compensation → RV failure; <span class='k'>the RV decides symptoms and survival</span>. Late: exertional chest pain, syncope, ascites."],
["WHO groups","1 PAH; <span class='k'>2 left heart; 3 lung/hypoxemia</span> (commonest); 4 CTEPH; 5 multifactorial."],
["Clues","Loud P2, RV heave, ↑JVP, TR murmur; big hilar arteries; RAD, P pulmonale, RVH; isolated low DLCO."],
["Diagnosis","Echo first (TR velocity → RVSP; &gt; 50 high probability); right heart cath confirms (PAWP ≤ 15 excludes left heart); V/Q scan for CTEPH."],
["Treatment","PAH: ERAs, NO pathway (sildenafil, riociguat), prostanoids. CTEPH: anticoagulate, endarterectomy, balloon angioplasty. Groups 2/3: diurese, O2, CPAP."]],
x:"CTEPH is the only curable form of PH, and a negative clot history does not rule it out."}
]};

// Week 7 (second half) · study sheet branches (organised by idea, not by lecture)
BK.sheets[7].branches.push(
{t:"Breathless: sort it, then fill the alveoli",q:"Is this acute or chronic, which compartment is failing, and is it fluid or pus in the alveoli?",img:"img/r7-alv-10b_p1.jpg",cap:"Acute dyspnea: starred causes can kill quickly",n:[
["Sort","Acute (minutes to hours) vs chronic; cardiac, pulmonary (airway, alveoli, interstitium, vessels, pleura, chest wall) or other (anemia, anxiety, deconditioning, hyperthyroid, metabolic acidosis)."],
["Kill first","<span class='k'>MI, tamponade, tension pneumothorax, PE, asthma, aspiration, anaphylaxis.</span> Wheeze = lower airway; stridor = upper airway."],
["Edema or pus?","Alveoli fill with fluid, exudate or blood. <span class='k'>No fever, ↑JVP, leg edema = pulmonary edema</span>; fever, purulent sputum, focal crackles = pneumonia. Hypoxemia drives a low pCO2."],
["Workup","All: history (host, travel, exposures), exam, <span class='k'>CXR confirms</span>; sputum gram stain and culture. Severe: blood cultures, ABG, CBC, lytes, CT."],
["Bug by setting","CAP bacterial: abrupt, purulent, consolidation (S. pneumoniae, H. flu, Staph); atypical: insidious, dry, extrapulmonary, diffuse (Mycoplasma, Chlamydia, viruses). <span class='k'>Nosocomial: microaspiration, GNR 60%, cover gram negatives.</span> Immunocompromised: invasive testing, broad cover."]],
x:"You cannot gram stain a CXR: bacterial and atypical look alike, so therapy is empiric."},
{t:"Stiff lungs: IPF or sarcoidosis?",q:"Older patient with crackles, clubbing and restriction, or a well younger patient with hilar nodes and a normal exam?",img:"img/r7-ild-15_p7.jpg",cap:"IPF: peripheral basal honeycombing vs normal CT",n:[
["IPF picture","Middle-aged or elderly; insidious dyspnea ± dry cough; <span class='k'>bibasilar inspiratory crackles ± clubbing</span>; other causes of DILD ruled out."],
["IPF tests","<span class='k'>Restriction (TLC ~56%) + low DLCO (~52%)</span>, normal FEV1/FVC. Basal, cortical honeycombing (UIP end stage)."],
["IPF course","Clinical diagnosis in ~80%; surgical biopsy (gold standard) if atypical. Survival 4-5 y; resp failure, pulm HTN, cor pulmonale. <span class='k'>Steroids no benefit; pirfenidone, nintedanib</span>, transplant."],
["Sarcoid picture","Constitutional symptoms; thorax 90+% but <span class='k'>exam and lung function often normal</span>; splenomegaly, nodes; any specialty."],
["Sarcoid types","1 BHL alone; 2 BHL + infiltrates; <span class='k'>3 infiltrates alone</span>; 4 upper lobe fibrosis. Types, not a sequence."],
["Sarcoid proof","Granulomas in a lymphatic pattern. <span class='k'>Biopsy always required</span>: transbronchial, mediastinal node, other sites."]],
x:"IPF fibrosis sits at the bases; end-stage sarcoid fibrosis sits in the upper lobes."},
{t:"Breathing during sleep",q:"Does this snoring, sleepy patient have obstructive or central apnea, how bad is it, and what fixes it?",img:"img/r7-sleep-16_p31.jpg",cap:"Upper airway: inspiratory suction vs dilator tone",n:[
["Mechanism","Sleep ↓ response to hypoxia and hypercarbia and relaxes airway muscles. <span class='k'>OSA: no airflow despite effort</span> when suction beats dilator tone."],
["Risk","<span class='k'>Obesity</span> (largest), retro/micrognathia, big tonsils, macroglossia. Prevalence 9-24%, elderly 30-80%."],
["Suspect","Snoring, witnessed apneas, daytime sleepiness, morning headache. Epworth ≥10 significant (poor severity link); <span class='k'>STOP-BANG ≥3: 93% sensitive</span> for moderate OSA."],
["Prove","<span class='k'>In-lab PSG = gold standard</span>; oximetry only screens, ABG often normal. Apnea &gt;10 s, hypopnea ≥50% drop, each with arousal or ≥3% desat. AHI 5-15 mild, 15-30 moderate, ≥30 severe."],
["Treat","<span class='k'>CPAP splints the airway</span> (5-15 cm H2O); oral appliance mild-moderate; adenotonsillectomy cures children; UPPP; weight loss."],
["Central","No effort: heart failure, stroke, CKD, <span class='k'>opiates</span>. Treat cause; CPAP less effective; NIV (IPAP, EPAP, backup rate)."]],
x:"Effort bands moving during the pause = obstructive; flat bands = central."}
);

// Week 8 · study sheet (organised by idea, not by lecture); this half adds 3 branches, the other half adds 3
BK.sheets[8]={center:"Bleeding, infection, masses and children's lungs",sub:"Where does coughed-up blood come from and how do you stop it, which organism causes this pneumonia and what do you give, how do TB and NTM behave, and how are lung nodules, preschool asthma and cystic fibrosis worked up and treated?",
branches:[
{t:"Blood in the sputum",q:"Which vessel is bleeding, what disease made it bleed, and how do you keep the patient breathing while you find and stop it?",img:"img/r8-hemop-17_p6.jpg",cap:"Pulmonary (low pressure) and bronchial (high pressure) circulations",n:[
["Two circulations","Pulmonary: low pressure, right heart → alveoli and parenchyma. <span class='k'>Bronchial: high pressure, aorta and intercostals → bronchi and visceral pleura.</span>"],
["Airways","Bronchitis: viral, streaks on purulent sputum, blood thinners or smoking, diagnosis of exclusion. <span class='k'>Bronchiectasis: tortuous bronchial arteries → massive bleeds</span>; localized, focused or diffuse."],
["Tissue-destroying infection","Abscess: S. aureus, S. pneumoniae, Klebsiella; aspiration anaerobes (Bacteroides, Peptostreptococcus, Fusobacterium). Cavities: TB/NTM, Aspergillus, GPA, cancer. Mycoplasma rarely destroys."],
["Alveoli and vessels","Vasculitis (GPA): epistaxis, sinusitis, hematuria; pneumonia, nodules, cavities or DAH. <span class='k'>DAH: washings get bloodier</span>; pulse steroids + immunosuppressants. HHT; NSCLC (squamous, adeno), carcinoid in the young."],
["Stabilize","<span class='k'>Massive = 100-650 mL/24 h or 100 cc/h.</span> ABCs, reverse anticoagulation, tranexamic acid, <span class='k'>bleeding side down</span>."],
["Find and stop","CXR → CT (location, guides IR) → bronchoscopy (look, wash, biopsy, APC) or arteriography (embolize upstream); resection."]]},
{t:"Pneumonia",q:"Where was it caught, what does the film show, how sick is the patient, and which antibiotic fits the setting?",img:"img/r8-pna-18_p39.jpg",cap:"CURB-65 and the setting of care",n:[
["Define","Alveolar exudate from infection; <span class='k'>clinical infection + new infiltrate; CXR = gold standard</span>. CAP; <span class='k'>HAP/VAP onset 48 h or more after admission/intubation</span>, more resistant."],
["Clues","Elderly: confusion, falls, no fever. Risks: age &lt; 1 or &gt; 65, comorbidity, alcohol, aspiration, travel, exposures."],
["Patterns and bugs","<span class='k'>Top 3: S. pneumoniae, H. influenzae, Mycoplasma.</span> Lobar = pneumococcus; interstitial = atypical (insidious); bronchopneumonia = either; aspiration = lower lobes, anaerobes."],
["Tests","Sputum and blood cultures (often negative), Legionella UAT for outbreak, travel within 2 weeks or severe CAP."],
["Severity","<span class='k'>CURB-65: confusion, urea &gt; 7, RR ≥ 30, SBP &lt; 90/DBP ≤ 60, age ≥ 65</span>; 0-1 home, 2 admit?, ≥ 3 severe. ATS/IDSA: 1 major or 3 minor."],
["Treat","Healthy outpatient macrolide/doxy/amoxicillin; comorbid FQ or β-lactam + macrolide; ward FQ or IV β-lactam + macrolide; ICU IV β-lactam + macrolide or FQ. ≥ 5 days. Pseudomonas pip-tazo, MRSA vancomycin; cavity: cover anaerobes, isolate for TB."]],
x:"Not improving: wrong drug, wrong bug, complication (empyema, abscess, ARDS), wrong diagnosis, poor host."},
{t:"Mycobacteria",q:"Who gets TB, when does infection become disease, which test answers which question, and how is it cured?",img:"img/r8-tb-19_p9.jpg",cap:"Natural history of TB infection",n:[
["Who","One third of the world infected; in Canada <span class='k'>&gt; 60% foreign-born</span>, highest incidence in the North."],
["Latent vs active","<span class='k'>90% of infected never get sick; 10% lifetime, mostly in 1-2 years.</span> Primary resolves; reactivation cavitates and spreads (miliary, meninges, pericardium, adrenals)."],
["Tests","<span class='k'>Skin test = infection, useless for active disease.</span> AFB ≠ MTB; culture isolation = infection (slow); AMTD fast."],
["Treat","Latent: one drug. Active: <span class='k'>RIPE, then isoniazid + rifampin + pyrazinamide 2 months, isoniazid + rifampin 4 months</span>, by DOT 5 days/week."],
["NTM","MAI, M. kansasii, M. abscessus: radiology almost the same as TB; public health, treatment and prognosis very different."]]}
]};

// Week 8 (second half) · study sheet branches (organised by idea, not by lecture)
BK.sheets[8].branches.push(
{t:"The spot on the lung",q:"Is this nodule likely cancer, does it need a repeat CT or a work-up, and once cancer is likely, how do you stage it and what does the stage decide?",img:"img/r8-nodule-20_p11.jpg",cap:"Fleischner follow-up by size and risk",n:[
["Define","Nodule &lt; 3 cm, mass &gt; 3 cm. Solitary benign: <span class='k'>hamartoma, granuloma</span>, abscess, rheumatoid, infarct; malignant: lung cancer, lymphoma, carcinoid. Multiple benign: 4 I's."],
["Risk","Age, smoking, emphysema, family history; size, spiculation, upper lobe; <span class='k'>semisolid &gt; solid &gt; ground glass</span>. Calcification (diffuse, central, laminated, popcorn) = benign."],
["Follow","&lt; 6 mm: none (high risk optional CT 12 mo); <span class='k'>6-8 mm: CT 6-12 then 18-24 mo</span>; &gt; 8 mm: CT 3 mo, PET/CT or tissue. &lt; 8 mm = low FDG, hard to biopsy, low risk. Growth → work-up."],
["Stage","<span class='k'>Rule out spread (PET/CT + brain MRI), then biopsy the site giving stage and diagnosis</span>: EBUS for mediastinal nodes; percutaneous for peripheral &gt; 1 cm (PTX 15-20%). Mets: pleura, liver, bone, brain, adrenals."],
["Treat","<span class='k'>I-II surgery or radiation; III chemoradiation; IV palliative chemo ± RT.</span> M1 (incl. malignant effusion) = stage IV. Goals of care before invasive tests."],
["Present","Central airway obstruction, SVC obstruction, Pancoast, paraneoplastic: SIADH, hyper PTH, Eaton Lambert, hypertrophic osteoarthropathy."]],
x:"Biopsy the highest stage first: one needle in an N2 node gives both answers."},
{t:"Asthma in children",q:"Is it asthma, is it controlled, why not, and what is the next step for this child's age?",img:"img/r8-asthma-21_p14.jpg",cap:"2021 CTS asthma management continuum",n:[
["Diagnose ≥ 6","History + spirometry: FEV1/FVC &lt; 0.8-0.9 and <span class='k'>FEV1 ↑ ≥ 12%</span> (adults also ≥ 200 mL); PEF ↑ ≥ 20%; methacholine PC20 &lt; 4; exercise ↓ ≥ 10-15%."],
["Control","<span class='k'>Day ≤ 2/wk, night &lt; 1/wk, reliever ≤ 2/wk</span>, normal activity, no absences, mild rare flares, FEV1/PEF ≥ 90%. One miss = uncontrolled."],
["Why not","Wrong diagnosis, technique (spacer; no MDI alone), adherence (~58%), triggers (allergens, smoke), comorbidities (GERD, rhinitis)."],
["Ladder","Diagnosis → environment, education, action plan → SABA prn → ICS (LTRA 2nd line). <span class='k'>&lt; 5: medium ICS → + LTRA. 6-11: medium ICS → + LABA/LTRA. ≥ 12: + LABA</span> → medium ICS → + LTRA → anti-IgE."],
["Preschool","1-5: <span class='k'>documented obstruction + documented reversibility + no alternative</span> (SABA ± OCS, or 3-month medium-dose ICS; parental report OK). Red flags: &lt; 6 mo onset, wet daily cough, stridor, feeds, asymmetry, CF family history, FTT, clubbing."],
["mAPI","1-3 y, ≥ 4 wheezes/yr + <span class='k'>1 major (parent asthma, atopic dermatitis, aeroallergen) or 2 minor (wheeze apart from colds, eos ≥ 4%, milk/egg/peanut)</span>. Predicts school-age wheeze only."]],
x:"Check the five reasons for failure before adding a drug."},
{t:"Cystic fibrosis",q:"How does a broken chloride channel cause disease in every organ, how is CF proven, and how is it treated now?",img:"img/r8-cf-22_p18.jpg",cap:"CFTR mutation classes I-VI",n:[
["Gene","<span class='k'>Autosomal recessive</span>, carriers 1 in 25-30, 1 in 3600 Canadian births; chromosome 7q; <span class='k'>F508del (class II, trafficking) on 70%</span>; &gt; 2000 mutations."],
["CFTR","Chloride channel in all epithelia. Classes I-III severe (no protein, traffic, gating), IV-VI mild. <span class='k'>Little working CFTR is enough</span>; &lt; 5% → PI, meconium ileus, sweat &gt; 60."],
["Lungs","Ion transport fails → dry surface, <span class='k'>inspissated mucus</span> → poor ciliary clearance → infection → inflammation → bronchiectasis, ABPA, PTX, hemoptysis, cor pulmonale. Sinusitis, polyps."],
["Elsewhere","<span class='k'>Meconium ileus</span>, DIOS, rectal prolapse; pancreatic insufficiency (ADEK), pancreatitis, CFRD; liver/gallstones; CBAVD; bone. Exam: polyps, clubbing, RV failure, nutrition."],
["Prove","<span class='k'>Sweat Cl &gt; 60 CF, 30-60 borderline, &lt; 30 negative; confirm with mutations.</span> Ontario NBS: IRT &gt; 96th % → 39 + 2 panel → sequencing. CF-SPID: sweat 30-60."],
["Treat","Pseudomonas rises with age; <span class='k'>B. cepacia = rapid decline</span>. Anti-Pseudomonal antibiotics, azithromycin, DNase, hypertonic saline, chest physio, enzymes, calories; transplant FEV1 &lt; 30%. <span class='k'>Trikafta</span>: FEV1 +10-14, sweat −60; check the liver. Median survival &gt; 64."]],
x:"One defect, two directions: secretions too dry everywhere, sweat too salty."}
);

// Week 9 · study sheet (organised by idea, not by lecture)
BK.sheets[9]={center:"Head & Neck",sub:"Which nerve and vessel serve each part of the shared air and food tract, how do you work up a thyroid nodule and read its pathology, how do you sort a lump in an adult's neck, and what do you do when the lump or the patient is a child?",
branches:[
{t:"The shared tract: who wires what",q:"Which nerve carries each sensation and moves each muscle of the tongue, pharynx and palate, and what lies around and supplies the esophagus?",img:"img/r9-integ-24_p14.jpg",cap:"Tongue innervation: body vs root",n:[
["Tongue","Motor <span class='k'>XII, except palatoglossus (X)</span>. Body: touch <span class='k'>V3 (lingual)</span>, taste <span class='k'>VII (chorda tympani)</span>. Root: touch and taste <span class='k'>IX</span> (gag afferent). Foramen cecum = thyroglossal duct origin."],
["Vessels and ducts","<span class='k'>Lingual artery (external carotid)</span> deep to hyoglossus; lingual nerve loops under Wharton's duct. Parotid duct opposite upper 2nd molar; Wharton's to sublingual papillae."],
["Pharynx","Naso (adenoids, Eustachian tube) → oro (palatine tonsils, base of tongue) → laryngo (piriform recess, to the cricoid). Sensation V2 / IX / X by part."],
["Muscles","<span class='k'>Vagus moves all pharyngeal and palatal muscles except stylopharyngeus (IX) and tensor palati (V3)</span>. Tensor tenses, levator elevates; constrictors squeeze in sequence."],
["Esophagus","C6-T10; <span class='k'>upper 1/3 skeletal, mid mixed, lower smooth</span>; behind trachea, left bronchus and arch in front, anterolateral right of aorta then in front; LES not a true sphincter."],
["Supply","Upper: <span class='k'>recurrent laryngeal nerves, inferior thyroid vessels</span>. Mid: aortic branches, azygos. Lower: vagal plexus, left gastric. <span class='k'>Varices = portal hypertension</span>."]]},
{t:"The thyroid nodule, step by step",q:"Who is at risk, which test comes next, what do the TI-RADS and Bethesda results mean, and which tumour is it?",img:"img/r9-thyroid-25_p33.jpg",cap:"ACR TI-RADS points and levels",n:[
["Risk","<span class='k'>Child, male, first-degree relative, neck radiation</span>; dysphagia, hoarseness, stridor, growth; firm/fixed mass, suspicious nodes. Urgent: rapid growth, stridor, fixed mass, goitre + thyrotoxicosis."],
["Tests in order","<span class='k'>TSH only</span>. Low → RAI scan (hot = benign; cold → US). Normal/high → <span class='k'>US + TI-RADS</span> → FNAB. No CT, core or incisional biopsy."],
["TI-RADS","Taller than wide, extrathyroidal extension, punctate foci = 3 points each. <span class='k'>FNA: TR3 ≥ 2.5 cm, TR4 ≥ 1.5 cm, TR5 ≥ 1 cm</span>; TR1-2 nothing."],
["Bethesda","I non-diagnostic, <span class='k'>II benign (2-7%)</span>, III AUS, IV follicular neoplasm, V suspicious, <span class='k'>VI malignant (97-100%)</span>. TR3 + benign → follow; benign + TR5 → repeat; malignant → surgery."],
["Benign","Goitre: mixed nodules, euthyroid. <span class='k'>Graves': stimulating TSH-receptor antibodies</span>. Hashimoto: destruction, Hurthle cells, hypothyroid."],
["Cancers","<span class='k'>Papillary 85-90%</span>: nuclear grooves/clearing/inclusions on FNA, nodes, 93% at 10 y. Follicular: adenoma + invasion, blood spread, <span class='k'>FNA cannot tell</span>. Anaplastic: rapid, lethal. Medullary: C-cells, <span class='k'>calcitonin</span>, RET, MEN 2."]],
x:"Surgery: hemithyroidectomy for low risk, total for high risk; RAI after surgery for high-risk differentiated cancer."},
{t:"The lump in an adult's neck",q:"Where is it, how old is the patient, how long has it been there, is it a salivary gland, and could it be a head and neck cancer?",n:[
["Site","Normal lumps: submandibular gland, C2, carotid bulb, SCM, hyoid, cervical rib. <span class='k'>Midline = thyroid 90%</span> (goitre, tumour, thyroglossal duct cyst)."],
["Time and age","<span class='k'>Rule of 7s: days infection, weeks-months neoplasm, years congenital</span>; under 16 congenital, over 40 neoplastic."],
["80% rule","<span class='k'>Elderly lateral neck mass = cancer until proven otherwise</span>. Look for the primary (mouth, oropharynx, nasopharynx, ear, skin, thyroid, salivary); US, FNA, CT/MRI; open biopsy only with no primary."],
["Salivary","Stones: submandibular, <span class='k'>pain with meals</span>, 90% radiopaque. Sialadenitis: S. aureus, dehydration, pus at duct; <span class='k'>massage, warm compresses, hydration, sialagogues, antibiotics</span>."],
["Salivary tumours","&gt; 80% parotid; <span class='k'>smaller gland = more malignant (25 / 50 / 75%)</span>; only Warthin's tied to smoking. <span class='k'>All are excised</span>, preserving CN VII; facial weakness is a red flag."],
["H&amp;N cancer","SCC of the aerodigestive lining; <span class='k'>HPV-16 at tonsil/base of tongue: younger non-smokers, better prognosis</span>. Red flags: unilateral, &gt; 3 weeks, <span class='k'>referred otalgia</span>, weight loss, leukoplakia. 3 strikes → refer; early single modality, advanced multimodality."]]}
]};

// Week 9 (second half) · study sheet branches (organised by idea, not by lecture)
BK.sheets[9].branches.push(
{t:"Neck infections: bugs, drugs and two killers",q:"Where did this infection come from, which flora does that predict, and which regimen covers it?",img:"img/r9-neckinf-27_p12.jpg",cap:"Antibiotic coverage map: aerobes above, anaerobes below",n:[
["Flora","Skin: <span class='k'>S. aureus, group A strep</span>. Mouth: viridans strep, S. anginosus + <span class='k'>oral anaerobes</span> (Peptostreptococcus, Fusobacterium, Parvimonas)."],
["Ear, sinus, throat","Otitis externa = <span class='k'>Pseudomonas</span>. Sinusitis/otitis media = S. pneumoniae, H. influenzae, Moraxella, S. aureus. Pharyngitis = GAS or URTI viruses, EBV, CMV. Epiglottitis = <span class='k'>Hib</span>; diphtheria = grey membrane + myocarditis."],
["Deep neck","From teeth, tonsils, parotid, deep nodes, ear, sinuses, or injection drug use. <span class='k'>CT</span>, then <span class='k'>incision and drainage</span>, ± steroids."],
["Empiric","<span class='k'>Ceftriaxone + Flagyl</span>; + vancomycin if MRSA risk (colonized, PWID); <span class='k'>pip-tazo</span> if immunocompromised or health-care associated."],
["Lemierre's","<span class='k'>Fusobacterium necrophorum IJ thrombophlebitis</span> &lt; 1 week after pharyngitis: rigors despite antibiotics, IJ induration, septic emboli. CT with contrast; ceftriaxone + Flagyl, drain, ? anticoagulate."],
["Mucor","Aseptate <span class='k'>angio-invasive mold</span>; DKA, leukemia, steroids, deferoxamine. Rapid fever, sinus pain, headache, discharge, necrotic palate. <span class='k'>Debride + liposomal amphotericin</span>; very high mortality."]],
x:"Anaerobes are hard to culture: a Fusobacterium blood culture is never a contaminant."},
{t:"A lump in a child's neck",q:"Is it congenital, inflammatory or neoplastic, and which cyst does its site and story fit?",img:"img/r9-paedmass-28_p22.jpg",cap:"Second branchial anomaly between the carotids",n:[
["Odds","Adult = neoplastic. Child: <span class='k'>congenital (&gt; 50%)</span> &gt; inflammatory &gt; neoplastic; branchial 17%, TGDC 16%. <span class='k'>Congenital ≠ diagnosed at birth.</span>"],
["Clues","Slow = benign, rapid = infection or malignancy. Nodes &gt; 2 cm atypical. <span class='k'>Firm = infection/malignancy; fluctuant = cyst/abscess; fixed = malignancy.</span> Ask about travel, TB, cats; check spleen, axilla, groin."],
["Tests","CXR; <span class='k'>ultrasound (solid vs cystic)</span>; CT with contrast (sedation &lt; 5); MRI. CBC, cat-scratch serology, VMA; incisional or excisional biopsy."],
["TGDC","Midline (with dermoid). <span class='k'>70% of congenital cysts</span>, 65% infrahyoid; enlarges after URI; <span class='k'>rises on tongue protrusion</span>."],
["Branchial","Lateral (with thymic cyst). <span class='k'>2nd cleft &gt; 90%</span>, 80% by age 5; swelling with URIs, lower-neck discharge. Complete excision: 3% recurrence, <span class='k'>20% after partial excision or drainage</span>."],
["Lymphatic","90% before age 2; <span class='k'>soft posterior-triangle mass</span>, changes size, fixed deep. Macrocystic &gt; 2 mL. MRI best. Won't resolve: <span class='k'>sclerotherapy or surgery</span> (10% vs 15-50% recurrence)."]],
x:"Site sorts the cyst: midline → TGDC or dermoid; lateral → branchial or thymic; laryngeal → saccular cyst or laryngocele."},
{t:"Stridor in a child",q:"Where is this child's airway narrowed, and is it croup, epiglottitis or something stuck?",img:"img/r9-stridor-29_p7.jpg",cap:"Adult vs child upper airway",n:[
["Timing","Type depends on level: <span class='k'>inspiratory = at or above the glottis; biphasic = subglottic; expiratory = intrathoracic</span>."],
["Child's airway","Big tongue, small pharynx, large floppy epiglottis, larynx high (C4 → C6/7), <span class='k'>narrowest at the cricoid (only complete ring)</span>, soft trachea."],
["DDx","<span class='k'>Croup</span>, epiglottitis (Hib, unvaccinated); less likely FB, subglottic stenosis, subglottic hemangioma, vocal cord paralysis."],
["Croup","Commonest cause; viral (parainfluenza, RSV, flu), subglottic, <span class='k'>6 months-3 years</span>. Low fever, <span class='k'>barking cough</span>, inspiratory stridor, hoarse; <span class='k'>steeple sign</span>. Hydration, cold humidification; neb epinephrine + steroids if moderate-severe."],
["Foreign body","Ages 1-3, boys; <span class='k'>vegetable matter 70-80%</span>; often unwitnessed. Acute → asymptomatic (hours-weeks) → complications. Exam often normal."],
["Scope","<span class='k'>Inspiratory/expiratory CXR</span> or decubitus films: air trapping. <span class='k'>Rigid bronchoscopy if 1 of history, exam or x-ray is positive</span>, in the OR."]],
x:"A child who choked and now looks fine is in the asymptomatic phase, not cured."}
);

/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"breathless",title:"The breathless adult: obstruction or restriction",q:"Is the problem in the airways, the lung tissue, the chest wall or the pulmonary vessels, and what do the PFTs say?",
sum:["<b>Acute or chronic first:</b> minutes to hours → treat the life-threatening causes first (<span class='k'>MI, cardiac tamponade, pulmonary embolism</span>, tension pneumothorax, asthma, aspiration, anaphylaxis); chronic → airway, parenchyma, vessels, pleura, chest wall, or anemia and deconditioning.",
"<b>Read PFTs in three steps:</b> spirometry (<span class='k'>FEV1/FVC &lt;0.7 or &lt;LLN = obstruction</span>, graded by FEV1), static volumes (<span class='k'>TLC &lt;80% = restriction, &gt;120% = hyperinflation; RV &gt;120% = gas trapping</span>), then DLCO.",
"<b>Normal means above the LLN:</b> <span class='k'>LLN = the 5th percentile</span> (z about −1.65). The fixed 0.7 and 80% predicted are the quick rules; LLN and z-score are the current standard.",
"<b>Bronchodilator response:</b> <span class='k'>FEV1 up &gt;12% and at least 200 mL</span> in adults. It points to asthma, but a normal test between attacks does not exclude it."],
br:[
{n:"COPD: fixed obstruction",tell:"Smoker with dyspnea, chronic cough or sputum; the ratio stays low after a bronchodilator",l:["r6-obstr","r6-pft","r6-pharm","r7-gas"],r:[
["tell","<span class='k'>A post-bronchodilator FEV1/FVC &lt;0.70</span> confirms persistent airflow limitation: COPD cannot be diagnosed without spirometry, and peak flow alone is not enough"],
["bug","Small airways collapse on expiration: <span class='k'>loss of alveolar attachments</span>, mucosal inflammation and fibrosis, mucus plugging. On exercise, breath stacking → <span class='k'>EELV rises: dynamic hyperinflation</span>"],
["test","Stage by post-bronchodilator FEV1 (CTS): mild ≥80%, <span class='k'>moderate 50% ≤ FEV1 &lt;80%</span>, severe 30-49%, very severe &lt;30%. Emphysema adds gas trapping and a low DLCO"],
["do","<span class='k'>Smoking cessation</span> is the only step that changes the fall in FEV1. Then long-acting bronchodilators ('lung emptyers'): LAMA or LABA → <span class='k'>LAMA/LABA</span> → LAMA/LABA/ICS for high exacerbation risk; rehab, oxygen, transplant later"],
["trap","<span class='k'>LAMA/LABA is preferred over ICS/LABA</span>; <span class='k'>ICS in COPD</span> only for symptoms despite bronchodilators, frequent exacerbations or asthma overlap. Stage COPD with the CTS table, not the ATS/ERS bands (mild ≥70%)"]]},
{n:"Asthma: variable obstruction",tell:"Wheeze, cough and chest tightness that vary; the obstruction reverses",l:["r6-obstr","r6-pharm","r6-pft"],r:[
["bug","Obstruction is <span class='k'>variable</span>: <span class='k'>inflammation</span> (Th2: eosinophils, mast cells, IgE) plus bronchoconstriction; airways remodel with goblet cell hyperplasia and subepithelial fibrosis"],
["test","Adults: ratio <span class='k'>&lt;LLN (&lt;0.75-0.8)</span> AND FEV1 up <span class='k'>≥12% and at least 200 mL</span>; or PEF up ≥20% (60 L/min). Normal spirometry but a fitting story → <span class='k'>methacholine PC20 &lt;4 mg/mL</span>"],
["do","Controller = <span class='k'>inhaled corticosteroid (ICS)</span>, LTRA second line; reliever SABA or bud/form. ≥12 years add LABA next. Severe: phenotype (eosinophils, IgE) → omalizumab, anti-IL-5"],
["trap","<span class='k'>Never use LABA monotherapy for asthma</span>: it raised asthma deaths. Salbutamol every 2 hours with little benefit = <span class='k'>tachyphylaxis (tolerance)</span>; an ICS treats it"],
["trap","Uncontrolled is not severe: confirm the diagnosis, check adherence, inhaler technique and environment, rule out mimickers, then call it severe. Inhaler particles of <span class='k'>1-5 µm</span> work best, and <span class='k'>only about 10-20% reaches the lung</span>"]]},
{n:"Interstitial lung disease",tell:"Dry cough, restriction and/or a low DLCO, interstitial change on imaging",l:["r7-ild","r6-pft","r7-gas"],r:[
["tell","IPF: middle-aged or elderly, <span class='k'>insidiously progressive dyspnea ± dry cough</span>, <span class='k'>bibasilar inspiratory crackles ± clubbing</span>; CT basal subpleural honeycombing (UIP)"],
["test","Ratio normal, FEV1 and FVC down together, TLC low (<span class='k'>restriction</span>) and DLCO low (<span class='k'>diffusion defect</span>): <span class='k'>restriction + low DLCO = parenchymal</span>. Hypoxemia is from diffusion limitation"],
["do","<span class='k'>Clinical diagnosis in about 80%</span> once other causes of ILD are ruled out; surgical lung biopsy if atypical. <span class='k'>Corticosteroids are of no benefit</span>: <span class='k'>pirfenidone, nintedanib</span>, transplant"],
["watch","Survival 4-5 years on average; <span class='k'>respiratory failure, pulmonary hypertension, cor pulmonale</span>"],
["trap","Sarcoidosis is the contrast: younger, dry cough, <span class='k'>chest exam often normal</span>, <span class='k'>lung function often normal</span>; X-ray types (not stages) from <span class='k'>bilateral hilar lymphadenopathy</span> to upper lobe fibrosis; <span class='k'>biopsy is required</span>"]]},
{n:"Restriction with a normal DLCO",tell:"Small lungs, but the membrane is fine: chest wall, obesity or muscles",l:["r6-pft","r7-gas","r7-sleep"],r:[
["tell","Extra-parenchymal restriction: chest wall (kyphoscoliosis, gross obesity) or neuromuscular weakness"],
["test","<span class='k'>TLC &lt;LLN (&lt;80%)</span> with a normal or high ratio; a preserved DLCO is what separates it from fibrosis: <span class='k'>telling the two kinds apart requires the diffusion capacity</span>"],
["watch","These patients can hypoventilate: <span class='k'>alveolar PO2 falls and PCO2 rises</span> with a normal A-a gradient (chest wall deformity, neuromuscular disease, obesity hypoventilation)"],
["watch","<span class='k'>Obesity</span> is also the largest single risk factor for OSA: <span class='k'>AHI = apneas + hypopneas per hour of sleep</span> (5-15 mild, 15-30 moderate, ≥30 severe); CPAP is a <span class='k'>pneumatic splint</span>"],
["trap","Ratio normal but FVC low is only 'possible restriction': a hyperinflated COPD lung can look like it. Prove restriction with lung volumes before calling it"]]},
{n:"Isolated low DLCO",tell:"Spirometry and volumes normal, DLCO low, breathlessness unexplained",l:["r6-pft","r7-pht"],r:[
["tell","Causes: <span class='k'>anemia; pulmonary vascular disorders (pulmonary embolism, pulmonary hypertension); early ILD without restriction; non-obstructive emphysema; pneumonia</span>"],
["tell","Pulmonary hypertension: <span class='k'>mean PAP &gt;20 mmHg at rest</span>; usually a complication of left heart, lung (COPD, IPF, emboli) or connective tissue disease"],
["test","Clues: raised JVP, <span class='k'>loud P2</span>, RV heave, TR murmur, edema; CXR big hilar arteries with pruned periphery; ECG right axis, RBBB, P pulmonale. Screen with echo, prove with right heart catheterization"],
["watch","<span class='k'>The state of the RV is the most important determinant of symptoms, functional capacity and survival</span>; exertional chest pain and syncope mean right heart failure"],
["trap","Diagnosis runs 6-24 months late: a young breathless patient gets labelled asthma or 'out of shape'. A DLCO above the ULN points the other way: alveolar hemorrhage, left-to-right shunt, asthma, obesity"]]}
],foot:"A breathless patient with fever, sputum and an airspace opacity is on 'The infected lung'; a low PaO2 is worked through on 'A low oxygen and the blood gas'."},
{id:"gas",title:"A low oxygen and the blood gas",q:"Why is the PaO2 low, and what is the pH telling you?",
sum:["<b>Get an arterial gas:</b> <span class='k'>a venous gas is not helpful</span>. Normals: <span class='k'>pH 7.40 (7.38-7.42), PaCO2 40 (38-42), HCO3- 24 (22-26)</span>, PaO2 80-100.",
"<b>Hypoxia is not always hypoxemia:</b> <span class='k'>reduced oxygen delivery to the tissues</span> also comes from anemia, CO poisoning or a low cardiac output. Dissolved O2 is <span class='k'>only 0.3 mL O2/100 mL</span>; <span class='k'>1 g Hb carries about 1.39 mL O2</span>.",
"<b>Compute the A-a gradient:</b> <span class='k'>PAO2 = 150 − PaCO2/0.8</span> on room air at sea level; normal A-a is <span class='k'>less than (age ÷ 4) + 4</span>.",
"<b>The oximeter lags:</b> on the flat top of the curve, <span class='k'>PO2 can fall a long way before the pulse oximeter shows any change</span>."],
br:[
{n:"Normal gradient: hypoventilation",tell:"A high PaCO2 explains the low PaO2",l:["r7-gas","r7-abg"],r:[
["bug","Less alveolar ventilation → <span class='k'>alveolar PO2 falls and alveolar (and arterial) PCO2 rises</span>; the lung tissue itself is normal"],
["tell","Causes: <span class='k'>opioids, benzodiazepines</span>, chest wall damage or deformity, respiratory muscle paralysis, neuromuscular disease, obesity hypoventilation syndrome"],
["test","Worked case: 50-year-old, room air, PaO2 56, PaCO2 65 → PAO2 68.75, A-a 12.75 (normal &lt;16.5): opiate overdose fits, not pneumonia, influenza or a cardiac shunt"],
["trap","Low inspired O2 (altitude, low FiO2) is the other cause with a normal gradient"]]},
{n:"Raised gradient: V/Q mismatch",tell:"The commonest cause: pretty much every other hypoxemia",l:["r7-gas","r7-abg"],r:[
["tell","Low V/Q (shunt-like): <span class='k'>pneumonia, pulmonary edema</span>, asthma, chronic bronchitis, mucus plugs. High V/Q (dead space-like): <span class='k'>pulmonary embolism</span>, emphysema"],
["bug","V/Q 0 = <span class='k'>shunt</span> (gas equals mixed venous, 40/45); V/Q infinity = <span class='k'>dead space</span> (inspired gas, 150/0); every unit lies on the line between"],
["bug","High-V/Q units cannot rescue low-V/Q ones: on the flat top of the curve they add little O2 content, so the mixed PaO2 falls"],
["tell","Even the upright lung: <span class='k'>perfusion falls much more steeply</span> toward the top, so <span class='k'>V/Q is high at the apex and low at the base</span>"],
["trap","A raised gradient can hide behind a normal PaO2 when the patient hyperventilates: sudden dyspnea with PaO2 90 and PaCO2 20 gives an A-a of 35"]]},
{n:"Raised gradient: shunt",tell:"Barely improves on 100% oxygen",l:["r7-gas","r7-abg","r7-alv"],r:[
["bug","Blood reaches the arteries without passing ventilated lung: pulmonary AV fistula, right-to-left heart defects. Bronchial and thebesian veins are the normal shunt"],
["test","<span class='k'>100% O2 does not correct shunt hypoxemia</span>: the shunted blood never meets the alveolar gas, so PaO2 rises only a little"],
["tell","Shunt usually does not raise PaCO2: ventilation rises and clears CO2 from the unshunted blood. Alveoli full of fluid, pus or blood sit at the shunt end of the line"]]},
{n:"Raised gradient: diffusion limitation",tell:"A thick membrane: fibrosis on imaging, a low DLCO",l:["r7-gas","r7-ild","r6-pft"],r:[
["bug","End-capillary PO2 no longer reaches alveolar PO2: <span class='k'>ILD and lung fibrosis, asbestosis, sarcoidosis</span>"],
["test","Imaging shows fibrosis and the DLCO is low; with restriction that makes it parenchymal disease"],
["watch","At high blood flow (exercise) or at altitude, transfer can become diffusion limited even in healthier lungs"]]},
{n:"The pH: primary disorder and compensation",tell:"Read the pH, then find which of PaCO2 or HCO3- explains it",l:["r7-abg","r7-alv"],r:[
["test","Five steps: acidosis or alkalosis → respiratory or metabolic → acute or chronic → another metabolic process? → is the respiratory compensation appropriate?"],
["tell","Low pH + low HCO3- = <span class='k'>metabolic acidosis</span>; low pH + high PaCO2 = <span class='k'>respiratory acidosis</span>; high pH + low PaCO2 = <span class='k'>respiratory alkalosis</span>; high pH + high HCO3- = metabolic alkalosis"],
["test","Respiratory acidosis: <span class='k'>acute: HCO3- up 1 per 10 rise in PaCO2. Chronic: up 3 per 10</span>. Alkalosis: <span class='k'>acute down 2, chronic down 5 per 10</span>. Metabolic acidosis: PaCO2 down 1 per 1; alkalosis up 0.5 per 1"],
["trap","Compensation moves the second value the same way. Measured well off expected = a second disorder. Chronic respiratory acidosis has a near-normal pH (7.38 / 74 / 33)"],
["tell","The breathless patient over-breathes: edema and pneumonia show hypoxemia with a low PaCO2 and high pH, an acute respiratory alkalosis"]]}
],foot:"Hypoxia with a normal PaO2 is anemia, CO or a low cardiac output, not the lungs. Why the PFTs and DLCO are abnormal is on 'The breathless adult'."},
{id:"hemop",title:"Blood in the sputum",q:"Which circulation is bleeding, from what, and is the patient about to drown in it?",
sum:["<b>Two circulations:</b> the pulmonary arteries are a <span class='k'>low-pressure system</span> feeding the alveoli; the bronchial arteries are a <span class='k'>high-pressure system</span> off the aorta and intercostals feeding the airways.",
"<b>Massive:</b> definitions run from <span class='k'>100 up to 650 mL over 24 hours</span>, or a <span class='k'>bleeding rate of 100 cc per hour</span>. Judge vitals, amount and appearance first.",
"<b>Stabilize:</b> ABCs, reverse anticoagulation, tranexamic acid, and lie the patient <span class='k'>bleeding side down</span> so the good lung keeps ventilating.",
"<b>Final diagnoses:</b> neoplasm 26%, bronchitis 18%, bronchiectasis 11%, pneumonia 8%, TB 7%, cryptogenic 12%. Blood coughed up does not prove a lung source."],
br:[
{n:"Airway: bronchitis or bronchiectasis",tell:"Streaks on purulent sputum, or chronic sputum with brisk bleeds",l:["r8-hemop","r8-cf"],r:[
["tell","Acute bronchitis: URTI symptoms, sick contacts, usually viral; look for <span class='k'>blood thinners</span> and smoking. A <span class='k'>diagnosis of exclusion</span>"],
["bug","Bronchiectasis: repeated infection and inflammation leave dilated airways with failed clearance; remodelling exposes <span class='k'>tortuous bronchial arteries (high pressure)</span>"],
["watch","So bronchiectasis is a more common cause of rapid, life-threatening hemoptysis. Extent: <span class='k'>localized, focused or diffuse</span>; in diffuse disease ask where the patient feels it coming from"],
["do","Treat the cause: antibiotics for bronchiectasis; procedures are for bleeding that persists or threatens life"],
["trap","Hemoptysis is a listed complication of CF lung disease, and major hemoptysis is one of the reasons to list for transplant"]]},
{n:"Infection that destroys lung",tell:"Fever, a cavity, aspiration risk or TB risk",l:["r8-hemop","r8-pna","r8-tb"],r:[
["tell","The sinister bleeds come with <span class='k'>parenchymal destruction</span>, which atypicals such as Mycoplasma usually don't cause"],
["bug","Abscess: community <span class='k'>Staph aureus, Strep pneumoniae, Klebsiella</span>; aspiration → oral anaerobes <span class='k'>Bacteroides, Peptostreptococcus, Fusobacterium</span> (vomiting, poor dentition)"],
["tell","<span class='k'>Reactivation TB</span> cavitates; a big bleed is an eroded artery in the cavity (Rasmussen's aneurysm)"],
["tell","Cavity differential: TB and NTM, Aspergillus in the immunocompromised, GPA, cancer"],
["do","Upper lobe cavity plus alcohol: <span class='k'>airborne precautions</span> until TB is excluded; antibiotics or TB drugs for the cause"]]},
{n:"Alveolar: vasculitis and DAH",tell:"Bleeding elsewhere too (nose, sinuses, kidneys) and diffuse bilateral opacity",l:["r8-hemop","r6-pft"],r:[
["tell","<span class='k'>Systemic involvement</span>: epistaxis, chronic rhinosinusitis, skin lesions, conjunctivitis, nervous system irritation, renal involvement with <span class='k'>hematuria</span>"],
["tell","Small-vessel culprits: ANCA (microscopic polyangiitis, GPA, EGPA) and immune complex (anti-GBM, IgA vasculitis). The lung shows <span class='k'>pneumonia, nodules or cavitary disease</span>, or DAH"],
["test","At bronchoscopy, <span class='k'>serial washings of the same segment come back progressively bloodier</span>. Alveolar blood can push the DLCO above the ULN"],
["do","<span class='k'>Pulse steroids with immunosuppressants</span>"]]},
{n:"Cancer or a vascular malformation",tell:"Smoker with weight loss; a younger patient; or nosebleeds and GI bleeding too",l:["r8-hemop","r8-nodule"],r:[
["tell","<span class='k'>Non-small cell lung cancer</span> is the likelier tumour, especially if it cavitates (about 22%): squamous cell and adenocarcinoma"],
["tell","Carcinoid tumour in younger patients; HHT (Osler-Weber-Rendu): malformed vessels in nose, gut and brain, so ask about nosebleeds and GI bleeding"],
["test","Case: 50 pack-year smoker, 5 weeks of hemoptysis, weight loss and night sweats, 4.6 cm cavitating RUL mass with mediastinal nodes → stage it and biopsy the node"],
["do","Known tumour: argon plasma coagulation through the bronchoscope"]]},
{n:"Massive: find it and stop it",tell:"Unstable, or bleeding about 100 mL an hour",l:["r8-hemop"],r:[
["do","ABCs, reverse anticoagulation (warfarin, dabigatran, heparin), tranexamic acid; bleeding side down; an endobronchial blocker in the bleeding main bronchus if needed"],
["test","CXR first (limited localization); chest CT gives the <span class='k'>anatomical location</span> and guides interventional radiology; bronchoscopy to see, for <span class='k'>sampling (infection, serial washes for DAH) and biopsies</span>"],
["do","Arteriography localizes and treats: embolization with coils or plugs upstream of the bleed; surgical resection of the bleeding lobe"],
["trap","Low pressure is not safe: the pulmonary supply is so extensive that it can still bleed life-threateningly. Tailor the plan to what your centre offers"]]}
],foot:"Hemoptysis with a mass continues on 'A lung nodule or mass'; a cavity with fever continues on 'The infected lung'."},
{id:"infect",title:"The infected lung",q:"Is this pneumonia, where was it caught, how sick is the patient, and could it be something other than the usual bugs?",
sum:["<b>Diagnosis:</b> <span class='k'>clinical evidence of infection + a new lung infiltrate on imaging</span>; the <span class='k'>CXR is the 'gold standard'</span>, but <span class='k'>you cannot gram stain a CXR</span>.",
"<b>Pus or water?</b> Fever, purulent sputum and focal crackles → pneumonia; <span class='k'>no fever, JVP 8 cm, 2+ peripheral edema</span> and a big heart → <span class='k'>pulmonary edema</span>.",
"<b>The elderly:</b> fever, cough and pleuritic pain may be missing; <span class='k'>confusion</span>, loss of self-care, falls and incontinence dominate.",
"<b>Treat empirically and early:</b> first dose in the emergency department after blood cultures. Cultures often fail (no sputum, antibiotics already given, hard-to-grow organisms)."],
br:[
{n:"Community-acquired",tell:"Caught outside hospital",l:["r8-pna","r7-alv"],r:[
["tell","Top 3: <span class='k'>Strep pneumoniae</span> (lobar), <span class='k'>Haemophilus influenzae</span>, <span class='k'>Mycoplasma pneumoniae</span>. Atypicals: <span class='k'>insidious</span> onset, <span class='k'>prominent extrapulmonary symptoms</span>, dry cough, diffuse infiltrates"],
["test","Severity sets the site. CURB-65 (confusion, urea &gt;7, RR ≥30, SBP &lt;90 or DBP ≤60, age ≥65): <span class='k'>0-1 = low: home treatment; 2 = moderate: consider hospital-supervised care; ≥3 = high</span>. ATS/IDSA severe = <span class='k'>1 major or 3 minor criteria</span>"],
["do","Outpatient, no comorbidity: <span class='k'>macrolide</span>, doxycycline or amoxicillin. Comorbidity: <span class='k'>respiratory fluoroquinolone</span> or a β-lactam + macrolide. Ward: FQ or <span class='k'>IV β-lactam + macrolide</span>. ICU: IV β-lactam + macrolide or FQ. <span class='k'>At least 5 days</span>"],
["test","Legionella urine antigen for an outbreak, <span class='k'>recent travel (within 2 weeks)</span> or severe CAP"],
["trap","Treat by setting and comorbidity, not by guessing typical vs atypical: they are very hard to tell apart"]]},
{n:"Hospital or ventilator",tell:"Onset 48 h or more after admission or intubation",l:["r8-pna","r7-alv"],r:[
["tell","HAP = onset <span class='k'>48 hours or more after admission</span>; VAP = <span class='k'>48 hours or more after endotracheal intubation</span>. Usually <span class='k'>microaspiration of oropharyngeal contents</span>"],
["bug","<span class='k'>Aerobic gram-negative rods 60%</span>, anaerobes 20%, Staph aureus 11%: <span class='k'>gram-negative coverage needed</span>"],
["do","Pseudomonas → <span class='k'>piperacillin-tazobactam</span> (± levofloxacin), a carbapenem or ceftazidime; MRSA → <span class='k'>vancomycin</span> or linezolid; cover both empirically if severe or in the ICU"],
["watch","Multidrug-resistant risk: <span class='k'>antibiotics in the last 90 days</span>, hospitalization &gt;5 days, nursing home, dialysis, immunosuppression"],
["trap","'Healthcare-associated pneumonia' is no longer recommended (2019 ATS/IDSA): a recent hospital stay is a risk factor for resistance instead"]]},
{n:"Not improving, or a cavity",tell:"Worse by day 3, or a cavity on the film",l:["r8-pna","r8-hemop"],r:[
["tell","Why no improvement: wrong drug (resistance), wrong bug (atypical), complication (effusion, empyema, abscess, ARDS), wrong diagnosis (PE, CHF), poor host"],
["bug","Infectious cavities are polymicrobial, with <span class='k'>anaerobes in about 60%</span>; risks are aspiration, alcoholism, recent hospitalization"],
["do","Anaerobic cover: piperacillin-tazobactam or amoxicillin-clavulanate, a carbapenem, or moxifloxacin (the only fluoroquinolone with anaerobic cover)"],
["do","Upper lobe cavity plus alcohol: <span class='k'>airborne precautions</span>; CT and bronchoscopy with BAL for bacterial, fungal and mycobacterial cultures"],
["watch","Complications: <span class='k'>sepsis</span> (high mortality), parapneumonic effusion or empyema, cavitation or abscess, bronchiectasis, ARDS, organizing pneumonia"]]},
{n:"Tuberculosis or NTM",tell:"Upper lobe cavities, from a high-incidence country, weight loss",l:["r8-tb","r8-pna"],r:[
["bug","Of those infected, <span class='k'>90% never develop active disease</span>; <span class='k'>10% develop disease during their lifetime</span>, most within 1-2 years. Reactivation is the cavitating stage"],
["test","The skin test shows infection: <span class='k'>the skin test is useless for active disease</span>. <span class='k'>AFB ≠ MTB infection</span> (NTM are acid-fast too); culture is slow, the amplification test is fast"],
["do","Latent: one drug. Active: four drugs while susceptibility is unknown, isoniazid, rifampin and pyrazinamide for 2 months, then <span class='k'>isoniazid, rifampin</span> for 4, under <span class='k'>directly observed therapy (DOT)</span>"],
["trap","NTM (M. avium intracellulare, M. kansasii, M. abscessus): <span class='k'>radiology almost indistinguishable</span>, but public health, treatment and prognosis are very different"]]},
{n:"The immunocompromised host",tell:"HIV, transplant or chemotherapy, with diffuse infiltrates",l:["r7-alv","r8-pna","r8-hemop"],r:[
["tell","Case: HIV positive, one day of cough and fever, diffuse bilateral infiltrates, JVP normal, room-air pO2 44"],
["test","Too many possible organisms to guess: often needs invasive testing (bronchoscopy, BAL including galactomannan for Aspergillus); empiric therapy would have to be very broad"],
["tell","Aspergillus can form an aspergilloma, invasive aspergillosis or chronic necrotizing disease, and can bleed"]]}
],foot:"A child with a third pneumonia, a chronic cough and slowing growth needs a sweat test: see 'A child who wheezes, coughs or has stridor'."},
{id:"nodule",title:"A lung nodule or mass",q:"How likely is this spot to be cancer, and is the next step nothing, a repeat CT, or staging and a biopsy?",
sum:["<b>Size first:</b> a nodule is <span class='k'>&lt; 3 cm</span>, a mass <span class='k'>&gt; 3 cm</span>; a mass is treated as a likely cancer and goes straight to staging and diagnosis.",
"<b>Add up the risk:</b> the patient (older, smoker, emphysema, family history) and the nodule (larger, spiculated, upper lobe, <span class='k'>semisolid &gt; solid &gt; ground glass</span>, not calcified).",
"<b>For a likely cancer:</b> <span class='k'>rule out regional or distant metastasis</span>, then <span class='k'>biopsy a site that provides stage and diagnosis</span>.",
"<b>Stage decides treatment:</b> metastasis worsens prognosis far more than tumour size or nodes; any M1 is stage IV."],
br:[
{n:"Small solid nodule",tell:"Incidental, 8 mm or less",l:["r8-nodule"],r:[
["tell","Very often found incidentally on a scan done for something else. Benign causes: <span class='k'>hamartoma, granuloma</span>, abscess, rheumatoid nodule, infarction"],
["tell","<span class='k'>A calcified nodule is more likely benign</span>: diffuse, central, laminated or popcorn patterns"],
["do","Fleischner: &lt;6 mm, low risk no follow-up, high risk optional CT at 12 months. 6-8 mm, low risk CT at 6-12 months; high risk <span class='k'>CT at 6-12 months, then CT at 18-24 months</span>"],
["trap","Nodules &lt;8 mm are less FDG-avid, harder to biopsy and carry a <span class='k'>significantly lower risk of malignancy</span>: a small nodule in a high-risk smoker gets a repeat CT, not an immediate PET or biopsy"],
["watch","Growth on follow-up is itself a malignant feature: move to PET/CT and tissue"]]},
{n:"Larger or suspicious nodule",tell:"Over 8 mm, spiculated, upper lobe, older smoker",l:["r8-nodule"],r:[
["do","&gt;8 mm: <span class='k'>consider CT at 3 months, PET/CT, or tissue sampling</span>"],
["test","Stage with <span class='k'>PET/CT of the body plus MRI of the brain</span>: FDG uptake (Warburg effect) finds unsuspected metastasis in up to 30%; the brain uses glucose normally, so it needs MRI"],
["tell","Case: 76, heavy smoker, 1.7 cm spiculated, non-calcified LUL nodule: high risk. PET SUV 8, no spread, adenocarcinoma, stage I → surgical resection"],
["watch","Commonest metastatic sites: <span class='k'>pleura, liver, bone, brain, adrenals</span>"]]},
{n:"A mass with nodes",tell:"Over 3 cm, hemoptysis, weight loss, mediastinal adenopathy",l:["r8-nodule","r8-hemop"],r:[
["do","Same staging tests; <span class='k'>stage and diagnose with one procedure</span>; assess goals of care before invasive procedures"],
["test","Case: 4.6 cm cavitating RUL mass, ipsilateral mediastinal nodes, no distant uptake, brain clear (T2N2M0, IIIa) → <span class='k'>endobronchial ultrasound and nodal biopsy</span>"],
["trap","A CT-guided biopsy of the mass gives the diagnosis but not the stage; a positive mediastinal node proves both"]]},
{n:"Treating non-small cell cancer",tell:"The stage is known",l:["r8-nodule"],r:[
["do","Stage I-II: <span class='k'>surgery or radiation</span> (60-month survival from 92% in IA1 to 53% in IIB)"],
["do","Stage III: <span class='k'>combined chemotherapy and radiotherapy</span> (36% in IIIA to 13% in IIIC)"],
["do","Stage IV: <span class='k'>palliative chemotherapy ± radiotherapy</span> (10% in IVA, 0% in IVB)"]]},
{n:"Cancer that shows itself another way",tell:"Compression, hormones or many nodules",l:["r8-nodule","r8-cf"],r:[
["tell","Compression: central airway obstruction; superior vena caval obstruction (facial and upper-body swelling, plethora); Pancoast (apical) tumour"],
["tell","Paraneoplastic: <span class='k'>SIADH, hyper PTH (hypercalcemia), Eaton Lambert syndrome, hypertrophic osteoarthropathy</span>"],
["watch","Clubbing: lung cancer sits on the pulmonary list with suppurative lung disease, chronic ILD and chronic infection"],
["trap","Multiple nodules: primary or metastatic cancer, or the benign four I's: infectious, inflammatory, inhalational, idiopathic"]]}
],foot:"A spot that cavitates with fever is on 'The infected lung'; bleeding from a known tumour is on 'Blood in the sputum'."},
{id:"child",title:"A child who wheezes, coughs or has stridor",q:"Is the noise from the large airway or the small ones, and is it asthma, cystic fibrosis, croup or something stuck?",
sum:["<b>Timing of the noise:</b> stridor is <span class='k'>inspiratory, expiratory or biphasic, based on the location of the obstruction</span>: inspiratory at or above the glottis, biphasic subglottic, expiratory (wheeze) intrathoracic.",
"<b>The child's airway:</b> larynx <span class='k'>anterior and superior: C4 in the child</span> and <span class='k'>narrowest at the cricoid</span>, the only complete ring, so a little subglottic swelling causes stridor.",
"<b>Not all that wheezes is asthma:</b> red flags are <span class='k'>symptoms before 6 months of age</span>, <span class='k'>productive daily cough</span>, no benefit from medications, stridor, cough with feeds, asymmetric signs, family history of CF, failure to thrive, clubbing.",
"<b>Inhalers:</b> <span class='k'>an MDI alone (no spacer) is not recommended</span> in children; spacer with mask to 5 years, mouthpiece after."],
br:[
{n:"Preschool wheeze (1 to 5)",tell:"Recurrent wheeze that responds to SABA or ICS",l:["r8-asthma"],r:[
["test","Clinical diagnosis needs all three: <span class='k'>documentation of airflow obstruction</span>, <span class='k'>documentation of reversibility</span>, <span class='k'>no clinical evidence of an alternative diagnosis</span>. No spirometry or methacholine"],
["do","In an exacerbation: SABA (+ oral steroid if moderate or severe); clear improvement after ≥2 episodes = asthma. Between episodes: a 3-month trial of medium-dose ICS, reassessed at 6 weeks and 3 months"],
["tell","Modified API (1-3 years): <span class='k'>≥ 4 wheezing episodes (&gt; 24 h), at least 1 physician-confirmed</span>, plus 1 major (<span class='k'>parent with asthma</span>, <span class='k'>atopic dermatitis</span>, aeroallergen sensitization) or 2 minor (wheeze apart from colds, eosinophilia ≥4%, milk, egg or peanut allergy)"],
["trap","The API only <span class='k'>predicts who will continue to wheeze into school age</span>: it does not diagnose asthma or decide treatment. A parent's eczema or rhinitis is not a criterion"],
["do","Under 5, after low-dose ICS: medium-dose ICS → <span class='k'>medium-dose ICS + LTRA</span>, then refer"]]},
{n:"School-age asthma (6 and over)",tell:"Old enough for spirometry: prove it, then judge control",l:["r8-asthma","r6-obstr"],r:[
["test","Ratio &lt;LLN (<span class='k'>&lt; 0.8-0.9</span>) and FEV1 up <span class='k'>≥ 12%</span>: no 200 mL minimum in children"],
["test","Well controlled = daytime symptoms <span class='k'>≤ 2 days/week</span>, nights <span class='k'>&lt; 1 night/week</span>, reliever <span class='k'>≤ 2 doses/week</span>, normal activity, no missed school. <span class='k'>One failed criterion = uncontrolled</span>"],
["do","Uncontrolled: check diagnosis, inhaler technique, adherence, triggers (allergens, second-hand smoke) and comorbidities (GERD, allergic rhinitis) before adding drugs"],
["do","6-11 years: <span class='k'>increase to medium-dose ICS</span> → add LABA or LTRA. ≥12 years: <span class='k'>add LABA</span> (combination inhaler) → medium-dose ICS → LTRA and/or tiotropium"]]},
{n:"Cystic fibrosis",tell:"Wet cough, recurrent pneumonia, poor growth, or a positive newborn screen",l:["r8-cf"],r:[
["bug","<span class='k'>Autosomal recessive</span> loss of the CFTR <span class='k'>chloride channel</span> (<span class='k'>long arm of chromosome 7</span>); F508del, a class II trafficking defect, on <span class='k'>70% of CF chromosomes</span>. Dry airway surface → <span class='k'>inspissated</span> mucus → infection → inflammation"],
["test","Sweat chloride <span class='k'>&gt; 60 mmol/L</span> = CF, 30-60 borderline; <span class='k'>all positive sweat tests must be confirmed by mutation analysis</span>. Ontario screen: <span class='k'>IRT &gt; 96th percentile</span> → mutation panel → sequencing"],
["tell","Beyond the lung: <span class='k'>meconium ileus</span> in a newborn, <span class='k'>pancreatic insufficiency</span> (steatorrhea, low A, D, E, K), <span class='k'>CF-related diabetes</span>, <span class='k'>sterility with absent ductus deferens</span>; exam for nasal polyps and clubbing"],
["do","Airway clearance, <span class='k'>DNase (Pulmozyme)</span>, <span class='k'>hypertonic saline</span>, anti-Pseudomonas antibiotics, azithromycin, <span class='k'>pancreatic enzyme supplementation</span>; modulators such as <span class='k'>Trikafta</span>, watching for <span class='k'>serious liver damage</span>"],
["watch","<span class='k'>P. aeruginosa rises through adolescence to about 80% of adults</span>; <span class='k'>B. cepacia</span> brings rapid decline. Transplant candidate at <span class='k'>FEV1 &lt; 30%</span>"]]},
{n:"Croup",tell:"6 months to 3 years, barking cough, gradual distress, low-grade fever",l:["r9-stridor"],r:[
["tell","<span class='k'>Most common cause of stridor</span>: viral (parainfluenza, RSV, influenza) <span class='k'>subglottic obstruction</span>, spring and fall, <span class='k'>age 6 months to 3 years</span>"],
["tell","<span class='k'>Inspiratory stridor</span>, hoarseness, <span class='k'>barking cough ('seal')</span>; frontal neck film shows the <span class='k'>steeple sign</span>"],
["do","<span class='k'>Hydration, cold humidification</span>; moderate to severe: nebulized epinephrine and steroids; intubation rarely"],
["trap","Epiglottitis is now rare because of the <span class='k'>Hib vaccine</span>: think of it in an unvaccinated child. Less likely: subglottic stenosis or hemangioma (biphasic), vocal cord paralysis"]]},
{n:"Foreign body",tell:"Toddler, sudden choking (often unwitnessed), then a cough that won't settle",l:["r9-stridor","r8-asthma"],r:[
["tell","<span class='k'>History is very important</span>: <span class='k'>ages 1-3</span>, boys more; <span class='k'>vegetable matter 70-80%</span> (nuts, seeds)"],
["watch","Three phases: acute choking → asymptomatic (hours to weeks, reflexes fatigue) → complication (obstruction, erosion, infection). Exam is often normal"],
["test","<span class='k'>Inspiratory/expiratory CXR</span>: the obstructed lung stays inflated and dark on expiration; lateral decubitus films in a child who can't cooperate"],
["do","<span class='k'>Perform rigid bronchoscopy if 1 of 3 is positive</span>: history, examination or radiography; in the OR, even if the child now looks well"],
["trap","Asymmetric breath sounds or imaging in a 'wheezy' child is a red flag against asthma"]]}
],foot:"A young child with a neck lump that swells with colds is on 'A lump in the neck'."},
{id:"neck",title:"A lump in the neck",q:"Where is it, how old is the patient and how long has it been there: infection, a congenital cyst, the thyroid or a cancer?",
sum:["<b>Midline:</b> <span class='k'>a 'thyroid thing' 90% of the time</span> (goitre, thyroid tumour, thyroglossal duct cyst).",
"<b>Rule of 7s:</b> <span class='k'>7 days</span> infection, <span class='k'>7 weeks to 7 months</span> neoplasm, <span class='k'>7 years</span> congenital.",
"<b>Age:</b> <span class='k'>younger (&lt; 16) = more likely congenital; older (&gt; 40) = more likely neoplastic</span>. In a child, <span class='k'>congenital is over 50%</span>.",
"<b>Sample with a fine needle:</b> <span class='k'>in the neck, do FNA: safer, no tumour seeding</span>; ultrasound for cysts and nodes, CT for abscess and deep extent."],
br:[
{n:"Lateral mass in an adult",tell:"Over 40, weeks to months, smoking and alcohol, or a young HPV patient",l:["r9-hnmass"],r:[
["tell","80% rule: 80% neoplastic, 80% of those malignant, 80% of those nodal metastases, 80% of those from above the clavicles. <span class='k'>In an elderly patient, a lateral neck mass is a cancer until proven otherwise</span>"],
["tell","HPV: <span class='k'>type 16 causes about 90%</span>, <span class='k'>tonsil and base of tongue are the commonest sites</span>; <span class='k'>younger, good health</span>, <span class='k'>non-smokers, non-drinkers</span>, <span class='k'>good prognosis</span>"],
["test","Ask about <span class='k'>persistent otalgia with a normal ear exam</span>, <span class='k'>sore throat &gt; 3 weeks</span>, <span class='k'>hoarseness and throat pain &gt; 3 weeks</span>; <span class='k'>beware the unilateral symptom</span>. <span class='k'>Look for a primary</span>: nose, mouth, oropharynx, ear, skin, thyroid, salivary glands"],
["do","<span class='k'>Risk factors + a positive symptom + a positive finding = refer</span>; an obvious lesion needs no tests first. Open neck biopsy for persistent nodes or high suspicion with no obvious primary"],
["do","Early: <span class='k'>single modality</span> (surgery or radiation); advanced: <span class='k'>multimodality</span> (surgery + radiation, or chemoradiation)"]]},
{n:"Thyroid nodule",tell:"In the thyroid, midline or just beside it",l:["r9-thyroid"],r:[
["watch","Red flags: <span class='k'>child, male, family history in a first-degree relative, neck radiation exposure</span>; <span class='k'>dysphagia, hoarseness, stridor, growth</span>; <span class='k'>firm and/or fixed mass, suspicious lymph nodes</span>"],
["test","<span class='k'>TSH</span> first: low → <span class='k'>radioactive iodine (RAI) scan</span> (hot = benign; cold → ultrasound); normal or high → <span class='k'>ultrasound</span> scored by TI-RADS"],
["test","TI-RADS FNA cut-offs: TR3 <span class='k'>FNA if ≥ 2.5 cm</span>, TR4 <span class='k'>FNA if ≥ 1.5 cm</span>, TR5 <span class='k'>FNA if ≥ 1 cm</span>. Worst features: <span class='k'>taller than wide</span>, <span class='k'>extra-thyroidal extension</span>, <span class='k'>punctate echogenic foci</span>"],
["test","Bethesda: benign carries <span class='k'>2-7%</span> risk, malignant <span class='k'>97-100%</span>. Benign cytology but <span class='k'>high-risk US (TR5)</span> → repeat biopsy; <span class='k'>malignancy</span> → surgery"],
["trap","<span class='k'>Adenoma and follicular carcinoma have the same nuclei, so FNA cannot tell benign from malignant</span>: only invasion decides. <span class='k'>Papillary carcinoma</span> (<span class='k'>85-90%</span>) is seen on FNA, spreads to nodes, does well; medullary comes from <span class='k'>calcitonin-producing parafollicular C-cells</span>"]]},
{n:"Salivary gland",tell:"A lump in the parotid or submandibular gland, or swelling with meals",l:["r9-hnmass"],r:[
["tell","Stone: <span class='k'>submandibular gland most common</span>, <span class='k'>pain and swelling, worse with meals (salivary colic)</span>; <span class='k'>90% of submandibular stones radiopaque, 90% of parotid stones radiolucent</span>"],
["tell","Acute sialadenitis: tender, often febrile, <span class='k'>pus at the duct opening</span>; risk <span class='k'>dehydration</span>; S. aureus most often. <span class='k'>Gland massage, warm compresses, hydration, sialagogues, antibiotics</span>"],
["tell","Tumours: parotid <span class='k'>&gt; 80%</span> of them, 25% malignant; <span class='k'>the smaller the gland, the greater the chance of cancer</span>"],
["do","<span class='k'>A mass arising in a salivary gland is removed surgically, even if benign</span>, preserving the facial nerve"],
["watch","Worrisome: <span class='k'>facial nerve weakness</span>, pain, skin change, a hard fixed mass, neck nodes. The <span class='k'>parotid contains lymph nodes</span>, so check the skin for a cancer that spread there"]]},
{n:"A child's lump",tell:"Congenital, then inflammatory, then neoplastic",l:["r9-paedmass"],r:[
["tell","Thyroglossal duct cyst: <span class='k'>midline</span>, <span class='k'>65% infrahyoid</span>, swells after a URI, <span class='k'>elevates on tongue protrusion</span>; <span class='k'>70% of all congenital cysts</span>"],
["tell","Second branchial cleft (<span class='k'>over 90% of branchial cleft anomalies</span>): lateral, <span class='k'>80% present by age 5</span>, <span class='k'>recurrent neck swelling with URIs</span> and a lower-neck opening. <span class='k'>Complete excision of the sinus and tract</span>"],
["tell","Lymphatic malformation: <span class='k'>soft mass in the posterior triangle</span>, 90% before age 2, lobulated, fixed deep; <span class='k'>macrocystic (spaces &gt; 2 mL) vs microcystic (&lt; 2 mL)</span>; <span class='k'>sclerotherapy</span> or <span class='k'>surgery</span>"],
["test","<span class='k'>Ultrasound</span> first (solid vs cystic); CT under 5 usually needs sedation. Growth: <span class='k'>slow → benign; rapid → infectious or malignant</span>; <span class='k'>firm → infection or malignancy</span>"],
["trap","<span class='k'>Congenital does not mean diagnosed at birth.</span> Recurrence after a cleft excision rises to <span class='k'>20% after previous partial excision or drainage of an abscess</span>"]]},
{n:"Hot, tender, septic: deep neck infection",tell:"Tooth, tonsil or sinus source, or a person who injects drugs",l:["r9-neckinf","r6-neck"],r:[
["bug","The patient's own mouth flora: streptococci + oral anaerobes (<span class='k'>left and lower part of the map</span>); from the skin, <span class='k'>Staphylococcus aureus</span> and <span class='k'>Group A Streptococcus</span>"],
["test","<span class='k'>CT is the imaging modality of choice.</span> Treat the focus by <span class='k'>incision and drainage</span>; dental consult for a tooth source"],
["do","Everyone: <span class='k'>ceftriaxone + metronidazole (Flagyl)</span>. MRSA risk → <span class='k'>add vancomycin</span>. Immunocompromised or health-care associated → <span class='k'>piperacillin-tazobactam</span> in place of ceftriaxone + Flagyl"],
["watch","Lemierre's: sore throat, then within a week <span class='k'>fever and rigors (despite antibiotics)</span>, induration along the IJ: <span class='k'>infectious thrombophlebitis of the internal jugular vein</span> by <span class='k'>Fusobacterium necrophorum</span>; septic emboli to the lungs"],
["watch","The retropharyngeal space is <span class='k'>continuous with the superior mediastinum</span>: neck pus can reach the chest"],
["trap","Fever, sinus pain and a black palate in <span class='k'>diabetes, especially ketoacidosis</span>: rhinocerebral mucormycosis, an <span class='k'>angio-invasive</span> mold. <span class='k'>Surgical debridement + liposomal amphotericin</span>; ceftriaxone + Flagyl does nothing"]]}
],foot:"Stridor or hoarseness with a thyroid mass is a red flag for malignancy; stridor in a child is on 'A child who wheezes, coughs or has stridor'."}
];

/* Lecture-slide figures (generated by figs_extract.py) */
BK.figs={
"r6-histo": {
"Airway walls and the mucociliary blanket": [
{
"f": "img/r6-histo-01_p8.jpg",
"c": "Major airway wall: ciliated epithelium on top, submucosal glands, then a plate of cartilage",
"s": "Module 1: Histology of the Lungs and Airway, slide 8"
}
],
"The alveolar wall and its cells": [
{
"f": "img/r6-histo-01_p20.jpg",
"c": "The alveolar-capillary membrane: thin type I epithelium, interstitial cell and capillary endothelium, with a type II cell bulging into the alveolar space",
"s": "Module 1: Histology of the Lungs and Airway, slide 20"
}
],
"Airway disease: asthma and chronic bronchitis": [
{
"f": "img/r6-histo-01_p26.jpg",
"c": "Chronic bronchitis: goblet cell hyperplasia, squamous metaplasia, basement membrane thickening and mucous gland hyperplasia",
"s": "Module 1: Histology of the Lungs and Airway, slide 26"
}
]
},
"r6-thorax": {
"Intercostal spaces and the needle": [
{
"f": "img/r6-thorax-02_p8.jpg",
"c": "The costal groove: intercostal vein, artery and nerve (V-A-N) run under the rib between the internal and innermost intercostals",
"s": "Module 2: Anatomy of the Thorax and Lungs, slide 8"
}
],
"Pleura, recesses and pneumothorax": [
{
"f": "img/r6-thorax-02_p13.jpg",
"c": "Costomediastinal recess (front) and costodiaphragmatic recess (bottom), where the lung does not fill the pleural cavity",
"s": "Module 2: Anatomy of the Thorax and Lungs, slide 13"
}
],
"The lung root and the two blood supplies": [
{
"f": "img/r6-thorax-02_p18.jpg",
"c": "Root structures, right and left lungs: pulmonary artery most superior, bronchi central and posterior, pulmonary veins anterior and inferior; eparterial bronchus on the right",
"s": "Module 2: Anatomy of the Thorax and Lungs, slide 18"
}
]
},
"r6-neck": {
"Cervical fascia and spaces of infection": [
{
"f": "img/r6-neck-04_p21.jpg",
"c": "Cross-section of the neck: investing (yellow), pretracheal (blue) and prevertebral (orange) fascia and the carotid sheaths (red)",
"s": "Module 4: Anatomy of the Neck, slide 21"
}
],
"The thyroid gland": [
{
"f": "img/r6-neck-04_p14.jpg",
"c": "Thyroid blood supply: superior thyroid artery from the external carotid, inferior from the subclavian; veins to the internal jugular and brachiocephalic",
"s": "Module 4: Anatomy of the Neck, slide 14"
}
],
"Lymphatic drainage and neck dissection zones": [
{
"f": "img/r6-neck-04_p29.jpg",
"c": "The six neck dissection levels (IA to VI), based on groups of lymph nodes along the jugular vein and in the posterior triangle",
"s": "Module 4: Anatomy of the Neck, slide 29"
}
]
},
"r6-vent": {
"Lung volumes and how they are measured": [
{
"f": "img/r6-vent-03_p9.jpg",
"c": "Lung volumes (TV, IRV, ERV, RV) and capacities (IC, FRC, VC, TLC) on a spirometer trace",
"s": "Module 3: Respiratory Physiology Ventilation, slide 9"
}
],
"Breathing mechanics, compliance and surface tension": [
{
"f": "img/r6-vent-03_p22.jpg",
"c": "Pressure-volume curves: compliance is increased in COPD and decreased in fibrosis or pneumothorax",
"s": "Module 3: Respiratory Physiology Ventilation, slide 22"
}
],
"Airflow, airway resistance and dynamic compression": [
{
"f": "img/r6-vent-03_p37.jpg",
"c": "Dynamic compression: in forced expiration pleural pressure (+30) exceeds airway pressure downstream, squeezing the airway",
"s": "Module 3: Respiratory Physiology Ventilation, slide 37"
}
]
},
"r6-pft": {
"Obstruction on spirometry": [
{
"f": "img/r6-pft-05c_p16.jpg",
"c": "Flow-volume loops: normal (green), obstruction (black dots: low peak, scooped fall) and restriction (red dashes: small volume, preserved flow).",
"s": "Module 5: Pulmonary Function Testing, notes page 16"
}
],
"Lung volumes: hyperinflation, gas trapping, restriction": [
{
"f": "img/r6-pft-05_p28.jpg",
"c": "2021 ATS/ERS lung volume flow: TLC below the 5th percentile means restriction (simple, complex or mixed); a high TLC or high FRC/TLC or RV/TLC means hyperinflation.",
"s": "Module 5: Pulmonary Function Testing, slide 28"
}
],
"Diffusion capacity: which restriction, and isolated low DLCO": [
{
"f": "img/r6-pft-05_p41.jpg",
"c": "Interpreting DLCO: low DLCO split by alveolar volume (VA) and KCO; high DLCO from increased blood flow, erythrocytosis or alveolar haemorrhage (example DLCO 140%).",
"s": "Module 5: Pulmonary Function Testing, slide 41"
}
]
},
"r6-obstr": {
"Why the airways narrow": [
{
"f": "img/r6-obstr-07_p26.jpg",
"c": "Normal small airway held open by alveolar attachments; in COPD, lost attachments (emphysema), mucosal inflammation and fibrosis, and mucus narrow the lumen.",
"s": "Module 7: Obstructive Lung Disease, slide 26"
}
],
"Dynamic hyperinflation": [
{
"f": "img/r6-obstr-07_p44.jpg",
"c": "With rising exercise intensity the normal lung returns to the same end-expiratory volume, while in COPD the end-expiratory volume starts higher and climbs (dynamic hyperinflation).",
"s": "Module 7: Obstructive Lung Disease, slide 44"
}
],
"Treating COPD: empty the lungs, stop smoking": [
{
"f": "img/r6-obstr-07_p43.jpg",
"c": "COPD 2021 staircase (integrated care and SABD prn, long-acting inhalers, rehabilitation, oral therapies, oxygen, transplant) beside the 2021 asthma continuum built on ICS.",
"s": "Module 7: Obstructive Lung Disease, slide 43"
}
]
},
"r6-pharm": {
"Getting drug to the airway: inhalers and particle size": [
{
"f": "img/r6-pharm-08_p20.jpg",
"c": "Fate of an inhaled dose: 10-20% deposited in the lung and fully absorbed; 80-90% swallowed, absorbed from the gut and largely inactivated on first pass through the liver.",
"s": "Module 8: Respiratory Pharmacology, slide 20"
}
],
"Glucocorticoids: the anti-inflammatory cornerstone": [
{
"f": "img/r6-pharm-08_p60.jpg",
"c": "Cellular effects of corticosteroids: fewer eosinophils, mast cells and dendritic cells, fewer cytokines from T cells and macrophages, less endothelial leak and mucus, more β2 receptors on airway smooth muscle.",
"s": "Module 8: Respiratory Pharmacology, slide 60"
}
],
"Monoclonal antibodies for severe asthma": [
{
"f": "img/r6-pharm-08_p78.jpg",
"c": "Targets of asthma biologics in the type 2 cascade: omalizumab (IgE), mepolizumab and reslizumab (IL-5), benralizumab (IL-5Rα), dupilumab (IL-4/IL-13 receptor), tezepelumab (TSLP).",
"s": "Module 8: Respiratory Pharmacology, slide 78"
}
]
},
"r7-gas": {
"The oxygen-hemoglobin dissociation curve": [
{
"f": "img/r7-gas-11_p17.jpg",
"c": "The sigmoid dissociation curve: % Hb saturation (left axis) and O2 concentration (right axis) against PO2. Total O2 is almost all bound to Hb; the dissolved O2 line is near zero.",
"s": "Module 11: Gas Exchange and Hypoxia, slide 17"
}
],
"The V/Q ratio: from shunt to dead space": [
{
"f": "img/r7-gas-11_p67.jpg",
"c": "Three lung units: B has a blocked airway (V/Q 0, gas equals mixed venous PO2 40, PCO2 45: shunt), A is normal (PO2 100, PCO2 40), C has blocked blood flow (V/Q infinity, gas equals inspired PO2 150, PCO2 0: dead space).",
"s": "Module 11: Gas Exchange and Hypoxia, slide 67"
}
],
"Regional V/Q and why mismatch lowers PaO2": [
{
"f": "img/r7-gas-11_p76.jpg",
"c": "Upright lung: the well-ventilated, poorly perfused apex has an alveolar PO2 of 132, the well-perfused base 89; because most blood comes from the base, mixed arterial PO2 is only 97.",
"s": "Module 11: Gas Exchange and Hypoxia, slide 76"
}
]
},
"r7-abg": {
"Expected compensation: acute vs chronic": [
{
"f": "img/r7-abg-14_p9.jpg",
"c": "Assessment of acid-base disturbances: pH, then HCO3- or PCO2 to name the primary disorder, then the expected compensation ratios for acute and chronic disorders.",
"s": "Module 14: Blood Gases and Acid-Base, slide 9"
}
]
},
"r7-alv": {
"Dyspnea: acute or chronic, and where to look": [
{
"f": "img/r7-alv-10b_p1.jpg",
"c": "Acute dyspnea algorithm: cardiovascular vs respiratory (pleural, parenchymal, vascular, airway with wheeze or stridor); * marks the acutely life-threatening causes",
"s": "Module 10: Alveolar Causes of Dyspnea, notes page 1"
},
{
"f": "img/r7-alv-10b_p2.jpg",
"c": "Chronic dyspnea algorithm: cardiac causes (left) and pulmonary and other causes (right), with the parenchyma split into alveoli, interstitium and vessels",
"s": "Module 10: Alveolar Causes of Dyspnea, notes page 2"
}
],
"Community-acquired: bacterial vs atypical": [
{
"f": "img/r7-alv-10_p17.jpg",
"c": "Two CAP chest X-rays: dense right upper lobe consolidation (left) and patchy bilateral infiltrates (right). The pattern does not name the organism: you cannot gram stain a CXR",
"s": "Module 10: Alveolar Causes of Dyspnea, slide 17"
}
]
},
"r7-ild": {
"IPF: the clinical picture": [
{
"f": "img/r7-ild-15_p7.jpg",
"c": "Case 1 CT: peripheral (subpleural) cystic honeycombing in IPF (left) beside a normal CT (right)",
"s": "Module 15: Interstitial Causes of Dyspnea, slide 7"
}
],
"What IPF is: UIP and honeycomb lung": [
{
"f": "img/r7-ild-15_p10.jpg",
"c": "Honeycomb lung, the end stage of IPF/UIP: autopsy lung and close-up with diffuse fibrosis and cystic spaces, and the matching CT",
"s": "Module 15: Interstitial Causes of Dyspnea, slide 10"
}
],
"Sarcoidosis: pathology and biopsy": [
{
"f": "img/r7-ild-15_p24.jpg",
"c": "Sarcoidosis: granulomas in a lymphatic pattern along the interlobular septa and bronchovascular bundle (left); granulomas undergoing fibrosis (right)",
"s": "Module 15: Interstitial Causes of Dyspnea, slide 24"
}
]
},
"r7-sleep": {
"Breathing during sleep and upper airway collapse": [
{
"f": "img/r7-sleep-16_p31.jpg",
"c": "Balance of forces on the upper airway: suction from inspiratory drive pulls it closed, dilator muscle tone holds it open, both set by central breathing control and chemoreceptors",
"s": "Module 16: Sleep Disordered Breathing, slide 31"
},
{
"f": "img/r7-sleep-16_p32.jpg",
"c": "Obstructive apnea: the tongue and soft tissues fall back and the pharynx collapses during sleep (arrows)",
"s": "Module 16: Sleep Disordered Breathing, slide 32"
}
],
"Clinical assessment: symptoms, Epworth, STOP-BANG": [
{
"f": "img/r7-sleep-16_p51.jpg",
"c": "Mallampati score: class I whole soft palate visible, II whole uvula, III only the base of the uvula, IV soft palate not visible",
"s": "Module 16: Sleep Disordered Breathing, slide 51"
}
]
},
"r8-hemop": {
"Where the blood comes from: two circulations": [
{
"f": "img/r8-hemop-17_p6.jpg",
"c": "Two blood supplies of the lung: the pulmonary artery (blue, from the right heart, low pressure) runs to the alveolar capillary plexus, while the bronchial artery (from the thoracic aorta, high pressure) feeds the bronchi and ends at the terminal bronchiole.",
"s": "Module 17: Hemoptysis, slide 6"
}
],
"Alveolar causes: vasculitis and diffuse alveolar hemorrhage": [
{
"f": "img/r8-hemop-17_p30.jpg",
"c": "Autoimmune presentations on CXR. Left: diffuse alveolar hemorrhage, with diffuse bilateral airspace opacity. Right: a cavitary lesion in the left upper zone.",
"s": "Module 17: Hemoptysis, slide 30"
},
{
"f": "img/r8-hemop-17_p51.jpg",
"c": "Bronchoscopic serial washings in diffuse alveolar hemorrhage: the samples stay bloody or turn redder from one aliquot to the next.",
"s": "Module 17: Hemoptysis, slide 51"
}
]
},
"r8-pna": {
"X-ray patterns and the organisms behind them": [
{
"f": "img/r8-pna-18_p22.jpg",
"c": "Interstitial (atypical) pneumonia: diagram of the affected lung and a CXR with diffuse reticular markings, hazy opacity and increased bronchovascular markings.",
"s": "Module 18: Community and Hospital Acquired Pneumonia, slide 22"
}
],
"Severity scores: CURB-65, PSI and ATS/IDSA": [
{
"f": "img/r8-pna-18_p39.jpg",
"c": "CURB-65: one point each for confusion, urea > 7 mmol/L, RR ≥ 30, SBP < 90 or DBP ≤ 60 mmHg, age ≥ 65. Score 0-1 home treatment; 2 consider hospital-supervised treatment; ≥ 3 manage in hospital as severe pneumonia, assess for ICU especially at 4 or 5.",
"s": "Module 18: Community and Hospital Acquired Pneumonia, slide 39"
}
],
"Cavitation, anaerobes and complications": [
{
"f": "img/r8-pna-18_p58.jpg",
"c": "Case 2, coronal CT: a thick-walled cavity with surrounding consolidation in the right upper lobe.",
"s": "Module 18: Community and Hospital Acquired Pneumonia, slide 58"
}
]
},
"r8-tb": {
"Natural history: infection, latent and active disease": [
{
"f": "img/r8-tb-19_p9.jpg",
"c": "Natural history of TB: contact with infectious TB leads to no infection or infection; of those infected, 90% never develop active disease and 10% do (5-8% within 5-7 years, mostly within 1-2 years, then a small residual risk). Exposure factors drive infection; host defences drive progression.",
"s": "Module 19: TB and Non-TB Mycobacterial Infections, slide 9"
}
],
"Diagnosis: skin test, imaging and the lab": [
{
"f": "img/r8-tb-19_p14.jpg",
"c": "TB radiology: CXR with bilateral upper-zone-predominant nodular and fibrotic opacities, and CT with multiple cavities in the right upper lobe and nodular opacity on the left.",
"s": "Module 19: TB and Non-TB Mycobacterial Infections, slide 14"
}
]
},
"r8-nodule": {
"Malignant risk: patient and nodule features": [
{
"f": "img/r8-nodule-20_p8.jpg",
"c": "Nodule density on CT: ground glass (hazy, vessels visible), semi-solid (dense core in a hazy halo, highest risk) and solid",
"s": "Module 20: Lung Mass and Pulmonary Nodule, slide 8"
},
{
"f": "img/r8-nodule-20_p9.jpg",
"c": "Benign calcification patterns: diffuse, central, laminated and popcorn",
"s": "Module 20: Lung Mass and Pulmonary Nodule, slide 9"
}
],
"Following a nodule: size and risk": [
{
"f": "img/r8-nodule-20_p11.jpg",
"c": "Fleischner 2017 follow-up for a single nodule by size and patient risk",
"s": "Module 20: Lung Mass and Pulmonary Nodule, slide 11"
}
]
},
"r8-asthma": {
"Stepping up treatment by age": [
{
"f": "img/r8-asthma-21_p14.jpg",
"c": "2021 CTS asthma management continuum: confirm diagnosis, environment and action plan, SABA as needed, ICS doses by age, then age-specific add-ons",
"s": "Module 21: Paediatric Preschool Asthma, slide 14"
}
],
"Predicting school-age asthma: the modified API": [
{
"f": "img/r8-asthma-21_p40.jpg",
"c": "Modified Asthma Predictive Index: ≥ 4 wheezing episodes plus 1 major or 2 minor criteria",
"s": "Module 21: Paediatric Preschool Asthma, slide 40"
}
],
"Preschool wheezing patterns": [
{
"f": "img/r8-asthma-21_p37.jpg",
"c": "Preschool wheeze phenotypes by age: transient early, persistent non-atopic, and late-onset IgE-associated wheeze/asthma",
"s": "Module 21: Paediatric Preschool Asthma, slide 37"
}
]
},
"r8-cf": {
"CFTR: the channel, its mutation classes and how much is enough": [
{
"f": "img/r8-cf-22_p18.jpg",
"c": "CFTR mutation classes I-VI: severe (no protein, no traffic, no gating) and mild (less function, less protein, less stable)",
"s": "Module 22: Cystic Fibrosis, slide 18"
}
],
"Beyond the lungs: gut, pancreas, glands and bone": [
{
"f": "img/r8-cf-22_p23.jpg",
"c": "Manifestations of cystic fibrosis by organ system",
"s": "Module 22: Cystic Fibrosis, slide 23"
}
],
"The sweat test and making the diagnosis": [
{
"f": "img/r8-cf-22_p44.jpg",
"c": "Normal vs CF sweat gland: without CFTR, chloride is not reabsorbed in the duct so sweat stays salty (> 60 mEq abnormal)",
"s": "Module 22: Cystic Fibrosis, slide 44"
}
]
},
"r9-integ": {
"Tongue innervation and blood supply": [
{
"f": "img/r9-integ-24_p14.jpg",
"c": "Tongue innervation: the whole tongue is moved by the hypoglossal nerve; the body (blue) feels touch through the lingual nerve (V3) and taste through the facial nerve; the root (yellow) gets both from the glossopharyngeal nerve.",
"s": "Module 24: Integrative Upper Respiratory and GI, slide 14"
}
],
"The pharynx: attachment, three parts and tonsils": [
{
"f": "img/r9-integ-24_p25.jpg",
"c": "Posterior view of the opened pharynx: nasopharynx (blue) behind the nasal cavity and soft palate, oropharynx (red) behind the tongue, laryngopharynx (green) around the epiglottis and laryngeal inlet down to the cricoid; inset shows the piriform recesses where food often lodges.",
"s": "Module 24: Integrative Upper Respiratory and GI, slide 25"
}
],
"Esophagus: course, relations and constrictions": [
{
"f": "img/r9-integ-24_p43.jpg",
"c": "The three normal esophageal constrictions on a drawing and a barium swallow: cervical (cricopharyngeus), thoracic (aortic arch and left main bronchus) and diaphragmatic, with the phrenic ampulla just above.",
"s": "Module 24: Integrative Upper Respiratory and GI, slide 43"
}
]
},
"r9-thyroid": {
"Ultrasound: ACR TI-RADS": [
{
"f": "img/r9-thyroid-25_p33.jpg",
"c": "ACR TI-RADS chart: points for composition, echogenicity, shape, margin and echogenic foci add up to a level from TR1 (benign, no FNA) to TR5 (highly suspicious, FNA if at least 1 cm), with example ultrasound images.",
"s": "Module 25: Thyroid Masses and Thyroid Pathology, slide 33"
}
],
"Thyroid neoplasms and the follicular pair": [
{
"f": "img/r9-thyroid-25b_p25.jpg",
"c": "Follicular carcinoma (left) and follicular adenoma (right) at high power: the nuclei look the same, so FNA cannot tell benign from malignant; invasion on the resected nodule decides.",
"s": "Module 25: Thyroid Masses and Thyroid Pathology, notes page 25"
}
],
"Papillary carcinoma": [
{
"f": "img/r9-thyroid-25b_p29.jpg",
"c": "Normal follicular cell nuclei (left: small, dark, round) beside papillary carcinoma nuclei (right: enlarged, overlapping, pale with grooves); these nuclear features diagnose papillary carcinoma and can be seen on FNA.",
"s": "Module 25: Thyroid Masses and Thyroid Pathology, notes page 29"
}
]
},
"r9-neckinf": {
"Ear, sinus and throat infections and their organisms": [
{
"f": "img/r9-neckinf-27_p5.jpg",
"c": "The middle ear (by the Eustachian tube), paranasal sinuses (by their ostia), nasolacrimal duct, nasopharynx, oropharynx and tracheobronchial tree form one continuous surface colonized by upper respiratory flora.",
"s": "Module 27: Neck Infections, slide 5"
}
],
"Empiric antibiotics for a deep neck infection": [
{
"f": "img/r9-neckinf-27_p12.jpg",
"c": "Antibiotic coverage map (aerobes above, anaerobes below; Gram positive left, Gram negative right): ceftriaxone covers the aerobes, Flagyl and amoxicillin-clavulanic acid the anaerobes, vancomycin the Gram positives including MRSA; pip-tazo and carbapenems span almost everything. Green = oral options.",
"s": "Module 27: Neck Infections, slide 12"
}
],
"Rhinocerebral mucormycosis": [
{
"f": "img/r9-neckinf-27_p26.jpg",
"c": "Mucormycosis: a black necrotic area in the midline of the hard palate.",
"s": "Module 27: Neck Infections, slide 26"
}
]
},
"r9-paedmass": {
"Thyroglossal duct cyst": [
{
"f": "img/r9-paedmass-28_p16.jpg",
"c": "Surgical drawings: a midline thyroglossal cyst below the hyoid bone, with its duct running up to the hyoid; the right panel shows the cyst being freed together with a sectioned piece of the hyoid.",
"s": "Module 28: Paediatric Neck Masses, slide 16"
}
],
"Pharyngeal clefts: the embryology": [
{
"f": "img/r9-paedmass-28_p20.jpg",
"c": "Pharyngeal clefts and pouches: the 1st cleft becomes the external auditory meatus; the 2nd arch grows down over the 3rd and 4th (arrow) to meet the epicardial ridge, burying them in a cervical sinus. Pouch derivatives: auditory tube, palatine tonsil, parathyroids, thymus, ultimobranchial body.",
"s": "Module 28: Paediatric Neck Masses, slide 20"
}
],
"Second branchial cleft anomalies": [
{
"f": "img/r9-paedmass-28_p22.jpg",
"c": "A second branchial anomaly in the lateral neck, its tract passing up between the internal and external carotid arteries, near the vagus, glossopharyngeal, hypoglossal and spinal accessory nerves.",
"s": "Module 28: Paediatric Neck Masses, slide 22"
}
]
},
"r9-stridor": {
"The child's airway versus the adult's": [
{
"f": "img/r9-stridor-29_p7.jpg",
"c": "Adult vs child upper airway: in the child the tongue is larger for the mouth, the pharynx smaller, the epiglottis larger and floppier, the larynx anterior and superior (C4 → C6/7), the airway narrowest at the cricoid and the trachea narrow and less rigid.",
"s": "Module 29: Paediatric Stridor and Airway, slide 7"
}
],
"Croup (laryngotracheobronchitis)": [
{
"f": "img/r9-stridor-29_p13.jpg",
"c": "Croup: steeple sign on a frontal neck x-ray, the subglottic air column tapering to a point (arrow).",
"s": "Module 29: Paediatric Stridor and Airway, slide 13"
}
],
"Foreign body aspiration": [
{
"f": "img/r9-stridor-29_p27.jpg",
"c": "Inspiratory and expiratory chest films in foreign body aspiration: on expiration the obstructed lung (the patient's left here) stays inflated and dark while the other lung empties.",
"s": "Module 29: Paediatric Stridor and Airway, slide 27"
}
]
}
};

/* ================= VISUAL FRAMEWORK ================= */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V={};
const VACTIVE=new Set();
const VMAPX={};const VTXT={};
const SIDE=new Set();
function relayout(b){
 const kids=[...b.children];
 if(!kids.length||kids.every(k=>k.classList.contains('vrow')||k.classList.contains('vtop')))return;
 const top=document.createElement('div');top.className='vtop';
 const row=document.createElement('div');row.className='vrow';
 const st=document.createElement('div');st.className='vstage';
 const sd=document.createElement('div');sd.className='vside';
 kids.forEach(k=>{if(k.matches('.pills,.vctl'))top.appendChild(k);else if(k.matches('.vinfo,.small'))sd.appendChild(k);else st.appendChild(k);});
 if(top.children.length)b.appendChild(top);
 row.appendChild(st);if(sd.children.length)row.appendChild(sd);else row.classList.add('solo');
 b.appendChild(row);
}
function frame(el,o){
 const v=el.dataset.v,tx=VTXT[v]||[o.t,'',''];
 el.classList.add('viz');if(SIDE.has(v))el.classList.add('vsplit');
 el.innerHTML=`<div class="vh"><b>${tx[0]}</b>${tx[1]?`<p class="vhow">${tx[1]}</p>`:''}</div><div class="vb"></div>${tx[2]?`<div class="vtake"><b>Key point</b>${tx[2]}</div>`:''}`;
 const b=el.querySelector('.vb');
 new MutationObserver(()=>relayout(b)).observe(b,{childList:true});
 return b;
}
const pills=(arr,cur,cls='')=>`<div class="pills ${cls}">${arr.map((a,i)=>`<button class="pill ${i===cur?'on':''}" data-i="${i}">${a}</button>`).join('')}</div>`;
const setPills=(root,i)=>root.querySelectorAll('.pill').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
function loop(el,fn){
 let raf=null,last=null,t=0;
 const step=ts=>{if(last==null)last=ts;t+=Math.min(50,ts-last)/1000;last=ts;fn(t);raf=requestAnimationFrame(step);};
 el._start=()=>{if(raf||RM)return;last=null;raf=requestAnimationFrame(step);};
 el._stop=()=>{if(raf)cancelAnimationFrame(raf);raf=null;};
 fn(RM?3:0);
 return {reset:()=>{t=0;}};
}
function ticker(el,ms,fn){ // auto-advance while visible; returns pause()
 let id=null,paused=false;
 el._start=()=>{if(id||paused||RM)return;id=setInterval(fn,ms);};
 el._stop=()=>{clearInterval(id);id=null;};
 return ()=>{paused=true;el._stop();};
}
const VIO=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;if(e.isIntersecting){el.classList.add('play');el._start&&el._start();}else{el._stop&&el._stop();}}),{threshold:.15});
function stopAllViz(){VACTIVE.forEach(el=>{el._stop&&el._stop();VIO.unobserve(el);});VACTIVE.clear();}
function mountViz(root){root.querySelectorAll('[data-v]').forEach(el=>{const f=V[el.dataset.v];if(!f)return;try{f(el);VACTIVE.add(el);VIO.observe(el);}catch(err){console.error(err);el.innerHTML='<p class="small">Visual failed to load.</p>';}});}
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" ${o.a?`text-anchor="${o.a}"`:''} fill="${o.c||'var(--ink)'}" style="font-size:calc(${o.s||12}px + var(--fb,0px))" ${o.w?`font-weight="${o.w}"`:''} ${o.cl?`class="${o.cl}"`:''} ${o.h?'stroke="var(--panel)" stroke-width="4" paint-order="stroke" stroke-linejoin="round"':''}>${s}</text>`;


/* ================= WEEK 6 (first half) VISUALS: structure, function and airflow ================= */
Object.assign(VTXT,{
r6avent:['Dead space, alveolar ventilation and PACO2','Pick a breathing pattern or drag the sliders. The bar splits each breath into dead space and alveolar air; the curve shows where alveolar ventilation puts the alveolar PCO2.','Minute ventilation = tidal volume × rate, but only the part beyond the dead space (about 150 mL) reaches the alveoli. Alveolar PCO2 is inversely proportional to alveolar ventilation: halve it and PACO2 doubles. Rapid shallow breathing can keep minute ventilation the same while alveolar ventilation falls.'],
r6apv:['Lung compliance: the pressure-volume curve','Pick a lung, then drag the pressure slider. The shaded step shows how much volume 5 cm H2O more pressure buys at that point; switch on hysteresis to see the deflation path.','Compliance = ΔV/ΔP, the slope of the curve. Emphysema (COPD) raises it, so the lung fills easily but recoils poorly; fibrosis or a pneumothorax lowers it, so the same pressure buys little volume. Without surfactant, surface tension makes the lung stiff. Every curve flattens near the top.'],
r6afas:['Fascial layers of the neck','Pick a layer or space. It is drawn in colour on the cross-section and the panel lists what it encloses and why it matters.','Investing fascia wraps the whole neck with SCM and trapezius; pretracheal wraps the thyroid, trachea, esophagus and strap muscles; prevertebral wraps the spine and its muscles; the carotid sheath holds the carotid artery, internal jugular vein and vagus. The retropharyngeal space leads down to the superior mediastinum.']
});

const r6acl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- dead space, alveolar ventilation and PACO2 ---- */
V.r6avent=el=>{
 const b=frame(el,{t:'Dead space, alveolar ventilation and PACO2'});
 const VCO2=200,K=0.863; // slide curve drawn for VCO2 = 200 mL/min; K converts units
 const PRE=[{n:'Normal (slide)',vt:500,rr:15,vd:150,tx:'The slide\'s resting numbers: 500 mL × 15 = 7.5 L/min total, (500 − 150) × 15 = 5.25 L/min alveolar.'},
  {n:'Rapid shallow',vt:250,rr:30,vd:150,tx:'Same minute ventilation as normal, but each small breath is mostly dead space, so alveolar ventilation falls and PACO2 rises. J receptors can drive this pattern.'},
  {n:'Slow deep',vt:750,rr:10,vd:150,tx:'Same minute ventilation again, but a bigger share of each breath reaches the alveoli, so PACO2 falls.'},
  {n:'Hypoventilation',vt:400,rr:8,vd:150,tx:'Fewer, smaller breaths (for example opioids or sleep): alveolar ventilation falls and PACO2 climbs.'},
  {n:'More dead space',vt:500,rr:15,vd:300,tx:'Same breathing, but more of each breath is wasted (a larger dead space), so less reaches the alveoli.'}];
 let vt=500,rr=15,vd=150,pr=0;
 b.innerHTML=`<div class="vctl">${pills(PRE.map(x=>x.n),0,'pp')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0">
 <label class="small">Tidal volume: <b class="o1"></b> mL</label><input type="range" min="200" max="900" step="10" class="rng2 s1" aria-label="Tidal volume">
 <label class="small">Breaths per minute: <b class="o2"></b></label><input type="range" min="6" max="40" step="1" class="rng2 s2" aria-label="Breaths per minute">
 <label class="small">Dead space: <b class="o3"></b> mL</label><input type="range" min="100" max="350" step="10" class="rng2 s3" aria-label="Dead space"></div>
 <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const s1=b.querySelector('.s1'),s2=b.querySelector('.s2'),s3=b.querySelector('.s3');
 const X=v=>250+(v-1)/(14-1)*210,Y=p=>210-(p-0)/(80)*180; // VA 1-14 L/min, PACO2 0-80
 const pa=va=>K*VCO2/va;
 const draw=()=>{
  const va=Math.max(0,(vt-vd))*rr/1000,ve=vt*rr/1000,p=va>0.2?pa(va):999;
  let g='';
  // breath bar
  g+=T(20,18,'One breath',{s:11.5,w:700});
  const BW=180,sc=BW/900,dw=Math.min(vt,vd)*sc,aw=Math.max(0,vt-vd)*sc;
  g+=`<rect x="20" y="28" width="${BW}" height="30" rx="6" fill="none" stroke="var(--line)"/>`;
  g+=`<rect x="20" y="28" width="${dw.toFixed(1)}" height="30" rx="6" fill="var(--mute)" opacity=".45"/>`;
  if(aw>0)g+=`<rect x="${(20+dw).toFixed(1)}" y="28" width="${aw.toFixed(1)}" height="30" fill="var(--sky)" opacity=".75"/>`;
  g+=T(20,74,`Dead space ${Math.min(vt,vd)} mL`,{s:10.5,c:'var(--mute)',w:700});
  g+=T(20,88,`To alveoli ${Math.max(0,vt-vd)} mL`,{s:10.5,c:'var(--sky)',w:700});
  // per-minute numbers
  g+=T(20,118,'Per minute',{s:11.5,w:700});
  g+=T(20,136,`Total (VE) = ${vt} × ${rr} = ${ve.toFixed(2)} L/min`,{s:11});
  g+=T(20,152,`Dead space = ${vd} × ${rr} = ${(vd*rr/1000).toFixed(2)} L/min`,{s:11,c:'var(--mute)'});
  g+=T(20,168,`Alveolar (VA) = ${va.toFixed(2)} L/min`,{s:11.5,w:800,c:'var(--sky)'});
  g+=T(20,196,`PACO2 ≈ ${p>150?'> 150':p.toFixed(0)} mmHg`,{s:13,w:800,c:p>45?'var(--saf)':p<30?'var(--iod)':'var(--ok)'});
  g+=T(20,214,'VA = (VCO2 / PACO2) × K',{s:10.5,c:'var(--mute)'});
  // curve
  [0,20,40,60,80].forEach(v=>{g+=`<line x1="250" x2="460" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(245,Y(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  [2,4,6,8,10,12,14].forEach(v=>{g+=T(X(v),226,v,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=T(355,244,'Alveolar ventilation (L/min)',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=T(250,22,'PACO2 (mmHg)',{s:10.5,c:'var(--mute)'});
  let d='';for(let i=0;i<=120;i++){const v=2.2+i/120*(14-2.2);d+=(i?'L':'M')+X(v).toFixed(1)+' '+Y(pa(v)).toFixed(1);}
  g+=`<path d="${d}" fill="none" stroke="var(--vio)" stroke-width="2.6"/>`;
  g+=T(458,Y(pa(13))-8,'VCO2 = 200 mL/min',{a:'end',s:10,c:'var(--vio)'});
  if(va>=2.2&&va<=14){g+=`<line x1="${X(va)}" x2="${X(va)}" y1="${Y(p)}" y2="210" stroke="var(--sky)" stroke-dasharray="4 3"/><circle cx="${X(va)}" cy="${Y(p)}" r="6.5" fill="var(--sky)" stroke="var(--panel)" stroke-width="2"/>`;}
  else g+=T(355,40,va<2.2?'VA below the plotted range: PACO2 off the top':'VA above the plotted range',{a:'middle',s:10.5,c:'var(--saf)',w:700,h:1});
  sv.innerHTML=g;
  b.querySelector('.o1').textContent=vt;b.querySelector('.o2').textContent=rr;b.querySelector('.o3').textContent=vd;
  const P=PRE[pr];
  info.innerHTML=`<b>${pr>=0?P.n+'.':'Your settings.'}</b> ${pr>=0?P.tx:'Compare VE and VA: the gap between them is dead space ventilation.'}<p class="small" style="margin:6px 0 0">PACO2 here is computed from the slide's curve (VCO2 200 mL/min, K = 0.863 for these units), so the slide's resting numbers give about 33 mmHg; what matters is the inverse shape, not the exact value.</p>`;
 };
 const setS=()=>{s1.value=vt;s2.value=rr;s3.value=vd;};
 b.querySelectorAll('.pp .pill').forEach(q=>q.onclick=()=>{pr=+q.dataset.i;const P=PRE[pr];vt=P.vt;rr=P.rr;vd=P.vd;setPills(b.querySelector('.pp'),pr);setS();draw();});
 const free=()=>{pr=-1;setPills(b.querySelector('.pp'),-1);};
 s1.oninput=e=>{vt=r6acl(+e.target.value,200,900);free();draw();};
 s2.oninput=e=>{rr=r6acl(+e.target.value,6,40);free();draw();};
 s3.oninput=e=>{vd=r6acl(+e.target.value,100,350);free();draw();};
 setS();draw();
};

/* ---- lung pressure-volume curve and compliance ---- */
V.r6apv=el=>{
 const b=frame(el,{t:'Lung compliance: the pressure-volume curve'});
 const L=[{n:'Normal',vm:4.8,k:14,c:'var(--ink)',tx:'A normal lung: steep at low and middle pressures, flattening near the top as the tissue reaches its limit.'},
  {n:'COPD (emphysema)',vm:5.3,k:6.5,c:'var(--sky)',tx:'<b>Increased compliance</b>: elastic tissue is lost, so a small pressure fills the lung. The same loss of recoil is why air is hard to get out.'},
  {n:'Fibrosis / pneumothorax',vm:2.6,k:13,c:'var(--saf)',tx:'<b>Decreased compliance</b>: a stiff (fibrotic) or collapsed lung gains little volume for the same pressure, so breathing takes more work.'},
  {n:'No surfactant',vm:3.2,k:22,c:'var(--iod)',tx:'Without surfactant surface tension stays high, alveoli collapse and the lung is stiff (low compliance): the respiratory distress syndrome of premature babies.'}];
 let li=0,P=8,hy=false;const DP=5;
 b.innerHTML=`<div class="vctl">${pills(L.map(x=>x.n),0,'pl')}</div><div class="vctl">${pills(['Hysteresis off','Hysteresis on'],0,'ph sm')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Transpulmonary pressure: <b class="po"></b> cm H2O</label><input type="range" min="0" max="35" step="1" value="${P}" class="rng2 rp" aria-label="Transpulmonary pressure"></div>
 <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=p=>52+p/40*400,Y=v=>214-v/5.5*190;
 const vol=(C,p)=>C.vm*(1-Math.exp(-p/C.k));
 const volx=(C,p)=>vol(C,p)+0.12*C.vm*Math.sin(Math.PI*Math.min(40,p)/40); // deflation path sits above inflation
 const path=(f)=>{let d='';for(let i=0;i<=80;i++){const p=i/80*40;d+=(i?'L':'M')+X(p).toFixed(1)+' '+Y(f(p)).toFixed(1);}return d;};
 const draw=()=>{
  const C=L[li];let g='';
  [0,1,2,3,4,5].forEach(v=>{g+=`<line x1="52" x2="452" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(47,Y(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  [0,10,20,30,40].forEach(p=>{g+=T(X(p),230,p,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=T(252,246,'Transpulmonary pressure (cm H2O)',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=T(52,14,'Lung volume (L)',{s:10.5,c:'var(--mute)'});
  L.forEach((Q,i)=>{if(i!==li)g+=`<path d="${path(p=>vol(Q,p))}" fill="none" stroke="var(--line)" stroke-width="2"/>`;});
  if(hy){g+=`<path d="${path(p=>volx(C,p))}" fill="none" stroke="${C.c}" stroke-width="2.2" stroke-dasharray="6 4"/>`+T(X(9),Y(volx(C,9))-8,'deflation',{a:'middle',s:10.5,c:C.c,w:700,h:1})+T(X(22),Y(vol(C,22))+16,'inflation',{a:'middle',s:10.5,c:C.c,w:700,h:1});}
  g+=`<path d="${path(p=>vol(C,p))}" fill="none" stroke="${C.c}" stroke-width="3.2"/>`;
  const p2=Math.min(40,P+DP),v1=vol(C,P),v2=vol(C,p2),dv=v2-v1;
  g+=`<path d="M${X(P)} ${Y(v1)} L${X(p2)} ${Y(v1)} L${X(p2)} ${Y(v2)} Z" fill="var(--vio-bg)" stroke="var(--vio)" stroke-width="1.5"/>`;
  g+=`<circle cx="${X(P)}" cy="${Y(v1)}" r="6" fill="var(--vio)" stroke="var(--panel)" stroke-width="2"/>`;
  g+=X(p2)>390?T(X(P)-8,(Y(v1)+Y(v2))/2+4,`ΔV ${dv.toFixed(2)} L`,{a:'end',s:11,w:800,c:'var(--vio)',h:1}):T(X(p2)+6,(Y(v1)+Y(v2))/2+4,`ΔV ${dv.toFixed(2)} L`,{s:11,w:800,c:'var(--vio)',h:1});
  g+=T(X((P+p2)/2),Y(v1)+15,`ΔP ${DP}`,{a:'middle',s:10,c:'var(--vio)',h:1});
  sv.innerHTML=g;
  b.querySelector('.po').textContent=P;
  info.innerHTML=`<b>${C.n}.</b> ${C.tx}<div class="rx">At ${P} cm H2O, ${DP} cm H2O more adds ${(dv*1000).toFixed(0)} mL: compliance about ${(dv*1000/DP).toFixed(0)} mL per cm H2O here.</div><p class="small" style="margin:6px 0 0">Curves are drawn to the shape of the slide's compliance graph; the numbers show the idea (slope = compliance), not lab values.${hy?' Hysteresis: on the way down the lung holds more volume at each pressure than on the way up.':''}</p>`;
 };
 b.querySelectorAll('.pl .pill').forEach(q=>q.onclick=()=>{li=+q.dataset.i;setPills(b.querySelector('.pl'),li);draw();});
 b.querySelectorAll('.ph .pill').forEach(q=>q.onclick=()=>{hy=q.dataset.i==='1';setPills(b.querySelector('.ph'),hy?1:0);draw();});
 b.querySelector('.rp').oninput=e=>{P=r6acl(+e.target.value,0,35);draw();};
 draw();
};

/* ---- cervical fascia cross-section ---- */
V.r6afas=el=>{
 const b=frame(el,{t:'Fascial layers of the neck'});
 const LY=[{n:'Investing',c:'var(--iod)',has:'The whole neck, splitting around <b>SCM</b> and <b>trapezius</b>; also the submandibular gland and the capsule of the parotid; continuous with the nuchal ligament.',why:'The outermost deep layer: everything else lies inside it.'},
  {n:'Pretracheal',c:'var(--sky)',has:'Anterior neck only. Muscular part: the <b>strap (infrahyoid) muscles</b>. Visceral part: the <b>thyroid, trachea and esophagus</b>.',why:'Attaches to the thyroid and cricoid cartilages above and runs down into the thorax to blend with the fibrous pericardium.'},
  {n:'Prevertebral',c:'var(--mint)',has:'The <b>vertebral column</b> and its muscles (e.g. the scalenes); the <b>cervical sympathetic trunk</b> is embedded in it.',why:'Extends laterally to help form the axillary sheath.'},
  {n:'Carotid sheath',c:'var(--saf)',has:'<b>Common (and internal) carotid artery, internal jugular vein (most lateral) and vagus nerve</b> (between and behind them), plus deep cervical nodes and the nerve to the carotid sinus.',why:'Formed by all three deep layers. The sympathetic trunk is <b>behind</b> the sheath, not in it; the ansa cervicalis runs on its wall.'},
  {n:'Retropharyngeal space',c:'var(--rose)',has:'A potential space between the buccopharyngeal fascia of the pharynx (front) and the prevertebral fascia (back); the slides mark the alar "danger" space just behind it.',why:'The largest and most important potential space: it is <b>continuous with the superior mediastinum</b>, so a neck infection here can spread into the chest.'}];
 let s=0;
 b.innerHTML=`<div class="vctl">${pills(LY.map(x=>x.n),0,'pf')}</div><svg viewBox="0 0 480 300" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const on=i=>i===s,st=(i,w)=>`stroke="${on(i)?LY[i].c:'var(--line)'}" stroke-width="${on(i)?w+2:w}" ${on(i)?'':'stroke-dasharray="5 4"'}`;
  let g='';
  // skin outline
  g+=`<ellipse cx="240" cy="150" rx="214" ry="134" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>`;
  g+=T(240,12,'Anterior',{a:'middle',s:10.5,c:'var(--mute)'})+T(240,296,'Posterior',{a:'middle',s:10.5,c:'var(--mute)'});
  // muscles and organs (plain shapes)
  const mus='fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="1"';
  g+=`<ellipse cx="112" cy="110" rx="30" ry="15" transform="rotate(-35 112 110)" ${mus}/><ellipse cx="368" cy="110" rx="30" ry="15" transform="rotate(35 368 110)" ${mus}/>`;
  g+=T(96,84,'SCM',{a:'middle',s:10,w:700})+T(384,84,'SCM',{a:'middle',s:10,w:700});
  g+=`<ellipse cx="150" cy="256" rx="50" ry="13" transform="rotate(20 150 256)" ${mus}/><ellipse cx="330" cy="256" rx="50" ry="13" transform="rotate(-20 330 256)" ${mus}/>`;
  g+=T(150,280,'Trapezius',{a:'middle',s:10,w:700})+T(330,280,'Trapezius',{a:'middle',s:10,w:700});
  g+=`<rect x="204" y="42" width="28" height="10" rx="4" ${mus}/><rect x="248" y="42" width="28" height="10" rx="4" ${mus}/>`;
  g+=T(318,46,'strap muscles',{s:9.5,c:'var(--mute)'});
  g+=`<ellipse cx="203" cy="78" rx="15" ry="24" fill="var(--iod-bg)" stroke="var(--iod)"/><ellipse cx="277" cy="78" rx="15" ry="24" fill="var(--iod-bg)" stroke="var(--iod)"/>`;
  g+=T(176,62,'thyroid',{a:'end',s:9.5,c:'var(--mute)'});
  g+=`<circle cx="240" cy="74" r="21" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>`+T(240,78,'trachea',{a:'middle',s:9,c:'var(--mute)'});
  g+=`<ellipse cx="240" cy="111" rx="16" ry="9" fill="var(--rose-bg)" stroke="var(--rose)"/>`+T(262,114,'esophagus',{s:9,c:'var(--mute)'});
  g+=`<ellipse cx="172" cy="196" rx="34" ry="26" ${mus}/><ellipse cx="308" cy="196" rx="34" ry="26" ${mus}/>`;
  g+=T(172,200,'scalenes',{a:'middle',s:9,c:'var(--mute)'})+T(308,200,'scalenes',{a:'middle',s:9,c:'var(--mute)'});
  g+=`<circle cx="240" cy="178" r="27" fill="var(--soft)" stroke="var(--mute)"/>`+T(240,182,'vertebra',{a:'middle',s:9,c:'var(--mute)'});
  g+=`<circle cx="240" cy="226" r="11" fill="var(--iod-bg)" stroke="var(--iod)"/>`;
  // carotid sheath contents
  [[160,120,-1],[320,120,1]].forEach(([x,y,sd])=>{g+=`<circle cx="${x-sd*6}" cy="${y-2}" r="6" fill="var(--bad)"/><circle cx="${x+sd*7}" cy="${y-3}" r="7.5" fill="var(--sky)"/><circle cx="${x+sd*1}" cy="${y+7}" r="3.6" fill="var(--iod)"/>`;});
  // sympathetic trunk behind sheath
  g+=`<circle cx="170" cy="160" r="3.6" fill="var(--mint)"/><circle cx="310" cy="160" r="3.6" fill="var(--mint)"/>`;
  // fascial layers
  g+=`<ellipse cx="240" cy="150" rx="202" ry="122" fill="none" ${st(0,1.6)}/>`;
  g+=`<ellipse cx="240" cy="80" rx="72" ry="48" fill="none" ${st(1,1.6)}/>`;
  g+=`<ellipse cx="240" cy="206" rx="112" ry="62" fill="none" ${st(2,1.6)}/>`;
  g+=`<circle cx="160" cy="120" r="17" fill="none" ${st(3,1.4)}/><circle cx="320" cy="120" r="17" fill="none" ${st(3,1.4)}/>`;
  // retropharyngeal and danger spaces
  const rs=on(4);
  g+=`<rect x="206" y="131" width="68" height="5" rx="2.5" fill="${rs?'var(--rose)':'var(--line)'}" opacity="${rs?.9:.6}"/><rect x="210" y="138" width="60" height="4" rx="2" fill="${rs?'var(--iod)':'var(--line)'}" opacity="${rs?.85:.5}"/>`;
  if(rs){g+=T(280,136,'retropharyngeal',{s:10,w:800,c:'var(--rose)',h:1})+T(280,148,'"danger" space',{s:9.5,c:'var(--iod)',w:700,h:1});
   g+=`<path d="M202 134 C150 136 120 160 112 200" fill="none" stroke="var(--rose)" stroke-width="2" stroke-dasharray="4 3"/><path d="M112 200 l-5 -9 l10 1 z" fill="var(--rose)"/>`+T(110,214,'down to the',{a:'middle',s:10,c:'var(--rose)',w:700,h:1})+T(110,226,'superior mediastinum',{a:'middle',s:10,c:'var(--rose)',w:700,h:1});}
  if(on(3)){g+=T(160,98,'CCA · IJV · X',{a:'middle',s:9.5,w:800,c:'var(--saf)',h:1})+T(164,163,'symp. trunk',{a:'end',s:9,c:'var(--mint)',w:700,h:1});}
  if(on(2))g+=T(240,256,'green dots: sympathetic trunk, embedded in this layer',{a:'middle',s:9.5,c:'var(--mint)',w:700,h:1});
  sv.innerHTML=g;
  const Q=LY[s];
  info.innerHTML=`<b style="color:${Q.c}">${Q.n}.</b> ${Q.has}<div class="rx">${Q.why}</div><p class="small" style="margin:6px 0 0">A simplified schematic of the slide's cross-section. In the sheath: red = carotid, blue = internal jugular vein, yellow = vagus; green dot = sympathetic trunk.</p>`;
 };
 b.querySelectorAll('.pf .pill').forEach(q=>q.onclick=()=>{s=+q.dataset.i;setPills(b.querySelector('.pf'),s);draw();});
 draw();
};

VMAPX['r6-vent']=Object.assign(VMAPX['r6-vent']||{},{'Total and alveolar ventilation':['r6avent'],'Breathing mechanics, compliance and surface tension':['r6apv']});
VMAPX['r6-neck']=Object.assign(VMAPX['r6-neck']||{},{'Cervical fascia and spaces of infection':['r6afas']});

/* ================= WEEK 6 (second half) VISUALS: PFTs, obstruction and airway drugs ================= */
Object.assign(VTXT,{
r6bpft:['Read a PFT report in three steps','Pick a patient, or drag the sliders yourself. The loop redraws, the bars show each value against its normal range, and the three steps light up as you would read them.','Step 1: FEV1/FVC below 0.7 means obstruction (a big bronchodilator response suggests asthma). Step 2: TLC above 120% is hyperinflation, below 80% restriction, RV above 120% gas trapping. Step 3: in a restricted lung a low DLCO means the lung itself is diseased and a normal DLCO means the chest wall or muscles; a low DLCO on its own points to anemia, the pulmonary vessels or early lung disease.'],
r6bdh:['Dynamic hyperinflation during exercise','Pick a normal lung or COPD, then drag exercise intensity up from rest. Left: lung volume breath by breath; right: where those breaths sit on the pressure-volume curve.','In the normal lung each breath empties back to the same end-expiratory volume, so tidal volume can grow into the inspiratory reserve. In COPD the lung empties slowly; as breathing speeds up there is less time to exhale, the end-expiratory volume climbs, breaths are squeezed against TLC on the flat top of the curve (much more pressure for each breath) and the patient runs out of room to breathe deeper.'],
r6bdrug:['Where each airway drug acts','Pick a drug class. The airway smooth muscle cell shows the pathway it boosts (green) or blocks (red), and the panel gives examples, duration and side effects.','Relaxation runs through β2 → cAMP; contraction through vagal ACh on M3 (and leukotrienes on CysLT1) → Ca2+. β2 agonists add cAMP, xanthines and PDE4 inhibitors stop its breakdown, antimuscarinics block M3, montelukast blocks CysLT1. Steroids act in the nucleus on inflammation (and add β2 receptors); biologics act upstream on IgE or IL-5.']
});

const r6bcl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- three-step PFT reader ---- */
V.r6bpft=el=>{
 const b=frame(el,{t:'Read a PFT report in three steps'});
 const P=[
  {n:'Normal',v:[80,100,100,100,3]},
  {n:'Asthma',v:[62,110,125,115,18]},
  {n:'COPD (emphysema)',v:[48,117,174,54,7]},
  {n:'Pulmonary fibrosis',v:[86,71,61,69,2]},
  {n:'Chest wall / obesity',v:[88,73,90,100,2]},
  {n:'Pulmonary embolism',v:[79,98,104,45,2]}];
 const S=[['FEV1/FVC','%',30,100],['TLC','% pred',50,160],['RV','% pred',40,250],['DLCO','% pred',20,160],['FEV1 after bronchodilator','% rise',0,40]];
 let v=P[0].v.slice(),pk=0;
 b.innerHTML=`<div class="vctl"><span class="small">Patient:</span>${pills(P.map(x=>x.n),0,'pp')}</div>
 <div class="vctl" style="flex-wrap:wrap;gap:6px 14px">${S.map((s,i)=>`<label class="small" style="display:flex;flex-direction:column;min-width:130px">${s[0]}: <b class="f${i}"></b><input type="range" min="${s[2]}" max="${s[3]}" step="1" value="${v[i]}" class="rng2 r${i}" aria-label="${s[0]}"></label>`).join('')}</div>
 <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const [ra,tlc,rv,dl,bd]=v;
  const obs=ra<70,res=tlc<80,hyp=tlc>120,trap=rv>120,dlo=dl<80,dhi=dl>120;
  // flow-volume loop
  const X=x=>30+x/6*190,Y=y=>105-y/10*80;
  let g=T(30,12,'Flow-volume loop',{s:11.5,w:700});
  g+=`<line x1="${X(0)}" x2="${X(6)}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(10)}" y2="${Y(-8)}" stroke="var(--line)"/>`;
  g+=T(X(6),Y(0)+13,'Volume',{a:'end',s:10,c:'var(--mute)'})+T(X(0)+4,Y(10)+2,'Flow',{s:10,c:'var(--mute)'});
  const nf=4.6,npef=9;
  const loop=(fvc,pef,k,col,w,dash)=>{let d='';const vp=fvc*0.12;
   for(let i=0;i<=40;i++){const x=vp*i/40;const y=pef*Math.sin(Math.PI/2*i/40);d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);}
   for(let i=1;i<=60;i++){const u=i/60;const x=vp+(fvc-vp)*u;const y=pef*Math.pow(1-u,k);d+='L'+X(x).toFixed(1)+' '+Y(y).toFixed(1);}
   const dep=6*fvc/nf;for(let i=1;i<=40;i++){const t=Math.PI*i/40;const x=fvc/2+fvc/2*Math.cos(t);const y=-dep*Math.sin(t);d+='L'+X(x).toFixed(1)+' '+Y(y).toFixed(1);}
   return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${dash?'stroke-dasharray="4 3"':''}/>`;};
  const fvc=nf*(res?tlc/100:(obs&&ra<50?0.85:1));
  const pef=npef*(obs?Math.pow(ra/80,1.4):1)*(res?0.95:1);
  const k=obs?1+(75-ra)/10:(res?0.75:1);
  g+=loop(nf,npef,1,'var(--line)',1.6,1)+loop(fvc,pef,r6bcl(k,0.6,5),obs?'var(--bad)':(res?'var(--saf)':'var(--ok)'),3);
  g+=T(X(6),Y(8),'dashed = normal',{a:'end',s:10,c:'var(--mute)'});
  // bars
  const B=[['FEV1/FVC',ra,100,[70,100],obs],['TLC',tlc,160,[80,120],res||hyp],['RV',rv,250,[80,120],trap],['DLCO',dl,160,[80,120],dlo||dhi]];
  const bx=260,bw=200;
  g+=T(bx,12,'Value vs normal range',{s:11.5,w:700});
  B.forEach((q,i)=>{const y0=26+i*30,sc=x=>bx+x/q[2]*bw;
   g+=`<rect x="${bx}" y="${y0+8}" width="${bw}" height="12" rx="3" fill="var(--soft)"/><rect x="${sc(q[3][0])}" y="${y0+8}" width="${sc(q[3][1])-sc(q[3][0])}" height="12" fill="var(--ok-bg)" stroke="var(--ok)" stroke-width="1"/>`;
   g+=`<rect x="${bx}" y="${y0+11}" width="${Math.max(2,sc(q[1])-bx)}" height="6" rx="2" fill="${q[4]?'var(--bad)':'var(--vio)'}"/>`;
   g+=T(bx,y0+5,q[0],{s:10.5,w:700})+T(bx+bw,y0+5,q[1]+(i?'%':''),{a:'end',s:10.5,w:800,c:q[4]?'var(--bad)':'var(--ink)'});});
  g+=T(bx,150,'green = normal (ratio ≥70; others 80-120%)',{s:9,c:'var(--mute)'});
  // three steps
  const st=[
   ['1 Spirometry',obs?`Ratio ${ra}% &lt;70: OBSTRUCTION`+(bd>=12?`; FEV1 +${bd}%: reversible`:`; FEV1 +${bd}%: not reversible`):`Ratio ${ra}%: no obstruction`,obs],
   ['2 Volumes',res?`TLC ${tlc}%: RESTRICTED`:hyp?`TLC ${tlc}%: HYPERINFLATED`:`TLC ${tlc}%: normal`+(trap?`; RV ${rv}%: gas trapping`:''),res||hyp||trap],
   ['3 Diffusion',dlo?`DLCO ${dl}%: REDUCED`:dhi?`DLCO ${dl}%: HIGH`:`DLCO ${dl}%: preserved`,dlo||dhi]];
  if(hyp&&trap)st[1][1]+=`; RV ${rv}%: gas trapping`;
  st.forEach((s,i)=>{const x0=30+i*150;g+=`<rect x="${x0}" y="168" width="140" height="60" rx="9" fill="${s[2]?'var(--saf-bg)':'var(--panel)'}" stroke="${s[2]?'var(--saf)':'var(--line)'}" stroke-width="2"/>`+T(x0+70,184,s[0],{a:'middle',s:11,w:800});
   const words=s[1].split(' ');let line='',ln=0;words.forEach(w=>{if((line+' '+w).replace(/&lt;/g,'<').length>24){g+=T(x0+70,200+ln*12,line,{a:'middle',s:9.5});ln++;line=w;}else line=line?line+' '+w:w;});g+=T(x0+70,200+ln*12,line,{a:'middle',s:9.5});
   if(i<2)g+=T(x0+145,200,'→',{a:'middle',s:12,c:'var(--mute)'});});
  sv.innerHTML=g;
  S.forEach((s,i)=>{b.querySelector('.f'+i).textContent=v[i]+' '+s[1];});
  let vd;
  if(obs&&res)vd='Obstruction with a low TLC: a <b>possible mixed disorder</b>; full PFTs and specialist review.';
  else if(obs){vd='<b>Obstruction</b>'+(hyp?' with hyperinflation':'')+(trap?(hyp?' and':' with')+' gas trapping':'')+'. '+(bd>=12?'A significant bronchodilator response (≥12%, and ≥200 mL in an adult) suggests <b>asthma</b>.':'No significant bronchodilator response: suspect <b>COPD</b>.')+(dlo?' The low DLCO points to <b>emphysema</b> (loss of alveolar-capillary surface).':'');}
  else if(res)vd=dlo?'<b>Parenchymal restriction</b>: small lungs with a low DLCO, so the lung tissue itself is diseased (e.g. interstitial lung disease, fibrosis).':'<b>Extra-parenchymal restriction</b>: small lungs with a preserved DLCO, so the problem is the chest wall, obesity or the muscles.';
  else if(dlo)vd='<b>Isolated low DLCO</b>: airways and volumes normal. Think anemia, pulmonary vascular disease (pulmonary embolism, pulmonary hypertension), early ILD, non-obstructive emphysema or pneumonia.';
  else if(hyp)vd=trap?'Hyperinflation without obstruction on these numbers; check the ratio against the LLN.':'TLC high but RV normal: on the 2021 flow this reads as <b>large lungs</b> rather than hyperinflation.';
  else if(trap)vd='Gas trapping (RV &gt;120%) with a normal TLC and ratio; look again for obstruction against the LLN.';
  else vd='<b>Normal</b> spirometry, lung volumes and diffusion.';
  if(dhi)vd+=' A <b>high DLCO</b> suggests increased pulmonary blood flow (shunt, asthma, obesity), erythrocytosis or alveolar hemorrhage.';
  info.innerHTML=`<b>${pk>=0?P[pk].n+': ':''}reading.</b> ${vd}<div class="small" style="margin-top:6px">Cut-offs use the fixed values from the slides (0.7, 80%, 120%); the current standard uses the patient's LLN and ULN (5th and 95th percentiles). The DLCO band here is a stand-in for its LLN and ULN.</div>`;
 };
 S.forEach((s,i)=>{b.querySelector('.r'+i).oninput=e=>{v[i]=r6bcl(+e.target.value,s[2],s[3]);pk=-1;setPills(b.querySelector('.pp'),-1);draw();};});
 b.querySelectorAll('.pp .pill').forEach(p=>p.onclick=()=>{pk=+p.dataset.i;v=P[pk].v.slice();setPills(b.querySelector('.pp'),pk);S.forEach((s,i)=>{b.querySelector('.r'+i).value=v[i];});draw();});
 draw();
};

/* ---- dynamic hyperinflation ---- */
V.r6bdh=el=>{
 const b=frame(el,{t:'Dynamic hyperinflation during exercise'});
 let m=0,ex=0;
 b.innerHTML=`<div class="vctl"><span class="small">Lung:</span>${pills(['Normal lung','COPD'],0,'pm')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Exercise intensity: <b class="fe"></b></label><input type="range" min="0" max="100" step="1" value="0" class="rng2 re" aria-label="Exercise intensity"></div>
 <svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const PV=V0=>18+6*Math.log(V0/(100-V0)); // pressure for a volume (% TLC)
 const draw=()=>{
  const I=ex/100,rr=Math.round(12+28*I);
  let eelv,vt;
  if(m===0){eelv=50-3*I;vt=10+30*I;}
  else{eelv=65+16*I;vt=Math.min(10+30*I,93-eelv);}
  const eilv=eelv+vt,irv=100-eilv;
  // left: volume-time
  const X=t=>40+t/12*230,Y=v0=>205-v0/100*185;
  let g=T(40,12,'Lung volume (% of TLC)',{s:11.5,w:700});
  [0,25,50,75,100].forEach(q=>{g+=`<line x1="40" x2="270" y1="${Y(q)}" y2="${Y(q)}" stroke="var(--line)" ${q===100?'stroke-width="2"':''}/>`+T(35,Y(q)+4,q,{a:'end',s:9.5,c:'var(--mute)'});});
  g+=T(268,Y(100)-4,'TLC',{a:'end',s:10,w:700,c:'var(--mute)'});
  const rest=m===0?50:65;
  g+=`<line x1="40" x2="270" y1="${Y(rest)}" y2="${Y(rest)}" stroke="var(--vio)" stroke-dasharray="5 4"/>`+T(268,Y(rest)+12,'EELV at rest',{a:'end',s:10,c:'var(--vio)'});
  const per=60/rr;let d='';const N=Math.ceil(12/per);
  for(let i=0;i<=N*40;i++){const t=i/40*per;if(t>12)break;const ph=(t%per)/per;const y=ph<0.4?eelv+vt*Math.sin(Math.PI/2*ph/0.4):eelv+vt*Math.pow(1-(ph-0.4)/0.6,1.6);d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(y).toFixed(1);}
  g+=`<path d="${d}" fill="none" stroke="var(--saf)" stroke-width="2.4"/>`;
  g+=`<line x1="40" x2="270" y1="${Y(eelv)}" y2="${Y(eelv)}" stroke="var(--bad)" stroke-width="1.2" opacity="${m===1&&I>0.05?1:0}"/>`;
  g+=T(155,222,'Time: 12 seconds of breathing',{a:'middle',s:10,c:'var(--mute)'});
  // right: PV curve
  const PX=p=>300+p/40*165,PY=v0=>205-v0/100*185;
  g+=T(300,12,'Pressure-volume curve',{s:11.5,w:700});
  let c='';for(let v0=3;v0<=97;v0+=1){c+=(v0>3?'L':'M')+PX(r6bcl(PV(v0),0,40)).toFixed(1)+' '+PY(v0).toFixed(1);}
  g+=`<line x1="300" x2="465" y1="205" y2="205" stroke="var(--line)"/><line x1="300" x2="300" y1="20" y2="205" stroke="var(--line)"/>`+T(465,220,'Pressure',{a:'end',s:10,c:'var(--mute)'});
  g+=`<path d="${c}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  const p1=PV(eelv),p2=PV(Math.min(97,eilv));
  g+=`<rect x="${PX(p1)}" y="${PY(eilv)}" width="${Math.max(1,PX(p2)-PX(p1))}" height="${PY(eelv)-PY(eilv)}" fill="var(--saf-bg)" stroke="var(--saf)"/>`;
  g+=T(PX(p1)-4,PY(eelv)+4,'EELV',{a:'end',s:9.5,c:'var(--vio)',h:1})+T(PX(p1)-4,PY(eilv)+4,'end-insp',{a:'end',s:9.5,c:'var(--saf)',h:1});
  const dp=(p2-p1),per10=dp/vt*10;
  g+=T(460,195,`pressure per 10% of TLC: ${per10.toFixed(1)}`,{a:'end',s:10,w:700,c:per10>3.5?'var(--bad)':'var(--ok)',h:1});
  sv.innerHTML=g;
  b.querySelector('.fe').textContent=ex===0?'rest':ex+'%';
  const te=(per*0.6).toFixed(1);
  let tx=m===0?`Breathing ${rr}/min leaves ${te} s to breathe out, still enough: the lung returns to the same end-expiratory volume and tidal volume grows into the reserve above.`:
   (I<0.05?'At rest the COPD lung already sits higher (about 65% of TLC) because narrowed airways empty slowly.':`At ${rr}/min only ${te} s are left to breathe out, so each breath starts before the last has emptied: end-expiratory volume has climbed to ${Math.round(eelv)}% of TLC.`+(vt<20?' Tidal volume is now squeezed against TLC and cannot rise: this is when breathlessness stops exercise.':''));
  info.innerHTML=`<b>${m===0?'Normal lung':'COPD'}: EELV ${Math.round(eelv)}%, tidal volume ${Math.round(vt)}%, inspiratory reserve ${Math.round(irv)}% of TLC.</b><div class="rx">${tx}</div><div class="small">Breaths near the flat top of the curve need more pressure for the same volume, so the work of each breath rises. Bronchodilators ("lung emptyers") lower EELV. Volumes are illustrative, shaped like the slide's figure.</div>`;
 };
 b.querySelector('.re').oninput=e=>{ex=r6bcl(+e.target.value,0,100);draw();};
 b.querySelectorAll('.pm .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;setPills(b.querySelector('.pm'),m);draw();});
 draw();
};

/* ---- airway drug targets ---- */
V.r6bdrug=el=>{
 const b=frame(el,{t:'Where each airway drug acts'});
 const D=[
  {n:'β2 agonist',hi:['b2','gs','ac','camp','rel'],x:[],ex:'SABA: salbutamol, terbutaline (4-6 h). LABA: formoterol, salmeterol, indacaterol.',mo:'Stimulates β2 receptors → Gs → adenylate cyclase → ↑ cAMP → smooth muscle relaxation; also ↑ mucociliary clearance, ↓ mast cell mediator release.',se:'Tremor, nervousness, insomnia, palpitations, tachycardia, flushing, hypotension, hypokalemia, hypoxemia. Overuse → tachyphylaxis. Never LABA alone in asthma.'},
  {n:'Antimuscarinic',hi:[],x:['m3'],ex:'Ipratropium (SAMA, 4-6 h); tiotropium and other LAMAs (about 24 h). Atropine limited by systemic effects.',mo:'Blocks ACh at M3: prevents vagal bronchoconstriction and mucus secretion. Cholinergic tone is greatest in large airways.',se:'Dry mouth, raised intraocular pressure, urinary retention, tachycardia. Ipratropium is poorly absorbed, so systemic effects are rare.'},
  {n:'Theophylline',hi:['camp','rel'],x:['pde','aden'],ex:'Theophylline (1,3-dimethylxanthine); caffeine is a weak relative (<5 mg/kg improves FEV1 5-18% for 2-4 h).',mo:'Weak, non-selective PDE inhibitor (cAMP is broken down more slowly); adenosine A1/A2 antagonist; prevents mast cell mediator release; prostaglandin antagonism; inhibits Ca2+ influx.',se:'A minor add-on in the slides (e.g. 1997 COPD care, severe asthma continuum).'},
  {n:'Roflumilast (PDE4)',hi:['camp'],x:['pde'],ex:'Roflumilast.',mo:'Selective PDE4 inhibitor: anti-inflammatory (cAMP preserved in inflammatory cells).',se:'GI: nausea, vomiting, diarrhea. For severe COPD with chronic bronchitis, to reduce exacerbations.'},
  {n:'Montelukast (LTRA)',hi:[],x:['lt'],ex:'Montelukast, zafirlukast (oral).',mo:'Blocks the cysteinyl leukotriene receptor (CysLT1) for LTC4, LTD4, LTE4: inhibits bronchoconstriction from cold air, exercise and other challenges; anti-inflammatory.',se:'Rare (nausea). Uses: allergic rhinitis, exercise-induced bronchoconstriction, post-viral hyperreactivity in children; second-line asthma controller.'},
  {n:'Inhaled steroid',hi:['gr','b2'],x:['infl'],ex:'Beclomethasone, fluticasone, budesonide, ciclesonide, mometasone (inhaled); prednisone (oral); hydrocortisone, methylprednisolone (IV).',mo:'Binds the glucocorticoid receptor → lipocortin (PLA2 inhibition), fewer and shorter-lived inflammatory cells, less mucus and leak, fewer cytokines; ↑ β2 receptors (reverses tachyphylaxis). Onset 4-8 h.',se:'Inhaled: sore mouth, hoarseness, thrush. Oral: many. Cleared by CYP3A4: ritonavir, itraconazole, clarithromycin can cause Cushing\'s.'},
  {n:'Biologic',hi:[],x:['ige','il5'],ex:'Omalizumab (anti-IgE); mepolizumab, reslizumab (anti-IL-5); benralizumab (anti-IL-5Rα); dupilumab (IL-4/13); tezepelumab (TSLP).',mo:'Act upstream of the muscle: remove IgE (fewer mast cell triggers) or IL-5 (fewer eosinophils), or block IL-4/13 or TSLP.',se:'For severe asthma selected by phenotype (IgE, blood eosinophils). SC or IV every 2-8 weeks.'}];
 let k=0;
 b.innerHTML=`<div class="vctl">${pills(D.map(x=>x.n),0,'pd')}</div><svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const box=(id,x,y,w,h,lab,d)=>{const on=d.hi.includes(id),off=d.x.includes(id);
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${on?'var(--ok-bg)':off?'var(--bad-bg)':'var(--panel)'}" stroke="${on?'var(--ok)':off?'var(--bad)':'var(--line)'}" stroke-width="${on||off?2.4:1.2}"/>`+T(x+w/2,y+h/2+4,lab,{a:'middle',s:10.5,w:on||off?800:600});
  if(off)s+=`<line x1="${x+3}" y1="${y+3}" x2="${x+w-3}" y2="${y+h-3}" stroke="var(--bad)" stroke-width="2.4"/><line x1="${x+w-3}" y1="${y+3}" x2="${x+3}" y2="${y+h-3}" stroke="var(--bad)" stroke-width="2.4"/>`;
  return s;};
 const ar=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mute)" stroke-width="1.4" marker-end="url(#r6bar)"/>`;
 const draw=()=>{
  const d=D[k];
  let g=`<defs><marker id="r6bar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>`;
  g+=`<rect x="40" y="60" width="400" height="140" rx="22" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/>`+T(240,215,'Airway smooth muscle cell',{a:'middle',s:11,w:700,c:'var(--rose)'});
  // outside triggers
  g+=T(95,18,'Epinephrine',{a:'middle',s:10,c:'var(--mute)'})+T(345,18,'Vagus: ACh',{a:'middle',s:10,c:'var(--mute)'})+T(430,18,'Leukotrienes',{a:'middle',s:10,c:'var(--mute)'});
  g+=box('ige',150,22,60,24,'IgE',d)+box('il5',215,22,60,24,'IL-5',d)+box('aden',8,48,52,24,'A1/A2',d);
  g+=T(212,14,'mast cell / eosinophil',{a:'middle',s:9.5,c:'var(--mute)'});
  g+=box('b2',65,48,60,24,'β2',d)+box('m3',315,48,60,24,'M3',d)+box('lt',395,48,60,24,'CysLT1',d);
  g+=box('gs',65,88,60,22,'Gs',d)+box('ac',65,120,60,22,'AC',d)+box('camp',65,152,60,22,'↑ cAMP',d)+box('pde',140,152,60,22,'PDE',d);
  g+=box('rel',135,120,70,22,'RELAX',d);
  g+=box('gq',315,88,60,22,'Gq → PLC',d)+box('ca',315,120,60,22,'IP3 → Ca2+',d)+box('con',315,152,80,22,'CONTRACT',d);
  g+=`<ellipse cx="255" cy="118" rx="44" ry="26" fill="var(--panel)" stroke="var(--line)"/>`+T(255,104,'nucleus',{a:'middle',s:9.5,c:'var(--mute)'});
  g+=box('gr',223,110,64,20,'GR',d)+box('infl',203,166,104,22,'inflammation',d);
  g+=ar(95,72,95,88)+ar(95,110,95,120)+ar(95,142,95,152)+ar(125,160,138,142)+ar(140,163,127,163)+ar(255,130,255,166)+ar(345,72,345,88)+ar(345,110,345,120)+ar(345,142,345,152)+ar(425,72,375,160);
  g+=T(130,192,'PDE breaks cAMP down',{a:'middle',s:9,c:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>${d.n}</b><table class="tbl" style="margin-top:6px"><tr><td><b>Drugs</b></td><td>${d.ex}</td></tr><tr><td><b>How</b></td><td>${d.mo}</td></tr><tr><td><b>Side effects and use</b></td><td>${d.se}</td></tr></table>`;
 };
 b.querySelectorAll('.pd .pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;setPills(b.querySelector('.pd'),k);draw();});
 draw();
};
SIDE.add('r6bdrug');

VMAPX['r6-pft']=Object.assign(VMAPX['r6-pft']||{},{'Reading a full report in three steps':['r6bpft']});
VMAPX['r6-obstr']=Object.assign(VMAPX['r6-obstr']||{},{'Dynamic hyperinflation':['r6bdh']});
VMAPX['r6-pharm']=Object.assign(VMAPX['r6-pharm']||{},{'How airway tone is controlled':['r6bdrug']});

/* ================= WEEK 7 VISUALS (first half): oxygen carriage, the A-a gradient, blood gases ================= */
Object.assign(VTXT,{
r7aodc:['The dissociation curve: loading, unloading and CO','Pick a blood state, then drag arterial PO2. The grey curve is normal blood for comparison; the panel compares true O2 content with what a pulse oximeter would show.','The curve is flat above about 60 mmHg, so loading in the lung is protected and SpO2 stays high while PO2 falls a long way; the steep part lets tissues unload a lot of O2 for a small fall in PO2. Dissolved O2 adds only 0.003 mL/100 mL per mmHg. Anemia and CO both cut O2 content with a normal PaO2, and CO also shifts the curve left and fools the pulse oximeter.'],
r7aaa:['Alveolar gas equation and the A-a gradient','Pick a gas from the slides, or drag age, PaCO2 and PaO2 (room air, sea level). The bars compare calculated alveolar PO2 with measured arterial PO2; the tree lights the mechanism that fits.','PAO2 = 150 − PaCO2/0.8 on room air at sea level. A-a = PAO2 − PaO2, normal below age/4 + 4. A normal gradient with a high PaCO2 is hypoventilation; a raised gradient means shunt, diffusion limitation or (most often) V/Q mismatch, and can be present even when PaO2 looks normal.'],
r7aabg:['Reading a blood gas, step by step','Pick one of the five slide cases, or choose Custom and drag pH, PaCO2 and HCO3-. The gauges show each value against normal, and the expected range for the compensating value; the panel walks the five steps.','Find the primary disorder from the pH and the value that moves with it, then compare the other value with the expected compensation: respiratory acidosis +1 HCO3- per 10 PaCO2 acute, +3 chronic; respiratory alkalosis −2 acute, −5 chronic; metabolic acidosis PaCO2 −1 per 1 HCO3-; metabolic alkalosis +0.5 per 1. Far from expected means a second disorder.']
});
SIDE.add('r7aabg');

const r7acl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));
const r7asat=(p,p50)=>{const n=2.7;if(p<=0)return 0;const r=Math.pow(p50/p,n);return 1/(1+r);};
const r7af1=x=>(Math.round(x*10)/10).toString();

/* ---- oxygen-hemoglobin dissociation curve, anemia and CO ---- */
V.r7aodc=el=>{
 const b=frame(el,{t:'The dissociation curve: loading, unloading and CO'});
 const ST=[{n:'Normal blood',hb:15,co:0,p50:26.8,tx:'Hb 15 g/100 mL, no carbon monoxide.'},
  {n:'Anemia',hb:8,co:0,p50:26.8,tx:'Hb 8 g/100 mL: the saturation curve is unchanged, but there is less hemoglobin to fill.'},
  {n:'CO poisoning',hb:15,co:0.4,p50:16,tx:'40% of hemoglobin is carboxyhemoglobin (CO binds about 240 times more tightly than O2); the rest is shifted left.'}];
 let s=0,po=95;
 b.innerHTML=`<div class="vctl"><span class="small">Blood:</span>${pills(ST.map(x=>x.n),0,'pst')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Arterial PO2: <b class="pov"></b> mmHg</label><input type="range" min="10" max="110" step="1" value="${po}" class="rng2 rpo" aria-label="Arterial PO2"></div>
 <svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=p=>48+p/110*300,Y=v=>200-v*170; // v = fraction of normal Hb that carries O2 (0-1)
 const curve=(f)=>{let d='';for(let p=1;p<=110;p+=1){d+=(p>1?'L':'M')+X(p).toFixed(1)+' '+Y(f(p)).toFixed(1);}return d;};
 const draw=()=>{
  const S=ST[s];
  const scale=S.hb/15*(1-S.co); // carrying hemoglobin as a fraction of normal
  const f=p=>scale*r7asat(p,S.p50);
  let g=`<rect x="${X(60)}" y="30" width="${X(110)-X(60)}" height="170" fill="var(--ok-bg)" opacity=".6"/><rect x="${X(10)}" y="30" width="${X(60)-X(10)}" height="170" fill="var(--sky-bg)" opacity=".5"/>`;
  g+=T((X(60)+X(110))/2,44,'flat: loading protected',{a:'middle',s:10.5,c:'var(--ok)',w:700,h:1})+T((X(10)+X(60))/2,44,'steep: tissues unload',{a:'middle',s:10.5,c:'var(--sky)',w:700,h:1});
  [0,0.25,0.5,0.75,1].forEach(v=>{g+=`<line x1="48" x2="348" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(43,Y(v)+4,Math.round(v*100),{a:'end',s:9.5,c:'var(--mute)'})+T(353,Y(v)+4,r7af1(v*20.8),{s:9.5,c:'var(--mute)'});});
  [20,40,60,80,100].forEach(p=>{g+=T(X(p),214,p,{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=T(198,228,'PO2 (mmHg)',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=T(8,22,'% of normal Hb carrying O2',{s:10.5,w:700})+T(380,22,'mL O2/100 mL',{a:'middle',s:10.5,w:700});
  g+=`<path d="${curve(p=>r7asat(p,26.8))}" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 4"/>`;
  g+=`<path d="${curve(f)}" fill="none" stroke="var(--vio)" stroke-width="3.5"/>`;
  // dissolved O2 (as a fraction of 20.8 mL)
  g+=`<path d="M${X(0)} ${Y(0)} L${X(110)} ${Y(0.003*110/20.8)}" stroke="var(--saf)" stroke-width="2"/>`+T(X(108),Y(0.003*110/20.8)-6,'dissolved',{a:'end',s:10,c:'var(--saf)',w:700,h:1});
  const y0=f(po);
  g+=`<line x1="${X(po)}" x2="${X(po)}" y1="${Y(0)}" y2="${Y(y0)}" stroke="var(--vio)" stroke-dasharray="3 3"/><circle cx="${X(po)}" cy="${Y(y0)}" r="6" fill="var(--vio)" stroke="var(--panel)" stroke-width="2"/>`;
  // side gauge: content vs oximeter
  const sat=r7asat(po,S.p50),bound=1.39*S.hb*(1-S.co)*sat,diss=0.003*po,cont=bound+diss;
  const spo2=Math.min(100,((1-S.co)*sat+S.co)*100);
  g+=`<rect x="395" y="30" width="30" height="170" rx="6" fill="var(--panel)" stroke="var(--line)"/><rect x="395" y="${Y(cont/20.8)}" width="30" height="${Y(0)-Y(cont/20.8)}" rx="6" fill="var(--vio)" opacity=".85"/>`+T(410,Y(cont/20.8)-5,r7af1(cont),{a:'middle',s:11,w:800,c:'var(--vio)',h:1})+T(410,214,'content',{a:'middle',s:9.5,c:'var(--mute)'});
  g+=`<rect x="440" y="30" width="30" height="170" rx="6" fill="var(--panel)" stroke="var(--line)"/><rect x="440" y="${Y(spo2/100)}" width="30" height="${Y(0)-Y(spo2/100)}" rx="6" fill="var(--saf)" opacity=".8"/>`+T(455,Y(spo2/100)-5,Math.round(spo2)+'%',{a:'middle',s:11,w:800,c:'var(--saf)',h:1})+T(455,214,'SpO2',{a:'middle',s:9.5,c:'var(--mute)'});
  sv.innerHTML=g;
  b.querySelector('.pov').textContent=po;
  let tx='';
  if(s===0)tx=po>=60?'On the flat part: a fall in PO2 barely changes saturation, so the pulse oximeter is slow to show trouble.':'On the steep part: each mmHg lost now costs a lot of saturation; this is where tissues unload O2.';
  if(s===1)tx='PaO2 and SpO2 look normal, yet content is about half: <b>hypoxia without hypoxemia</b>.';
  if(s===2)tx='PaO2 can be normal and the oximeter reads high (it counts COHb as oxygenated), but true content is far lower and the left shift holds on to the O2 that is bound.';
  info.innerHTML=`<b>${S.n} at PO2 ${po}:</b> O2 content ≈ ${r7af1(bound)} bound + ${(diss).toFixed(2)} dissolved = <b>${r7af1(cont)} mL/100 mL</b> (normal about 20 at PaO2 100). Pulse oximeter about <b>${Math.round(spo2)}%</b>.<div class="rx">${tx}</div><p class="small" style="margin:6px 0 0">${S.tx} Curve drawn from a standard saturation model; content = 1.39 × Hb × saturation + 0.003 × PO2.</p>`;
 };
 b.querySelector('.rpo').oninput=e=>{po=r7acl(+e.target.value,10,110);draw();};
 b.querySelectorAll('.pst .pill').forEach(q=>q.onclick=()=>{s=+q.dataset.i;setPills(b.querySelector('.pst'),s);draw();});
 draw();
};

/* ---- alveolar gas equation and the A-a gradient ---- */
V.r7aaa=el=>{
 const b=frame(el,{t:'Alveolar gas equation and the A-a gradient'});
 const P=[{n:'Slide example',age:50,co2:65,o2:56,tx:'50-year-old man (Gas Exchange lecture). Options were pneumonia, opiate overdose, influenza, cardiac shunt.'},
  {n:'Case 1',age:23,co2:74,o2:50,tx:'23-year-old man in the ER with decreased level of consciousness.'},
  {n:'Case 2',age:38,co2:20,o2:90,tx:'38-year-old woman with sudden dyspnea.'},
  {n:'Case 3',age:52,co2:52,o2:46,tx:'52-year-old woman in the ER with decreased level of consciousness.'},
  {n:'Case 4',age:65,co2:74,o2:50,tx:'65-year-old man seen in clinic.'},
  {n:'Case 5',age:43,co2:32,o2:98,tx:'43-year-old man on the ward with dyspnea.'}];
 let k=0,age=P[0].age,co2=P[0].co2,o2=P[0].o2;
 const sl=(cls,lab,min,max,v)=>`<div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">${lab}: <b class="${cls}v"></b></label><input type="range" min="${min}" max="${max}" step="1" value="${v}" class="rng2 ${cls}" aria-label="${lab}"></div>`;
 b.innerHTML=`<div class="vctl"><span class="small">Gas:</span>${pills(P.map(x=>x.n),0,'pp')}</div>${sl('rag','Age (years)',18,90,age)}${sl('rco','PaCO2 (mmHg)',15,90,co2)}${sl('ro2','PaO2 (mmHg)',30,120,o2)}
 <svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const Y=v=>190-v/150*160;
 const sync=()=>{[['rag',age],['rco',co2],['ro2',o2]].forEach(([c,v])=>{b.querySelector('.'+c).value=v;b.querySelector('.'+c+'v').textContent=v;});};
 const draw=()=>{
  const PA=150-co2/0.8,grad=PA-o2,lim=age/4+4,hi=grad>=lim,hyp=o2<80,hiCO2=co2>42;
  let g='';
  [0,50,100,150].forEach(v=>{g+=`<line x1="40" x2="200" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(35,Y(v)+4,v,{a:'end',s:9.5,c:'var(--mute)'});});
  g+=T(8,18,'PO2 (mmHg)',{s:10.5,w:700});
  g+=`<rect x="60" y="${Y(Math.max(0,PA))}" width="50" height="${Y(0)-Y(Math.max(0,PA))}" rx="6" fill="var(--sky)" opacity=".8"/>`+T(85,Y(Math.max(0,PA))-6,'PAO2 '+r7af1(PA),{a:'middle',s:11,w:800,c:'var(--sky)',h:1})+T(85,206,'alveolar (calc)',{a:'middle',s:9.5,c:'var(--mute)'});
  g+=`<rect x="130" y="${Y(o2)}" width="50" height="${Y(0)-Y(o2)}" rx="6" fill="var(--vio)" opacity=".85"/>`+T(155,Y(o2)-6,'PaO2 '+o2,{a:'middle',s:11,w:800,c:'var(--vio)',h:1})+T(155,206,'arterial (gas)',{a:'middle',s:9.5,c:'var(--mute)'});
  if(grad>0){g+=`<line x1="120" x2="120" y1="${Y(PA)}" y2="${Y(o2)}" stroke="${hi?'var(--bad)':'var(--ok)'}" stroke-width="3"/>`+T(120,(Y(PA)+Y(o2))/2+4,'A-a',{a:'middle',s:10.5,w:800,c:hi?'var(--bad)':'var(--ok)',h:1});}
  // mechanism tree
  const on=(c)=>c?'var(--vio)':'var(--line)',tc=(c)=>c?'var(--ink)':'var(--mute)';
  const box=(x,y,w,t1,t2,c)=>`<rect x="${x}" y="${y}" width="${w}" height="38" rx="9" fill="${c?'var(--vio-bg)':'var(--panel)'}" stroke="${on(c)}" stroke-width="${c?2.5:1.2}"/>`+T(x+w/2,y+16,t1,{a:'middle',s:11,w:800,c:tc(c)})+T(x+w/2,y+31,t2,{a:'middle',s:9.5,c:tc(c)});
  const nrm=hyp&&!hi,rai=hi;
  g+=box(262,10,190,'Low PaO2? (< 80)',hyp?'yes: hypoxemia':'no: PaO2 normal',hyp);
  g+=`<path d="M300 48 L270 70 M414 48 L444 70" stroke="var(--line)" stroke-width="1.5" fill="none"/>`;
  g+=box(220,70,120,'A-a normal','< '+r7af1(lim),!hi);
  g+=box(350,70,120,'A-a raised','≥ '+r7af1(lim),hi);
  g+=box(220,124,120,hiCO2?'Hypoventilation':'Low FiO2 / altitude',hiCO2?'PaCO2 high':'PaCO2 not high',nrm);
  g+=box(350,124,120,'Shunt / diffusion','100% O2 test, DLCO',rai);
  g+=box(350,172,120,'V/Q mismatch','most common',rai);
  if(!hyp&&!hi)g+=T(280,186,'no oxygenation problem',{a:'middle',s:11,w:700,c:'var(--ok)'});
  sv.innerHTML=g;
  let verdict;
  if(hi)verdict=`<b>Raised gradient</b> (${r7af1(grad)} vs normal &lt; ${r7af1(lim)}): the lung is not transferring O2 normally, so shunt, diffusion limitation or V/Q mismatch${hiCO2?', on top of hypoventilation (high PaCO2)':''}.${!hyp?' PaO2 looks normal only because the low PaCO2 has raised the alveolar PO2.':''}`;
  else if(hyp)verdict=hiCO2?`<b>Normal gradient with a high PaCO2</b>: hypoventilation explains the low PaO2 (e.g. opiate or other drug overdose, neuromuscular weakness).`:`<b>Normal gradient without a high PaCO2</b>: think of low inspired O2 (altitude).`;
  else verdict=`<b>PaO2 and gradient normal</b>: no oxygenation problem.`;
  info.innerHTML=`<b>PAO2 = 150 − ${co2}/0.8 = ${r7af1(PA)}</b>; A-a = ${r7af1(PA)} − ${o2} = <b>${r7af1(grad)}</b>; normal at ${age} is below ${age}/4 + 4 = ${r7af1(lim)}.<div class="rx">${verdict}</div>${k>=0?`<p class="small" style="margin:6px 0 0">${P[k].tx}</p>`:''}`;
 };
 b.querySelectorAll('.pp .pill').forEach(q=>q.onclick=()=>{k=+q.dataset.i;setPills(b.querySelector('.pp'),k);({age,co2,o2}=P[k]);sync();draw();});
 [['rag',v=>age=r7acl(v,18,90)],['rco',v=>co2=r7acl(v,15,90)],['ro2',v=>o2=r7acl(v,30,120)]].forEach(([c,fn])=>{b.querySelector('.'+c).oninput=e=>{fn(+e.target.value);b.querySelector('.'+c+'v').textContent=e.target.value;k=-1;setPills(b.querySelector('.pp'),-1);draw();};});
 sync();draw();
};

/* ---- the five steps of blood-gas interpretation ---- */
const r7aread=(ph,pc,hc)=>{
 const out={steps:[],exp:null,expVar:null,prim:''};
 const acid=ph<7.38,alk=ph>7.42;
 out.steps.push(acid?`pH ${ph.toFixed(2)}: <b>acidemia</b>.`:alk?`pH ${ph.toFixed(2)}: <b>alkalemia</b>.`:`pH ${ph.toFixed(2)}: within 7.38-7.42 (look at which side of 7.40 it sits).`);
 let prim='';
 const rA=pc>42,rL=pc<38,mA=hc<22,mL=hc>26;
 if(acid){if(rA&&mA)prim='mixA';else if(rA)prim='RA';else if(mA)prim='MA';}
 else if(alk){if(rL&&mL)prim='mixL';else if(rL)prim='RL';else if(mL)prim='ML';}
 else{if(rA&&mL)prim=ph<7.40?'RA':'ML';else if(rL&&mA)prim=ph<7.40?'MA':'RL';else if(!rA&&!rL&&!mA&&!mL)prim='N';}
 const NM={RA:'respiratory acidosis',RL:'respiratory alkalosis',MA:'metabolic acidosis',ML:'metabolic alkalosis'};
 out.prim=prim;
 if(prim==='N'){out.steps.push('PaCO2 and HCO3- are both normal: <b>no acid-base disorder</b>.');return out;}
 if(prim==='mixA'){out.steps.push('Both a high PaCO2 and a low HCO3- push the pH down: <b>mixed respiratory and metabolic acidosis</b>.');return out;}
 if(prim==='mixL'){out.steps.push('Both a low PaCO2 and a high HCO3- push the pH up: <b>mixed respiratory and metabolic alkalosis</b>.');return out;}
 if(!prim){out.steps.push('Neither PaCO2 nor HCO3- explains this pH: recheck the values (HCO3- is calculated from pH and PaCO2).');return out;}
 const why={RA:`PaCO2 ${pc} is high`,RL:`PaCO2 ${pc} is low`,MA:`HCO3- ${hc} is low`,ML:`HCO3- ${hc} is high`}[prim];
 out.steps.push(`${why}, which explains the pH: primary <b>${NM[prim]}</b>.`);
 const tol=2;
 if(prim==='RA'||prim==='RL'){
  const d=Math.abs(pc-40),ac=prim==='RA'?24+0.1*d:24-0.2*d,ch=prim==='RA'?24+0.3*d:24-0.5*d;
  out.exp={a:ac,c:ch};out.expVar='hc';
  const da=Math.abs(hc-ac),dc=Math.abs(hc-ch);
  let t;
  const lo=Math.min(ac,ch)-tol,hi=Math.max(ac,ch)+tol;
  if(da<=tol||dc<=tol)t=da<=dc?`HCO3- ${hc} matches the <b>acute</b> expectation (${r7af1(ac)}): acute ${NM[prim]}.`:`HCO3- ${hc} matches the <b>chronic</b> expectation (${r7af1(ch)}): chronic ${NM[prim]}.`;
  else if(hc>Math.min(ac,ch)&&hc<Math.max(ac,ch))t=`HCO3- ${hc} lies between acute (${r7af1(ac)}) and chronic (${r7af1(ch)}): partly compensated, or acute on chronic.`;
  else t=null;
  out.steps.push(t||`Expected HCO3- ${r7af1(ac)} (acute) to ${r7af1(ch)} (chronic).`);
  if(hc<lo)out.steps.push(`HCO3- ${hc} is lower than either: an <b>additional metabolic acidosis</b>.`);
  else if(hc>hi)out.steps.push(`HCO3- ${hc} is higher than either: an <b>additional metabolic alkalosis</b>.`);
  else out.steps.push('No other metabolic disorder.');
 }else{
  const e=prim==='MA'?40-(24-hc):40+0.5*(hc-24);
  out.exp={a:e};out.expVar='pc';
  out.steps.push('Not a respiratory primary, so step 3 does not apply.');
  out.steps.push('No second metabolic process to look for beyond the primary one.');
  if(Math.abs(pc-e)<=tol)out.steps.push(`Expected PaCO2 ${r7af1(e)}; measured ${pc}: <b>appropriate respiratory compensation</b>.`);
  else if(pc>e)out.steps.push(`Expected PaCO2 ${r7af1(e)}; measured ${pc} is higher: an <b>additional respiratory acidosis</b>.`);
  else out.steps.push(`Expected PaCO2 ${r7af1(e)}; measured ${pc} is lower: an <b>additional respiratory alkalosis</b>.`);
 }
 return out;
};
V.r7aabg=el=>{
 const b=frame(el,{t:'Reading a blood gas, step by step'});
 const C=[{n:'Case 1',ph:7.18,pc:74,hc:27,ox:'PaO2 50, A-a 7.5 (normal): hypoventilation.',who:'23 M, ER, decreased LOC'},
  {n:'Case 2',ph:7.48,pc:20,hc:20,ox:'PaO2 90 but A-a 35 (normal below 13.5): V/Q mismatch.',who:'38 F, sudden dyspnea'},
  {n:'Case 3',ph:7.30,pc:52,hc:26,ox:'PaO2 46, A-a 39 (normal below 17): V/Q mismatch (or shunt) as well as hypoventilation.',who:'52 F, ER, decreased LOC'},
  {n:'Case 4',ph:7.38,pc:74,hc:33,ox:'PaO2 50, A-a 7.5 (normal): hypoventilation.',who:'65 M, clinic'},
  {n:'Case 5',ph:7.34,pc:32,hc:16,ox:'PaO2 98, A-a 12 (normal): no oxygenation problem.',who:'43 M, ward, dyspnea'},
  {n:'Custom',ph:7.40,pc:40,hc:24,ox:'',who:'Your own values'}];
 let k=0,ph=C[0].ph,pc=C[0].pc,hc=C[0].hc;
 const sl=(cls,lab,min,max,st,v)=>`<div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">${lab}: <b class="${cls}v"></b></label><input type="range" min="${min}" max="${max}" step="${st}" value="${v}" class="rng2 ${cls}" aria-label="${lab}"></div>`;
 b.innerHTML=`<div class="vctl"><span class="small">Gas:</span>${pills(C.map(x=>x.n),0,'pc')}</div>${sl('rph','pH',6.9,7.7,0.01,ph)}${sl('rpc','PaCO2 (mmHg)',15,90,1,pc)}${sl('rhc','HCO3- (meq/L)',8,45,1,hc)}
 <svg viewBox="0 0 480 200" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const G=[{k:'ph',n:'pH',min:6.9,max:7.7,lo:7.38,hi:7.42,f:v=>v.toFixed(2)},{k:'pc',n:'PaCO2',min:15,max:90,lo:38,hi:42,f:v=>Math.round(v)},{k:'hc',n:'HCO3-',min:8,max:45,lo:22,hi:26,f:v=>Math.round(v)}];
 const sync=()=>{[['rph',ph,v=>v.toFixed(2)],['rpc',pc,v=>v],['rhc',hc,v=>v]].forEach(([c,v,f])=>{b.querySelector('.'+c).value=v;b.querySelector('.'+c+'v').textContent=f(v);});};
 const draw=()=>{
  const R=r7aread(ph,pc,hc),vals={ph,pc,hc};let g='';
  G.forEach((q,i)=>{const y=30+i*60,X=v=>110+(r7acl(v,q.min,q.max)-q.min)/(q.max-q.min)*350;
   g+=T(14,y+18,q.n,{s:12.5,w:800});
   g+=`<rect x="110" y="${y+6}" width="350" height="18" rx="9" fill="var(--panel)" stroke="var(--line)"/><rect x="${X(q.lo)}" y="${y+6}" width="${X(q.hi)-X(q.lo)}" height="18" fill="var(--ok-bg)" stroke="var(--ok)"/>`;
   g+=T(X(q.lo),y+38,q.f(q.lo),{a:'end',s:9.5,c:'var(--mute)'})+T(X(q.hi),y+38,q.f(q.hi),{s:9.5,c:'var(--mute)'});
   if(R.expVar===q.k){const a=R.exp.a,c=R.exp.c==null?a:R.exp.c,x1=X(Math.min(a,c)-2),x2=X(Math.max(a,c)+2);
    g+=`<rect x="${x1}" y="${y+2}" width="${Math.max(4,x2-x1)}" height="26" rx="6" fill="var(--vio-bg)" stroke="var(--vio)" stroke-dasharray="4 3" opacity=".9"/>`;
    g+=T((x1+x2)/2,y+52,R.exp.c==null?'expected':'expected: acute ↔ chronic',{a:'middle',s:9.5,c:'var(--vio)',w:700,h:1});
    if(R.exp.c!=null){g+=T(X(a),y+0,'A',{a:'middle',s:9.5,w:800,c:'var(--vio)',h:1})+T(X(c),y+0,'C',{a:'middle',s:9.5,w:800,c:'var(--vio)',h:1});}}
   const v=vals[q.k],out=v<q.lo||v>q.hi;
   g+=`<circle cx="${X(v)}" cy="${y+15}" r="8" fill="${out?'var(--bad)':'var(--ok)'}" stroke="var(--panel)" stroke-width="2"/>`;
   g+=T(X(v),y-2+(R.expVar===q.k?-8:0),q.f(v),{a:'middle',s:11,w:800,c:out?'var(--bad)':'var(--ok)',h:1});});
  sv.innerHTML=g;
  const c=C[k]||C[5];
  info.innerHTML=`<b>${k>=0?c.n+': '+c.who:'Custom values'}</b><ol class="steps" style="margin:6px 0 0">${R.steps.map(s=>`<li>${s}</li>`).join('')}</ol>${k>=0&&c.ox?`<div class="rx">Oxygenation: ${c.ox}</div>`:''}<p class="small" style="margin:6px 0 0">Expected values use the slide's ratios from PaCO2 40 and HCO3- 24, allowing about ±2.</p>`;
 };
 b.querySelectorAll('.pc .pill').forEach(q=>q.onclick=()=>{k=+q.dataset.i;setPills(b.querySelector('.pc'),k);({ph,pc,hc}=C[k]);sync();draw();});
 [['rph',v=>ph=r7acl(v,6.9,7.7),v=>v.toFixed(2)],['rpc',v=>pc=r7acl(v,15,90),v=>v],['rhc',v=>hc=r7acl(v,8,45),v=>v]].forEach(([cl,fn,f])=>{b.querySelector('.'+cl).oninput=e=>{fn(+e.target.value);b.querySelector('.'+cl+'v').textContent=f(+e.target.value);k=5;setPills(b.querySelector('.pc'),5);draw();};});
 sync();draw();
};

VMAPX['r7-gas']=Object.assign(VMAPX['r7-gas']||{},{'The oxygen-hemoglobin dissociation curve':['r7aodc'],'The alveolar gas equation and the A-a gradient':['r7aaa']});
VMAPX['r7-abg']=Object.assign(VMAPX['r7-abg']||{},{'Expected compensation: acute vs chronic':['r7aabg']});

/* ================= WEEK 7 (second half) VISUALS: dyspnea, IPF vs sarcoidosis, sleep study events ================= */
Object.assign(VTXT,{
r7bdysp:['Where is the dyspnea coming from?','Pick acute or chronic, then tap a branch (or its pill). The tree lights the path and the panel lists the causes on the module\'s algorithm; red ones are acutely life-threatening.','Start with the time course, then the compartment. Acute: cardiovascular (MI, tamponade, CHF) or respiratory (pleural, parenchymal, vascular, airway with wheeze or stridor). Chronic: cardiac, pulmonary (airway, alveoli, interstitium, vessels, pleura, chest wall) or other (anemia, anxiety, deconditioning, hyperthyroidism, metabolic acidosis).'],
r7bcase:['Case 1 vs case 2: read the PFTs','Pick a case (or both). Bars show each test as % of predicted against the 80% line; the panel lists the rest of the picture.','IPF shrinks the lungs and blocks gas transfer (TLC 56%, DLCO 52%) with a normal FEV1/FVC, in an older patient with crackles and clubbing. The sarcoidosis case has near-normal lung function and a normal exam despite an abnormal CT, and still needs a biopsy.'],
r7bpsg:['Scoring a sleep study','Pick an event to see the airflow, effort and oxygen channels, then drag the AHI to grade severity.','An apnea is no airflow for more than 10 s, a hypopnea a drop of at least 50%, each with an arousal or a 3% desaturation. Effort that keeps going means obstructive; no effort means central; effort that starts partway means mixed. AHI = apneas + hypopneas per hour: 5-15 mild, 15-30 moderate, 30 and up severe.']
});
SIDE.add('r7bcase');

const r7bcl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- dyspnea algorithm explorer ---- */
const R7B_DYSP=[
 {n:'Acute',sub:'minutes to hours',g:[
  {n:'Cardiovascular',b:[['Cardiovascular',['MI*','Cardiac tamponade*','CHF']]]},
  {n:'Respiratory',b:[['Pleural',['Pneumothorax (tension*)']],['Parenchymal',['Pneumonia']],['Vascular',['Pulmonary embolism*']],['Lower airway (wheeze)',['Asthma*','AECOPD','CHF']],['Upper airway (stridor)',['Aspiration*','Anaphylaxis*']]]}]},
 {n:'Chronic',sub:'weeks to months',g:[
  {n:'Cardiac',b:[['Pericardial',['Effusion','Cardiac tamponade*','Constriction']],['Myocardial',['Systolic dysfunction','Diastolic dysfunction','Restrictive cardiomyopathy']],['Valvular',['Stenosis','Regurgitation','Sub-valvular disease']],['Coronary',['Stable angina','Acute coronary syndrome*']],['Arrhythmia',['Atrial fibrillation','Bradyarrhythmia','Tachyarrhythmia']]]},
  {n:'Pulmonary',b:[['Airway obstruction',['Asthma','COPD','Bronchiectasis']],['Alveoli',['Pneumonia','ARDS','COPD','Neoplasm']],['Interstitium',['ILD','CHF','Sarcoidosis']],['Vessels',['Pulmonary embolism*','Pulmonary hypertension']],['Pleural',['Pleural effusions','Pleural thickening/masses']],['Chest wall',['Neuromuscular weakness','Kyphoscoliosis','Abdominal distention']]]},
  {n:'Other',b:[['Other',['Anemia','Anxiety','Deconditioning','Hyperthyroidism','Metabolic acidosis']]]}]}];
const R7B_GCOL=['var(--rose','var(--sky','var(--iod'];
V.r7bdysp=el=>{
 const b=frame(el,{t:'Where is the dyspnea coming from?'});
 let m=0,k=0;
 const flat=()=>{const L=[];R7B_DYSP[m].g.forEach((g,gi)=>g.b.forEach(x=>L.push({gi,gn:g.n,n:x[0],c:x[1]})));return L;};
 b.innerHTML=`<div class="vctl"><span class="small">Time course:</span>${pills(R7B_DYSP.map(x=>x.n),m,'pm')}</div><div class="vctl pbwrap"></div><svg viewBox="0 0 480 260" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),pw=b.querySelector('.pbwrap');
 const mkPills=()=>{pw.innerHTML=`<span class="small">Branch:</span>`+pills(flat().map(x=>x.n),k,'pb');pw.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{k=+p.dataset.i;draw();});};
 const draw=()=>{
  const L=flat();k=r7bcl(k,0,L.length-1);setPills(pw,k);
  const sel=L[k],G=R7B_DYSP[m].g;
  let g='';
  const bx=(x,y,w,h,t1,t2,on,col)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${on?col+'-bg)':'var(--panel)'}" stroke="${on?col+')':'var(--line)'}" stroke-width="${on?2:1}"/>`+T(x+w/2,y+(t2?15:h/2+4),t1,{a:'middle',s:11,w:800,c:on?col+')':'var(--mute)'})+(t2?T(x+w/2,y+28,t2,{a:'middle',s:9.5,c:'var(--mute)'}):'');
  const ln=(x1,y1,x2,y2,on)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on?'var(--ink)':'var(--line)'}" stroke-width="${on?2:1.2}"/>`;
  g+=bx(190,4,100,26,'Dyspnea','',true,'var(--sla');
  R7B_DYSP.forEach((t,i)=>{const x=i?300:80;g+=ln(240,30,x+50,42,i===m)+bx(x,42,100,34,t.n,t.sub,i===m,'var(--sla');});
  const px=m?350:130;
  const gw=480/G.length;
  G.forEach((gr,gi)=>{const cx=gw*gi+gw/2;g+=ln(px,76,cx,92,gi===sel.gi)+bx(cx-55,92,110,26,gr.n,'',gi===sel.gi,R7B_GCOL[gi]);});
  const cols=3,bw=150,bh=30,gap=8,y0=134;
  L.forEach((x,i)=>{const r=Math.floor(i/cols),c=i%cols;const X=6+c*(bw+gap),Y=y0+r*(bh+6);const on=i===k;const life=x.c.some(s=>s.includes('*'));
   g+=`<g data-b="${i}" style="cursor:pointer">`+bx(X,Y,bw,bh,x.n,'',on,R7B_GCOL[x.gi])+(life?`<circle cx="${X+bw-6}" cy="${Y+7}" r="3.5" fill="var(--bad)"/>`:'')+`</g>`;});
  const rows=Math.ceil(L.length/cols);
  g+=`<circle cx="12" cy="${y0+rows*(bh+6)+10}" r="4" fill="var(--bad)"/>`+T(22,y0+rows*(bh+6)+14,'branch holds an acutely life-threatening cause',{s:10.5,c:'var(--mute)'});
  sv.setAttribute('viewBox',`0 0 480 ${y0+rows*(bh+6)+24}`);
  sv.innerHTML=g;
  sv.querySelectorAll('[data-b]').forEach(n=>n.onclick=()=>{k=+n.dataset.b;draw();});
  const lst=sel.c.map(s=>s.includes('*')?`<b style="color:var(--bad)">${s.replace('*','')} (life-threatening)</b>`:s).join(', ');
  info.innerHTML=`<b>${R7B_DYSP[m].n} · ${sel.gn}${sel.n!==sel.gn?' · '+sel.n:''}.</b> ${lst}.<div class="rx">${m===0?'Acute: treat the starred causes first (MI, tamponade, tension pneumothorax, PE, asthma, aspiration, anaphylaxis).':sel.gn==='Pulmonary'&&['Alveoli','Interstitium','Vessels'].includes(sel.n)?'Alveoli, interstitium and vessels are the three parts of the abnormal parenchyma.':'Chronic: CHF appears twice (lower airway when acute, interstitium when chronic).'}</div>`;
 };
 b.querySelectorAll('.pm .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;k=0;setPills(b.querySelector('.pm'),m);mkPills();draw();});
 mkPills();draw();
};

/* ---- IPF vs sarcoidosis PFT comparison ---- */
V.r7bcase=el=>{
 const b=frame(el,{t:'Case 1 vs case 2: read the PFTs'});
 const P=['FEV1','FVC','FEV1/FVC','TLC','RV','DLCO'];
 const C=[{n:'Case 1 (IPF)',v:[62,63,100,56,57,52],col:'var(--bad)',
  f:[['Patient','65-year-old man'],['Symptoms','Months of progressive dyspnea, dry cough'],['Exam','Clubbing, bibasilar inspiratory crackles, JVP normal'],['PFT','Restriction (TLC 56%) + diffusion defect (DLCO 52%); ratio normal'],['CT','Peripheral, basal honeycombing'],['Diagnosis','Clinical in ~80%; surgical biopsy if atypical'],['Treatment','Steroids no benefit; pirfenidone, nintedanib, transplant']]},
  {n:'Case 2 (sarcoidosis)',v:[117,108,113,86,58,78],col:'var(--sky)',
  f:[['Patient','35-year-old woman'],['Symptoms','Dry cough, no dyspnea, mild arthralgias'],['Exam','Normal'],['PFT','Near normal (TLC 86%, DLCO 78%)'],['CT','Small nodules along bronchovascular bundles'],['Diagnosis','Biopsy required (transbronchial, mediastinal node, others)'],['Radiology','Types 1-4 by hilar nodes, infiltrates, upper lobe fibrosis']]}];
 let s=0;
 b.innerHTML=`<div class="vctl">${pills(['Case 1 (IPF)','Case 2 (sarcoidosis)','Both'],s,'ps')}</div><svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const x0=78,xw=380,xm=130,X=v=>x0+Math.min(v,xm)/xm*xw;
 const draw=()=>{
  const sh=s===2?[0,1]:[s];
  let g='';
  [0,50,100].forEach(t=>{g+=`<line x1="${X(t)}" x2="${X(t)}" y1="14" y2="226" stroke="var(--line)"/>`+T(X(t),240,t+'%',{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=`<line x1="${X(80)}" x2="${X(80)}" y1="10" y2="226" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>`+T(X(80)+4,12,'80% of predicted',{s:10.5,c:'var(--ok)',w:700});
  P.forEach((p,i)=>{const y=22+i*34;g+=T(x0-8,y+15,p,{a:'end',s:11.5,w:700});
   sh.forEach((ci,j)=>{const c=C[ci],v=c.v[i],h=sh.length>1?12:22,yy=y+(sh.length>1?j*13:0);
    const low=p!=='FEV1/FVC'&&v<80;
    g+=`<rect x="${x0}" y="${yy}" width="${(X(v)-x0).toFixed(1)}" height="${h}" rx="4" fill="${c.col}" opacity="${low?0.95:0.45}"/>`+T(X(v)+5,yy+h-2,v+'%',{s:10.5,w:700,c:low?c.col:'var(--mute)'});});});
  sv.innerHTML=g;
  const tbl=ci=>`<table class="tbl" style="margin-top:6px">${C[ci].f.map(([a,b2])=>`<tr><td><b>${a}</b></td><td>${b2}</td></tr>`).join('')}</table>`;
  info.innerHTML=s===2?`<b>Side by side.</b> IPF: small lungs and low DLCO with a normal FEV1/FVC (restrictive). Sarcoidosis: near-normal numbers despite an abnormal CT. Neither is obstructive.<div class="rx">FEV1/FVC is shown as % of predicted ratio; both cases are at or above 100%.</div>`:`<b>${C[s].n}.</b>${tbl(s)}`;
 };
 b.querySelectorAll('.ps .pill').forEach(p=>p.onclick=()=>{s=+p.dataset.i;setPills(b.querySelector('.ps'),s);draw();});
 draw();
};

/* ---- polysomnogram events and AHI ---- */
V.r7bpsg=el=>{
 const b=frame(el,{t:'Scoring a sleep study'});
 const E=[
  {n:'Normal breathing',air:()=>1,eff:()=>1,d:0,rule:'Regular airflow and effort; saturation steady.',ty:''},
  {n:'Obstructive apnea',air:t=>t>=15&&t<40?0.03:1,eff:t=>t>=15&&t<40?1.25:1,d:6,rule:'<b>Obstructive apnea:</b> no airflow on nasal pressure and thermistor for more than 10 s (here 25 s) while the chest and abdomen keep trying, ending with an EEG arousal and/or a desaturation of at least 3%.',ty:'o'},
  {n:'Hypopnea',air:t=>t>=15&&t<40?0.4:1,eff:()=>1,d:4,rule:'<b>Hypopnea:</b> nasal pressure falls by at least 50% for more than 10 s, with an EEG arousal and/or a desaturation of at least 3%. Counts toward the AHI like an apnea.',ty:'h'},
  {n:'Central apnea',air:t=>t>=15&&t<40?0.03:1,eff:t=>t>=15&&t<40?0.03:1,d:6,rule:'<b>Central apnea:</b> meets apnea criteria with <b>no inspiratory effort</b> for the whole event: the brain sent no signal to breathe (heart failure, neurological disease, CKD, opiates).',ty:'c'},
  {n:'Mixed apnea',air:t=>t>=15&&t<40?0.03:1,eff:t=>t>=15&&t<27?0.03:(t>=27&&t<40?1.2:1),d:6,rule:'<b>Mixed apnea:</b> meets apnea criteria with no effort in the first part of the event, then effort resumes before airflow returns.',ty:'m'}];
 let e=1,ahi=26;
 b.innerHTML=`<div class="vctl">${pills(E.map(x=>x.n),e,'pe')}</div><div class="vctl"><label class="small">AHI (apneas + hypopneas per hour): <b class="av"></b></label><input type="range" min="0" max="60" step="1" value="${ahi}" class="rng2 ra" aria-label="AHI"></div><svg viewBox="0 0 480 270" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const x0=70,sx=6.8;
 const wave=(f,yc,amp)=>{let d='';for(let t=0;t<=60;t+=0.25){const y=yc-amp*f(t)*Math.sin(t/4*2*Math.PI);d+=(t?'L':'M')+(x0+t*sx).toFixed(1)+' '+y.toFixed(1);}return d;};
 const sev=a=>a<5?['Normal (AHI under 5)','var(--ok)']:a<15?['Mild OSA','var(--iod)']:a<30?['Moderate OSA','var(--saf)']:['Severe OSA','var(--bad)'];
 const draw=()=>{
  const ev=E[e];let g='';
  if(e)g+=`<rect x="${x0+15*sx}" y="8" width="${25*sx}" height="196" fill="var(--soft)" stroke="var(--line)" stroke-dasharray="4 3"/>`+T(x0+27.5*sx,20,'event: 25 s (&gt; 10 s)',{a:'middle',s:10.5,c:'var(--mute)'});
  const ch=[['Airflow',60,ev.air,'var(--sky)'],['Chest/abdomen effort',118,ev.eff,'var(--vio)']];
  ch.forEach(([n,yc,f,c])=>{g+=T(x0-6,yc-10,n.split('/')[0],{a:'end',s:10.5,w:700})+(n.includes('/')?T(x0-6,yc+4,'effort',{a:'end',s:10.5,w:700}):'');g+=`<path d="${wave(f,yc,22)}" fill="none" stroke="${c}" stroke-width="2"/>`;});
  let d='';for(let t=0;t<=60;t+=0.5){const lag=t-22;const dip=ev.d*Math.exp(-((t-44)*(t-44))/40)*(lag>0?1:0);const y=190-(95-dip-88)*6;d+=(t?'L':'M')+(x0+t*sx).toFixed(1)+' '+y.toFixed(1);}
  g+=T(x0-6,168,'SpO2',{a:'end',s:10.5,w:700})+`<path d="${d}" fill="none" stroke="var(--bad)" stroke-width="2"/>`+T(x0+60*sx,144,'95%',{a:'end',s:10,c:'var(--mute)'});
  if(ev.d)g+=T(x0+50*sx,190-(95-ev.d-88)*6+14,`↓ ${ev.d}% (≥ 3%)`,{a:'middle',s:10.5,w:700,c:'var(--bad)'});
  if(e)g+=`<line x1="${x0+40*sx}" x2="${x0+40*sx}" y1="8" y2="204" stroke="var(--iod)" stroke-width="2"/>`+T(x0+40*sx+4,34,'arousal',{s:10.5,w:700,c:'var(--iod)'});
  const [sl,sc]=sev(ahi);const bx=40,bw=400,A=a=>bx+a/60*bw;
  [[0,5,'var(--ok)'],[5,15,'var(--iod)'],[15,30,'var(--saf)'],[30,60,'var(--bad)']].forEach(([a,z,c])=>{g+=`<rect x="${A(a)}" y="222" width="${A(z)-A(a)}" height="14" fill="${c}" opacity="0.35"/>`;});
  [5,15,30].forEach(a=>{g+=T(A(a),250,a,{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=`<polygon points="${A(ahi)-6},216 ${A(ahi)+6},216 ${A(ahi)},224" fill="var(--ink)"/>`+T(A(ahi),266,`AHI ${ahi}: ${sl}`,{a:'middle',s:12,w:800,c:sc,h:1});
  sv.innerHTML=g;
  b.querySelector('.av').textContent=ahi+' · '+sl;
  info.innerHTML=`${ev.rule}<div class="rx">${ev.ty==='c'?'CPAP is less effective for central events; treat the cause and consider NIV (BiPAP) with a backup rate.':ev.ty==='o'||ev.ty==='h'?'Grade by AHI (5-15 mild, 15-30 moderate, ≥30 severe); the slide case had AHI 26, moderate OSA.':ev.ty==='m'?'Watch the effort channel: when effort starts tells mixed from central.':'Scoring is done by technicians in 30-second epochs.'}</div>`;
 };
 b.querySelectorAll('.pe .pill').forEach(p=>p.onclick=()=>{e=+p.dataset.i;setPills(b.querySelector('.pe'),e);draw();});
 b.querySelector('.ra').oninput=ev=>{ahi=r7bcl(+ev.target.value,0,60);draw();};
 draw();
};

VMAPX['r7-alv']=Object.assign(VMAPX['r7-alv']||{},{'Dyspnea: acute or chronic, and where to look':['r7bdysp']});
VMAPX['r7-ild']=Object.assign(VMAPX['r7-ild']||{},{'Case 1 vs case 2: telling them apart':['r7bcase']});
VMAPX['r7-sleep']=Object.assign(VMAPX['r7-sleep']||{},{'Scoring events and grading severity (AHI)':['r7bpsg']});

/* ================= WEEK 8 (part 1) VISUALS: hemoptysis, pneumonia, TB ================= */
Object.assign(VTXT,{
r8ahem:['Massive hemoptysis: how much, and which side down','Pick the bleeding side and the patient\'s position to see where the blood pools. Then drag the volume and the time it took to judge whether the bleed is massive.','Lie the patient bleeding side down (lateral decubitus): blood stays in the sick lung and the good lung keeps ventilating. With the bleeding side up, blood runs across the carina and floods the good lung. Massive hemoptysis is 100 to 650 mL over 24 hours (definitions vary) or a rate of 100 cc per hour.'],
r8acurb:['CURB-65, severity and the empiric antibiotic','Tick the CURB-65 features present, then say whether the patient has comorbidities and whether they meet ATS/IDSA severe criteria. The panel gives the setting of care and the empiric row from the guideline table.','One point each for confusion, urea > 7 mmol/L, RR ≥ 30, low BP (SBP < 90 or DBP ≤ 60) and age ≥ 65: 0-1 home, 2 consider hospital-supervised care, ≥ 3 severe pneumonia in hospital. The antibiotic row follows the setting and comorbidity (outpatient), and ATS/IDSA severity (ICU), never typical vs atypical.'],
r8atb:['TB infection: latent, active and the six-month cure','Drag the years since infection to watch 100 infected people. Pick latent or active to see the treatment that follows.','Of 100 people infected, 90 never develop active disease. About 5-8 get sick within 5-7 years, most within the first 1-2 years, and the lifetime total is about 10, with a small late risk from immune suppression. Latent TB: one drug. Active TB: RIPE at first, then isoniazid + rifampin + pyrazinamide to 2 months, then isoniazid + rifampin for 4 more months, by directly observed therapy.']
});

const r8acl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));
const r8arot=(x,y,a,cx,cy)=>{const r=a*Math.PI/180,dx=x-cx,dy=y-cy;return [cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)];};
let r8aid=0;

/* ---- massive hemoptysis: position and volume ---- */
V.r8ahem=el=>{
 const b=frame(el,{t:'Massive hemoptysis: how much, and which side down'});
 const uid='r8a'+(++r8aid);
 const SIDE_=[{n:'Right lung bleeding'},{n:'Left lung bleeding'}];
 const POS=[{n:'Sitting upright',a:0},{n:'Right side down',a:-90},{n:'Left side down',a:90}];
 let sd=0,ps=0,vol=250,hrs=2;
 b.innerHTML=`<div class="vctl"><span class="small">Source:</span>${pills(SIDE_.map(x=>x.n),0,'psd')}</div><div class="vctl"><span class="small">Position:</span>${pills(POS.map(x=>x.n),0,'pps')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Blood expectorated: <b class="hv1"></b> mL</label><input type="range" min="10" max="800" step="10" value="${vol}" class="rng2 rv1" aria-label="Volume of blood">
 <label class="small">Over: <b class="hv2"></b> hours</label><input type="range" min="1" max="48" step="1" value="${hrs}" class="rng2 rv2" aria-label="Hours"></div>
 <svg viewBox="0 0 480 260" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const CX=150,CY=128;
 const LUNG=[ // patient right (viewer left), patient left (viewer right)
  {d:'M140 70 C120 52 82 58 70 100 C60 140 58 185 66 212 C90 205 120 210 140 214 C138 170 136 120 140 70 Z',bx:[60,55,140,214],src:[100,104],br:'M150 95 L118 122',lab:[100,160,'R']},
  {d:'M160 70 C180 52 218 58 230 100 C240 140 242 185 234 212 C212 205 186 210 160 214 C164 190 178 175 172 160 C164 150 160 120 160 70 Z',bx:[160,55,242,214],src:[205,104],br:'M150 95 L182 122',lab:[205,180,'L']}];
 const ext=(L,a)=>{const [x0,y0,x1,y1]=L.bx;const ys=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(p=>r8arot(p[0],p[1],a,CX,CY)[1]);return [Math.min(...ys),Math.max(...ys)];};
 const draw=()=>{
  const a=POS[ps].a,rt=`rotate(${a} ${CX} ${CY})`;
  const bad=sd,good=1-sd;
  // which lung is lower in this position? right-down puts patient right (index 0) at the bottom
  const lower=ps===1?0:ps===2?1:-1;
  let fill=[0,0],msg='';
  if(lower===-1){fill[bad]=.28;fill[good]=.12;msg='<b>Upright:</b> blood runs down both main bronchi; some reaches the bases of the <b>good</b> lung as well. Fine for a small streaky bleed, risky for a large one.';}
  else if(lower===bad){fill[bad]=.42;fill[good]=0;msg='<b>Bleeding side down:</b> gravity keeps the blood in the sick lung, so the good lung (on top) stays clear and keeps oxygenating. This is the position for a large bleed from a known side.';}
  else{fill[bad]=.12;fill[good]=.48;msg='<b>Bleeding side UP:</b> blood pours across the carina into the dependent good lung, flooding the lung you need to breathe with. Wrong position.';}
  let g=`<defs>${LUNG.map((L,i)=>`<clipPath id="${uid}c${i}"><path d="${L.d}" transform="${rt}"/></clipPath>`).join('')}</defs>`;
  g+=`<line x1="20" x2="290" y1="244" y2="244" stroke="var(--mute)" stroke-width="2" stroke-dasharray="6 5"/>`+T(155,257,ps?'bed (down)':'floor (down)',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<g transform="${rt}">`;
  LUNG.forEach((L,i)=>{g+=`<path d="${L.d}" fill="${i===bad?'var(--rose-bg)':'var(--sky-bg)'}" stroke="var(--line)" stroke-width="2"/>`;});
  g+=`</g>`;
  LUNG.forEach((L,i)=>{if(!fill[i])return;const [lo,hi]=ext(L,a);const lev=hi-(hi-lo)*fill[i];g+=`<rect x="0" y="${lev.toFixed(1)}" width="300" height="${(hi-lev+4).toFixed(1)}" fill="var(--bad)" opacity=".7" clip-path="url(#${uid}c${i})"/>`;});
  g+=`<g transform="${rt}">`;
  const spill=lower!==bad;
  g+=`<path d="M150 38 L150 95" stroke="var(--ink)" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  LUNG.forEach((L,i)=>{g+=`<path d="${L.br}" stroke="${i===bad||(spill&&i===good)?'var(--bad)':'var(--ink)'}" stroke-width="6" stroke-linecap="round" fill="none"/>`;});
  const s=LUNG[bad].src;g+=`<circle cx="${s[0]}" cy="${s[1]}" r="7" fill="var(--bad)" stroke="var(--panel)" stroke-width="2"/>`;
  LUNG.forEach((L,i)=>{const [x,y,t]=L.lab;g+=`<g transform="rotate(${-a} ${x} ${y})">${T(x,y+5,t,{a:'middle',s:16,w:800,c:'var(--ink)',h:1})}</g>`;});
  g+=`</g>`;
  // volume panel
  const rate=vol/hrs,proj=vol*24/hrs;
  let cls,col;
  if(rate>=100){cls=['MASSIVE','rate ≥ 100 cc per hour'];col='var(--bad)';}
  else if(proj>=650){cls=['MASSIVE','pace ≥ 650 mL per 24 h'];col='var(--bad)';}
  else if(proj>=100){cls=['Borderline','massive by some definitions'];col='var(--saf)';}
  else{cls=['Not massive','by volume or rate'];col='var(--ok)';}
  const bx=310;
  g+=T(bx,24,'How big is the bleed?',{s:12,w:700});
  g+=`<rect x="${bx}" y="34" width="160" height="16" rx="5" fill="var(--soft)" stroke="var(--line)"/>`;
  const W=r=>Math.min(160,r/200*160);
  g+=`<rect x="${bx}" y="34" width="${W(rate).toFixed(1)}" height="16" rx="5" fill="${col}"/>`+`<line x1="${bx+80}" x2="${bx+80}" y1="30" y2="54" stroke="var(--ink)" stroke-width="1.5"/>`+T(bx+80,66,'100 cc/h',{a:'middle',s:10,c:'var(--mute)'});
  g+=T(bx,86,`Rate: ${Math.round(rate)} mL per hour`,{s:11.5,w:700});
  g+=T(bx,104,`Pace: ${Math.round(proj)} mL per 24 h`,{s:11.5});
  g+=`<rect x="${bx}" y="116" width="160" height="16" rx="5" fill="var(--soft)" stroke="var(--line)"/>`;
  const V2=v=>Math.min(160,v/800*160);
  g+=`<rect x="${bx+V2(100)}" y="116" width="${V2(650)-V2(100)}" height="16" fill="var(--saf-bg)"/>`;
  g+=`<rect x="${bx}" y="120" width="${V2(proj).toFixed(1)}" height="8" rx="3" fill="${col}"/>`;
  g+=T(bx+V2(100),146,'100',{a:'middle',s:10,c:'var(--mute)'})+T(bx+V2(650),146,'650 mL/24 h',{a:'middle',s:10,c:'var(--mute)'});
  g+=`<rect x="${bx}" y="160" width="160" height="44" rx="9" fill="var(--panel)" stroke="${col}" stroke-width="2"/>`;
  cls.forEach((p,i)=>{g+=T(bx+80,178+i*16,p,{a:'middle',s:i?10:12.5,w:i?400:800,c:col});});
  sv.innerHTML=g;
  b.querySelector('.hv1').textContent=vol;b.querySelector('.hv2').textContent=hrs;
  info.innerHTML=`<b>${SIDE_[sd].n} · ${POS[ps].n}.</b> ${msg}<div class="rx">${rate>=100||proj>=650?'A massive bleed: ABCs, reverse anticoagulation, tranexamic acid, protect the airway (bleeding side down, endobronchial blocker), then CT, bronchoscopy or arteriography with embolization in hospital.':proj>=100?'The literature puts the line anywhere from 100 to 650 mL a day, so judge by vitals, appearance and the perceived volume too.':'A small bleed: look for the cause (CXR, then CT) and treat it.'}</div>`;
 };
 b.querySelectorAll('.psd .pill').forEach(q=>q.onclick=()=>{sd=+q.dataset.i;setPills(b.querySelector('.psd'),sd);draw();});
 b.querySelectorAll('.pps .pill').forEach(q=>q.onclick=()=>{ps=+q.dataset.i;setPills(b.querySelector('.pps'),ps);draw();});
 b.querySelector('.rv1').oninput=e=>{vol=r8acl(+e.target.value,10,800);draw();};
 b.querySelector('.rv2').oninput=e=>{hrs=r8acl(+e.target.value,1,48);draw();};
 draw();
};

/* ---- CURB-65 and empiric CAP treatment ---- */
V.r8acurb=el=>{
 const b=frame(el,{t:'CURB-65, severity and the empiric antibiotic'});
 const F=['Confusion','Urea > 7 mmol/L','RR ≥ 30/min','SBP < 90 or DBP ≤ 60','Age ≥ 65'];
 const ROWS=[
  {n:'Outpatient, no comorbidity',rx:'Macrolide (if local pneumococcal resistance < 25%), or doxycycline, or amoxicillin'},
  {n:'Outpatient with comorbidity',rx:'Fluoroquinolone (levofloxacin, moxifloxacin), or amox/clav + macrolide or doxy, or cephalosporin + macrolide or doxy'},
  {n:'Inpatient, non-severe (ward)',rx:'Fluoroquinolone, or IV β-lactam (ceftriaxone, cefotaxime, amp/sulbactam) + azithromycin'},
  {n:'Inpatient, severe (ICU)',rx:'IV β-lactam + azithromycin, or IV β-lactam + levofloxacin'}];
 let on=[false,false,false,false,false],com=0,sev=0;
 b.innerHTML=`<div class="vctl"><span class="small">CURB-65:</span><div class="pills pcf">${F.map((f,i)=>`<button class="pill" data-i="${i}">${f}</button>`).join('')}</div></div>
 <div class="vctl"><span class="small">Comorbidity:</span>${pills(['None','Yes (heart, lung, liver, renal, DM, alcohol, cancer, asplenia, immunosuppression)'],0,'pco')}</div>
 <div class="vctl"><span class="small">ATS/IDSA:</span>${pills(['Non-severe','Severe (1 major or 3 minor)'],0,'psv')}</div>
 <svg viewBox="0 0 480 236" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const s=on.filter(Boolean).length;
  const band=s<=1?0:s===2?1:2;
  let row=sev?3:s>=2?2:com?1:0;
  const BC=['var(--ok)','var(--saf)','var(--bad)'],BN=['Low: likely suitable for home treatment','Moderate: consider hospital-supervised treatment','High: manage in hospital as severe pneumonia'];
  let g=T(10,16,'CURB-65 score',{s:12,w:700});
  for(let i=0;i<=5;i++){const x=10+i*50,c=i<=1?BC[0]:i===2?BC[1]:BC[2];
   g+=`<rect x="${x}" y="24" width="44" height="34" rx="8" fill="${i===s?c:'var(--panel)'}" stroke="${c}" stroke-width="2"/>`+T(x+22,47,i,{a:'middle',s:15,w:800,c:i===s?'var(--panel)':c});}
  g+=T(10,76,BN[band],{s:11.5,w:700,c:BC[band]});
  if(s>=4)g+=T(10,92,'Assess for ICU admission, especially at 4 or 5',{s:11,c:'var(--bad)'});
  else if(s===3)g+=T(10,92,'Admit; assess for ICU (ATS/IDSA criteria decide severe)',{s:11,c:'var(--bad)'});
  else if(s===2)g+=T(10,92,'Hospital in-patient or supervised hospital outpatient',{s:11,c:'var(--saf)'});
  g+=T(320,16,'Features ticked',{s:12,w:700});
  F.forEach((f,i)=>{g+=T(320,36+i*15,(on[i]?'✓ ':'· ')+f,{s:11,c:on[i]?'var(--ink)':'var(--mute)',w:on[i]?700:400});});
  g+=T(10,120,'Empiric CAP treatment (ATS/IDSA)',{s:12,w:700});
  ROWS.forEach((r,i)=>{const y=128+i*26,hit=i===row;
   g+=`<rect x="10" y="${y}" width="460" height="22" rx="6" fill="${hit?'var(--vio-bg)':'var(--panel)'}" stroke="${hit?'var(--vio)':'var(--line)'}" stroke-width="${hit?2:1}"/>`;
   g+=T(18,y+15,r.n,{s:11,w:hit?800:500,c:hit?'var(--vio)':'var(--mute)'});});
  sv.innerHTML=g;
  let why=sev?'ATS/IDSA severe criteria met, so the ICU row applies whatever the CURB-65 score.':s>=2?'A score of 2 or more means hospital care; without ATS/IDSA severe criteria the ward (non-severe inpatient) row applies.':com?'Low score and comorbidities: treat at home with the broader outpatient row.':'Low score, no comorbidities: a single oral agent at home.';
  info.innerHTML=`<b>CURB-65 = ${s} · ${ROWS[row].n}.</b> ${ROWS[row].rx}.<div class="rx">${why} Give the first dose in the ED after blood cultures (if admitted); treat at least 5 days, afebrile 48-72 h. Cover Pseudomonas (pip-tazo) or MRSA (vancomycin) when risk factors and severe disease or HAP/VAP point to them.</div>`;
 };
 b.querySelectorAll('.pcf .pill').forEach(q=>q.onclick=()=>{const i=+q.dataset.i;on[i]=!on[i];q.classList.toggle('on',on[i]);draw();});
 b.querySelectorAll('.pco .pill').forEach(q=>q.onclick=()=>{com=+q.dataset.i;setPills(b.querySelector('.pco'),com);draw();});
 b.querySelectorAll('.psv .pill').forEach(q=>q.onclick=()=>{sev=+q.dataset.i;setPills(b.querySelector('.psv'),sev);draw();});
 draw();
};

/* ---- TB natural history and treatment ---- */
V.r8atb=el=>{
 const b=frame(el,{t:'TB infection: latent, active and the six-month cure'});
 const CUM=[[0,0],[1,2.5],[2,4],[5,6],[7,6.5],[15,8],[30,9],[50,10]]; // cumulative % active, drawn through the slide's figures
 const cum=t=>{for(let i=1;i<CUM.length;i++){if(t<=CUM[i][0]){const a=CUM[i-1],c=CUM[i],u=(t-a[0])/(c[0]-a[0]);return a[1]+(c[1]-a[1])*u;}}return 10;};
 let yr=2,mode=0;
 b.innerHTML=`<div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Years since infection: <b class="tyv"></b></label><input type="range" min="0" max="50" step="0.5" value="${yr}" class="rng2 rty" aria-label="Years since infection"></div>
 <div class="vctl"><span class="small">Treatment:</span>${pills(['Latent TB','Active TB'],0,'ptm')}</div>
 <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div><p class="small">The curve is drawn through the slide's figures (most cases within 1-2 years, 5-8% by 5-7 years, about 10% lifetime); values in between are illustrative.</p>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const n=Math.round(cum(yr));
  let g=T(10,14,'100 people infected with M. tuberculosis',{s:12,w:700});
  for(let i=0;i<100;i++){const r=Math.floor(i/20),c=i%20,x=18+c*12,y=28+r*13,act=i<n;
   g+=`<circle cx="${x}" cy="${y}" r="4.6" fill="${act?'var(--bad)':'var(--iod-bg)'}" stroke="${act?'var(--bad)':'var(--iod)'}" stroke-width="1.2"/>`;}
  g+=`<circle cx="22" cy="100" r="4.6" fill="var(--bad)"/>`+T(31,104,`active disease: ${n}`,{s:11,w:700,c:'var(--bad)'});
  g+=`<circle cx="140" cy="100" r="4.6" fill="var(--iod-bg)" stroke="var(--iod)"/>`+T(149,104,`latent: ${100-n}`,{s:11,w:700,c:'var(--iod)'});
  // cumulative curve
  const X=t=>275+t/50*190,Y=p=>92-p/10*70;
  g+=T(275,14,'Cumulative % with active TB',{s:11.5,w:700});
  g+=`<line x1="275" x2="465" y1="92" y2="92" stroke="var(--line)"/><line x1="275" x2="275" y1="18" y2="92" stroke="var(--line)"/>`;
  [0,5,10].forEach(p=>{g+=T(270,Y(p)+4,p,{a:'end',s:9.5,c:'var(--mute)'});});
  [0,10,20,30,40,50].forEach(t=>{g+=T(X(t),104,t,{a:'middle',s:9.5,c:'var(--mute)'});});
  let d='';for(let t=0;t<=50;t+=0.5)d+=(t?'L':'M')+X(t).toFixed(1)+' '+Y(cum(t)).toFixed(1);
  g+=`<path d="${d}" fill="none" stroke="var(--bad)" stroke-width="2.5"/><rect x="${X(0)}" y="18" width="${X(2)-X(0)}" height="74" fill="var(--rose-bg)" opacity=".6"/>`+T(X(1),30,'1-2 y',{a:'middle',s:9.5,c:'var(--rose)'});
  g+=`<circle cx="${X(yr)}" cy="${Y(cum(yr))}" r="5" fill="var(--bad)" stroke="var(--panel)" stroke-width="2"/>`+T(370,118,'years',{a:'middle',s:9.5,c:'var(--mute)'});
  // treatment
  g+=T(10,146,mode?'Active TB: multidrug, prolonged, directly observed (DOT 5 days/week)':'Latent TB: single-drug treatment',{s:12,w:700});
  const MX=m=>20+m/6*440;
  if(mode){
   const bars=[['Isoniazid',0,6,'var(--vio)'],['Rifampin',0,6,'var(--vio)'],['Pyrazinamide',0,2,'var(--sky)'],['Ethambutol',0,0.4,'var(--saf)']];
   bars.forEach((r,i)=>{const y=156+i*18,w=MX(r[2])-MX(r[1]);g+=`<rect x="${MX(r[1])}" y="${y}" width="${w}" height="13" rx="4" fill="${r[3]}" opacity=".85"/>`+(w>80?T(MX(r[1])+6,y+10.5,r[0],{s:10.5,w:700,c:'var(--panel)'}):T(MX(r[2])+6,y+10.5,r[0]+': initial phase only',{s:10.5,w:700,c:'var(--ink)'}));});
   g+=`<line x1="${MX(2)}" x2="${MX(2)}" y1="152" y2="232" stroke="var(--ink)" stroke-dasharray="4 3"/>`;
   for(let m=0;m<=6;m++)g+=T(MX(m),244,m+' mo',{a:'middle',s:9.5,c:'var(--mute)'});
  }else{
   g+=`<rect x="20" y="160" width="440" height="34" rx="8" fill="var(--iod-bg)" stroke="var(--iod)"/>`+T(240,182,'One drug treats latent infection and prevents the 10% from becoming active',{a:'middle',s:11.5,w:700,c:'var(--ink)'});
   g+=T(240,214,'The skin test shows infection like this; it is useless for active disease.',{a:'middle',s:11,c:'var(--mute)'});
  }
  sv.innerHTML=g;
  b.querySelector('.tyv').textContent=yr;
  info.innerHTML=`<b>${yr} year${yr===1?'':'s'} after infection: about ${n} of 100 have active TB.</b> ${yr<=2?'This is the high-risk window: most people who will ever get sick do so in the first 1-2 years.':yr<=7?'By 5-7 years about 5-8% have developed disease.':'Beyond 7 years only a small residual risk remains, from later immune suppression; about 90% never get sick.'}<div class="rx">${mode?'Active TB (no prior treatment, no resistance risk): isoniazid, rifampin, pyrazinamide, ethambutol initially; isoniazid, rifampin and pyrazinamide for the first 2 months; isoniazid and rifampin for the next 4 months. Directly observed therapy is the Ontario standard.':'Latent TB is treated with a single drug. Exposure factors (bacterial load, aerosol, intensity and duration, ventilation) decide who is infected; host factors (innate defences, cell-mediated immunity, nutrition) decide who progresses.'}</div>`;
 };
 b.querySelector('.rty').oninput=e=>{yr=r8acl(+e.target.value,0,50);draw();};
 b.querySelectorAll('.ptm .pill').forEach(q=>q.onclick=()=>{mode=+q.dataset.i;setPills(b.querySelector('.ptm'),mode);draw();});
 draw();
};

VMAPX['r8-hemop']=Object.assign(VMAPX['r8-hemop']||{},{'Massive hemoptysis and stabilization':['r8ahem']});
VMAPX['r8-pna']=Object.assign(VMAPX['r8-pna']||{},{'Severity scores: CURB-65, PSI and ATS/IDSA':['r8acurb']});
VMAPX['r8-tb']=Object.assign(VMAPX['r8-tb']||{},{'Natural history: infection, latent and active disease':['r8atb']});

/* ================= WEEK 8 (second half) VISUALS: nodules, children's asthma, cystic fibrosis ================= */
Object.assign(VTXT,{
r8bnod:['Following an incidental nodule','Drag the slider to set the nodule size, pick the patient\'s risk, and say whether it grew on follow-up. The highlighted cell is the Fleischner 2017 recommendation for a single solid nodule.','Under 6 mm a low-risk nodule needs no follow-up; 6-8 mm gets CT at 6-12 months then 18-24 months; over 8 mm consider CT at 3 months, PET/CT or tissue. Small nodules are watched because PET misses them, they are hard to biopsy and they are rarely cancer. Growth, or a mass over 3 cm, means staging and biopsy.'],
r8bctl:['Is this child\'s asthma controlled?','Pick one of the four children from the slide or move the sliders and switches. Every CTS criterion must be met; then pick the child\'s age and current controller to see the next step if control fails.','Well controlled means daytime symptoms ≤ 2 days a week, night symptoms &lt; 1 night a week, reliever ≤ 2 doses a week, normal activity, no missed school, mild infrequent exacerbations and FEV1 or PEF ≥ 90% of best. One miss is uncontrolled: check diagnosis, technique, adherence, triggers and comorbidities before stepping up.'],
r8bcf:['CFTR: what each mutation class breaks, and how much function is enough','Pick a mutation class to see where CFTR fails in the cell, then pick a level of CFTR function to see what each organ does at that level.','Classes I-III (no protein, no trafficking, no gating) are severe; F508del is class II. Very little working CFTR prevents complications: below about 5% function you see pancreatic insufficiency, meconium ileus, severe lung disease and sweat chloride over 60 mmol/L.']
});

const r8bcl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- incidental nodule follow-up (Fleischner 2017, single solid nodule) ---- */
V.r8bnod=el=>{
 const b=frame(el,{t:'Following an incidental nodule'});
 const CELL=[[['No routine','follow-up'],['CT 6-12 mo, then','consider 18-24 mo'],['Consider CT 3 mo,','PET/CT or tissue']],
  [['Optional CT','at 12 months'],['CT 6-12 mo, then','CT 18-24 mo'],['Consider CT 3 mo,','PET/CT or tissue']]];
 const TX=[['Low risk, under 6 mm: <b>no routine follow-up</b>. Tiny nodules in low-risk people are almost never cancer.','Low risk, 6-8 mm: <b>CT at 6-12 months</b>, then consider CT at 18-24 months to confirm stability.','Low risk, over 8 mm: <b>consider CT at 3 months, PET/CT, or tissue sampling</b>. At this size PET and biopsy become useful.'],
  ['High risk, under 6 mm: <b>optional CT at 12 months</b>.','High risk, 6-8 mm: <b>CT at 6-12 months, then CT at 18-24 months</b>. Too small for PET or biopsy yet, so watch it.','High risk, over 8 mm: <b>consider CT at 3 months, PET/CT, or tissue sampling</b>. If cancer is likely, stage first (PET/CT + brain MRI), then biopsy the site that gives stage and diagnosis.']];
 let mm=7,risk=1,grew=0;
 b.innerHTML=`<div class="vctl"><span class="small">Patient risk:</span>${pills(['Low risk','High risk'],risk,'prk')}</div><div class="vctl"><span class="small">On follow-up CT:</span>${pills(['Stable','Grew'],grew,'pgr')}</div>
 <div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Nodule size: <b class="mmv"></b></label><input type="range" min="2" max="40" step="1" value="${mm}" class="rng2 rmm" aria-label="Nodule size in mm"></div>
 <svg viewBox="0 0 480 210" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const mass=mm>30,c=mm<6?0:mm<=8?1:2;let g='';
  // nodule on a lung field
  g+=`<rect x="8" y="22" width="122" height="150" rx="40" fill="var(--soft)" stroke="var(--line)"/>`;
  const r=Math.min(52,1.1*mm+2);
  g+=`<circle cx="69" cy="97" r="${r}" fill="${mass?'var(--bad-bg)':'var(--sla-bg)'}" stroke="${mass?'var(--bad)':'var(--sla)'}" stroke-width="2"/>`;
  g+=T(69,192,mm+' mm'+(mass?' = mass':''),{a:'middle',s:12,w:800,c:mass?'var(--bad)':'var(--ink)'});
  g+=T(69,14,'Nodule (to scale)',{a:'middle',s:11,w:700,c:'var(--mute)'});
  // grid
  const X0=150,CW=108,HY=22,RH=62;
  ['&lt; 6 mm','6-8 mm','&gt; 8 mm'].forEach((h,i)=>{g+=T(X0+40+i*CW+CW/2,HY+14,h,{a:'middle',s:11.5,w:800,c:i===c&&!mass?'var(--vio)':'var(--ink)'});});
  ['Low risk','High risk'].forEach((h,j)=>{g+=T(X0+34,HY+24+j*RH+RH/2+4,h,{a:'end',s:11,w:800,c:j===risk?'var(--vio)':'var(--ink)'});});
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=X0+40+i*CW,y=HY+24+j*RH,on=!mass&&!grew&&i===c&&j===risk;
   g+=`<rect x="${x+2}" y="${y+2}" width="${CW-4}" height="${RH-4}" rx="8" fill="${on?'var(--vio-bg)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="${on?2.5:1}"/>`;
   CELL[j][i].forEach((t,k)=>{g+=T(x+CW/2,y+RH/2-3+k*14,t,{a:'middle',s:10,c:on?'var(--ink)':'var(--mute)',w:on?700:400});});}
  if(mass||grew){g+=`<rect x="${X0+42}" y="${HY+30}" width="${3*CW-4}" height="${2*RH-12}" rx="10" fill="var(--bad-bg)" opacity=".92" stroke="var(--bad)" stroke-width="2"/>`;
   g+=T(X0+40+1.5*CW,HY+24+RH-6,mass?'Mass &gt; 3 cm: treat as likely cancer':'Growth = malignant behaviour',{a:'middle',s:12.5,w:800,c:'var(--bad)'});
   g+=T(X0+40+1.5*CW,HY+24+RH+12,'Stage (PET/CT + brain MRI), then biopsy',{a:'middle',s:11,w:700});}
  g+=T(X0+40+1.5*CW,HY+24+2*RH+18,'Fleischner 2017, single solid nodule',{a:'middle',s:10,c:'var(--mute)'});
  sv.innerHTML=g;b.querySelector('.mmv').textContent=mm+' mm';
  let tx;
  if(mass)tx='<b>Over 3 cm this is a mass</b>, not a nodule: skip surveillance. Rule out regional and distant spread (PET/CT and brain MRI), then biopsy the one site that gives both stage and diagnosis (often a mediastinal node by EBUS).';
  else if(grew)tx='<b>The nodule grew.</b> Growth on serial CT is itself a malignant feature: move to staging (PET/CT) and tissue diagnosis rather than another scan.';
  else tx=TX[risk][c];
  if(!mass&&!grew&&mm<8)tx+='<div class="rx">Under 8 mm: reduced FDG uptake on PET, hard to biopsy, and a much lower risk of malignancy.</div>';
  if(!mass&&!grew&&mm>8&&mm<=10)tx+='<div class="rx">Percutaneous biopsy needs a peripheral nodule over 1 cm (pneumothorax risk 15-20%).</div>';
  info.innerHTML=tx+`<p class="small" style="margin:6px 0 0">High risk = older age, smoking, emphysema, family history; nodule spiculated, upper lobe, semisolid, not calcified.</p>`;
 };
 b.querySelector('.rmm').oninput=e=>{mm=r8bcl(+e.target.value,2,40);draw();};
 b.querySelectorAll('.prk .pill').forEach(q=>q.onclick=()=>{risk=r8bcl(+q.dataset.i,0,1);setPills(b.querySelector('.prk'),risk);draw();});
 b.querySelectorAll('.pgr .pill').forEach(q=>q.onclick=()=>{grew=r8bcl(+q.dataset.i,0,1);setPills(b.querySelector('.pgr'),grew);draw();});
 draw();
};

/* ---- CTS asthma control checker and next step by age ---- */
V.r8bctl=el=>{
 const b=frame(el,{t:'Is this child\'s asthma controlled?'});
 const PRE=[{n:'Child A',d:0,ni:0,r:0,f:95,act:0,abs:0,ex:0,tx:'Child A: 1-2 mild exacerbations a year and otherwise well.'},
  {n:'Child B',d:3,ni:0,r:3,f:95,act:0,abs:0,ex:0,tx:'Child B: symptomatic 2-3 times a week, using Ventolin each time (shown at 3).'},
  {n:'Child C',d:1,ni:1,r:1,f:95,act:0,abs:0,ex:0,tx:'Child C: wakes about one night a week with cough.'},
  {n:'Child D',d:0,ni:0,r:7,f:95,act:0,abs:0,ex:0,tx:'Child D: needs Ventolin daily before activity.'}];
 let s=Object.assign({},PRE[0]),pre=0,age=1,cur=0;
 const STEP={0:[['Low-dose ICS (&lt; 200 mcg/day)','Increase to medium-dose ICS (200-250 mcg/day)'],['Medium-dose ICS','Add an LTRA (medium-dose ICS + LTRA), then refer']],
  1:[['Low-dose ICS (≤ 200 mcg/day)','Increase to medium-dose ICS (201-400 mcg/day)'],['Medium-dose ICS','Add a LABA or an LTRA; prednisone is the last resort']],
  2:[['Low-dose ICS (≤ 250 mcg/day)','Add a LABA (ICS/LABA combination inhaler)'],['ICS/LABA','Increase ICS to medium dose (251-500), then add LTRA (atopy) and/or tiotropium; consider anti-IgE']]};
 const sl=(k,lab,mn,mx,st)=>`<div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">${lab}: <b class="v${k}"></b></label><input type="range" min="${mn}" max="${mx}" step="${st}" class="rng2 r${k}" aria-label="${lab}"></div>`;
 b.innerHTML=`<div class="vctl"><span class="small">Child:</span>${pills(PRE.map(x=>x.n),0,'ppre')}</div>
 ${sl('d','Days with daytime symptoms per week',0,7,1)}${sl('ni','Nights with symptoms per week',0,7,1)}${sl('r','Reliever (SABA) doses per week',0,14,1)}${sl('f','FEV1 or PEF, % of personal best',60,100,1)}
 <div class="vctl"><span class="small">Activity:</span>${pills(['Normal','Limited'],0,'pact')}<span class="small">Missed school:</span>${pills(['None','Some'],0,'pabs')}<span class="small">Exacerbations:</span>${pills(['Mild, infrequent','Frequent or severe'],0,'pex')}</div>
 <div class="vctl"><span class="small">Age:</span>${pills(['1-5 years','6-11 years','≥ 12 years'],age,'page')}<span class="small">Now on:</span>${pills(['Low-dose ICS','Next rung'],cur,'pcur')}</div>
 <svg viewBox="0 0 480 252" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const KEYS=['d','ni','r','f'];
 const sync=()=>{KEYS.forEach(k=>{b.querySelector('.r'+k).value=s[k];b.querySelector('.v'+k).textContent=s[k]+(k==='f'?'%':'');});
  setPills(b.querySelector('.pact'),s.act);setPills(b.querySelector('.pabs'),s.abs);setPills(b.querySelector('.pex'),s.ex);};
 const draw=()=>{
  const rows=[['Daytime symptoms',s.d+' days/week','≤ 2 days/week',s.d<=2],['Night-time symptoms',s.ni+' nights/week','&lt; 1 night/week',s.ni<1],['Physical activity',s.act?'Limited':'Normal','Normal',!s.act],
   ['Exacerbations',s.ex?'Frequent or severe':'Mild, infrequent','Mild and infrequent',!s.ex],['Absence from school',s.abs?'Some':'None','None',!s.abs],['Reliever use',s.r+' doses/week','≤ 2 doses/week',s.r<=2],['FEV1 or PEF',s.f+'% of best','≥ 90% of best',s.f>=90]];
  const ok=rows.every(r=>r[3]);let g='';
  g+=T(10,14,'CTS criterion',{s:11,w:800})+T(196,14,'This child',{s:11,w:800})+T(330,14,'Target',{s:11,w:800});
  rows.forEach((r,i)=>{const y=22+i*26;
   g+=`<rect x="4" y="${y}" width="472" height="23" rx="6" fill="${r[3]?'var(--panel)':'var(--bad-bg)'}" stroke="var(--line)"/>`;
   g+=T(10,y+16,r[0],{s:11})+T(196,y+16,r[1],{s:11,w:700,c:r[3]?'var(--ink)':'var(--bad)'})+T(330,y+16,r[2],{s:11,c:'var(--mute)'});
   g+=T(466,y+16,r[3]?'✓':'✗',{a:'end',s:14,w:800,c:r[3]?'var(--ok)':'var(--bad)'});});
  const vy=22+7*26+8;
  g+=`<rect x="4" y="${vy}" width="472" height="34" rx="9" fill="${ok?'var(--ok-bg)':'var(--bad-bg)'}" stroke="${ok?'var(--ok)':'var(--bad)'}" stroke-width="2"/>`;
  g+=T(240,vy+22,ok?'Well controlled: all criteria met':'Uncontrolled: '+rows.filter(r=>!r[3]).length+(rows.filter(r=>!r[3]).length>1?' criteria':' criterion')+' failed',{a:'middle',s:13,w:800,c:ok?'var(--ok)':'var(--bad)'});
  sv.innerHTML=g;
  const st=STEP[age][cur];
  let tx=pre>=0?`<b>${PRE[pre].tx}</b> `:'';
  tx+=ok?'All criteria are met: continue the current plan and keep reassessing at each visit.':`<b>Uncontrolled.</b> First check the five reasons: diagnosis, inhaler technique, adherence, triggers (allergens, smoke) and comorbidities (GERD, allergic rhinitis).<div class="rx">If those are sorted and the child is on <b>${st[0]}</b>, the next step for this age is: <b>${st[1]}</b>.</div>`;
  info.innerHTML=tx+`<p class="small" style="margin:6px 0 0">Everyone also gets environmental control, education, a written action plan and SABA as needed.</p>`;
 };
 KEYS.forEach(k=>b.querySelector('.r'+k).oninput=e=>{s[k]=+e.target.value;pre=-1;setPills(b.querySelector('.ppre'),-1);sync();draw();});
 [['pact','act'],['pabs','abs'],['pex','ex']].forEach(([c,k])=>b.querySelectorAll('.'+c+' .pill').forEach(q=>q.onclick=()=>{s[k]=r8bcl(+q.dataset.i,0,1);pre=-1;setPills(b.querySelector('.ppre'),-1);sync();draw();}));
 b.querySelectorAll('.ppre .pill').forEach(q=>q.onclick=()=>{pre=r8bcl(+q.dataset.i,0,3);s=Object.assign({},PRE[pre]);setPills(b.querySelector('.ppre'),pre);sync();draw();});
 b.querySelectorAll('.page .pill').forEach(q=>q.onclick=()=>{age=r8bcl(+q.dataset.i,0,2);setPills(b.querySelector('.page'),age);draw();});
 b.querySelectorAll('.pcur .pill').forEach(q=>q.onclick=()=>{cur=r8bcl(+q.dataset.i,0,1);setPills(b.querySelector('.pcur'),cur);draw();});
 sync();draw();
};

/* ---- CFTR mutation classes and function level ---- */
V.r8bcf=el=>{
 const b=frame(el,{t:'CFTR: what each mutation class breaks, and how much function is enough'});
 const CL=[{n:'Normal',d:'Normal CFTR',r:'Chloride flows out',ex:'Wild type',sev:'',ch:3,st:'ok'},
  {n:'I',d:'Defective synthesis',r:'No protein',ex:'G542X',sev:'Severe',ch:0,st:'syn'},
  {n:'II',d:'Defective traffic: the protein misfolds and never reaches the membrane',r:'No traffic',ex:'Phe508del (F508del)',sev:'Severe',ch:0,st:'traf'},
  {n:'III',d:'Impaired gating: the channel reaches the membrane but does not open',r:'No function',ex:'G551D',sev:'Severe',ch:3,st:'gate'},
  {n:'IV',d:'Defective conductance: the channel opens but lets less chloride through',r:'Less function',ex:'R117H',sev:'Mild',ch:3,st:'cond'},
  {n:'V',d:'Reduced synthesis: normal channels, but too few',r:'Less protein',ex:'3849+10kb C>T',sev:'Mild',ch:1,st:'ok'},
  {n:'VI',d:'Reduced half-life at the membrane: channels are pulled back in too fast',r:'Less stable',ex:'Q1412X',sev:'Mild',ch:2,st:'recyc'}];
 const LV=[{n:'&lt; 5%',c:'var(--bad)',bg:'var(--bad-bg)',o:['Severe CRS, sinus hypoplasia','Severe lung disease','Pancreatic insufficiency','Meconium ileus','CBAVD','Sweat Cl &gt; 60 mmol/L']},
  {n:'10-20%',c:'var(--saf)',bg:'var(--saf-bg)',o:['Moderate/mild CRS','Variable lung disease','Pancreatic sufficiency','DIOS','CBAVD','Sweat Cl 30-60 mmol/L']},
  {n:'~50%',c:'var(--sky)',bg:'var(--sky-bg)',o:['Increased rate of CRS','More lung disease','More pancreatitis','DIOS','Increased risk of CBAVD','Sweat Cl 30-60 mmol/L']}];
 const ORG=['Sinus','Lung','Pancreas','Intestine','Vas deferens','Sweat gland'];
 let k=2,lv=0;
 b.innerHTML=`<div class="vctl"><span class="small">Mutation class:</span>${pills(CL.map(x=>x.n),k,'pcl')}</div><div class="vctl"><span class="small">CFTR function:</span>${pills(LV.map(x=>x.n),lv,'plv')}</div><svg viewBox="0 0 480 224" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const chan=(x,y,shut,thin)=>{let g=`<rect x="${x-9}" y="${y-10}" width="7" height="22" rx="3" fill="var(--sky)"/><rect x="${x+2}" y="${y-10}" width="7" height="22" rx="3" fill="var(--sky)"/>`;
  if(shut)g+=`<path d="M${x-8} ${y-22} l16 14 M${x+8} ${y-22} l-16 14" stroke="var(--bad)" stroke-width="3"/>`;
  else g+=`<path d="M${x} ${y+6} L${x} ${y-24}" stroke="var(--vio)" stroke-width="${thin?1.2:2.6}" marker-end="url(#r8bar)"/>`+T(x+12,y-22,'Cl⁻',{s:10,c:'var(--vio)',w:700});
  return g;};
 const draw=()=>{
  const C=CL[k],L=LV[lv];let g=`<defs><marker id="r8bar" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7z" fill="var(--vio)"/></marker></defs>`;
  // cell
  g+=T(120,12,'Airway epithelial cell (apical membrane on top)',{a:'middle',s:10.5,w:700,c:'var(--mute)'});
  g+=`<rect x="12" y="58" width="216" height="160" rx="14" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/><line x1="12" y1="64" x2="228" y2="64" stroke="var(--ink)" stroke-width="3"/>`;
  g+=`<ellipse cx="62" cy="176" rx="34" ry="24" fill="var(--soft)" stroke="var(--line)"/>`+T(62,180,'nucleus',{a:'middle',s:10,c:'var(--mute)'});
  g+=`<path d="M118 190 q12 -10 24 0 t24 0 t24 0" fill="none" stroke="var(--rose)" stroke-width="3"/><path d="M118 178 q12 -10 24 0 t24 0 t24 0" fill="none" stroke="var(--rose)" stroke-width="3"/>`+T(154,207,'ER / Golgi',{a:'middle',s:10,c:'var(--mute)'});
  // path nucleus -> ER -> membrane
  g+=`<path d="M96 170 L116 176" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M160 168 L160 86" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  const xs=[60,120,180];
  if(C.st==='syn')g+=`<path d="M48 162 l28 28 M76 162 l-28 28" stroke="var(--bad)" stroke-width="4"/>`+T(62,146,'no CFTR made',{a:'middle',s:10.5,w:800,c:'var(--bad)'});
  if(C.st==='traf'){g+=`<rect x="150" y="160" width="20" height="14" rx="4" fill="var(--sky)" opacity=".6"/><path d="M148 110 l24 24 M172 110 l-24 24" stroke="var(--bad)" stroke-width="4"/>`+T(166,104,'misfolded,',{s:10.5,w:800,c:'var(--bad)'})+T(166,117,'stuck',{s:10.5,w:800,c:'var(--bad)'});}
  if(C.st==='recyc'){xs.slice(0,2).forEach(x=>{g+=chan(x,74,false,false);});g+=`<path d="M190 82 q24 28 0 56" fill="none" stroke="var(--vio)" stroke-width="2.5" marker-end="url(#r8bar)"/><rect x="176" y="140" width="20" height="14" rx="4" fill="var(--sky)" opacity=".6"/>`+T(200,112,'pulled',{s:10,w:700,c:'var(--vio)'})+T(200,124,'back in',{s:10,w:700,c:'var(--vio)'});}
  else for(let i=0;i<C.ch;i++)g+=chan(xs[C.ch===1?1:i],74,C.st==='gate',C.st==='cond');
  if(C.st==='cond')g+=T(120,108,'⚠ less chloride per channel',{a:'middle',s:10.5,w:800,c:'var(--saf)'});
  if(C.st==='gate')g+=T(120,108,'channel present but shut',{a:'middle',s:10.5,w:800,c:'var(--bad)'});
  if(k===5)g+=T(120,108,'⚠ too few channels',{a:'middle',s:10.5,w:800,c:'var(--saf)'});
  g+=T(120,30,'Class '+C.n+(C.sev?' · '+C.sev:''),{a:'middle',s:13,w:800,c:C.sev==='Severe'?'var(--bad)':C.sev==='Mild'?'var(--saf)':'var(--ok)'});
  // organs at this function level
  g+=T(356,12,'Organs at '+L.n+' CFTR function',{a:'middle',s:11,w:800});
  ORG.forEach((o,i)=>{const y=24+i*33;
   g+=`<rect x="240" y="${y}" width="234" height="29" rx="7" fill="${L.bg}" stroke="${L.c}"/>`;
   g+=T(248,y+12,o,{s:9.5,w:800,c:'var(--mute)'})+T(248,y+25,L.o[i],{s:11,w:700});});
  sv.innerHTML=g;
  info.innerHTML=`<b>Class ${C.n}: ${C.r}.</b> ${C.d}. Example: ${C.ex}.${C.sev?` <div class="rx">${C.sev} class${k===2?'; F508del is the commonest CF mutation (70% of CF chromosomes)':''}.</div>`:''}<p class="small" style="margin:6px 0 0">${lv===0?'Below about 5% function the classic picture appears: pancreatic insufficiency, meconium ileus, severe lung disease, sweat chloride over 60.':lv===1?'A little working CFTR keeps the pancreas sufficient and the sweat test borderline: milder, later-presenting disease.':'Even half the normal function can still raise the rate of sinus disease, pancreatitis and CBAVD.'}</p>`;
 };
 b.querySelectorAll('.pcl .pill').forEach(q=>q.onclick=()=>{k=r8bcl(+q.dataset.i,0,6);setPills(b.querySelector('.pcl'),k);draw();});
 b.querySelectorAll('.plv .pill').forEach(q=>q.onclick=()=>{lv=r8bcl(+q.dataset.i,0,2);setPills(b.querySelector('.plv'),lv);draw();});
 draw();
};

VMAPX['r8-nodule']=Object.assign(VMAPX['r8-nodule']||{},{'Following a nodule: size and risk':['r8bnod']});
VMAPX['r8-asthma']=Object.assign(VMAPX['r8-asthma']||{},{'Is it controlled? The CTS criteria':['r8bctl']});
VMAPX['r8-cf']=Object.assign(VMAPX['r8-cf']||{},{'CFTR: the channel, its mutation classes and how much is enough':['r8bcf']});

/* ================= WEEK 9 (first half) VISUALS: the shared tract, the thyroid nodule, the adult neck mass ================= */
Object.assign(VTXT,{
r9anerv:['Who supplies what: tongue, pharynx and palate','Pick "Regions" to choose a part of the tongue or pharynx and see which nerve carries touch, taste and motor there; pick "Muscles" to choose a muscle and see its nerve. Exceptions are marked.','The tongue body feels through V3 (lingual) and tastes through VII; the root does both through IX; XII moves all tongue muscles except palatoglossus. In the pharynx and palate the vagus (X) moves everything except stylopharyngeus (IX) and tensor palati (V3); sensation runs V2 (nasopharynx, palate), IX (oropharynx), X (laryngopharynx).'],
r9atr:['Score a thyroid nodule with ACR TI-RADS','Choose one option in each of the four rows and every echogenic focus that applies, then drag the nodule size. The bar shows the total points and level; the size line shows where this nodule falls against that level\'s follow-up and FNA cut-offs.','Solid, very hypoechoic, taller than wide, extrathyroidal extension and punctate echogenic foci push the score up. The higher the level, the smaller the nodule you aspirate: FNA at 2.5 cm for TR3, 1.5 cm for TR4 and 1 cm for TR5; TR1 and TR2 need neither FNA nor follow-up.'],
r9aneck:['Sort an adult neck mass: site, age and time','Pick where the mass is, how old the patient is and how long it has been there. The neck shows the zone, and the panel applies the lecture\'s rules; for a lateral mass the bars run the 80% rule on 100 masses.','Midline is a thyroid thing 90% of the time. For a lateral mass, the rule of 7s (days = infection, weeks to months = neoplasm, years = congenital) and the age rule (under 16 congenital, over 40 neoplastic) set the leading category; in an older patient the 80% rule makes a lateral mass a cancer until proven otherwise.']
});
SIDE.add('r9anerv');SIDE.add('r9atr');SIDE.add('r9aneck');

const r9aNC={V2:'var(--sla)',V3:'var(--sky)',VII:'var(--rose)',IX:'var(--iod)',X:'var(--mint)',XII:'var(--w12)',C1:'var(--mute)'};
const r9aNN={V2:'Maxillary (V2)',V3:'Mandibular (V3)',VII:'Facial (VII)',IX:'Glossopharyngeal (IX)',X:'Vagus (X)',XII:'Hypoglossal (XII)',C1:'Cervical nerve (C1)'};

/* ---- innervation map of tongue, pharynx and palate ---- */
V.r9anerv=el=>{
 const b=frame(el,{t:'Who supplies what: tongue, pharynx and palate'});
 // regions: key, label, zone id, general, taste, motor, note
 const R=[
  {n:'Tongue body (anterior 2/3)',z:'body',g:['V3','Lingual nerve'],t:['VII','Chorda tympani, riding with the lingual nerve'],m:['XII','All tongue muscles except palatoglossus'],x:'Taste and touch take different nerves here: the commonest trap.'},
  {n:'Tongue root (posterior 1/3)',z:'root',g:['IX',''],t:['IX',''],m:['XII','All tongue muscles except palatoglossus'],x:'IX carries both touch and taste from the root, and is the afferent limb of the gag reflex.'},
  {n:'Just in front of the epiglottis',z:'epi',g:['X','Internal laryngeal nerve'],t:['X','Internal laryngeal nerve'],m:null,x:'A small strip at the very back of the tongue.'},
  {n:'Nasopharynx and palate',z:'naso',g:['V2',''],t:null,m:['X','Pharyngeal plexus (except tensor palati, V3)'],x:'Sensation from the maxillary nerve.'},
  {n:'Oropharynx',z:'oro',g:['IX',''],t:null,m:['X','Pharyngeal plexus (except stylopharyngeus, IX)'],x:'IX here is why touching the back of the throat makes you gag.'},
  {n:'Laryngopharynx',z:'laryngo',g:['X',''],t:null,m:['X','Pharyngeal plexus'],x:'A sharp foreign body in the piriform recess can injure the internal laryngeal nerve (X).'}];
 const M=[
  {n:'Genioglossus',z:'body',v:'XII',a:'Protrudes the tongue'},{n:'Styloglossus',z:'body',v:'XII',a:'Pulls the tongue back and up'},{n:'Hyoglossus',z:'body',v:'XII',a:'Pulls the tongue back and down'},
  {n:'Palatoglossus',z:'arch',v:'X',a:'Raises the back of the tongue, pulls the palate down',ex:'Exception: the one tongue muscle not supplied by XII'},
  {n:'Constrictors',z:'pharynx',v:'X',a:'Squeeze the bolus down in sequence'},{n:'Stylopharyngeus',z:'pharynx',v:'IX',a:'Elevates the pharynx and larynx',ex:'Exception: the one pharyngeal muscle supplied by IX'},
  {n:'Palatopharyngeus',z:'naso',v:'X',a:'Depresses the palate; elevates the pharynx'},{n:'Salpingopharyngeus',z:'naso',v:'X',a:'Elevates the pharynx; opens the Eustachian tube'},
  {n:'Levator palati',z:'naso',v:'X',a:'Elevates the soft palate to seal the nasopharynx'},{n:'Tensor palati',z:'naso',v:'V3',a:'Tenses the palate; opens the Eustachian tube',ex:'Exception: the one palatal muscle supplied by V3'},
  {n:'Musculus uvulae',z:'naso',v:'X',a:'Shortens and lifts the uvula'},{n:'Mylohyoid',z:'floor',v:'V3',a:'Elevates the hyoid; supports the tongue'},{n:'Geniohyoid',z:'floor',v:'C1',a:'Pulls the hyoid up and forward; supports the tongue'}];
 let mode=0,ri=0,mi=0;
 b.innerHTML=`<div class="vctl"><span class="small">Show:</span>${pills(['Regions','Muscles'],0,'pmd')}</div><div class="vctl psel"></div><svg viewBox="0 0 480 262" class="vz" role="img" aria-label="Tongue seen from above beside the three parts of the pharynx"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),ps=b.querySelector('.psel');
 const zone=(z,on,col)=>{const f=on?col:'var(--soft)',s=on?col:'var(--line)',o=on?' fill-opacity="0.55"':'';
  return {f,s,o};};
 const drawSel=()=>{const arr=mode?M.map(x=>x.n):R.map(x=>x.n);ps.innerHTML='<span class="small">'+(mode?'Muscle:':'Region:')+'</span>'+pills(arr,mode?mi:ri,'pq');
  ps.querySelectorAll('.pill').forEach(q=>q.onclick=()=>{if(mode)mi=+q.dataset.i;else ri=+q.dataset.i;setPills(ps,+q.dataset.i);draw();});};
 const draw=()=>{
  const cur=mode?M[mi]:R[ri];const col=mode?r9aNC[cur.v]:r9aNC[(cur.g||cur.m)[0]];
  const on=k=>cur.z===k||(cur.z==='pharynx'&&['naso','oro','laryngo'].includes(k));
  let g=T(110,14,'Tongue from above',{a:'middle',s:11.5,w:700})+T(390,14,'Pharynx (side view)',{a:'middle',s:11.5,w:700});
  // tongue: root at top (back), body below (front)
  let z=zone('epi',on('epi'),col);g+=`<path d="M70 32 Q110 24 150 32 L146 44 Q110 38 74 44 Z" fill="${z.f}"${z.o} stroke="${z.s}" stroke-width="1.5"/>`;
  z=zone('root',on('root'),col);g+=`<path d="M74 44 Q110 38 146 44 Q164 70 168 96 L110 128 L52 96 Q56 70 74 44 Z" fill="${z.f}"${z.o} stroke="${z.s}" stroke-width="1.5"/>`;
  z=zone('body',on('body'),col);g+=`<path d="M52 96 L110 128 L168 96 Q176 150 162 190 Q140 238 110 240 Q80 238 58 190 Q44 150 52 96 Z" fill="${z.f}"${z.o} stroke="${z.s}" stroke-width="1.5"/>`;
  g+=`<path d="M52 96 L110 128 L168 96" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="110" cy="128" r="3.5" fill="var(--ink)"/>`;
  g+=T(110,60,'Root',{a:'middle',s:11,w:700,h:1})+T(110,180,'Body',{a:'middle',s:11,w:700,h:1})+T(110,114,'terminal sulcus',{a:'middle',s:9.5,c:'var(--mute)',h:1})+T(110,146,'foramen cecum',{a:'middle',s:9.5,c:'var(--mute)',h:1});
  g+=T(110,41,'in front of epiglottis',{a:'middle',s:9,c:'var(--mute)',h:1});
  // palatoglossal arch and floor markers
  z=zone('arch',on('arch'),col);g+=`<path d="M40 92 Q30 70 46 50" fill="none" stroke="${z.s}" stroke-width="${on('arch')?5:2}"/><path d="M180 92 Q190 70 174 50" fill="none" stroke="${z.s}" stroke-width="${on('arch')?5:2}"/>`;
  if(on('arch'))g+=T(110,86,'palatoglossal arches',{a:'middle',s:10,w:700,h:1});
  z=zone('floor',on('floor'),col);g+=`<path d="M48 244 Q110 252 172 244" fill="none" stroke="${z.s}" stroke-width="${on('floor')?6:2}"/>`+T(110,236,on('floor')?'floor of mouth':'',{a:'middle',s:10,w:700,h:1});
  // pharynx column
  [['naso',34,96,'Nasopharynx'],['oro',96,158,'Oropharynx'],['laryngo',158,224,'Laryngopharynx']].forEach(p=>{const q=zone(p[0],on(p[0]),col);
   g+=`<rect x="330" y="${p[1]}" width="120" height="${p[2]-p[1]}" rx="8" fill="${q.f}"${q.o} stroke="${q.s}" stroke-width="1.5"/>`+T(390,(p[1]+p[2])/2+4,p[3],{a:'middle',s:11.5,w:700,h:1});});
  g+=T(326,40,'sphenoid',{a:'end',s:9.5,c:'var(--mute)'})+T(326,99,'soft palate',{a:'end',s:9.5,c:'var(--mute)'})+T(326,161,'epiglottis',{a:'end',s:9.5,c:'var(--mute)'})+T(326,226,'cricoid',{a:'end',s:9.5,c:'var(--mute)'});
  g+=`<path d="M450 224 L450 244 M330 224 L330 244" stroke="var(--line)" stroke-width="1.5"/>`+T(390,242,'esophagus',{a:'middle',s:9.5,c:'var(--mute)'});
  // legend of nerves
  Object.keys(r9aNC).forEach((k,i)=>{const x=232,y=40+i*26;const hot=mode?cur.v===k:[cur.g,cur.t,cur.m].some(a=>a&&a[0]===k);
   g+=`<rect x="${x-26}" y="${y-11}" width="52" height="20" rx="10" fill="${hot?r9aNC[k]:'var(--panel)'}" stroke="${r9aNC[k]}" stroke-width="1.5"/>`+T(x,y+4,k,{a:'middle',s:11,w:800,c:hot?'var(--panel)':r9aNC[k]});});
  sv.innerHTML=g;
  const row=(lab,a)=>a?`<div><b style="color:${r9aNC[a[0]]}">${lab}: ${r9aNN[a[0]]}</b>${a[1]?' · '+a[1]:''}</div>`:'';
  if(mode)info.innerHTML=`<b>${cur.n}</b>: ${cur.a}.<div><b style="color:${r9aNC[cur.v]}">Nerve: ${r9aNN[cur.v]}</b></div>${cur.ex?`<div class="rx">${cur.ex}</div>`:''}`;
  else info.innerHTML=`<b>${cur.n}</b>${row('General sensation',cur.g)}${row('Taste',cur.t)}${row('Motor',cur.m)}<div class="small">${cur.x}</div>`;
 };
 b.querySelectorAll('.pmd .pill').forEach(q=>q.onclick=()=>{mode=+q.dataset.i;setPills(b.querySelector('.pmd'),mode);drawSel();draw();});
 drawSel();draw();
};

/* ---- ACR TI-RADS calculator ---- */
V.r9atr=el=>{
 const b=frame(el,{t:'Score a thyroid nodule with ACR TI-RADS'});
 const CAT=[
  {k:'Composition',o:[['Cystic or almost',0],['Spongiform',0],['Mixed cystic and solid',1],['Solid or almost',2]]},
  {k:'Echogenicity',o:[['Anechoic',0],['Hyper- or isoechoic',1],['Hypoechoic',2],['Very hypoechoic',3]]},
  {k:'Shape',o:[['Wider than tall',0],['Taller than wide',3]]},
  {k:'Margin',o:[['Smooth',0],['Ill-defined',0],['Lobulated or irregular',2],['Extra-thyroidal extension',3]]}];
 const FOC=[['Macrocalcifications',1],['Peripheral (rim) calcifications',2],['Punctate echogenic foci',3]];
 const sel=[3,2,0,0],foc=new Set();let size=1.6;
 b.innerHTML=CAT.map((c,i)=>`<div class="vctl"><span class="small">${c.k}:</span>${pills(c.o.map(x=>x[0]+' ('+x[1]+')'),sel[i],'pc'+i)}</div>`).join('')+
  `<div class="vctl"><span class="small">Echogenic foci (all that apply):</span><div class="pills pfo"><button class="pill on" data-i="-1">None or large comet-tail (0)</button>${FOC.map((f,i)=>`<button class="pill" data-i="${i}">${f[0]} (${f[1]})</button>`).join('')}</div></div>`+
  `<div class="vctl" style="flex-direction:column;align-items:stretch;gap:0"><label class="small">Nodule size: <b class="szv"></b></label><input type="range" min="0.3" max="4" step="0.1" value="${size}" class="rng2 rsz" aria-label="Nodule size in centimetres"></div>`+
  `<svg viewBox="0 0 480 190" class="vz" role="img" aria-label="TI-RADS points bar and size line"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),szv=b.querySelector('.szv');
 const LV=[{n:'TR1',d:'Benign',c:'var(--ok)'},{n:'TR2',d:'Not suspicious',c:'var(--mint)'},{n:'TR3',d:'Mildly suspicious',c:'var(--iod)'},{n:'TR4',d:'Moderately suspicious',c:'var(--saf)'},{n:'TR5',d:'Highly suspicious',c:'var(--bad)'}];
 const lvl=p=>p===0?0:p===1?-1:p===2?1:p===3?2:p<=6?3:4;
 // cut-offs per level: [follow-up from, FNA from, follow-up schedule]
 const CUT={2:[1.5,2.5,'US at 1, 3 and 5 years'],3:[1.0,1.5,'US at 1, 2, 3 and 5 years'],4:[0.5,1.0,'US every year for 5 years']};
 const draw=()=>{
  const pts=CAT.reduce((s,c,i)=>s+c.o[sel[i]][1],0)+[...foc].reduce((s,i)=>s+FOC[i][1],0);
  const L=lvl(pts);szv.textContent=size.toFixed(1)+' cm';
  // points bar 0..12+
  const X=p=>30+Math.min(p,12)*35;
  let g=T(30,14,'Total points',{s:11.5,w:700});
  const bands=[[0,0.5,0],[1.5,2.5,1],[2.5,3.5,2],[3.5,6.5,3],[6.5,12.5,4]];
  bands.forEach(([a,z,k])=>{g+=`<rect x="${X(Math.max(a,0))-(a===0?17:0)}" y="24" width="${X(z)-X(Math.max(a,0))+(a===0?17:0)}" height="30" fill="${LV[k].c}" fill-opacity="${L===k?0.9:0.22}" stroke="var(--panel)"/>`+T((X(Math.max(a,0))-(a===0?17:0)+X(z))/2,44,LV[k].n,{a:'middle',s:11.5,w:800,c:L===k?'var(--panel)':'var(--ink)'});});
  g+=`<rect x="${X(0.5)}" y="24" width="${X(1.5)-X(0.5)}" height="30" fill="var(--soft)" stroke="var(--panel)"/>`+T((X(0.5)+X(1.5))/2,44,'1?',{a:'middle',s:10.5,c:'var(--mute)'});
  for(let p=0;p<=12;p++)g+=T(X(p),68,p===12?'12+':p,{a:'middle',s:9.5,c:'var(--mute)'});
  g+=`<path d="M${X(pts)} 20 l-7 -10 h14 z" fill="var(--ink)"/>`;
  // size line 0..4 cm
  const S=c=>30+c/4*420,y0=130;
  g+=T(30,100,'Nodule size and this level\'s cut-offs',{s:11.5,w:700});
  g+=`<line x1="${S(0)}" x2="${S(4)}" y1="${y0}" y2="${y0}" stroke="var(--line)" stroke-width="8" stroke-linecap="round"/>`;
  const cu=CUT[L];
  if(cu){g+=`<line x1="${S(cu[0])}" x2="${S(cu[1])}" y1="${y0}" y2="${y0}" stroke="var(--iod)" stroke-width="8"/><line x1="${S(cu[1])}" x2="${S(4)}" y1="${y0}" y2="${y0}" stroke="var(--bad)" stroke-width="8" stroke-linecap="round"/>`;
   g+=T(S(cu[0]),y0+24,cu[0]+' cm: follow-up',{a:'middle',s:10,w:700,c:'var(--iod)'})+T(S(cu[1]),y0+38,cu[1]+' cm: FNA',{a:'middle',s:10,w:700,c:'var(--bad)'});}
  else g+=T(S(2),y0+26,'No FNA or follow-up at any size',{a:'middle',s:10.5,w:700,c:'var(--ok)'});
  [0,1,2,3,4].forEach(c=>{g+=T(S(c),y0-10,c+' cm',{a:'middle',s:9.5,c:'var(--mute)'});});
  g+=`<circle cx="${S(size)}" cy="${y0}" r="9" fill="var(--panel)" stroke="var(--ink)" stroke-width="2.5"/>`;
  sv.innerHTML=g;
  let act;
  if(!cu)act='<b>No FNA or follow-up.</b>';
  else if(size>=cu[1])act=`<b>FNA</b> (≥ ${cu[1]} cm).`;
  else if(size>=cu[0])act=`<b>No FNA yet; follow-up ${cu[2]}</b> (${cu[0]}-${(cu[1]-0.1).toFixed(1)} cm). Stop if stable; if it grows, keep following until 5 years without growth.`;
  else act=`<b>No FNA or follow-up</b> (under ${cu[0]} cm).`;
  const lv=L<0?'Between TR1 and TR2 (the chart lists no level for exactly 1 point)':`${LV[L].n} · ${LV[L].d}`;
  info.innerHTML=`<b>${pts} point${pts===1?'':'s'}: ${lv}.</b><br>A ${size.toFixed(1)} cm nodule: ${act}${sel[0]===1?'<div class="small">Spongiform scores 0 for composition.</div>':''}`;
 };
 CAT.forEach((c,i)=>b.querySelectorAll('.pc'+i+' .pill').forEach(q=>q.onclick=()=>{sel[i]=+q.dataset.i;setPills(b.querySelector('.pc'+i),sel[i]);draw();}));
 const fo=b.querySelector('.pfo');
 fo.querySelectorAll('.pill').forEach(q=>q.onclick=()=>{const i=+q.dataset.i;if(i<0)foc.clear();else{foc.has(i)?foc.delete(i):foc.add(i);}
  fo.querySelectorAll('.pill').forEach(p=>{const j=+p.dataset.i;p.classList.toggle('on',j<0?foc.size===0:foc.has(j));});draw();});
 b.querySelector('.rsz').oninput=e=>{size=+e.target.value;draw();};
 draw();
};

/* ---- adult neck mass: site, age, time ---- */
V.r9aneck=el=>{
 const b=frame(el,{t:'Sort an adult neck mass: site, age and time'});
 const SITE=['Midline','Lateral'],AGE=['Under 16','16 to 40','Over 40'],DUR=['About 7 days','7 weeks to 7 months','About 7 years'];
 let s=1,a=2,d=1;
 b.innerHTML=`<div class="vctl"><span class="small">Site:</span>${pills(SITE,s,'ps')}</div><div class="vctl"><span class="small">Age:</span>${pills(AGE,a,'pa')}</div><div class="vctl"><span class="small">How long:</span>${pills(DUR,d,'pd')}</div><svg viewBox="0 0 480 230" class="vz" role="img" aria-label="Front view of the neck with the midline and lateral zones, and bars for the 80% rule"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  let g='';
  // neck outline (front view)
  g+=`<path d="M70 20 Q60 60 66 92 L40 150 Q30 190 20 220 L200 220 Q190 190 180 150 L154 92 Q160 60 150 20" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<path d="M70 20 Q110 54 150 20" fill="none" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<rect x="92" y="60" width="36" height="140" rx="12" fill="${s===0?'var(--vio)':'var(--panel)'}" fill-opacity="${s===0?0.45:1}" stroke="${s===0?'var(--vio)':'var(--line)'}" stroke-width="1.5"/>`;
  [[48,92,38,100],[134,92,38,100]].forEach(r=>{g+=`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="12" fill="${s===1?'var(--vio)':'var(--panel)'}" fill-opacity="${s===1?0.45:1}" stroke="${s===1?'var(--vio)':'var(--line)'}" stroke-width="1.5"/>`;});
  g+=T(110,214,'midline',{a:'middle',s:10,c:'var(--mute)'})+T(30,86,'lateral',{s:10,c:'var(--mute)'});
  // right panel
  if(s===0){
   g+=T(250,26,'Midline (ish) masses',{s:11.5,w:700});
   g+=`<rect x="250" y="40" width="${0.9*210}" height="30" fill="var(--iod)" fill-opacity="0.75"/><rect x="${250+0.9*210}" y="40" width="${0.1*210}" height="30" fill="var(--sla)" fill-opacity="0.6"/>`;
   g+=T(255,60,'Thyroid 90%',{s:11.5,w:800,c:'var(--panel)'})+T(464,60,'10%',{a:'end',s:10.5,w:700,c:'var(--panel)'});
   g+=T(250,96,'Thyroid: goitre, tumour,',{s:11})+T(250,112,'thyroglossal duct cyst',{s:11});
   g+=T(250,140,'Other 10%: lymph node, dermoid cyst,',{s:11,c:'var(--mute)'})+T(250,156,'lymphatic malformation, superficial mass',{s:11,c:'var(--mute)'});
  }else{
   g+=T(240,22,'80% rule on 100 lateral masses',{s:11.5,w:700});
   const st=[['Neoplastic',80],['Malignant',64],['Metastatic',51],['Head and neck primary',41]];
   g+=`<rect x="240" y="32" width="190" height="22" rx="4" fill="var(--soft)" stroke="var(--line)"/>`+T(246,47,'100 lateral masses',{s:10.5,w:700});
   st.forEach((x,i)=>{const y=62+i*30,w=x[1]*1.9;g+=`<rect x="240" y="${y}" width="${w}" height="22" rx="4" fill="var(--vio)" fill-opacity="${a===2?0.85-i*0.12:0.35}"/>`+T(246,y+15,x[1],{s:10.5,w:800,c:'var(--panel)'})+T(246+w,y+15,x[0].toLowerCase(),{s:10.5,w:700});});
   g+=T(240,196,a===2?'Older patient: cancer until proven otherwise.':'The rule weighs most in the older patient.',{s:10.5,c:'var(--mute)'});
  }
  sv.innerHTML=g;
  // rules
  const age=a===0?'congenital':a===2?'neoplastic':null;
  const time=['infection','neoplasm','congenital'][d];
  let lead,list,next,warn='';
  if(s===0){
   if(d===2||a===0){lead='A congenital midline lesion';list='thyroglossal duct cyst, dermoid cyst, lymphatic malformation (taught in Paediatric Neck Masses)';}
   else if(d===0){lead='A thyroid thing is still most likely, but a short history points to infection or inflammation';list='thyroiditis or abscess, a reactive midline node';}
   else{lead='A thyroid thing (90%)';list='goitre or a thyroid tumour';}
   next='Thyroid route: TSH, then RAI scan (low TSH) or ultrasound with TI-RADS, then FNA.';
  }else{
   if(d===0){lead='Infection';list='a reactive node responding to a nearby or systemic infection, or suppurative lymphadenitis (viral, bacterial, mycobacterial)';next='Labs (CBC and differential, monospot, serology by exposure), ultrasound; FNA for culture if it suppurates.';
    if(a===2)warn='If it does not settle, the age rule and 80% rule put cancer back at the top.';}
   else if(d===1){lead=a===2?'Cancer until proven otherwise':'Neoplasm';list='metastatic node from a head and neck primary (mouth, oropharynx, nasopharynx, larynx, skin, thyroid, salivary), lymphoma, salivary tumour';next='Look for the primary (refer to Otolaryngology for scopes); ultrasound, FNA for cytology, CT or MRI; open biopsy only if no primary is found.';
    if(a===0)warn='The rules disagree: time says neoplasm, age says congenital. Examine and investigate rather than assume.';}
   else{lead=a===2?'Time says congenital, but the patient is older':'Congenital';list='branchial cleft cyst, lymphatic malformation (taught in Paediatric Neck Masses)';next='Ultrasound for a cystic mass; CT or MRI to define it.';
    if(a===2)warn='The age rule and 80% rule still make an older adult\'s lateral mass a cancer until proven otherwise.';}
  }
  info.innerHTML=`<b>Rule of 7s:</b> ${DUR[d].toLowerCase()} → ${time}. <b>Age rule:</b> ${age?AGE[a].toLowerCase()+' → '+age:'no strong pull'}.<div><b>Leading thought:</b> ${lead}: ${list}.</div><div><b>Next:</b> ${next}</div>${warn?`<div class="rx">${warn}</div>`:''}`;
 };
 [['.ps',v=>s=v],['.pa',v=>a=v],['.pd',v=>d=v]].forEach(([c,f])=>b.querySelectorAll(c+' .pill').forEach(q=>q.onclick=()=>{f(+q.dataset.i);setPills(b.querySelector(c),+q.dataset.i);draw();}));
 draw();
};

VMAPX['r9-integ']=Object.assign(VMAPX['r9-integ']||{},{'Nerves and vessels of the pharynx and palate':['r9anerv']});
VMAPX['r9-thyroid']=Object.assign(VMAPX['r9-thyroid']||{},{'Ultrasound: ACR TI-RADS':['r9atr']});
VMAPX['r9-hnmass']=Object.assign(VMAPX['r9-hnmass']||{},{'Midline or lateral, age and the rule of 7s':['r9aneck']});

/* ================= WEEK 9 (second half) VISUALS: neck infections, children's neck masses and airway ================= */
Object.assign(VTXT,{
r9babx:['Build the empiric regimen for a deep neck infection','Answer the two questions about the patient, then pick a drug to see what it covers on its own. Organisms you need to cover are outlined; green means covered, red means a gap.','Mouth flora (streptococci plus oral anaerobes) is the usual target, so ceftriaxone (aerobes) + Flagyl (anaerobes) is the base. MRSA risk (colonized, injecting drugs) adds vancomycin; immunocompromise or a health-care associated infection needs Pseudomonas cover, so pip-tazo replaces the base. Always add CT and drainage.'],
r9bmass:['Where is the lump? Paediatric neck masses by site','Pick a lesion to see where it sits and its key features, or start from a clue to see which lesions fit it.','Site sorts the congenital cysts: midline is a thyroglossal duct cyst (rises with tongue protrusion) or a dermoid; lateral is a second branchial anomaly (swells with colds, may drain low in the neck) or a thymic cyst; laryngeal is a saccular cyst or laryngocele; a soft, changing posterior-triangle mass in an infant is a lymphatic malformation.'],
r9bstr:['Where is the obstruction? Stridor by level','Pick the level of the airway that is narrowed. The airway lights up at that level, the breath bar shows when the noise is heard, and the panel gives the causes from this lecture.','Above or at the glottis the airway is sucked shut on inspiration (inspiratory stridor); in the fixed subglottic ring it is narrow in both phases (biphasic); inside the chest the airway is squeezed on expiration (expiratory wheeze). A child\'s narrowest point is the cricoid, the only complete ring.']
});
SIDE.add('r9babx');SIDE.add('r9bmass');SIDE.add('r9bstr');

/* ---- deep neck infection: regimen and coverage map ---- */
V.r9babx=el=>{
 const b=frame(el,{t:'Build the empiric regimen for a deep neck infection'});
 const ORG=[
  {k:'mrsa',n:'MRSA',x:24,y:58},{k:'mssa',n:'S. aureus (MSSA)',x:96,y:58},{k:'vgs',n:'Viridans strep',x:120,y:92},{k:'spy',n:'S. pyogenes',x:70,y:126},
  {k:'eco',n:'E. coli / Klebsiella',x:250,y:92},{k:'pse',n:'Pseudomonas',x:250,y:58},
  {k:'pep',n:'Peptostreptococcus',x:80,y:190},{k:'fus',n:'Fusobacterium',x:250,y:178},{k:'bfr',n:'B. fragilis',x:250,y:212}];
 const COV={ctx:['mssa','vgs','spy','eco'],fla:['pep','fus','bfr'],van:['mrsa','mssa','vgs','spy','pep'],pip:['mssa','vgs','spy','eco','pse','pep','fus','bfr']};
 const DN={ctx:'Ceftriaxone',fla:'Flagyl',van:'Vancomycin',pip:'Pip-tazo'};
 const SHOW=['The regimen','Ceftriaxone','Flagyl','Vancomycin','Pip-tazo'],SK=[null,'ctx','fla','van','pip'];
 let mr=0,ic=0,sh=0;
 b.innerHTML=`<div class="vctl"><span class="small">MRSA risk factors?</span>${pills(['No','Yes'],0,'pmr')}</div><div class="vctl"><span class="small">Immunocompromised or health-care associated?</span>${pills(['No','Yes'],0,'pic')}</div><div class="vctl"><span class="small">Show coverage of:</span>${pills(SHOW,0,'psh')}</div><svg viewBox="0 0 440 250" class="vz" role="img" aria-label="Coverage map of organisms by Gram stain and oxygen use"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const reg=ic?['pip']:['ctx','fla'];if(mr)reg.unshift('van');
  const drugs=sh?[SK[sh]]:reg;
  const cov=new Set(drugs.flatMap(d=>COV[d]));
  const need=new Set(['mssa','vgs','spy','pep','fus']);if(mr)need.add('mrsa');if(ic){need.add('pse');need.add('eco');}
  let g=`<line x1="20" y1="150" x2="420" y2="150" stroke="var(--line)" stroke-width="2"/><line x1="230" y1="22" x2="230" y2="238" stroke="var(--line)" stroke-width="2"/>`;
  g+=T(230,15,'AEROBES',{a:'middle',s:10.5,w:800,c:'var(--mute)'})+T(230,248,'ANAEROBES',{a:'middle',s:10.5,w:800,c:'var(--mute)'});
  g+=T(24,166,'Gram positive',{s:10.5,w:700,c:'var(--mute)'})+T(416,166,'Gram negative',{a:'end',s:10.5,w:700,c:'var(--mute)'});
  g+=T(24,236,'mostly mouth',{s:9.5,c:'var(--mute)'})+T(416,236,'lower GI: B. fragilis',{a:'end',s:9.5,c:'var(--mute)'});
  ORG.forEach(o=>{const c=cov.has(o.k),n=need.has(o.k),w=Math.max(70,o.n.length*6.9+18);
   const col=c?'var(--ok)':(n?'var(--bad)':'var(--mute)'),bg=c?'var(--ok-bg)':(n?'var(--bad-bg)':'var(--panel)');
   g+=`<rect x="${o.x}" y="${o.y-13}" width="${w}" height="26" rx="13" fill="${bg}" stroke="${col}" stroke-width="${n?2.6:1}" ${n?'':'stroke-dasharray="4 3"'}/>`;
   g+=T(o.x+w/2,o.y+4,(c?'✓ ':(n?'✗ ':''))+o.n,{a:'middle',s:11,w:n?800:500,c:n||c?'var(--ink)':'var(--mute)'});});
  sv.innerHTML=g;
  const gaps=[...need].filter(k=>!cov.has(k)).map(k=>ORG.find(o=>o.k===k).n);
  const regTxt=reg.map(d=>DN[d]).join(' + ');
  let t=`<b>Regimen for this patient:</b> ${regTxt}, plus <b>CT</b> and <b>incision and drainage</b> (± steroids).`;
  if(sh)t+=`<br><b>${DN[SK[sh]]} alone</b> ${gaps.length?'leaves gaps: '+gaps.join(', ')+'.':'covers everything this patient needs, but the slides still pair it as shown.'}`;
  else t+=`<br>${gaps.length?'Gaps: '+gaps.join(', '):'Every organism this patient needs covered is covered.'}`;
  t+=`<div class="rx">${ic?'Pseudomonas cover: pip-tazo replaces ceftriaxone + Flagyl.':'Base: ceftriaxone for the aerobes, Flagyl for the anaerobes.'}${mr?' MRSA risk: vancomycin added.':''}</div>`;
  info.innerHTML=t;
 };
 b.querySelectorAll('.pmr .pill').forEach(q=>q.onclick=()=>{mr=+q.dataset.i;setPills(b.querySelector('.pmr'),mr);draw();});
 b.querySelectorAll('.pic .pill').forEach(q=>q.onclick=()=>{ic=+q.dataset.i;setPills(b.querySelector('.pic'),ic);draw();});
 b.querySelectorAll('.psh .pill').forEach(q=>q.onclick=()=>{sh=+q.dataset.i;setPills(b.querySelector('.psh'),sh);draw();});
 draw();
};

/* ---- paediatric neck masses by site ---- */
V.r9bmass=el=>{
 const b=frame(el,{t:'Where is the lump? Paediatric neck masses by site'});
 const L=[
  {n:'Thyroglossal duct cyst',site:'Midline',at:[[240,104,16,8]],track:'M240 64 L240 168',tx:'<b>70% of congenital cysts</b>; 65% infrahyoid, 15% at the hyoid, 20% suprahyoid. Remnant of the thyroid\'s descent from the foramen cecum. <b>Enlarges after a URI; elevates on tongue protrusion.</b>'},
  {n:'Dermoid cyst',site:'Midline',at:[[240,77,14,8]],tx:'Midline cystic mass; named on the slides as the other anterior/midline cyst (no further detail given).'},
  {n:'Second branchial anomaly',site:'Lateral',at:[[192,122,18,22]],pin:[214,204],track:'M214 204 Q200 160 194 122 Q192 90 210 62',tx:'<b>Over 90% of branchial anomalies</b>; 10% bilateral (right if unilateral); 80% present by age 5. Cyst, sinus or fistula along the front of the sternocleidomastoid: <b>recurrent swelling with URIs, recurrent discharge from a lower-neck opening.</b> Complete excision (3% recurrence; 20% after earlier partial excision or abscess drainage).'},
  {n:'Thymic cyst',site:'Lateral',at:[[208,186,12,10]],tx:'Lateral cystic mass; named on the slides only.'},
  {n:'Saccular cyst / laryngocele',site:'Laryngeal',at:[[266,122,9,8]],tx:'Laryngeal cysts; named on the slides only.'},
  {n:'Lymphatic malformation',site:'Posterior triangle (also anterior)',at:[[132,168,24,30],[152,150,16,16]],tx:'60% apparent at birth, 90% before age 2; head and neck most common. <b>Soft, fluctuant, lobulated, may change size, not attached to skin but fixed to deep tissues.</b> Macrocystic (&gt; 2 mL) vs microcystic. MRI best; sclerotherapy or surgery (treatment of choice; 10% recurrence if complete, 15-50% if not).'}];
 const CL=[
  {n:'Rises on tongue protrusion',f:[0]},{n:'Swells after a URI',f:[0,2]},{n:'Drains from a lower-neck opening',f:[2]},
  {n:'Soft, lobulated, changes size, infant',f:[5]},{n:'Midline',f:[0,1,5]},{n:'Lateral',f:[2,3,5]}];
 let mode=0,i=0,c=0;
 b.innerHTML=`<div class="vctl"><span class="small">Lesion:</span>${pills(L.map(x=>x.n),0,'pl')}</div><div class="vctl"><span class="small">Or start from a clue:</span>${pills(CL.map(x=>x.n),-1,'pc')}</div><svg viewBox="0 0 480 250" class="vz" role="img" aria-label="Front view of a child's neck with lesion sites"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const base=()=>{let g='';
  g+=`<path d="M150 24 Q160 56 240 62 Q320 56 330 24" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  g+=`<path d="M172 64 Q166 150 160 226 M308 64 Q314 150 320 226" fill="none" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<path d="M70 236 Q150 222 232 226 M248 226 Q330 222 410 236" fill="none" stroke="var(--line)" stroke-width="3"/>`;
  g+=`<path d="M178 58 L230 224 M302 58 L250 224" fill="none" stroke="var(--rose)" stroke-width="7" stroke-opacity=".35" stroke-linecap="round"/>`;
  g+=`<path d="M170 80 Q130 170 96 232 M310 80 Q350 170 384 232" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 4"/>`;
  g+=`<path d="M222 92 L258 92" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`+T(266,95,'hyoid',{s:9.5,c:'var(--mute)'});
  g+=`<path d="M226 118 L240 140 L254 118" fill="none" stroke="var(--ink)" stroke-width="2"/>`+T(282,140,'thyroid cartilage',{s:9.5,c:'var(--mute)'});
  g+=`<path d="M228 150 L252 150" stroke="var(--ink)" stroke-width="2.5"/>`;
  g+=`<path d="M224 166 Q232 160 240 170 Q248 160 256 166 Q258 182 246 182 L234 182 Q222 182 224 166Z" fill="var(--sla-bg)" stroke="var(--sla)" stroke-width="1.2"/>`+T(275,178,'thyroid',{s:9.5,c:'var(--mute)'});
  g+=T(240,40,'chin',{a:'middle',s:9.5,c:'var(--mute)'})+T(122,112,'posterior',{a:'middle',s:9.5,c:'var(--mute)'})+T(122,123,'triangle',{a:'middle',s:9.5,c:'var(--mute)'});
  g+=T(205,214,'SCM',{a:'end',s:9.5,c:'var(--rose)'})+T(240,244,'patient\'s right on the left of the picture',{a:'middle',s:9,c:'var(--mute)'});
  return g;};
 const mark=(x,on,dim)=>{let g='';const col=on?'var(--vio)':'var(--mute)';
  if(x.track)g+=`<path d="${x.track}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="4 3" opacity="${dim?.35:1}"/>`;
  x.at.forEach(a=>{g+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[3]}" fill="${on?'var(--vio-bg)':'var(--panel)'}" stroke="${col}" stroke-width="${on?2.5:1}" opacity="${dim?.35:.92}"/>`;});
  if(x.pin)g+=`<circle cx="${x.pin[0]}" cy="${x.pin[1]}" r="3.5" fill="${col}" opacity="${dim?.35:1}"/>`;
  return g;};
 const draw=()=>{
  let g=base();
  if(mode===0){L.forEach((x,j)=>{if(j!==i)g+=mark(x,false,true);});g+=mark(L[i],true,false);
   const a=L[i].at[0];g+=T(a[0]+(a[0]<240?-a[2]-4:a[2]+4),a[1]-a[3]-4,L[i].n,{a:a[0]<240?'end':'start',s:11,w:800,c:'var(--vio)',h:1});
   info.innerHTML=`<b>${L[i].n}</b> · ${L[i].site}.<br>${L[i].tx}`;}
  else{const f=CL[c].f;L.forEach((x,j)=>{g+=mark(x,f.includes(j),!f.includes(j));});
   info.innerHTML=`<b>Clue: ${CL[c].n}.</b> Fits: ${f.map(j=>L[j].n).join(', ')}.${c===1?' Congenital masses are often first noticed after a URI makes them swell.':''}${c===4||c===5?' Lymphatic malformations can be anterior or lateral.':''}`;}
  sv.innerHTML=g;
 };
 b.querySelectorAll('.pl .pill').forEach(q=>q.onclick=()=>{mode=0;i=+q.dataset.i;setPills(b.querySelector('.pl'),i);setPills(b.querySelector('.pc'),-1);draw();});
 b.querySelectorAll('.pc .pill').forEach(q=>q.onclick=()=>{mode=1;c=+q.dataset.i;setPills(b.querySelector('.pc'),c);setPills(b.querySelector('.pl'),-1);draw();});
 draw();
};

/* ---- stridor by level of obstruction ---- */
V.r9bstr=el=>{
 const b=frame(el,{t:'Where is the obstruction? Stridor by level'});
 const LV=[
  {n:'Supraglottis',y:[40,80],ph:[1,0],t:'Inspiratory stridor',ex:'<b>Epiglottitis</b> (Hib, unvaccinated child): the large, floppy child\'s epiglottis swells and is sucked in on inspiration.'},
  {n:'Glottis',y:[80,104],ph:[1,0],t:'Inspiratory stridor',ex:'<b>Vocal cord paralysis</b> (less likely cause on the slides).'},
  {n:'Subglottis',y:[104,140],ph:[1,1],t:'Biphasic stridor',ex:'<b>Subglottic stenosis</b>, <b>subglottic hemangioma</b>. <b>Croup</b> is subglottic too, though the slides list its stridor as inspiratory, with a barking cough and a steeple sign. This is the <b>narrowest point in a child</b>: the cricoid is a complete ring and cannot expand.'},
  {n:'Intrathoracic trachea / bronchi',y:[176,240],ph:[0,1],t:'Expiratory (wheeze)',ex:'<b>Foreign body</b> in a mainstem bronchus (right then left on the slide): wheeze or decreased breath sounds, air trapping on an expiratory film.'}];
 let i=2;
 b.innerHTML=`<div class="vctl"><span class="small">Narrowed level:</span>${pills(LV.map(x=>x.n),i,'plv')}</div><svg viewBox="0 0 440 250" class="vz" role="img" aria-label="Airway schematic with stridor timing"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const L=LV[i];let g='';
  // airway tube
  g+=`<rect x="${70}" y="${L.y[0]}" width="120" height="${L.y[1]-L.y[0]}" rx="8" fill="var(--vio-bg)"/>`;
  g+=`<path d="M100 40 L100 176 L70 236 M160 40 L160 176 L190 236 M112 176 L122 192 M148 176 L138 192 M122 192 L104 236 M138 192 L156 236" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  g+=`<path d="M100 52 Q120 44 126 70" fill="none" stroke="var(--rose)" stroke-width="4" stroke-linecap="round"/>`+T(64,58,'epiglottis',{a:'end',s:10,c:'var(--mute)'});
  g+=`<path d="M100 92 L124 94 M160 92 L136 94" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`+T(64,96,'vocal folds',{a:'end',s:10,c:'var(--mute)'});
  g+=`<rect x="96" y="110" width="68" height="16" rx="5" fill="none" stroke="var(--saf)" stroke-width="3"/>`+T(64,122,'cricoid ring',{a:'end',s:10,c:'var(--saf)',w:700});
  for(let y=136;y<176;y+=9)g+=`<path d="M102 ${y} L158 ${y}" stroke="var(--line)" stroke-width="3"/>`;
  g+=`<line x1="40" y1="166" x2="220" y2="166" stroke="var(--mute)" stroke-dasharray="5 4"/>`+T(222,163,'thoracic inlet',{s:9.5,c:'var(--mute)'})+T(222,182,'(inside the chest)',{s:9.5,c:'var(--mute)'});
  // narrowing marker
  const ym=(L.y[0]+L.y[1])/2;
  g+=`<path d="M60 ${ym} L92 ${ym}" stroke="var(--vio)" stroke-width="3" marker-end="none"/><circle cx="58" cy="${ym}" r="4" fill="var(--vio)"/>`;
  g+=T(130,ym+4,'narrowed',{a:'middle',s:10.5,w:800,c:'var(--vio)',h:1});
  // breath bar
  const bx=250,bw=170;
  g+=T(bx+bw/2,40,'One breath',{a:'middle',s:11.5,w:700});
  ['Inspiration','Expiration'].forEach((p,k)=>{const x=bx+k*bw/2,on=L.ph[k];
   g+=`<rect x="${x}" y="52" width="${bw/2-4}" height="46" rx="9" fill="${on?'var(--bad-bg)':'var(--panel)'}" stroke="${on?'var(--bad)':'var(--line)'}" stroke-width="${on?2:1}"/>`;
   g+=T(x+bw/4-2,70,p,{a:'middle',s:10.5,w:700,c:on?'var(--bad)':'var(--mute)'});
   g+=T(x+bw/4-2,89,on?'noise':'quiet',{a:'middle',s:10.5,c:on?'var(--bad)':'var(--mute)'});
   if(on)for(let z=0;z<5;z++)g+=`<path d="M${x+10+z*15} 100 l4 6 l4 -6" fill="none" stroke="var(--bad)" stroke-width="1.5"/>`;});
  g+=T(bx+bw/2,132,L.t,{a:'middle',s:14,w:800,c:'var(--bad)'});
  g+=T(bx+bw/2,154,i<2?'sucked shut breathing in':i===2?'fixed ring: narrow both ways':'squeezed breathing out',{a:'middle',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>${L.n} · ${L.t}.</b><br>${L.ex}`;
 };
 b.querySelectorAll('.plv .pill').forEach(q=>q.onclick=()=>{i=+q.dataset.i;setPills(b.querySelector('.plv'),i);draw();});
 draw();
};

VMAPX['r9-neckinf']=Object.assign(VMAPX['r9-neckinf']||{},{'Empiric antibiotics for a deep neck infection':['r9babx']});
VMAPX['r9-paedmass']=Object.assign(VMAPX['r9-paedmass']||{},{'Sorting a mass by character and site':['r9bmass']});
VMAPX['r9-stridor']=Object.assign(VMAPX['r9-stridor']||{},{'Stridor and what its timing tells you':['r9bstr']});

const VM = (typeof VMAPX !== 'undefined' ? VMAPX : {});
GM_MED_REGISTER("pom-respiratory", { BK, V: typeof V !== "undefined" ? V : {}, VM, mountViz: typeof mountViz === "function" ? mountViz : () => {}, stopAllViz: typeof stopAllViz === "function" ? stopAllViz : () => {} });
})();
