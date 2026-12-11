/* Block 3: Hematology. Copied from MedNotes blocks/fom-block-3 by tools/import_mednotes.js. Do not edit here. */
(function () {
"use strict";
const BK = {weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}}; const B4 = BK;
// Week 9 · Red Cells & Anemia (Oct 26–29, 2026)
BK.weeks.push({n:9, title:"Red Cells & Anemia", blurb:"How the marrow makes blood, how to read a CBC and film, and how to sort anemia by red cell size into iron, globin, marrow, vitamin and destruction problems, then treat it.", groups:[
{name:"1 · Making blood and reading the CBC", lectures:[
{id:"w9-hemato", title:"Introduction to Hematopoiesis", who:"Dr. Nikhil Sangle", y:3, mins:6,
big:"One rare, self-renewing stem cell in the marrow makes every blood cell through stepwise maturation, so the marrow holds every stage while normal blood shows only the finished products.",
los:["Describe the steps of normal hematopoiesis in the fetus, newborn and adult","List factors affecting differentiation, maturation and proliferation of all hematopoietic cell lines","Under normal conditions, compare and contrast hematopoietic cells in the peripheral blood and bone marrow","Explain why bone marrow samples are taken at specific sites"],
secs:[
{t:"Where blood is made: embryo to adult", lo:[1], y:"H", h:`
<p class="why">Explains why a sick marrow can push blood-making back into the liver and spleen (extramedullary hematopoiesis), which shows up as hepatosplenomegaly.</p>
<p><b>Hematopoiesis</b> is the making of all blood components. The job moves from organ to organ before birth:</p>
<table class="tbl"><tr><th>Site</th><th>When</th><th>What it makes</th></tr>
<tr><td>Yolk sac</td><td>From <span class="k">day 18 (2–3 weeks)</span></td><td>Islands of red cells; also macrophages and megakaryocytes</td></tr>
<tr><td>AGM region (aorta, gonad, mesonephros)</td><td>Early</td><td>Lymphoid and non-lymphoid stem cells</td></tr>
<tr><td>Liver</td><td>Red cell progenitors by <span class="k">5–6 weeks</span></td><td>Red, myeloid and lymphoid lines (CFU-G, CFU-GEMM by 7 weeks)</td></tr>
<tr><td>Lymph plexuses, thymus</td><td>From 9 weeks</td><td>Mainly lymphocytes</td></tr>
<tr><td>Spleen</td><td>About the 4th fetal month</td><td>Progenitors settle there</td></tr>
<tr><td>Bone marrow</td><td><span class="k">Main site after week 24</span> (6th–7th month) and for life</td><td>Everything</td></tr></table>
<p>After birth, the marrow is normally the <span class="k">only</span> site. Liver and spleen stop making blood, but in severe stress or some blood disorders they can restart: <b>extramedullary hematopoiesis</b>.</p>
<p class="small">CFU = colony-forming unit; G = granulocyte, E = erythroid, MM = monocyte and megakaryocyte.</p>
`},
{t:"The stem cell and its two lineages", lo:[1,2], y:"H", h:`
<p class="why">Every later lecture on leukemia, MDS and aplastic anemia is a story about this stem cell or one of its branches going wrong.</p>
<ul><li>One <b>pluripotent hematopoietic stem cell (HSC)</b> is the origin of every cell in marrow and blood.</li>
<li>It is <span class="k">&lt;1% of marrow cells</span>, can <b>self-renew</b> (most sit resting), is very resilient, and can make <b>10 lineages</b>.</li>
<li>It has no distinctive look under the microscope (you can't tell it from a committed blast), so it's identified by surface markers: <span class="k">CD34 and CD117</span>.</li></ul>
<p>The HSC gives rise to committed (unipotent) progenitors, each able to form a colony (CFU). There are two big branches:</p>
<div class="cmp"><div><h5>Myeloid lineage</h5><ul><li>Red cells (erythroid)</li><li>Granulocytes (neutrophils, eosinophils, basophils/mast cells)</li><li>Monocytes</li><li>Megakaryocytes → platelets</li><li>Dendritic cells</li></ul></div><div><h5>Lymphoid lineage</h5><ul><li>B lymphocytes</li><li>T lymphocytes</li><li>NK cells</li></ul></div></div>
`},
{t:"What the marrow supplies: growth factors and stroma", lo:[2], y:"H", h:`
<p class="why">Several of these factors are drugs you'll prescribe (EPO, G-CSF), and knowing where they're made explains anemia in kidney disease.</p>
<p>To keep hematopoiesis going, the marrow must provide two things: <b>soluble growth factors</b> and a supportive <b>cellular scaffold (stroma)</b>.</p>
<table class="tbl"><tr><th>Growth factor</th><th>Main job</th></tr>
<tr><td>Stem cell factor (SCF, c-kit ligand)</td><td>Acts on early stem cells</td></tr>
<tr><td>GM-CSF</td><td>Granulocytes and macrophages</td></tr>
<tr><td>G-CSF (filgrastim, Neupogen)</td><td>Neutrophils; given to raise neutrophil counts</td></tr>
<tr><td>M-CSF</td><td>Monocytes and macrophages</td></tr>
<tr><td>Interleukins IL-3, IL-5, IL-6</td><td>Several lines (IL-5: eosinophils)</td></tr>
<tr><td><span class="k">Erythropoietin (EPO)</span></td><td>Red cells; <span class="k">made in the kidney</span></td></tr>
<tr><td><span class="k">Thrombopoietin (TPO)</span></td><td>Platelets; <span class="k">made in the liver</span></td></tr></table>
<p><b>Stroma</b>: vascular sinuses (endothelium with a thin basement membrane; they control release of mature cells into blood), reticular/adventitial cells, fat (also promotes hematopoiesis), bone cells (osteoblasts make growth factors) and extracellular matrix (fibronectin, collagens, proteoglycans) that anchors developing cells.</p>
`},
{t:"Maturation sequences", lo:[1,3], y:"H", h:`
<p class="why">You need the order of stages to read a smear: a stage that belongs in the marrow showing up in blood is abnormal.</p>
<table class="tbl"><tr><th>Line</th><th>Stages (youngest → oldest)</th></tr>
<tr><td>Granulocytes</td><td>Myeloblast → promyelocyte → myelocyte → metamyelocyte → band → segmented neutrophil</td></tr>
<tr><td>Red cells</td><td>Proerythroblast → basophilic → polychromatic → orthochromatic erythroblast (nucleated RBC) → <span class="k">reticulocyte</span> → mature RBC</td></tr>
<tr><td>Platelets</td><td>Megakaryoblast → promegakaryocyte → megakaryocyte sheds platelets</td></tr>
<tr><td>Monocytes</td><td>Monoblast → promonocyte → monocyte</td></tr></table>
<p>As red cells mature they fill with hemoglobin and then push out the nucleus. The reticulocyte has lost its nucleus but still holds some RNA.</p>
<p><b>Leukemia as a stuck assembly line:</b></p>
<ul><li>Arrest at the <span class="k">myeloblast</span> → acute myeloid leukemia (AML)</li>
<li>Arrest at the <span class="k">promyelocyte</span> → acute promyelocytic leukemia (APL)</li>
<li><span class="k">No arrest</span>, just far too many mature myeloid cells → chronic myeloid leukemia (CML)</li></ul>
`},
{t:"Marrow vs blood: what's normal where", lo:[3], y:"H", h:`
<p class="why">If a "marrow-only" cell turns up on a blood film, something is pushing immature cells out (marrow infiltration, severe stress, leukemia).</p>
<table class="tbl"><tr><th>Cell</th><th>Bone marrow</th><th>Peripheral blood</th></tr>
<tr><td>Megakaryocytes</td><td>Present</td><td>Absent</td></tr>
<tr><td>Blasts and promyelocytes</td><td>Present</td><td><span class="k">Absent</span></td></tr>
<tr><td>Myelocytes and metamyelocytes</td><td>Present</td><td>Absent</td></tr>
<tr><td>Bands and segmented granulocytes</td><td>Present</td><td><span class="k">Present</span></td></tr>
<tr><td>Erythroblasts / nucleated RBCs</td><td>Present</td><td><span class="k">Absent</span></td></tr></table>
<p class="small">Reticulocytes are normally present in blood in small numbers (about 1% of red cells, since about 1% of red cells are replaced each day); see Approach to Normocytic Anemia.</p>
`},
{t:"Getting a marrow sample", lo:[4], y:"M", h:`
<p class="why">Many anemias and all leukemias are diagnosed from the marrow, so know where and how it's sampled.</p>
<ul><li><b>Core (trephine) biopsy</b> with a Jamshidi needle from the <span class="k">posterior superior iliac spine</span>: the best site in adults and children. The <span class="k">anterior tibial shaft</span> can be used in infants. Aim for a 1–2 cm core; touch imprints are made before fixation.</li>
<li><b>Aspirate</b>: before or after the core, a separate puncture through the same incision, about 1.0 mL. Send for <b>cytogenetics</b> and <b>flow cytometry</b>.</li></ul>
<p>Why these sites: in adults, active (red) marrow has retreated to the central skeleton (pelvis, sternum, vertebrae), and the posterior iliac crest is large, superficial and away from vital organs. In infants, red marrow still fills the long bones, so the tibia works.</p>
<p class="small">The core shows architecture and cellularity (e.g. a fatty, empty marrow in aplastic anemia); the aspirate shows individual cell morphology.</p>
`}
],
rr:["Hematopoiesis: yolk sac (day 18) → liver (5–6 wk) → spleen (4th month) → bone marrow (main site after week 24, sole site after birth).","Extramedullary hematopoiesis = liver/spleen restart blood-making in severe stress or marrow disease.","HSC: <1% of marrow, self-renewing, 10 lineages, no distinctive morphology, CD34+ CD117+.","Myeloid lineage: RBC, granulocytes, monocytes, megakaryocytes. Lymphoid: B, T, NK.","EPO is made in the kidney; TPO in the liver; G-CSF (Neupogen) drives neutrophils.","Granulocytes: myeloblast → promyelocyte → myelocyte → metamyelocyte → band → seg.","Normal blood: no blasts, promyelocytes, myelocytes, nucleated RBCs or megakaryocytes; bands and segs are present.","AML = myeloblast arrest; APL = promyelocyte arrest; CML = no arrest, too many mature cells.","Marrow biopsy: posterior superior iliac spine (anterior tibia in infants); aspirate 1 mL for cytogenetics and flow."],
cards:[["First site of blood formation in the embryo, and when?","Yolk sac, from about day 18 (2–3 weeks)."],["When does the bone marrow become the main site of hematopoiesis?","After the 24th week of gestation (6th–7th month)."],["What is extramedullary hematopoiesis?","Blood-making outside the marrow (liver, spleen) in severe stress or some blood disorders."],["Surface markers of the hematopoietic stem cell?","CD34 and CD117."],["What fraction of marrow cells are stem cells?","Less than 1%."],["Name the myeloid lineage cells.","Red cells, granulocytes, monocytes, megakaryocytes/platelets (also eosinophils, basophils/mast cells, dendritic cells)."],["Name the lymphoid lineage cells.","B cells, T cells, NK cells."],["Where is EPO made? TPO?","EPO: kidney. TPO: liver."],["Brand name of G-CSF on the slide?","Neupogen (filgrastim)."],["Order of granulocyte maturation?","Myeloblast, promyelocyte, myelocyte, metamyelocyte, band, segmented neutrophil."],["Last red cell stage before the mature RBC?","Reticulocyte."],["Maturation arrest at the myeloblast stage causes?","Acute myeloid leukemia (AML)."],["Maturation arrest at the promyelocyte stage causes?","Acute promyelocytic leukemia (APL)."],["Which granulocyte stages are normally seen in blood?","Bands and segmented neutrophils only."],["Are nucleated RBCs normal in adult blood?","No: present in marrow, absent from normal blood."],["Preferred marrow biopsy site in adults? In infants?","Posterior superior iliac spine; anterior tibial shaft in infants."],["What is the marrow aspirate sent for?","Cytogenetics and flow cytometry (and morphology)."]]}
,
{id:"w9-fatigue", title:"Approach to Fatigue: Bloody Online Lab", who:"Drs. Cyrus Hsia, Nikhil Sangle, Ian H. Chin-Yee & Ziad Solh", y:3, mins:10,
big:"The CBC gives the numbers (Hb, MCV, RDW, platelets, white cells) and the blood film gives the shapes; anemia is a low Hb, the MCV sorts its causes into three bins, and each odd red cell shape points to a short list of diseases.",
los:["Describe an approach to anemia","List the indices of the complete blood count (CBC)","Describe the Coulter counter","Interpret common blood films in patients with anemia","Compare and contrast different red cell morphology on blood films","List disorders based on red cell morphology on blood films"],
secs:[
{t:"Reading a CBC report", lo:[1], y:"H", h:`
<p class="why">Every anemia question starts with a CBC printout: know which line is which and what "out of range" really means.</p>
<p>The <b>CBC</b> is a venous blood sample run through an analyser. It counts and sizes the cells; the <b>peripheral blood film</b> is the same blood smeared on a slide and looked at under the microscope. A <b>"CBC + diff"</b> (CBC/D) adds the <span class="k">white cell differential</span>: neutrophils, lymphocytes, monocytes, eosinophils, basophils.</p>
<table class="tbl"><tr><th>Line on the report</th><th>Means</th><th>Example reference range</th></tr>
<tr><td>LKC</td><td>Leukocytes (white cells)</td><td>4.0–10.0 ×10⁹/L</td></tr>
<tr><td>ERC</td><td>Erythrocyte (red cell) count</td><td>4.50–6.50 ×10¹²/L</td></tr>
<tr><td>Hemoglobin</td><td>Oxygen-carrying protein</td><td>135–170 g/L</td></tr>
<tr><td>HCT</td><td>Hematocrit: fraction of blood volume that is red cells</td><td>0.40–0.51</td></tr>
<tr><td>MCV</td><td>Mean cell volume: average red cell size</td><td>79.0–97.0 fL</td></tr>
<tr><td>RDW</td><td>Red cell distribution width: spread of sizes</td><td>12.0–15.0</td></tr>
<tr><td>MPV / Thrombocytes</td><td>Mean platelet volume / platelet count</td><td>7.1–11.1 fL / 150–400 ×10⁹/L</td></tr></table>
<p><b>Reference ranges</b> are set by each lab from its own reagents and healthy people, as the <span class="k">mean ± 2 standard deviations</span> (covers 95% of the "normal" population). So <span class="k">5% of healthy people fall outside</span>, and ranges differ between labs and between men and women.</p>
<p>The CBC does <b>not</b> include kidney, liver or thyroid function, glucose, cholesterol, calcium or electrolytes.</p>
<div class="case">The lab's example: WBC 0.9, Hb 83, MCV 86.2, platelets &lt;10, neutrophils 0.3. All three lines are low (<b>pancytopenia</b>) with a normal MCV.</div>
`},
{t:"The Coulter counter", lo:[2], y:"M", h:`
<p class="why">Explains where the MCV and RDW come from: the machine measures each cell's volume one at a time.</p>
<ol class="steps"><li><b>Setup</b>: a tube with a tiny aperture in its wall sits in a beaker of cells suspended in a weak electrolyte.</li>
<li><b>Electrodes</b>: one inside the tube, one outside; a current flows through the electrolyte across the aperture.</li>
<li><b>Aperture</b>: as each cell passes through, it displaces its own volume of electrolyte, so <span class="k">resistance rises in a pulse</span>.</li>
<li>Each pulse = one cell counted; the <b>pulse height is proportional to the cell's volume</b> (large cell, tall pulse).</li></ol>
<p>Averaging the volumes gives the MCV; the spread of volumes gives the RDW.</p>
`},
{t:"The cells and the red cell indices", lo:[1,2], y:"H", h:`
<p class="why">Each index answers a different question about the red cells; RDW is the one students forget.</p>
<div class="cmp"><div><h5>White cells (LKC)</h5><p>Five types on the differential. Neutrophils fight bacteria and fungi; lymphocytes fight viruses. 10–15 µm.</p></div>
<div><h5>Red cells (erythrocytes)</h5><p>Biconcave discs with no nucleus, organelles or granules, full of hemoglobin. 7–9 µm.</p></div>
<div><h5>Platelets (thrombocytes)</h5><p>Smallest cells, 1–3 µm. No nucleus but alpha granules, dense granules and lysosomes. Form a clot with clotting factors; low counts cause easy bruising and bleeding.</p></div></div>
<ul><li><b>Hemoglobin</b>: the main protein in red cells; each molecule binds up to 4 O₂.</li>
<li><b>Hematocrit</b>: volume of blood occupied by red cells, as 40–51% or 0.40–0.51.</li>
<li><b>MCV</b>: the <span class="k">average red cell size</span>, in femtolitres (fL).</li>
<li><b>RDW</b>: <span class="k">how variable</span> the sizes are. Two samples can share an MCV yet differ in spread; a mix of small and large cells gives a normal MCV but a high RDW.</li></ul>
`},
{t:"Anemia and the MCV differential", lo:[1], y:"H", h:`
<p class="why">This three-column table is the frame for the rest of the week.</p>
<p><b>Anemia</b> = hemoglobin below the reference range for age and sex. At LHSC: <span class="k">Hb &lt;135 g/L in adult males, &lt;115 g/L in females</span>. Anemia is a description, not a diagnosis: the cause (etiology) must be found, starting with a differential diagnosis sorted by MCV.</p>
<table class="tbl"><tr><th>Low MCV (&lt;79 fL): microcytic</th><th>Normal MCV (79–97 fL): normocytic</th><th>High MCV (&gt;97 fL): macrocytic</th></tr>
<tr><td>Iron deficiency<br>Thalassemia<br>Sideroblastic anemia<br>Lead poisoning<br>(Anemia of chronic disease)</td><td>Hemolytic anemias<br>Blood loss<br>Bone marrow / production disorders<br>(Anemia of chronic disease, MDS)</td><td>Megaloblastic (B12, folate deficiency)<br>Liver disease or alcohol<br>Hypothyroidism<br>Reticulocytosis<br>MDS</td></tr></table>
<p><b>Symptoms of anemia</b>: fatigue, dizziness, fainting; pallor, cold skin; shortness of breath; weakness; palpitations, fast heart rate; in severe anemia chest pain, angina or even heart attack, and low blood pressure. Yellowing (jaundice) and an enlarged spleen hint at hemolysis.</p>
<p class="small">This lab uses the LHSC MCV range of 79–97 fL, so "macrocytic" here is &gt;97 fL; many references use &gt;100 fL.</p>
`},
{t:"Red cell shapes from membrane and hemoglobin changes", lo:[3,4,5], y:"H", h:`
<p class="why">Film questions give a picture and ask for the cell name and its causes. Learn the shape, the cause and the reason together.</p>
<p>A normal red cell is a biconcave disc with a <b>central pallor about one third</b> of its diameter. <b>Anisocytosis</b> = varied sizes; <b>poikilocytosis</b> = varied shapes.</p>
<table class="tbl"><tr><th>Cell</th><th>Looks like</th><th>Causes</th><th>Why</th></tr>
<tr><td><b>Elliptocyte</b></td><td>Elongated oval</td><td>Hereditary elliptocytosis, <span class="k">severe iron deficiency</span></td><td>In iron deficiency, cells made with variable iron vary in size and shape, so RDW is high</td></tr>
<tr><td><b>Acanthocyte</b></td><td>No central pallor, irregular spiky projections</td><td>Liver disease, hyposplenism</td><td>Extra lipid in the membrane; excess membrane sticks out</td></tr>
<tr><td><b>Target cell</b></td><td>Dense spot in the pallor, like a bullseye</td><td>Liver disease/alcohol, <span class="k">thalassemia</span> (rarely severe iron deficiency), hyposplenism</td><td>Too much membrane for the cell volume; excess bulges in the centre</td></tr>
<tr><td><b>Spherocyte</b></td><td>Small, dense, no central pallor</td><td><span class="k">Hereditary spherocytosis, warm autoimmune hemolytic anemia</span></td><td>Membrane is taken off and the cell remodels into a sphere</td></tr>
<tr><td><b>Sickle cell</b></td><td>Elongated, pointed ends, no pallor</td><td>Sickle cell syndromes</td><td>Glutamate to valine at position 6 of β-globin; deoxy-HbS polymerises and stretches the cell</td></tr>
<tr><td><b>Bite cell</b></td><td>"Bite" taken out of the edge</td><td><span class="k">G6PD deficiency</span>, oxidant drugs (e.g. dapsone)</td><td>Denatured hemoglobin sticks to the membrane; the spleen rips that part away</td></tr></table>
`},
{t:"Fragments, teardrops, stacks and clumps", lo:[3,4,5], y:"H", h:`
<p class="why">These four point straight to a disease group: vessel damage, marrow infiltration, high plasma protein or cold antibodies.</p>
<table class="tbl"><tr><th>Finding</th><th>Looks like</th><th>Causes</th><th>Why</th></tr>
<tr><td><b>Schistocytes</b> (fragmented cells)</td><td>Fragments of varied shape: helmets, small spheres, bite-like pieces</td><td><span class="k">Microangiopathic hemolytic anemia</span>: DIC, TTP, HUS</td><td>Microthrombi in small vessels slice red cells as they pass</td></tr>
<tr><td><b>Teardrop cells</b></td><td>Cell drawn out to a tail</td><td><span class="k">Myelofibrosis, marrow infiltration</span></td><td>Cells are squeezed out of a scarred or crowded marrow</td></tr>
<tr><td><b>Rouleaux</b></td><td>Cells stacked in chains, "stack of coins"</td><td>Severe inflammation or infection; <span class="k">paraproteins (myeloma)</span></td><td>Extra plasma protein neutralises the negative charges that normally keep red cells apart</td></tr>
<tr><td><b>Agglutination</b></td><td>Irregular clumps from all directions</td><td><span class="k">Cold agglutinin disease</span> (cold autoimmune hemolytic anemia)</td><td>IgM is a large multimer that bridges many red cells at once</td></tr></table>
<p class="mn">Rouleaux line up in a row; agglutination clumps in all directions.</p>
<p class="small">The notes describe IgM as forming "tetramers"; IgM in blood is usually a pentamer. Either way it can bind several cells at once.</p>
`}
],
rr:["CBC = counts and sizes; film = shapes; CBC + diff adds the five white cell types.","Reference range = lab mean ± 2 SD (95% of healthy people); varies by lab and sex.","Coulter counter: each cell crossing the aperture makes a resistance pulse; pulse height ∝ volume.","MCV = average red cell size (fL); RDW = spread of sizes; high RDW in iron deficiency.","Anemia (LHSC): Hb <135 g/L men, <115 g/L women.","MCV bins: <79 microcytic (iron, thal, sideroblastic, lead), 79–97 normocytic (hemolysis, bleeding, marrow), >97 macrocytic (B12/folate, liver/alcohol, hypothyroid, retics, MDS).","Spherocytes: HS, warm AIHA; bite cells: G6PD; schistocytes: DIC/TTP/HUS; sickle cells: HbS.","Target cells: liver disease, thalassemia, hyposplenism; acanthocytes: liver disease, hyposplenism.","Teardrops: myelofibrosis/infiltration; rouleaux: myeloma/inflammation; agglutination: cold agglutinin (IgM)."],
cards:[["What does RDW measure?","The variability (spread) of red cell size."],["How are lab reference ranges usually defined?","Mean ± 2 standard deviations of a healthy population (about 95%)."],["How does the Coulter counter size cells?","Each cell displaces electrolyte at the aperture, causing a resistance pulse whose height is proportional to its volume."],["LHSC Hb cut-offs for anemia?","Below 135 g/L in men and 115 g/L in women."],["MCV cut-offs used in this lab?","Microcytic <79 fL, normocytic 79–97 fL, macrocytic >97 fL."],["Four microcytic causes on the lab table?","Iron deficiency, thalassemia, sideroblastic anemia, lead poisoning (plus anemia of chronic disease)."],["Five macrocytic causes on the lab table?","B12/folate deficiency, liver disease/alcohol, hypothyroidism, reticulocytosis, MDS."],["Normal size of red cells, white cells, platelets?","Red cells 7–9 µm, white cells 10–15 µm, platelets 1–3 µm."],["Causes of spherocytes?","Hereditary spherocytosis and warm autoimmune hemolytic anemia."],["Why do bite cells form?","Oxidised, denatured hemoglobin binds the membrane and the spleen removes that piece (G6PD deficiency, dapsone)."],["Causes of schistocytes?","Microangiopathic hemolytic anemia: DIC, TTP, HUS."],["Causes of target cells?","Liver disease/alcohol, thalassemia, hyposplenism (rarely severe iron deficiency)."],["Causes of acanthocytes?","Liver disease and hyposplenism."],["Causes of teardrop cells?","Myelofibrosis and marrow infiltration."],["Why do rouleaux form?","Excess plasma proteins (inflammation, myeloma paraprotein) neutralise the red cells' negative surface charge."],["Rouleaux vs agglutination?","Rouleaux stack in rows; agglutination clumps in all directions (cold agglutinin, IgM)."],["Molecular basis of sickle cells?","Glutamate to valine at position 6 of β-globin; deoxy-HbS polymerises."],["Elliptocytes are seen in?","Hereditary elliptocytosis and severe iron deficiency."]]}
]},
{name:"2 · Anemia sorted by cell size", lectures:[
{id:"w9-micro", title:"Approach to Microcytic Anemia", who:"Dr. Selay Lam", y:3, mins:12,
big:"Small red cells mean the cell couldn't make enough hemoglobin, either because heme is short (iron deficiency, inflammation, sideroblastic/lead) or globin is short (thalassemia); ferritin, RDW and the RBC count sort them.",
los:["Define anemia and microcytosis, and explain why reduced heme or globin synthesis makes small red cells","Describe the causes, presentation, diagnosis and management of iron deficiency anemia","Explain the mechanism of anemia of chronic inflammation and distinguish it from iron deficiency","Describe sideroblastic anemia and lead poisoning","Describe the thalassemias and distinguish them from iron deficiency"],
secs:[
{t:"Defining anemia and microcytosis", lo:[1], y:"H", h:`
<p class="why">Every anemia question starts here: is it anemia, and what is the MCV? The MCV picks which of the three lectures applies.</p>
<p><b>Anemia</b> = hemoglobin below the lab reference range: <span class="k">&lt;135 g/L in men, &lt;115 g/L in women</span>. The most used way to sort anemias is by red cell size, the <b>mean corpuscular volume (MCV)</b>: microcytic, normocytic or macrocytic.</p>
<p><b>Microcytic</b> = <span class="k">MCV &lt;80 fL</span> in someone who hasn't been transfused.</p>
<p><b>Why the cells are small:</b> red cell precursors keep dividing on schedule, but hemoglobin synthesis can't keep up. Each division happens before the cell is "full", so the extra divisions leave smaller, paler cells. Hemoglobin = heme (iron + porphyrin ring) + globin (4 chains), so the problem is one of two:</p>
<div class="cmp"><div><h5>Too little heme</h5><ul><li>Iron deficiency anemia</li><li>Anemia of chronic inflammation</li><li>Sideroblastic anemia / lead poisoning</li></ul></div><div><h5>Too little globin</h5><ul><li>Thalassemias (and some other hemoglobinopathies)</li></ul></div></div>
<div class="mn"><b>Mnemonic:</b> <b>TAILS</b> = <b>T</b>halassemia, <b>A</b>nemia of chronic inflammation, <b>I</b>ron deficiency, <b>L</b>ead, <b>S</b>ideroblastic.</div>
<p class="small">Each hemoglobin has 4 globin chains, each holding one heme with one ferrous (Fe²⁺) iron that carries one O₂. About 98% of oxygen in blood is carried by hemoglobin.</p>
`},
{t:"Iron deficiency: why it happens", lo:[2], y:"H", h:`
<p class="why">The most common anemia. Finding it is only half the job: you must always find out why the patient is iron deficient.</p>
<ul><li>About <b>2/3 of body iron is in hemoglobin</b>; the rest is stored as ferritin and hemosiderin (liver, macrophages).</li>
<li>Iron stores empty <i>before</i> anemia appears: <b>iron depletion</b> = iron deficiency without anemia. In reverse, during treatment the <span class="k">anemia corrects before the stores refill</span>.</li>
<li>We lose a fixed amount every day and can only control balance through <b>absorption</b>. Absorption needs <b>gastric acid</b> and an intact <b>duodenum and jejunum</b>. Heme iron (meat) is absorbed best, then organic iron, then iron salts.</li></ul>
<table class="tbl"><tr><th>Mechanism</th><th>Examples</th></tr>
<tr><td>Low intake</td><td>Diet (e.g. strict vegans)</td></tr>
<tr><td>Poor absorption</td><td><span class="k">Celiac disease</span>, atrophic gastritis, <i>H. pylori</i> gastritis, gastric bypass, medications</td></tr>
<tr><td>Higher demand</td><td>Pregnancy, growth, response to EPO therapy</td></tr>
<tr><td>Blood loss (most important)</td><td><span class="k">GI bleeding</span>; menstruation, fibroids; urinary loss; chronic intravascular hemolysis with hemoglobinuria (PNH, heart valve); pulmonary hemosiderosis; bleeding disorders (von Willebrand disease, HHT); marathon running; blood donation</td></tr></table>
<p class="small">In men and post-menopausal women, iron deficiency is GI blood loss until proven otherwise (standard teaching; the slide lists GI loss first).</p>
`},
{t:"Iron deficiency: diagnosis and management", lo:[2], y:"H", h:`
<p class="why">The classic exam case: a microcytic anemia with a reason to bleed. The first test is a serum ferritin.</p>
<p><b>History:</b> effects of low iron itself (<b>pica</b>, brittle nails, difficulty swallowing), effects of low O₂ delivery (fatigue, cardiorespiratory symptoms), and a cause (diet, malabsorption, bleeding). <b>Exam:</b> pallor, tachycardia, murmurs, heart failure; hair, nail (spoon nails) and tongue changes.</p>
<table class="tbl"><tr><th>Test</th><th>In iron deficiency</th></tr>
<tr><td>CBC</td><td>RBC count <b>low</b>, <span class="k">RDW high</span> (cells vary in size), <span class="k">platelets often high</span></td></tr>
<tr><td>Film</td><td>Hypochromic microcytes, anisocytosis (size variation), poikilocytosis (shape variation: target cells, elliptocytes/"pencil" cells)</td></tr>
<tr><td><span class="k">Ferritin</span> (best single test)</td><td><b>Low</b>. Cut-offs: &lt;15 is specific but misses many; <span class="k">&lt;30 µg/L: sensitivity 92%, specificity 98%</span>; &lt;41: sensitivity 98%, specificity 98%</td></tr>
<tr><td>Serum iron</td><td>Low</td></tr>
<tr><td>Transferrin / TIBC</td><td><span class="k"><b>High</b></span> (the body makes more carrier to grab scarce iron)</td></tr>
<tr><td>Transferrin saturation (iron ÷ TIBC × 100)</td><td>Low</td></tr>
<tr><td>Soluble transferrin receptor</td><td>High (rises with more red cell production and with less tissue iron)</td></tr>
<tr><td>Zinc protoporphyrin</td><td>High (zinc goes into the porphyrin ring when iron isn't there)</td></tr></table>
<p>The gold standard for iron stores is a <b>marrow aspirate</b> stained for iron, but it's invasive, so ferritin is used instead.</p>
<p><b>Management:</b> <span class="k">replace iron</span> (oral, IV, or transfusion if severe) <b>and search for the cause</b>. Drug details are in Pharmacological Treatment of Anemias.</p>
<div class="case">37-year-old professional tennis player, tired for a year, heavy postpartum bleeding, normal CBC 2 years ago. Hb 93, MCV 73, RDW 19.2 (high), platelets 413 (high), RBC 3.51 (low). Microcytic with high RDW, high platelets and a bleeding history → iron deficiency. First test: <b>serum ferritin</b> (not marrow, serum iron or electrophoresis).</div>
`},
{t:"Anemia of chronic inflammation", lo:[3], y:"H", h:`
<p class="why">The second most common anemia. Its iron studies look half like iron deficiency, so exams ask you to tell the two apart.</p>
<p><b>Mechanism:</b> inflammation (infection, cancer, autoimmune disease, metabolic syndrome) raises <b>IL-6</b>, which makes the liver overproduce <span class="k">hepcidin</span>. Hepcidin blocks <span class="k">ferroportin</span>, the channel iron uses to leave gut cells and macrophages. Iron gets locked in storage: plenty in the body, none available to the marrow = <b>functional iron deficiency</b>. Inflammation also blunts the marrow's response to EPO (relative EPO deficiency) and shortens red cell survival.</p>
<p class="flow">Inflammation → IL-6 → ↑ hepcidin → ferroportin blocked → iron trapped in macrophages and gut → marrow starved</p>
<p><b>Causes:</b> chronic infection (TB, lung abscess, endocarditis, osteomyelitis, HIV), inflammatory disease (RA, SLE, IBD), cancer (lymphoma, carcinoma, myeloma), alcoholic liver disease, heart disease, or no cause found.</p>
<p><b>Findings:</b> mild anemia, normocytic or mildly microcytic (<span class="k">MCV rarely &lt;75 fL</span>), <span class="k">ferritin normal-high or high</span>, marrow iron increased but stuck in macrophages. Usually little sign of end-organ effects from the anemia.</p>
<p><b>Management:</b> treat the underlying disease; transfusion seldom needed; EPO in severe cases.</p>
<table class="tbl"><tr><th></th><th>Iron deficiency</th><th>Chronic inflammation</th><th>Both</th></tr>
<tr><td>Serum iron</td><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><td>Transferrin (TIBC)</td><td>↑</td><td>↓ to normal</td><td>↓</td></tr>
<tr><td>Transferrin saturation</td><td>↓</td><td>↓</td><td>↓</td></tr>
<tr><td>Ferritin</td><td><span class="k">↓</span></td><td><span class="k">Normal to ↑</span></td><td>↓ to normal</td></tr>
<tr><td>Soluble transferrin receptor</td><td>↑</td><td>Normal</td><td>Normal to ↑</td></tr>
<tr><td>sTfR / log ferritin</td><td>High (&gt;2)</td><td>Low (&lt;1)</td><td>High (&gt;2)</td></tr></table>
<p>The slide's algorithm (anemia + inflammation + transferrin saturation &lt;16%): ferritin <b>&lt;30</b> → iron deficiency; <b>&gt;100</b> → anemia of chronic disease; <b>30–100</b> → check soluble transferrin receptor (ratio &gt;2 = chronic disease with true iron deficiency, &lt;1 = chronic disease alone).</p>
<p class="small">Ferritin rises with inflammation (it's an acute phase reactant), so a "normal" ferritin in an inflamed patient doesn't exclude iron deficiency. The algorithm uses ng/mL, which equals µg/L.</p>
`},
{t:"Sideroblastic anemia and lead poisoning", lo:[4], y:"H", h:`
<p class="why">Rare, but the film and marrow findings are classic recognition items.</p>
<p>Heme synthesis happens partly in mitochondria. When it fails, iron that has been brought in can't be used and piles up in the mitochondria, which sit around the nucleus. On an iron stain this forms a ring: the <span class="k">ring sideroblast</span> (pathognomonic, seen in the marrow).</p>
<table class="tbl"><tr><th>Type</th><th>Causes</th></tr>
<tr><td>Congenital</td><td><span class="k">X-linked (most common)</span>, autosomal recessive</td></tr>
<tr><td>Acquired</td><td>Myelodysplastic syndrome; toxins (<span class="k">alcohol, lead</span>); drugs (anti-TB drugs, prior alkylator chemotherapy); <span class="k">vitamin B6 (pyridoxine) deficiency</span></td></tr></table>
<p><b>History:</b> family history (rare), alcohol, drugs, lead exposure (old house or paint, industrial work, ingestion, non-prescribed remedies). <b>Exam:</b> no severe effects of anemia; splenomegaly uncommon; signs of the cause.</p>
<p><b>Labs:</b> mild to moderate microcytic, hypochromic anemia; <b>basophilic stippling</b> (blue dots of RNA precipitate in the red cell, classic in lead); <span class="k"><b>Pappenheimer bodies</b></span> (iron granules); ring sideroblasts in the marrow; iron stores normal (slide).</p>
<p><b>Management:</b> remove the toxin (<b>chelation for lead</b>, avoid the chemical); pyridoxine helps only occasionally; transfusion sometimes; marrow transplant rarely.</p>
`},
{t:"Thalassemias: too little globin", lo:[5], y:"H", h:`
<p class="why">The mimic of iron deficiency. Giving iron to a thalassemia carrier does nothing, so you must tell them apart (more in Hemoglobinopathy).</p>
<p>Inherited globin gene mutations make <b>too few globin chains</b> (a quantitative defect), so less normal adult hemoglobin (<b>HbA = α₂β₂</b>) is made. Whichever chain is missing, the other is left in excess.</p>
<table class="tbl"><tr><th></th><th>α-thalassemia</th><th>β-thalassemia</th></tr>
<tr><td>Genes</td><td><span class="k">4 α genes, 2 on each chromosome 16</span></td><td><span class="k">2 β genes, 1 on each chromosome 11</span></td></tr>
<tr><td>Where common</td><td>Southeast Asia, Africa</td><td>Mediterranean</td></tr>
<tr><td>Excess chain forms</td><td><b>HbH (β₄)</b>: inclusions seen with brilliant cresyl blue stain</td><td>More <b>HbA₂ (α₂δ₂)</b> and <b>HbF (α₂γ₂)</b></td></tr>
<tr><td>Severity</td><td>1 gene lost = silent carrier · 2 = α-thal trait · 3 = HbH disease · <span class="k">4 = hydrops fetalis (stillbirth)</span></td><td>Thal minor (trait) / intermedia / major</td></tr>
<tr><td>HPLC (electrophoresis)</td><td><span class="k">Normal; can't rule it out</span> → α-globin gene studies or HbH inclusion test</td><td><span class="k">HbA₂ high</span></td></tr></table>
<p>Severity depends on how many genes are affected and whether it's a deletion or point mutation. Mild forms are found by chance; severe forms appear in early childhood with anemia from hemolysis and ineffective erythropoiesis, <b>short stature, jaundice and splenomegaly</b>. Ask about family history, ethnicity and prior CBCs.</p>
<p><b>Thalassemia vs iron deficiency:</b> both are microcytic and hypochromic with target cells, but in thalassemia the <span class="k">RBC count is higher (often normal or high)</span>, the <span class="k">RDW is normal</span> (cells are uniformly small) and platelets are normal. Basophilic stippling can be seen.</p>
<p><b>Management:</b> transfusions depending on severity; genetic counselling and family planning.</p>
<p class="small">The slide lists Hb Barts (γ₄) under β-thalassemia; standard teaching places Hb Barts in α-thalassemia, where excess fetal γ chains form tetramers (the hemoglobin of hydrops fetalis).</p>
`}
],
rr:["Anemia: Hb <135 g/L (men), <115 g/L (women). Microcytic: MCV <80 fL.","Microcytic = too little heme (iron deficiency, chronic inflammation, sideroblastic/lead) or too little globin (thalassemia): TAILS.","Iron deficiency: low RBC, high RDW, high platelets; hypochromic microcytes, pencil/target cells. Ferritin <30 = sens 92%, spec 98%.","Iron deficiency iron studies: ferritin ↓, iron ↓, TIBC ↑, saturation ↓, sTfR ↑, zinc protoporphyrin ↑. Treat iron AND find the cause (GI loss, menses, celiac).","Chronic inflammation: IL-6 → hepcidin → blocks ferroportin → functional iron deficiency. Ferritin normal/high, TIBC low-normal, MCV rarely <75.","Ferritin <30 → IDA; >100 → ACI; 30–100 → soluble transferrin receptor/log ferritin.","Sideroblastic: ring sideroblasts in marrow; X-linked congenital; acquired from MDS, alcohol, lead, drugs, B6 deficiency. Film: basophilic stippling (classic in lead) and Pappenheimer bodies; chelate lead.","α-thal: 4 genes (chr 16), HbH = β4, 4 deleted = hydrops; HPLC normal. β-thal: 2 genes (chr 11), HbA2 high on HPLC.","Thal vs IDA: thal has higher RBC count, normal RDW, normal platelets."],
cards:[["Hb cut-offs for anemia (men, women)?","<135 g/L in men, <115 g/L in women."],["MCV cut-off for microcytosis?","<80 fL (in a non-transfused person)."],["Why are red cells small when hemoglobin synthesis fails?","Precursors keep dividing on schedule while Hb lags, so extra divisions make smaller cells."],["TAILS?","Thalassemia, Anemia of chronic inflammation, Iron deficiency, Lead, Sideroblastic."],["Iron depletion vs iron deficiency anemia?","Depletion = low stores without anemia; stores empty before the Hb falls."],["During iron treatment, what normalises first: Hb or stores?","Hb; stores refill later."],["Where is iron absorbed, and what does absorption need?","Duodenum and jejunum; needs gastric acid."],["CBC pattern of iron deficiency?","Low RBC count, high RDW, high platelets, low MCV."],["Best first test to confirm iron deficiency?","Serum ferritin."],["Ferritin <30: sensitivity and specificity for iron deficiency?","92% sensitive, 98% specific."],["TIBC in iron deficiency vs chronic inflammation?","High in iron deficiency; low to normal in chronic inflammation."],["Key mediator of anemia of chronic inflammation?","Hepcidin (induced by IL-6), which blocks ferroportin."],["Ferritin in anemia of chronic inflammation?","Normal to high (iron trapped in macrophages)."],["How low does the MCV go in anemia of chronic inflammation?","Rarely below 75 fL."],["Pathognomonic marrow finding of sideroblastic anemia?","Ring sideroblasts (iron-laden mitochondria around the nucleus)."],["Most common congenital sideroblastic anemia inheritance?","X-linked."],["Vitamin deficiency causing sideroblastic anemia?","B6 (pyridoxine)."],["Blood film clue to lead poisoning?","Basophilic stippling."],["Number and location of α-globin genes?","4 genes, 2 on each chromosome 16."],["What is HbH?","A tetramer of β chains (β4), formed in α-thalassemia."],["Result of deleting all 4 α genes?","Hydrops fetalis (stillbirth)."],["HPLC finding in β-thalassemia trait?","Raised HbA2."],["Can a normal HPLC rule out α-thalassemia?","No; order α-globin gene studies or an HbH inclusion test."],["RBC count and RDW: thalassemia vs iron deficiency?","Thal: higher RBC count, normal RDW. IDA: low RBC count, high RDW."]]}
,
{id:"w9-normo", title:"Approach to Normocytic Anemia", who:"Dr. Selay Lam", y:3, mins:8,
big:"With normal-sized cells, the reticulocyte count asks one question: is the marrow trying? High retics mean cells are being lost or destroyed; low retics mean the marrow can't make them.",
los:["Explain the pathophysiology of the major causes of normocytic anemia","Explain the significance of the reticulocyte count as it relates to anemia","Compare and contrast the symptoms and signs of diseases associated with normocytic anemia","Using laboratory investigations, differentiate diseases associated with normocytic anemia","Explain the rationale for the management options of the most common types of normocytic anemia"],
secs:[
{t:"The reticulocyte count: is the marrow responding?", lo:[2], y:"H", h:`
<p class="why">In a normocytic anemia the <span class="k">next best test is the reticulocyte count</span>. It splits the whole differential in two.</p>
<ul><li>Red cell precursors mature in the marrow (the erythroblast stage takes about 6 days), then leave as <b>reticulocytes</b>.</li>
<li>A red cell lives about <span class="k">120 days</span>, then the spleen and the rest of the reticuloendothelial system (liver, marrow) remove it. So about <b>1% of red cells are replaced each day</b>.</li>
<li>Reticulocytes are young red cells that still hold RNA and ribosomes, seen only with a <b>supravital stain</b>.</li>
<li>A healthy marrow facing blood loss or hemolysis can raise reticulocyte output <span class="k">up to 6 times normal</span>.</li></ul>
<p>The logic: when you're anemic, the normal response is to make more red cells. <span class="k">If the reticulocyte count isn't raised in an anemic patient, production must be abnormal.</span></p>
<p class="flow">Normocytic anemia → reticulocyte count → high = increased turnover (loss or destruction) · normal/low = decreased production</p>
`},
{t:"The normocytic differential", lo:[1,4], y:"H", h:`
<p class="why">Learn the tree; the vignette will hand you the retic count and one more clue.</p>
<table class="tbl"><tr><th>Branch</th><th>Sub-type</th><th>Causes</th></tr>
<tr><td rowspan="1"><b>Decreased production</b> (low/normal retics)</td><td>Marrow pathology</td><td><b>Empty</b>: pure red cell aplasia, aplastic anemia · <b>Abnormal</b>: myelodysplastic syndrome · <b>Replaced</b>: myelophthisis</td></tr>
<tr><td></td><td>No marrow pathology</td><td>Anemia of chronic inflammation; anemia of renal disease</td></tr>
<tr><td><b>Increased turnover</b> (high retics)</td><td>Loss</td><td>Acute blood loss</td></tr>
<tr><td></td><td>Destruction</td><td>Hemolysis</td></tr></table>
<p>For marrow disease, history and exam are often non-specific (splenomegaly can occur in myelofibrosis and dyserythropoiesis). The diagnosis is usually made by <span class="k">marrow aspirate and core biopsy</span>, and treatment is aimed at the primary disease.</p>
`},
{t:"Empty marrow: red cell aplasia and aplastic anemia", lo:[1,3,5], y:"H", h:`
<p class="why">Two "empty marrow" diagnoses that differ in how many lines are lost: only red cells, or everything.</p>
<table class="tbl"><tr><th></th><th>Pure red cell aplasia (PRCA)</th><th>Aplastic anemia</th></tr>
<tr><td>What fails</td><td><span class="k">Red cells only</span>: normocytic anemia with severe reticulocytopenia and few or no erythroid precursors in the marrow</td><td><span class="k">All lines</span>: red cells, white cells and platelets (pancytopenia)</td></tr>
<tr><td>Causes</td><td>Congenital (<b>Diamond-Blackfan anemia</b>); acquired primary (autoimmune, incl. transient erythroblastopenia of childhood; myelodysplastic); secondary (chemicals, radiation, pregnancy, infection, drugs, autoimmune, blood or solid tumours)</td><td>Primary (hereditary, idiopathic); secondary (chemicals, radiation, infection, drugs, immune)</td></tr>
<tr><td>Symptoms</td><td>Anemia only: pallor, weakness, dyspnea. <b>No splenomegaly</b> expected</td><td>Anemia + <b>bleeding/bruising</b> (low platelets) + <b>recurrent infections</b> (low white cells)</td></tr>
<tr><td>Marrow</td><td>Missing erythroid precursors</td><td>Biopsy: <span class="k">cells replaced by fat</span></td></tr>
<tr><td>Treatment</td><td>Treat the cause</td><td>Blood products, antibiotics for neutropenic fever; <span class="k">immunosuppression (ATG, cyclosporine, steroids)</span>; <span class="k">marrow transplant</span> if eligible</td></tr></table>
<p class="small">Why immunosuppression works in aplastic anemia: most acquired cases are thought to be T cells attacking the stem cells (standard context, not on the slide).</p>
`},
{t:"Abnormal or replaced marrow: MDS and myelophthisis", lo:[1,3,4], y:"H", h:`
<p class="why">A blood film with immature cells points to a marrow being crowded out.</p>
<p><b>Myelodysplastic syndrome (MDS)</b>: an abnormal clone makes too few, ineffective cells. Common in older people, often a slight <b>macrocytic</b> anemia early, later any cytopenia or pancytopenia. Ask about past radiation, toxins and chemotherapy. Details in Myelodysplastic Syndrome.</p>
<p><b>Myelophthisis</b> = the marrow is <b>replaced</b> by something else:</p>
<ul><li>Myelofibrosis (scarring): splenomegaly, night sweats</li>
<li>Blood cancers: lymphoma, leukemia</li>
<li>Metastatic solid cancer, usually advanced (family history and screening history matter)</li></ul>
<p>Classic film: a <span class="k">leucoerythroblastic picture</span> (immature white cells and nucleated red cells in the blood, pushed out early) and often <span class="k">teardrop cells</span>.</p>
`},
{t:"No marrow disease: inflammation and kidney", lo:[1,5], y:"M", h:`
<p class="why">The common, unglamorous causes in hospital patients.</p>
<ul><li><b>Anemia of chronic inflammation</b>: mild to moderate anemia, often normocytic (variable or no microcytosis), normal iron stores, with a chronic inflammatory disease or cancer. Hepcidin traps iron and the marrow responds poorly to EPO (full mechanism in Approach to Microcytic Anemia). Treat the cause of the inflammation.</li>
<li><b>Anemia of renal disease</b>: the failing kidney makes too little <b>EPO</b>, so the marrow isn't told to make red cells. Treated with EPO (see Pharmacological Treatment of Anemias).</li></ul>
`},
{t:"High retics: bleeding or hemolysis", lo:[1,3,4], y:"H", h:`
<p class="why">A high reticulocyte count says the marrow is fine; now find where the cells are going.</p>
<p><b>Acute blood loss:</b> look for GI and non-GI sources (menstruation, fibroids, urinary loss, bleeding disorders such as von Willebrand disease or HHT).</p>
<p><b>Hemolysis</b> (destruction): red cells release heme, globin and iron. Heme becomes bilirubin; iron is recycled into ferritin/hemosiderin; cell enzymes such as LDH leak into plasma. That gives the hemolysis panel:</p>
<table class="tbl"><tr><th>Marker</th><th>In hemolysis</th></tr>
<tr><td>LDH</td><td><span class="k">↑</span></td></tr>
<tr><td>Indirect (unconjugated) bilirubin</td><td><span class="k">↑</span></td></tr>
<tr><td>Haptoglobin</td><td><span class="k">↓</span> (used up binding free hemoglobin)</td></tr>
<tr><td>Reticulocytes</td><td><span class="k">↑</span></td></tr></table>
<p>The causes and work-up are in Approach to Hemolytic Anemia.</p>
`}
],
rr:["Normocytic anemia: next test = reticulocyte count.","RBC lifespan ≈120 days, turnover ≈1%/day; retics hold RNA (supravital stain) and can rise up to 6× normal.","Anemia without a retic rise = production problem.","Low retics: marrow empty (PRCA, aplastic), abnormal (MDS), replaced (myelophthisis), or no marrow disease (chronic inflammation, renal/EPO).","High retics: acute blood loss or hemolysis (↑LDH, ↑indirect bili, ↓haptoglobin, ↑retics).","PRCA = red cells only (Diamond-Blackfan congenital); aplastic anemia = pancytopenia, fatty marrow.","Aplastic anemia Rx: blood products, treat neutropenic fever, ATG + cyclosporine + steroids, marrow transplant.","Myelophthisis: leucoerythroblastic film + teardrop cells (myelofibrosis, cancer infiltration).","Marrow disease is diagnosed by aspirate and core biopsy."],
cards:[["Next best test in a normocytic anemia?","Reticulocyte count."],["Normal red cell lifespan and daily turnover?","About 120 days; about 1% per day."],["How are reticulocytes seen?","Supravital stain (they still contain RNA and ribosomes)."],["How high can the reticulocyte count rise with bleeding or hemolysis?","Up to 6 times normal."],["Anemia with a low or normal reticulocyte count means?","Decreased production (marrow can't respond)."],["Three types of marrow pathology causing low production?","Empty (PRCA, aplastic anemia), abnormal (MDS), replaced (myelophthisis)."],["Which line is affected in pure red cell aplasia?","Red cells only."],["Congenital form of pure red cell aplasia?","Diamond-Blackfan anemia."],["How does aplastic anemia differ from PRCA?","Aplastic anemia affects all lines (pancytopenia): anemia, bleeding, infections."],["Marrow biopsy in aplastic anemia?","Hypocellular: hematopoietic cells replaced by fat."],["Immunosuppressive treatment of aplastic anemia?","Anti-thymocyte globulin (ATG), cyclosporine, corticosteroids; marrow transplant if eligible."],["Film findings in myelophthisis?","Leucoerythroblastic picture (immature WBCs and nucleated RBCs) and teardrop cells."],["Hemolysis lab panel?","↑ LDH, ↑ indirect bilirubin, ↓ haptoglobin, ↑ reticulocytes."],["Why are retics high in acute blood loss?","The healthy marrow responds to anemia by increasing output."],["Two normocytic anemias with no marrow pathology?","Anemia of chronic inflammation; anemia of renal disease (EPO deficiency)."]]}
,
{id:"w9-macro", title:"Approach to Macrocytic Anemia", who:"Dr. Selay Lam", y:3, mins:10,
big:"Big red cells come either from slowed DNA synthesis (megaloblastic: B12, folate, drugs, MDS), where the nucleus lags behind the cytoplasm, or from extra membrane or young cells (non-megaloblastic: alcohol, liver, retics, thyroid).",
los:["Explain the pathophysiology of the major causes of macrocytic anemia","Differentiate between megaloblastic and non-megaloblastic anemias","Compare and contrast the symptoms and signs of diseases associated with macrocytic anemia","Using laboratory investigations, differentiate diseases associated with macrocytic anemia","Explain the rationale for the management options of the most common types of macrocytic anemia"],
secs:[
{t:"Two families of big red cells", lo:[2], y:"H", h:`
<p class="why">The first sort in any macrocytic anemia: megaloblastic or not. It decides what you test next.</p>
<p><b>Macrocytic anemia</b> = anemia with <span class="k">MCV &gt;97 fL</span> (slide). The two main groups are <b>megaloblastic</b> and <b>non-megaloblastic</b>. Marrow morphology is the main way to separate them, but it's often not needed: the history, blood film and vitamin levels usually do the job.</p>
<div class="cmp"><div><h5>Megaloblastic</h5><ul><li><span class="k">Vitamin B12 deficiency</span></li><li><span class="k">Folate deficiency</span></li><li>Inherited defects of B12/folate metabolism</li><li>Drugs: nitrous oxide, antifolates, purine/pyrimidine synthesis inhibitors</li><li>Myelodysplastic syndrome</li></ul></div><div><h5>Non-megaloblastic</h5><ul><li>Extra membrane: <span class="k">liver disease, alcohol</span></li><li>Increased turnover: <span class="k">reticulocytosis</span></li><li>Lab artifact (clumping): multiple myeloma, autoimmune/cold agglutinin hemolysis</li><li>Myelodysplastic syndrome</li><li>Hypothyroidism</li><li>Cytotoxic drugs</li></ul></div></div>
<p class="small">The slide defines macrocytosis as MCV &gt;97 fL; many labs and textbooks use &gt;100 fL. Use the slide's number for this course.</p>
`},
{t:"What a megaloblast is", lo:[1,2], y:"H", h:`
<p class="why">"Know what megaloblasts are" is on the summary slide.</p>
<p>B12 and folate are needed to make DNA building blocks (purines and thymidine). Without them, <span class="k">DNA synthesis slows selectively</span> while RNA and protein synthesis carry on. The cytoplasm matures on time but the nucleus lags behind: <span class="k">nuclear-cytoplasmic dyssynchrony</span>.</p>
<p class="flow">↓ DNA synthesis → cell can't move from G2 into mitosis → keeps growing without dividing → large cell with immature, open nucleus = megaloblast</p>
<ul><li>Many affected cells die in the marrow or skip the last stages, so red cell life span is short (<b>ineffective erythropoiesis</b>, which also releases LDH and bilirubin).</li>
<li>All rapidly dividing cells are hit, so white cells, platelets and gut epithelium are affected too.</li></ul>
`},
{t:"Causes of B12 and folate deficiency", lo:[1,3], y:"H", h:`
<p class="why">The history usually gives the cause: diet, gut surgery, autoimmunity, alcohol or a drug.</p>
<table class="tbl"><tr><th></th><th>Vitamin B12</th><th>Folate</th></tr>
<tr><td>Diet</td><td><b>Vegans</b> (B12 comes only from animal foods)</td><td>Old age, poverty, goat's milk anemia (now rare thanks to mandatory folic acid fortification)</td></tr>
<tr><td>Stomach</td><td><span class="k">Pernicious anemia</span> (antibody to intrinsic factor); congenital lack of intrinsic factor; gastrectomy</td><td>-</td></tr>
<tr><td>Intestine</td><td><span class="k">Terminal ileum</span>: ileal resection, Crohn's disease; fish tapeworm</td><td>Extensive <b>jejunal</b> resection</td></tr>
<tr><td>Increased use</td><td>-</td><td><span class="k">Pregnancy</span>, lactation, prematurity, <span class="k">hemolytic anemia</span></td></tr>
<tr><td>Drugs</td><td>Nitrous oxide</td><td>Anticonvulsants, sulfasalazine; folate antagonists (<span class="k">methotrexate</span>, trimethoprim)</td></tr>
<tr><td>Mixed</td><td colspan="2">Liver disease, alcoholism</td></tr></table>
<p>Other megaloblastic drugs: antimetabolite chemotherapy that disturbs DNA synthesis (<b>hydroxyurea, azathioprine</b>), and inborn errors of metabolism.</p>
`},
{t:"Working up megaloblastic anemia", lo:[3,4,5], y:"H", h:`
<p class="why">The test that separates B12 from folate deficiency matters, because only B12 deficiency damages nerves.</p>
<p><b>History:</b> diet, GI surgery or malabsorption, autoimmune disease, alcohol, medications. <b>Exam:</b> anemia (pallor, edema, flow murmur, heart failure), malabsorption (weight loss, scars), epithelial atrophy (smooth tongue), and <span class="k">neurological signs in B12 deficiency only</span> (thought to be from methylmalonyl-CoA build-up).</p>
<table class="tbl"><tr><th>Test</th><th>Finding</th></tr>
<tr><td>CBC</td><td>Anemia &gt; low white cells and platelets</td></tr>
<tr><td>Film</td><td><span class="k">Oval macrocytes, hypersegmented neutrophils</span></td></tr>
<tr><td>Chemistry</td><td>Hemolysis markers (↑ bilirubin, ↑ LDH) from ineffective erythropoiesis</td></tr>
<tr><td>Marrow (if done)</td><td>Megaloblastic maturation, erythroid hyperplasia</td></tr>
<tr><td>Vitamins</td><td>Serum B12, RBC folate</td></tr>
<tr><td>Methylmalonic acid (MMA) and homocysteine</td><td><span class="k">Both high in B12 deficiency; only homocysteine high in folate deficiency</span></td></tr>
<tr><td>Autoantibodies</td><td>For pernicious anemia (anti-intrinsic factor)</td></tr></table>
<p><b>Management:</b> replace the vitamin (doses in Pharmacological Treatment of Anemias). <b>Prevention:</b> anyone with gastric or ileal resection should get <span class="k">B12 supplements after surgery automatically</span>; folate in pregnancy (neural tube defects) and in active hemolysis.</p>
<p class="small">The Schilling test is no longer available.</p>
`},
{t:"Non-megaloblastic causes", lo:[1,3,4,5], y:"H", h:`
<p class="why">If the vitamins are normal, think alcohol, liver, retics, thyroid, MDS, or a lab artifact.</p>
<table class="tbl"><tr><th>Cause</th><th>Why the cells are big</th><th>Clues and management</th></tr>
<tr><td><b>Liver disease</b></td><td>Extra cholesterol and phospholipid move from plasma lipoproteins into the membrane</td><td><span class="k">Target cells</span> (the cell's most efficient shape); short survival from hypersplenism. Treat the liver disease.</td></tr>
<tr><td><b>Alcohol</b></td><td>Direct toxicity to the marrow</td><td><span class="k">MCV usually 100–110 fL</span>; may have low platelets. Often mixed with liver disease, nutritional deficiency, iron deficiency from GI bleeding, sideroblastic changes. Stop alcohol, replace nutrients.</td></tr>
<tr><td><b>Reticulocytosis</b></td><td>Reticulocytes are larger than mature cells</td><td>Find the loss: bleeding vs hemolysis (↑ bilirubin, ↑ LDH, hemosiderinuria, ↓ haptoglobin)</td></tr>
<tr><td><b>Pseudomacrocytosis</b></td><td>Clumped red cells counted as one big cell</td><td><span class="k">Multiple myeloma, cold agglutinin disease</span></td></tr>
<tr><td><b>MDS</b></td><td>Abnormal DNA synthesis</td><td>Older patient, slight macrocytic anemia, later any cytopenia; <b>pseudo-Pelger-Huët</b> (bilobed) neutrophils. Needs marrow morphology and cytogenetics. Transfusion, EPO, chemotherapy, transplant.</td></tr>
<tr><td><b>Hypothyroidism</b></td><td>Not always macrocytic</td><td>Cold intolerance, depression, weight gain, hair loss, constipation, low BP and heart rate. Can coexist with <b>pernicious anemia</b> (both autoimmune). Treat with thyroid replacement.</td></tr></table>
<p class="small">MDS appears in both columns: it is megaloblastic-looking in the marrow but isn't a vitamin problem. More in Myelodysplastic Syndrome.</p>
`}
],
rr:["Macrocytic: MCV >97 fL (slide). Megaloblastic (B12, folate, drugs, MDS) vs non-megaloblastic (liver, alcohol, retics, artifact, MDS, hypothyroid, cytotoxics).","Megaloblast = slowed DNA synthesis → nucleus lags cytoplasm (nuclear-cytoplasmic dyssynchrony); ineffective erythropoiesis raises LDH and bilirubin.","B12: vegans, pernicious anemia (anti-IF), gastrectomy, terminal ileum (resection, Crohn's), fish tapeworm, nitrous oxide.","Folate: poor diet, alcohol, pregnancy, hemolysis, jejunal resection, methotrexate, trimethoprim, anticonvulsants.","Film: oval macrocytes + hypersegmented neutrophils. MMA + homocysteine both high = B12; homocysteine alone = folate.","Neuro signs = B12 only. Give B12 automatically after gastric or ileal resection; folate in pregnancy and hemolysis.","Liver disease: target cells. Alcohol: MCV 100–110, low platelets. Pseudomacrocytosis: clumping (myeloma, cold agglutinins).","MDS: older, pseudo-Pelger-Huët cells, needs marrow + cytogenetics. Hypothyroidism may coexist with pernicious anemia."],
cards:[["MCV cut-off for macrocytosis on the slide?",">97 fL."],["Two main groups of macrocytic anemia?","Megaloblastic and non-megaloblastic."],["Gold-standard way to separate them (though often unnecessary)?","Bone marrow morphology."],["What is the basic defect in megaloblastic anemia?","Selective reduction in DNA synthesis; cytoplasm matures faster than the nucleus."],["What is nuclear-cytoplasmic dyssynchrony?","Mature cytoplasm with an immature, open-chromatin nucleus: the megaloblast."],["Why are LDH and bilirubin high in B12 deficiency?","Ineffective erythropoiesis: megaloblasts die in the marrow."],["Antibody in pernicious anemia?","Antibody to intrinsic factor."],["Where is B12 absorbed? Folate?","B12: terminal ileum. Folate: jejunum."],["Two antifolate drugs causing megaloblastic anemia?","Methotrexate and trimethoprim."],["Two antimetabolites causing macrocytosis?","Hydroxyurea and azathioprine."],["Anesthetic gas that inactivates B12?","Nitrous oxide."],["Blood film in megaloblastic anemia?","Oval macrocytes and hypersegmented neutrophils."],["MMA and homocysteine in B12 vs folate deficiency?","B12: both high. Folate: only homocysteine high."],["Which deficiency causes neurological damage?","B12 only (methylmalonyl-CoA accumulation)."],["Who should automatically get B12 after surgery?","Patients with gastric or ileal resection."],["Typical MCV in alcohol-related macrocytosis?","100–110 fL."],["Why are red cells macrocytic in liver disease, and what shape appears?","Extra cholesterol/phospholipid in the membrane; target cells."],["Two causes of pseudomacrocytosis?","Multiple myeloma and cold agglutinin disease (red cell clumping)."],["Dysplastic neutrophil seen in MDS?","Pseudo-Pelger-Huët cell (bilobed nucleus)."],["Which autoimmune anemia can accompany hypothyroidism?","Pernicious anemia."]]}
]},
{name:"3 · Destruction and marrow failure", lectures:[
{id:"w9-hemolytic", title:"Approach to Hemolytic Anemia", who:"Dr. Selay Lam", y:3, mins:13,
big:"Prove hemolysis with the breakdown labs, then sort it with two tests: the DAT (is it antibody-mediated?) and the blood film (what shape are the damaged cells?).",
los:["Explain the pathophysiology of the major causes of hemolytic anemia","List laboratory tests used to evaluate RBC breakdown/destruction","Summarize the clinical steps used to evaluate a case with hemolytic anemia","Compare and contrast peripheral blood smear findings in different subtypes of hemolytic anemias"],
secs:[
{t:"Recognising hemolysis: clinic and labs", lo:[1,2,3], y:"H", h:`
<p class="why">Before you hunt for a cause, prove the red cells are being destroyed. These labs are the hemolysis "signature".</p>
<p><b>Hemolysis</b> = red cells broken down early, so they survive less than 120 days. It can be micro-, normo- or macrocytic depending on the cause, and is usually partly <b>compensated</b> by the marrow (reticulocytosis).</p>
<div class="cmp"><div><h5>Intravascular (inside vessels)</h5><ul><li>Cells burst in the circulation</li><li>Free Hb binds haptoglobin; the excess spills as <b>hemoglobinemia</b> (pink plasma) and <b>hemoglobinuria</b> (brown urine)</li><li>e.g. mechanical valves, MAHA, ABO transfusion reaction</li></ul></div><div><h5>Extravascular (in spleen and RES)</h5><ul><li>Spleen, liver, marrow remove damaged cells: an exaggeration of normal filtering</li><li>Spherocytes, splenomegaly, jaundice</li><li>e.g. warm AIHA, hereditary spherocytosis</li></ul></div></div>
<table class="tbl"><tr><th>Test</th><th>Hemolysis shows</th><th>Why</th></tr>
<tr><td>Reticulocytes</td><td><span class="k">↑</span></td><td>Marrow compensating</td></tr>
<tr><td>Unconjugated bilirubin</td><td><span class="k">↑</span></td><td>Heme → bilirubin in the RES</td></tr>
<tr><td>LDH</td><td><span class="k">↑</span></td><td>Enzyme leaks from red cells</td></tr>
<tr><td>Haptoglobin</td><td><span class="k">↓</span></td><td>Used up binding free Hb. Caveats: rises in inflammation (acute phase reactant), falls in liver failure (made in liver)</td></tr>
<tr><td>Blood film ("part of the physical exam")</td><td>Spherocytes, schistocytes, polychromasia (= reticulocytes), nucleated RBCs</td><td>Shape points to the cause. White cells and platelets usually normal or reactive</td></tr></table>
<p><b>History:</b> drugs, transfusions, heart valves, family history. <b>Symptoms:</b> fatigue, fevers and chills (acute episodes), jaundice, dark urine. <b>Exam:</b> splenomegaly (variable), hepatomegaly (less common: chronic hemolysis, extramedullary hematopoiesis), lymphadenopathy only if there's an underlying lymphoma or collagen vascular disease (SLE, RA).</p>
`},
{t:"Classifying hemolysis: inside out", lo:[1], y:"M", h:`
<p class="why">A framework for the differential: is the fault inside the cell or outside it?</p>
<table class="tbl"><tr><th></th><th>Hereditary (mostly intrinsic)</th><th>Acquired (mostly extrinsic)</th></tr>
<tr><td>Hemoglobin</td><td>Thalassemias (quantitative); HbS, HbC, HbE (qualitative)</td><td>-</td></tr>
<tr><td>Enzymes</td><td><span class="k">G6PD deficiency</span>, pyruvate kinase deficiency, glutathione pathway defects</td><td>-</td></tr>
<tr><td>Membrane</td><td><span class="k">Hereditary spherocytosis</span>, hereditary elliptocytosis</td><td><span class="k">PNH</span> (acquired membrane defect)</td></tr>
<tr><td>Immune</td><td>-</td><td>Autoantibodies (collagen vascular disease, lymphoma, drugs, idiopathic); alloantibodies (transfusion, mother-fetus); infection (<i>Mycoplasma</i>)</td></tr>
<tr><td>Non-immune</td><td>-</td><td>Mechanical (valves, DIC, TTP, HUS); physicochemical (burns, oxidants); infection (malaria, <i>Clostridium perfringens</i>)</td></tr></table>
`},
{t:"The two-step approach: DAT, then film", lo:[3,4], y:"H", h:`
<p class="why">The lecture's central algorithm. Expect a vignette with a film description and a DAT result.</p>
<p><b>Step 1: Direct antiglobulin test (DAT, direct Coombs).</b> The patient's red cells are mixed with antibodies against human IgG and C3. If the cells are coated, the reagent bridges them and they clump (positive).</p>
<p class="flow">DAT positive → IgG = <span class="k">warm AIHA</span> · C3 only = <span class="k">cold agglutinin disease</span> → look for the underlying cause</p>
<p><b>Step 2: if DAT negative, read the blood film.</b></p>
<table class="tbl"><tr><th>Film shows</th><th>Think</th><th>Next test</th></tr>
<tr><td><b>Spherocytes</b></td><td>AIHA, <span class="k">hereditary spherocytosis</span>, burns, PNH, liver disease</td><td>DAT, HS/PNH screen, liver tests</td></tr>
<tr><td><b>Elliptocytes</b></td><td>Hereditary elliptocytosis</td><td>-</td></tr>
<tr><td><b>Sickle cells</b></td><td>Sickle cell disease (not trait)</td><td>Sickledex, Hb electrophoresis</td></tr>
<tr><td><b>Schistocytes</b> (fragments)</td><td><span class="k">DIC, TTP, HUS</span>, mechanical valve, drugs</td><td>INR/PTT/fibrinogen, renal function, echo</td></tr>
<tr><td><b>Bite cells</b> (Heinz bodies)</td><td><span class="k">G6PD deficiency</span>, PK deficiency, drugs</td><td>G6PD level</td></tr>
<tr><td>Other: microcytes, targets, basophilic stippling</td><td>Thalassemia</td><td>Hb electrophoresis, gene sequencing, metals</td></tr></table>
<p><b>Target cells</b> also point to liver disease, post-splenectomy and hemoglobinopathies. <b>Microspherocytes</b> point to burns and clostridial sepsis.</p>
`},
{t:"G6PD deficiency", lo:[1,4], y:"H", h:`
<p class="why">The classic "hemolysis after a drug or infection" vignette, with bite cells on the film.</p>
<p>Red cells have no nucleus and can't replace damaged proteins, so they rely on <b>glutathione (GSH)</b> to neutralise oxidants. G6PD makes the NADPH (via the hexose monophosphate shunt) that keeps glutathione working. Without it, oxidants damage hemoglobin.</p>
<p class="flow">Oxidant stress → Hb sulfhydryl groups oxidised → Hb precipitates as <span class="k"><b>Heinz bodies</b></span> → spleen bites them out → <b>bite and blister cells</b></p>
<ul><li>The <span class="k">most common red cell enzyme defect</span>. <span class="k">X-linked recessive</span>, so mostly males; &gt;400 variants, most don't cause hemolysis. Common in Mediterranean, Asian and African ancestry.</li>
<li><b>Triggers:</b> <span class="k">infections</span> (phagocytes release H₂O₂), <span class="k">drugs</span> (antimalarials such as primaquine, sulfonamides, high-dose ASA).</li>
<li>Older red cells have less enzyme, so they lyse first. Hemolysis is both intra- and extravascular.</li>
<li>Variants: <b>G6PD A−</b> (about 10% of Black males in the USA) has normal activity but a short enzyme half-life, so milder. <b>Mediterranean</b> variants are more severe.</li></ul>
<p><b>Diagnosis:</b> DAT negative, bite/blister cells, Heinz bodies on supravital (methylene blue) stain, G6PD assay. <b>Treatment:</b> avoid triggers; folate; splenectomy in severe cases.</p>
<p class="small">G6PD levels can look falsely normal during an acute episode, because the oldest, most deficient cells have already lysed and young cells have more enzyme (standard teaching; the slide notes older cells are more susceptible).</p>
`},
{t:"Hereditary spherocytosis", lo:[1,4], y:"H", h:`
<p class="why">The classic cause of DAT-negative spherocytes, jaundice, splenomegaly and gallstones in a family.</p>
<ul><li><span class="k">Common (1 in 500), usually autosomal dominant</span>.</li>
<li>Defect in proteins that tie the membrane to its skeleton: <span class="k">spectrin, ankyrin, band 3</span>, protein 4.2. The lipid bilayer comes loose and sheds tiny vesicles: the cell loses surface but keeps its volume, so it rounds up into a sphere.</li>
<li>Spheres are rigid and can't squeeze through the spleen, so they're trapped and removed (extravascular).</li></ul>
<p><b>Clinical:</b> anemia of variable severity; <span class="k">aplastic crisis with parvovirus B19</span> (the virus briefly stops red cell production, and these patients can't tolerate even a short pause); splenomegaly; jaundice; <b>pigment gallstones</b> (40–50% need cholecystectomy).</p>
<p><b>Diagnosis:</b> <span class="k">DAT negative</span> + spherocytes; <b>flow cytometry for band 3</b> (EMA binding, also picks up ankyrin and spectrin defects); molecular/protein analysis. Osmotic fragility is neither sensitive nor specific.</p>
<p><b>Treatment:</b> folate 1 mg PO daily; <b>splenectomy</b> in severe cases, with vaccination against encapsulated bacteria beforehand and oral penicillin prophylaxis.</p>
`},
{t:"Immune hemolysis: autoimmune and alloimmune", lo:[1,3,4], y:"H", h:`
<p class="why">A positive DAT means antibody or complement is on the red cell. Warm vs cold changes the cause and the treatment.</p>
<table class="tbl"><tr><th></th><th>Warm AIHA (70%)</th><th>Cold agglutinin disease (30%)</th></tr>
<tr><td>Antibody</td><td><span class="k">IgG</span> (rarely IgA), binds at 37 °C, usually doesn't fix complement</td><td><span class="k">IgM</span>, binds at 4–30 °C, fixes complement</td></tr>
<tr><td>DAT</td><td>IgG ± C3</td><td><span class="k">C3 only</span> (the IgM falls off when warmed)</td></tr>
<tr><td>Hemolysis</td><td>Mostly extravascular: spleen eats antibody-coated cells</td><td>Usually extravascular (C3-coated cells cleared by the liver)</td></tr>
<tr><td>Film</td><td><span class="k">Spherocytes</span> (phagocytes nibble off membrane)</td><td>Red cell agglutination (clumps; can cause pseudomacrocytosis)</td></tr>
<tr><td>Causes</td><td>Idiopathic (60%); <b>CLL/lymphoma</b>; <b>SLE</b>; drugs (penicillin, quinidine, α-methyldopa)</td><td>Acute: <span class="k"><i>Mycoplasma</i>, infectious mononucleosis</span>. Chronic: lymphoproliferative disease, hepatitis</td></tr>
<tr><td>Treatment</td><td>1st: <span class="k">prednisone 1 mg/kg/day</span>; 2nd: splenectomy; 3rd: other immunosuppressants</td><td>Treat the cause. <span class="k">Steroids, splenectomy and immunosuppression don't work</span></td></tr></table>
<p class="small">A positive DAT doesn't always mean significant hemolysis. For cold antibodies, binding below 30 °C isn't clinically significant; titres and thermal amplitude are measured.</p>
<p><b>Alloimmune hemolysis</b> (antibodies against someone else's red cells):</p>
<ul><li><b>Hemolytic disease of the newborn</b>: an Rh− mother sensitised to Rh makes anti-Rh IgG, which crosses the placenta and lyses the Rh+ fetus's red cells.</li>
<li><b>Immediate hemolytic transfusion reaction</b>: mismatch (ABO, Kell, Duffy) → pre-existing IgM fixes complement → intravascular hemolysis.</li>
<li><b>Delayed hemolytic transfusion reaction</b>: hemolysis 5–10 days after transfusion, from a memory (anamnestic) response in someone sensitised before; the antibody screen was negative because titres were low.</li></ul>
`},
{t:"Infection, mechanical, thermal and PNH", lo:[1,4], y:"M", h:`
<p class="why">The non-immune acquired causes, each with a tell-tale film or test.</p>
<table class="tbl"><tr><th>Cause</th><th>Mechanism</th><th>Clue</th></tr>
<tr><td><b>Malaria</b></td><td>Merozoites burst out of red cells</td><td>Hemolysis with <b>fevers, chills, shakes</b>; massive splenomegaly; parasites on film</td></tr>
<tr><td><b>Clostridial sepsis</b></td><td>Bacterial enzymes digest membrane phospholipids</td><td><b>Microspherocytes</b></td></tr>
<tr><td><b>Mechanical</b></td><td>Shear stress: <span class="k">mechanical or damaged valves</span>, paravalvular leak; repetitive trauma (marathon running, bongo drumming)</td><td><span class="k">Schistocytes</span>, intravascular hemolysis</td></tr>
<tr><td><b>MAHA</b> (microangiopathic)</td><td>Fibrin strands in small vessels slice cells: DIC (check INR/PTT/fibrinogen), TTP, HUS, vasculitis, pre-eclampsia, malignancy, malignant hypertension</td><td>Schistocytes ± low platelets</td></tr>
<tr><td><b>Burns</b></td><td>Direct heat damage</td><td>Microspherocytes</td></tr>
<tr><td><b>PNH</b></td><td>Acquired clonal <span class="k"><i>PIGA</i></span> mutation → no <b>GPI anchor</b> → missing <span class="k">CD55 and CD59</span>, which normally protect cells from complement</td><td>Complement lyses red cells. DAT negative, spherocytes; diagnose by <span class="k">flow cytometry (PNH screen)</span></td></tr></table>
<p class="small">PNH and valve hemolysis lose iron in the urine (hemoglobinuria), so they can also cause iron deficiency (see Approach to Microcytic Anemia).</p>
`}
],
rr:["Hemolysis labs: ↑ retics, ↑ unconjugated bilirubin, ↑ LDH, ↓ haptoglobin (haptoglobin ↑ in inflammation, ↓ in liver failure).","Intravascular: hemoglobinemia, hemoglobinuria, schistocytes (valves, MAHA, ABO reaction). Extravascular: spleen/RES, spherocytes.","Algorithm: DAT + → IgG = warm AIHA, C3 = cold agglutinin. DAT − → film: spherocytes, elliptocytes, sickle, schistocytes, bite cells, targets.","Schistocytes: DIC, TTP, HUS, mechanical valve. Bite cells/Heinz bodies: G6PD.","G6PD: X-linked, most common enzymopathy; triggers infection, primaquine, sulfonamides, high-dose ASA. Avoid triggers.","HS: AD, 1:500, spectrin/ankyrin/band 3; DAT −, spherocytes, flow for band 3; parvovirus aplastic crisis, gallstones; folate, splenectomy (vaccinate + penicillin).","Warm AIHA (70%): IgG, 37 °C, spherocytes, CLL/SLE/drugs; prednisone 1 mg/kg → splenectomy → immunosuppressants.","Cold (30%): IgM, C3 on DAT, Mycoplasma/EBV/LPD; steroids and splenectomy don't work.","PNH: PIGA → no GPI anchor → no CD55/CD59 → complement lysis; flow cytometry."],
cards:[["Four lab markers of hemolysis?","↑ Reticulocytes, ↑ unconjugated bilirubin, ↑ LDH, ↓ haptoglobin."],["Two situations where haptoglobin is misleading?","Inflammation (raised, acute phase reactant) and liver failure (low, made in liver)."],["Signs of intravascular hemolysis?","Hemoglobinemia (pink plasma) and hemoglobinuria (brown urine)."],["Where does extravascular hemolysis occur?","Spleen and reticuloendothelial system (liver, marrow)."],["What does the DAT detect?","IgG and/or C3 bound to the patient's own red cells."],["DAT positive for IgG suggests? For C3 only?","IgG: warm AIHA. C3 only: cold agglutinin disease."],["Film finding with DIC, TTP, HUS or mechanical valves?","Schistocytes (red cell fragments)."],["Film finding in G6PD deficiency?","Bite and blister cells; Heinz bodies on supravital stain."],["Inheritance of G6PD deficiency?","X-linked recessive."],["Drugs that trigger G6PD hemolysis?","Antimalarials (primaquine), sulfonamides, high-dose ASA."],["Proteins defective in hereditary spherocytosis?","Spectrin, ankyrin, band 3, protein 4.2."],["Inheritance and frequency of hereditary spherocytosis?","Usually autosomal dominant; about 1 in 500."],["Test of choice for hereditary spherocytosis?","Flow cytometry for band 3 (osmotic fragility is not sensitive or specific)."],["Virus causing aplastic crisis in HS?","Parvovirus B19."],["Before splenectomy, what must patients get?","Vaccines against encapsulated bacteria; then oral penicillin prophylaxis."],["Warm AIHA: antibody class and temperature?","IgG, active at 37 °C."],["First-line treatment of severe warm AIHA?","Prednisone 1 mg/kg/day."],["Infections causing acute cold agglutinin disease?","Mycoplasma and infectious mononucleosis."],["Do steroids help cold agglutinin disease?","No; treat the underlying cause (steroids, splenectomy, immunosuppression ineffective)."],["Timing of a delayed hemolytic transfusion reaction?","5–10 days after transfusion (anamnestic response)."],["Mechanism of hemolytic disease of the newborn?","Rh− mother's anti-Rh IgG crosses the placenta and lyses Rh+ fetal red cells."],["Gene mutated in PNH?","PIGA (somatic, acquired)."],["Which proteins are missing from cells in PNH?","GPI-anchored CD55 and CD59 (complement regulators)."],["How is PNH diagnosed?","Flow cytometry (PNH screen)."],["Film finding in burns and clostridial sepsis?","Microspherocytes."]]}
,
{id:"w9-hgbopathy", title:"Hemoglobinopathy", who:"Drs. Indryas Woldie & Ziad Solh", y:3, mins:12,
big:"Hemoglobinopathies are either the wrong globin (sickle cell disease: HbS polymerises when deoxygenated and blocks vessels) or too little globin (thalassemia: the unpaired chains damage red cells); the number of genes hit sets the severity.",
los:["Discuss a general overview of hemoglobinopathies","Discuss the pathophysiology, clinical features and management of sickle cell disease","Discuss the pathophysiology, clinical features and management of thalassemias"],
secs:[
{t:"Hemoglobin genes and the fetal-to-adult switch", lo:[1], y:"H", h:`
<p class="why">Explains why β-chain diseases (sickle cell, β-thalassemia) only show up a few months after birth, and what an electrophoresis report is measuring.</p>
<ul><li>Hemoglobin is a tetramer of two α-like and two β-like chains ("a dimer of dimers").</li>
<li><b>α genes</b>: on <span class="k">chromosome 16</span>, two per chromosome, so <b>4 in total</b>. <b>β-like genes</b> (ε, γ, δ, β): on <span class="k">chromosome 11</span>, so 2 β genes in total.</li></ul>
<table class="tbl"><tr><th>Stage</th><th>Main hemoglobin</th></tr>
<tr><td>Embryo</td><td>ζ₂ε₂</td></tr>
<tr><td>Fetus</td><td><b>HbF</b> = α₂γ₂</td></tr>
<tr><td>Adult</td><td><span class="k">95% HbA (α₂β₂), 3% HbA₂ (α₂δ₂), &lt;2% HbF (α₂γ₂)</span></td></tr></table>
<p>α chains are made from early fetal life onward. β chains only take over from γ chains in the first months after birth, so a β-chain disease is hidden by HbF until then.</p>
<div class="cmp"><div><h5>Qualitative (abnormal Hb)</h5><ul><li>β-globin point mutations → sickle cell disease and its variants (HbS, HbC)</li></ul></div><div><h5>Quantitative (too little Hb)</h5><ul><li>Reduced α or β chains → thalassemia</li></ul></div></div>
`},
{t:"Sickle cell disease: genetics and mechanism", lo:[2], y:"H", h:`
<p class="why">The most common serious hemoglobinopathy in Canada. Everything that goes wrong flows from one event: HbS polymerising.</p>
<ul><li>Autosomal recessive disorder of the β-globin gene. <span class="k">HbS: glutamate replaced by valine</span> (a single nucleotide substitution). <b>HbC</b>: <span class="k">glutamate replaced by lysine</span>. Over 475 Hb variants exist.</li>
<li><span class="k">Deoxygenated HbS polymerises</span> into long fibres that bend the cell into a sickle. That is the primary event; it drives inflammation and cells sticking to vessel walls, which blocks small vessels.</li></ul>
<table class="tbl"><tr><th>Genotype</th><th>What it means</th></tr>
<tr><td><b>SS</b> (homozygous)</td><td>Two HbS genes: sickle cell disease</td></tr>
<tr><td><b>SC, Sβ-thal</b> (double / compound heterozygotes)</td><td>One HbS + another abnormal β gene, no normal β gene: also sickle cell disease</td></tr>
<tr><td><b>AS</b> (sickle trait)</td><td>One HbS + one normal gene: <span class="k">a normal life</span>. Counsel about passing it on. Rare problems: hematuria, glaucoma, extreme dehydration (can be fatal), medullary renal carcinoma</td></tr></table>
<p><b>Burden:</b> carrying HbS protects against malaria, which explains why it's common in people of African ancestry (and parts of India and the Middle East). About 5,000 people in Canada have SCD, 3,500 of them in Ontario. In the US, 1 in 12 African Americans carries the gene and 1 in 500 has the disease. A 2007 US study found a mean age at death of 38 years.</p>
`},
{t:"Complications of sickle cell disease", lo:[2], y:"H", h:`
<p class="why"><span class="k">Vaso-occlusion is the root cause of the complications</span>: any organ with small vessels can be infarcted.</p>
<table class="tbl"><tr><th>Complication</th><th>What to know</th></tr>
<tr><td><b>Vaso-occlusive (pain) crisis</b></td><td>Sickled cells block vessels → ischemic pain; the commonest reason for admission</td></tr>
<tr><td><b>Dactylitis</b> (hand-foot syndrome)</td><td>Painful swollen hands and feet; a common early sign, <span class="k">from about 6 months of age</span></td></tr>
<tr><td><span class="k">Acute chest syndrome</span></td><td>Life-threatening: <b>fever, hypoxia and a new chest infiltrate</b> (looks like pneumonia). Oxygen, empiric antibiotics, simple or exchange transfusion, ICU by severity</td></tr>
<tr><td><b>Stroke</b></td><td>Overt or "silent"; neurologic, cognitive and behavioural deficits</td></tr>
<tr><td><b>Kidney</b></td><td>Microvascular occlusion → hematuria, proteinuria, eventual renal failure</td></tr>
<tr><td><b>Spleen</b></td><td>Repeated infarcts → splenic atrophy ("<span class="k">autosplenectomy</span>") → risk of encapsulated bacteria (<i>S. pneumoniae</i>)</td></tr>
<tr><td>Others</td><td>Retinopathy, pulmonary hypertension, heart failure, gallstones, priapism, avascular necrosis, leg ulcers</td></tr></table>
`},
{t:"Diagnosing hemoglobinopathies", lo:[1,2,3], y:"H", h:`
<p class="why">You'll read screening and electrophoresis results. The pattern of percentages names the condition.</p>
<ul><li><b>Newborns:</b> screening is <span class="k">mandatory and standard of care in Canada</span>. It reports which hemoglobins are present, listed in order of amount, with F first (fetal Hb is expected at birth). <b>FA</b> = normal. <b>FS</b> = only F and S, no adult HbA (e.g. SS).</li>
<li><b>Adults:</b> <span class="k">Hb electrophoresis and/or HPLC</span>.</li></ul>
<table class="tbl"><tr><th></th><th>HbA</th><th>HbS</th><th>HbC</th><th>HbF</th><th>HbA₂</th></tr>
<tr><td>Normal</td><td>95–98%</td><td>0</td><td>0</td><td>&lt;1%</td><td>&lt;3.5%</td></tr>
<tr><td>β-thal minor</td><td>90–95%</td><td>0</td><td>0</td><td>1–3%</td><td><span class="k">&gt;3.5%</span></td></tr>
<tr><td>Sickle trait (AS)</td><td><span class="k">50–60%</span></td><td>35–45%</td><td>0</td><td>&lt;2%</td><td>&lt;3.5%</td></tr>
<tr><td>Sickle-β⁺ thal</td><td>5–30%</td><td>65–90%</td><td>0</td><td>2–10%</td><td>&gt;3.5%</td></tr>
<tr><td>Sickle-β⁰ thal</td><td>0</td><td>80–92%</td><td>0</td><td>2–15%</td><td>&gt;3.5%</td></tr>
<tr><td>HbSC disease</td><td>0</td><td>45–50%</td><td>45–50%</td><td>1–8%</td><td>&lt;3.5%</td></tr>
<tr><td>Homozygous SS</td><td><span class="k">0</span></td><td>85–95%</td><td>0</td><td>2–15%</td><td>&lt;3.5%</td></tr></table>
<p>Reading it: <b>no HbA</b> means no normal β gene (SS, Sβ⁰, SC). <b>HbA &gt; HbS</b> = trait. <b>HbA₂ &gt;3.5%</b> means a β-thalassemia gene is present.</p>
<p class="small">Ranges vary by lab. The neonatal screening table in the notes lists SC as "FS"; standard reporting is FSC for HbSC (FSA for Sβ⁺, FS for Sβ⁰). HPFH (hereditary persistence of fetal hemoglobin) = HbF production continues after birth.</p>
`},
{t:"Managing sickle cell disease", lo:[2], y:"H", h:`
<p class="why">Know the pain-crisis plan, the transfusion trap, and the three proven preventive measures: hydroxyurea, penicillin and stroke screening.</p>
<p><b>Vaso-occlusive crisis:</b></p>
<ol class="steps"><li>Supportive care: <span class="k">IV fluids, oxygen, pain control</span></li>
<li>Transfuse <span class="k">only</span> if supportive care fails, the patient is unstable, or <span class="k">Hb &lt;50 g/L</span>. Baseline Hb is about 70 g/L: transfusing because the CBC "looks anemic" is a common mistake</li>
<li>Treat the trigger if known</li></ol>
<p><b>Hydroxyurea</b> (disease-modifying, under-used): <span class="k">raises fetal hemoglobin</span> (which doesn't sickle), cuts pain crises and hospitalisations by about <b>50%</b>; needs close CBC monitoring.</p>
<p><b>Penicillin prophylaxis</b>: cut pneumococcal infection in children aged 3 months to 3 years by 84% (1986 study). Standard of care <span class="k">from birth until age 5</span>.</p>
<p><b>Health maintenance:</b> multidisciplinary clinic, growth and development, <b>immunisations</b> (influenza, pneumococcal, meningococcal, <i>H. influenzae</i>), <b>yearly retinal exam</b>, <span class="k">transcranial Doppler stroke screening</span> (high risk → exchange transfusion as primary prevention), iron overload screening. Lifestyle: no cold compresses, no swimming in cold water (cold triggers sickling). Never dismiss the patient's pain, and don't call patients "sicklers".</p>
<p><b>Cure:</b> stem cell transplant (in one series of 59 children, 93% survival, 84% event-free), limited by transplant mortality, graft-versus-host disease, no way to predict who will have severe disease, and few HLA-matched sibling donors. Gene therapy is experimental.</p>
<p class="small">Newer agents: L-glutamine (FDA approved 2017; not approved by Health Canada at the time of the notes), voxelotor and crizanlizumab (in trials when written).</p>
`},
{t:"β-thalassemia", lo:[3], y:"H", h:`
<p class="why">Severity runs from a harmless lab finding (minor) to lifelong transfusion (major). Know each level and what kills patients with major: iron.</p>
<p>Autosomal recessive; many kinds of mutation (deletions, transcription or translation defects), and the type sets severity. Too few β chains leave <b>excess α chains</b>, which precipitate and cause <span class="k">ineffective erythropoiesis, hemolysis and iron overload</span>.</p>
<table class="tbl"><tr><th>Type</th><th>Genetics</th><th>Features</th></tr>
<tr><td><b>Minor (trait)</b></td><td>Heterozygous</td><td>Microcytosis ± mild anemia, <span class="k">HbA₂ &gt;3.5%</span>. <b>No treatment</b></td></tr>
<tr><td><b>Intermedia</b></td><td>In between</td><td>Microcytic anemia, bone disease, splenomegaly. May need treatment</td></tr>
<tr><td><b>Major</b></td><td>Homozygous β⁰ or compound β⁰β⁺</td><td>Marked microcytosis, <span class="k">transfusion-dependent anemia</span>, very high HbF</td></tr></table>
<p class="small">Newer terms: transfusion-dependent (TDT) and non-transfusion-dependent thalassemia (NTDT).</p>
<p><b>Thal major</b> appears several months after birth as γ chains fade. Film: target cells, nucleated red cells, microcytosis, hypochromia. The marrow expands to compensate (<b>extramedullary hematopoiesis</b>): "hair-on-end" skull X-ray, facial bone deformity, hepatosplenomegaly.</p>
<div class="cmp"><div><h5>Non-iron complications</h5><ul><li>Bone expansion, osteoporosis</li><li>Extramedullary hematopoiesis, splenomegaly</li><li>Pulmonary hypertension, venous thrombosis</li></ul></div><div><h5>Iron-overload complications</h5><ul><li>Cardiomyopathy, cirrhosis</li><li>Diabetes, hypothyroidism, hypoparathyroidism, hypopituitarism</li><li>Delayed puberty, gonadal failure, short stature, bronzed skin</li></ul></div></div>
<p><b>Treatment of thal major:</b> without treatment, fatal by age 5; with transfusions alone, death in the twenties from iron overload. So:</p>
<ul><li>Multidisciplinary team; <span class="k">transfusions from an early age, target Hb 90–105 g/L</span></li>
<li><span class="k">Iron chelation</span>: <b>deferoxamine</b> (IM or SC), <b>deferasirox</b> (Exjade) and <b>deferiprone</b> (oral)</li>
<li>Splenectomy can reduce transfusion needs, but the spleen is a safe place for iron, so discuss with a hemoglobinopathy expert</li>
<li>Stem cell transplant: in 73 children, 87% survival and 82% thalassemia-free survival</li></ul>
`},
{t:"α-thalassemia: counting genes", lo:[3], y:"H", h:`
<p class="why">With four α genes, severity is simply how many are lost. Learn the five rows.</p>
<table class="tbl"><tr><th>Genes lost</th><th>Genotype</th><th>Name</th><th>Hb Barts (γ₄) at birth</th><th>Key points</th></tr>
<tr><td>1</td><td>−α/αα</td><td><b>Silent carrier</b></td><td>None</td><td>Microcytosis ± anemia; no treatment</td></tr>
<tr><td>2</td><td>−−/αα or −α/−α</td><td><b>α-thal trait</b></td><td>2–10%</td><td>Microcytosis, mild anemia; usually no treatment. <span class="k">A diagnosis of exclusion: rule out iron deficiency and avoid needless iron</span>; genetic test available</td></tr>
<tr><td>3</td><td>−−/−α</td><td><b>HbH disease</b></td><td>20–40%</td><td>HbH (β₄) 5–40% in adults; microcytosis, <span class="k">hemolytic anemia, splenomegaly</span>; needs transfusion and chelation. Found by HPLC/electrophoresis; HbH inclusions ("golf balls") on brilliant cresyl blue stain</td></tr>
<tr><td>4</td><td>−−/−−</td><td><b>Hydrops fetalis</b> (Barts disease)</td><td><span class="k">100%</span></td><td>No α chains at all → stillbirth, erythroblastosis</td></tr></table>
<p>The two-gene trait can be "cis" (both lost on one chromosome, −−/αα, common in Southeast Asia) or "trans" (one on each, −α/−α). Only cis carriers can pass on a −− chromosome, so two cis carriers can have a child with hydrops fetalis (standard genetics context).</p>
<p class="small">Hb Barts = tetramers of excess γ chains (fetal life, high O₂ affinity, can't deliver O₂). HbH = tetramers of excess β chains (after birth). Both form because α chains are missing.</p>
`}
],
rr:["Normal adult Hb: 95% HbA (α2β2), 3% HbA2 (α2δ2), <2% HbF (α2γ2). α genes ×4 on chr 16; β genes ×2 on chr 11.","SCD: AR; HbS = Glu→Val; deoxy-HbS polymerises → sickling, inflammation, adhesion → vaso-occlusion (root of all complications).","SCD includes SS, SC, Sβ-thal. Sickle trait (AS): normal life; rare hematuria, glaucoma, medullary renal carcinoma.","Complications: pain crisis, dactylitis (~6 months), acute chest syndrome (fever + hypoxia + infiltrate), stroke, nephropathy, autosplenectomy.","Diagnosis: mandatory newborn screening (FA normal, FS = no HbA); adults Hb electrophoresis/HPLC. No HbA = SS/Sβ0/SC; HbA2 >3.5% = β-thal gene.","Pain crisis: fluids, O2, analgesia; transfuse only if failing, unstable or Hb <50 (baseline ~70).","Hydroxyurea ↑HbF, halves crises; penicillin prophylaxis to age 5; vaccines; yearly retina; transcranial Doppler → exchange transfusion if high stroke risk.","β-thal: excess α chains → ineffective erythropoiesis, hemolysis, iron overload. Minor: HbA2 >3.5%, no Rx. Major: transfusions (target Hb 90–105) + chelation (deferoxamine, deferasirox, deferiprone); SCT curative.","α-thal: 1 gene silent, 2 trait (exclude iron deficiency), 3 HbH disease (hemolysis, splenomegaly), 4 hydrops fetalis (100% Hb Barts)."],
cards:[["Chromosome of the α-globin genes, and how many?","Chromosome 16; 4 genes (2 per chromosome)."],["Chromosome of the β-globin gene, and how many?","Chromosome 11; 2 genes."],["Composition of HbF? HbA2?","HbF α2γ2; HbA2 α2δ2."],["Why do β-chain disorders appear months after birth?","HbF (γ chains) dominates until β chains take over in the first months."],["Amino acid change in HbS? HbC?","HbS: glutamate → valine. HbC: glutamate → lysine."],["Primary molecular event in sickle cell disease?","Polymerisation of deoxygenated HbS."],["Inheritance of sickle cell disease?","Autosomal recessive."],["Triad of acute chest syndrome?","Fever, hypoxia, new chest infiltrate."],["Earliest common sign of SCD in infants?","Dactylitis (hand-foot syndrome), from about 6 months."],["Why are SCD patients at risk from pneumococcus?","Splenic infarction (autosplenectomy)."],["How is SCD diagnosed in adults?","Hb electrophoresis and/or HPLC."],["Electrophoresis: HbA 55%, HbS 40%. Diagnosis?","Sickle cell trait."],["Electrophoresis: no HbA, HbS 90%, HbA2 <3.5%. Diagnosis?","Homozygous SS disease."],["When to transfuse in a vaso-occlusive crisis?","Only if supportive care fails, the patient is unstable, or Hb <50 g/L."],["How does hydroxyurea help in SCD?","Raises fetal hemoglobin; cuts crises and hospitalisations by ~50%."],["Penicillin prophylaxis in SCD: until what age?","Age 5."],["Stroke screening test in children with SCD?","Transcranial Doppler; high risk → exchange transfusion."],["Three consequences of excess α chains in β-thalassemia?","Ineffective erythropoiesis, hemolysis, iron overload."],["Lab hallmark of β-thalassemia minor?","HbA2 >3.5% with microcytosis."],["Transfusion target in β-thal major?","Hb 90–105 g/L."],["Three iron chelators?","Deferoxamine (IM/SC), deferasirox (Exjade, oral), deferiprone (oral)."],["What kills transfused β-thal major patients without chelation?","Iron overload (cardiomyopathy, liver, endocrine failure)."],["α-thal: 3 genes lost = ?","HbH disease (hemolytic anemia, splenomegaly)."],["α-thal trait management?","Usually none; exclude iron deficiency to avoid unnecessary iron."],["Hb in hydrops fetalis?","100% Hb Barts (γ4); no α chains."]]}
,
{id:"w9-mds", title:"Myelodysplastic Syndrome", who:"Dr. Uday Deotare", y:2, mins:8,
big:"MDS is a clonal stem cell cancer whose marrow is full but makes broken cells that die before release, so an older patient has cytopenias (often macrocytic anemia) and a risk of AML; treatment is matched to risk.",
los:["Define myelodysplastic syndromes (MDS)","List the signs and symptoms associated with MDS","List the other diseases that may mimic MDS clinically (differential diagnosis)","List laboratory investigations used to diagnose MDS","List possible treatment options for MDS"],
secs:[
{t:"What MDS is", lo:[1], y:"H", h:`
<p class="why">The unexplained cytopenia (often macrocytic) in a patient over 60: think MDS once vitamins, drugs and infection are excluded.</p>
<p><b>MDS</b> = a group of <span class="k">clonal hematopoietic stem cell malignancies</span> defined by three features:</p>
<ol class="steps"><li><span class="k">Ineffective hematopoiesis</span> in one or more lines: cells can't mature properly and die in the marrow</li>
<li>So fewer cells reach the blood: <b>peripheral cytopenias</b> (anemia, thrombocytopenia, neutropenia)</li>
<li><span class="k">Risk of transformation to acute myeloid leukemia (AML)</span></li></ol>
<p>Analogy from the notes: the marrow is a car factory turning out faulty cars. They break down early, so there are fewer cars on the highway. The marrow is usually busy (hypercellular), yet the blood counts are low.</p>
<table class="tbl"><tr><th>Epidemiology</th><th>Causes</th></tr>
<tr><td>Incidence about 3–4 per 100,000, far higher in the elderly (perhaps 1 in 1,000). <span class="k">Median age at diagnosis 65–70</span>, so suspect it over age 60</td><td>Mostly idiopathic; years after <span class="k">chemotherapy, radiation</span> or environmental toxins; some hereditary; acquired mutations</td></tr></table>
`},
{t:"Clinical picture", lo:[2], y:"H", h:`
<p class="why">Symptoms come from whichever cell line is low, plus the effects of treatment (transfusions, iron overload).</p>
<table class="tbl"><tr><th>Cytopenia</th><th>How often at diagnosis</th><th>Symptoms</th></tr>
<tr><td><b>Anemia</b></td><td><span class="k">80%</span> (most frequent); usually <span class="k">macrocytic</span></td><td>Fatigue, shortness of breath, chest tightness</td></tr>
<tr><td><b>Neutropenia</b></td><td>40%</td><td>Infections, fevers</td></tr>
<tr><td><b>Thrombocytopenia</b></td><td>30%</td><td>Bruising, bleeding</td></tr>
<tr><td>Progression to AML</td><td>-</td><td>Constitutional symptoms, worsening cytopenias</td></tr></table>
<p><b>Impact:</b> poor quality of life from time spent getting transfusions, iron overload from repeated transfusions, hospital stays for infection and bleeding, leukemia risk and shorter survival. For society: transfusion costs, staff and hospital load.</p>
`},
{t:"Diagnosis and the differential", lo:[3,4], y:"H", h:`
<p class="why">MDS is a diagnosis of marrow morphology made after ruling out the mimics.</p>
<p><b>Mimics of pancytopenia ± macrocytosis:</b> severe infection (e.g. HIV, sepsis), drug toxicity (excluded by a careful history), other marrow production problems, liver disease (unlikely if counts are very low and liver enzymes only slightly up), <span class="k">B12/folate deficiency</span> (would need to be severe), and other malignancy (acute leukemia, lymphoma, other marrow cancers). "If all cells are affected, it is likely to be a bone marrow abnormality."</p>
<ol class="steps"><li>History again to rule out drug causes</li>
<li>B12 and folate levels</li>
<li>Infection work-up: blood cultures, HIV</li>
<li>CBC (anemia, often macrocytic; thrombocytopenia; neutropenia), ferritin (iron overload), peripheral blood film</li>
<li><span class="k">Bone marrow aspirate</span>: morphology (dysplasia), <b>flow cytometry</b> (counts immature cells/blasts), <b>cytogenetics</b> (confirms the clone, gives prognosis)</li>
<li>Bone marrow core biopsy</li></ol>
<table class="tbl"><tr><th>Line</th><th>Dysplasia you might see</th></tr>
<tr><td>Granulocytes</td><td><span class="k">Pseudo-Pelger-Huët</span> (bilobed) and hyposegmented, <b>hypogranular</b> neutrophils</td></tr>
<tr><td>Red cells</td><td>Nuclear budding/bridging, multiple nuclei, megaloblastic change, <b>ring sideroblasts</b> on iron stain</td></tr>
<tr><td>Megakaryocytes</td><td><b>Micromegakaryocytes</b>, separated or non-lobulated nuclei</td></tr></table>
<div class="case">53-year-old man: 6 months of fatigue, now 3 days of fever and productive cough. WBC 2.3 (neutrophils 1.2), Hb 95, MCV 105, platelets 97: <b>macrocytic pancytopenia</b>, bilateral pneumonia from neutropenia. B12/folate normal, HIV negative, cultures negative. Film: hypogranular, hyposegmented neutrophils. Marrow: hypercellular with dysplasia in all 3 lines → <b>MDS</b>.</div>
<p class="small">The notes say the dysplasia images, the FAB and WHO classification tables will not be specifically examined.</p>
`},
{t:"Classification and prognosis", lo:[4,5], y:"M", h:`
<p class="why">Risk decides treatment, so know what the prognostic score is built from, not the tables.</p>
<ul><li><b>FAB</b> (1976, revised 1982) was the first classification; median survival ranged from 0.6 to 6.9 years by subtype. Replaced by the <b>WHO</b> classification (2001, revised 2008 and 2016). You don't need to memorise either.</li>
<li><b>IPSS</b> (International Prognostic Scoring System, 1997) estimates survival from <span class="k">marrow blast %, chromosome (cytogenetic) abnormalities and number of cell lines with cytopenia</span>.</li>
<li>Also prognostic: <b>age</b> (&lt;60 does better than &gt;60), serum ferritin and transfusion need.</li></ul>
`},
{t:"Treatment by risk", lo:[5], y:"H", h:`
<p class="why">Lower-risk MDS is treated to feel better; higher-risk MDS is treated to change the disease.</p>
<table class="tbl"><tr><th></th><th>Lower risk (lower IPSS)</th><th>Higher risk (higher IPSS)</th></tr>
<tr><td>Goal</td><td>Quality of life, improve anemia and reduce transfusions, manage iron overload</td><td>Alter the course of disease, slow progression, improve survival or cure</td></tr>
<tr><td>Options</td><td>Supportive transfusions and antibiotics; <span class="k">growth factors: EPO ± G-CSF</span>; iron chelation; <b>lenalidomide</b> for del(5q)</td><td>Supportive care; <span class="k">hypomethylating agents (azacitidine, decitabine)</span>; high-dose (AML-type) chemotherapy; <span class="k">stem cell transplant</span></td></tr></table>
<p><b>Transfusion</b> is the backbone: anemia is the most frequent cytopenia, 60% develop severe anemia, and for 40% of patients transfusion is the only treatment. There is no single threshold; it depends on the patient and symptoms (most recently about <span class="k">Hb &lt;70 g/L</span>). It relieves fatigue and improves quality of life.</p>
<p><b>Iron overload</b>: suspect after &gt;20 units of red cells. Iron damages liver, heart, pancreas, brain, joints and endocrine glands and raises mortality. Monitor <b>ferritin</b> (and liver MRI). Start chelation in transfusion-dependent patients with iron-related organ damage or <span class="k">ferritin &gt;1000 µg/L</span>: <b>deferoxamine</b> (Desferal, injection) or <b>deferasirox</b> (Exjade, oral).</p>
<p><b>MDS with isolated del(5q)</b>: &lt;10% of MDS, more often women, median age about 65, macrocytic anemia with <b>normal or high platelets</b>. Good survival (about 12 years) and responds to oral <span class="k">lenalidomide</span> (Revlimid).</p>
<p><b>Azacitidine</b> improves survival and quality of life, reduces transfusions and delays transformation to AML. <b>Stem cell transplant</b> in selected younger, fit patients (generally up to 70) is the only potential cure. Despite these, most patients need ongoing supportive care and die of their disease.</p>
<p class="small">The notes describe del(5q) as "loss of the short arm of chromosome 5"; 5q is the long arm (p = short, q = long). The azacitidine benefit list is marked "not specifically examined".</p>
`}
],
rr:["MDS = clonal stem cell malignancy: ineffective hematopoiesis (cells die in marrow) → cytopenias + risk of AML.","Median age 65–70 (suspect >60); causes: idiopathic, prior chemo/radiation/toxins, hereditary.","At diagnosis: anemia 80% (usually macrocytic), neutropenia 40%, thrombocytopenia 30%.","Rule out mimics: B12/folate, drugs, infection (HIV, sepsis), liver disease, leukemia/lymphoma.","Diagnosis by marrow aspirate (morphology, flow for blasts, cytogenetics) + core biopsy; marrow usually hypercellular.","Dysplasia: pseudo-Pelger-Huët/hypogranular neutrophils, ring sideroblasts, micromegakaryocytes.","IPSS: marrow blasts, cytogenetics, number of cytopenias.","Lower risk: transfusion (sole therapy in 40%), EPO ± G-CSF, chelation (>20 units; ferritin >1000), lenalidomide for del(5q).","Higher risk: azacitidine/decitabine, AML-type chemo, stem cell transplant (fit, ≤70) = only cure."],
cards:[["Define MDS.","Clonal hematopoietic stem cell malignancies with ineffective hematopoiesis, peripheral cytopenias and risk of AML."],["Why are blood counts low when the MDS marrow is full?","Ineffective hematopoiesis: cells fail to mature and die in the marrow."],["Median age at MDS diagnosis?","65–70 years."],["Known causes of secondary MDS?","Prior chemotherapy, radiation, environmental toxins."],["Most common cytopenia in MDS and its usual MCV?","Anemia (80%), usually macrocytic."],["Percent with neutropenia and thrombocytopenia at diagnosis?","About 40% and 30%."],["Name four MDS mimics.","B12/folate deficiency, drug toxicity, severe infection (HIV), liver disease, other marrow malignancy."],["What do flow cytometry and cytogenetics add in MDS?","Flow counts blasts; cytogenetics confirms the clone and gives prognosis."],["Classic dysplastic neutrophil in MDS?","Pseudo-Pelger-Huët cell (bilobed, hypogranular)."],["Three IPSS components?","Marrow blast %, cytogenetic abnormalities, number of cytopenias."],["Proportion of MDS patients for whom transfusion is the only therapy?","About 40%."],["When to suspect transfusional iron overload?","After more than 20 units of red cells."],["When to start iron chelation in MDS?","Transfusion-dependent with iron-related organ damage or ferritin >1000 µg/L."],["Two chelators named in the MDS notes?","Deferoxamine (Desferal, injection) and deferasirox (Exjade, oral)."],["Growth factors used in lower-risk MDS?","EPO ± G-CSF."],["Drug for MDS with isolated del(5q)?","Lenalidomide (Revlimid), oral."],["Typical patient with del(5q) MDS?","Woman ~65 with macrocytic anemia and normal/high platelets; ~12-year survival."],["Hypomethylating agents for higher-risk MDS?","Azacitidine and decitabine."],["Only potentially curative treatment for MDS?","Hematopoietic stem cell transplant (fit patients, generally up to 70)."]]}
]},
{name:"4 · Treating anemia", lectures:[
{id:"w9-pharm", title:"Pharmacological Treatment of Anemias", who:"Dr. Cyrus C. Hsia", y:3, mins:9,
big:"Replace what the marrow is missing (iron, B12, folate or the EPO signal), always find and fix the cause, and transfuse only for brisk bleeding, symptoms or very low hemoglobin.",
los:["List treatment options for iron deficiency anemia","List changes seen in peripheral blood and bone marrow after receiving iron treatment","List side effects of various iron supplements","List indications for erythropoietin (EPO) therapy and the side effects related to treatment","Describe laboratory changes related to vitamin B12 and folate deficiencies","Describe the management of vitamin B12 and folate deficiencies"],
secs:[
{t:"Options, and when to transfuse", lo:[1], y:"H", h:`
<p class="why">Every anemia plan has two parts: fix the cause and replace what's missing. Transfusion is a bridge, not a cure.</p>
<p>Anemia means less oxygen delivery (98% of O₂ travels on hemoglobin): <b>dyspnea on exertion, fatigue, dizziness, palpitations</b>; signs are <b>pallor and tachycardia</b> (the heart raises output to compensate).</p>
<div class="cmp"><div><h5>Non-pharmacologic</h5><ul><li><span class="k">Identify and manage the underlying cause</span> (e.g. stop the bleeding)</li><li>Transfusion support</li></ul></div><div><h5>Pharmacologic</h5><ul><li>Iron (oral or IV)</li><li>Vitamin B12 (oral or IM)</li><li>Folate (oral)</li><li>Erythropoietin (SC or IV)</li></ul></div></div>
<p><b>Transfuse red cells when:</b> blood loss is brisk or expected to be significant; anemia is <span class="k">symptomatic</span> (hemodynamic instability, cardiorespiratory symptoms); or anemia is <span class="k">profound but asymptomatic (usually Hb &lt;70 g/L)</span>.</p>
<p><b>Draw diagnostic bloodwork before transfusing</b>: donor cells change results such as RBC folate and the hemoglobinopathy work-up.</p>
`},
{t:"Iron physiology that guides treatment", lo:[1], y:"M", h:`
<p class="why">Explains why oral iron takes months, and why some patients need IV iron.</p>
<ul><li><b>Total body iron</b> 2–5 g (about 40 mg/kg in women, 50 mg/kg in men): <b>2/3 in hemoglobin</b>, 1/3 in storage.</li>
<li>The body regulates iron only by <b>absorption</b>. Normal loss is small: <span class="k">about 1 mg/day in men, 2 mg/day in menstruating women</span>.</li>
<li>Diet gives 10–15 mg/day, about <b>10% absorbed</b> (≈1 mg/day, matching losses), mainly in the <span class="k">duodenum and proximal jejunum</span>.</li>
<li>Needs rise with menstruation (1–2 mg/day), <b>pregnancy (3–4 mg/day)</b>, rapid growth and blood loss.</li></ul>
<table class="tbl"><tr><th>Helps absorption</th><th>Hurts absorption</th></tr>
<tr><td>Heme iron from meat (absorbed intact; best bioavailability), then organic iron, then inorganic salts. Stomach acid and <b>vitamin C</b> (iron must be ferrous, Fe²⁺)</td><td>Phytates bind non-heme iron; chelators</td></tr></table>
`},
{t:"Oral and IV iron", lo:[1,2,3], y:"H", h:`
<p class="why">You will prescribe oral iron often. Know the preparations, what to expect and when, and the side effects.</p>
<table class="tbl"><tr><th>Oral preparation</th><th>Tablet (mg)</th><th>Elemental iron (mg)</th></tr>
<tr><td>Ferrous gluconate</td><td>300–325</td><td>30–36</td></tr>
<tr><td>Ferrous sulfate</td><td>300–325</td><td>60–66</td></tr>
<tr><td>Ferrous fumarate</td><td>300</td><td>90–100</td></tr>
<tr><td>Iron polysaccharide (Niferex, Feramax)</td><td>150</td><td>150</td></tr>
<tr><td>Heme iron polypeptide (Proferrin)</td><td>11</td><td>11 (heme iron)</td></tr></table>
<p>About 50–100 mg of iron is incorporated into hemoglobin per day. <span class="k">Avoid sustained-release or enteric-coated iron</span> (it passes the duodenum before dissolving).</p>
<p><b>Side effects:</b> <span class="k">common and dose-related, mostly GI</span>: nausea, epigastric pain, constipation or diarrhea. <span class="k">Overdose is acutely toxic and can be lethal</span>, especially in children: keep it in childproof containers.</p>
<p><b>IV iron</b> when the patient can't tolerate oral iron, can't absorb it, or is losing more than oral iron can replace.</p>
<p><b>What happens after iron starts (PB and marrow changes):</b></p>
<ol class="steps"><li>Marrow red cell precursors take up the iron for erythropoiesis</li>
<li><span class="k">Reticulocytosis in 5–7 days</span> (about 1 week)</li>
<li>Hb rises over <b>2–4 weeks</b>; MCV improves and the film returns toward normal</li>
<li>Anemia corrected by up to <b>3 months</b></li>
<li>Stores (ferritin) refill last: keep treating <span class="k">3–6 months after Hb normalises</span></li></ol>
<p><span class="k">Always look for the underlying cause and correct it.</span></p>
`},
{t:"B12 and folate: absorption and the key distinction", lo:[5], y:"H", h:`
<p class="why">Folate can fix the anemia of B12 deficiency while the nerve damage keeps progressing. That is why you must know which one is missing.</p>
<p>Both are needed for DNA synthesis, so rapidly dividing cells suffer: marrow makes <b>megaloblasts</b> (big precursors with open-chromatin nuclei and mature cytoplasm) and the GI epithelium thins. Film: <span class="k">hypersegmented neutrophils and oval macrocytes</span>.</p>
<table class="tbl"><tr><th></th><th>Vitamin B12 (cobalamin)</th><th>Folate</th></tr>
<tr><td>Source</td><td>Made only by bacteria; eaten in meat, fish, eggs, dairy</td><td>Green leafy vegetables, yeast, animal tissue</td></tr>
<tr><td>Daily need</td><td>About 2–5 µg</td><td>At least 50 µg</td></tr>
<tr><td>Liver stores</td><td>2–5 mg: lasts <span class="k">3–5 years</span></td><td>10–12 mg: lasts only <span class="k">3–4 months</span></td></tr>
<tr><td>Absorption</td><td>Acid frees B12 from food → binds R protein → pancreatic enzymes free it in the duodenum → binds <b>intrinsic factor</b> (from parietal cells) → absorbed in the <span class="k">terminal ileum</span>. 1–5% also crosses the whole gut by passive diffusion (why high-dose oral B12 can work)</td><td>Polyglutamates converted to monoglutamates at the <b>jejunal</b> brush border, then carried as methyl-THF</td></tr>
<tr><td>Deficiency effects</td><td>Megaloblastic anemia <b>+ neurologic damage</b>: peripheral neuropathy, posterior column demyelination (glove-stocking numbness, ↓ vibration and position sense), memory loss. <span class="k">Can be irreversible</span>, and can occur without anemia</td><td>Megaloblastic anemia only; <b>neural tube defects</b> in the fetus</td></tr></table>
<p><span class="k">Folic acid corrects the megaloblastic anemia of B12 deficiency but not the neurologic damage</span>, so separate B12 from folate deficiency before treating.</p>
<p class="small">The slides give B12 and folate daily requirements in mg (and folate diet as 200–250 mg); these are microgram (µg) amounts, as slide 29 shows for B12 (requirement 2–5 µg/day, intake 3–30 µg/day). The macrocytic lecture says megaloblasts stall at G2→M; this lecture says S phase. Either way, DNA synthesis is the bottleneck.</p>
`},
{t:"Replacing B12 and folate", lo:[6], y:"H", h:`
<p class="why">Doses and routes, and what response to expect.</p>
<table class="tbl"><tr><th></th><th>Vitamin B12</th><th>Folic acid</th></tr>
<tr><td>Route</td><td><span class="k">Parenteral (IM) needed for malabsorption</span> (e.g. pernicious anemia); high-dose oral may also work</td><td>Oral</td></tr>
<tr><td>Dose</td><td><span class="k">Cobalamin 100 mcg (up to 1000 mcg) IM daily for 1–2 weeks, then monthly for life</span>; or oral 1000–1200 mcg daily</td><td>Deficiency: <span class="k">1–5 mg/day</span>. Neural tube defect prevention: <span class="k">0.4 mg/day</span></td></tr>
<tr><td>Response</td><td>Blood response fast (<span class="k">within 48 h</span>); neurologic recovery slower</td><td>-</td></tr>
<tr><td>Also give when</td><td>-</td><td>Rapid red cell turnover, e.g. autoimmune hemolytic anemia</td></tr></table>
<p><span class="k">Always look for the underlying cause and correct it.</span></p>
`},
{t:"Erythropoietin", lo:[4], y:"H", h:`
<p class="why">The anemia of kidney disease is an EPO-deficiency state, and EPO is the treatment.</p>
<ul><li>The main regulator of red cell production. Made in the <span class="k">kidney (90%)</span>, a little in the liver, in response to <b>tissue hypoxia</b>. It acts specifically on erythroid progenitors to make them multiply and mature.</li>
<li>Normally EPO and Hb move in opposite directions: anemia → more EPO. Injected EPO raises Hb.</li></ul>
<table class="tbl"><tr><th>Indications</th><th>Toxicity</th></tr>
<tr><td><span class="k">Chronic renal failure</span> (EPO deficient)<br>Anemia in AIDS patients on antivirals<br>Chemotherapy-associated anemia<br>Before surgery, to avoid transfusion<br>MDS, to reduce transfusion needs</td><td>Few side effects, unlikely if <span class="k">Hb kept &lt;120 g/L</span><br><span class="k">Hypertension and thrombosis</span>, from a rapid rise in Hb</td></tr></table>
<p>Given subcutaneously or IV.</p>
`}
],
rr:["Treat anemia = fix the cause + replace iron/B12/folate/EPO; transfuse for brisk bleeding, symptoms, or asymptomatic Hb <70 g/L. Draw labs before transfusing.","Iron loss ~1 mg/day (men), 2 mg/day (menstruating); 10% of dietary iron absorbed in duodenum/proximal jejunum; pregnancy needs 3–4 mg/day.","Oral iron: ferrous gluconate 30–36, sulfate 60–66, fumarate 90–100 mg elemental. Avoid enteric-coated/sustained-release.","Iron SE: dose-related GI upset; overdose can kill children. IV iron if intolerant, malabsorbing, or losses exceed oral.","After iron: retics 5–7 days → Hb up 2–4 weeks → corrected by 3 months → continue 3–6 months to refill stores.","B12 stores last 3–5 y, folate 3–4 months. B12 needs intrinsic factor, absorbed in terminal ileum.","B12 deficiency = anemia + neuro (can be irreversible, can occur without anemia). Folate corrects the anemia but not the neuro damage.","B12: 100–1000 mcg IM daily 1–2 wk then monthly for life (or 1000–1200 mcg PO daily); blood response <48 h. Folate 1–5 mg/day; 0.4 mg/day for NTD prevention.","EPO (90% kidney): renal failure, chemo, AIDS, pre-op, MDS. Side effects HTN, thrombosis; keep Hb <120 g/L."],
cards:[["Transfusion threshold for asymptomatic profound anemia on the slide?","Usually Hb <70 g/L."],["Why draw blood before transfusing?","Donor cells alter tests such as RBC folate and the hemoglobinopathy work-up."],["Daily iron loss in men vs menstruating women?","About 1 mg/day vs 2 mg/day."],["Where is dietary iron absorbed, and what fraction?","Duodenum and proximal jejunum; about 10%."],["Iron need in pregnancy?","3–4 mg/day."],["Which oral iron salt has the most elemental iron per tablet?","Ferrous fumarate (90–100 mg)."],["Elemental iron in ferrous sulfate 300 mg?","About 60–66 mg."],["Why avoid enteric-coated iron?","It dissolves past the duodenum, where iron is absorbed."],["Main side effects of oral iron?","Dose-related GI upset: nausea, epigastric pain, constipation or diarrhea."],["Danger of iron in the home?","Overdose is acutely toxic and can be lethal (childproof containers)."],["Indications for IV iron?","Can't tolerate oral iron, can't absorb it, or losses exceed what oral iron can replace."],["First sign of response to iron, and when?","Reticulocytosis in 5–7 days."],["How long to continue iron after Hb normalises?","3–6 months, to replenish stores."],["How long do B12 stores last? Folate?","B12: 3–5 years. Folate: 3–4 months."],["Where is B12 absorbed and what does it need?","Terminal ileum; needs intrinsic factor from parietal cells."],["Which deficiency causes neurologic damage?","B12 (peripheral neuropathy, posterior column demyelination, memory loss)."],["Danger of giving folate alone in B12 deficiency?","Anemia corrects but neurologic damage continues."],["B12 replacement for pernicious anemia?","Cobalamin 100–1000 mcg IM daily for 1–2 weeks, then monthly for life."],["Can oral B12 work in malabsorption?","Yes, in large doses (1000–1200 mcg daily) via passive diffusion."],["How quickly does the blood respond to B12?","Within 48 hours (neurologic recovery is slower)."],["Folic acid dose for deficiency? For neural tube defect prevention?","1–5 mg/day; 0.4 mg/day."],["Where is EPO made?","Kidney (90%), small amount in the liver."],["Five indications for EPO?","Chronic renal failure, AIDS on antivirals, chemotherapy anemia, pre-op to avoid transfusion, MDS."],["Side effects of EPO and how to limit them?","Hypertension and thrombosis; keep Hb under 120 g/L."]]}
]}
]});

/* ============ WEEK 10 — HEMOSTASIS, BLEEDING & CLOTS ============ */
BK.weeks.push({
n:10, title:"Hemostasis, Bleeding & Clots",
blurb:"How a clot forms and dissolves, how to work up and treat the bleeding patient, how to diagnose and treat a clot, and how to read the trials behind it.",
groups:[
{name:"1 · How blood clots", lectures:[
{id:"w10-hemostasis", title:"Introduction to Hemostasis and Platelet Function", who:"Dr. Alejandro Lazo-Langner", y:3, mins:11,
big:"Hemostasis is a balance: platelets plug the hole (primary), coagulation factors build a fibrin mesh on top (secondary), natural anticoagulants keep it local, and plasmin removes it. Every bleeding or clotting disorder, and every antithrombotic drug, pushes on one part of that balance.",
los:["Identify the changes in the hemostatic system that may lead to hemorrhagic complications","Identify the changes in the hemostatic system that may lead to thrombotic complications","Describe the mechanism of action of anticoagulant and thrombolytic drugs","Compare and contrast the intrinsic and extrinsic pathways in the classic coagulation cascade","Describe the structure of platelets","List the physiologic steps and key regulators of platelet activation","Describe the physiological targets of antiplatelet agents","List and describe defects in platelet function leading to hemorrhagic disorders","Summarize the management of patients with disorders of platelet function"],
secs:[
{t:"The four steps of hemostasis", lo:[1,2], y:"H", h:`
<p class="why">Every later lecture sorts bleeding into "platelet plug problem" or "fibrin clot problem". This is where those two words come from.</p>
<p>Normal hemostasis keeps blood fluid inside healthy vessels but makes a fast, <b>local</b> plug where a vessel is injured. It needs three players: the <b>endothelium</b>, <b>platelets</b> and the <b>coagulation proteins</b>.</p>
<ol class="steps">
<li><b>Vasoconstriction</b> of the arteriole: reflex and neurogenic, boosted by endothelin. It is <span class="k">transient</span>: bleeding would restart if platelets and coagulation didn't take over.</li>
<li><b>Primary hemostasis</b>: injury exposes the subendothelial matrix, especially <b>collagen</b>, which is highly thrombogenic. Platelets stick, change shape, release their granules and clump into a <span class="k">platelet plug</span>.</li>
<li><b>Secondary hemostasis</b>: <span class="k">tissue factor</span> exposed at the injury starts the coagulation cascade, which generates <b>thrombin</b>. Thrombin recruits more platelets and turns fibrinogen into <span class="k">fibrin</span>.</li>
<li><b>Permanent plug</b>: polymerised fibrin plus aggregated platelets. Counter-regulatory mechanisms keep the plug at the site of injury.</li></ol>
<p class="small">The full process runs as a continuum: initiation → propagation → termination → removal of the clot (fibrinolysis) → repair of the vessel.</p>
`},
{t:"Platelets: numbers and structure", lo:[5], y:"M", h:`
<p class="why">Platelet structure explains the tests and drugs: the surface glycoproteins are what antiplatelet drugs and inherited disorders hit, and the granules are what gets released.</p>
<ul><li>Normal count <span class="k">150–400 × 10⁹/L</span>; about 2.5 µm across and ~7 fL (about 1/12 the size of a red cell).</li>
<li>Live <span class="k">up to 10 days</span> in the circulation. About 70% circulate and 30% sit in the spleen; old platelets are removed in the spleen.</li>
<li>Made in the marrow as cytoplasmic fragments budding off <b>megakaryocytes</b>, so they never have a nucleus. Production is driven mainly by <b>thrombopoietin</b>, made in the liver.</li></ul>
<table class="tbl"><tr><th>Zone</th><th>What's there</th><th>Why it matters</th></tr>
<tr><td>Peripheral zone</td><td>Surface membrane rich in <b>glycoproteins</b>; phospholipids; open canalicular system</td><td>Glycoproteins do adhesion and aggregation. Phospholipids are the source of arachidonic acid → thromboxane A2. Canals move substances in and out fast.</td></tr>
<tr><td>Sol-gel zone</td><td>Cytoskeleton</td><td>Keeps the disc shape and lets it change shape when activated</td></tr>
<tr><td>Organelle zone</td><td>Mitochondria, lysosomes, <b>granules</b></td><td><b>Alpha granules</b>: adhesive proteins: fibrinogen, <span class="k">vWF</span>, factors V, VIII, XI, XIII, HMWK, PAI-1. <b>Dense (delta) granules</b>: ADP, ATP, calcium, serotonin, histamine, epinephrine.</td></tr>
<tr><td>Membrane system</td><td>Calcium store; prostaglandin-synthesis enzymes</td><td>Calcium is needed for activation and clotting</td></tr></table>
`},
{t:"How platelets work: adhesion, activation, aggregation", lo:[6], y:"H", h:`
<p class="why">Know which receptor does which step. Exams link a receptor to its ligand, its drug and its inherited disorder.</p>
<table class="tbl"><tr><th>Step</th><th>What happens</th></tr>
<tr><td><b>Adhesion</b></td><td>Exposed collagen is bound by <b>von Willebrand factor</b> (vWF). The collagen–vWF complex binds the platelet's <span class="k">GP Ib/IX(/V)</span> receptor.</td></tr>
<tr><td><b>Activation</b> (contraction + secretion)</td><td>The platelet changes from a disc to a spiky sphere. Calcium floods in and the granules are released explosively (ADP, TxA2 and the rest recruit more platelets). The membrane "flips", putting negatively charged <b>phosphatidylserine</b> on the outside: this is the <span class="k">procoagulant surface</span> on which the coagulation complexes assemble.</td></tr>
<tr><td><b>Aggregation</b></td><td>Platelets stick to each other through <span class="k">GP IIb/IIIa</span>, which grabs fibrinogen (and vWF) as a bridge between platelets.</td></tr></table>
<p><b>Thromboxane A2</b> is the platelet's main amplifier:</p>
<p class="flow">Membrane phospholipid → arachidonic acid → (<b>cyclooxygenase</b>) → endoperoxides → (thromboxane synthase) → <b>TxA2</b> → aggregation, vasoconstriction, ↑ cytosolic calcium</p>
<p>The vessel wall makes the opposite signal, <b>prostacyclin (PGI2)</b>: it dilates vessels and inhibits aggregation. Both TxA2 and PGI2 need cyclooxygenase.</p>
<p class="small">Main activators and their receptors (recognise): thrombin → PAR1/PAR4; ADP → P2Y12; TxA2 → its own receptor; collagen/vWF → GP Ib-IX-V. These converge on calcium release, shape change, secretion and IIb/IIIa activation.</p>
`},
{t:"Antiplatelet drugs and platelet function disorders", lo:[7,8,9], y:"H", h:`
<p class="why">One drug, one target, and the matching inherited disease "knocks out" the same step.</p>
<table class="tbl"><tr><th>Step blocked</th><th>Drug</th><th>Inherited disorder with the same defect</th></tr>
<tr><td>Cyclooxygenase → no TxA2</td><td><span class="k">Aspirin (ASA)</span>: irreversibly inhibits COX for the life of the platelet</td><td>–</td></tr>
<tr><td>ADP receptor (P2Y12)</td><td><span class="k">Clopidogrel</span></td><td>–</td></tr>
<tr><td>GP IIb/IIIa (aggregation)</td><td><span class="k">Abciximab</span> (antibody fragment)</td><td><b>Glanzmann thrombasthenia</b></td></tr>
<tr><td>GP Ib/IX/V (adhesion)</td><td>–</td><td><b>Bernard-Soulier syndrome</b></td></tr>
<tr><td>Alpha granules</td><td>–</td><td><b>Gray platelet syndrome</b></td></tr></table>
<p>Inherited platelet function disorders are <b>uncommon</b> and all cause a <b>mucocutaneous bleeding tendency</b>. Acquired dysfunction (antiplatelet drugs, kidney failure/uremia) is far more common.</p>
<p><b>Assessing platelets</b>: the platelet count (often doesn't correlate with bleeding, but gives clues); <b>platelet function testing</b> in vitro (aggregation in response to ADP, collagen, epinephrine), used only in specialised work-ups; and the bleeding time (a standard forearm cut, timed), which the notes say is mainly used for von Willebrand disease.</p>
<p><b>Management</b> (pulled together from this week): avoid antiplatelet drugs; <b>DDAVP</b> before surgery in inherited platelet dysfunction; <b>tranexamic acid</b> for mucosal bleeding; platelet transfusion for major bleeding. See Approach to Coagulopathy in Adults and in Pediatrics.</p>
<p class="small">The bleeding time is rarely used in current practice; it appears here because it is in the lecture notes.</p>
`},
{t:"Coagulation factors and the classic cascade", lo:[4], y:"H", h:`
<p class="why">The cascade is how you read a PT and an aPTT. Learn which factors sit in which arm.</p>
<ul><li>Most factors are made in the <b>liver</b>, circulate as inactive enzymes (zymogens, mostly serine proteases) and are named by Roman numerals; "a" = activated (VIIa).</li>
<li><b>V and VIII</b> are not enzymes: once activated they are <span class="k">cofactors</span> that speed up the enzyme next to them.</li>
<li><span class="k">Vitamin K–dependent: II, VII, IX, X, and proteins C and S</span>.</li>
<li>Every complex assembles on a <b>phospholipid surface with calcium</b> (Ca + PL on the diagram): normally the activated platelet, so clotting doesn't happen in free-flowing blood.</li></ul>
<table class="tbl"><tr><th></th><th>Extrinsic pathway</th><th>Intrinsic pathway</th></tr>
<tr><td>Started by</td><td><b>Tissue factor</b> (on subendothelial cells and damaged endothelium) binding VIIa</td><td>Contact system: XII, prekallikrein, HMWK; and thrombin activating XI directly</td></tr>
<tr><td>Factors</td><td><span class="k">VII</span></td><td><span class="k">XII, XI, IX, VIII</span></td></tr>
<tr><td>Its "Xase" (activates X)</td><td>Extrinsic Xase = TF + VIIa</td><td>Intrinsic Xase = IXa + VIIIa</td></tr>
<tr><td>Lab test</td><td>PT / INR</td><td>aPTT</td></tr></table>
<p><b>Common pathway</b>: both Xases make <b>Xa</b>. Xa + Va (+ Ca, PL) = the <b>prothrombinase</b> complex, which turns prothrombin (II) into thrombin (IIa). Thrombin cuts fibrinogen (I) into fibrin monomers, and <span class="k"><b>XIIIa</b> cross-links them into a stable fibrin polymer</span>.</p>
<p class="flow">X → Xa (+Va) → prothrombin → thrombin → fibrinogen → fibrin → (XIIIa) cross-linked fibrin</p>
<p><b>The cascade isn't really a cascade.</b> In the body, TF–VIIa makes a small burst of thrombin (initiation). That thrombin activates V, VIII, XI and platelets (amplification), and the big thrombin burst then comes from the intrinsic Xase on the platelet surface (propagation). That's <b>why hemophiliacs bleed</b> even though their extrinsic pathway is intact: TF–VIIa is quickly shut off by TFPI, so sustained thrombin generation depends on IXa/VIIIa.</p>
`},
{t:"The brakes: natural anticoagulants", lo:[2,3], y:"H", h:`
<p class="why">Losing a brake causes clots (inherited thrombophilias), and the main injectable anticoagulant (heparin) works by boosting one of these brakes.</p>
<table class="tbl"><tr><th>Brake</th><th>What it blocks</th><th>Stage it stops</th></tr>
<tr><td><span class="k">TFPI</span> (tissue factor pathway inhibitor)</td><td>The extrinsic Xase (TF–VIIa)</td><td>Initiation</td></tr>
<tr><td><span class="k">Protein C + protein S</span></td><td>Thrombin bound to <b>thrombomodulin</b> on endothelium activates protein C; activated protein C, with its cofactor protein S, destroys <b>Va and VIIIa</b></td><td>Amplification (no more thrombin made)</td></tr>
<tr><td><span class="k">Antithrombin</span> (formerly ATIII)</td><td>Mainly <b>thrombin (IIa)</b>, also Xa, IXa, XIa, XIIa. Speeded up by heparan sulfate on endothelium</td><td>Thrombin already made</td></tr></table>
<p>Heparins act by binding antithrombin and accelerating it, and warfarin also lowers proteins C and S (see Pharmacology and Reversal of Anticoagulants). Inherited deficiency of protein C, protein S or antithrombin causes venous thrombosis (see Management of VTE).</p>
`},
{t:"Fibrinolysis: removing the clot", lo:[3], y:"H", h:`
<p class="why">This system produces D-dimer, the test you'll order for every suspected DVT or PE, and it is what thrombolytic and antifibrinolytic drugs target.</p>
<p class="flow">Plasminogen → (<b>tPA</b>, also uPA) → <b>plasmin</b> → cuts cross-linked fibrin → fibrin degradation products, including <b>D-dimer</b></p>
<ul><li><span class="k">tPA</span> (tissue plasminogen activator) works best on fibrin: plasminogen and tPA both bind to lysine sites on fibrin, so plasmin is made right on the clot.</li>
<li><span class="k">D-dimer</span> is the fragment left when plasmin breaks fibrin that XIIIa has cross-linked. It means a clot was formed and broken down somewhere.</li>
<li>Three regulators: <b>PAI-1</b> inhibits tPA; <b>α2-antiplasmin</b> binds and inactivates plasmin; <b>TAFI</b> (thrombin-activatable fibrinolysis inhibitor) protects fibrin from plasmin.</li></ul>
<p><b>Drugs</b>: thrombolytics are plasminogen activators (recombinant tPA), used to dissolve a dangerous clot. <b>Tranexamic acid</b> does the reverse: it blocks the lysine binding of plasminogen, so the clot is protected (used in massive bleeding, mucosal bleeding).</p>
`},
{t:"Why we need to know this: bleeding vs clotting", lo:[1,2], y:"H", h:`
<p class="why">This map links the physiology to every disease in the rest of the week.</p>
<div class="cmp"><div><h5>Bleeding disorders</h5><ul><li><b>Acquired</b>: <span class="k">vitamin K deficiency, liver disease, DIC</span>, anticoagulants, antiplatelets, thrombocytopenia</li><li><b>Congenital</b>: von Willebrand disease, hemophilia, dysfibrinogenemia, platelet function defects</li></ul></div>
<div><h5>Thrombotic disorders</h5><ul><li><b>Acquired</b>: surgery/immobility, pregnancy/puerperium, cancer, hormone therapy, obesity, smoking, <span class="k">antiphospholipid antibodies</span></li><li><b>Inherited</b>: <span class="k">factor V Leiden</span>, prothrombin gene variant, antithrombin, protein C or protein S deficiency</li></ul></div></div>
<p>Too little of a procoagulant (or too much brake or fibrinolysis) → bleeding. Too little brake (or too much procoagulant) → thrombosis.</p>
`}
],
rr:["4 steps: transient vasoconstriction → platelet plug (primary) → tissue factor starts coagulation, thrombin makes fibrin (secondary) → permanent plug kept local by counter-regulation.","Platelets: 150–400 × 10⁹/L, ~10-day life, 30% in spleen, from megakaryocytes (TPO from liver), no nucleus. Alpha granules = fibrinogen, vWF, V, VIII; dense granules = ADP, Ca, serotonin.","Adhesion: collagen–vWF → GP Ib/IX/V. Aggregation: GP IIb/IIIa + fibrinogen. Activation flips phosphatidylserine out = procoagulant surface.","TxA2: arachidonic acid → COX → TxA2 (aggregation, vasoconstriction). Aspirin = COX; clopidogrel = P2Y12 (ADP); abciximab = IIb/IIIa.","Glanzmann = IIb/IIIa defect; Bernard-Soulier = Ib/IX/V; gray platelet = alpha granules. All mucocutaneous bleeding.","Extrinsic: TF + VII (PT/INR). Intrinsic: XII, XI, IX, VIII (aPTT). Common: X, V, II, fibrinogen → XIIIa cross-links. V and VIII are cofactors. Vit K: II, VII, IX, X, C, S.","Brakes: TFPI (TF–VIIa), protein C/S (Va, VIIIa), antithrombin (IIa, Xa…; heparin boosts it).","Fibrinolysis: tPA turns plasminogen → plasmin → D-dimer. Inhibitors PAI-1, α2-antiplasmin, TAFI. Tranexamic acid blocks it."],
cards:[["Three components of hemostasis?","Endothelium, platelets, coagulation proteins."],["What is primary vs secondary hemostasis?","Primary = platelet plug. Secondary = coagulation cascade making a fibrin clot."],["Normal platelet count and lifespan?","150–400 × 10⁹/L; up to 10 days."],["What fraction of platelets sits in the spleen?","About 30%."],["Main hormone driving platelet production, and where it's made?","Thrombopoietin, mainly in the liver."],["Contents of alpha granules?","Fibrinogen, vWF, factors V, VIII, XI, XIII, HMWK, PAI-1."],["Contents of dense (delta) granules?","ADP, ATP, calcium, serotonin, histamine, epinephrine."],["Platelet receptor for collagen-bound vWF (adhesion)?","GP Ib/IX/V"],["Platelet receptor for aggregation, and its bridge molecule?","GP IIb/IIIa, using fibrinogen (and vWF)."],["Enzyme aspirin inhibits?","Cyclooxygenase (irreversibly), so no thromboxane A2."],["Target of clopidogrel? Of abciximab?","Clopidogrel: P2Y12 ADP receptor. Abciximab: GP IIb/IIIa."],["Glanzmann thrombasthenia vs Bernard-Soulier?","Glanzmann = GP IIb/IIIa defect (aggregation). Bernard-Soulier = GP Ib/IX/V defect (adhesion)."],["Two effects of thromboxane A2 vs prostacyclin?","TxA2: platelet aggregation + vasoconstriction. PGI2: inhibits aggregation + vasodilation."],["Which coagulation factors are cofactors rather than enzymes?","V and VIII"],["Vitamin K–dependent proteins?","Factors II, VII, IX, X and proteins C and S."],["Factors in the intrinsic pathway?","XII, XI, IX, VIII"],["What is the prothrombinase complex?","Xa + Va on phospholipid with calcium; converts prothrombin to thrombin."],["Which factor cross-links fibrin?","Factor XIIIa"],["Why do hemophiliacs bleed if the extrinsic pathway is intact?","TF–VIIa is quickly shut off by TFPI; sustained thrombin generation needs IXa/VIIIa (intrinsic Xase) on platelets."],["What does activated protein C (with protein S) inactivate?","Factors Va and VIIIa."],["Main targets of antithrombin?","Thrombin (IIa) mainly, also Xa, IXa, XIa, XIIa."],["What does TFPI inhibit?","The TF–VIIa complex (extrinsic Xase)."],["Enzyme that converts plasminogen to plasmin?","Tissue plasminogen activator (tPA); also uPA."],["What is D-dimer?","A breakdown product of cross-linked fibrin made by plasmin."],["Three inhibitors of fibrinolysis?","PAI-1 (inhibits tPA), α2-antiplasmin (inhibits plasmin), TAFI."]]}
]},
{name:"2 · The bleeding patient", lectures:[
{id:"w10-massive", title:"Approach to the Massively Bleeding Patient (Online Lab)", who:"Drs. Ziad Solh, Ian Chin-Yee, Cyrus Hsia & Nikhil Sangle", y:3, mins:12,
big:"Stabilise first, then stop the bleeding while replacing what's being lost: each blood product carries specific components, with its own storage, indications and risks, and a massive transfusion protocol delivers them fast while you reverse anticoagulants and fix the source.",
los:["Describe an approach to bleeding","List causes of primary and/or secondary hemostatic problems","List the coagulation factors in the intrinsic, extrinsic and common pathways in the classic coagulation cascade","List two ways a massive transfusion protocol (MTP) is guided","Describe the elements of informed consent","Describe blood group, antibody screen and crossmatch","List the indications for red cell, platelet and plasma transfusions","List the infectious and non-infectious risks of blood transfusions","Describe the contents and storage of blood and blood products"],
secs:[
{t:"Approach to bleeding", lo:[1,2,3], y:"H", h:`
<p class="why">A crashing patient gets ABCs before any work-up. The work-up comes third.</p>
<ol class="steps"><li><b>Stabilise</b>: Airway, Breathing, Circulation (blood volume). Get IV access.</li>
<li><b>Deal with the bleeding</b>: find and stop the source; keep up blood components (sometimes this comes first).</li>
<li><b>Work up the cause</b>.</li></ol>
<table class="tbl"><tr><th>Level</th><th>What it is</th><th>Needs</th></tr>
<tr><td><b>Primary</b> hemostasis</td><td>The platelet plug</td><td>Enough functioning platelets and an intact vessel wall</td></tr>
<tr><td><b>Secondary</b></td><td>The fibrin clot</td><td>Functioning clotting factors</td></tr>
<tr><td><b>Tertiary</b></td><td>Clot stabilisation</td><td>Cross-linking of fibrin strands (all you need to know)</td></tr></table>
<p><b>Characterise the bleed</b>: spontaneous or after injury (trauma or surgery suggests an anatomical bleed)? <span class="k">Superficial/mucosal → primary</span> problem; <span class="k">deep (muscle, joint, abdomen) → secondary</span>. Petechiae, purpura, bruising? Severity? Personal and family history (VWD, hemophilia A/B), medications (antiplatelets, anticoagulants), liver or kidney disease, DIC, vitamin K deficiency.</p>
<p><b>Initial labs</b>: CBC (platelet count) plus <b>INR and PTT</b>, which are not part of the CBC.</p>
<table class="tbl"><tr><th>Pathway</th><th>Factors</th><th>Test</th></tr>
<tr><td>Intrinsic</td><td>XII, XI, IX, VIII</td><td>aPTT</td></tr>
<tr><td>Extrinsic</td><td>VII</td><td>PT (INR)</td></tr>
<tr><td>Common</td><td>X, V, II, fibrinogen</td><td>Both</td></tr></table>
<p class="small">The lab's answer key writes "fibrinogen (factor II)"; fibrinogen is factor I and prothrombin is factor II.</p>
`},
{t:"Blood bank tests and informed consent", lo:[5,6], y:"H", h:`
<p class="why">Three tests and a signature stand between the order and the bag. You'll be asked to define each one.</p>
<table class="tbl"><tr><th>Test</th><th>What it does</th></tr>
<tr><td><b>Blood group</b></td><td>Determines the patient's <b>ABO</b> and <b>RhD</b> type, to choose the donor group. <span class="k">Group O RhD-negative red cells are the "universal donor"</span>.</td></tr>
<tr><td><b>Antibody screen</b></td><td>Looks for antibodies in the patient's plasma against red cell antigens (formed after <b>transfusion or pregnancy</b>). They can cause acute or delayed hemolysis, so units must be matched to them.</td></tr>
<tr><td><b>Crossmatch</b></td><td>Recipient–donor compatibility test: makes sure the <span class="k">patient's plasma doesn't agglutinate the donor red cells</span>.</td></tr></table>
<p><b>Informed consent</b> before any transfusion: <span class="k">written</span>, after explaining the <span class="k">alternatives, risks and benefits</span>, from a <b>capable</b> patient (understands the reason, alternatives, risks and benefits, and appreciates the consequences of their decision), and <b>documented</b>.</p>
<p class="flow">Is it indicated? → informed consent → group and screen + crossmatch → transfuse</p>
<p class="small">The blood bank makes sure the right product goes to the right patient; nursing makes sure of it again at the bedside.</p>
`},
{t:"Red cells, platelets and plasma", lo:[7,9], y:"H", h:`
<p class="why">Transfusion thresholds and storage facts are classic short-answer and MCQ material.</p>
<table class="tbl"><tr><th></th><th>Red cells (packed RBC)</th><th>Platelets</th><th>Plasma (FP / FFP)</th></tr>
<tr><td>Contents</td><td>~300 mL: 160 mL red cells, 30 mL plasma, 110 mL SAGM preservative. 57 ± 16 g Hb. <span class="k">1 unit raises Hb ~10 g/L</span></td><td>300–350 mL (10 mL/kg); 1 dose ≈ 350 × 10⁹ platelets: buffy-coat platelets from 4 units in 70 mL of male plasma</td><td>250–300 mL; all coagulation factors; 400–900 mg fibrinogen per unit</td></tr>
<tr><td>Storage</td><td><span class="k">4 °C, up to 42 days</span></td><td><span class="k">20–24 °C (room temp), constant slow mixing, up to 7 days</span></td><td><span class="k">−18 °C, up to 1 year</span>; thawing takes ~20 min</td></tr>
<tr><td>Transfuse when</td><td><b>Hb &lt;70 g/L</b> or symptomatic anemia; Hb 70–90 with cardiac ischemia risk; massive bleeding</td><td><b>&lt;10 × 10⁹/L</b>; bleeding; invasive surgery with &lt;50; neurosurgery with &lt;100; massive bleeding</td><td>Bleeding or surgery with liver disease, DIC or dilutional coagulopathy and <b>INR ≥1.8</b>; massive transfusion with INR ≥1.8 (or bleeding too fast to wait); single-factor deficiency with no concentrate; plasma exchange for TTP</td></tr>
<tr><td>Don't give</td><td>Refusal (document); not indicated</td><td>Refusal; not indicated; <span class="k">TTP and HIT</span> (fuels more thrombosis)</td><td>–</td></tr>
<tr><td>Alternatives</td><td>None good. If blood refused: EPO, iron, B12, folate</td><td>None good. In ITP: steroids, IVIg, TPO agonists</td><td>Factor concentrates where available</td></tr></table>
<p>In <b>ITP</b>, give platelets only for emergency bleeding with a count &lt;10. "Massive transfusion" for plasma = expecting <b>&gt;10 RBC units in 24 h</b>, or bleeding at more than 4 units per hour.</p>
<p class="small">Frozen plasma is frozen within 24 h of collection, fresh frozen plasma within 8 h; the course treats them as the same. Some centres with many MTP activations keep thawed plasma in the fridge so it's ready immediately.</p>
`},
{t:"Cryoprecipitate, fibrinogen concentrate and PCC", lo:[7,9], y:"H", h:`
<p class="why">These are the targeted products: fibrinogen when it's low, and PCC to reverse warfarin.</p>
<table class="tbl"><tr><th>Product</th><th>Contains</th><th>Storage</th><th>Use</th></tr>
<tr><td><b>Cryoprecipitate</b></td><td><span class="k">Fibrinogen, factor VIII, factor XIII, vWF</span>. ~10 mL per unit, usually 10 units pooled; ≥150 mg fibrinogen per unit, ~4 g per 10 units</td><td>−18 °C, 1 year</td><td>Replace fibrinogen (e.g. fibrinogen 0.8 g/L in a massive bleed)</td></tr>
<tr><td><b>Fibrinogen concentrate</b></td><td>Lyophilised fibrinogen, virus-inactivated, small volume</td><td>Room temp, up to 5 years</td><td>Bleeding in congenital fibrinogen deficiency; fibrinogen replacement</td></tr>
<tr><td><b>Prothrombin complex concentrate (PCC)</b> (Octaplex, Beriplex)</td><td><span class="k">Vitamin K–dependent factors II, VII, IX, X</span>, virus-inactivated</td><td>2–25 °C, up to 5 years</td><td><span class="k">Urgent warfarin reversal</span> or vitamin K deficiency with bleeding or an emergency procedure</td></tr></table>
<p>Always give <b>vitamin K (2–10 mg IV)</b> with PCC, because PCC wears off in hours and the INR rebounds unless the liver can make its own factors again.</p>
<p class="small">Plasma also replaces fibrinogen but the volume is too large for some patients.</p>
`},
{t:"Risks of transfusion", lo:[8], y:"H", h:`
<p class="why">"Name five infectious risks" is in the lab's own concept check.</p>
<p><b>Infectious</b> (donors are screened for all of these): <span class="k">HIV 1 and 2, hepatitis B and C, HTLV I and II, West Nile virus</span> (seasonal), syphilis, <span class="k">bacterial contamination</span>, Chagas disease (at-risk donors only).</p>
<table class="tbl"><tr><th>Approximate risk</th><th>Event</th></tr>
<tr><td>1 in 200,000</td><td>Death from bacterial sepsis per pool of platelets</td></tr>
<tr><td>1 in 250,000</td><td>Symptomatic bacterial sepsis per RBC unit</td></tr>
<tr><td>&lt;1 in 1,000,000</td><td>West Nile virus</td></tr>
<tr><td>1 in 7,500,000</td><td>Hepatitis B</td></tr>
<tr><td>1 in 13,000,000</td><td>Hepatitis C</td></tr>
<tr><td>1 in 21,000,000</td><td>HIV</td></tr></table>
<p class="small">Bacteria are the biggest infectious risk, worst with platelets because they're stored warm.</p>
<p><b>Non-infectious</b>, sorted by how they present:</p>
<table class="tbl"><tr><th>Presentation</th><th>Possible reactions</th></tr>
<tr><td>Fever</td><td>Bacterial sepsis/contamination, acute hemolytic reaction, febrile non-hemolytic reaction (FNHTR)</td></tr>
<tr><td>Dyspnea</td><td><span class="k">TRALI</span> (transfusion-related acute lung injury), <span class="k">TACO</span> (circulatory overload)</td></tr>
<tr><td>Urticaria / allergy</td><td>Minor allergic reaction (hives), anaphylaxis</td></tr>
<tr><td>Hypotension</td><td>Bradykinin-mediated hypotension</td></tr>
<tr><td>Hemolysis</td><td>Acute hemolytic reaction, delayed hemolytic reaction, hemolysis not due to alloantibodies</td></tr>
<tr><td>Cytopenias</td><td>Transfusion-associated GVHD, post-transfusion purpura, alloimmune thrombocytopenia or neutropenia</td></tr></table>
`},
{t:"The warfarin bleed and the massive transfusion protocol", lo:[1,4,7], y:"H", h:`
<p class="why">This case is the template for the vignette: anticoagulated, bleeding, hypotensive. Know the steps in order.</p>
<div class="case">74-year-old man on <b>warfarin</b> for atrial fibrillation, major rectal bleed, BP 90/54, HR 122. Hb 56 g/L, platelets 400, <b>INR 8.0</b>, PTT 29 s → a <b>secondary</b> hemostatic problem (warfarin lowers II, VII, IX, X).</div>
<ol class="steps"><li>ABCs, IV access, activate the <b>massive hemorrhage / transfusion protocol</b>; send CBC, INR, PTT, fibrinogen, group and screen, crossmatch.</li>
<li>Group unknown → <span class="k">group O red cells</span>: <b>O-negative for females &lt;45</b> (to avoid sensitising a future pregnancy and hemolytic disease of the fetus and newborn); O-positive for males and females &gt;45. Switch to group-specific once known.</li>
<li>Plasma: <span class="k">group AB plasma</span> until the group is known (A plasma is also an option).</li>
<li><b>Reverse warfarin</b>: <span class="k">PCC + vitamin K</span>.</li>
<li>Fix the source (surgery, endoscopy).</li></ol>
<p><b>MTP</b>: rapid transfusion of red cells, platelets and plasma (no whole blood in Canada), plus fixing whatever worsens bleeding, e.g. reversing anticoagulants. It is guided in <b>two ways</b>:</p>
<div class="cmp"><div><h5>1. Protocol-based</h5><ul><li>Fixed packs of red cells, platelets and plasma</li><li>Fastest: use <b>early</b>, while bleeding is rapid</li><li>Consider fibrinogen and <b>tranexamic acid</b> early</li></ul></div><div><h5>2. Lab test-based</h5><ul><li>INR, PTT, fibrinogen guide what's still needed</li><li>Use once bleeding <b>slows</b> (turnaround time matters)</li><li>Point-of-care viscoelastic tests (ROTEM, TEG) are faster</li></ul></div></div>
<p>Outcome: he got 24 RBC, 24 plasma, 6 platelet units, 10 cryo, 3000 units of PCC and 2 g tranexamic acid; bleeding stopped once the surgeon resected the bleeding colon.</p>
<p><b>On a DOAC instead?</b> Dabigatran (direct thrombin inhibitor) → <span class="k">idarucizumab</span> (monoclonal antibody, expensive, emergencies only). Apixaban (anti-Xa) → the lab says no good antidote: PCC has been used, and andexanet alfa was being studied.</p>
<p class="small">The anticoagulant pharmacology lecture lists andexanet as approved (ANNEXA trials) for reversing Xa inhibitors. Availability varies; PCC is the usual fallback.</p>
`}
],
rr:["Bleeding: ABCs first → stop the bleed and replace components → work up the cause. Mucosal = primary (platelets); deep = secondary (factors).","Group = ABO + RhD; antibody screen = alloantibodies (from transfusion/pregnancy); crossmatch = patient plasma vs donor cells. Consent: written, alternatives/risks/benefits, capable, documented.","RBC: 4 °C, 42 d, 1 unit ≈ +10 g/L; give if Hb <70 (70–90 with cardiac risk). Platelets: 20–24 °C with mixing, 7 d; give if <10, <50 for surgery, <100 neurosurgery; avoid in TTP and HIT.","Plasma: −18 °C, 1 y, thaw 20 min; give for bleeding/surgery with INR ≥1.8 (liver disease, DIC, massive transfusion), TTP exchange.","Cryo: fibrinogen, VIII, XIII, vWF (10 units ≈ 4 g fibrinogen). PCC: II, VII, IX, X → warfarin reversal, always with IV vitamin K.","Infectious risks: HIV, HBV, HCV, HTLV, West Nile, syphilis, bacteria (commonest, platelets), Chagas. Non-infectious: FNHTR, hemolysis, TRALI, TACO, allergy, TA-GVHD, PTP.","Unknown group: O red cells (O-neg if female <45), AB plasma. MTP guided by protocol (fast, early) or labs (INR/PTT/fibrinogen, ROTEM/TEG) + early TXA + source control.","Dabigatran → idarucizumab. Xa inhibitors → andexanet (or PCC)."],
cards:[["Three steps in the approach to a bleeding patient?","Stabilise (ABCs), deal with the bleeding, work up the cause."],["Mucosal bleeding suggests which hemostatic level? Deep bleeding?","Mucosal = primary (platelets/vessel). Deep (joints, muscle) = secondary (clotting factors)."],["What is the antibody screen?","Test for antibodies in patient plasma against red cell antigens (from prior transfusion or pregnancy)."],["What is a crossmatch?","Checks that patient plasma doesn't agglutinate the donor red cells."],["Elements of informed consent for transfusion?","Written; alternatives, risks and benefits explained; capable patient; documented."],["Red cell storage temperature and shelf life?","4 °C, up to 42 days."],["How much does one RBC unit raise Hb?","About 10 g/L."],["Hb threshold for red cell transfusion?","<70 g/L or symptomatic; 70–90 if at risk of cardiac ischemia; massive bleeding."],["Platelet storage?","20–24 °C with constant gentle mixing, up to 7 days."],["Platelet transfusion thresholds?","<10; bleeding; <50 for invasive surgery; <100 for neurosurgery."],["Two contraindications to platelet transfusion?","TTP and HIT (risk of more thrombosis)."],["Plasma storage and thaw time?","−18 °C up to 1 year; thawing takes about 20 minutes."],["INR threshold for plasma in bleeding liver disease or DIC?","INR ≥1.8"],["Contents of cryoprecipitate?","Fibrinogen, factor VIII, factor XIII, von Willebrand factor."],["Contents of PCC?","Vitamin K–dependent factors II, VII, IX, X."],["Why give vitamin K with PCC?","To prevent rebound coagulopathy when PCC wears off."],["Five infectious risks of transfusion?","Any of: HIV, hepatitis B, hepatitis C, HTLV, West Nile virus, syphilis, bacterial contamination, Chagas."],["Two causes of dyspnea after transfusion?","TRALI and TACO."],["Unknown blood group: which red cells for a 30-year-old woman?","O-negative (to prevent future hemolytic disease of the fetus and newborn)."],["Unknown blood group: which plasma?","AB plasma (A plasma also an option)."],["Two ways a massive transfusion protocol is guided?","Protocol-based (fixed ratios, fast, early) and lab test-based (INR, PTT, fibrinogen, ROTEM/TEG)."],["Best reversal for massive bleeding on warfarin?","PCC plus vitamin K."],["Antidote for dabigatran?","Idarucizumab"],["Antifibrinolytic given early in massive hemorrhage?","Tranexamic acid"]]},

{id:"w10-coagadult", title:"Approach to Coagulopathy in Adults", who:"Dr. Chai W. Phua", y:3, mins:11,
big:"The bleeding history decides whether to investigate; the type of bleeding says platelet versus factor problem; and the pattern of INR, aPTT, TT and fibrinogen (plus a mixing study) narrows the factor problem to a short list.",
los:["List and interpret critical clinical findings from the history and physical examination that differentiate disorders of hemostasis","Define the laboratory tests INR, aPTT and TT","List the coagulation factors analysed by INR, aPTT and TT","Discuss the differential diagnosis in adults with isolated or combined abnormalities of INR and aPTT"],
secs:[
{t:"The bleeding history: is this abnormal?", lo:[1], y:"H", h:`
<p class="why">Bleeding symptoms are common in healthy people. The history decides who needs a work-up, and a normal bleeding score is reassuring.</p>
<p>In healthy people: menorrhagia 17–44%, epistaxis 5–11%, gum bleeding 7–37%, post-partum bleeding 3–23%. So ask about details that make bleeding abnormal:</p>
<ul><li>Every surgical challenge, <b>including deliveries</b> and dental extractions; transfusions, iron deficiency, return to the OR</li>
<li>Menstrual history: pad changes more often than every 2 h on heavy days, large clots, flooding</li>
<li>Type (mucosal?), provoked vs spontaneous, <b>delayed bleeding (&gt;20 min after the injury)</b></li>
<li>Family history and inheritance pattern; comorbidities (renal failure, DIC, vitamin K deficiency); medications (antiplatelets, anticoagulants)</li></ul>
<p><b>Bleeding assessment tools (BATs)</b> such as the <span class="k">ISTH-BAT</span> (and the condensed MCMDM-1 VWD questionnaire) score symptoms to improve diagnostic accuracy, describe severity and help communication. A <span class="k">normal bleeding score essentially rules out a mild bleeding disorder</span> (sensitivity and negative predictive value ≈99%). ISTH-BAT normal is <b>&lt;6</b>.</p>
<p class="small">Limitations: they don't describe severe disorders well, can't capture change over time, usually need an expert to administer, and were mostly studied in English.</p>
<div class="case">32-year-old woman before hernia surgery: menorrhagia, post-partum bleed, bleeding after a dental extraction needing sutures, lifelong epistaxis affecting daily life, minor wounds bleeding &gt;20 min. ISTH-BAT = 8 → abnormal; investigate before surgery.</div>
<p>At first presentation <b>as adults</b>, the likely causes are: mild–moderate congenital disorders (VWD, hemophilia, platelet disorders), congenital deficiencies whose lab results don't match the bleeding (FVII, FXI), and <b>acquired</b> disorders (acquired hemophilia A, acquired VWD, acquired platelet disorders).</p>
`},
{t:"Physical exam: platelet plug vs fibrin clot", lo:[1], y:"H", h:`
<p class="why">The type of bleed points you to the right half of hemostasis before any test is back.</p>
<table class="tbl"><tr><th></th><th>Primary (platelet plug)</th><th>Secondary (fibrin clot)</th></tr>
<tr><td>Site</td><td><span class="k">Mucocutaneous</span>: mouth, nose, uterus, skin</td><td><span class="k">Deep</span>: muscles, joints, excessive bleeding after trauma</td></tr>
<tr><td>Lesions</td><td>Petechiae, wet purpura, ecchymoses</td><td>Hematomas, hemarthroses</td></tr>
<tr><td>Onset after injury</td><td>Often immediate</td><td>Less immediate (delayed)</td></tr></table>
<p><span class="k"><b>Petechiae</b> = pinpoint, non-blanching, &lt;2 mm. <b>Purpura</b> = 3–5 mm. <b>Ecchymoses</b> = common bruise, &gt;5 mm.</span> <span class="k">"Wet" purpura</span> (blood blisters in the mouth) is a sinister sign associated with intracranial hemorrhage.</p>
<p>Also look for: <b>temperature</b> (hypothermia worsens bleeding); localized (surgical cause?) vs systemic bleeding; signs of internal bleeding (peritoneal signs, flank hematoma = retroperitoneal bleed); hepatosplenomegaly (lymphoproliferative disorders).</p>
`},
{t:"Differential diagnosis of bleeding", lo:[4], y:"M", h:`
<p class="why">A framework for the "list causes" question.</p>
<div class="cmp"><div><h5>Primary hemostasis</h5><ul><li><b>Low platelets</b>: ↓ marrow production, ↑ destruction (ITP), sequestration</li><li><b>Dysfunctional plug</b>: inherited/acquired platelet disorders, VWD; drugs (antiplatelets); kidney disease (uremia)</li><li><b>Vessels</b>: connective tissue disease (Ehlers-Danlos), hereditary hemorrhagic telangiectasia</li></ul></div>
<div><h5>Secondary hemostasis</h5><ul><li><b>Hereditary</b>: hemophilia A or B; deficiency of II, V, X, XI, VII; VWD (low VIII); fibrinogen deficiency or dysfunction</li><li><b>Acquired</b>: factor inhibitors (mostly acquired hemophilia A), anticoagulants, DIC, hypocalcemia</li></ul></div></div>
<p><b>Hyperfibrinolysis</b> (clot breaks down too fast): FXIII deficiency/dysfunction, PAI-1 deficiency, α2-antiplasmin deficiency.</p>
`},
{t:"The coagulation tests: PT/INR, aPTT, TT, fibrinogen", lo:[2,3], y:"H", h:`
<p class="why">You must be able to say which factors each test covers. That's the whole basis of interpreting them.</p>
<table class="tbl"><tr><th>Test</th><th>How it's done</th><th>Normal (slide)</th><th>Factors it tests</th></tr>
<tr><td><b>PT</b> (prothrombin time) / <b>INR</b></td><td>Plasma + thromboplastin (tissue factor) + calcium; time to clot</td><td>9–15 s</td><td><span class="k">VII</span> + common (X, V, II, fibrinogen)</td></tr>
<tr><td><b>aPTT</b> (activated partial thromboplastin time)</td><td>Plasma + contact activator + phospholipid, then CaCl₂</td><td>25–35 s</td><td><span class="k">XII, XI, IX, VIII</span> + common</td></tr>
<tr><td><b>TT</b> (thrombin time)</td><td>Thrombin added to diluted plasma</td><td>–</td><td><span class="k">Fibrinogen → fibrin</span> only</td></tr>
<tr><td><b>Fibrinogen</b> (activity)</td><td>A TT read off a calibration curve made with a known fibrinogen standard</td><td>–</td><td>Fibrinogen level</td></tr></table>
<p>The <b>INR</b> is a standardised PT (it corrects for differences between labs' reagents), originally to monitor warfarin.</p>
<div class="mn"><b>Memory line:</b> PTT = <b>12 → 11 → 9 → 8</b>. INR/PT = <b>7</b>. Both = <b>10, 5, 2, 1</b>. Vitamin K–dependent: II, VII, IX, X (and C, S), so warfarin raises the INR first (VII has the shortest half-life).</div>
<p><b>Cautions</b>: the needle itself starts hemostasis, so a poorly drawn sample gives false results ("garbage in, garbage out"). And <span class="k">abnormal tests don't always mean bleeding risk</span>: mild elevations (1.2–2.0× normal) didn't predict bleeding with procedures, and in chronic liver disease pro- and anticoagulants fall together ("rebalanced hemostasis"). Order tests only when clinically indicated.</p>
`},
{t:"Interpreting the pattern (and the mixing study)", lo:[4], y:"H", h:`
<p class="why">The highest-yield table in the lecture: given an INR and PTT, produce the differential.</p>
<table class="tbl"><tr><th>Pattern</th><th>Think</th></tr>
<tr><td><b>Isolated ↑ PTT</b></td><td><span class="k">Heparin</span>, <span class="k">lupus anticoagulant</span>, severe VWD (low VIII), single deficiency or inhibitor of <b>VIII, IX, XI, XII</b></td></tr>
<tr><td><b>Isolated ↑ INR</b></td><td><span class="k">Liver disease, warfarin, vitamin K deficiency</span>, single deficiency or inhibitor of <b>VII</b></td></tr>
<tr><td><b>↑ INR and ↑ PTT</b></td><td>Multiple factor deficiencies (<b>DIC, severe liver disease, severe vitamin K deficiency/warfarin</b>), high-dose heparin, new anticoagulants (DOACs), single deficiency or inhibitor of <b>X, V, II, I</b></td></tr>
<tr><td><b>Normal INR and PTT</b> but bleeding</td><td>Platelet disorders (thrombocytopenia, inherited or acquired dysfunction, antiplatelet drugs, kidney disease), VWD with normal FVIII, <span class="k">FXIII deficiency</span>, hyperfibrinolysis, abnormal vessels, very mild factor deficiency</td></tr></table>
<p><b>Mixing study</b>: mix patient plasma 1:1 with normal plasma, repeat the PTT.</p>
<div class="cmp"><div><h5>PTT corrects</h5><ul><li>The normal plasma supplied the missing factor → <span class="k">factor deficiency</span></li></ul></div><div><h5>PTT does not correct</h5><ul><li>Something in the patient's plasma blocks clotting → <span class="k">inhibitor</span>: lupus anticoagulant or a factor inhibitor</li></ul></div></div>
<div class="case">The 32-year-old's CBC (platelets 280), INR 1.2, PTT 29 s and fibrinogen 2.2 were all normal → think of the normal-INR/PTT list. Platelet function testing showed an <b>inherited platelet dysfunction</b>; she was given <b>DDAVP</b> before surgery.</div>
<p>Further tests are chosen by the pattern: specific factor levels and inhibitor testing, VWD panel (VWF activity, VWF antigen, FVIII), FXIII assay, fibrinolytic assays, platelet aggregometry. Also check liver and renal function, calcium, pH and blood group.</p>
`},
{t:"Acquired hemophilia A", lo:[4], y:"H", h:`
<p class="why">The classic adult "isolated PTT that doesn't correct" vignette: an older person with no bleeding history who suddenly bleeds into skin and muscle.</p>
<ul><li><b>Autoantibody against factor VIII</b> in someone with no previous FVIII deficiency. The <span class="k">most common acquired inhibitor</span> of a coagulation factor; 1.48 per million per year; mostly older adults. Diagnosis is often delayed, and a delay can be fatal.</li>
<li>Bleeding: mostly <b>skin/subcutaneous (81%) and muscle (45%)</b>; GI, GU, retroperitoneal less often. <b>Joint bleeds are uncommon</b> (7%), unlike congenital hemophilia. About 9% fatal.</li>
<li>Causes: <span class="k">idiopathic (50%)</span>, malignancy (lymphoproliferative such as CLL; adenocarcinoma of prostate, lung), postpartum, autoimmune disease, drugs, skin disorders.</li>
<li>Labs: <span class="k">isolated prolonged PTT that does not correct on mixing</span>, low FVIII activity, measurable inhibitor titre in Bethesda units (Bethesda assay).</li></ul>
<table class="tbl"><tr><th>Goal</th><th>How</th></tr>
<tr><td>Stop the bleed</td><td><b>Bypassing agents</b>: recombinant FVIIa, FEIBA (factor eight inhibitor bypassing activity); porcine recombinant FVIII; rarely recombinant human FVIII or DDAVP</td></tr>
<tr><td>Avoid iatrogenic bleeding</td><td>No unnecessary procedures or IM injections</td></tr>
<tr><td>Remove the autoantibody</td><td>Immunosuppression: steroids, cyclophosphamide, rituximab</td></tr>
<tr><td>Treat the cause</td><td>Look for and treat the underlying disease</td></tr></table>
`},
{t:"How common are inherited bleeding disorders?", lo:[4], y:"L", h:`
<table class="tbl"><tr><th>Disorder</th><th>Estimated prevalence</th></tr>
<tr><td>Von Willebrand disease</td><td>1 in 8,500 to 1 in 50,000 (symptomatic)</td></tr>
<tr><td>Hemophilia A (FVIII)</td><td>1 in 6,000</td></tr>
<tr><td>Hemophilia B (FIX)</td><td>1 in 30,000</td></tr>
<tr><td>FVII deficiency</td><td>1 in 300,000</td></tr>
<tr><td>FX deficiency</td><td>1 in 500,000</td></tr>
<tr><td>Fibrinogen, FV, FXI deficiency</td><td>1 in 1,000,000 each</td></tr>
<tr><td>Prothrombin (FII), FXIII deficiency</td><td>1 in 2,000,000 each</td></tr>
<tr><td>Bernard-Soulier, Glanzmann</td><td>&lt;1 in 1,000,000</td></tr></table>
<p class="small">VWD, vitamin K deficiency and hemophilia are covered in Coagulopathy in Children. The pediatric lecture quotes hemophilia A as 1 in 5,000 and VWD as 0.1–1% of the population (the lower figure here counts people with symptoms).</p>
`}
],
rr:["Bleeding symptoms are common in healthy people; ask about surgeries, deliveries, dental work, menses (pads <2 h, clots, flooding), delayed bleeding >20 min, family history, drugs.","ISTH-BAT normal <6; a normal score essentially rules out a mild bleeding disorder (NPV ≈99%).","Primary: mucocutaneous, petechiae (<2 mm)/purpura/ecchymoses, immediate. Secondary: deep (joints, muscles), hematomas, delayed. Wet purpura → ICH risk.","PT/INR: VII + common. aPTT: XII, XI, IX, VIII + common. TT: fibrinogen → fibrin. Memory: 12-11-9-8 | 7 | 10-5-2-1.","Isolated ↑PTT: heparin, lupus anticoagulant, VIII/IX/XI/XII (VWD). Isolated ↑INR: warfarin, liver, vit K, VII. Both: DIC, severe liver/vit K, DOAC, X/V/II/I. Both normal: platelets, VWD, FXIII, fibrinolysis, vessels.","Mixing study: corrects = deficiency; doesn't correct = inhibitor (lupus anticoagulant, factor inhibitor).","Acquired hemophilia A: anti-FVIII autoantibody, older adult, skin/muscle bleeds (not joints), isolated PTT not correcting, Bethesda titre; bypassing agents (rFVIIa, FEIBA) + immunosuppression.","Abnormal coags don't always mean bleeding risk (mild elevations, liver disease = rebalanced)."],
cards:[["What does a normal ISTH-BAT score tell you?","Essentially rules out a mild bleeding disorder (high sensitivity/NPV ≈99%)."],["ISTH-BAT normal cut-off in adults?","<6"],["Define delayed bleeding.","Bleeding starting more than 20 minutes after the injury."],["Petechiae vs purpura vs ecchymoses sizes?","Petechiae <2 mm; purpura 3–5 mm; ecchymoses >5 mm."],["Significance of wet purpura?","Sinister sign associated with intracranial hemorrhage."],["Bleeding pattern of a platelet (primary) defect?","Mucocutaneous (nose, mouth, uterus, skin), petechiae, immediate onset."],["Bleeding pattern of a factor (secondary) defect?","Deep: muscle and joint bleeds, hematomas, delayed onset."],["Which factors does the PT/INR test?","VII plus the common pathway (X, V, II, fibrinogen)."],["Which factors does the aPTT test?","XII, XI, IX, VIII plus the common pathway."],["What does the thrombin time test?","Conversion of fibrinogen to fibrin (fibrinogen level/function)."],["Isolated prolonged INR: differential?","Warfarin, liver disease, vitamin K deficiency, FVII deficiency/inhibitor."],["Isolated prolonged PTT: differential?","Heparin, lupus anticoagulant, VWD (low VIII), deficiency/inhibitor of VIII, IX, XI or XII."],["Prolonged INR and PTT: differential?","DIC, severe liver disease, severe vit K deficiency/warfarin, high-dose heparin, DOACs, deficiency of X, V, II or fibrinogen."],["Bleeding with normal INR and PTT: differential?","Platelet disorders, VWD with normal FVIII, FXIII deficiency, hyperfibrinolysis, vascular disorders, very mild factor deficiency."],["Mixing study PTT corrects. Meaning?","Factor deficiency."],["Mixing study PTT doesn't correct. Meaning?","Inhibitor: lupus anticoagulant or a factor inhibitor."],["Most common acquired coagulation factor inhibitor?","Autoantibody to FVIII (acquired hemophilia A)."],["Typical bleeding in acquired hemophilia A?","Skin/subcutaneous and muscle bleeds; joint bleeds are uncommon."],["Lab picture of acquired hemophilia A?","Isolated prolonged PTT not correcting on mixing, low FVIII, positive Bethesda titre."],["Bypassing agents for acquired hemophilia A?","Recombinant FVIIa and FEIBA (also porcine recombinant FVIII)."],["How is the FVIII autoantibody removed?","Immunosuppression: steroids, cyclophosphamide, rituximab."],["Two conditions associated with acquired hemophilia A?","Malignancy (CLL, prostate/lung cancer), postpartum, autoimmune disease (half are idiopathic)."],["Why can liver disease have a high INR but little bleeding?","Rebalanced hemostasis: anticoagulant proteins fall along with procoagulants."],["Treatment before surgery for inherited platelet dysfunction in the case?","DDAVP"]]},

{id:"w10-coagpeds", title:"Approach to Coagulopathy in Pediatrics", who:"Dr. Soumitra Tole", y:3, mins:11,
big:"In children, the bleeding pattern names the disorder (bruising = platelets, nosebleeds and heavy periods = VWD, joints = hemophilia, umbilical stump or brain = rare factor deficiencies), but the PT/aPTT must be read against the newborn's immature normal values.",
los:["Review the phases of hemostasis","Develop an approach to the bleeding patient","Appreciate the severity and complications of common bleeding disorders","List therapeutic options in the management of patients with bleeding disorders"],
secs:[
{t:"Where the child bleeds points to the disorder", lo:[1,2], y:"H", h:`
<p class="why">The lecture's three scenarios (bruised newborn, toddler with a swollen knee, teenager with heavy periods) each map to one bleeding type.</p>
<table class="tbl"><tr><th>Bleeding type</th><th>Most likely</th></tr>
<tr><td>Petechiae and ecchymoses</td><td>Platelets: low number (<b>ITP</b>) or poor function</td></tr>
<tr><td>Epistaxis and heavy menstrual bleeding</td><td><span class="k">von Willebrand disease</span></td></tr>
<tr><td>Muscle and joint bleeding</td><td><span class="k">Hemophilia</span></td></tr>
<tr><td>Neonatal umbilical stump bleeding, intracranial hemorrhage</td><td><span class="k">FXIII deficiency</span>, fibrinogen disorders, FX deficiency</td></tr></table>
<p>vWF sits in both camps: it recruits platelets (primary) and carries FVIII (secondary).</p>
`},
{t:"Bleeding history: when to suspect a disorder", lo:[2], y:"H", h:`
<ul><li>Characterise each event: timing, duration, cause; mucosal vs deep; acute vs delayed; site (nose, GI, urine, menses, umbilical stump)</li>
<li><b>Surgical challenges</b>: circumcision, dental work, vaccinations</li>
<li>Liver or kidney disease; medications and supplements; transfusions or iron needed; family history, ethnicity, consanguinity</li></ul>
<div class="cmp"><div><h5>Usual but excessive</h5><ul><li>Epistaxis <span class="k">&gt;10 min</span></li><li>Gum bleeding or heavy bleeding when teeth fall out</li><li>Extensive bruising</li><li>Heavy menstrual bleeding</li></ul></div><div><h5>Unusual (always abnormal)</h5><ul><li>Intracranial hemorrhage</li><li>Hemarthrosis</li><li>Umbilical bleeding</li><li>Surgical bleeding (dental, circumcision)</li></ul></div></div>
<p>A standardised questionnaire (Pediatric Bleeding Questionnaire, <span class="k">PBQ score &gt;2 = positive</span>) sets the pre-test probability. Adults use the ISTH-BAT with different cut-offs.</p>
`},
{t:"Labs, and why newborns have long clotting times", lo:[2], y:"H", h:`
<p class="why">A long aPTT in a newborn may be normal, and a long aPTT from FXII deficiency never bleeds. Know both traps.</p>
<p>First tests: <b>CBC</b> (Hb for blood loss, platelet count, platelet size and shape on the film) and <b>PT/aPTT</b>. In an acute bleed, add fibrinogen.</p>
<ul><li>PT was developed to monitor warfarin; aPTT to screen for hemophilia (later heparin). <span class="k">They weren't designed to screen unselected patients</span>.</li>
<li><span class="k">Contact factor deficiencies (FXII, prekallikrein, HMWK) prolong the aPTT but do not cause bleeding</span>.</li>
<li><b>FXIII deficiency</b> gives a normal PT and aPTT (XIII acts after fibrin forms).</li>
<li>Both prolonged → multiple deficiencies (liver disease, vitamin K deficiency, DIC) or combined congenital deficiency.</li></ul>
<table class="tbl"><tr><th>Test</th><th>Congenital factor deficiency</th><th>DIC</th><th>Vitamin K deficiency</th><th>Liver disease</th></tr>
<tr><td>Platelets</td><td>Normal</td><td>↓</td><td>Normal</td><td>Normal/↓</td></tr>
<tr><td>D-dimer</td><td>Normal</td><td>↑</td><td>Normal</td><td>Normal</td></tr>
<tr><td>Fibrinogen</td><td>Normal</td><td>↓</td><td>Normal</td><td>↓</td></tr>
<tr><td>Factor levels</td><td>II, V, X or fibrinogen ↓</td><td>All ↓</td><td><span class="k">VII, IX ↓; V normal</span></td><td><span class="k">VIII ↑</span>, all others ↓</td></tr></table>
<p class="small">FV is not vitamin K–dependent, so a normal FV separates vitamin K deficiency from liver disease. FVIII is made outside the liver, so it stays normal or high in liver disease. The slide labels FXI as vitamin K–dependent; it isn't (the vitamin K–dependent intrinsic factor is FIX).</p>
<p><b>Developmental hemostasis</b>: the liver is immature, so most factors (especially the vitamin K–dependent II, VII, IX, X) are low for the first ~6 months. Neonates have <span class="k">physiologically longer PT/aPTT</span>, more so if premature.</p>
<table class="tbl"><tr><th>Test</th><th>Neonate</th><th>Child/adult</th></tr>
<tr><td>PT</td><td>10–16 s</td><td>10–14 s</td></tr>
<tr><td>aPTT</td><td>up to 55 s</td><td>26–35 s</td></tr>
<tr><td>FVII / FIX</td><td>~70% / ~50%</td><td>100%</td></tr>
<tr><td>FVIII</td><td>~180%</td><td>100%</td></tr>
<tr><td>Fibrinogen</td><td>2.8 g/L</td><td>3.1 g/L</td></tr></table>
`},
{t:"Scenario 1: vitamin K deficiency in the newborn", lo:[3,4], y:"H", h:`
<p class="why">"5-day-old with extensive bruising" = classic hemorrhagic disease of the newborn until proven otherwise.</p>
<p>Vitamin K is fat-soluble and needed for factors <b>X, IX, VII, II and proteins C and S</b>. It comes from diet and from gut bacteria. Newborns already have low vitamin K–dependent factors, have sterile guts, and breast milk is low in vitamin K, so deficiency tips them into bleeding: <b>hemorrhagic disease of the newborn (HDN)</b>.</p>
<table class="tbl"><tr><th>Type</th><th>When</th><th>Associated with</th></tr>
<tr><td>Early</td><td>First day of life</td><td>Maternal medications (e.g. anti-epileptics)</td></tr>
<tr><td><b>Classic</b></td><td><span class="k">Days 2–7</span></td><td><span class="k">Exclusively breast-fed infants</span></td></tr>
<tr><td>Late</td><td>1 week to 6 months</td><td>Missed or inadequate vitamin K prophylaxis, malabsorption</td></tr></table>
<p><b>Prevention</b>: minimise these medications in pregnancy and give <span class="k">vitamin K at birth</span>.</p>
`},
{t:"Scenario 2: hemophilia", lo:[3,4], y:"H", h:`
<p class="why">"2-year-old boy, swollen knee after a fall, easy bruising" = hemophilia. Know severity by factor level and how factor doses are worked out.</p>
<ul><li><span class="k">Hemophilia A = FVIII deficiency</span> (1 in 5,000); <span class="k">hemophilia B = FIX deficiency</span> (1 in 30,000).</li>
<li><span class="k">X-linked</span>: males affected; female carriers may have symptoms. A carrier mother has a 50% chance of an affected son and a 50% chance of a carrier daughter.</li>
<li>Bleeds into <b>joints</b> (knees, elbows, ankles) and <b>muscles</b>; repeated joint bleeds destroy the joint.</li></ul>
<table class="tbl"><tr><th>Severity</th><th>Factor level</th><th>Bleeding</th></tr>
<tr><td>Severe</td><td><span class="k">&lt;1%</span></td><td>Spontaneous joint and muscle bleeds</td></tr>
<tr><td>Moderate</td><td>1–5%</td><td>Occasional spontaneous; prolonged bleeding with minor trauma or surgery</td></tr>
<tr><td>Mild</td><td>5–&lt;40%</td><td>Severe bleeding only with major trauma or surgery; spontaneous rare</td></tr></table>
<p><b>Prevention</b>: avoid antiplatelet drugs (e.g. aspirin), protective gear (helmet), routine dental care. <b>Prophylaxis</b> with factor concentrate has transformed life expectancy and quality of life: primary (before joint damage) or secondary. Most Canadian children with severe hemophilia are on primary prophylaxis by home infusion, aiming for normal activities. Extended half-life factor (FVIII 1.4–1.5×, FIX 4–5× longer) means fewer infusions. Newer: non-factor therapies such as the bispecific antibody <b>emicizumab</b>, rebalancing agents (anti-TFPI) and gene therapy.</p>
<p><b>Treating a bleed is not just factor</b>: check the patient's <b>Factor First card</b>; RICE (rest, ice, compression, elevation); <b>DDAVP</b> (transiently raises the patient's own FVIII, so it helps mild hemophilia A, not B); <b>tranexamic acid</b> tablets for mucocutaneous bleeding.</p>
<p><b>Dosing factor</b>: <span class="k">1 U/kg of FVIII raises the level by 2%; 1 U/kg of FIX raises it by 1%</span>. Order to the nearest vial.</p>
<table class="tbl"><tr><th>Bleed</th><th>Target level</th><th>Hemophilia A (rFVIII)</th><th>Hemophilia B (rFIX)</th></tr>
<tr><td>Joint, muscle, GI, epistaxis</td><td>&gt;50%</td><td>30–40 U/kg</td><td>50 U/kg</td></tr>
<tr><td>Oral mucosa</td><td>&gt;30%</td><td>30 U/kg</td><td>50 U/kg</td></tr>
<tr><td>GU</td><td>&gt;50%</td><td>50 U/kg</td><td>75 U/kg</td></tr>
<tr><td><b>CNS bleed, trauma, surgery</b></td><td><span class="k">&gt;100%</span></td><td>75 U/kg</td><td>125 U/kg</td></tr></table>
<p class="small">VWD doses on the same slide are given in ristocetin cofactor units: 40–80 RiCof U/kg depending on the site.</p>
`},
{t:"Scenario 3: von Willebrand disease", lo:[3,4], y:"H", h:`
<p class="why">"13-year-old with heavy periods and iron deficiency" = VWD until shown otherwise. It's the most common inherited bleeding disorder.</p>
<ul><li><span class="k">Most common hereditary bleeding disorder (0.1–1% of people)</span>.</li>
<li>vWF does two jobs: recruits platelets to damaged endothelium (primary) and <b>carries FVIII</b> (secondary), so FVIII can be low too.</li></ul>
<table class="tbl"><tr><th>Type</th><th>Defect</th><th>Share</th><th>Inheritance</th><th>Severity</th></tr>
<tr><td><b>Type 1</b></td><td>Partial quantitative: antigen and activity fall together</td><td><span class="k">80%</span></td><td>AD</td><td>Typically mild</td></tr>
<tr><td><b>Type 2</b></td><td>Qualitative: activity:antigen ratio &lt;0.7</td><td>20%</td><td>AD or AR</td><td>Mild–moderate</td></tr>
<tr><td><b>Type 3</b></td><td>Virtually absent vWF</td><td>&lt;1%</td><td>AR</td><td>Severe</td></tr></table>
<p><b>Testing</b>: <span class="k">vWF antigen, vWF activity (ristocetin cofactor, RiCof), FVIII level and blood group</span>. Group O people have levels ~30% lower than non-O. vWF activity <span class="k">&lt;30% = definite type 1</span>; 30–50% = "low vWF" (many are group O, and fewer than half have a vWF gene mutation).</p>
<p><b>Treatment</b>: same preventive measures as hemophilia; <span class="k">DDAVP</span> (releases stored vWF and FVIII; useful in type 1 and some type 2); tranexamic acid for mucocutaneous bleeding; the oral contraceptive pill for heavy menstrual bleeding; factor replacement (vWF-containing concentrate) for major bleeds, surgery, and increasingly prophylaxis in type 3.</p>
`},
{t:"The bleeding child without a diagnosis: FFP and cryo", lo:[4], y:"M", h:`
<p class="why">When a child is bleeding badly and you don't know why yet, these are the non-specific products.</p>
<p>Work quickly with the lab: send a <b>CBC, PT/INR, aPTT and fibrinogen</b>; stat testing and family history give clues.</p>
<table class="tbl"><tr><th>Product</th><th>Contains</th><th>Limits</th><th>Use</th></tr>
<tr><td><b>Fresh frozen plasma</b></td><td>Small amounts of most factors; little FVIII, vWF and fibrinogen</td><td>Volume: <span class="k">10 mL/kg raises factor levels only 10–20%</span>; not virally inactivated</td><td>Multi-factor deficiency; urgent life-threatening bleed with no clear diagnosis</td></tr>
<tr><td><b>Cryoprecipitate</b></td><td>FVIII, vWF, FXIII, fibrinogen</td><td>Virally screened but not inactivated</td><td>When the specific concentrate isn't available</td></tr></table>
<p>For each of these components, recombinant or virally inactivated <b>specific concentrates</b> now exist and are preferred.</p>
`}
],
rr:["Bruising/petechiae = platelets (ITP); epistaxis + heavy periods = VWD; joints/muscles = hemophilia; umbilical stump/ICH = FXIII, fibrinogen, FX.","Suspect a disorder: epistaxis >10 min, bleeding with teeth loss, extensive bruising, heavy menses; always abnormal: ICH, hemarthrosis, umbilical or surgical bleeding. PBQ >2 = positive.","Contact factors (XII, PK, HMWK) prolong aPTT but don't bleed; FXIII deficiency has normal PT/aPTT.","Neonates: physiologically long PT (10–16 s) and aPTT (up to 55 s); low vit K–dependent factors; FVIII high.","Vit K deficiency: VII, IX low, V normal. Liver disease: VIII high, others low. DIC: platelets ↓, fibrinogen ↓, D-dimer ↑.","HDN: early (day 1, maternal anti-epileptics), classic (days 2–7, breast-fed), late (1 wk–6 mo, missed prophylaxis). Prevent with vitamin K at birth.","Hemophilia A = FVIII (1/5000), B = FIX (1/30,000), X-linked. Severe <1%, moderate 1–5%, mild 5–40%. 1 U/kg FVIII = +2%, FIX = +1%; CNS/surgery target >100%.","VWD: commonest (0.1–1%); type 1 (80%, AD, mild), 2 (qualitative), 3 (AR, severe). Test antigen, RiCof activity, FVIII, blood group. Treat: DDAVP, TXA, OCP, concentrate.","FFP: little VIII/vWF/fibrinogen, 10 mL/kg → +10–20%, not virally inactivated. Cryo: VIII, vWF, XIII, fibrinogen."],
cards:[["Bleeding pattern of von Willebrand disease?","Mucocutaneous: epistaxis, heavy menstrual bleeding, bruising."],["Bleeding pattern of hemophilia?","Joint (hemarthrosis) and muscle bleeds."],["Neonatal umbilical stump bleeding or ICH suggests which disorders?","FXIII deficiency, fibrinogen disorders, FX deficiency."],["How long must epistaxis last to be 'excessive'?","More than 10 minutes."],["PBQ cut-off for a positive pediatric bleeding score?","Greater than 2."],["Which factor deficiencies prolong the aPTT but never cause bleeding?","Contact factors: FXII, prekallikrein, HMWK."],["Which bleeding disorder has a normal PT and aPTT?","FXIII deficiency."],["Why do neonates have longer PT/aPTT?","Immature liver: low factor levels, especially vitamin K–dependent II, VII, IX, X."],["Factor result that separates vit K deficiency from liver disease?","FV: normal in vit K deficiency, low in liver disease (FVIII high in liver disease)."],["Classic hemorrhagic disease of the newborn: timing and risk group?","Days 2–7, exclusively breast-fed infants."],["Early HDN is associated with?","Maternal medications such as anti-epileptics (first day of life)."],["How is HDN prevented?","Vitamin K at birth (and minimising risky drugs in pregnancy)."],["Hemophilia A vs B deficient factor?","A = FVIII; B = FIX."],["Inheritance of hemophilia?","X-linked (males affected; carriers may bleed)."],["Factor level for severe hemophilia?","Less than 1%."],["How much does 1 U/kg of FVIII raise the level? FIX?","FVIII: 2%. FIX: 1%."],["Target factor level for CNS bleed or surgery?","Greater than 100%."],["Most common inherited bleeding disorder and prevalence?","Von Willebrand disease, 0.1–1%."],["Two functions of vWF?","Recruits platelets to damaged endothelium; carries and protects FVIII."],["Most common VWD type and its inheritance?","Type 1 (80%), autosomal dominant, mild."],["Four tests for VWD?","vWF antigen, vWF activity (ristocetin cofactor), FVIII level, blood group."],["Why send blood group with VWD tests?","Group O people have ~30% lower vWF levels."],["vWF activity level that defines definite type 1 VWD?","Less than 30% (30–50% = low vWF)."],["How does DDAVP help in VWD and mild hemophilia A?","Releases stored vWF and FVIII, transiently raising levels."],["How much does 10 mL/kg of FFP raise factor levels?","About 10–20%."]]},

{id:"w10-thrombocytopenia", title:"Approach to Thrombocytopenia", who:"Dr. Cyrus C. Hsia", y:3, mins:12,
big:"Confirm the low count is real, judge how dangerous it is, then sort the cause by mechanism (not made, destroyed, pooled in the spleen, or artefact); among the 'destroyed' group, ITP bleeds while TTP, HUS, DIC and HIT can clot, and you must never give platelets in TTP or HIT.",
los:["Define thrombocytopenia and list the most common causes of thrombocytopenia","Describe the clinical presentation of thrombocytopenia","Formulate an initial laboratory work-up of a patient presenting with thrombocytopenia","Compare and contrast immune thrombocytopenia (ITP), TTP/HUS, DIC and heparin-induced thrombocytopenia (HIT)","Develop a management plan to treat thrombocytopenia"],
secs:[
{t:"Confirm it, grade it, find the mechanism", lo:[1,2,3], y:"H", h:`
<p class="why">The lecture's 5-step approach: confirm → severity → differential → associated disorders → management.</p>
<p><b>Definition</b>: a count below the reference range (e.g. <span class="k">150–450 × 10⁹/L</span>). The range is ±2 SD, so 2.5% of healthy people sit below it.</p>
<table class="tbl"><tr><th>Platelets (× 10⁹/L)</th><th>Severity</th></tr>
<tr><td>100–150</td><td>Mild</td></tr>
<tr><td>50–99</td><td>Moderate</td></tr>
<tr><td>10–49</td><td>Severe: <span class="k">bleeding risk with trauma or procedures</span></td></tr>
<tr><td>&lt;10</td><td>Very severe: <span class="k">risk of spontaneous bleeding</span></td></tr></table>
<p>Clinically: is there bleeding, where, and how bad? Low platelets give <b>mucocutaneous</b> bleeding: petechiae, purpura, gum and nose bleeds.</p>
<p><b>Step 1, is it real? Pseudothrombocytopenia</b>: in ~0.5% of people, antibodies in the plasma make platelets clump in the <b>EDTA</b> (purple-top) tube. The counter reads clumps as white cells, so the count is falsely low. Look at the film for clumps and <span class="k">repeat the CBC in a citrate tube</span>.</p>
<table class="tbl"><tr><th>Decreased production</th><th>Increased destruction</th><th>Sequestration</th><th>Other (true or artefact)</th></tr>
<tr><td>Aplastic anemia, MDS, marrow infiltration or fibrosis, B12/folate deficiency, hereditary, liver disease (↓ TPO)</td><td>ITP, TTP/HUS, DIC, eclampsia/HELLP, drugs (HIT)</td><td>Splenomegaly</td><td>Dilution (massive transfusion), EDTA clumping</td></tr></table>
`},
{t:"Decreased production and sequestration", lo:[1,3,5], y:"M", h:`
<p class="why">If the count is low and other cell lines are low too, think marrow.</p>
<ul><li><b>Production</b>: the marrow isn't making platelets. Aplastic anemia, MDS, marrow infiltration/fibrosis, B12 deficiency, hereditary causes; drugs, viruses and toxins suppress the marrow; <b>liver disease lowers thrombopoietin</b>. Usually chronic, often with other cytopenias.</li>
<li>Work-up: history and exam, liver function, consider <span class="k">bone marrow aspirate and biopsy</span>. Treat the cause, remove offending agents, transfuse platelets if needed.</li>
<li><b>Sequestration</b>: a big spleen pools platelets. Usually <span class="k">moderate (rarely &lt;50 × 10⁹/L)</span> and bleeding is rare. Spleen &gt;11–13 cm on exam, ultrasound or CT, other causes excluded. Treat the cause.</li></ul>
`},
{t:"Increased destruction: the comparison table", lo:[4], y:"H", h:`
<p class="why">The lecture's own summary slide. Build every "compare and contrast" answer from it.</p>
<table class="tbl"><tr><th>Disorder</th><th>Onset</th><th>Count</th><th>Key features</th></tr>
<tr><td><b>ITP</b></td><td>Acute (1–2 days)</td><td>Severe (&lt;10)</td><td>Mucosal bleeding; autoimmune history; otherwise well</td></tr>
<tr><td><b>TTP</b></td><td>Acute</td><td>Severe (&lt;10)</td><td><span class="k">VERY sick</span>; schistocytes</td></tr>
<tr><td><b>HUS</b></td><td>Acute</td><td>Moderate</td><td>Schistocytes; <span class="k">kidney injury</span></td></tr>
<tr><td><b>DIC</b></td><td>Acute or chronic</td><td>Acute = severe, chronic = moderate</td><td><span class="k">Abnormal coags</span>; underlying trigger</td></tr>
<tr><td><b>HIT</b></td><td>Acute (5–10 days into heparin)</td><td>Moderate–severe</td><td><span class="k">Thrombosis, not bleeding</span></td></tr>
<tr><td>Splenomegaly</td><td>Subacute–chronic</td><td>Usually mild, can be moderate</td><td>Enlarged spleen</td></tr>
<tr><td>Marrow problem</td><td>Chronic</td><td>Depends on duration</td><td>Other cytopenias</td></tr></table>
`},
{t:"Immune thrombocytopenia (ITP)", lo:[4,5], y:"H", h:`
<p class="why">The most common cause of an isolated very low count in a well patient. It's a diagnosis of exclusion.</p>
<ul><li><b>Isolated</b> platelet count <span class="k">&lt;100 × 10⁹/L</span> (some use 150) with the other cell lines normal; <span class="k">diagnosis of exclusion</span>.</li>
<li>Primary or secondary. Newly diagnosed, persistent (3–12 months) or chronic (≥12 months).</li>
<li>~100 per million per year, half children and half adults.</li></ul>
<div class="cmp"><div><h5>Children</h5><ul><li>Peak ~5 years, boys = girls</li><li>Often after a <b>viral infection</b>, sudden</li><li><span class="k">70% resolve within 6 months</span></li></ul></div><div><h5>Adults</h5><ul><li>Insidious onset</li><li><b>Chronic</b>, relapsing–remitting</li><li>Women 2× men</li></ul></div></div>
<p><b>Mechanism</b>: autoantibodies coat platelets, which are eaten by macrophages in the spleen; the antibodies also impair megakaryocytes, so <b>production is suboptimal</b> too (TPO is not raised enough).</p>
<p><b>Presentation</b>: anything from no symptoms, to mucocutaneous purpura/bleeding, to serious hemorrhage.</p>
<p><b>Work-up</b> (to exclude other causes): full history and exam; CBC, INR, PTT, <b>blood film</b>; electrolytes, creatinine, liver enzymes; pregnancy test if appropriate; immunoglobulins; DAT, Rh(D) type, hemolysis markers.</p>
<p><b>Treatment</b>:</p>
<ol class="steps"><li><span class="k">Glucocorticoids first line</span> (prednisone, dexamethasone).</li>
<li><b>IVIg</b>: pooled from thousands of donors, expensive (~$5,000–10,000 per infusion), effect usually temporary.</li>
<li>Later lines: splenectomy, rituximab (anti-CD20), thrombopoietin mimetics (romiplostim, eltrombopag), immunosuppression (azathioprine).</li></ol>
<p class="small">Platelet transfusion in ITP only for emergency bleeding (see the massive bleeding lab).</p>
`},
{t:"Thrombotic microangiopathies: TTP, HUS, DIC", lo:[4,5], y:"H", h:`
<p class="why">All three show <b>low platelets + hemolytic anemia with schistocytes</b>. What separates them: ADAMTS-13, the kidneys, and the coagulation tests.</p>
<p>Thrombotic microangiopathies (TMAs, also called microangiopathic hemolytic anemias): tiny clots in small vessels use up platelets and shred red cells into fragments (<span class="k">schistocytes</span>).</p>
<table class="tbl"><tr><th></th><th>TTP</th><th>HUS</th><th>DIC</th></tr>
<tr><td>Cause</td><td><span class="k">Low ADAMTS-13</span> (autoimmune, congenital, pregnancy). Without it, ultra-large vWF multimers string platelets together. Secondary: drugs (quinine, ticlopidine, clopidogrel, cyclosporine, tacrolimus), pregnancy, infection, stem cell transplant</td><td><span class="k"><b>Shiga toxin</b></span> (e.g. <i>E. coli</i> O157:H7, "hamburger disease") damages glomerular endothelium → microthrombi in the kidney</td><td>Systemic activation of coagulation that <b>consumes</b> clotting factors and platelets. Triggers: <b>sepsis</b>, cancer (solid tumours, acute leukemia, especially <b>APL</b>), trauma, obstetric (abruption, amniotic fluid embolism)</td></tr>
<tr><td>Who</td><td>4–5 per million per year</td><td>2.1 per 100,000 per year; peak age <b>6 months–4 years</b></td><td>Anyone with the trigger</td></tr>
<tr><td>Picture</td><td>Very sick: thrombocytopenia, hemolysis, AKI ± neuro signs; platelets often &lt;10</td><td>Diarrheal illness then ↓ urine output, AKI; platelets moderate</td><td>Bleeding <b>and</b> thrombosis (arterial or venous)</td></tr>
<tr><td>Key test</td><td>Schistocytes + clinical suspicion, confirmed by low ADAMTS-13</td><td>Schistocytes + AKI after diarrhea, <b>normal ADAMTS-13</b></td><td><span class="k">ISTH score: underlying condition, platelets &lt;100, ↑ D-dimer, fibrinogen &lt;1 g/L, ↑ INR</span></td></tr>
<tr><td>Treatment</td><td><span class="k">Plasma exchange</span> (removes the antibody and big vWF multimers, replaces ADAMTS-13), steroids, rituximab. <b>No platelets</b></td><td>Supportive: monitoring, IV fluids; <b>avoid antibiotics</b> (some worsen it); avoid platelets; dialysis in some</td><td><b>Treat the cause</b>; supportive. If bleeding: cryo if fibrinogen &lt;1.0 g/L, platelets if &lt;50, FFP if INR &gt;1.5, RBC if Hb &lt;70–80 g/L</td></tr></table>
<p class="small">The DIC plasma threshold here (INR &gt;1.5) differs from the massive bleeding lab's general plasma threshold (INR ≥1.8). Each is the lecturer's own rule for its setting.</p>
`},
{t:"Heparin-induced thrombocytopenia (HIT)", lo:[4,5], y:"H", h:`
<p class="why">A platelet drop on day 5–10 of heparin is HIT until proven otherwise, and the danger is clotting, not bleeding.</p>
<ul><li><b>Immune-mediated drug reaction</b>: antibodies against the <span class="k">heparin–platelet factor 4 (PF4) complex</span> activate platelets → consumption and <b>venous and arterial thrombosis</b>.</li>
<li>Occurs in 0.2–3% of patients on heparin for &gt;4 days (usually days 5–10). <span class="k">10× more common with UFH than LMWH</span>. About 1 in 100 patients on therapeutic UFH for ≥1 week get HIT-related thrombosis.</li>
<li>VTE notes' rule: suspect it if platelets fall to &lt;100 or by &gt;50% on <b>days 5–15</b> of a first exposure, or within <b>48 h</b> of re-exposure within 100 days.</li></ul>
<p><b>Diagnosis</b>: clinical probability with the <b>4T score</b>, then anti-PF4 ELISA, ± confirmation by the functional serotonin release assay.</p>
<table class="tbl"><tr><th>4T (0–2 points each)</th><th>2 points</th></tr>
<tr><td>Thrombocytopenia</td><td>Fall &gt;50% and nadir ≥20</td></tr>
<tr><td>Timing</td><td>Clear onset days 5–10, or within 1 day if heparin in past 30 days</td></tr>
<tr><td>Thrombosis</td><td>New thrombosis, skin necrosis, systemic reaction after IV UFH bolus</td></tr>
<tr><td>oTher causes</td><td>None apparent</td></tr></table>
<p>Score <b>6–8 = high, 4–5 = intermediate, 0–3 = low</b>. The <span class="k">4T score and ELISA are sensitive but not specific; the serotonin release assay is sensitive and specific</span>.</p>
<p><b>Management</b>:</p>
<ol class="steps"><li><span class="k">Stop ALL heparin</span>, including flushes and all LMWH.</li>
<li>Start a <b>non-heparin anticoagulant</b>: fondaparinux, argatroban, danaparoid.</li>
<li><span class="k">No platelet transfusions</span>.</li>
<li>Start <b>warfarin only after platelets recover</b> (earlier → thrombosis, skin necrosis). The VTE notes: platelets &gt;100 for at least 2 days, and overlap until INR &gt;1.9 for 2 days.</li>
<li>Continue anticoagulation weeks to months; at least 3 months if there's a confirmed thrombosis.</li></ol>
`}
],
rr:["Thrombocytopenia: below reference (150–450). Mild 100–150, moderate 50–99, severe 10–49 (bleeding with procedures), <10 = spontaneous bleeding.","Pseudothrombocytopenia: EDTA clumping (~0.5%) → repeat in citrate.","Causes: production (aplasia, MDS, infiltration, B12, liver ↓TPO), destruction (ITP, TTP/HUS, DIC, HELLP, HIT), sequestration (spleen, rarely <50), dilution.","ITP: isolated <100, diagnosis of exclusion; kids post-viral, 70% resolve by 6 mo; adults chronic, F>M. Steroids first, IVIg, then splenectomy/rituximab/TPO mimetics.","TMA = low platelets + schistocytes. TTP: low ADAMTS-13, very sick → plasma exchange, no platelets. HUS: Shiga toxin (E. coli O157:H7), kids, AKI, normal ADAMTS-13 → supportive, no antibiotics.","DIC: sepsis, APL, trauma, obstetric; low platelets & fibrinogen, high D-dimer & INR; treat the cause; if bleeding cryo (fib <1), platelets (<50), FFP (INR >1.5).","HIT: anti-PF4/heparin antibodies, day 5–10, thrombosis not bleeding, 10× UFH>LMWH. 4T (6–8 high) → ELISA → SRA. Stop all heparin, non-heparin anticoagulant, no platelets, warfarin only after recovery."],
cards:[["Platelet count with risk of spontaneous bleeding?","Less than 10 × 10⁹/L."],["Platelet count range with bleeding risk mainly from trauma or procedures?","10–49 × 10⁹/L"],["What causes pseudothrombocytopenia?","EDTA-dependent antibodies making platelets clump in the tube."],["How do you confirm pseudothrombocytopenia?","Look for clumps on the film and repeat the CBC in a citrate tube."],["How low does splenic sequestration usually drop platelets?","Moderately; rarely below 50 × 10⁹/L."],["ITP definition?","Isolated platelet count <100 × 10⁹/L, other lines normal, other causes excluded."],["ITP in children vs adults?","Children: post-viral, acute, 70% resolve within 6 months. Adults: insidious, chronic relapsing, women 2×."],["First-line therapy for ITP?","Glucocorticoids (prednisone or dexamethasone)."],["Second-line therapies for ITP?","Splenectomy, rituximab, TPO mimetics (romiplostim, eltrombopag), immunosuppression."],["Two common features of all TMAs?","Thrombocytopenia and hemolytic anemia with schistocytes."],["What enzyme is deficient in TTP and what does it do?","ADAMTS-13; cleaves ultra-large von Willebrand factor multimers."],["Treatment of TTP?","Plasma exchange, steroids, rituximab; avoid platelet transfusion."],["Cause of typical HUS?","Shiga toxin, e.g. E. coli O157:H7 (undercooked hamburger)."],["ADAMTS-13 in HUS?","Normal."],["Treatment of HUS?","Supportive (fluids, monitoring, dialysis if needed); avoid antibiotics and platelets."],["Four triggers of DIC?","Sepsis, malignancy (especially APL), trauma, obstetric complications."],["ISTH DIC criteria from the lecture?","Underlying condition, platelets <100, raised D-dimer, fibrinogen <1 g/L, raised INR."],["Bleeding DIC: when to give cryoprecipitate?","Fibrinogen <1.0 g/L"],["Mechanism of HIT?","Antibodies to heparin–PF4 complexes activate platelets → consumption and thrombosis."],["Typical timing of HIT?","5–10 days after starting heparin (within 1 day if recent prior exposure)."],["Is HIT more common with UFH or LMWH?","UFH, about 10 times more."],["4T score categories?","Thrombocytopenia, Timing, Thrombosis, oTher causes; 6–8 high, 4–5 intermediate, 0–3 low."],["Which HIT test is both sensitive and specific?","Serotonin release assay."],["Management of HIT?","Stop all heparin; start non-heparin anticoagulant (argatroban, fondaparinux, danaparoid); no platelets; warfarin only after platelet recovery."],["Why not start warfarin early in HIT?","Can cause further thrombosis and skin necrosis (protein C falls first)."]]}
]},
{name:"3 · The clotting patient", lectures:[
{id:"w10-thrombosis", title:"Management of Venous Thromboembolism", who:"Dr. Michael J. Kovacs", y:3, mins:13,
big:"You can't diagnose VTE clinically: you estimate the pre-test probability (Wells), use a negative D-dimer to rule out the 'unlikely' patients, image the rest, then anticoagulate for at least 3 months, longer when the clot was unprovoked or cancer is active.",
los:["Understand clinical risk factors for venous thrombosis","Describe ways to prevent venous thrombosis","Understand how to diagnose venous thrombosis","Understand how to treat venous thrombosis"],
secs:[
{t:"VTE and Virchow's triad", lo:[1], y:"H", h:`
<p class="why">Risk factors drive both prophylaxis decisions and the Wells scores.</p>
<ul><li><b>Venous thromboembolism (VTE)</b> = <b>deep vein thrombosis (DVT)</b> + <b>pulmonary embolism (PE)</b>. Common; a leading cause of morbidity (post-thrombotic syndrome) and death. Incidence ~1 in 10,000 per year in young people, 1 in 1,000 in older people.</li>
<li>Clinically important leg DVT is <b>proximal</b>: popliteal vein or higher (popliteal, femoral, iliac). Those clots travel through the right heart to the lungs.</li>
<li><span class="k">&gt;50% of patients with PE have no DVT symptoms</span>.</li></ul>
<table class="tbl"><tr><th>Virchow's triad</th><th>Examples</th></tr>
<tr><td><span class="k"><b>Stasis</b></span></td><td>Immobility, bed rest, long travel</td></tr>
<tr><td><span class="k"><b>Injury</b></span> (vessel wall)</td><td>Trauma, surgery, catheters, chemotherapy or contrast dye</td></tr>
<tr><td><span class="k"><b>Hypercoagulability</b></span></td><td>Inherited (factor V Leiden, prothrombin gene, protein C/S/antithrombin deficiency), acquired (antiphospholipid antibodies), <b>cancer, pregnancy, hormones</b></td></tr></table>
`},
{t:"Preventing VTE", lo:[2], y:"H", h:`
<p class="why">Prophylaxis is ordered on nearly every admission; know who and with what.</p>
<ul><li>Most VTE is <b>not preventable</b> ("spontaneous": 75% on the slide, &gt;50% in the notes). ~30% occur in cancer patients and <b>10–20%</b> after surgery, trauma or hospitalisation.</li>
<li><span class="k">Consider prophylaxis for anyone admitted who isn't fully ambulatory</span>. Highest risk: <span class="k">hip fracture and hip/knee arthroplasty</span>. Lowest: non-cancer medical patients.</li></ul>
<table class="tbl"><tr><th>Risk</th><th>Prophylaxis</th></tr>
<tr><td>All</td><td>Early mobilisation</td></tr>
<tr><td>Low–intermediate</td><td><b>Dalteparin 2500 U SC daily</b></td></tr>
<tr><td>High</td><td><b>Dalteparin 5000 U SC daily</b>, or warfarin (INR 2.0–3.0, rarely used now), or fondaparinux 2.5 mg SC daily, or rivaroxaban/apixaban/edoxaban (after arthroplasty)</td></tr>
<tr><td>Very high bleeding risk (e.g. after neurosurgery)</td><td>External pneumatic compression devices</td></tr></table>
<p><b>Duration</b>: as long as the patient isn't ambulatory; <span class="k">at least 7–10 days after arthroplasty or hip fracture</span>, and <b>4–6 weeks</b> if cancer or past VTE. An extra 4 weeks of ASA 81 mg works as well as extended LMWH or rivaroxaban after arthroplasty.</p>
<p class="small">UFH 7500 U bid was the traditional low-risk choice but carries a 1–3% HIT risk, so LMWH is preferred. Cancer outpatients don't routinely get prophylaxis.</p>
`},
{t:"Diagnosing DVT", lo:[3], y:"H", h:`
<p class="why">The algorithm is the exam: Wells → D-dimer or ultrasound → treat or not.</p>
<p>Symptoms: leg pain and swelling. Signs: swelling, erythema, warmth. Look for other causes (cellulitis, Baker's cyst, external compression) and ask about PE symptoms. <span class="k">DVT can't be diagnosed on clinical grounds alone</span>, and an alternative diagnosis doesn't rule it out.</p>
<table class="tbl"><tr><th>Wells DVT model</th><th>Points</th></tr>
<tr><td>Active cancer (treatment within 6 months or palliative)</td><td>1</td></tr>
<tr><td>Paralysis, paresis or recent leg immobilisation</td><td>1</td></tr>
<tr><td>Bedridden &gt;3 days or major surgery within 4 weeks</td><td>1</td></tr>
<tr><td>Localised tenderness along the deep veins</td><td>1</td></tr>
<tr><td>Entire leg swollen</td><td>1</td></tr>
<tr><td>Calf swelling &gt;3 cm vs other side (10 cm below tibial tuberosity)</td><td>1</td></tr>
<tr><td>Pitting edema in the symptomatic leg only</td><td>1</td></tr>
<tr><td>Collateral superficial (non-varicose) veins</td><td>1</td></tr>
<tr><td>Previous DVT</td><td>1</td></tr>
<tr><td><b>Alternative diagnosis at least as likely</b></td><td><b>−2</b></td></tr></table>
<p><span class="k">DVT likely &gt;1; unlikely ≤1</span>.</p>
<p><b>Tests</b>: ascending venogram is the gold standard (invasive, radiation, 10% inadequate; almost never done). <span class="k">Compression ultrasound</span> is the workhorse: &gt;95% sensitive and specific for <b>proximal</b> DVT (a vein that won't compress = clot), but <b>one negative scan isn't enough</b> in everyone. <b>D-dimer</b>: a negative test helps exclude; <span class="k">a positive test means nothing</span> (ELISA ~100% sensitive, rapid tests ~90%).</p>
<ol class="steps"><li><b>Unlikely</b> → D-dimer. Negative → no DVT. Positive → ultrasound: positive = treat; negative = no DVT.</li>
<li><b>Likely</b> → ultrasound. Positive → treat. Negative → D-dimer: negative = no DVT; positive = <b>repeat ultrasound in 5–7 days</b> (positive = treat).</li></ol>
<p>This algorithm safely excludes DVT in 99%. If the ultrasound can't be done the same day, give one therapeutic LMWH dose (dalteparin 200 U/kg) while waiting. <span class="k">Don't anticoagulate while waiting for the repeat (serial) ultrasound</span>.</p>
<p class="small">The slide writes "DVT unlikely &lt;1"; the notes write ≤1. A score of exactly 1 is unlikely. Inpatients rarely have a negative D-dimer, so they usually go straight to imaging. Below the popliteal trifurcation, ultrasound is less accurate (~70%) and clots rarely cause important PE.</p>
`},
{t:"Diagnosing PE", lo:[3], y:"H", h:`
<p class="why">Same logic as DVT, but with CTPA or V/Q scan instead of ultrasound.</p>
<p>Symptoms: pleuritic chest pain, dyspnea, chest heaviness, syncope. Signs: tachycardia, hemoptysis. CXR and ECG help find other causes (pneumonia, pneumothorax, MI). <b>PE can't be diagnosed clinically</b>, but unlike DVT a convincing alternative diagnosis can rule it out.</p>
<table class="tbl"><tr><th>Wells PE model</th><th>Points</th></tr>
<tr><td>Clinical signs/symptoms of DVT</td><td>3</td></tr>
<tr><td>PE is the most likely diagnosis</td><td>3</td></tr>
<tr><td>Heart rate &gt;100</td><td>1.5</td></tr>
<tr><td>Surgery or bedridden ≥3 days in past 4 weeks</td><td>1.5</td></tr>
<tr><td>Previous DVT or PE</td><td>1.5</td></tr>
<tr><td>Hemoptysis</td><td>1</td></tr>
<tr><td>Active cancer</td><td>1</td></tr></table>
<p><span class="k">PE unlikely ≤4; likely &gt;4</span>.</p>
<div class="cmp"><div><h5>CT pulmonary angiogram (CTPA)</h5><ul><li>&gt;95% sensitive; a <b>negative</b> adequate scan rules out PE</li><li>Dye and more radiation; avoid in poor renal function</li><li>Finds small subsegmental and "incidental" clots of unclear importance</li><li>Best first test for most; preferred if CXR is abnormal</li></ul></div><div><h5>V/Q scan</h5><ul><li>Looks for <b>mismatch</b>: ventilated but not perfused</li><li>Normal = no PE; high probability = 90–95% PE</li><li>Low (10–15%) or intermediate (30–40%) = <b>non-diagnostic</b></li><li>Less radiation: young people (especially women) with a normal CXR. SPECT V/Q now usually reports positive/negative</li></ul></div></div>
<ol class="steps"><li>Estimate pre-test probability.</li>
<li><b>Unlikely + negative D-dimer → PE excluded</b>, no imaging.</li>
<li>Everyone else → V/Q or CTPA. Positive CTPA or high-probability V/Q → treat. Normal V/Q or negative CTPA → excluded.</li>
<li>Non-diagnostic V/Q (or inadequate CTPA) → <b>bilateral leg compression ultrasound</b>; positive → treat; if negative, PE is excluded unless pre-test probability is likely and D-dimer positive, in which case do a CTPA or repeat ultrasound in 7 days (no anticoagulation meanwhile).</li></ol>
<p class="small">Patients cleared by this algorithm have &lt;1% risk of VTE over 3 months. D-dimer should not be used to "screen" who to work up for PE. The slide writes "PE unlikely &lt;4"; standard Wells uses ≤4.</p>
`},
{t:"Treating VTE", lo:[4], y:"H", h:`
<p class="why">Two goals: relieve symptoms and prevent death from PE. Know the regimens and the special cases.</p>
<table class="tbl"><tr><th>Option</th><th>Regimen</th></tr>
<tr><td><b>LMWH → warfarin</b></td><td>LMWH SC (dalteparin 200 U/kg or tinzaparin 175 U/kg daily) for <span class="k">at least 5 days and until INR &gt;1.9</span>, with warfarin started at the same time (10 mg on days 1 and 2 by the nomogram), target <b>INR 2.0–3.0</b></td></tr>
<tr><td><b>Rivaroxaban</b></td><td><span class="k">15 mg PO bid × 21 days, then 20 mg daily</span></td></tr>
<tr><td><b>Apixaban</b></td><td><span class="k">10 mg PO bid × 7 days, then 5 mg bid</span></td></tr>
<tr><td><b>Edoxaban</b></td><td>60 mg PO daily <b>after 5 days of LMWH</b></td></tr></table>
<ul><li><span class="k">Minimum duration 3 months</span>. Overall recurrence ~5%, major bleeding ~2%.</li>
<li><b>Cancer</b>: LMWH, edoxaban or apixaban for 6 months (LMWH long-term beat warfarin).</li>
<li><b>Pregnancy</b>: therapeutic <b>LMWH</b> (doesn't cross the placenta). Warfarin is unsafe after 6 weeks' gestation; DOACs are unstudied and likely cross. Breastfeeding: warfarin and LMWH are safe, DOACs are not.</li>
<li>IV unfractionated heparin is rarely used now (more HIT and bleeding). Check a CBC every 2 days on LMWH or UFH (HIT, bleeding).</li>
<li>Dabigatran isn't recommended for VTE in this lecture (bid, GI upset, renal issues).</li>
<li><b>Thrombolysis</b> has a small role: limb-threatening DVT, or life-threatening PE (severe hemodynamic instability). It carries a much higher risk of intracranial bleeding and death.</li></ul>
<p><b>Ancillary care</b>: DVT is usually treated as an outpatient; elevate the leg, keep active, NSAID for pain, compression stockings to manage post-thrombotic syndrome. PE more often needs admission (instability, oxygen).</p>
<p><b>Cancer search</b> after unprovoked VTE: by history and physical only. Screening for occult cancer without clues isn't indicated (SOME trial).</p>
`},
{t:"How long to anticoagulate", lo:[4], y:"H", h:`
<p class="why">Duration depends on why the clot happened: a temporary cause gets 3 months, an unprovoked clot or active cancer gets longer.</p>
<table class="tbl"><tr><th>Recurrence risk</th><th>Example</th><th>Risk/year</th><th>Duration</th></tr>
<tr><td>Low</td><td>Reversible major risk factor (e.g. surgery, trauma); low-risk woman with idiopathic VTE</td><td>&lt;5%</td><td><span class="k">3 months</span></td></tr>
<tr><td>Moderate</td><td>Weak risk factor, no thrombophilia</td><td>&lt;10%</td><td>Minimum 6 months</td></tr>
<tr><td>High</td><td>Unprovoked, no thrombophilia</td><td>~10%</td><td>Minimum 6 months</td></tr>
<tr><td>Very high</td><td>Recurrent unprovoked; unprovoked with thrombophilia (except heterozygous factor V Leiden or prothrombin gene); men with idiopathic VTE; women with risk factors</td><td>&gt;10%</td><td>At least 6 months, <span class="k">usually lifelong</span></td></tr></table>
<p><b>Unprovoked ("idiopathic") VTE</b> is ~50% of cases. The <b>REVERSE study</b> (all treated ≥6 months): <span class="k">all men stay on</span> (&gt;30% recurrence). Women with ≥2 of <b>age &gt;65, BMI &gt;30, D-dimer &gt;250, signs of post-thrombotic syndrome</b> stay on; women with ≤1 can stop at 6 months (&lt;3% recurrence).</p>
<p><b>Cancer</b>: minimum 6 months; stop if cured; continue while on chemotherapy or hormones; after 6 months can switch from LMWH to oral therapy. Don't continue just because the cancer isn't cured.</p>
`},
{t:"Thrombophilia: who to test and when", lo:[1], y:"M", h:`
<p class="why">Know which defects are weak vs strong risk factors, and which tests the anticoagulant ruins.</p>
<table class="tbl"><tr><th>Thrombophilia</th><th>In VTE patients</th><th>In general population</th><th>Relative risk</th></tr>
<tr><td><b>Factor V Leiden</b> (AD)</td><td>10–20%</td><td>5% of Caucasians</td><td><span class="k">Weak</span>: 3–5× heterozygous, 80× homozygous</td></tr>
<tr><td><b>Prothrombin gene mutation</b> (AD)</td><td>5%</td><td>1–2% of Caucasians</td><td>Weak: 3–5× heterozygous, 80× homozygous</td></tr>
<tr><td><b>Protein C</b> deficiency (AD)</td><td>1–2%</td><td>1/400</td><td>Strong: 30–40×</td></tr>
<tr><td><b>Protein S</b> deficiency (AD)</td><td>1–2%</td><td>1/400</td><td>Strong: 30–40×</td></tr>
<tr><td><b>Antithrombin</b> deficiency (AD)</td><td>0.5%</td><td>1/1000</td><td>Strong: 40–50×</td></tr>
<tr><td><b>Antiphospholipid antibody / lupus anticoagulant</b> (acquired)</td><td>10%</td><td>1–2%</td><td><span class="k">Strong, arterial and venous: 80×</span></td></tr></table>
<p><b>Who to screen</b>: <span class="k">unprovoked VTE, young (&lt;55), recurrent events, family history, unusual site (brain, mesentery, upper limb)</span>.</p>
<p><b>When to draw</b>: antithrombin and lupus anticoagulant can't be measured on LMWH/heparin; <b>protein C and S can't be measured on warfarin</b> (falsely low); anti-Xa DOACs interfere with protein C, S, antithrombin and lupus anticoagulant if the last dose was &lt;48 h ago. <b>Factor V Leiden, prothrombin gene and antiphospholipid antibodies</b> (genetic and antibody tests) can be measured any time.</p>
<p class="small">The notes say lupus anticoagulant can be measured any time and DOACs need 24 h; the slide (more recent) says not on LMWH and 48 h for anti-Xa drugs. Use the slide.</p>
`}
],
rr:["VTE = DVT + PE; proximal DVT = popliteal or above; >50% of PE have no DVT symptoms. Virchow: stasis, injury, hypercoagulability.","Prophylaxis for any non-ambulatory inpatient. Dalteparin 2500 (low–int) or 5000 U (high: hip fracture, arthroplasty); ≥7–10 days post-arthroplasty, 4–6 weeks if cancer/past VTE.","Can't diagnose clinically. Wells DVT: likely >1. Unlikely + negative D-dimer = no DVT. Likely → US; negative US + positive D-dimer → repeat US 5–7 d (no anticoagulation meanwhile).","D-dimer: negative helps exclude; positive means nothing.","Wells PE: likely >4. Unlikely + neg D-dimer = excluded. Else CTPA or V/Q; non-diagnostic V/Q → bilateral leg US.","Treat: LMWH ≥5 d + warfarin to INR 2–3 (stop LMWH when INR >1.9), or rivaroxaban 15 bid ×21 d → 20 daily, apixaban 10 bid ×7 d → 5 bid, edoxaban 60 after 5 d LMWH. Minimum 3 months.","Cancer: LMWH/edoxaban/apixaban ≥6 months. Pregnancy: LMWH (no warfarin after 6 weeks, no DOACs). Thrombolysis only for limb- or life-threatening clots.","Duration: reversible cause 3 mo; unprovoked ≥6 mo; recurrent/thrombophilia usually lifelong. REVERSE: men stay on; women with ≥2 of age>65, BMI>30, D-dimer>250, PTS stay on.","Thrombophilia: FVL & prothrombin weak (3–5×); protein C/S (30–40×), AT (40–50×), APLA (80×, arterial too). Test if unprovoked, <55, recurrent, family hx, unusual site; no protein C/S on warfarin."],
cards:[["Virchow's triad?","Stasis, vessel wall injury, hypercoagulability."],["What makes a DVT 'proximal'?","Popliteal vein or higher."],["What fraction of PE patients have DVT symptoms?","Fewer than half (>50% have none)."],["Prophylactic dalteparin doses?","2500 U SC daily (low–intermediate risk); 5000 U SC daily (high risk)."],["Minimum prophylaxis after arthroplasty or hip fracture?","7–10 days (4–6 weeks if cancer or past VTE)."],["Can DVT be diagnosed clinically?","No; objective testing is always needed."],["Wells DVT: which item scores −2?","Alternative diagnosis at least as likely as DVT."],["Wells DVT cut-off for 'likely'?","Score greater than 1."],["Meaning of a positive D-dimer?","Nothing on its own; it is non-specific."],["DVT unlikely + negative D-dimer?","DVT excluded, no imaging needed."],["DVT likely, ultrasound negative, D-dimer positive: next step?","Repeat ultrasound in 5–7 days, without anticoagulation in the meantime."],["Wells PE cut-off for 'likely'?","Score greater than 4."],["What V/Q pattern indicates PE?","Mismatched defects: ventilated but not perfused."],["When is V/Q preferred over CTPA?","Young people (especially women) with a normal CXR; renal impairment."],["Non-diagnostic V/Q: next test?","Bilateral leg compression ultrasound."],["Rivaroxaban regimen for VTE?","15 mg bid for 21 days, then 20 mg daily."],["Apixaban regimen for VTE?","10 mg bid for 7 days, then 5 mg bid."],["When can LMWH stop during warfarin initiation?","After at least 5 days and once INR >1.9."],["Minimum duration of anticoagulation for VTE?","3 months."],["Anticoagulant for VTE in pregnancy?","Therapeutic LMWH."],["Duration for VTE with a reversible major risk factor?","3 months."],["REVERSE: who can stop after 6 months?","Women with 0–1 of: age >65, BMI >30, D-dimer >250, post-thrombotic signs."],["Weak vs strong inherited thrombophilias?","Weak: factor V Leiden, prothrombin gene (heterozygous). Strong: protein C, protein S, antithrombin deficiency."],["Why not test protein C or S on warfarin?","Warfarin lowers them, giving falsely low results."],["Indications for a thrombophilia screen?","Unprovoked VTE, age <55, recurrent, family history, unusual site."]]},

{id:"w10-anticoag", title:"Pharmacology and Reversal of Anticoagulants", who:"Dr. Martha Louzada", y:3, mins:12,
big:"Each anticoagulant hits a known spot in the cascade, and that target predicts everything else: heparins need antithrombin, warfarin starves the vitamin K–dependent factors, DOACs block Xa or thrombin directly. How it's cleared and how it's measured tell you who can take it, and the target tells you the antidote.",
los:["Discuss the mechanism of action of heparins","List the common side effects and complications of heparins","List possible antidotes to heparins","Outline the oral anticoagulants and their mechanisms of action","Overview the major adverse events and antidotes of oral anticoagulants","Overview the mechanism of action and therapeutic indications of fondaparinux and IV direct thrombin inhibitors"],
secs:[
{t:"Who gets anticoagulated, and the trade-off", lo:[4], y:"M", h:`
<p class="why">Anticoagulation is always a balance: preventing clots against causing bleeding.</p>
<p><b>Indications</b>: VTE treatment (provoked and unprovoked) and prophylaxis (surgical and medical patients), <b>atrial fibrillation</b> (stroke prevention), mechanical heart valves, arterial thrombosis.</p>
<p>Weigh <b>benefit</b> (preventing recurrent VTE or stroke) against <b>risk</b> (bleeding), plus patient preference, convenience and cost.</p>
<p><b>Shared contraindications</b>: <span class="k">active bleeding</span>, recent CNS surgery, <span class="k">platelets &lt;30 × 10⁹/L</span>. For warfarin also: known hemostatic defect, unreliable patient or no lab monitoring, liver disease (relative), <b>pregnancy</b>.</p>
`},
{t:"Unfractionated heparin (UFH)", lo:[1,2,3], y:"H", h:`
<p class="why">UFH is the short-acting, fully reversible, kidney-independent option: ICU, dialysis, bypass, cath lab.</p>
<ul><li>A mix of sulfated sugar chains (mean MW 15,000, range 3,000–30,000; ~45 sugars), from pig gut or beef lung.</li>
<li><b>Mechanism</b>: a specific <b>pentasaccharide</b> (in ~30% of chains) binds <span class="k">antithrombin</span> and changes its shape, speeding its inhibition of <b>thrombin and Xa &gt;1000-fold</b>.</li>
<li>To inhibit <b>thrombin</b>, the chain must also bridge to thrombin, which needs <b>≥18 sugars</b>. Xa inhibition needs only the pentasaccharide. So UFH (long chains) hits thrombin and Xa equally.</li>
<li>Half-life <b>60–90 min</b>; cleared by the liver/reticuloendothelial system, so <span class="k">safe in renal failure</span>.</li>
<li><b>Monitoring</b>: <span class="k">aPTT</span> 2–4× daily, target <b>60–80 s (1.5–2.5× baseline)</b>, or anti-Xa level 0.3–0.7 U/mL (expensive).</li>
<li><b>Reversal</b>: <span class="k">protamine sulfate</span> 10 mg per 1,000 units of heparin, IV slowly; works immediately. Max 100 mg at once: too much causes hypotension, anaphylactoid reactions and itself has a weak anticoagulant effect.</li></ul>
<p class="small">Main uses: coating for dialysis and bypass circuits, ECMO, acute coronary syndromes. Adverse effects: bleeding, osteoporosis, HIT (all more than with LMWH).</p>
`},
{t:"Low molecular weight heparin (LMWH)", lo:[1,2,3], y:"H", h:`
<p class="why">LMWH is the everyday injectable: predictable, no monitoring, home treatment, but the kidneys clear it.</p>
<ul><li>Made by breaking UFH into shorter chains (MW 3,000–7,000, mean 5,000 ≈ 15 sugars) that keep the pentasaccharide.</li>
<li>Still works through <b>antithrombin</b>, but most chains are too short to bridge thrombin: <span class="k">strong anti-Xa, weak anti-IIa</span> (anti-Xa:anti-IIa 2:1 to 4:1). That's why it <b>doesn't prolong the aPTT</b>.</li>
<li>Binds less to proteins and cells → &gt;90% bioavailable, predictable dose response, <b>no routine monitoring</b>. If needed (pregnancy, renal failure), measure <b>anti-Xa</b> levels at peak: 0.5–1.0 U/mL with twice-daily dosing, 1.0–2.0 U/mL once daily.</li>
<li>Dalteparin (Fragmin), tinzaparin (Innohep), enoxaparin (Lovenox). <b>Always SC</b>, dose by indication and product. Half-life 3–6 h, peak 3–5 h.</li>
<li><span class="k">Cleared by the kidneys</span>: half-life prolonged in renal failure.</li>
<li><b>Reversal</b>: protamine reverses the anti-IIa effect but <span class="k">only partly the anti-Xa effect</span>. If LMWH was given within 8 h: protamine 1 mg per 100 anti-Xa units (1 mg enoxaparin = 100 anti-Xa units); a second dose of 0.5 mg per 100 units if bleeding continues.</li></ul>
<table class="tbl"><tr><th></th><th>UFH</th><th>LMWH</th></tr>
<tr><td>Bleeding</td><td>Yes</td><td>Less</td></tr>
<tr><td>HIT</td><td>Yes</td><td><span class="k">3× less</span> (thrombocytopenia lecture: 10× less)</td></tr>
<tr><td>Osteoporosis</td><td>Yes</td><td>Less</td></tr>
<tr><td>Accumulates in renal failure</td><td>No</td><td><b>Yes</b></td></tr>
<tr><td>Predictable pharmacokinetics</td><td>No</td><td>Yes</td></tr>
<tr><td>Treatment at home</td><td>No</td><td>Yes</td></tr>
<tr><td>Monitoring</td><td>aPTT</td><td>Anti-Xa only if needed</td></tr></table>
<p class="small">Main LMWH uses: VTE treatment and prophylaxis; long-term treatment of cancer-associated thrombosis.</p>
`},
{t:"Warfarin (vitamin K antagonist)", lo:[4,5], y:"H", h:`
<p class="why">Warfarin's slow onset and narrow window explain the overlap with heparin, the INR checks and the reversal table.</p>
<ul><li><b>Mechanism</b>: blocks <b>VKORC1</b> (vitamin K epoxide reductase), so vitamin K can't be recycled. Without it, the liver can't carboxylate glutamate residues on <span class="k">II, VII, IX, X, protein C and protein S</span>; the factors can't bind calcium and phospholipid, so they don't work.</li>
<li>Its effect depends on each factor's half-life: <b>VII 3–8 h</b>, protein C 8–14 h, IX 24 h, protein S 30–42 h, X 40–50 h, <b>II 60–72 h</b>. The INR rises early (VII), but real anticoagulation needs thrombin (II) to fall, which takes days.</li>
<li>Proteins C and S fall early too, so warfarin alone is briefly <b>prothrombotic</b>: <span class="k">overlap with UFH or LMWH for 5–7 days</span>.</li>
<li>No standard dose (average ~4 mg/day): genetics, diet and many drug interactions change it. Binds albumin.</li>
<li><b>INR</b> every 1–2 days at first, then up to every 4–6 weeks. Targets: <span class="k">VTE, atrial fibrillation, peripheral arterial disease: 2.0–3.0</span>. Mechanical valves: <b>2.5–3.5</b> for mitral (or mitral + aortic), 2.0–3.0 for aortic or bioprosthetic.</li>
<li>Uses: VTE, atrial fibrillation, valvular disease, <b>mechanical valves (warfarin only, not DOACs)</b>, arterial thrombosis. Contraindicated in <b>pregnancy</b>.</li></ul>
<table class="tbl"><tr><th>Situation</th><th>Management</th></tr>
<tr><td>INR above range but &lt;5.0, no significant bleeding</td><td>Lower or omit a dose, monitor more often, resume at a lower dose (no change if only minimally high)</td></tr>
<tr><td>INR ≥5.0 but &lt;9.0, no significant bleeding</td><td>Omit 1–2 doses and monitor; or omit and give vitamin K ≤5 mg PO if bleeding risk is high; 2–4 mg PO if urgent surgery (INR falls within 24 h)</td></tr>
<tr><td>INR ≥9.0, no significant bleeding</td><td>Hold warfarin, vitamin K 5–10 mg PO (INR falls in 24–48 h), monitor</td></tr>
<tr><td><b>Serious bleeding</b> at any INR</td><td>Hold warfarin, <span class="k">vitamin K 10 mg slow IV + PCC</span> (or FFP); vitamin K can be repeated every 12 h</td></tr>
<tr><td><b>Life-threatening bleeding</b></td><td>Hold warfarin, <span class="k">PCC</span> (or FFP) + vitamin K 10 mg slow IV; repeat as needed by INR</td></tr></table>
`},
{t:"Direct oral anticoagulants (DOACs)", lo:[4,5], y:"H", h:`
<p class="why">DOACs are now first choice for most VTE and atrial fibrillation. Know the target, the renal clearance and the antidote for each.</p>
<table class="tbl"><tr><th></th><th>Warfarin</th><th>Rivaroxaban</th><th>Apixaban</th><th>Edoxaban</th><th>Dabigatran</th></tr>
<tr><td>Target</td><td>VKORC1</td><td><span class="k">Xa</span></td><td><span class="k">Xa</span></td><td><span class="k">Xa</span></td><td><span class="k">Thrombin (IIa)</span></td></tr>
<tr><td>Dosing</td><td>Variable, OD</td><td>Fixed, OD</td><td>Fixed, BID</td><td>Fixed, OD</td><td>Fixed, BID (prodrug)</td></tr>
<tr><td>Bioavailability</td><td>100%</td><td>60–80%</td><td>60%</td><td>60–80%</td><td>6%</td></tr>
<tr><td>Peak</td><td>4–5 days</td><td>2–4 h</td><td>1–2 h</td><td>1–3 h</td><td>1–3 h</td></tr>
<tr><td>Half-life</td><td>40 h</td><td>7–11 h</td><td>12 h</td><td>7–11 h</td><td>8–15 h</td></tr>
<tr><td>Renal clearance</td><td>0</td><td>33%</td><td>25%</td><td>50%</td><td>80%</td></tr>
<tr><td>Interactions</td><td>Numerous</td><td>3A4/P-gp</td><td>3A4/P-gp</td><td>3A4/P-gp</td><td>P-gp</td></tr></table>
<div class="cmp"><div><h5>Pros</h5><ul><li>Rapid onset, predictable effect, fixed dose</li><li>Specific target, wide therapeutic window</li><li>No routine monitoring, few food/drug interactions</li><li>Short half-life</li></ul></div><div><h5>Cons</h5><ul><li>Renal elimination (dabigatran most)</li><li>Hard to monitor; potential overuse</li><li>High cost</li><li>Short half-life (missed doses matter)</li></ul></div></div>
<p><b>Drug interactions</b>: <span class="k">P-gp or strong CYP3A4 inhibitors raise levels → bleeding</span> (amiodarone, verapamil, dronedarone, clarithromycin, azoles such as ketoconazole, ritonavir, cyclosporine, tacrolimus). Inducers lower levels → thrombosis (rifampin, carbamazepine, phenytoin, phenobarbital, St. John's wort).</p>
<p><b>Antidotes</b>: <span class="k">idarucizumab</span> for dabigatran (IV, single 5 g dose as two 2.5 g vials, for uncontrollable bleeding or urgent surgery); <span class="k">andexanet alfa</span> (ANNEXA-A and ANNEXA-R trials, FDA approved) for Xa inhibitors. PCC is used where andexanet isn't available.</p>
<p class="small">Dabigatran: GI upset, most renal accumulation, "least reversible" on the VTE lecture's slide (written before idarucizumab was widely available).</p>
`},
{t:"Fondaparinux and IV direct thrombin inhibitors", lo:[6], y:"M", h:`
<p class="why">These are the "special situations" drugs, above all HIT, where any heparin is forbidden.</p>
<table class="tbl"><tr><th></th><th>Fondaparinux</th><th>Hirudins (bivalirudin, lepirudin, desirudin)</th><th>Argatroban</th></tr>
<tr><td>What it is</td><td>Synthetic copy of heparin's pentasaccharide (MW 1728), higher affinity for AT</td><td>Leech protein (65 amino acids) and analogues; bind thrombin directly, irreversibly, at <b>two sites</b> (bivalent)</td><td>Small <b>univalent</b> direct thrombin inhibitor</td></tr>
<tr><td>Mechanism</td><td>AT-dependent, <span class="k">pure anti-Xa</span> (higher than LMWH)</td><td colspan="2"><span class="k">Direct thrombin inhibitors: don't need antithrombin</span>; also inhibit fibrin-bound thrombin (heparin can't)</td></tr>
<tr><td>Route / dose</td><td>SC. Prophylaxis 2.5 mg daily. Treatment &lt;50 kg 5 mg, 50–100 kg 7.5 mg, &gt;100 kg 10 mg daily</td><td>IV</td><td>IV infusion 1–2 µg/kg/min, no bolus (0.5 µg/kg/min in ICU/trauma)</td></tr>
<tr><td>Half-life</td><td><b>17 h</b> (peak ~5 h)</td><td>Hirudin 80 min; bivalirudin 25–35 min</td><td>45 min</td></tr>
<tr><td>Monitoring</td><td>Not needed</td><td>aPTT 1.5–2.5× baseline</td><td>aPTT 1.5–3.0× baseline, q6h for 24 h then at least q12h</td></tr>
<tr><td>Cleared by</td><td><span class="k">Kidneys</span> (unchanged in urine)</td><td>Kidneys (bivalirudin 20% renal, 80% enzymatic)</td><td><span class="k">Liver (80%)</span>, 20% renal</td></tr>
<tr><td>Reversal</td><td>None specific; recombinant FVIIa can be used</td><td>None</td><td>None</td></tr>
<tr><td>Limits</td><td>Long half-life in bleeding; renal failure</td><td>Immunogenic (anaphylaxis on re-exposure), ICH with thrombolytics in MI, expensive, needs admission</td><td>Hepatic failure; needs admission</td></tr></table>
<p>Uses of the IV DTIs: <span class="k">HIT</span> and acute coronary syndrome with PCI. Fondaparinux is also an alternative in HIT and when a patient reacts to LMWH.</p>
<div class="case">A woman on rivaroxaban for PE develops menorrhagia; switched to dalteparin, she gets a generalised rash, which continues on tinzaparin. On fondaparinux 7.5 mg SC daily the rash resolves: a synthetic pentasaccharide avoids reactions to heparin-derived products.</div>
`},
{t:"Reversal at a glance", lo:[3,5], y:"H", h:`
<p class="why">"Patient on X is bleeding: what do you give?" One table for the whole week.</p>
<table class="tbl"><tr><th>Drug</th><th>Monitor with</th><th>Reverse with</th></tr>
<tr><td>UFH</td><td>aPTT (anti-Xa)</td><td><span class="k">Protamine</span>: 10 mg per 1,000 U, max 100 mg; full reversal</td></tr>
<tr><td>LMWH</td><td>Anti-Xa (if needed)</td><td>Protamine: 1 mg per 100 anti-Xa U if &lt;8 h; <b>partial</b></td></tr>
<tr><td>Fondaparinux</td><td>–</td><td>No specific antidote; rFVIIa</td></tr>
<tr><td>Warfarin</td><td>INR</td><td><span class="k">PCC + IV vitamin K</span> (FFP if no PCC)</td></tr>
<tr><td>Dabigatran</td><td>–</td><td><span class="k">Idarucizumab</span></td></tr>
<tr><td>Rivaroxaban, apixaban, edoxaban</td><td>–</td><td><span class="k">Andexanet alfa</span> (or PCC)</td></tr>
<tr><td>Argatroban, bivalirudin</td><td>aPTT</td><td>None: short half-life, stop the infusion</td></tr></table>
`}
],
rr:["Heparins work via antithrombin. UFH: thrombin + Xa equally (≥18 sugars to bridge thrombin); LMWH: mostly anti-Xa (2–4:1), so no aPTT change.","UFH: t½ 60–90 min, liver clearance (safe in renal failure), aPTT 60–80 s (1.5–2.5×), protamine 10 mg/1000 U (max 100 mg).","LMWH: SC, t½ 3–6 h, no monitoring (anti-Xa if pregnant/renal), renally cleared, protamine only partial. Less bleeding, osteoporosis and HIT than UFH; home treatment.","Warfarin: blocks VKORC1 → ↓ II, VII, IX, X, C, S. VII falls first (3–8 h), II last (60–72 h); protein C falls early → overlap heparin 5–7 d.","INR 2–3 for VTE/AF; 2.5–3.5 mechanical mitral. Serious/life-threatening bleed: hold, vit K 10 mg IV + PCC (or FFP).","DOACs: rivaroxaban, apixaban, edoxaban = Xa; dabigatran = thrombin (80% renal, prodrug, 6% bioavailable). P-gp/3A4 inhibitors ↑ bleeding; inducers (rifampin, carbamazepine, phenytoin, St John's wort) ↑ clots.","Antidotes: idarucizumab (dabigatran, 5 g IV), andexanet (Xa inhibitors), protamine (heparins), PCC + vit K (warfarin).","Fondaparinux: synthetic pentasaccharide, pure anti-Xa, SC, t½ 17 h, renal, no antidote. IV DTIs (bivalirudin, argatroban: liver) need no AT; used for HIT and PCI."],
cards:[["How do heparins work?","Bind antithrombin through a pentasaccharide and accelerate its inhibition of thrombin and Xa (>1000×)."],["Why does UFH inhibit thrombin but LMWH mostly doesn't?","Thrombin inhibition needs chains ≥18 sugars to bridge AT and thrombin; most LMWH chains are shorter."],["UFH half-life and clearance?","60–90 minutes; liver/RES, so safe in renal failure."],["How is UFH monitored and the target?","aPTT, 60–80 s (1.5–2.5× baseline); or anti-Xa 0.3–0.7 U/mL."],["Protamine dose for UFH?","10 mg per 1,000 units heparin, slow IV, max 100 mg."],["Why does LMWH not prolong the aPTT?","High anti-Xa to anti-IIa ratio (2:1 to 4:1)."],["When would you measure anti-Xa levels on LMWH?","Pregnancy, renal failure (or extremes of weight)."],["How is LMWH cleared?","By the kidneys; accumulates in renal failure."],["Does protamine fully reverse LMWH?","No: reverses anti-IIa but only partially anti-Xa."],["Enzyme warfarin inhibits?","Vitamin K epoxide reductase (VKORC1)."],["Which vitamin K–dependent factor falls first on warfarin? Last?","Factor VII (t½ 3–8 h) first; prothrombin II (60–72 h) last."],["Why overlap warfarin with heparin?","Warfarin takes days to lower thrombin and lowers protein C early (prothrombotic); overlap 5–7 days."],["Target INR for VTE or atrial fibrillation?","2.0–3.0"],["Target INR for a mechanical mitral valve?","2.5–3.5"],["Warfarin, INR 6, no bleeding?","Omit 1–2 doses and monitor (or omit and give vitamin K ≤5 mg PO if high bleeding risk)."],["Warfarin with life-threatening bleeding?","Hold warfarin, give PCC (or FFP) plus vitamin K 10 mg slow IV."],["Which DOAC targets thrombin?","Dabigatran"],["Which DOAC has the highest renal clearance?","Dabigatran (80%)."],["Effect of rifampin or carbamazepine on DOACs?","Induce P-gp/CYP3A4, lower levels, raise thrombosis risk."],["Antidote for dabigatran and dose?","Idarucizumab 5 g IV (two 2.5 g vials)."],["Antidote for Xa inhibitors?","Andexanet alfa"],["Which anticoagulant for a mechanical heart valve?","Warfarin (VKA)"],["What is fondaparinux?","Synthetic heparin pentasaccharide; AT-dependent pure anti-Xa, SC, t½ 17 h, renally cleared."],["Do direct thrombin inhibitors need antithrombin?","No."],["Two main uses of IV direct thrombin inhibitors?","HIT and acute coronary syndrome/PCI."]]}
]},
{name:"4 · Reading the evidence", lectures:[
{id:"w10-appraisal", title:"Critical Appraisal: Clinical Trial Design", who:"Dr. Pallav Garg", y:2, mins:9,
big:"A trial result is only as good as its design: randomisation and blinding protect against bias and confounding, the analysis must follow what was randomised, and the numbers (p-value, confidence interval, ARR, NNT) tell you whether a difference is real and whether it matters.",
los:["Explain bias, chance and confounding, and how trial design minimises each","Describe randomisation, blinding and the strengths and limits of randomised trials","Distinguish superiority, non-inferiority and equivalence trials, and intention-to-treat from per-protocol analysis","Interpret endpoints, p-values, confidence intervals, type I and II error, power and sample size","Calculate absolute risk reduction, relative risk, relative risk reduction and number needed to treat","Distinguish internal from external validity and interpret subgroup analyses"],
secs:[
{t:"Evidence-based medicine and study designs", lo:[1], y:"M", h:`
<p class="why">Know where a randomised trial sits among study designs, and why it's only ethical when nobody knows the answer.</p>
<p><b>Evidence-based medicine</b> sits where three things overlap: the <b>best research evidence</b>, <b>clinical expertise</b> and <b>patient values</b>.</p>
<table class="tbl"><tr><th>Descriptive</th><th>Analytical: observational</th><th>Analytical: experimental</th></tr>
<tr><td>Correlational; qualitative studies (interviews); case studies and reports</td><td>Cohort, case-control, cross-sectional</td><td><span class="k">Randomised controlled trial</span>, non-randomised trial, community trial</td></tr></table>
<p><b>Equipoise</b>: an ethical concept. A trial is only ethical where there is <b>genuine uncertainty</b>. Two conditions: (1) no evidence that any treatment in the trial is better than another, and (2) no evidence that a therapy outside the trial is better than those being tested.</p>
`},
{t:"Bias, chance and confounding", lo:[1], y:"H", h:`
<p class="why">The three ways a result can be wrong. Each has a different fix.</p>
<table class="tbl"><tr><th></th><th>Chance</th><th>Bias</th></tr>
<tr><td>Type of error</td><td>Random</td><td><span class="k">Systematic</span>: favours some outcomes over others</td></tr>
<tr><td>Larger sample</td><td>Errors cancel out in the long run</td><td><span class="k">Does not cancel out</span>, whatever the sample size</td></tr>
<tr><td>Result</td><td><b>Imprecise</b></td><td><b>Inaccurate</b></td></tr></table>
<p><b>Bias</b> enters when data are gathered (sampling) or analysed, and undermines <b>internal validity</b>. Avoid it at the <b>design</b> stage. Types: selection bias; <b>lead time bias</b> (survival looks longer because screening found the disease earlier); <b>length time bias</b> (screening picks up more slowly progressing cases, so survival looks longer); information bias (recall, measurement, misclassification); publication bias. To minimise: randomise, double-blind, and analyse what was randomised (intention to treat).</p>
<p><b>Confounding</b>: an apparent direct, causal link between an exposure and an outcome that actually exists because of an unconsidered third variable. A confounder must:</p>
<ol class="steps"><li>be a risk factor for the outcome (disease);</li><li>be associated with the exposure in the population; and</li><li><span class="k">not lie on the causal pathway</span> between exposure and disease.</li></ol>
<p><b>Control for confounding</b>: in trials, <span class="k">randomisation</span>; in observational studies, restriction, matching, stratification, multivariable techniques.</p>
`},
{t:"Randomisation and blinding", lo:[2], y:"H", h:`
<p class="why">These are the two design features that make an RCT trustworthy.</p>
<div class="cmp"><div><h5>Randomised study</h5><ul><li>Treatment allocated <b>randomly</b> (e.g. drug-eluting vs bare metal stent), reducing bias</li><li>Measured <b>and unmeasured</b> covariates expected to balance between groups</li><li>Confounding is not a threat to internal validity; the observed difference is an unbiased estimate of the true difference</li></ul></div><div><h5>Observational study</h5><ul><li>Analysed by the treatment actually received</li><li>Why a patient got a treatment may be confounded (sicker patients got the older stent)</li></ul></div></div>
<p>A well-conducted RCT is the <span class="k">most reliable method and the highest level of evidence</span>, the gold standard for testing a hypothesis and making causal inferences. Disadvantages: patients aren't randomly <i>selected</i> from the population (so results may not generalise; e.g. the COURAGE trial), and trials are expensive and slow.</p>
<p><b>Blinding</b>: outcomes should be assessed without knowing the treatment assignment, especially when endpoints are <b>subjective</b>. Where no standard therapy exists, blinding needs a placebo.</p>
<table class="tbl"><tr><th>Term</th><th>Who doesn't know the allocation</th></tr>
<tr><td>Open label</td><td>Everyone knows</td></tr>
<tr><td>Single blind</td><td>Either the patient or the clinician</td></tr>
<tr><td><span class="k">Double blind</span></td><td>Patient and investigators</td></tr>
<tr><td>Triple blind</td><td>Patient, investigators and analysts</td></tr>
<tr><td>Unblinding</td><td>Allocation disclosed</td></tr></table>
`},
{t:"Trial phases, protocol and designs", lo:[2,3], y:"H", h:`
<table class="tbl"><tr><th>Phase</th><th>Objective</th><th>Usual number</th></tr>
<tr><td>1</td><td>Safety (not efficacy); find a tolerated dose</td><td>10–30</td></tr>
<tr><td>2</td><td>Efficacy and safety</td><td>50–100</td></tr>
<tr><td>3</td><td>Compare with standard therapy (or placebo if none) in a large trial</td><td>100–1,000</td></tr>
<tr><td>4</td><td>Post-marketing surveillance: late, rare adverse events</td><td>&gt;1,000</td></tr></table>
<p><b>A study protocol</b> covers: background and rationale, objective, design, eligibility, enrolment and randomisation, treatments, <b>primary and secondary endpoints</b>, clinical evaluations, statistics (sample size, power, analysis plan), data collection, data safety monitoring, and the plain-language consent form. The <b>CONSORT diagram</b> tracks every participant through enrolment, allocation, follow-up and analysis.</p>
<p><b>RCT designs</b>: placebo control (no standard therapy); standard therapy vs experimental; standard therapy + placebo vs standard + experimental (combination); <b>2 × 2 factorial</b> (placebo, A, B, A + B); <b>cross-over</b> (each patient gets both, with a washout between).</p>
<table class="tbl"><tr><th>Trial type</th><th>Aims to show the new treatment is…</th></tr>
<tr><td><b>Superiority</b></td><td>Better than the comparator</td></tr>
<tr><td><b>Non-inferiority</b></td><td>Not worse by more than a pre-stated margin (<span class="k">delta</span>)</td></tr>
<tr><td><b>Equivalence</b></td><td>Different only by a clinically unimportant amount: the true difference lies between a lower and upper margin</td></tr></table>
<p>The <b>non-inferiority margin (delta)</b> must be <span class="k"><b>pre-specified</b></span>, based on clinical judgement and statistics. It is the most efficacy you are willing to give up. A positive non-inferiority trial means the new therapy is better than, or no worse than the control by more than delta.</p>
`},
{t:"Intention-to-treat vs per-protocol", lo:[3], y:"H", h:`
<p class="why">"Analyse what you randomised" is the single most common appraisal question.</p>
<div class="cmp"><div><h5>Intention-to-treat (ITT)</h5><ul><li>Analyse by the group <b>assigned</b>, not by treatment received (includes those who got the wrong drug, stopped, died or were lost)</li><li>De facto standard; required by most journals and regulators</li><li><b>Pros</b>: keeps the balance from randomisation; <span class="k">unbiased estimate</span> of effect; closer to the real world</li><li><b>Cons</b>: may be too conservative with non-adherence; hard to interpret if many cross over</li></ul></div>
<div><h5>Per-protocol (PP)</h5><ul><li>Only patients who completed the assigned treatment</li><li>Usually gives a <b>larger</b> effect estimate</li><li><b>Concerns</b>: groups are no longer balanced (breaks randomisation); dropouts may differ (sicker patients excluded from the treated arm), making the drug look better; smaller sample, less power</li><li>Not real life: <span class="k">likely to exaggerate the effect</span></li></ul></div></div>
`},
{t:"Endpoints", lo:[4], y:"H", h:`
<ul><li><b>Primary endpoint</b>: the main outcome. It drives the sample size and power. Ideally <b>one</b>, defined before the study starts; clinically relevant, biologically important and assessable without bias; frequent enough to give power; assessed over a sensible time frame.</li>
<li>Usually <b>binary</b> ("success" or "failure"); groups are compared by the difference in event rates (P1 − P2). A superiority trial tests the <b>null hypothesis</b> H0: P1 − P2 = 0 against the alternative HA: P1 − P2 ≠ 0.</li>
<li><b>Composite endpoint</b>: two or more binary events (common in cardiovascular trials); a patient with <b>any</b> component counts, and <span class="k">all components are weighted equally</span>. Include the events of interest and "anything worse" such as death, to avoid competing-risk bias.</li></ul>
<div class="cmp"><div><h5>Composite: advantage</h5><ul><li>More events → <b>smaller sample size</b> for the same power</li></ul></div><div><h5>Composite: disadvantages</h5><ul><li>Components treated as equal regardless of clinical importance</li><li><span class="k">Misleading if the effect is driven by a softer component</span></li><li>Hard to interpret if components move in opposite directions (bleeding vs ischemic)</li></ul></div></div>
`},
{t:"P-values, confidence intervals, error and power", lo:[4], y:"H", h:`
<p class="why">Definitions to know word for word.</p>
<ul><li><span class="k">p-value</span>: the probability of observing what we observed, or something more extreme, <b>if the null hypothesis is true</b>. ≤0.05 is usually called significant; some trials demand more (e.g. 0.025).</li>
<li>Numbers matter, not just percentages: 10% vs 20% event rates give p = 0.53 with 10 patients (1 vs 2 events), 0.16 with 50, and <b>0.048</b> with 100.</li>
<li><b>Confidence interval</b>: if the 95% CI for the difference excludes zero, the result is significant at p &lt;0.05; the further it is from zero, the smaller the p-value. A CI crossing zero (e.g. p = 0.20) = superiority not shown.</li>
<li>One-sided test: difference expected in one direction only; needs a smaller sample. <b>Two-sided</b>: direction unknown; the usual choice.</li></ul>
<table class="tbl"><tr><th></th><th>What happens</th><th>Also called</th><th>Usual setting</th></tr>
<tr><td><span class="k">Type I error (α)</span></td><td>Finds a difference that isn't real</td><td>False positive</td><td>0.05</td></tr>
<tr><td><span class="k">Type II error (β)</span></td><td>Misses a difference that is real</td><td>False negative</td><td>–</td></tr>
<tr><td><b>Power</b> = 1 − β</td><td>Probability of finding a true difference</td><td>–</td><td>≥80%</td></tr></table>
<p><b>Sample size</b> depends on: the expected difference between groups (Δ = P1 − P2), the response rate in one (usually the control) group, α, power, one- vs two-sided test, and the expected drop-out and non-compliance.</p>
`},
{t:"Quantifying treatment effects: ARR, RRR, NNT", lo:[5], y:"H", h:`
<p class="why">You will be asked to calculate these. Practise with the lecture's stroke example.</p>
<table class="tbl"><tr><th>Measure</th><th>Formula</th></tr>
<tr><td>Absolute risk (AR)</td><td>Events in a group ÷ people in that group</td></tr>
<tr><td><span class="k">Absolute risk reduction (ARR)</span></td><td>AR control − AR treatment</td></tr>
<tr><td><span class="k">Relative risk (RR)</span></td><td>AR treatment ÷ AR control</td></tr>
<tr><td><span class="k">Relative risk reduction (RRR)</span></td><td>1 − RR = (AR control − AR treatment) ÷ AR control</td></tr>
<tr><td><span class="k">Number needed to treat (NNT)</span></td><td>1 ÷ ARR: how many must be treated to prevent one bad outcome</td></tr></table>
<div class="case">Stroke: placebo 20% per year, treatment 15% per year.<br>ARR = 0.20 − 0.15 = <b>0.05 (5%)</b>. RR = 0.15 ÷ 0.20 = <b>0.75</b>. RRR = 1 − 0.75 = <b>25%</b>. NNT = 1 ÷ 0.05 = <b>20</b>.</div>
<p class="small">The RRR (25%) sounds more impressive than the ARR (5%). Always ask for the absolute numbers.</p>
`},
{t:"Validity and subgroup analysis", lo:[6], y:"M", h:`
<div class="cmp"><div><h5>Internal validity</h5><ul><li>Was the method correct (randomisation, blinding, analysis)?</li></ul></div><div><h5>External validity</h5><ul><li>Is the sample representative of the population?</li><li>How <b>generalisable</b> are the findings?</li></ul></div></div>
<p><b>Subgroup analyses</b> ask whether the effect differs between types of patients. But:</p>
<ul><li>Many subgroups = <span class="k">multiple testing → false positives</span>.</li>
<li>Subgroups are <b>underpowered</b> → false negatives are common too.</li>
<li>Pre-specify them, interpret cautiously, and treat findings as <span class="k">hypothesis-generating</span>, to be tested in further trials.</li></ul>
`}
],
rr:["EBM = best evidence + clinical expertise + patient values. Equipoise: trials only where genuine uncertainty exists.","Chance = random, imprecise, shrinks with sample size. Bias = systematic, inaccurate, doesn't shrink; prevent it at design (randomise, blind, ITT).","Lead time bias: earlier detection inflates survival. Length time bias: screening finds slow disease.","Confounder: linked to exposure, risk factor for outcome, not on the causal path. Randomisation balances measured and unmeasured confounders.","Blinding: single (patient or clinician), double (patient + investigators), triple (+ analysts). Vital for subjective endpoints.","Phases: 1 safety/dose (10–30), 2 efficacy (50–100), 3 vs standard (100–1000), 4 post-marketing (>1000). Non-inferiority needs a pre-specified delta.","ITT: analyse as randomised, unbiased, conservative. Per-protocol: completers only, exaggerates effect.","p-value = probability of the result (or more extreme) if H0 true. Type I (α, 0.05) = false positive; type II (β) = false negative; power = 1 − β (≥80%).","ARR = ARc − ARt; RR = ARt/ARc; RRR = 1 − RR; NNT = 1/ARR. 20% vs 15%: ARR 5%, RR 0.75, RRR 25%, NNT 20.","Subgroups: multiple testing (false positives), underpowered (false negatives); hypothesis-generating only."],
cards:[["Three components of evidence-based medicine?","Best research evidence, clinical expertise, patient values."],["What is equipoise?","Genuine uncertainty about which treatment is better; required for a trial to be ethical."],["Bias vs chance?","Bias = systematic error, gives inaccurate results, not fixed by sample size. Chance = random error, gives imprecise results, shrinks with larger samples."],["Define lead time bias.","Apparent longer survival because screening detected disease earlier than clinical presentation."],["Define length time bias.","Apparent longer survival because screening picks up more slowly progressing cases."],["Three criteria for a confounder?","Risk factor for the outcome; associated with the exposure; not on the causal pathway."],["Why does randomisation control confounding?","Balances measured and unmeasured covariates between groups."],["Define double blind.","Both patient and investigators are unaware of treatment allocation."],["Main aim and size of a phase 1 trial?","Safety and tolerated dose; 10–30 patients."],["What is phase 4?","Post-marketing surveillance for late, rare adverse events (>1000 patients)."],["What is a non-inferiority margin (delta)?","Pre-specified maximum loss of efficacy acceptable for the new treatment to be called non-inferior."],["Define intention-to-treat analysis.","Analysis by assigned group, regardless of treatment actually received."],["Advantages of ITT?","Keeps randomisation balance, unbiased estimate, reflects the real world."],["Main problem with per-protocol analysis?","Breaks randomisation balance and tends to exaggerate the treatment effect."],["Advantage and main risk of a composite endpoint?","Smaller sample size; may be driven by a softer, less important component."],["Define the p-value.","Probability of observing the result, or more extreme, if the null hypothesis is true."],["Type I error?","False positive: finding a difference that doesn't exist (α, usually 0.05)."],["Type II error?","False negative: missing a true difference (β)."],["Define power and its usual minimum.","1 − β, the probability of detecting a true difference; usually ≥80%."],["Factors in a sample size calculation?","Expected difference, control event rate, α, power, one- vs two-sided, drop-out/non-compliance."],["95% CI for a difference excludes zero: meaning?","Statistically significant at p <0.05."],["Formula for NNT?","1 ÷ absolute risk reduction."],["Control 20%, treatment 15%: ARR, RR, RRR, NNT?","ARR 5%, RR 0.75, RRR 25%, NNT 20."],["Internal vs external validity?","Internal: was the method sound. External: are results generalisable to the population."],["Two problems with subgroup analyses?","Multiple testing → false positives; underpowered → false negatives."]]}
]}

]});

/* ============ WEEK 11 — WHITE CELLS, LEUKEMIA & MPNs ============ */
BK.weeks.push({
n:11, title:"White Cells, Leukemia & MPNs",
blurb:"Too many or too few white cells, the acute and chronic leukemias, the marrow tests that sort them, and the clonal disorders that push platelets and red cells up.",
groups:[
{name:"1 · Too many or too few white cells", lectures:[

{id:"w11-leukocytosis", title:"Approach to Leukocytosis", who:"Dr. Selay Lam", y:3, mins:10,
big:"Ask two questions of a high white count: which cell is high (myeloid or lymphoid) and is it mature or immature. Immature cells (blasts) mean acute leukemia and a same-day call; mature cells mean look for a reactive cause first, then prove clonality.",
los:["Identify and analyse CBC abnormalities involving leukocytosis","Formulate a differential diagnosis for leukocytosis","Determine the appropriate action for different cases of leukocytosis"],
secs:[
{t:"Normal counts and the first questions", lo:[1], y:"M", h:`
<p class="why">You can't call a count high until you know which cell it is and what normal looks like.</p>
<table class="tbl"><tr><th>Cell</th><th>Share of WBC</th><th>Notes</th></tr>
<tr><td><b>Total WBC</b></td><td><span class="k">4–10 × 10⁹/L</span></td><td>Always look at the <b>absolute</b> count of each cell, not just the percentage</td></tr>
<tr><td>Neutrophils</td><td>50–70%</td><td>3–5% are bands; life span about 5.4 days</td></tr>
<tr><td>Lymphocytes</td><td>25–35%</td><td>T and NK cells 80–85%, B cells 15–20%</td></tr>
<tr><td>Monocytes</td><td>4–6%</td><td>Largest cell in blood</td></tr>
<tr><td>Eosinophils</td><td>1–3%</td><td>Granulocyte</td></tr>
<tr><td>Basophils</td><td>0.4–1%</td><td>Granulocyte</td></tr></table>
<p>Leukocytosis is a high total WBC. Name it by the cell that is high: neutrophilia, lymphocytosis, eosinophilia, basophilia, monocytosis.</p>
<p>Before you build a differential, ask the lecturer's four questions:</p>
<ul><li><b>What?</b> Which cell line is high, one line or several, and how high?</li>
<li><b>When?</b> When did it start? Is there an old CBC? What's the trend?</li>
<li><b>How?</b> How is the patient affected? Any symptoms?</li>
<li><b>Why?</b> What's the cause, what can I do while waiting for a consult, and how urgently do I refer?</li></ul>
<p>A count rises because the marrow <b>makes more</b> or because fewer cells <b>leave</b> the blood (less destruction or less margination).</p>
`},
{t:"The master algorithm: lineage and maturity", lo:[1,2,3], y:"H", h:`
<p class="why">This one flowchart is the lecture. Every case starts with: myeloid or lymphoid, mature or immature.</p>
<table class="tbl"><tr><th></th><th>Myeloid (neutrophils, monos, eos, basos)</th><th>Lymphoid</th></tr>
<tr><td><b>Immature</b> (blasts on the film)</td><td><span class="k">AML</span></td><td><span class="k">ALL</span> (suspect in children and young patients with blasts)</td></tr>
<tr><td><b>Mature, primary</b> (marrow problem)</td><td>CML, CMML, other MPNs</td><td>CLL, other lymphoproliferative disorders</td></tr>
<tr><td><b>Mature, secondary</b> (reactive)</td><td colspan="2">Infection, inflammation, drugs or toxins, other cancers</td></tr></table>
<p><span class="k">More than 10% blasts is concerning for acute leukemia.</span> Acute leukemias come from blasts that proliferate fast with high cell turnover, so they cause emergencies.</p>
<div class="case"><b>Blasts on the film → call the on-call hematologist the day you get the result.</b> They will want to know whether the patient has <span class="k">DIC</span> (coagulopathy), <span class="k">leukostasis</span> (headache, chest pain, shortness of breath) or <span class="k">tumour lysis syndrome</span>.</div>
`},
{t:"Neutrophilia: the causes", lo:[2], y:"H", h:`
<p class="why">Most high neutrophil counts are reactive. Learn the reactive list well enough to rule it out before thinking of a marrow disease.</p>
<table class="tbl"><tr><th>Mechanism</th><th>Causes</th></tr>
<tr><td><b>More production: reactive</b></td><td>Tissue necrosis (burns, MI), <span class="k">infection</span> (with left shift), trauma, autoimmune disease, severe hemolytic anemia or ITP, metabolic (DKA, thyroid storm, pregnancy), drugs (<span class="k">steroids</span>, lithium, G-CSF), <span class="k">smoking</span>, other cancers</td></tr>
<tr><td><b>More production: marrow (primary)</b></td><td>MPNs: <span class="k">CML</span>, CMML, myelofibrosis, polycythemia vera; marrow infiltration by cancer; hereditary neutrophilia</td></tr>
<tr><td><b>Less destruction / demargination</b></td><td>Hyposplenism (prior splenectomy); less margination from β-agonists or epinephrine, exercise, seizures, surgery, stress; congenital leukocyte adhesion deficiency</td></tr></table>
<p class="small">The slide groups the reactive causes under the mnemonic <b>VITAMIN C</b>: Vascular/tissue necrosis, Infection, Trauma, Autoimmune, Metabolic, Iatrogenic, Neoplasm. The slide doesn't spell out the C; congenital (hereditary) fits.</p>
<p><b>Demargination</b>: about half the neutrophils in blood vessels stick to the vessel wall and aren't counted. Adrenaline, steroids and exercise make them let go, so the count jumps within minutes without the marrow making anything new.</p>
<p><b>History is extremely important</b>: vascular injury or burn, infection symptoms, autoimmune symptoms (joint pain or swelling, oral or genital ulcers, bowel symptoms, rash), smoking (with or without COPD), medications, constitutional symptoms or family history of cancer, pruritus and early satiety (think PV), prior splenectomy. <b>Exam</b>: vitals, gingival hyperplasia, splenomegaly.</p>
`},
{t:"Reactive or neoplastic neutrophilia?", lo:[1,3], y:"H", h:`
<p class="why">The blood film usually tells you which way to go before any gene test is back.</p>
<div class="cmp"><div><h5>Favours neoplasia</h5><ul><li><span class="k">Immature myeloid cells, including blasts</span></li><li><span class="k">WBC &gt;30 × 10⁹/L</span></li><li><span class="k">More eosinophils and/or basophils</span></li><li>Clonality: Philadelphia chromosome on cytogenetics, positive molecular tests</li></ul></div><div><h5>Favours reactive</h5><ul><li><span class="k">No promyelocytes or myeloblasts</span> in blood</li><li><span class="k">Toxic granules, vacuoles, Döhle bodies</span></li><li>Negative cytogenetics and molecular tests</li></ul></div></div>
<table class="tbl"><tr><th>Film finding</th><th>What it is</th></tr>
<tr><td><b>Toxic granules</b></td><td>Dark coarse granules: retained primary granules from rushed maturation. Bacterial infection, inflammation.</td></tr>
<tr><td><b>Toxic vacuoles</b></td><td>Holes where phagocytosed material is being digested. Bacterial infection.</td></tr>
<tr><td><b>Döhle bodies</b></td><td>Pale blue cytoplasmic patches, remnants of rough ER. Often with toxic granulation.</td></tr></table>
<p><b>Left shift vs CML.</b> Normal maturation goes myeloblast → promyelocyte → myelocyte → metamyelocyte → band → neutrophil. In a reactive <b>left shift</b> you see more bands and a few metamyelocytes. In <b>CML</b> you see every stage, often with <span class="k">high basophils and eosinophils</span>, and blasts are usually <span class="k">&lt;10% in chronic phase</span>.</p>
<p>A <b>leukoerythroblastic</b> picture (immature myeloid cells plus nucleated red cells) means the marrow is infiltrated or fibrosed, unless the patient has severe anemia driving it.</p>
<ol class="steps"><li><b>Rule out secondary causes</b>: CBC and film, infection work-up, CXR, abdominal ultrasound, metabolic and autoimmune work-up, age-appropriate cancer screening.</li>
<li><b>No secondary cause → likely a primary marrow problem (MPN). Establish clonality</b>: karyotype for the Philadelphia chromosome, <span class="k">FISH for t(9;22), BCR-ABL testing</span>, NGS (e.g. JAK2).</li></ol>
`},
{t:"Lymphocytosis", lo:[2,3], y:"H", h:`
<p class="why">In a young person it's usually a virus; in an older person a persistent lymphocytosis is CLL until flow cytometry says otherwise.</p>
<p><b>History</b>: <span class="k">age</span> above all, infection symptoms (flu-like, sick contacts), autoimmune symptoms, smoking and medications, constitutional symptoms, family history of cancer, prior splenectomy. <b>Exam</b>: lymphadenopathy, splenomegaly.</p>
<p><b>Investigations</b>: CBC and film; infection work-up (<b>mono</b>, CMV, HBV, HCV, HIV, TB, toxoplasmosis); CXR and abdominal ultrasound; metabolic and autoimmune work-up; age-appropriate cancer screen. <span class="k">Repeat in 4–6 weeks</span>.</p>
<ul><li><b>Viral infection is the commonest benign cause</b>, and <span class="k">EBV (infectious mononucleosis)</span> is most common in young people: sore throat, fever, night sweats, fatigue, sometimes weight loss; hepatosplenomegaly and lymphadenopathy. Diagnose with the <b>Monospot</b>. The film shows <b>reactive lymphocytes</b> with abundant cytoplasm that seems to wrap around neighbouring red cells.</li>
<li><b>Persists after 4–6 weeks with no secondary cause</b> → likely a primary lymphoproliferative disorder or <b>CLL</b>. The cells look mature on the film, so <span class="k">clonality is proven by flow cytometry</span>.</li></ul>
`},
{t:"Eosinophils, basophils and monocytes", lo:[2], y:"H", h:`
<table class="tbl"><tr><th>High cell</th><th>Benign causes on the slides</th></tr>
<tr><td><b>Eosinophilia</b></td><td>Drug reaction, allergy (asthma, allergic skin disease), lung disease (Churg-Strauss, Löffler pneumonia), <span class="k">parasites</span>, collagen vascular disease and vasculitis. Also MPN/MDS and lymphomas (Hodgkin and non-Hodgkin).</td></tr>
<tr><td><b>Basophilia</b></td><td>Drugs, hypersensitivity reactions, hypothyroidism. A high basophil count with neutrophilia points to <b>CML</b>.</td></tr>
<tr><td><b>Monocytosis</b></td><td>Chronic infection (<span class="k">TB</span>), bacterial endocarditis, malaria and rickettsia, SLE, ulcerative colitis, post-splenectomy</td></tr></table>
<p class="small">Monocytes do chemotaxis, phagocytosis, killing, tumour cytotoxicity and antigen presentation, and are essential against mycobacteria, fungi and protozoa.</p>
`},
{t:"Complications: leukostasis and tumour lysis", lo:[3], y:"H", h:`
<p class="why">These two (plus DIC) are why a high count with blasts is an emergency.</p>
<p><b>Leukostasis</b> is a <span class="k">medical emergency</span>, most often in AML or CML in blast crisis. A very high blast count clogs small vessels, so tissues are poorly perfused (headache, confusion, stroke, chest pain, shortness of breath). The WBC at which it appears depends on the disease, because blasts are big and sticky while mature lymphocytes are small:</p>
<table class="tbl"><tr><th>Disease</th><th>Usually seen with WBC</th></tr>
<tr><td>AML, ALL</td><td><span class="k">&gt;100 × 10⁹/L</span></td></tr>
<tr><td>CML</td><td>&gt;250</td></tr>
<tr><td>CLL (extremely rare)</td><td>&gt;400</td></tr></table>
<p><b>Tumour lysis syndrome</b>: tumour cells burst (on their own or with treatment) and dump their contents. Four lab findings: <span class="k">high uric acid, high potassium, high phosphate, low calcium</span> (phosphate binds calcium). These cause kidney failure, arrhythmias, seizures and death from multi-organ failure.</p>
<p class="small">Recognise: DNA from dead cells is broken down to purines → xanthine → uric acid by xanthine oxidase. Allopurinol blocks xanthine oxidase; rasburicase converts uric acid to soluble allantoin.</p>
`}
],
rr:["WBC 4–10 × 10⁹/L. Use absolute counts. Neutrophils 50–70%, lymphs 25–35%, monos 4–6%, eos 1–3%, basos 0.4–1%.","Algorithm: myeloid vs lymphoid → immature (blasts: AML/ALL) vs mature (primary CML/CMML/MPN or CLL/LPD vs secondary infection, inflammation, drugs, cancer).",">10% blasts = concerning for acute leukemia → call hematology same day; check DIC, leukostasis, TLS.","Reactive neutrophilia: infection, necrosis (burns, MI), trauma, autoimmune, metabolic, steroids, lithium, G-CSF, smoking. Demargination: epinephrine, exercise, stress, hyposplenism.","Neoplastic clues: blasts/immature myeloids, WBC >30, high eos/basos, Ph+. Reactive clues: toxic granules, vacuoles, Döhle bodies, no blasts or promyelocytes.","Leukoerythroblastic film (immature myeloids + nRBC) = marrow infiltration. CML: all stages, high basos/eos, blasts <10% in chronic phase. Confirm with FISH t(9;22)/BCR-ABL.","Lymphocytosis: young → EBV (Monospot); repeat in 4–6 weeks; persistent → flow cytometry for CLL.","Leukostasis: AML/ALL WBC >100, CML >250, CLL >400. TLS: ↑uric acid, ↑K, ↑PO₄, ↓Ca → AKI, arrhythmia, seizures."],
cards:[["Normal adult WBC range?","4–10 × 10⁹/L"],["Two questions that sort any leukocytosis?","Which lineage (myeloid vs lymphoid) and how mature (blasts vs mature cells)."],["Blasts in the blood of a 6-year-old: think?","Acute lymphoblastic leukemia (ALL)"],["Blast percentage on the summary slide that is concerning for acute leukemia?",">10%"],["Three things the hematologist wants to know about when you call with blasts?","DIC, leukostasis, tumour lysis syndrome."],["Name four drugs or exposures that raise the neutrophil count.","Steroids, lithium, G-CSF, smoking (also β-agonists/epinephrine by demargination)."],["What is demargination?","Neutrophils stuck to vessel walls let go (epinephrine, steroids, exercise, stress), raising the count without new production."],["Three film features of reactive neutrophilia?","Toxic granules, toxic vacuoles, Döhle bodies."],["Four features that favour a neoplastic neutrophilia?","Immature myeloid cells/blasts, WBC >30, high eosinophils/basophils, clonal marker (Ph chromosome)."],["What is a Döhle body?","A pale blue cytoplasmic inclusion in a neutrophil: remnant of rough ER, seen with toxic granulation."],["Leukoerythroblastic picture means?","Immature myeloid cells + nucleated red cells: marrow infiltration or fibrosis (if not severe anemia)."],["How do you confirm CML?","Philadelphia chromosome: karyotype, FISH for t(9;22), BCR-ABL PCR."],["Most common cause of lymphocytosis in a young adult? Test?","EBV (mononucleosis); Monospot."],["Persistent lymphocytosis after 4–6 weeks in a 70-year-old: next test?","Peripheral blood flow cytometry for clonality (CLL)."],["Leukostasis WBC thresholds for AML/ALL, CML, CLL?",">100, >250, >400 × 10⁹/L."],["Four lab findings of tumour lysis syndrome?","High uric acid, high potassium, high phosphate, low calcium."],["Benign causes of monocytosis?","TB and other chronic infection, endocarditis, malaria/rickettsia, SLE, ulcerative colitis, post-splenectomy."],["Eosinophilia in a traveller: think?","Parasitic infection (also drugs, allergy)."]]},

{id:"w11-leukopenia", title:"Approach to Leukopenia", who:"Lecture slides", y:2, mins:6,
big:"Leukopenia is almost always neutropenia, and the danger of neutropenia is infection: once the ANC is under 0.5 a fever is an oncologic emergency that gets broad-spectrum IV antibiotics within the hour.",
los:["Define leukopenia, neutropenia and lymphopenia using the reference ranges","List congenital and acquired causes of neutropenia","Grade neutropenia and name the infections it predisposes to","Define febrile neutropenia and outline its emergency management"],
secs:[
{t:"Counting white cells", lo:[1], y:"M", h:`
<p class="why">A common trap: the neutrophil count is not on a plain CBC.</p>
<p>Leukocytes are <b>granulocytes</b> (neutrophils, eosinophils, basophils) or <b>agranulocytes</b> (lymphocytes, monocytes). The automated CBC gives only the <b>total</b> WBC. The count for each of the five types needs a <span class="k">differential</span>, which can be ordered with the CBC or added on to a recent one.</p>
<table class="tbl"><tr><th>Cell</th><th>LHSC reference range (× 10⁹/L)</th></tr>
<tr><td>WBC (total)</td><td>4.0–10.0</td></tr>
<tr><td>Neutrophils</td><td><span class="k">2.0–7.5</span></td></tr>
<tr><td>Lymphocytes</td><td>1.0–4.0</td></tr>
<tr><td>Monocytes</td><td>0.2–0.8</td></tr>
<tr><td>Eosinophils</td><td>0–0.4</td></tr>
<tr><td>Basophils</td><td>0–0.1</td></tr></table>
<p><b>Leukopenia</b> = low total WBC. Low neutrophils = <b>neutropenia</b>; low lymphocytes = <b>lymphopenia</b>. The slide quiz makes the point that lymphopenia is <i>not</i> the usual reason for leukopenia: neutrophils are the biggest share, so <span class="k">neutropenia is what usually drives a low WBC</span>.</p>
`},
{t:"Causes of neutropenia", lo:[2], y:"H", h:`
<p class="why">Sort causes into "born with it" and "acquired", then go through the acquired list like a checklist.</p>
<p><b>Congenital</b>: constitutional neutropenia, cyclic neutropenia, severe congenital neutropenia, Chédiak-Higashi, Shwachman-Diamond, Barth syndrome.</p>
<p class="small"><b>Constitutional neutropenia</b> (a lifelong mildly low ANC, common in people of African or Middle Eastern ancestry) <span class="k">does not raise infection risk</span> (slide quiz). It's a normal variant, not a disease.</p>
<table class="tbl"><tr><th>Acquired cause</th><th>Examples</th></tr>
<tr><td>1. <b>Infection</b></td><td>Acute or chronic: bacterial, viral, parasitic, fungal</td></tr>
<tr><td>2. <b>Toxins</b></td><td><span class="k">Chemotherapy</span> and immunosuppressants; other drugs (antibiotics, antithyroid drugs, antiepileptics, antipsychotics); radiation; alcohol</td></tr>
<tr><td>3. <b>Autoimmune</b></td><td>Destruction of neutrophils (primary autoimmune neutropenia, SLE, RA) <b>or</b> of the stem cell (<span class="k">aplastic anemia</span>)</td></tr>
<tr><td>4. <b>Nutritional</b></td><td><span class="k">B12, folate, copper</span>, malnutrition</td></tr>
<tr><td>5. <b>Marrow failure / infiltration</b></td><td>MDS, acute leukemias (AML, ALL), lymphoma in the marrow, solid tumour metastases</td></tr>
<tr><td>6. <b>Splenomegaly</b></td><td>Neutrophils pooled in a big spleen</td></tr></table>
`},
{t:"Grading and infection risk", lo:[3], y:"H", h:`
<p class="why">The ANC tells you how worried to be. Below 0.5 the patient can't fight bacteria or fungi.</p>
<p>Neutropenia = <span class="k">ANC &lt;1.5 × 10⁹/L</span>.</p>
<table class="tbl"><tr><th>Grade</th><th>ANC (× 10⁹/L)</th></tr>
<tr><td>Mild</td><td>1.0–1.5</td></tr>
<tr><td>Moderate</td><td>0.5–0.99</td></tr>
<tr><td><b>Severe</b></td><td><span class="k">&lt;0.5</span></td></tr></table>
<p><b>Infection is the main complication.</b> With severe neutropenia, expect:</p>
<ul><li><b>Gram-negative</b> bacteria: <i>E. coli</i>, <span class="k"><i>Pseudomonas aeruginosa</i></span>, <i>Klebsiella pneumoniae</i></li>
<li><b>Gram-positive</b> bacteria: <i>S. aureus</i>, streptococci, enterococci</li>
<li><b>Viral reactivation</b>: HSV, CMV, VZV</li>
<li><b>Fungi</b>: <i>Candida</i>, <i>Aspergillus</i>, mucormycosis</li></ul>
<p class="small">Slide quiz trap: severe neutropenia is <i>not</i> only a risk for Gram-negative infection.</p>
`},
{t:"Febrile neutropenia: an oncologic emergency", lo:[4], y:"H", h:`
<p class="why">A neutropenic patient can't make pus or a localised inflammatory response, so fever may be the only sign of a fast-moving sepsis. Treat first, find the source second.</p>
<table class="tbl"><tr><th>Criterion</th><th>Definition</th></tr>
<tr><td><b>Fever</b></td><td>A single oral temperature <span class="k">&gt;38.3°C</span>, or <span class="k">≥38.0°C sustained over 1 hour</span></td></tr>
<tr><td><b>Neutropenia</b></td><td><span class="k">ANC &lt;0.5 × 10⁹/L</span>, or expected to fall below 0.5 within 48 hours</td></tr></table>
<ol class="steps"><li><b>Make sure the patient is stable</b>: BP, HR, RR, O₂ sat, temperature; reassess regularly.</li>
<li><b>Investigations</b>: CBC and differential, electrolytes, creatinine, ALT and bilirubin, <span class="k">blood cultures</span>, urine culture, chest X-ray.</li>
<li><b>History and exam for a source</b>: mouth, pharynx, sinuses, nodes; heart and lungs; abdomen and <b>perianal inspection</b> (<span class="k">no digital rectal exam</span>: it can push bacteria into the blood); skin and catheter sites; mental status and neuro exam.</li>
<li><b>Start empiric broad-spectrum IV antibiotics</b>: a <span class="k">carbapenem (e.g. imipenem) or piperacillin-tazobactam</span>. <b>Add vancomycin</b> if there are signs of skin or IV catheter-site infection.</li>
<li><b>Admit</b> to hospital.</li>
<li><b>Follow up</b> cultures and imaging to find the source and direct therapy. Sometimes no source is ever found.</li></ol>
`}
],
rr:["Plain CBC gives total WBC only; neutrophil count needs a differential.","LHSC: WBC 4.0–10.0; neutrophils 2.0–7.5; lymphs 1.0–4.0 (× 10⁹/L). Leukopenia is usually neutropenia.","Acquired neutropenia: infection, toxins (chemo, antithyroid, antiepileptics, antipsychotics, antibiotics, alcohol, radiation), autoimmune (neutrophils or stem cell = aplastic anemia), B12/folate/copper, marrow failure/infiltration, splenomegaly.","Constitutional neutropenia does not raise infection risk.","Neutropenia ANC <1.5; mild 1.0–1.5, moderate 0.5–0.99, severe <0.5.","Severe neutropenia: GN (E. coli, Pseudomonas, Klebsiella), GP (S. aureus, strep, enterococci), HSV/CMV/VZV, Candida/Aspergillus/Mucor.","Febrile neutropenia: T >38.3 once or ≥38.0 for 1 h + ANC <0.5 (or expected <0.5 in 48 h) = oncologic emergency.","FN: stabilise, cultures, no DRE, carbapenem or pip-tazo ± vancomycin (skin/line), admit."],
cards:[["Is the neutrophil count part of a basic CBC?","No: it needs a differential (ordered with the CBC or added on)."],["LHSC neutrophil reference range?","2.0–7.5 × 10⁹/L"],["ANC that defines neutropenia?","<1.5 × 10⁹/L"],["Grades of neutropenia?","Mild 1.0–1.5; moderate 0.5–0.99; severe <0.5 × 10⁹/L."],["Does constitutional neutropenia increase infection risk?","No."],["Two ways autoimmunity causes neutropenia?","Destroying neutrophils (autoimmune neutropenia, SLE, RA) or the stem cell (aplastic anemia)."],["Three nutritional deficiencies that cause neutropenia?","Vitamin B12, folate, copper (also malnutrition)."],["Four drug classes (non-chemo) that cause neutropenia?","Antibiotics, antithyroid drugs, antiepileptics, antipsychotics."],["Definition of fever in febrile neutropenia?","Single oral temp >38.3°C, or ≥38.0°C sustained over 1 hour."],["ANC criterion for febrile neutropenia?","<0.5 × 10⁹/L, or expected to fall below 0.5 within 48 hours."],["Which exam is NOT done in febrile neutropenia?","Digital rectal exam (inspect the perianal area instead)."],["Empiric antibiotic for febrile neutropenia?","IV carbapenem (e.g. imipenem) or piperacillin-tazobactam; add vancomycin for skin or catheter-site infection."],["Fungi that infect severely neutropenic patients?","Candida, Aspergillus, Mucor (mucormycosis)."],["Viruses that reactivate in severe neutropenia?","HSV, CMV, VZV."]]}
]},

{name:"2 · Leukemia", lectures:[

{id:"w11-leukemia", title:"Approach to Leukemia", who:"Dr. Lalit Saini", y:3, mins:14,
big:"Leukemia is a clone that won't listen to normal controls. Acute leukemias (blasts) crowd out the marrow and kill fast but some are curable; chronic leukemias (mature cells) smoulder for years, and CML became a one-pill disease once we found its single broken kinase.",
los:["Define acute leukemia and describe its epidemiology and causes","Describe the classification and pathophysiology of the acute leukemias","Outline the principles of treatment of AML and ALL","Describe chronic myelogenous leukemia (CML) and its targeted treatment","Describe chronic lymphocytic leukemia (CLL): diagnosis, staging and when to treat"],
secs:[
{t:"What leukemia is and how it's sorted", lo:[1,2], y:"H", h:`
<p class="why">Two words sort every leukemia: acute or chronic, myeloid or lymphoid. Get that right and you know the age group, the cell on the film and the treatment.</p>
<p><b>Leukemia</b> ("white blood") is cancer of the marrow and blood: a <span class="k">clone of hematopoietic cells that proliferates and responds poorly to normal regulation</span>.</p>
<table class="tbl"><tr><th></th><th>Myeloid</th><th>Lymphoid</th></tr>
<tr><td><b>Acute</b> (blasts, weeks)</td><td><b>AML</b>: mostly adults</td><td><b>ALL</b> (B or T): mostly children</td></tr>
<tr><td><b>Chronic</b> (mature cells, years)</td><td><b>CML</b> (an MPN, with PV, ET, CMML and others)</td><td><b>CLL</b> (a B-cell lymphoproliferative disorder)</td></tr></table>
<p>Leukemia is the <span class="k">most common cancer in children aged 0–14</span> (about a third of their cancers on the Canadian statistics slide).</p>
<p><b>Causes</b> (most cases have none identified):</p>
<ul><li><b>Radiation</b>: atomic bombs (WWII), Chernobyl, and <span class="k">prior cancer treatment</span>.</li>
<li><b>Chemicals</b>: <span class="k">benzene</span>; chemotherapy (alkylating agents, topoisomerase inhibitors).</li>
<li><b>Hereditary</b>: <span class="k">Down syndrome</span> (1 in 95), Bloom syndrome (1 in 8), Fanconi anemia, ataxia telangiectasia; an identical twin of a child with ALL has a 25% risk.</li>
<li><b>Earlier marrow disease</b>: MDS and MPNs can transform to AML.</li></ul>
`},
{t:"Presentation and work-up", lo:[1,2], y:"H", h:`
<p class="why">Symptoms come from two places: the marrow that's been crowded out, and the leukemic cells themselves.</p>
<div class="cmp"><div><h5>Marrow failure (cytopenias)</h5><ul><li>Anemia → <span class="k">fatigue</span></li><li>Thrombocytopenia → <span class="k">bleeding</span></li><li>Neutropenia → <span class="k">infections</span></li></ul></div><div><h5>Too many leukemic cells</h5><ul><li>Leukostasis → stroke, confusion, headache</li><li>Rapid turnover → tumour lysis, gout</li><li>Organ infiltration → testicular masses, swollen gums, skin nodules, masses (e.g. in the orbit)</li></ul></div></div>
<p>The work-up answers three questions:</p>
<ol class="steps"><li><b>Is it leukemia?</b> CBC and differential: anemia, thrombocytopenia, and a WBC that may be high, low or normal with <span class="k">blasts</span> (large cells, fine chromatin, nucleoli, scant cytoplasm). An <span class="k">Auer rod</span> (pink needle in the cytoplasm) means the blast is <b>myeloid</b>. Then a <b>bone marrow</b>: morphology, flow cytometry, cytogenetics, molecular testing.</li>
<li><b>Are there complications?</b><ul><li>Leukocytosis and infiltration (leukostasis).</li><li><b>Tumour lysis syndrome</b>: high phosphate, low calcium, high uric acid, high potassium, acidosis → uric acid nephropathy, acute kidney injury.</li><li><b>DIC</b>: check <span class="k">PT, PTT, fibrinogen</span>. Strongly linked to <b>APL</b>. The slide calls this "highly important and the difference between life and death".</li></ul></li>
<li><b>Can this patient be treated, and how?</b> History and physical, and tests of <span class="k">liver, heart and kidneys</span>, because the chemotherapy is brutal.</li></ol>
`},
{t:"Classifying acute leukemia", lo:[2], y:"H", h:`
<p class="why">Classification now runs on genetics because genetics predicts outcome and treatment.</p>
<p><b>FAB (1982)</b> used morphology and special stains (myeloperoxidase/MPO for myeloid, TdT for lymphoblasts, non-specific esterase for monocytic). The lecturer says you only need two FAB names: <span class="k">M3 = acute promyelocytic leukemia (APL)</span> and <span class="k">M4/M5 = myelomonocytic/monocytic</span> (gum and skin infiltration).</p>
<p><b>WHO (2002 onward)</b> asks how many blasts make a leukemia (the slide offers 1%, 20% or 30%). The WHO answer is <span class="k">≥20% blasts</span> in blood or marrow (FAB used 30%). But some recurrent genetic changes define <span class="k">AML whatever the blast count</span>: <b>t(8;21)</b>, <b>inv(16)/t(16;16)</b> and <b>t(15;17)</b> (APL).</p>
<p class="small">The WHO 2002 slide draws a second "doesn't matter what the blast count is" arrow at the "AML not otherwise categorised" group. Those subtypes do need the blast threshold; the genetic exception applies to the recurrent-abnormality group only.</p>
<table class="tbl"><tr><th>Cytogenetic risk in AML</th><th>Examples (MRC table on the slide)</th></tr>
<tr><td><b>Favourable</b></td><td><span class="k">t(15;17), t(8;21), inv(16)/t(16;16)</span></td></tr>
<tr><td>Intermediate</td><td>Everything not favourable or adverse (incl. normal karyotype)</td></tr>
<tr><td><b>Adverse</b></td><td><span class="k">Complex karyotype</span> (≥4 abnormalities), −7, −5/del(5q), abnormal 3q, 11q23 rearrangements, t(9;22), −17/abn(17p)</td></tr></table>
<p class="small">Many single-gene mutations (FLT3, NPM1, DNMT3A and others) also refine risk. Recognise only.</p>
`},
{t:"Treating AML, and APL", lo:[3], y:"H", h:`
<p class="why">AML treatment is intense enough to kill, so fitness and genetics decide who gets what.</p>
<p class="flow">Induction ("3+7": get remission) → consolidation (keep remission: more chemo, or stem cell transplant for some) · about 4–6 months</p>
<ul><li>Patients stay in hospital 4–6 weeks for induction. Radiation and surgery are rarely used; supportive care (transfusions, antibiotics) for everyone.</li>
<li><b>General toxicity</b>: nausea, vomiting, fatigue, anorexia; mucositis and GI damage "from top to bottom" (even perforation); <b>marrow toxicity</b>: no WBC → infections (10–30% mortality), no RBC or platelets → constant transfusions.</li>
<li><b>Drug-specific</b>: <span class="k">anthracycline → cardiac toxicity</span>; <span class="k">cytarabine → rash, cerebellar toxicity</span>.</li></ul>
<p><b>Risk-adapted treatment.</b> Not everyone does the same. Likely to do well → aggressive chemo, and some are <b>cured with chemotherapy alone</b>. Young with poor-risk cytogenetics → <span class="k">bone marrow transplant is the only chance of cure</span>. Older or sicker → low-dose chemotherapy. Survival is much worse over age 55.</p>
<div class="case"><b>Acute promyelocytic leukemia (APL, FAB M3)</b>: t(15;17) makes the <span class="k">PML-RARA</span> fusion, which blocks maturation at the promyelocyte. <span class="k">Prone to DIC</span>, which causes about 15% early deaths, but long-term survival is good. Treatment: <span class="k">ATRA</span> (all-trans retinoic acid, a vitamin A derivative that releases the block so cells mature) and <span class="k">arsenic</span>, ± chemotherapy. See Specialized Testing for the lab picture.</div>
`},
{t:"ALL, and how it differs from AML", lo:[2,3], y:"H", h:`
<p class="why">ALL is the leukemia of children and the big cure story; in adults it's hard. Its treatment is long and has to reach places chemo can't.</p>
<ul><li>B-cell or T-cell. <span class="k">BCR-ABL positive (Philadelphia) ALL is aggressive</span>.</li>
<li><span class="k">Most common malignancy in children</span>; about <span class="k">85–90% of children are cured</span>.</li>
<li>15–20% of adult leukemias, and very hard to treat or cure (complete remission 70–80%, about 40% long-term survival).</li>
<li>Treatment takes <span class="k">2–3 years</span>: induction → consolidation → maintenance, with many drugs (anthracyclines, alkylating agents, vinca alkaloids, <b>lots of steroids</b>, asparaginase), ± transplant.</li>
<li><b>Sanctuary sites</b> must be protected: the <span class="k">CNS</span> (many relapses happen there; repeated lumbar punctures with intrathecal chemo ± radiation, throughout all phases) and the <span class="k">testes</span> in young males.</li></ul>
<table class="tbl"><tr><th></th><th>AML</th><th>ALL</th></tr>
<tr><td>Typical patient</td><td>Adults</td><td>Children</td></tr>
<tr><td>Treatment length</td><td>Shorter (months)</td><td>Long (2–3 years)</td></tr>
<tr><td>CNS risk</td><td>Low</td><td>High</td></tr>
<tr><td>Sanctuary sites</td><td>None</td><td>CNS, testes</td></tr>
<tr><td>Outcome (slide)</td><td>20–30% disease-free survival</td><td>40–50% cured, higher in children</td></tr></table>
`},
{t:"CML: one translocation, one pill", lo:[4], y:"H", h:`
<p class="why">CML is the model of targeted cancer therapy: one genetic lesion, one drug that blocks it.</p>
<ul><li>CML is a <b>myeloproliferative neoplasm</b>. Blood shows a high WBC with every stage of myeloid maturation, <b>basophilia</b>, often splenomegaly (see Approach to Leukocytosis).</li>
<li>Cause: the <span class="k">Philadelphia chromosome, t(9;22)</span>. ABL from chromosome 9 joins BCR on chromosome 22, making a <span class="k">BCR-ABL fusion tyrosine kinase that is always on</span>. It drives proliferation without a signal.</li>
<li>Breakpoints vary: p210 is the usual CML protein; p190 is typical of Ph+ ALL. Recognise only.</li>
<li><span class="k">Imatinib</span> (Gleevec) sits in BCR-ABL's ATP pocket so it can't phosphorylate its targets. On the slide, about 95% were alive at 5 years on imatinib, against far worse survival in earlier eras.</li>
<li>Newer TKIs: <span class="k">nilotinib, dasatinib</span>.</li>
<li>Untreated or resistant CML can progress to a <b>blast crisis</b> that behaves like acute leukemia.</li></ul>
`},
{t:"CLL: diagnosis", lo:[5], y:"H", h:`
<p class="why">The typical CLL patient feels fine and is found on a routine CBC.</p>
<ul><li><b>Definition</b>: a chronic lymphoproliferative disorder, most often of <span class="k">B cells</span>.</li>
<li><b>Epidemiology</b>: <span class="k">most common leukemia in the Western world</span> (30% of leukemias); male:female 2:1; elderly.</li>
<li><b>Presentation</b>: most are asymptomatic early, found as an incidental lymphocytosis in an older person. Median survival with lymphocytosis alone is 10–15 years.</li>
<li><b>Film</b>: small mature lymphocytes with clumped chromatin and <span class="k">smudge cells</span> (fragile cells squashed when the film is made).</li></ul>
<div class="case">65-year-old man, feels well, pre-op CBC: WBC 65, Hb 140, platelets 250; 80% lymphocytes; smudge cells → CLL. Confirm with flow cytometry.</div>
<p><b>Symptoms, when they come</b>: lymph node enlargement (cosmetic, sometimes painful, rarely obstructive), splenomegaly, B symptoms in a few, marrow failure (late), <span class="k">hypogammaglobulinemia</span> (low IgG, IgA, IgM → recurrent infections), and <span class="k">autoimmune hemolytic anemia or ITP</span>.</p>
<table class="tbl"><tr><th>WHO criterion</th><th>Detail</th></tr>
<tr><td>Count</td><td>Clonal B lymphocytes <span class="k">&gt;5 × 10⁹/L</span></td></tr>
<tr><td>Flow cytometry</td><td><span class="k">CD19 + CD5</span>, CD23, dim CD20, with <b>light chain restriction</b> (only κ or only λ = one clone)</td></tr>
<tr><td>Molecular</td><td>e.g. p53 mutation, IgH variable region mutation status</td></tr></table>
<ul><li><b>SLL</b>: the same disease, but mainly in lymph nodes rather than blood or marrow.</li>
<li><b>Monoclonal B-cell lymphocytosis (MBL)</b>: clone &lt;5 × 10⁹/L. Low-count MBL (&lt;0.5) is benign; high-count MBL (0.5–5) behaves like early CLL, needs follow-up, and precedes virtually all CLL.</li>
<li>Differential: prolymphocytic leukemia, mantle cell lymphoma, other lymphomas spilling into the blood.</li></ul>
`},
{t:"CLL: staging and when to treat", lo:[5], y:"H", h:`
<p class="why">CLL is incurable with standard therapy and early treatment doesn't help, so the skill is knowing when <i>not</i> to treat.</p>
<table class="tbl"><tr><th>Rai stage</th><th>Findings (all have lymphocytosis)</th><th>Risk</th><th>Median survival</th></tr>
<tr><td>0</td><td>Lymphocytosis only</td><td>Low</td><td>&gt;10 y</td></tr>
<tr><td>I</td><td>+ lymphadenopathy</td><td>Intermediate</td><td>&gt;8 y</td></tr>
<tr><td>II</td><td>+ splenomegaly ± nodes</td><td>Intermediate</td><td>6 y</td></tr>
<tr><td>III</td><td>+ <span class="k">anemia</span></td><td>High</td><td>2 y</td></tr>
<tr><td>IV</td><td>+ <span class="k">thrombocytopenia</span></td><td>High</td><td>2 y</td></tr></table>
<p><b>Prognostic factors</b>: stage, lymphocyte doubling time &lt;1 year, cytogenetic abnormalities, unmutated (worse) vs mutated IgH variable gene.</p>
<p><span class="k">"First do no harm"</span>: low-risk CLL needs no therapy, because <span class="k">early treatment doesn't prolong survival</span>.</p>
<p><b>When to treat</b>:</p>
<ul><li><span class="k">Progressive cytopenias</span> (most common reason)</li>
<li>Painful or obstructive lymphadenopathy</li>
<li>Autoimmune complications: AIHA, ITP, less often pure red cell aplasia</li>
<li>B symptoms (less common reason)</li></ul>
<p><b>Options</b>: chemotherapy (chlorambucil, fludarabine) to reduce disease burden; <b>anti-CD20 monoclonal antibodies</b> added to chemo; drugs that block B-cell receptor signalling, such as <span class="k">ibrutinib, a BTK (Bruton tyrosine kinase) inhibitor</span>. Stem cell transplant can give long remissions.</p>
`}
],
rr:["Leukemia = clone poorly responsive to normal regulation. Acute (blasts) vs chronic (mature); myeloid vs lymphoid → AML, ALL, CML, CLL.","Causes: radiation (incl. prior treatment), benzene, alkylators/topo inhibitors, Down (1/95), Bloom, Fanconi, AT, identical twin ALL 25%, MDS/MPN.","Presentation: cytopenias (fatigue, bleeding, infection) + leukostasis, TLS/gout, infiltration (testes, gums, skin).","Work-up: CBC/diff + marrow (morphology, flow, cytogenetics, molecular); complications (TLS, DIC: PT/PTT/fibrinogen); fitness (liver, heart, kidneys).","WHO: ≥20% blasts = AML, except t(8;21), inv(16), t(15;17) = AML at any blast count. Auer rod = myeloid.","AML: 3+7 induction (4–6 wk inpatient) → consolidation ± transplant. Anthracycline = cardiac; cytarabine = rash, cerebellar. Infection mortality 10–30%.","APL: t(15;17) PML-RARA, DIC (15% early deaths), ATRA + arsenic, good survival.","ALL: commonest childhood cancer, 85–90% cured; 2–3 y therapy; protect CNS and testes; Ph+ is aggressive.","CML: t(9;22) BCR-ABL kinase → imatinib (nilotinib, dasatinib).","CLL: commonest Western leukemia, elderly, smudge cells, >5 × 10⁹/L clonal B, CD5+CD19+CD23+ dim CD20, light chain restricted. Rai 0–IV. Treat only for cytopenias, bulky nodes, AIHA/ITP, B symptoms."],
cards:[["Define leukemia.","Clonal proliferation of hematopoietic cells in marrow/blood that responds poorly to normal regulation."],["Most common cancer in children 0–14?","Leukemia (ALL)."],["Industrial chemical linked to AML?","Benzene"],["Two classes of chemotherapy that cause later leukemia?","Alkylating agents, topoisomerase inhibitors."],["Leukemia risk in Down syndrome (slide)?","About 1 in 95."],["Three consequences of marrow failure in leukemia?","Anemia (fatigue), thrombocytopenia (bleeding), neutropenia (infection)."],["Pink needle-like inclusion in a blast?","Auer rod: the blast is myeloid (AML)."],["WHO blast threshold for acute leukemia?","≥20% blasts in blood or marrow."],["Three translocations that define AML regardless of blast count?","t(8;21), inv(16)/t(16;16), t(15;17)."],["Which FAB subtypes still matter?","M3 (APL) and M4/M5 (myelomonocytic/monocytic)."],["Coagulation tests to order at AML diagnosis and why?","PT, PTT, fibrinogen: to detect DIC (especially APL)."],["AML induction regimen name?","3+7 (anthracycline 3 days + cytarabine 7 days)."],["Specific toxicity of anthracyclines? Of cytarabine?","Anthracycline: cardiac. Cytarabine: rash, cerebellar toxicity."],["Young AML patient with poor-risk cytogenetics: only chance of cure?","Allogeneic bone marrow (stem cell) transplant."],["APL translocation and fusion gene?","t(15;17), PML-RARA."],["Two drugs for APL?","ATRA (all-trans retinoic acid) and arsenic trioxide."],["Two sanctuary sites in ALL?","CNS and testes."],["How long is ALL treatment?","2–3 years."],["Cure rate of childhood ALL (slide)?","About 85–90%."],["CML translocation and gene product?","t(9;22) Philadelphia chromosome → BCR-ABL constitutively active tyrosine kinase."],["First targeted drug for CML and how it works?","Imatinib: blocks the ATP-binding site of BCR-ABL."],["Most common leukemia in the Western world?","CLL"],["CLL flow cytometry markers?","CD19, CD5, CD23, dim CD20, with κ or λ light chain restriction."],["Smudge cells suggest?","CLL"],["Rai stage III and IV?","III = lymphocytosis + anemia; IV = + thrombocytopenia (high risk, median survival ~2 y)."],["Most common indication to treat CLL?","Progressive cytopenias."],["Ibrutinib targets?","Bruton tyrosine kinase (BTK) in B-cell receptor signalling."],["Why is CLL associated with recurrent infections?","Hypogammaglobulinemia (low IgG/IgA/IgM)."]]},

{id:"w11-pedsleuk", title:"Leukemia in Pediatrics", who:"Dr. Alexandra Zorzi", y:2, mins:8,
big:"Childhood ALL went from almost always fatal to almost always cured by combining drugs, protecting the CNS and tailoring intensity to each child's risk; the next gains come from measuring invisible disease (MRD) and targeted immune therapies.",
los:["Identify the common presentations of leukemia in childhood","Describe the risk features of acute lymphoblastic leukemia","Understand the principles of treatment of ALL","Appreciate the expansion of targeted therapy for leukemia","Appreciate the difference in treatment and outcome between ALL and AML"],
secs:[
{t:"How leukemia shows up in a child", lo:[1], y:"H", h:`
<p class="why">Kids don't say "I'm pancytopenic". They limp, look pale, bruise and get fevers.</p>
<p>Cancer is a leading cause of death in Canadian children (behind unintentional injuries in most age groups), and <span class="k">acute leukemias are 30–35% of childhood cancers</span>.</p>
<table class="tbl"><tr><th>Pediatric leukemia</th><th>Share</th></tr>
<tr><td><b>ALL</b></td><td><span class="k">~80%</span> (of these, ~80% precursor B, ~20% precursor T)</td></tr>
<tr><td>AML</td><td>~15%</td></tr>
<tr><td>CML</td><td>~5%</td></tr></table>
<p><b>Classic signs</b>:</p>
<ul><li><span class="k">Bruising, bleeding, pallor</span> (low platelets and Hb)</li>
<li><span class="k">Fever</span>, sepsis (neutropenia)</li>
<li>Lymphadenopathy, splenomegaly</li>
<li><span class="k">Bone pain, limp</span> (marrow packed with blasts)</li>
<li>Headache (CNS disease)</li></ul>
<p>The marrow aspirate in ALL is packed with uniform lymphoblasts.</p>
`},
{t:"Why ALL became a success story", lo:[3], y:"M", h:`
<p class="why">Survival rose from under 10% (1968–70 cohort) to over 80% (1996–2002 cohort) using drugs that were almost all invented by the 1970s.</p>
<p>What changed was how the drugs were used:</p>
<ul><li><span class="k">Combination chemotherapy</span> (once considered "cruel")</li>
<li><b>Supportive care</b>: antibiotics, transfusion support</li>
<li><b>Cooperative group trials</b> (most children are treated on protocols)</li>
<li><span class="k">Risk stratification</span>: more treatment for high-risk children, less toxicity for standard-risk ones</li></ul>
<p class="small">Drugs by era (recognise): 1940s steroids, methotrexate; 1950s 6-mercaptopurine, 6-thioguanine, cyclophosphamide, vincristine; 1960s daunorubicin/doxorubicin, asparaginase, cytarabine; 1970s etoposide; 2000s imatinib, clofarabine, nelarabine, bortezomib; 2010s blinatumomab.</p>
`},
{t:"Risk stratification in ALL", lo:[2], y:"H", h:`
<p class="why">Each child's treatment intensity is set by four things: NCI risk group, CNS/testicular disease, cytogenetics and response to treatment.</p>
<table class="tbl"><tr><th>NCI/Rome criteria</th><th>Definition</th></tr>
<tr><td><b>Standard risk</b></td><td><span class="k">Age ≥1 and &lt;10 years AND WBC &lt;50 × 10⁹/L</span></td></tr>
<tr><td><b>High risk</b></td><td>Everything else (infants, age ≥10, WBC ≥50)</td></tr></table>
<p><b>CNS disease</b>: a lumbar puncture at diagnosis grades CNS status 1, 2 or 3 (3 = overt CNS leukemia). Testicular disease also raises risk.</p>
<table class="tbl"><tr><th>Favourable genetics</th><th>Unfavourable genetics</th></tr>
<tr><td><span class="k">t(12;21) ETV6-RUNX1</span> (TEL-AML1)<br><span class="k">Hyperdiploidy</span> (&gt;50 chromosomes)<br>Trisomies 4, 10, 17</td><td><span class="k">t(9;22) Philadelphia</span><br><span class="k">MLL (11q23) rearrangements</span><br><b>Hypodiploidy</b> (&lt;44 chromosomes)<br>iAMP21 (extra RUNX1)<br>t(17;19) (rare)</td></tr></table>
<p><b>Treatment response</b> is the "in vivo" test: some things are known before treatment, but how the leukemia actually responds is the strongest predictor.</p>
<ul><li>Early response by eye: prednisone response, and an <b>M1 marrow</b> (<span class="k">&lt;5% blasts</span>).</li>
<li><span class="k">Minimal residual disease (MRD)</span>: flow cytometry or PCR finds leukemia cells far below what a microscope can see. A patient in "remission" can still carry billions of cells. On the Borowitz 2008 curve, <span class="k">MRD-negative (≤0.01%)</span> children had about 88% survival vs about 30% with MRD &gt;1%.</li></ul>
`},
{t:"Treatment phases", lo:[3], y:"H", h:`
<p class="why">Each phase has a job. Know the job and the signature drugs.</p>
<table class="tbl"><tr><th>Phase</th><th>Goal</th><th>Key points</th></tr>
<tr><td><b>Induction</b></td><td>Induce remission</td><td>Multi-agent chemo with <span class="k">corticosteroids, asparaginase and CNS prophylaxis</span>. Children are often sickest now; toxic death rate 1–2%.</td></tr>
<tr><td><b>Reinduction / intensification</b></td><td>Kill microscopic disease with similar but different drugs to beat resistance</td><td>Moderate intensity, usually outpatient, but needs support for infection, mouth sores, transfusions</td></tr>
<tr><td><b>CNS-directed therapy</b></td><td>Treat the sanctuary behind the blood-brain barrier</td><td>See below</td></tr>
<tr><td><b>Continuation / maintenance</b></td><td>Prevent relapse</td><td>Antimetabolite backbone: <span class="k">methotrexate + 6-mercaptopurine</span>, with pulses of IV vincristine and oral steroids. Tailoring doses improves outcome.</td></tr></table>
<p><b>CNS therapy.</b> Once chemo gave lasting remissions, the CNS became the <span class="k">most common site of relapse</span>. Cranial radiation in the 1970s cut CNS relapse but lowered verbal, perceptual and processing scores (to about 89–91 vs 100 in the population). Now: <span class="k">intrathecal chemotherapy</span>, dexamethasone (better CNS penetration than prednisone), high-dose methotrexate for high-risk patients. <b>Cranial radiation only</b> for florid CNS leukemia at diagnosis, relapse, or before transplant.</p>
<p><b>Compliance, compliance, compliance</b>: children taking &lt;95% of their oral maintenance doses relapse more often.</p>
`},
{t:"Targeted and immune therapy", lo:[4], y:"H", h:`
<p class="why">Relapsed ALL is still the second most common cause of cancer death in children; new drugs aim at proteins on the blast surface.</p>
<ul><li><b>Ph+ ALL</b>: <span class="k">imatinib added to intensive chemo</span> (COG AALL0031) clearly improved outcome over historical controls.</li>
<li><span class="k">Blinatumomab</span>: a <b>bispecific T-cell engager (BiTE)</b> that binds <span class="k">CD19</span> on B-ALL cells and CD3 on T cells, so the child's T cells kill the blasts. Given as a 28-day continuous infusion (kids carry the pump in a backpack). 39% complete remission in heavily pre-treated children in the phase 1/2 study.</li>
<li><span class="k">Inotuzumab</span>: an anti-<b>CD22</b> antibody linked to a toxin (calicheamicin). CD22 is on &gt;90% of ALL.</li>
<li><b>CAR-T cells</b> (tisagenlecleucel): the child's own T cells engineered to attack CD19.</li></ul>
<table class="tbl"><tr><th>New toxicity</th><th>Features</th><th>Treatment</th></tr>
<tr><td><span class="k">Cytokine release syndrome</span></td><td>T-cell hyperactivation → fever, capillary leak, hypotension, consumptive coagulopathy</td><td>IL-6 blockade: <span class="k">tocilizumab</span></td></tr>
<tr><td>CNS toxicity</td><td>Confusion, stupor, seizures; mechanism unclear</td><td>Possibly dexamethasone</td></tr></table>
<p class="small">pCODR (pan-Canadian Oncology Drug Review) advises provinces on which cancer drugs to fund; it recommended blinatumomab for children with Ph-negative relapsed/refractory ALL in 2017. Background.</p>
`},
{t:"Pediatric AML: a harder disease", lo:[5], y:"H", h:`
<p class="why">Compare it with ALL: different presentation, much more intense treatment, worse outcome.</p>
<ul><li>More often presents with <span class="k">bleeding and gingival swelling</span>.</li>
<li><span class="k">Poorer prognosis</span> as a group; needs much more intense therapy: <span class="k">intensive inpatient treatment for about 6–9 months</span>.</li>
<li><b>Supportive care is critical</b>: fungal and bacterial prophylaxis, early treatment of fever and neutropenia, nutritional support.</li>
<li>Survival has improved (about 55% in 2000–2008 on SEER data vs 19% in the 1970s) but is well below ALL.</li></ul>
<p><b>Stem cell transplant in AML</b> (indications still debated):</p>
<ul><li>Relapse: transplant in second remission.</li>
<li><b>Poor genetics</b> (monosomy 5 or 7, FLT3 changes): transplant often considered.</li>
<li><span class="k">Good genetics (t(8;21), inv(16)): don't transplant in first remission</span>.</li>
<li>Intermediate risk: decide by response (MRD).</li></ul>
`}
],
rr:["Acute leukemia = 30–35% of childhood cancer: ALL 80% (80% pre-B, 20% pre-T), AML 15%, CML 5%.","Presentation: bruising/bleeding/pallor, fever/sepsis, nodes/spleen, bone pain/limp, headache.","Success from combination chemo, supportive care, cooperative trials, risk stratification.","NCI standard risk: age 1 to <10 and WBC <50. Everything else high risk. Plus CNS status (LP), testes, genetics, response.","Good: t(12;21) ETV6-RUNX1, hyperdiploid >50, trisomy 4/10/17. Bad: Ph t(9;22), MLL 11q23, hypodiploid <44, iAMP21.","Response: M1 marrow <5% blasts; MRD-negative (≤0.01%) = best predictor.","Phases: induction (steroid, asparaginase, CNS prophylaxis) → intensification → CNS therapy (IT chemo, dex, HD-MTX; CRT only for florid CNS/relapse/pre-transplant) → maintenance (MTX + 6-MP, VCR/steroid pulses). Compliance >95%.","Targeted: imatinib (Ph+), blinatumomab (CD19×CD3 BiTE), inotuzumab (CD22), CAR-T. CRS → tocilizumab.","Peds AML: bleeding, gum swelling; 6–9 months inpatient; worse prognosis; no transplant in CR1 for t(8;21)/inv(16)."],
cards:[["Share of childhood leukemia that is ALL / AML / CML?","~80% / 15% / 5%."],["B vs T lineage split in pediatric ALL?","~80% precursor B, ~20% precursor T."],["Five classic presentations of childhood leukemia?","Bruising/bleeding/pallor, fever, lymphadenopathy/splenomegaly, bone pain/limp, headache."],["NCI standard-risk ALL?","Age ≥1 and <10 years and WBC <50 × 10⁹/L."],["Two favourable cytogenetic features in ALL?","t(12;21) ETV6-RUNX1 and hyperdiploidy (>50 chromosomes)."],["Four unfavourable cytogenetic features in ALL?","t(9;22) Ph+, MLL (11q23) rearrangement, hypodiploidy (<44), iAMP21."],["What is an M1 marrow?","<5% blasts on visual review."],["What is MRD and why does it matter?","Minimal residual disease: leukemia below microscopic detection (flow/PCR). The strongest predictor of relapse."],["Three drug types in ALL induction?","Corticosteroids, asparaginase, CNS prophylaxis (intrathecal chemo)."],["Backbone of ALL maintenance?","Methotrexate + 6-mercaptopurine (with vincristine and steroid pulses)."],["Why was cranial radiation largely abandoned?","Late neurocognitive effects (lower IQ scores) in developing brains."],["When is cranial radiation still used in ALL?","Florid CNS disease at diagnosis, relapse, or before transplant."],["Blinatumomab mechanism?","Bispecific T-cell engager binding CD19 on B-blasts and CD3 on T cells."],["Inotuzumab target?","CD22 (antibody-drug conjugate with calicheamicin)."],["Treatment of cytokine release syndrome?","IL-6 blockade with tocilizumab."],["Two ways pediatric AML differs from ALL?","Bleeding/gum swelling at presentation; more intense inpatient therapy (6–9 months) with poorer prognosis."],["Pediatric AML genetics where transplant in first remission is avoided?","t(8;21) and inv(16) (good risk)."]]},

{id:"w11-testing", title:"Specialized Testing for Hematological Malignancies", who:"Drs. Chin-Yee, Sangle, Solh & Hsia", y:3, mins:10,
big:"When a patient has fever and pancytopenia, the bone marrow answers the question: empty (aplastic anemia), packed with one abnormal cell (leukemia, e.g. APL), or full but dysfunctional (MDS). Morphology, flow, cytogenetics and molecular tests each add a piece.",
los:["Describe an approach to the patient with a fever","List differential diagnoses of pancytopenia","Describe bone marrow aspiration and core biopsy and its risks","List and describe appropriate testing for a suspected bone marrow disorder","Describe the epidemiology and presentation of aplastic anemia","List the management options for aplastic anemia","Compare and contrast Fanconi anemia and dyskeratosis congenita","Describe the laboratory abnormalities of acute promyelocytic leukemia","Describe the clinical relevance of genetic abnormalities in MDS and APL"],
secs:[
{t:"Fever and pancytopenia: where to start", lo:[1,2], y:"H", h:`
<p class="why">Fever plus low counts can be an infection caused by marrow failure, or the marrow disease itself.</p>
<p><b>Fever</b> = core temperature <span class="k">&gt;38°C</span>. Differential: infection, malignancy, autoimmune/inflammatory disease, drugs, endocrine, others.</p>
<div class="case"><b>Case 1</b>: 25-year-old student with intermittent fevers, fatigue, bruising at the sock line and gum bleeding. WBC 1.1, Hb 65, MCV 91, platelets 35; neutrophils 11%. → <b>Pancytopenia</b> with relative neutropenia and a <b>normal MCV</b>. Bleeding from thrombocytopenia; fevers from infection due to neutropenia (or from a marrow disease such as acute leukemia).</div>
<p><b>Pancytopenia differential</b>: rule out infection first. The module sorts causes by mechanism:</p>
<table class="tbl"><tr><th>Mechanism</th><th>Examples</th></tr>
<tr><td><b>Decreased production</b></td><td><span class="k">Aplastic anemia, MDS, acute leukemia</span>, marrow infiltration (myelophthisis: lymphoma, metastases), myelofibrosis, B12/folate deficiency, drugs, viral infection</td></tr>
<tr><td><b>Increased destruction</b></td><td>Immune (connective tissue/autoimmune disorders), consumption</td></tr>
<tr><td><b>Sequestration</b></td><td>Splenomegaly (hypersplenism)</td></tr></table>
<p class="small">The module's own disorder list is an interactive image that isn't readable here; the examples above are the standard ones. The module adds that most marrow disorders (MDS, CMML, AML, myelofibrosis) occur in older adults and are very rare in children.</p>
`},
{t:"Bone marrow sampling and the five tests", lo:[3,4], y:"H", h:`
<p class="why">Know where you can safely put the needle, and what each test on the sample tells you.</p>
<p><b>Site</b>: the <span class="k">posterior superior iliac spine (PSIS)</span> is the safest site for both aspirate and core biopsy.</p>
<ul><li><b>Sternum</b>: aspirate only (adults and children). <span class="k">Never a core from the sternum</span> (too close to the heart).</li>
<li><b>Tibia</b>: aspirate in <b>children only</b>; never a core.</li>
<li><b>Never</b> sample the skull or ribs.</li></ul>
<p class="small">Main risks are pain, bleeding and infection; serious harm comes mostly from choosing the wrong site (the sternal core is the classic danger).</p>
<table class="tbl"><tr><th>Test</th><th>What it shows</th></tr>
<tr><td>1. <b>Aspirate morphology</b></td><td>The cells under the microscope: maturation, dysplasia, blasts. Normal <span class="k">myeloid:erythroid ratio 1:1 to 3:1</span>.</td></tr>
<tr><td>2. <b>Flow cytometry</b></td><td>Surface markers (CD numbers) on intact cells: lineage, blast count, clonality</td></tr>
<tr><td>3. <b>Cytogenetics</b></td><td>Chromosome structure: karyotype, FISH. e.g. <span class="k">del(5q) in MDS</span>, t(15;17) in APL</td></tr>
<tr><td>4. <b>Molecular genetics</b></td><td>Mutations within genes, e.g. <span class="k">SF3B1 in MDS with ring sideroblasts</span></td></tr>
<tr><td>5. <b>Core biopsy pathology</b></td><td>Architecture and <span class="k">cellularity (≈ 100 − age %)</span>, fibrosis, infiltration</td></tr></table>
<p class="small">Reading karyotypes: "46,XY[20]" means 20 cells examined, all with a normal male karyotype. You won't be asked to interpret flow plots or karyotype images.</p>
`},
{t:"Aplastic anemia", lo:[5,6], y:"H", h:`
<p class="why">An empty marrow with normal cells and normal genetics: the factory has simply shut down.</p>
<p><b>Case 1 results</b>: paucicellular aspirate and <span class="k">markedly hypocellular core</span> with only lymphocytes and plasma cells; <b>no erythroid or myeloid precursors and no megakaryocytes</b>. Flow normal (&lt;3% blasts, polyclonal lymphocytes). Karyotype 46,XY normal. No infiltration, no dysplasia → <b>aplastic anemia</b>.</p>
<ul><li><b>Definition</b>: a hematopoietic stem cell disorder with markedly reduced marrow cellularity and deficient blood cell production. <span class="k">It is not a cancer.</span></li>
<li><b>Causes</b>: congenital (Fanconi anemia, dyskeratosis congenita) or acquired: <span class="k">idiopathic (most common)</span>, pregnancy, drugs, viruses (including hepatitis that is non-A, non-B, non-C).</li>
<li><b>Epidemiology</b>: very rare. About 2 per million in Western Europe and the US; 4–5 per million in China, Southeast Asia and Mexico. <span class="k">Bimodal</span>: children and young adults, and a second peak over 60.</li></ul>
<p><b>Management</b>:</p>
<ol class="steps"><li>Supportive: transfusions, antibiotics.</li>
<li><span class="k">Immunosuppression: antithymocyte globulin (ATG) + cyclosporine</span> (most acquired AA is T-cell attack on stem cells).</li>
<li><span class="k">Stem cell transplant</span> in selected cases.</li></ol>
`},
{t:"Fanconi anemia vs dyskeratosis congenita", lo:[7], y:"M", h:`
<p class="why">If you suspect a congenital cause, ask about family history and milestones and look for these physical signs.</p>
<table class="tbl"><tr><th></th><th>Fanconi anemia</th><th>Dyskeratosis congenita</th></tr>
<tr><td>What it is</td><td>Inherited marrow failure (DNA repair defect)</td><td>Inherited marrow failure (telomere defect)</td></tr>
<tr><td>Hallmark findings</td><td>Birth defects: <span class="k">short stature, thumb and arm (radial) defects</span> (e.g. triphalangeal thumb), skin pigmentation, ear/eye, heart and kidney defects</td><td><span class="k">Triad: skin hyperpigmentation (lacy, neck and back), nail dystrophy, oral leukoplakia</span></td></tr>
<tr><td>Other</td><td>High leukemia risk</td><td>Rare (~1 per million). Deaths from marrow failure, pulmonary fibrosis, cancer</td></tr></table>
`},
{t:"APL: the lab picture and why it bleeds", lo:[8,9], y:"H", h:`
<p class="why">APL kills early by bleeding but is highly curable, so recognising the lab pattern fast saves lives.</p>
<div class="case"><b>Case 2</b>: 44-year-old man, 3 weeks of fatigue, light-headedness, low-grade fever, two syncopal episodes, shoulder bruise. WBC 3.7, Hb 69, MCV 76, platelets 12, <b>INR 2.0</b>, aPTT 30, <b>D-dimer 4399</b>, LDH 410. Marrow ~100% cellular, packed with abnormal promyelocytes.</div>
<table class="tbl"><tr><th>Level</th><th>Finding</th></tr>
<tr><td><b>Blood counts</b></td><td>Cytopenias; WBC usually low in classic APL. Coagulopathy: <span class="k">high INR, very high D-dimer, low fibrinogen</span> (DIC)</td></tr>
<tr><td><b>Film / marrow</b></td><td>Abnormal promyelocytes with granular cytoplasm and folded nuclei; <span class="k">numerous Auer rods</span> (pink needles, often in bundles)</td></tr>
<tr><td><b>Flow</b></td><td>CD117, CD33, CD13, MPO, dim CD15; <span class="k">negative for CD34 and HLA-DR</span> (many other AMLs express them)</td></tr>
<tr><td><b>Confirmatory</b></td><td><span class="k">t(15;17) on karyotype; PML-RARA fusion on FISH</span> (RARα = retinoic acid receptor alpha)</td></tr></table>
<p><b>Epidemiology</b>: 10–15% of AML; median age 40; M:F 1:1; more common in Hispanic patients with AML (20–30%).</p>
<p><b>Same as other AMLs</b>: constitutional symptoms, cytopenias, tumour lysis, leukostasis. <b>Different</b>: <span class="k">high risk of early death before or early in therapy, usually from hemorrhage (often fatal intracranial bleeding)</span>.</p>
<p><b>Why it bleeds</b>, three mechanisms:</p>
<ul><li><b>DIC</b>: malignant promyelocyte granules release procoagulants (tissue factor, a cysteine-protease "cancer procoagulant", IL-1) that trigger clotting and consume factors.</li>
<li><b>Hyperfibrinolysis</b>: overproduction of t-PA and u-PA; annexin II (on APL cells) increases plasmin formation about 60-fold.</li>
<li><b>Thrombocytopenia</b>.</li></ul>
<p class="small">Subtypes: hypergranular (typical, M3) 75%, WBC usually low; microgranular (M3v) 25%, WBC &gt;10.</p>
`},
{t:"MDS: genetics with clinical meaning", lo:[9], y:"M", h:`
<p class="why">MDS is a full but dysfunctional marrow in an older patient. Its genetic changes guide diagnosis and treatment.</p>
<div class="case"><b>Case 3</b>: 44-year-old man with fevers, night sweats, easy bruising. WBC 2.3, Hb 116, <b>MCV 105, RDW 24</b>, platelets 46: macrocytic pancytopenia.</div>
<ul><li><b>Definition</b>: clonal stem cell malignancies with <span class="k">ineffective hematopoiesis</span> in one or more lineages, peripheral cytopenias, and <span class="k">risk of transformation to AML</span>.</li>
<li><b>Epidemiology</b>: about 3–4 per 100,000, but about 1 in 1000 elderly; <span class="k">median age 65–70</span>.</li>
<li><b>Cause</b>: idiopathic, or after chemo, radiation or environmental toxins; sometimes an underlying hereditary disorder.</li>
<li><b>Presentation</b>: anemia in 80–90% (normocytic or macrocytic); neutropenia 40%; thrombocytopenia 30–45%. Deaths are from <b>infection and bleeding</b>.</li>
<li><b>Genetics</b>: <span class="k">del(5q)</span> (cytogenetic example) and <span class="k">SF3B1 mutation in MDS with ring sideroblasts</span> (molecular example) define subtypes with distinct behaviour.</li></ul>
<p><b>Management by risk</b>: lower risk → quality of life, transfusions, sometimes erythropoietin, manage iron overload. Higher risk → change the disease course, sometimes stem cell transplant. See the MDS module (week 9).</p>
`}
],
rr:["Fever >38°C. Pancytopenia = anemia (fatigue) + thrombocytopenia (mucocutaneous bleeding) + leukopenia (infections); sort it into production vs destruction vs sequestration.","Marrow: PSIS safest for aspirate and core. Sternum aspirate only (never core). Tibia aspirate in children only. Never skull or ribs.","Five tests: aspirate morphology (M:E 1:1–3:1), flow, cytogenetics (karyotype/FISH), molecular, core (cellularity ≈ 100 − age).","Aplastic anemia: hypocellular marrow, no precursors, normal flow and karyotype; not cancer; idiopathic most common; bimodal; ATG + cyclosporine, transplant.","Fanconi: short stature, thumb/radial defects, pigmentation. Dyskeratosis congenita: pigmentation, nail dystrophy, oral leukoplakia.","APL: DIC (high INR, D-dimer), many Auer rods, CD34−/HLA-DR−, t(15;17) PML-RARA by karyotype/FISH; early death from hemorrhage (ICH).","APL bleeding = DIC + hyperfibrinolysis (t-PA, u-PA, annexin II) + low platelets. M3 (WBC low, 75%) vs M3v (WBC >10, 25%).","MDS: older, ineffective hematopoiesis, macrocytic cytopenias, AML risk. del(5q); SF3B1 = ring sideroblasts."],
cards:[["Safest site for marrow aspirate and core?","Posterior superior iliac spine (PSIS)."],["Why never a core biopsy from the sternum?","Too close to the heart."],["Where can a tibial aspirate be taken?","Children only (never a core)."],["Normal marrow myeloid:erythroid ratio?","1:1 to 3:1"],["Rule of thumb for normal marrow cellularity?","100 − age (%)."],["Cytogenetics vs molecular genetics?","Cytogenetics = chromosome structure (karyotype, FISH). Molecular = mutations within genes (PCR, sequencing)."],["Cytogenetic and molecular examples in MDS?","del(5q); SF3B1 mutation (ring sideroblasts)."],["Marrow findings in aplastic anemia?","Markedly hypocellular, only lymphocytes and plasma cells, no precursors or megakaryocytes; normal flow and karyotype."],["Most common cause of acquired aplastic anemia?","Idiopathic."],["Age pattern of aplastic anemia?","Bimodal: children/young adults and >60."],["Immunosuppressive therapy for aplastic anemia?","Antithymocyte globulin (ATG) + cyclosporine."],["Triad of dyskeratosis congenita?","Skin hyperpigmentation, nail dystrophy, oral leukoplakia."],["Classic physical findings of Fanconi anemia?","Short stature, thumb/radial defects (triphalangeal thumb), skin pigmentation."],["Flow cytometry clue to APL?","CD33/CD13/CD117/MPO positive but CD34 and HLA-DR negative."],["Confirmatory test for APL?","Karyotype t(15;17) and FISH for PML-RARA."],["Main cause of early death in APL?","Hemorrhage, often intracranial, from DIC and hyperfibrinolysis."],["Three bleeding mechanisms in APL?","DIC, abnormal (excess) fibrinolysis, thrombocytopenia."],["Median age at APL diagnosis?","About 40 years."],["Median age at MDS diagnosis?","65–70 years."]]}
]},

{name:"3 · High platelets, high red cells and MPNs", lectures:[

{id:"w11-thrombocytosis", title:"Approach to Thrombocytosis", who:"Lecture slides", y:2, mins:5,
big:"A high platelet count is usually reactive (infection, inflammation, iron deficiency, bleeding), even when it's over 1000. Look for the secondary cause first; only if you can't find one, test for an MPN, which is the kind that clots.",
los:["Define thrombocytosis and extreme thrombocytosis, and recognise a spurious count","Distinguish primary (clonal) from secondary (reactive) causes","Outline the work-up of thrombocytosis","Describe management and the complications of MPN-related thrombocytosis"],
secs:[
{t:"Definitions and false alarms", lo:[1], y:"H", h:`
<p>Platelets are small disc-shaped cell fragments essential for clotting. Normal range: <span class="k">150–400 × 10⁹/L</span>.</p>
<table class="tbl"><tr><th>Term</th><th>Platelet count</th></tr>
<tr><td><b>Thrombocytosis</b></td><td><span class="k">≥450 × 10⁹/L</span></td></tr>
<tr><td><b>Extreme thrombocytosis</b></td><td><span class="k">≥1000 × 10⁹/L</span> (up to 5% of patients with thrombocytosis)</td></tr></table>
<p><b>Spurious (false) thrombocytosis</b> is rare: the counter mistakes small non-platelet particles for platelets. <span class="k">Red cell fragments</span>, cryoglobulin crystals, fragments of neoplastic cells, bacteria. Check the blood film.</p>
`},
{t:"Primary vs secondary causes", lo:[2], y:"H", h:`
<p class="why">Most high platelet counts are a reaction, not a disease of the marrow.</p>
<div class="cmp"><div><h5>Primary (clonal): defect inside the stem cell</h5><ul><li><b>MPNs</b>: essential thrombocythemia, polycythemia vera, primary myelofibrosis, CML</li><li>MDS/MPN overlap syndromes</li><li>Congenital: familial thrombocytosis</li></ul></div><div><h5>Secondary (reactive): something outside drives the marrow</h5><ul><li><span class="k">Infection</span> (acute or chronic)</li><li><span class="k">Inflammation</span>: IBD, RA, SLE</li><li>Tissue damage: trauma, surgery, burns</li><li><span class="k">Iron deficiency</span></li><li>Hemorrhage or hemolysis</li><li>Hyposplenism (surgical or functional)</li><li>Malignancy: lung, breast, ovarian, colorectal; lymphoma</li><li>Rebound after myelosuppression</li></ul></div></div>
<p><span class="k">Secondary causes are more common than primary</span>: 88% of patients with platelets ≥500 had a secondary cause, and so did <span class="k">82% with extreme thrombocytosis (≥1000)</span>. A very high count does not mean an MPN (slide quiz).</p>
`},
{t:"Work-up: secondary causes first", lo:[3], y:"H", h:`
<ol class="steps"><li><b>History and physical</b> for both. Secondary: symptoms of infection, inflammation, tissue damage, bleeding, iron deficiency, malignancy. Primary: B symptoms, thrombosis, symptoms of splenomegaly. Exam: vitals; signs of infection, inflammation, malignancy, hemolysis, bleeding; <b>spleen, liver, lymph nodes</b>.</li>
<li><b>Tests for secondary causes</b>: CBC with differential and <b>blood film</b>; <span class="k">ferritin</span> (iron deficiency); hemolysis screen if suspected (bilirubin, LDH, reticulocytes, haptoglobin, DAT); other tests guided by history (infection, cancer work-up).</li>
<li><b>No secondary cause → investigate for a primary cause (MPN)</b>:<ul><li>CBC, differential and film: other lineages up? Immature myeloid cells (suggest CML or myelofibrosis)?</li><li><b>Driver mutation testing</b> (table below).</li><li>Bone marrow aspirate and core biopsy.</li></ul></li></ol>
<table class="tbl"><tr><th>MPN</th><th>Driver mutations</th></tr>
<tr><td>CML</td><td><span class="k">BCR::ABL1</span> rearrangement</td></tr>
<tr><td>ET</td><td><span class="k">JAK2 V617F, CALR, MPL W515L/K</span></td></tr>
<tr><td>PV</td><td>JAK2 V617F, JAK2 exon 12</td></tr>
<tr><td>PMF</td><td>JAK2 V617F, CALR, MPL W515L/K</td></tr></table>
<p class="small">Slide quiz traps: don't complete an MPN work-up before assessing secondary causes, and don't do a bone marrow when a secondary cause is suspected.</p>
`},
{t:"Management and complications", lo:[4], y:"H", h:`
<ul><li><b>Secondary</b>: treat the cause (iron for iron deficiency, antibiotics for infection). The count settles on its own.</li>
<li><b>Primary</b>: treatment depends on which MPN (see Myeloproliferative Neoplasms).</li></ul>
<p><b>Complications of MPN thrombocytosis</b> (<span class="k">thrombosis is linked to primary, not reactive, thrombocytosis</span>):</p>
<ul><li><span class="k">Arterial and venous thrombosis</span>.</li>
<li><b>Bleeding</b>, mainly at very high counts (especially ≥1000), from an <span class="k">acquired von Willebrand syndrome</span>: huge numbers of platelets bind and clear the large VWF multimers.</li></ul>
`}
],
rr:["Platelets 150–400. Thrombocytosis ≥450; extreme ≥1000 (up to 5%).","Spurious: red cell fragments, cryoglobulins, tumour cell fragments, bacteria. Check the film.","Primary: ET, PV, PMF, CML, MDS/MPN, familial. Secondary: infection, inflammation, tissue damage, iron deficiency, bleeding/hemolysis, hyposplenism, cancer, rebound.","Secondary is commoner: 88% at ≥500, 82% even at ≥1000.","Work-up: H&P → CBC/diff/film, ferritin, hemolysis screen → only then JAK2/CALR/MPL/BCR::ABL1 and marrow.","MPN thrombocytosis: arterial + venous thrombosis; bleeding at very high counts from acquired von Willebrand syndrome. Reactive thrombocytosis doesn't clot."],
cards:[["Platelet count that defines thrombocytosis?","≥450 × 10⁹/L"],["Extreme thrombocytosis?","≥1000 × 10⁹/L"],["Four causes of spurious thrombocytosis?","Red cell fragments, cryoglobulin crystals, neoplastic cell fragments, bacteria."],["Are most cases of extreme thrombocytosis primary?","No: about 82% are secondary (reactive)."],["Name six secondary causes of thrombocytosis.","Infection, inflammation, tissue damage (surgery, trauma, burns), iron deficiency, bleeding/hemolysis, hyposplenism, cancer, rebound after myelosuppression."],["Key blood test for a common reactive cause?","Ferritin (iron deficiency)."],["Driver mutations to test in suspected ET?","JAK2 V617F, CALR, MPL W515L/K (and BCR::ABL1 to exclude CML)."],["Should a marrow be done if a secondary cause is suspected?","No."],["Are thrombotic complications linked to primary or reactive thrombocytosis?","Primary (MPN)."],["Why do patients with very high platelet counts bleed?","Acquired von Willebrand syndrome (platelets absorb and clear large VWF multimers)."]]},

{id:"w11-mpn", title:"Myeloproliferative Neoplasms: PV, ET, MF", who:"Dr. Cyrus Hsia", y:3, mins:11,
big:"MPNs are stem-cell cancers in which one acquired mutation (BCR-ABL in CML; JAK2, CALR or MPL in the others) switches growth signalling on permanently. Which cell line overflows names the disease; thrombosis, bleeding and progression to myelofibrosis or AML are what harm patients.",
los:["Discuss the stem cell as the origin of myeloproliferative neoplasms","Distinguish the common features of the myeloproliferative neoplasms","Describe the clinical presentations of the myeloproliferative neoplasms","Describe how to reach the diagnosis of each myeloproliferative neoplasm","List the gene mutations in the myeloproliferative neoplasms"],
secs:[
{t:"What an MPN is", lo:[1,2], y:"H", h:`
<p class="why">Learn the shared features once and each MPN becomes a variation on the theme.</p>
<p><b>Definition</b>: a heterogeneous group of hematologic malignancies from <span class="k">clonal stem cells that produce an excess (cytosis) of one or more myeloid lines</span>: granulocytes, red cells and/or megakaryocytes/platelets. Unlike acute leukemia, the cells still mature and work, there are just too many.</p>
<p class="flow">Proto-oncogene → mutation or translocation (spontaneous, radiation, chemical, viral) → oncogene → uncontrolled proliferation</p>
<p><b>The four classic MPNs</b>: <span class="k">CML, polycythemia vera (PV), essential thrombocythemia (ET), myelofibrosis (MF)</span>.</p>
<p><b>Epidemiology</b>: each about 0.3–4 per 100,000; male:female 1.2:1; <span class="k">mean age &gt;60</span>.</p>
<p><b>Common features</b> (summary slide):</p>
<ul><li>Arise from mutations in the <span class="k">stem cell compartment</span>.</li>
<li>Uncontrolled growth of early marrow cells, <span class="k">splenomegaly</span>, and <span class="k">risk of transformation to AML</span>.</li>
<li>Each has its own WHO 2016 diagnostic criteria.</li>
<li>Acquired mutations: <b>JAK2 V617F, JAK2 exon 12, MPL, CALR</b>.</li>
<li>Morbidity and mortality come from <span class="k">thrombosis, bleeding, and progression to myelofibrosis or AML</span>.</li></ul>
<p class="small">History (recognise): Dameshek linked PV, ET, MF and CML in 1951; JAK2 V617F described in 2005; renamed "neoplasms" by WHO in 2008.</p>
`},
{t:"Driver mutations and JAK2", lo:[1,5], y:"H", h:`
<p class="why">The mutation is the diagnostic test, and it explains why the disease behaves as it does.</p>
<table class="tbl"><tr><th>MPN</th><th>Driver</th><th>Frequency</th><th>Main picture</th></tr>
<tr><td><b>CML</b></td><td>Philadelphia chromosome (<span class="k">BCR-ABL</span>)</td><td><span class="k">100%</span></td><td>Neutrophilia with left shift</td></tr>
<tr><td><b>PV</b></td><td><span class="k">JAK2 V617F</span> (+ JAK2 exon 12)</td><td><span class="k">&gt;90–95%</span> V617F; ~97% with exon 12</td><td>Erythrocytosis</td></tr>
<tr><td><b>ET</b></td><td>JAK2 V617F; else CALR or MPL</td><td><span class="k">50–60%</span> JAK2</td><td>Thrombocytosis</td></tr>
<tr><td><b>MF</b></td><td>JAK2 V617F; else CALR or MPL</td><td>50–60% JAK2</td><td>Pancytopenia from marrow fibrosis</td></tr></table>
<p><b>How JAK2 V617F works.</b> JAK2 is a cytoplasmic tyrosine kinase attached to the inside of cytokine receptors, including the <b>EPO receptor</b>. Normally it fires only when EPO binds. The V617F mutation (valine → phenylalanine at position 617) sits in the <span class="k">JH2 pseudokinase domain, which normally switches JAK2 off</span>. With that brake broken, JAK2 signals (STAT, PI3K, RAS-MAPK) <span class="k">without any cytokine</span>. The gene is on chromosome 9p.</p>
<p>Because JAK2 also serves the thrombopoietin and G-CSF receptors, PV often raises <b>all three</b> lines, not just red cells.</p>
`},
{t:"Telling the MPNs apart", lo:[2,3,4], y:"H", h:`
<table class="tbl"><tr><th></th><th>PV</th><th>ET</th><th>MF</th></tr>
<tr><td>Typical CBC</td><td><span class="k">High Hb</span> (often WBC and platelets up too)</td><td><span class="k">High platelets</span> only</td><td><span class="k">Pancytopenia</span> (early can be high)</td></tr>
<tr><td>Classic case</td><td>50 y man, fatigue, dizziness, <b>itch after a bath</b>, ruddy face, splenomegaly. WBC 14, Hb 220, Plt 550</td><td>70 y woman, incidental platelets 980, mild splenomegaly</td><td>60 y man, fatigue, <b>early satiety</b>, weight loss, <b>marked splenomegaly</b>. WBC 2, Hb 56, Plt 52</td></tr>
<tr><td>Film</td><td>Crowded red cells</td><td>Many (often large) platelets</td><td><span class="k">Teardrop cells, leukoerythroblastic</span></td></tr>
<tr><td>First thing to exclude</td><td>Secondary erythrocytosis</td><td>Reactive thrombocytosis</td><td>Other causes of pancytopenia</td></tr>
<tr><td>Prognosis</td><td>Untreated 2–3 years; treated slightly reduced</td><td>Slightly below normal lifespan</td><td>Worst of the three</td></tr></table>
`},
{t:"Polycythemia vera", lo:[3,4], y:"H", h:`
<p class="why">First prove the red cell mass is truly up, then decide primary vs secondary. The clinical features and the full work-up are in Approach to Erythrocytosis.</p>
<ul><li><b>Apparent (relative) polycythemia</b>: plasma volume down, red cell mass normal. Dehydration, diuretics, blood loss.</li>
<li><b>True polycythemia</b>: primary (<b>PV</b>) or secondary (hypoxia such as lung disease; EPO-secreting kidney or liver cancers; EPO doping or testosterone).</li></ul>
<table class="tbl"><tr><th>WHO 2016 PV criteria</th><th>Detail</th></tr>
<tr><td>Major 1</td><td><span class="k">Hb &gt;165 g/L (men) or &gt;160 g/L (women)</span>; or Hct &gt;49% / &gt;48%; or increased red cell mass</td></tr>
<tr><td>Major 2</td><td>Marrow: hypercellular for age with proliferation of all three lines (<b>panmyelosis</b>), pleomorphic mature megakaryocytes</td></tr>
<tr><td>Major 3</td><td><span class="k">JAK2 V617F or JAK2 exon 12 mutation</span></td></tr>
<tr><td>Minor</td><td><span class="k">Subnormal serum EPO</span></td></tr></table>
<p>Diagnosis: <span class="k">all 3 major, or the first 2 major + the minor</span>. A marrow may not be needed if Hb is &gt;185 (men) or &gt;165 (women) with the JAK2 mutation and low EPO.</p>
<p><b>Management</b> (goal: prevent thrombosis):</p>
<ul><li><span class="k">Low-dose ASA 81 mg daily</span> for all.</li>
<li><b>High risk</b> (<span class="k">age ≥60 or prior thrombosis</span>) → <span class="k">hydroxyurea</span> (cytoreduction) ± phlebotomy.</li>
<li><b>Low risk</b> → <span class="k">phlebotomy</span>.</li>
<li>Reduce conventional cardiovascular risk factors.</li></ul>
<p><b>Complications</b>: arterial and venous thrombosis, bleeding, AML, myelofibrosis.</p>
`},
{t:"Essential thrombocythemia", lo:[3,4], y:"H", h:`
<p class="why">ET is a diagnosis of exclusion: rule out reactive thrombocytosis and the other MPNs.</p>
<p>Reactive causes to exclude: infection, inflammatory disorders, cancer, chronic iron deficiency (see Approach to Thrombocytosis). ET can present with <b>bleeding or thrombosis</b>.</p>
<table class="tbl"><tr><th>WHO 2016 ET criteria</th><th>Detail</th></tr>
<tr><td>Major 1</td><td><span class="k">Platelets ≥450 × 10⁹/L</span></td></tr>
<tr><td>Major 2</td><td>Marrow: proliferation mainly of <b>megakaryocytes</b> (enlarged, mature, hyperlobulated nuclei); no significant increase in granulocyte or red cell production; at most minor reticulin fibrosis</td></tr>
<tr><td>Major 3</td><td><span class="k">Not meeting criteria for CML (BCR-ABL+), PV, PMF, MDS</span> or other myeloid neoplasm</td></tr>
<tr><td>Major 4</td><td><span class="k">JAK2, CALR or MPL mutation</span></td></tr>
<tr><td>Minor</td><td>Another clonal marker, or no evidence of reactive thrombocytosis</td></tr></table>
<p>Diagnosis: all 4 major, or the first 3 major + the minor.</p>
<p><b>Management</b>: ASA 81 mg daily; <b>high risk (age ≥60 or prior thrombosis) → hydroxyurea</b>; <span class="k">low risk → monitor only</span> (no phlebotomy: it's platelets, not red cells, that are high); reduce cardiovascular risks.</p>
<p><b>Complications</b>: thrombosis (arterial and venous), bleeding, AML, myelofibrosis.</p>
`},
{t:"Myelofibrosis", lo:[3,4], y:"H", h:`
<p class="why">When the marrow scars, blood-making moves to the spleen and liver, and the film shows the cells squeezed out.</p>
<ul><li><b>Presentation</b>: fatigue, <span class="k">early satiety and weight loss</span> (huge spleen), <span class="k">marked splenomegaly</span>, cytopenias.</li>
<li><b>Film</b>: <span class="k">teardrop cells</span> (dacrocytes, red cells deformed squeezing out of a fibrotic marrow) and a <span class="k">leukoerythroblastic picture</span> (myelocytes and nucleated red cells in blood).</li>
<li><b>Marrow</b>: megakaryocyte proliferation with atypia and <b>reticulin and/or collagen fibrosis</b> (silver stain shows black fibres). Aspirate is often a "dry tap".</li></ul>
<table class="tbl"><tr><th>WHO 2016 PMF</th><th>Criteria</th></tr>
<tr><td>Major (all 3 required)</td><td>1. Megakaryocyte proliferation and atypia with <span class="k">reticulin/collagen fibrosis grade 2–3</span>. 2. <span class="k">JAK2, CALR or MPL</span> mutation, another clonal marker, or no reactive cause of fibrosis. 3. Not meeting criteria for another myeloid neoplasm.</td></tr>
<tr><td>Minor (≥1, on 2 consecutive tests)</td><td>Anemia not due to another condition; WBC ≥11 × 10⁹/L; palpable splenomegaly; LDH above normal; leukoerythroblastosis</td></tr></table>
<p><b>Treatment</b> (goals individualised and revisited):</p>
<ol class="steps"><li><b>Curative</b>: only <span class="k">allogeneic stem cell transplant</span>, for younger, healthier patients with severe disease.</li>
<li><b>Conventional</b>: symptom control with transfusions, steroids, hydroxyurea, erythropoietin.</li>
<li><b>Targeted</b>: <span class="k">ruxolitinib, a JAK inhibitor</span> (shrinks the spleen, eases symptoms).</li></ol>
`},
{t:"Natural history: where MPNs go", lo:[2], y:"M", h:`
<p class="why">The long-term worry in PV and ET is that they "burn out" into fibrosis or turn into AML.</p>
<table class="tbl"><tr><th>Transition</th><th>Risk on the slide</th></tr>
<tr><td>PV or ET → myelofibrosis</td><td><span class="k">10–20%</span></td></tr>
<tr><td>PV or ET → AML directly</td><td>2–7%</td></tr>
<tr><td>MF → AML</td><td><span class="k">8–30%</span></td></tr></table>
<p>Hydroxyurea lowers clotting risk but is itself a chemotherapy, which is why it's reserved for high-risk patients.</p>
`}
],
rr:["MPN = clonal stem cell disease with excess mature myeloid cells. Four classic: CML, PV, ET, MF. Mean age >60.","Shared: splenomegaly, AML risk, thrombosis, bleeding, progression to MF.","CML: BCR-ABL 100%. PV: JAK2 V617F >90–95% (+exon 12 ≈ 97%). ET and MF: JAK2 50–60%, else CALR or MPL.","JAK2 V617F breaks the JH2 pseudokinase brake → EPO-independent signalling (STAT, PI3K, MAPK); all three lines can rise.","PV WHO: Hb >165 M / >160 F, panmyelosis on marrow, JAK2; minor = low EPO. 3 major or 2 major + minor.","PV Rx: ASA 81 all; ≥60 or prior thrombosis → hydroxyurea ± phlebotomy; low risk → phlebotomy.","ET: platelets ≥450, megakaryocyte proliferation, not another MPN, JAK2/CALR/MPL. Rx: ASA; high risk → hydroxyurea; low risk → monitor.","MF: early satiety, huge spleen, pancytopenia, teardrops, leukoerythroblastic, reticulin fibrosis. Rx: allo SCT (only cure), transfusions, ruxolitinib.","PV/ET → MF 10–20%; PV/ET → AML 2–7%; MF → AML 8–30%."],
cards:[["Define a myeloproliferative neoplasm.","Clonal stem cell malignancy producing an excess of one or more mature myeloid lines (granulocytes, red cells, platelets)."],["Four classic MPNs?","CML, polycythemia vera, essential thrombocythemia, myelofibrosis."],["Five shared features of MPNs?","Stem cell origin, splenomegaly, AML risk, thrombosis/bleeding, progression to myelofibrosis."],["Frequency of BCR-ABL in CML?","100%"],["Frequency of JAK2 V617F in PV? In ET and MF?","PV >90–95%; ET and MF 50–60%."],["Other driver mutations in JAK2-negative ET and MF?","CALR and MPL (W515L/K)."],["PV mutation if JAK2 V617F is negative?","JAK2 exon 12."],["Where is the V617F mutation and what does it do?","In the JH2 pseudokinase (negative regulatory) domain; JAK2 signals without cytokine binding."],["Apparent vs true polycythemia?","Apparent: low plasma volume (dehydration, diuretics). True: increased red cell mass (primary PV or secondary)."],["WHO 2016 Hb threshold for PV?",">165 g/L men, >160 g/L women (or Hct >49% / >48%)."],["Minor criterion for PV?","Subnormal serum erythropoietin."],["High-risk PV or ET?","Age ≥60 or prior thrombosis."],["Treatment of high-risk PV?","ASA 81 mg + hydroxyurea ± phlebotomy."],["Treatment of low-risk ET?","ASA 81 mg and monitoring."],["Classic symptom after a hot bath in PV?","Pruritus (aquagenic)."],["Film findings in myelofibrosis?","Teardrop cells and leukoerythroblastic picture (immature myeloids, nucleated RBCs)."],["Why early satiety in myelofibrosis?","Massive splenomegaly from extramedullary hematopoiesis compressing the stomach."],["Only curative treatment for myelofibrosis?","Allogeneic stem cell transplant."],["JAK inhibitor used in myelofibrosis?","Ruxolitinib"],["Risk of PV/ET progressing to myelofibrosis? MF to AML?","10–20%; 8–30%."]]},

{id:"w11-erythrocytosis", title:"Approach to Erythrocytosis", who:"Dr. Selay Lam", y:3, mins:9,
big:"Red cell production is set by EPO, which the kidney makes when it senses low oxygen. So check the EPO level: low EPO means the marrow is running on its own (PV, check JAK2); normal or high EPO means something is telling a normal marrow to make more (hypoxia, a tumour, drugs).",
los:["Understand the role and production of erythropoietin","Formulate a differential diagnosis for erythrocytosis","Determine the appropriate action for different cases of erythrocytosis"],
secs:[
{t:"Erythropoietin: the oxygen thermostat", lo:[1], y:"H", h:`
<p class="why">Every branch of the erythrocytosis algorithm hangs on the EPO level, so understand what moves it.</p>
<ul><li><b>EPO</b> is a 34 kDa glycoprotein. It's made in the <b>liver</b> in the fetus and newborn, and after birth by <span class="k">interstitial (peritubular) fibroblasts of the kidney</span>.</li>
<li><b>Low oxygen</b> stabilises the transcription factor <span class="k">hypoxia-inducible factor (HIF)</span>, which (with CREB and p300) switches on the EPO gene. More kidney cells make EPO in hypoxia.</li>
<li>EPO binds <b>EPO receptors</b> on erythroid progenitors (CFU-E through basophilic erythroblast are EPO-dependent), signals through <b>JAK2</b>, and keeps them alive and dividing.</li>
<li>Feedback: anemia → less oxygen delivery → kidney makes more EPO → more red cells → normal oxygen turns EPO back down.</li></ul>
<p class="small">EPO also plays roles in wound healing and the brain's response to neuronal injury.</p>
`},
{t:"Definition and the first split", lo:[2], y:"H", h:`
<p class="why">Erythrocytosis is about increased production (destruction is rarely the issue), and the question is who's driving it.</p>
<p><b>Erythrocytosis</b>: hemoglobin above the lab reference range, <span class="k">&gt;170 g/L in men, &gt;160 g/L in women</span>.</p>
<p class="small">These are the lecture's lab cut-offs; the WHO 2016 PV criterion uses &gt;165 g/L for men (see Myeloproliferative Neoplasms). Also exclude <b>apparent</b> erythrocytosis from low plasma volume (dehydration, diuretics) before working it up.</p>
<div class="cmp"><div><h5>Primary (marrow problem)</h5><ul><li>Marrow out of control</li><li>Usually a <b>clonal</b> disorder (hematologic neoplasm)</li><li><span class="k">EPO low</span> (feedback suppresses it)</li><li>Often all three lines up</li></ul></div><div><h5>Secondary (reactive)</h5><ul><li>Marrow is normal, but something tells it to make more</li><li><span class="k">EPO normal or high</span></li><li>Usually isolated high Hb</li></ul></div></div>
<p>Then ask the same <b>What / When / How / Why</b> questions as for leukocytosis: which line, how high, since when (old results, trend), symptoms, cause, urgency of referral.</p>
`},
{t:"Causes of erythrocytosis", lo:[2], y:"H", h:`
<table class="tbl"><tr><th></th><th>Congenital</th><th>Acquired</th></tr>
<tr><td><b>Primary</b> (low EPO)</td><td>EPO receptor (EPOR) mutation</td><td><span class="k">Polycythemia vera</span></td></tr>
<tr><td><b>Secondary</b> (normal/high EPO)</td><td>Defects in the oxygen-sensing pathway (VHL incl. Chuvash polycythemia, PHD2, HIF2A); left shift of the Hb-O₂ curve (high-affinity hemoglobins, 2,3-BPG deficiency)</td><td>See below</td></tr></table>
<p><span class="k">Congenital causes are very uncommon.</span> The acquired secondary causes are the ones you'll meet:</p>
<table class="tbl"><tr><th>Group</th><th>Causes</th></tr>
<tr><td><b>Systemic hypoxia</b></td><td><span class="k">COPD, right-to-left shunt, smoking, obstructive sleep apnea, high altitude</span></td></tr>
<tr><td><b>Local (kidney) hypoxia</b></td><td>Renal artery stenosis, renal cysts, post renal transplant</td></tr>
<tr><td><b>EPO-producing tumours</b></td><td><span class="k">Cerebellar hemangioblastoma, renal cell carcinoma, hepatocellular carcinoma, pheochromocytoma</span></td></tr>
<tr><td><b>Drugs</b></td><td><span class="k">EPO, androgens (testosterone)</span>, SGLT2 inhibitors</td></tr></table>
<p class="small">Smoking raises Hb two ways: carbon monoxide blocks oxygen carriage (tissue hypoxia), and COPD adds true hypoxemia.</p>
`},
{t:"History and exam", lo:[2,3], y:"M", h:`
<p class="why">History is "extremely important": most secondary causes are found by asking.</p>
<table class="tbl"><tr><th>Ask about</th><th>Points to</th></tr>
<tr><td>Snoring, gasping, apneas at night</td><td>Obstructive sleep apnea</td></tr>
<tr><td>Smoking (with or without COPD)</td><td>Hypoxia, carbon monoxide</td></tr>
<tr><td>Heart failure symptoms; congenital heart disease</td><td>Shunt, hypoxia</td></tr>
<tr><td>Travel to or living at high altitude</td><td>Hypoxia</td></tr>
<tr><td>Exogenous steroid (testosterone) use</td><td>Drug</td></tr>
<tr><td>Constitutional symptoms</td><td>EPO-producing tumour</td></tr>
<tr><td><span class="k">Pruritus, early satiety</span></td><td>PV (itch, big spleen)</td></tr></table>
<p><b>Exam</b>: vitals (O₂ saturation), signs of hypoxia or complications, <b>clubbing</b>, murmur, heart failure signs, splenomegaly.</p>
`},
{t:"The work-up: EPO first, then JAK2", lo:[3], y:"H", h:`
<p class="why">Two tests sort almost every patient: serum EPO and JAK2 V617F.</p>
<table class="tbl"><tr><th>Result</th><th>Meaning</th><th>Next step</th></tr>
<tr><td><b>Low EPO, JAK2 V617F +</b></td><td><span class="k">Polycythemia vera</span></td><td>Treat and refer (JAK2 V617F is in &gt;90% of PV)</td></tr>
<tr><td><b>Low EPO, JAK2 V617F −</b></td><td>Possible PV with a rarer mutation</td><td><span class="k">JAK2 exon 12 testing and bone marrow</span>. Positive or consistent → PV. Negative → consider EPOR mutation testing</td></tr>
<tr><td><b>Normal/high EPO, JAK2 −</b></td><td><span class="k">Secondary erythrocytosis</span></td><td>Find the cause: <span class="k">PFTs, echocardiogram, sleep study</span>, testosterone/steroid history, CT if the rest is negative. If nothing, consider germline mutations</td></tr></table>
<div class="case"><b>Summary slide</b>: <span class="k">all cell lines up</span> → think PV: start ASA, phlebotomy, refer. <span class="k">Isolated erythrocytosis → likely secondary</span>: confirm with an EPO level; if normal or high, do PFTs, sleep study, echo, and consider CT for an EPO-producing tumour.</div>
`},
{t:"Polycythemia vera: features and treatment", lo:[2,3], y:"H", h:`
<p class="why">PV is the primary cause you can't miss: its main danger is thrombosis, and treatment is built around preventing it.</p>
<ul><li>Clonal hematopoiesis, often with raised granulocytes and platelets. Most common MPN in the US; incidence about 1.1 per 100,000 per year; slight male predominance; <span class="k">median age 60–65</span> (5% under 40).</li>
<li>Cause: acquired somatic <b>JAK2 V617F</b> (EPO-independent signalling). JAK2 V617F and exon 12 together account for <span class="k">95–99% of PV</span>, which is why all three lines are often up.</li></ul>
<table class="tbl"><tr><th>Clinical feature</th><th>Detail</th></tr>
<tr><td><span class="k">Thrombosis</span> (25%)</td><td>Arterial (MI, stroke, TIA) and venous (DVT, PE, unusual sites: abdominal veins, cerebral sinuses)</td></tr>
<tr><td>Microcirculation</td><td>Headache, visual disturbance, dizziness; <b>erythromelalgia</b> (burning red hands and feet); paresthesia</td></tr>
<tr><td>Skin</td><td><b>Plethora</b> (70%); <span class="k">pruritus, especially after a bath</span></td></tr>
<tr><td>Other</td><td>Hypertension, gout, <span class="k">splenomegaly</span> (70%); risk of AML and myelofibrosis</td></tr></table>
<p><b>Why it clots</b>: a high hematocrit raises <b>blood viscosity</b>, increases shear-induced platelet activation, and changes the red cell membrane so cells aggregate. All add up to hypercoagulability.</p>
<p><b>Management</b> (goal: decrease thrombosis risk):</p>
<ul><li><span class="k">Everyone: ASA 81 mg + keep Hct &lt;0.45</span>.</li>
<li><span class="k">Age ≥60 or prior thrombosis → high risk → cytoreduction with hydroxyurea</span>.</li>
<li>Neither → low risk → <b>phlebotomy</b>.</li></ul>
<p class="small"><b>Phlebotomy</b> (bloodletting) brings down hemoglobin only. <b>Cytoreduction</b> brings down all the counts.</p>
`},
{t:"Secondary erythrocytosis: treat the cause", lo:[3], y:"H", h:`
<ul><li><b>Treat the underlying cause</b> (CPAP for sleep apnea, stop smoking, stop testosterone, remove the tumour).</li>
<li><span class="k">Thrombosis risk is much lower than in an MPN.</span></li>
<li><span class="k">Be careful suggesting phlebotomy</span>, especially when hypoxia drives the erythrocytosis: the extra red cells are compensating for low oxygen, and removing them can make the patient worse.</li></ul>
`}
],
rr:["EPO: kidney interstitial fibroblasts (liver in fetus); hypoxia → HIF → EPO → EPO-R/JAK2 on erythroid progenitors.","Erythrocytosis: Hb >170 g/L men, >160 g/L women (lecture). Exclude apparent (dehydration, diuretics).","Primary (marrow, clonal, low EPO): PV, EPOR mutation. Secondary (normal marrow, normal/high EPO).","Secondary acquired: systemic hypoxia (COPD, shunt, smoking, OSA, altitude), renal hypoxia (RAS, cysts, transplant), tumours (cerebellar hemangioblastoma, RCC, HCC, pheo), drugs (EPO, testosterone, SGLT2i). Congenital very rare.","Work-up: EPO + JAK2 V617F. Low EPO + JAK2+ = PV. Low EPO + JAK2− → exon 12 + marrow. Normal/high EPO → PFT, echo, sleep study, testosterone, CT.","All lines up → PV: ASA, phlebotomy, refer. Isolated high Hb → likely secondary.","PV: median age 60–65; thrombosis 25%, plethora 70%, splenomegaly 70%, aquagenic pruritus, erythromelalgia, gout.","PV Rx: ASA 81 + Hct <0.45 all; ≥60 or prior clot → hydroxyurea; else phlebotomy. Phlebotomy lowers Hb only.","Secondary: treat cause; low thrombosis risk; caution with phlebotomy if hypoxia-driven."],
cards:[["Where is EPO made after birth?","Interstitial (peritubular) fibroblasts of the kidney."],["Transcription factor that switches on EPO in hypoxia?","Hypoxia-inducible factor (HIF)."],["Kinase that carries the EPO receptor's signal?","JAK2"],["Hb that defines erythrocytosis in this lecture?",">170 g/L men, >160 g/L women."],["EPO level in primary vs secondary erythrocytosis?","Primary: low. Secondary: normal or high."],["Five causes of systemic hypoxia that raise Hb?","COPD, right-to-left shunt, smoking, obstructive sleep apnea, high altitude."],["Four EPO-producing tumours?","Cerebellar hemangioblastoma, renal cell carcinoma, hepatocellular carcinoma, pheochromocytoma."],["Drugs that cause erythrocytosis?","EPO, androgens (testosterone), SGLT2 inhibitors."],["Local renal causes of erythrocytosis?","Renal artery stenosis, renal cysts, post renal transplant."],["First two tests in erythrocytosis?","Serum EPO and JAK2 V617F."],["Low EPO, JAK2 V617F negative: next?","JAK2 exon 12 testing and bone marrow biopsy."],["Normal EPO, JAK2 negative: work-up?","PFTs, echocardiogram, sleep study, testosterone/steroid history; CT if negative."],["Isolated high Hb with normal WBC and platelets: most likely?","Secondary erythrocytosis."],["Two clinical features that point to PV in the history?","Pruritus (after bathing) and early satiety (splenomegaly)."],["What is erythromelalgia?","Burning pain and redness of hands and feet from microvascular platelet activation (PV, ET)."],["Hematocrit target in PV?","<0.45"],["Phlebotomy vs hydroxyurea effect on counts?","Phlebotomy lowers Hb only; hydroxyurea lowers all counts."],["Why be cautious with phlebotomy in hypoxic secondary erythrocytosis?","The extra red cells compensate for hypoxia; removing them can worsen oxygen delivery."]]}
]}
]});

/* ============ WEEK 12 — LYMPH NODES, LYMPHOMA, MYELOMA & CANCER TREATMENT ============ */
BK.weeks.push({
n:12, title:"Lymphoma, Myeloma & Cancer Treatment",
blurb:"Work up a lump or a mediastinal mass, get tissue and read it, stage and treat lymphoma, recognise myeloma, and learn how chemo, targeted drugs and radiation kill cancer.",
groups:[
{name:"1 · A lump or a mass", lectures:[
{id:"w12-lad", title:"Approach to Lymphadenopathy", who:"Dr. Cheryl Foster", y:3, mins:8,
big:"Most enlarged nodes are reactive and go away; your job is to find the cause from the site, the story and the feel of the node, and to biopsy the ones with red flags or that won't settle.",
los:["List the differential diagnosis of lymphadenopathy","List and interpret pertinent history and physical examination findings in a patient with lymphadenopathy","List and interpret initial investigations, including laboratory and imaging studies","Determine whether there is an indication for a biopsy"],
secs:[
{t:"What counts as lymphadenopathy", lo:[1], y:"M", h:`
<p class="why">Sets your prior: in primary care, a big node is almost never cancer.</p>
<p>Lymph nodes are filters packed with lymphocytes that sample lymph for infection. Lymphoid tissue peaks in <b>adolescence</b>, which is why kids have so many palpable nodes. In adults, nodes are <span class="k">not normally palpable except in the inguinal region</span>.</p>
<p><b>Lymphadenopathy</b> = a node that is abnormal in <b>size or character</b>. Describe the pattern:</p>
<table class="tbl"><tr><th>Pattern</th><th>Meaning</th></tr>
<tr><td>Isolated</td><td>A single node</td></tr>
<tr><td>Localized</td><td>One anatomic area</td></tr>
<tr><td>Generalized</td><td><span class="k">More than one anatomic area</span>: think systemic disease (infection, autoimmune, lymphoma/leukemia)</td></tr></table>
<p>In primary care, <span class="k">&gt;98% of enlarged nodes are non-malignant</span>, most have a non-specific cause, and benign causes are more likely the younger the patient.</p>
`},
{t:"Differential: VITAMIN C", lo:[1], y:"H", h:`
<p class="why">The lecture's framework for the differential. Use it so you don't jump straight to lymphoma.</p>
<table class="tbl"><tr><th>Category</th><th>Examples</th></tr>
<tr><td><b>V</b>ascular</td><td>(listed for completeness)</td></tr>
<tr><td><b>I</b>nfectious</td><td>Bacterial (staph/strep, cat scratch), viral (EBV, CMV, HIV, hepatitis), <b>mycobacterial</b> (TB), fungal, protozoal (toxoplasmosis), spirochetal (syphilis, Lyme)</td></tr>
<tr><td><b>T</b>rauma</td><td>Local injury</td></tr>
<tr><td><b>A</b>utoimmune</td><td>SLE, RA, autoimmune lymphoproliferative disease; also sarcoidosis</td></tr>
<tr><td><b>M</b>etabolic</td><td>Addison's disease (also hyperthyroidism)</td></tr>
<tr><td><b>I</b>atrogenic</td><td><b>Drug reaction</b>, serum sickness</td></tr>
<tr><td><b>N</b>eoplasm</td><td><span class="k">Lymphoma, leukemia, metastatic solid tumour</span></td></tr>
<tr><td><b>C</b>ongenital</td><td>Lipid storage diseases, hemophagocytic lymphohistiocytosis (HLH)</td></tr></table>
<p><b>Generalized</b> lymphadenopathy, common causes: leukemia/lymphoma, solid tumour, post-transplant lymphoproliferative disorder; sarcoidosis, SLE, RA, dermatomyositis, scleroderma; mycobacteria, syphilis, staph/strep, HIV, hepatitis, EBV, CMV, cryptococcus, histoplasmosis.</p>
<p><b>Drugs</b> that cause lymphadenopathy: the anticonvulsants (<span class="k">phenytoin</span>, phenobarbital, carbamazepine), sulfonamides, allopurinol, penicillin, cephalosporins, isoniazid, hydralazine, atenolol, aspirin, tetracycline. Always take a medication history.</p>
<p class="small">Recognise only: Castleman disease, Kikuchi disease, Kawasaki disease, amyloidosis, bartonella.</p>
`},
{t:"Location points to the cause", lo:[1,2], y:"H", h:`
<p class="why">Each node group drains a region. Know the drainage and you know where to look for the source.</p>
<table class="tbl"><tr><th>Site</th><th>Drains</th><th>Think</th></tr>
<tr><td>Cervical (anterior, posterior, submandibular)</td><td>Scalp, mouth, pharynx, neck</td><td>Infection (EBV, pharyngitis, tonsillitis, TB); lymphoma; head and neck squamous cell carcinoma</td></tr>
<tr><td><b>Supraclavicular</b></td><td>Chest, abdomen</td><td><span class="k">Malignancy until proven otherwise</span>: intra-thoracic or intra-abdominal cancer (<b>Virchow's node</b>)</td></tr>
<tr><td>Mediastinal</td><td>Lungs, mediastinum</td><td>TB, sarcoidosis, primary or secondary malignancy</td></tr>
<tr><td>Axillary</td><td>Breast, arm, chest wall</td><td>Breast carcinoma, melanoma, arm infection (cat scratch)</td></tr>
<tr><td>Epitrochlear</td><td>Ulnar forearm and hand</td><td><span class="k">Secondary syphilis</span>, local infection, lymphoma</td></tr>
<tr><td>Inguinal</td><td>Leg, external genitalia, anal canal</td><td>Leg infection, STI; squamous cell cancer of penis, vulva or anus</td></tr></table>
<p class="small">Virchow's node is classically the <i>left</i> supraclavicular node, where the thoracic duct drains (standard teaching). The slide drawings also flag infraclavicular nodes as highly suspicious for lymphoma.</p>
`},
{t:"History and physical", lo:[2], y:"H", h:`
<p class="why">First ask whether the lump is a node at all, then use the story and the feel of it to sort reactive from sinister.</p>
<p><b>Is it really a node?</b> Does the location make sense? Mimics: lipoma, cyst, papilloma, hematoma, hemangioma, fibroma, fibroadenoma.</p>
<div class="cmp"><div><h5>History</h5><ul>
<li>Timing, duration, chronicity</li>
<li><span class="k">Constitutional (B) symptoms</span>: weight loss, fever, night sweats</li>
<li>Infectious exposures: cat scratches, tick bites, travel, TB contacts, sick contacts</li>
<li>Rash, joint or muscle pain (autoimmune)</li>
<li>Medications, smoking, sexual history</li>
<li>Family history of cancer or connective tissue disease</li></ul></div>
<div><h5>Physical exam</h5><ul>
<li><b>Location</b> and <b>size</b></li>
<li><b>Character</b>: hard or rubbery, tender or not, <span class="k">mobile or fixed</span>, matted</li>
<li>Signs of infection in the <b>drainage area</b>; fever</li>
<li>Cachexia, tonsils and pharynx</li>
<li>Rash, arthritis, mouth ulcers</li>
<li><b>Spleen and liver</b>; breast exam and DRE</li></ul></div></div>
<p>Tender, mobile nodes suggest inflammation. <b>Hard, fixed, matted, painless</b> nodes suggest cancer (hard = carcinoma; rubbery = classic for lymphoma).</p>
`},
{t:"Red flags for malignancy", lo:[2,4], y:"H", h:`
<p class="why">Any of these moves the patient off the "watch it" path and toward a biopsy.</p>
<ul>
<li><span class="k">Systemic symptoms</span>: fever &gt;1 week, fatigue, night sweats, weight loss &gt;10% of body weight</li>
<li><span class="k">Supraclavicular nodes</span></li>
<li><b>Generalized</b> lymphadenopathy</li>
<li><span class="k">Fixed, non-tender, matted nodes</span> without another explanation</li>
<li>Non-tender node <b>≥2 cm</b> that is growing or doesn't resolve after <b>2 weeks of antibiotics</b> (node &gt;1 cm from the newborn period in infants)</li>
<li>Abnormal CXR (mediastinal mass, hilar adenopathy); dyspnea</li>
<li>Abnormal CBC (blasts, cytopenias)</li>
<li>No ear, nose or throat symptoms to explain it</li>
<li>ESR or CRP that stays high or keeps rising</li></ul>
<p class="small">This list comes from the slide on concerning features in children; the adult algorithm uses the same core flags (B symptoms, supraclavicular, generalized, fixed/matted, abnormal CXR, dyspnea).</p>
`},
{t:"Work-up algorithm and when to biopsy", lo:[3,4], y:"H", h:`
<p class="why">The decision tree from the lecture: you'll be asked "what next?" at one of these branches.</p>
<ol class="steps">
<li><b>Obvious cause</b> (skin infection, pharyngitis) → treat it, ± referral.</li>
<li><b>Likely benign and self-limited</b> (viral or bacterial lymphadenitis) → <span class="k">observe for 2 weeks</span> (often with a course of antibiotics). Resolved → no further work-up.</li>
<li><b>Persistent</b>, failed antibiotics, or node present &gt;4–6 weeks → broaden the differential (cat scratch, mono, autoimmune, TB, STI) and order tests: CBC with differential, ESR/CRP, monospot, EBV/CMV serology, <i>Bartonella</i>, toxoplasma, ANA, PPD (TB skin test), STI testing by risk. A diagnostic result → treat.</li>
<li><b>Suspicious for malignancy</b> (red flags) → CBC with differential, LDH, uric acid; chest X-ray and ultrasound.</li>
<li>Abnormal or non-diagnostic results → <span class="k">biopsy</span>. <b>Excisional (surgical) biopsy</b> is preferred; core needle or FNA in specific cases.</li></ol>
<p><b>Send the tissue for:</b> <span class="k">histopathology, flow cytometry</span>, Gram stain and AFB, routine and fungal cultures. One sample answers "lymphoma, TB or bacterial?" at once.</p>
<p><b>Imaging:</b> ultrasound first (no radiation); CT or CXR for deeper disease. See Classification and Diagnostic Testing for Lymphoma for FNA vs core vs excisional.</p>
`},
{t:"Children", lo:[2,3], y:"M", h:`
<p>Lymphadenopathy in children is <span class="k">common</span>: about 41% of kids aged 2–5 and up to 90% of those aged 4–8 have palpable nodes. The approach is the same, but the bar for worry is higher.</p>
<p><b>Ultrasound</b> is the imaging of choice in children: no ionizing radiation, widely available, no sedation needed.</p>
<p class="small">Slide discrepancy: one slide says ultrasound is the modality of choice "in children &gt;14 years", but the algorithm says to <i>consider CT instead of ultrasound in children &gt;14</i>. Read it as: ultrasound for younger children; CT may be used in older teens.</p>
`},
{t:"Case: the ED nurse with a neck lump", lo:[1,2,3,4], y:"M", h:`
<div class="case"><b>28M</b>, 3-week left neck lump, no URTI symptoms, 2 months of poor appetite, 4 kg weight loss, fevers and sweats. Works as an <b>ED nurse</b>; moved from <b>India</b> at 12. Exam: T 37.8 °C, 3 × 3 cm firm rubbery <b>posterior cervical</b> mass with overlying erythema, non-tender; no other nodes, no hepatosplenomegaly.</div>
<p><b>Step 1:</b> 10 days of amoxicillin-clavulanate, CBC (Hgb 115, otherwise normal), CXR, neck ultrasound (confirms 3 × 3 cm mass), follow-up in 2 weeks.</p>
<p><b>Step 2:</b> no change after antibiotics → <b>ultrasound-guided aspirate and core biopsy</b> for histopathology, flow and culture → <span class="k">granulomas, AFB-positive</span> = <b>tuberculous lymphadenitis</b>.</p>
<p>Lesson: B symptoms plus a rubbery node look like lymphoma, but TB risk (endemic country, health-care worker) belongs high on the list. That's why you send biopsy tissue for culture and AFB, not just pathology.</p>
`}
],
rr:["Adult nodes normally palpable only in the groin; >98% of enlarged nodes in primary care are benign.","Isolated (1 node) vs localized (1 area) vs generalized (>1 area, think systemic).","VITAMIN C: vascular, infectious, trauma, autoimmune, metabolic, iatrogenic (drugs: phenytoin, allopurinol, sulfa, penicillin), neoplasm, congenital.","Site: supraclavicular = malignancy (Virchow's); epitrochlear = secondary syphilis; axillary = breast, melanoma; inguinal = leg infection, STI, anogenital SCC.","Red flags: B symptoms (fever >1 wk, sweats, >10% weight loss), supraclavicular, generalized, fixed/matted/non-tender, ≥2 cm not resolving after 2 wk antibiotics, abnormal CXR or CBC, rising ESR/CRP.","Likely benign → observe 2 weeks. Persistent >4–6 weeks or failed antibiotics → serology, CBC, ESR/CRP, PPD. Suspicious → CBC, LDH, uric acid, CXR, US → biopsy.","Biopsy: excisional preferred; send for histology, flow cytometry, Gram/AFB and cultures.","Children: nodes are common (up to 90% aged 4–8); ultrasound first."],
cards:[["In adults, which lymph nodes are normally palpable?","Inguinal nodes only."],["Proportion of enlarged nodes in primary care that are benign?","More than 98%."],["Define generalized lymphadenopathy.","Enlarged nodes in more than one anatomic area."],["Mnemonic for the lymphadenopathy differential?","VITAMIN C: vascular, infectious, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital."],["Name three drugs that cause lymphadenopathy.","Phenytoin (and other anticonvulsants), allopurinol, sulfonamides, penicillin, cephalosporins, isoniazid, hydralazine."],["Why is a supraclavicular node worrying?","It drains the chest and abdomen: malignancy until proven otherwise (Virchow's node)."],["Epitrochlear node: classic cause?","Secondary syphilis (also local hand/forearm infection)."],["Axillary node: which cancers?","Breast carcinoma and melanoma."],["Which node features suggest malignancy?","Hard or rubbery, fixed, matted, non-tender, ≥2 cm, supraclavicular or generalized."],["Definition of significant weight loss as a B symptom?","More than 10% of body weight."],["Likely benign node: what next?","Observe for 2 weeks; no work-up if it resolves."],["When does a persistent node need more work-up?","Failed or partial antibiotic response, or present more than 4–6 weeks."],["Initial bloodwork when malignancy is suspected?","CBC with differential, LDH, uric acid (plus CXR and ultrasound)."],["Preferred biopsy for suspected lymphoma?","Excisional (surgical) biopsy."],["What should a node biopsy be sent for?","Histopathology, flow cytometry, Gram stain and AFB, routine and fungal cultures."],["Imaging of choice for a node in a young child, and why?","Ultrasound: no radiation, available, no sedation."],["28-year-old ED nurse from India, B symptoms, rubbery neck node, biopsy shows granulomas and AFB. Diagnosis?","Tuberculous lymphadenitis."]]},

{id:"w12-mediastinal", title:"Approach to Mediastinal Mass", who:"Dr. Hyra Sapru", y:3, mins:7,
big:"Locate the mass (anterior, middle or posterior), use age and speed of onset to rank the 5 Ts, look for compression (SVC, airway), then get tissue the least invasive way.",
los:["List the differential diagnosis for an anterior mediastinal mass","List and interpret critical history and physical examination findings in a patient with a mediastinal mass","List and interpret relevant laboratory and imaging investigations, and the indication for a biopsy","Explain the possible complications of a large mediastinal mass","Construct an effective initial management plan"],
secs:[
{t:"Compartments and what lives in them", lo:[1], y:"H", h:`
<p class="why">The compartment gives you the differential, because each one holds different organs.</p>
<p>The mediastinum is the space between the lungs: thoracic inlet above, diaphragm below, sternum in front, spine behind, pleura on each side. On CT it splits into three compartments (ITMIG model: prevascular, visceral, paravertebral).</p>
<table class="tbl"><tr><th>Compartment</th><th>Contents</th></tr>
<tr><td><b>Anterior</b> (sternum to pericardium)</td><td><span class="k">Thymus</span>, lymph nodes, internal thoracic arteries, fat, connective tissue</td></tr>
<tr><td><b>Middle</b></td><td>Heart and pericardium, ascending aorta, pulmonary trunk, SVC/IVC, pulmonary veins, phrenic and recurrent laryngeal nerves, lymph nodes</td></tr>
<tr><td><b>Posterior</b></td><td>Esophagus, descending aorta, vagus nerves, azygos system, thoracic duct, <b>sympathetic trunk</b></td></tr></table>
`},
{t:"Differential by compartment: the 5 Ts", lo:[1], y:"H", h:`
<p class="why">"Don't forget the 5 Ts" is the take-home line.</p>
<table class="tbl"><tr><th>Compartment</th><th>Differential</th></tr>
<tr><td><b>Anterior: 5 Ts</b></td><td><span class="k">Thymoma, "Terrible" lymphoma, Teratoma / germ cell tumour, Thyroid (substernal goitre), Thoracic aorta</span>. Uncommon: parathyroid adenoma, hemangioma, lipoma, liposarcoma, fibroma, fibrosarcoma</td></tr>
<tr><td><b>Middle</b></td><td>Lymphadenopathy (lymphoma, sarcoid, metastatic lung cancer), benign cysts (bronchogenic, pericardial, enteric; 20%), esophageal tumours, vascular masses</td></tr>
<tr><td><b>Posterior</b></td><td>Neurogenic tumours, meningoceles, thoracic spine lesions</td></tr></table>
<p><b>Age matters</b> (epidemiology charts): in teens and adults <span class="k">under 40, lymphoma</span> (Hodgkin and non-Hodgkin) dominates, with germ cell tumours in young men; <span class="k">over 40, thymoma</span> is the most common anterior mass. In children: lymphoblastic lymphoma, Hodgkin, teratoma, thymic lesions.</p>
`},
{t:"History: speed of onset and mass effect", lo:[2], y:"H", h:`
<p class="why">How fast symptoms came on narrows the 5 Ts before any test.</p>
<p>Malignant lesions are more likely to cause symptoms. Many masses are found by accident until they press on something.</p>
<table class="tbl"><tr><th>Onset</th><th>Think</th></tr>
<tr><td><b>Days</b> (rapid)</td><td><span class="k">Lymphoblastic lymphoma</span>, non-seminomatous germ cell tumour</td></tr>
<tr><td><b>Months</b></td><td>Lymphoma (HL, NHL), seminoma</td></tr>
<tr><td><b>Years</b> or none</td><td>Thymoma, teratoma</td></tr></table>
<p><b>Mass effects:</b> cough, stridor, hemoptysis, dyspnea, chest pain, dysphagia, hoarseness (recurrent laryngeal nerve), lightheadedness, headache.</p>
<p><b>Systemic effects:</b> B symptoms (fever, night sweats, weight loss) in lymphoma; paraneoplastic syndromes, classically <span class="k">myasthenia gravis with thymoma</span>.</p>
`},
{t:"Physical exam and complications of a big mass", lo:[2,4], y:"H", h:`
<p class="why">A large anterior mass can kill by squeezing the SVC, airway or heart. These are the findings to hunt for.</p>
<ul><li><b>Vitals:</b> BP in both arms (aortic aneurysm), pulsus paradoxus (pericardial effusion), hypotension (tamponade or cardiac compression)</li>
<li>Neck mass, lymphadenopathy, splenomegaly, <b>scrotal mass</b> (germ cell tumour)</li></ul>
<table class="tbl"><tr><th>Complication</th><th>What you see</th></tr>
<tr><td><b>SVC obstruction</b></td><td><span class="k">Swelling of the face, neck and upper chest; distended collateral veins on the chest</span>; dyspnea, cough. Less often dysphagia, headache, stridor</td></tr>
<tr><td><b>Pemberton sign</b></td><td>Patient raises both arms against the sides of the head; after about 1 minute the <span class="k">face becomes congested and cyanotic</span> with respiratory distress. Means pressure at the thoracic inlet</td></tr>
<tr><td><b>Horner syndrome</b></td><td>Sympathetic trunk damage: <span class="k">miosis, partial ptosis, anhidrosis</span> (± enophthalmos) on the same side. Not specific (e.g. Pancoast tumour)</td></tr>
<tr><td><b>Airway compression</b></td><td>Stridor, dyspnea, worse lying flat</td></tr>
<tr><td><b>Cardiac compression / tamponade</b></td><td>Hypotension, pulsus paradoxus</td></tr></table>
<p class="small">The lecture's cartoon shows a large anterior mass compressing structures when the patient lies flat. Standard teaching: these patients can lose their airway when supine or sedated, so get the least invasive biopsy under local anesthetic where possible.</p>
`},
{t:"Investigations: markers, imaging, biopsy", lo:[3], y:"H", h:`
<p class="why">Tumour markers can make the diagnosis without a biopsy in germ cell tumours; lymphoma always needs tissue.</p>
<table class="tbl"><tr><th>Marker</th><th>Points to</th></tr>
<tr><td>Anti-acetylcholine receptor antibody</td><td>Thymoma (especially with myasthenia gravis)</td></tr>
<tr><td><span class="k">AFP</span></td><td>Non-seminomatous germ cell tumour (60–80%)</td></tr>
<tr><td><span class="k">β-hCG</span></td><td>Germ cell tumours (10% of seminomas, 30–50% of non-seminomatous)</td></tr>
<tr><td><span class="k">LDH</span></td><td>Lymphoma; also non-seminomatous germ cell tumour (less specific)</td></tr></table>
<p><b>Imaging</b></p>
<ul><li><b>CXR:</b> <span class="k">widened mediastinum = &gt;6 cm on upright PA or &gt;8 cm on supine AP</span>. Differential: aortic aneurysm, dissection, unfolding, mediastinal mass.</li>
<li><b>CT chest with IV contrast</b>: the next test after an abnormal CXR. Lung metastases suggest germ cell tumour; widespread lymphadenopathy suggests lymphoma.</li>
<li><b>MRI</b>: compression vs invasion. <b>PET/CT</b> if lymphoma suspected. <b>Scrotal ultrasound</b> if germ cell tumour. <b>Technetium scan</b> for ectopic thyroid or substernal goitre.</li></ul>
<p><b>Biopsy:</b> not needed for a simple cyst or aneurysm. <span class="k">Always biopsy suspected lymphoma</span>. Suspected thymoma can go straight to resection. Send tissue for pathology and <b>flow cytometry</b>. Methods: percutaneous, endobronchial, or surgical (anterior mediastinotomy / Chamberlain procedure, cervical mediastinoscopy, VATS). Choose the <b>least invasive</b> site, e.g. an accessible neck node.</p>
`},
{t:"Initial management plan (the case)", lo:[4,5], y:"M", h:`
<div class="case"><b>24F</b> with a right neck lump, dyspnea and chest discomfort. CXR: large mediastinal mass. CT: huge mass collapsing the right upper lobe, compressing the lower trachea and right main bronchus, encasing the brachiocephalic and carotid arteries, extending into the neck.</div>
<ol class="steps">
<li><b>Admit</b> and assess for airway, SVC and cardiac compression.</li>
<li>Tumour markers (AFP, β-hCG, LDH) to look for a germ cell tumour.</li>
<li><span class="k">Least invasive biopsy</span>: the right neck node → classical Hodgkin lymphoma, <b>nodular sclerosis</b> subtype (the classic young woman with an anterior mediastinal mass).</li>
<li><b>PET/CT</b> for staging.</li>
<li>Transfer to hematology for <b>curative</b> treatment (see Approach to Lymphoma).</li></ol>
`}
],
rr:["Mediastinum: anterior (thymus, nodes), middle (heart, great vessels, nodes), posterior (esophagus, sympathetic chain, nerves).","Anterior mass = 5 Ts: thymoma, terrible lymphoma, teratoma/germ cell, thyroid, thoracic aorta.","Age: <40 → lymphoma (germ cell in young men); >40 → thymoma.","Onset: days = lymphoblastic lymphoma, NSGCT; months = HL/NHL, seminoma; years = thymoma, teratoma.","Thymoma ↔ myasthenia gravis (anti-AChR). AFP = NSGCT; β-hCG = germ cell; LDH = lymphoma.","SVC obstruction: face/neck/upper chest swelling + chest collaterals; Pemberton sign = facial plethora with arms raised.","Horner: miosis, ptosis, anhidrosis (sympathetic trunk).","Widened mediastinum: >6 cm PA, >8 cm AP supine. Next test: CT chest with IV contrast; PET/CT if lymphoma.","Biopsy suspected lymphoma (least invasive site); skip for simple cyst/aneurysm; thymoma can go straight to resection."],
cards:[["Contents of the anterior mediastinum?","Thymus, lymph nodes, internal thoracic arteries, fat and connective tissue."],["The 5 Ts of an anterior mediastinal mass?","Thymoma, terrible lymphoma, teratoma/germ cell tumour, thyroid, thoracic aorta."],["Posterior mediastinal mass differential?","Neurogenic tumours, meningoceles, thoracic spine lesions."],["Most common anterior mass under age 40? Over 40?","Under 40: lymphoma. Over 40: thymoma."],["Mediastinal mass with symptoms over days: two causes?","Lymphoblastic lymphoma, non-seminomatous germ cell tumour."],["Slow-growing (years) mediastinal masses?","Thymoma and teratoma."],["Paraneoplastic syndrome linked to thymoma?","Myasthenia gravis."],["Features of SVC obstruction?","Swelling of face, neck and upper chest, dilated chest wall collateral veins, dyspnea, cough."],["Describe a positive Pemberton sign.","Arms raised to the sides of the head → facial congestion, cyanosis and respiratory distress after about 1 minute."],["Horner syndrome triad?","Miosis, partial ptosis, anhidrosis (ipsilateral)."],["Which tumour marker suggests a non-seminomatous germ cell tumour?","AFP (also β-hCG)."],["Widened mediastinum on CXR?","More than 6 cm on upright PA or more than 8 cm on supine AP."],["Next imaging after an abnormal CXR showing a mediastinal mass?","CT chest with IV contrast."],["Which mediastinal masses don't need a biopsy?","Simple cyst or aneurysm; suspected thymoma may go straight to resection."],["Young woman, neck node + anterior mediastinal mass: most likely biopsy result?","Classical Hodgkin lymphoma, nodular sclerosis subtype."],["Why check BP in both arms?","To look for an aortic aneurysm."]]}
]},
{name:"2 · Lymphoma", lectures:[
{id:"w12-lymphclass", title:"Classification and Diagnostic Testing for Lymphoma", who:"Dr. Nikhil Sangle", y:3, mins:10,
big:"Lymphomas are sorted by cell type, maturity, size and pattern; Hodgkin is the odd one out (few malignant cells in a sea of inflammation, invisible to flow), and the right tissue sample plus IHC, flow and FISH pins down the subtype.",
los:["Understand the concept of classifying lymphomas into different categories","Summarize the major differences between Hodgkin and non-Hodgkin lymphomas","Compare and contrast the three procedures used to sample a lymph node","Discuss the advantages and disadvantages of the lab tests used to diagnose lymphoma"],
secs:[
{t:"How lymphomas are classified", lo:[1], y:"H", h:`
<p class="why">Every lymphoma name is shorthand for these features, so learn the axes, not the list.</p>
<p>First split: <b>Hodgkin</b> vs <b>non-Hodgkin</b>. There are <span class="k">&gt;50 subtypes of NHL</span>, sorted by:</p>
<table class="tbl"><tr><th>Axis</th><th>Options</th></tr>
<tr><td>Cell type</td><td><span class="k">B, T or NK</span> (most are B)</td></tr>
<tr><td>Maturity</td><td>Mature ("lympho<b>cytic</b>") vs immature ("lympho<b>blastic</b>")</td></tr>
<tr><td>Cell size</td><td>Small vs large</td></tr>
<tr><td>Architecture</td><td><b>Follicular</b> (nodules) vs <b>diffuse</b> (sheets)</td></tr>
<tr><td>Cell of origin</td><td>Germinal (follicle) centre, mantle zone, marginal zone</td></tr>
<tr><td>Behaviour</td><td>Indolent, aggressive, very aggressive</td></tr>
<tr><td>Cytogenetics</td><td><span class="k">t(8;14), t(11;14), t(14;18)</span></td></tr></table>
<p class="small">Standard pairings (not spelled out on the slide): t(8;14) = Burkitt (<i>MYC</i>), t(11;14) = mantle cell (cyclin D1), t(14;18) = follicular (<i>BCL2</i>).</p>
`},
{t:"Hodgkin lymphoma: Reed-Sternberg cells and the subtypes", lo:[1,2], y:"H", h:`
<p class="why">Hodgkin is defined by one cell. Know what it looks like, its CD markers, and why flow cytometry misses it.</p>
<p>The <span class="k">Reed-Sternberg (RS) cell</span> is the malignant cell: large, binucleate, "<b>owl-eye</b>" nucleoli. It's of <b>B-cell (germinal centre) origin</b>.</p>
<ul><li>Almost all <b>nodal</b>; mostly <b>young adults</b>; spreads <span class="k">contiguously</span> (node to next node).</li>
<li>RS cells are <b>few</b> and sit in a large <b>inflammatory background</b> (eosinophils, small lymphocytes, plasma cells).</li>
<li>RS cells don't express light chains, and there are too few of them, so <span class="k">flow cytometry is normal</span>. Diagnosis needs tissue histology + IHC.</li></ul>
<table class="tbl"><tr><th></th><th>Classical HL (95%)</th><th>Nodular lymphocyte predominant HL (5%)</th></tr>
<tr><td>Malignant cell</td><td>RS cell (owl-eye); lacunar cells</td><td>LP cell: "<b>popcorn</b>" cell</td></tr>
<tr><td>Markers</td><td><span class="k">CD15+, CD30+; CD20−, CD45−</span></td><td><span class="k">CD20+, CD45+; CD15−, CD30−</span> (the opposite)</td></tr>
<tr><td>EBV</td><td>10–40% (nodular sclerosis)</td><td>Not associated</td></tr>
<tr><td>Where</td><td>Often mediastinum</td><td>Peripheral nodes, rarely mediastinum</td></tr>
<tr><td>Behaviour</td><td>Curable</td><td>Indolent, excellent prognosis, mostly early stage without B symptoms; rarely transforms to large B-cell lymphoma</td></tr></table>
<p><b>Classical HL subtypes:</b> <span class="k">nodular sclerosis</span> (~70% of all HL: younger adults, <b>mediastinal mass</b>, mostly stage I–II, excellent prognosis; collagen bands divide the node into nodules), mixed cellularity, lymphocyte rich, lymphocyte depleted.</p>
`},
{t:"Three NHLs to know", lo:[1], y:"H", h:`
<table class="tbl"><tr><th>Lymphoma</th><th>Key facts</th></tr>
<tr><td><b>Diffuse large B-cell (DLBCL)</b></td><td><span class="k">Most common NHL (~50%)</span>; <b>aggressive</b>; elderly but also children; nodal or extranodal. Painless, rapidly enlarging mass, often B symptoms; 25% present stage I–II. <span class="k">Rapidly fatal if untreated</span>. Histology: architecture lost, large nuclei with nucleoli, many mitoses, necrosis. Germinal centre B-cell-like (GCB) type has a better prognosis than activated B-cell-like (ABC)</td></tr>
<tr><td><b>Small lymphocytic lymphoma / CLL</b></td><td>Same disease: SLL in nodes, CLL when in blood. 3–4% of adult lymphomas, 30% of leukemias. B-cell, older adults, nodes + marrow + spleen; <b>indolent</b>. Smudge cells on the smear</td></tr>
<tr><td><b>Follicular lymphoma</b></td><td>Indolent; follicular pattern of small cells; CD10+ (see the table below and Approach to Lymphoma)</td></tr>
<tr><td><b>Burkitt lymphoma</b></td><td>Very aggressive; "<span class="k"><b>starry sky</b></span>"; Ki-67 ~100%; <i>MYC</i> rearranged</td></tr></table>
`},
{t:"HL vs NHL: the big comparison", lo:[2], y:"H", h:`
<p class="why">Objective 2, and the most testable table in the lecture.</p>
<table class="tbl"><tr><th></th><th>Classical Hodgkin</th><th>Non-Hodgkin</th></tr>
<tr><td>Site</td><td><span class="k">Nodal</span> (extranodal rare)</td><td>Nodal or extranodal</td></tr>
<tr><td>Spread</td><td><span class="k">Contiguous</span></td><td>Contiguous or non-contiguous</td></tr>
<tr><td>Treatment</td><td>All treated, <span class="k">aim to cure</span></td><td>Some low-grade not treated; some incurable</td></tr>
<tr><td>Cell</td><td>B (germinal centre), all mature</td><td>B, T or NK; mature or immature</td></tr>
<tr><td>Histology</td><td>RS cells in inflammatory background</td><td>No RS cells, no inflammatory background</td></tr>
<tr><td>Clonality</td><td>No monoclonal pattern on flow or IHC</td><td><span class="k">Monoclonal on flow</span></td></tr>
<tr><td>Cytogenetics</td><td>No specific abnormality</td><td>Some have specific translocations</td></tr>
<tr><td>Age</td><td>Mostly younger</td><td>Mostly older</td></tr></table>
`},
{t:"Getting tissue: FNA vs core vs excisional", lo:[3], y:"H", h:`
<p class="why">Lymphoma subtyping needs node architecture and enough cells for extra tests. That's why excision is the gold standard.</p>
<table class="tbl"><tr><th></th><th>Fine needle aspiration (FNA)</th><th>Core needle biopsy</th><th>Excisional biopsy</th></tr>
<tr><td>Pros</td><td>Easy, no surgeon or OR, least invasive, cheapest, minimal prep, low complication risk, fast</td><td>Middle ground; done by radiologists; good with a 16–18 gauge needle plus flow cytometry</td><td><span class="k">Always representative</span>; shows architecture and cell size; detects transformation and focal disease; plenty of tissue for every test</td></tr>
<tr><td>Cons</td><td>False negatives; too little for flow/cytogenetics/molecular; <span class="k">no architecture → can't subclassify</span>; misses transformation or composite lymphoma; can't separate benign from low-grade without flow</td><td>Limited to the tissue sampled; <span class="k">may be too small</span> for cytogenetics and molecular tests</td><td>Needs a surgeon, maybe OR and a bed; expensive; not for very sick patients; complications; impossible in some critical locations</td></tr></table>
<p>Clinical rule (Approach to Lymphoma): excisional &gt; core &gt;&gt;&gt; needle.</p>
`},
{t:"Lab tests: IHC, flow and FISH", lo:[4], y:"H", h:`
<p class="why">Each test answers a different question. Know what each can and can't do.</p>
<p>Start with an <b>H&amp;E</b> section to see architecture. Then the three ancillary tests. Cells carry marker proteins called <b>CDs</b> (clusters of differentiation); labelled antibodies find them.</p>
<ul><li><b>B-cell markers:</b> <span class="k">CD19, CD20, CD79a</span>. <b>T-cell markers:</b> <span class="k">CD3, CD5, CD7</span> (helper CD4, cytotoxic CD8). In a normal node, CD20 lights up the follicles and CD3 the paracortex.</li></ul>
<table class="tbl"><tr><th>Test</th><th>How</th><th>Strengths</th><th>Limits</th></tr>
<tr><td><b>Immunohistochemistry</b></td><td>Antibody + coloured dye on a tissue section, read under a microscope</td><td>Keeps the <b>architecture</b>; shows which cells carry the marker (e.g. RS cells CD30+)</td><td>A few markers per slide; slower; doesn't prove clonality well</td></tr>
<tr><td><b>Flow cytometry</b></td><td>Cell suspension (blood, marrow, aspirate, minced tissue) + fluorescent antibodies past a laser, one cell at a time</td><td>Fast; many markers per cell; cell size and granularity; <span class="k">proves clonality</span>; also for leukemia, myeloma, PNH, CLL prognosis and minimal residual disease</td><td>Needs fresh cells; no architecture; <span class="k">can't detect Hodgkin</span></td></tr>
<tr><td><b>FISH</b></td><td>Fluorescent DNA probes for a specific rearrangement</td><td>Diagnosis and prognosis, e.g. <span class="k"><i>MYC</i> break-apart probe for suspected Burkitt</span></td><td>Only answers the question you ask (one probe, one abnormality)</td></tr></table>
<p><b>How flow tells benign from malignant</b></p>
<div class="cmp"><div><h5>Benign (reactive)</h5><ul><li>Mix of B and T cells</li><li><span class="k">Polyclonal</span> B cells: kappa:lambda about 1–5:1</li><li>No aberrant or lost CDs</li></ul></div>
<div><h5>Non-Hodgkin lymphoma</h5><ul><li>Mostly B-cell</li><li><span class="k">Monoclonal: only kappa or only lambda</span></li><li>Aberrant markers, e.g. <b>CD5</b> (a T marker) on B-CLL cells</li><li>Lost markers (T-cell lymphomas often lose CD7 or CD5)</li></ul></div></div>
<p class="small">The strengths and limits column summarises the slides plus standard context. The lecturer says you aren't expected to interpret the stain or flow images themselves.</p>
`},
{t:"The CD5 / CD10 table for B-cell lymphomas", lo:[1,4], y:"M", h:`
<p class="why">Shown three times in the lecture: two markers sort the common B-cell lymphomas.</p>
<table class="tbl"><tr><th>Lymphoma</th><th>CD5</th><th>CD10 / BCL6</th><th>Other clue</th></tr>
<tr><td>SLL / CLL</td><td>+</td><td>−</td><td><span class="k">CD23+</span></td></tr>
<tr><td>Mantle cell</td><td>+</td><td>−</td><td><span class="k">Cyclin D1+</span></td></tr>
<tr><td>Follicular</td><td>−</td><td>+</td><td>Follicular pattern of small cells</td></tr>
<tr><td>DLBCL</td><td>−</td><td>+</td><td>Diffuse pattern of large cells</td></tr>
<tr><td>Burkitt</td><td>−</td><td>+</td><td>BCL2−, Ki-67 ~100%, <i>MYC</i> rearranged</td></tr>
<tr><td>Marginal zone</td><td>−</td><td>−</td><td>Monocytoid appearance</td></tr>
<tr><td>Lymphoplasmacytic</td><td>−</td><td>−</td><td>Lab clues (high IgM)</td></tr></table>
<p>CD5 normally marks T cells; CD10/BCL6 normally marks germinal-centre B cells. So <b>CD5+ B cells</b> = SLL/CLL or mantle cell; <b>CD10+</b> = germinal-centre lymphomas (follicular, DLBCL, Burkitt).</p>
`}
],
rr:["NHL: >50 subtypes sorted by B/T/NK, mature vs blastic, small vs large, follicular vs diffuse, cytogenetics (t(8;14), t(11;14), t(14;18)).","HL: Reed-Sternberg 'owl-eye' cell (B origin), few in an inflammatory background, nodal, young, contiguous spread, flow normal.","Classical HL (95%): CD15+, CD30+, CD20−, CD45−; nodular sclerosis ~70%, mediastinal mass, young. NLPHL (5%): popcorn cells, CD20+, CD45+, CD15−, CD30−, no EBV.","DLBCL: most common NHL (~50%), aggressive, fatal untreated; GCB better than ABC. SLL/CLL: indolent, CD5+ CD23+.","HL vs NHL: nodal vs any site; contiguous vs not; all cured vs some watched; polyclonal vs monoclonal; young vs old.","Sampling: FNA (no architecture, can't subtype) < core (may be too small) < excisional (gold standard).","IHC keeps architecture; flow proves clonality (kappa or lambda only; aberrant CD5) but misses HL; FISH finds rearrangements (MYC in Burkitt).","CD5+CD10−: CLL (CD23+), mantle (cyclin D1+). CD5−CD10+: follicular, DLBCL, Burkitt."],
cards:[["How many NHL subtypes are there?","More than 50."],["Name four ways NHL is classified.","Cell type (B/T/NK), maturity (mature vs blastic), size (small vs large), pattern (follicular vs diffuse), cytogenetics."],["Malignant cell of classical Hodgkin lymphoma?","Reed-Sternberg cell (binucleate, owl-eye), B-cell origin."],["Why is flow cytometry normal in Hodgkin lymphoma?","RS cells are few and don't express light chains."],["CD profile of classical HL Reed-Sternberg cells?","CD15+ and CD30+; CD20− and CD45−."],["CD profile of NLPHL LP (popcorn) cells?","CD20+ and CD45+; CD15− and CD30−."],["Most common subtype of Hodgkin lymphoma?","Nodular sclerosis (~70%): young adults, mediastinal mass."],["How does Hodgkin lymphoma spread?","Contiguously, node to adjacent node."],["Most common NHL?","Diffuse large B-cell lymphoma (~50%)."],["Which DLBCL immunophenotype has the better prognosis?","Germinal centre B-cell-like (GCB) over activated B-cell-like (ABC)."],["SLL vs CLL?","Same disease: SLL in nodes, CLL when in the blood."],["Main disadvantage of FNA for lymphoma?","No nodal architecture, so it can't subclassify (plus false negatives, too few cells)."],["Gold-standard biopsy for lymphoma and why?","Excisional: always representative, shows architecture, enough tissue for all tests."],["Common B-cell markers?","CD19, CD20, CD79a."],["Common T-cell markers?","CD3, CD5, CD7."],["How does flow cytometry show a B-cell lymphoma is malignant?","Monoclonal light chain (only kappa or only lambda), aberrant CDs (e.g. CD5), lost CDs."],["Normal kappa:lambda ratio in a reactive node?","About 1–5:1 (polyclonal)."],["Which T-cell marker is aberrantly expressed on CLL cells?","CD5."],["CD5+ CD10− B-cell lymphoma with cyclin D1?","Mantle cell lymphoma."],["CD5+ CD23+ B-cell lymphoma?","SLL/CLL."],["Starry-sky pattern, Ki-67 ~100%: which test confirms?","FISH for MYC rearrangement (Burkitt lymphoma)."],["Advantage of IHC over flow?","It preserves tissue architecture and shows which cells express the marker."]]},

{id:"w12-lymphoma", title:"Approach to Lymphoma", who:"Dr. Joy Mangel", y:3, mins:12,
big:"Biopsy to name the subtype, stage it with PET/CT (Ann Arbor), score the risk, then decide: curable lymphomas (HL, DLBCL) get treated now with cure as the goal; indolent ones (follicular) are watched until they cause symptoms.",
los:["Distinguish the clinical presentations of Hodgkin and non-Hodgkin lymphoma","Describe the clinical work-up of patients with lymphoma","Describe the Ann Arbor staging system","List the prognostic factors in patients with lymphoma","Outline the basic principles of treatment of various lymphomas"],
secs:[
{t:"How lymphoma presents", lo:[1], y:"H", h:`
<p class="why">You'll meet lymphoma as a lump, B symptoms, or symptoms from wherever the nodes are.</p>
<p>Lymphoma is a cancer of the immune system (nodes, spleen, lymphocytes), usually suspected when nodes stay enlarged. It's the <b>5th most common cancer</b> and the <b>2nd leading cause of cancer death at ages 15–34</b>.</p>
<p><span class="k">NHL &gt;&gt;&gt; HL</span>: Hodgkin is about <b>15%</b>. NHL has &gt;30 subtypes: B-cell 85–90%, T-cell 10–15%.</p>
<ul><li><span class="k">B symptoms: weight loss, fever, night sweats</span></li>
<li>Non-specific: fatigue, low energy, poor appetite</li>
<li>Enlarged nodes in neck, axilla or groin, single or multiple, <span class="k">typically painless</span></li>
<li>Symptoms by location: chest (dyspnea, cough, chest pain), abdomen (bloating, nausea, pain), marrow (infection, fatigue, bleeding from low counts)</li>
<li>Hodgkin extras to ask about: <span class="k">pruritus</span> and <span class="k">node pain after alcohol</span></li></ul>
<p>History: when the node appeared, how fast it grew, pain, B symptoms. Exam: full node exam (number, size, location, consistency, mobility, tenderness), liver, spleen, tonsils.</p>
`},
{t:"Hodgkin vs DLBCL vs follicular: three clinical pictures", lo:[1,5], y:"H", h:`
<p class="why">The three lymphomas this lecture builds its cases on. Learn them side by side.</p>
<table class="tbl"><tr><th></th><th>Hodgkin</th><th>DLBCL</th><th>Follicular</th></tr>
<tr><td>Who</td><td><span class="k">Young adults, median age 26</span>; M &gt; F</td><td>All ages</td><td>Older patients</td></tr>
<tr><td>Pace</td><td>Months</td><td><span class="k">Aggressive</span>; grows rapidly, needs urgent treatment</td><td><span class="k">Indolent</span>, slow growing</td></tr>
<tr><td>Picture</td><td>Nodes, often starting in the <b>neck</b>; mediastinal mass; spreads to <b>contiguous</b> nodes in a predictable pattern; ± B symptoms</td><td>Nodes + B symptoms</td><td>Nodes, splenomegaly, low counts; often <b>asymptomatic</b>; usually <b>stage III/IV</b> at diagnosis</td></tr>
<tr><td>Goal</td><td><b>Cure</b></td><td><b>Cure</b></td><td>Symptom relief (cure only if stage I)</td></tr></table>
`},
{t:"Diagnosis and staging work-up", lo:[2,3], y:"H", h:`
<p class="why">You must name the subtype (biopsy) and find every site of disease (stage) before choosing treatment.</p>
<p><b>Diagnosis needs a biopsy</b>, done by a surgeon or radiologist: <span class="k">excisional &gt; core &gt;&gt;&gt;&gt; needle</span>. The pathologist reports the exact subtype.</p>
<p><b>Staging and fitness work-up</b></p>
<ul><li><b>Blood:</b> CBC, chemistry, <span class="k">LDH</span>, <b>hepatitis B and C, HIV</b></li>
<li><b>Imaging:</b> <span class="k">PET or CT</span></li>
<li>± <b>bone marrow biopsy</b></li>
<li>± others if indicated: cardiac wall motion study, lumbar puncture, bone scan</li></ul>
<p class="small">Why these (standard context): rituximab can reactivate hepatitis B; doxorubicin is cardiotoxic, so heart function is checked first; some lymphomas spread to the CNS.</p>
<p><b>PET</b> is a <b>functional</b> scan: tumour cells take up FDG (radioactive glucose) faster than normal tissue, so active lymphoma lights up. Fused with CT it shows where.</p>
<p><b>Ann Arbor staging</b> (the diaphragm is the dividing line):</p>
<table class="tbl"><tr><th>Stage</th><th>Extent</th></tr>
<tr><td>I</td><td>One node region</td></tr>
<tr><td>II</td><td><span class="k">Two or more node regions on the same side of the diaphragm</span></td></tr>
<tr><td>III</td><td>Node regions on <span class="k">both sides of the diaphragm</span></td></tr>
<tr><td>IV</td><td><span class="k">Diffuse organ (extranodal) involvement</span>, e.g. liver, bone marrow</td></tr></table>
<p>Add <span class="k"><b>A</b> = no B symptoms; <b>B</b> = one or more B symptoms</span> (fever, night sweats, weight loss). <b>Bulky</b> = a mass &gt;10 cm (sometimes written "X", as in stage IIAX).</p>
<p class="small">The slide shows the stages as body diagrams; the wording above is the standard Ann Arbor definition.</p>
`},
{t:"Prognostic scores", lo:[4], y:"H", h:`
<p class="why">Each lymphoma has its own score. Know the mnemonic factors; the survival numbers are recognise-only.</p>
<table class="tbl"><tr><th>Lymphoma</th><th>Adverse factors</th><th>Use</th></tr>
<tr><td><b>DLBCL: IPI</b> ("APLES")</td><td><span class="k">Age &gt;60, Performance status (ECOG 2–4), LDH high, Extranodal sites &gt;1, Stage III/IV</span></td><td>0 = very good (92% 4-year survival), 1–2 = good (82%), 3–5 = poor (58%)</td></tr>
<tr><td><b>Follicular: FLIPI</b> ("NoLASH")</td><td><span class="k">Nodal areas &gt;4, LDH high, Age &gt;60, Stage III/IV, Hemoglobin &lt;120 g/L</span></td><td>0–1 low (71% 10-year), 2 intermediate (51%), 3–5 high (35%)</td></tr>
<tr><td><b>Early HL (stage I/II)</b></td><td><span class="k">High ESR, large mediastinal mass, ≥3 nodal regions, extranodal disease</span></td><td><b>Favourable</b> = none; <b>unfavourable</b> = ≥1. Decides how much chemo and radiation</td></tr>
<tr><td><b>Advanced HL (stage III/IV): IPS</b></td><td>Albumin &lt;40 g/L, Hb &lt;105 g/L, male, stage IV, age ≥45, WBC &gt;15 × 10⁹/L, lymphocytes &lt;0.6 × 10⁹/L</td><td>5-year survival falls from 89% (0 factors) to 56% (5–7)</td></tr></table>
`},
{t:"Treatment principles", lo:[5], y:"H", h:`
<p class="why">The key question is "is this lymphoma curable?" That decides whether you treat now or watch.</p>
<p><span class="k">All lymphomas are treatable; only some are curable.</span> Others go into remission but come back. <b>Remission ≠ cure.</b></p>
<p>Options: chemotherapy, radiation, immune therapies, stem cell transplant, combinations, <b>observation</b>. The choice depends on the <b>subtype</b> (curable? if not, symptomatic?), <b>stage</b>, and the patient's wishes and health.</p>
<ul>
<li><b>Chemotherapy</b>: the main treatment. Combination regimens given in cycles, named by acronyms (CHOP-R, ABVD, BR).</li>
<li><b>Radiation</b>: the oldest treatment; damages DNA; works <span class="k">only inside the radiation field</span>.</li>
<li><b>Immune therapy</b>: <span class="k">rituximab, a monoclonal antibody against CD20</span> on B-cell lymphoma cells. <b>Chemo + rituximab is standard for most B-cell lymphomas.</b></li>
<li><b>Chemo then radiation</b>: common in stage I/II.</li>
<li><b>Surgery</b>: for diagnosis (biopsy); otherwise little role.</li>
<li><span class="k">Watch and wait</span> for treatable-but-incurable, slow lymphomas: starting treatment before symptoms doesn't improve outcomes.</li></ul>
<table class="tbl"><tr><th>CHOP-R</th><th>Drug</th><th>Route / day</th></tr>
<tr><td>C</td><td>Cyclophosphamide</td><td>IV, day 1</td></tr>
<tr><td>H</td><td>(Hydroxy)daunorubicin = doxorubicin (Adriamycin)</td><td>IV, day 1</td></tr>
<tr><td>O</td><td>Oncovin = vincristine</td><td>IV, day 1</td></tr>
<tr><td>P</td><td>Prednisone</td><td>Oral, days 1–5</td></tr>
<tr><td>R</td><td>Rituximab</td><td>IV, day 1</td></tr></table>
<p>Repeated <span class="k">every 21 days</span>. How each drug works: see Pharmacological Treatment of Hematological Cancer.</p>
`},
{t:"Treatment by lymphoma", lo:[5], y:"H", h:`
<p class="why">The regimen table the cases test.</p>
<table class="tbl"><tr><th>Lymphoma and stage</th><th>Treatment</th><th>Outcome</th></tr>
<tr><td><b>HL early (I/II), favourable</b></td><td><span class="k">2 ABVD + 20 Gy</span> involved-field RT</td><td><span class="k">&gt;90% cure</span></td></tr>
<tr><td><b>HL early (I/II), unfavourable</b></td><td><span class="k">4 ABVD + 30 Gy</span> RT</td><td>&gt;90% cure</td></tr>
<tr><td><b>HL advanced (III/IV)</b></td><td>Full course: <span class="k">6 cycles (ABVD × 2 then AVD × 4)</span>; RT only if a PET-positive mass persists</td><td>60–80% cure</td></tr>
<tr><td><b>DLBCL stage I/II</b></td><td><span class="k">3 cycles CHOP-R + local RT</span></td><td>Aim: cure (highly chemo-sensitive)</td></tr>
<tr><td><b>DLBCL stage III/IV</b></td><td><span class="k">6 cycles CHOP-R</span></td><td>Aim: cure</td></tr>
<tr><td><b>Follicular stage I</b> (uncommon)</td><td>RT alone</td><td>Potentially curable</td></tr>
<tr><td><b>Follicular II–IV, asymptomatic</b></td><td><span class="k">Observation</span></td><td>Treatable, not curable</td></tr>
<tr><td><b>Follicular II–IV, symptomatic</b></td><td>6 cycles <b>BR</b> (bendamustine + rituximab), then <b>2 years of rituximab maintenance</b></td><td>Treatable, not curable</td></tr></table>
<p>HL choice depends on <b>stage</b> and <b>bulk</b> (mass &gt;10 cm), less on subtype. HL is highly responsive to both chemo and radiation; <b>ABVD</b> is standard first line. <b>CHOP-R</b> is standard first line for DLBCL.</p>
<p class="small">ABVD = doxorubicin (Adriamycin), bleomycin, vinblastine, dacarbazine; BR = bendamustine + rituximab (standard expansions, not spelled out on the slides). Radiation Oncology handles bulky early HL like advanced stage; see Principles of Radiation Oncology.</p>
`},
{t:"Three cases", lo:[1,2,3,4,5], y:"M", h:`
<div class="case"><b>Case 1: 28M</b>, left neck lump, dry cough, pressure-type chest pain. Rubbery nodes: left anterior cervical 3 × 3 cm, left supraclavicular 2 × 1 cm. CXR: large mediastinal mass. Excisional biopsy → <b>HL, nodular sclerosis</b>. PET/CT: left neck + 5 cm mediastinal mass, no organs, no B symptoms → <span class="k">stage IIA</span> → combined modality (short ABVD + RT).</div>
<div class="case"><b>Case 2: 64F</b>, abdominal pain, drenching night sweats; bilateral axillary nodes, large pelvic mass, right groin node with leg swelling, splenomegaly; Hb 105, LDH 500. Biopsy → <b>DLBCL</b>. Nodes above and below the diaphragm + night sweats, normal marrow → <span class="k">stage IIIB</span> → <b>6 cycles CHOP-R</b>. IPI: at least age &gt;60, high LDH and stage III = 3 factors → poor-risk group (58% 4-year survival).</div>
<div class="case"><b>Case 3: 72M</b>, neck lump for 6 months, feels fine; small 1–2 cm nodes in neck, axillae, groin; normal bloodwork. Biopsy → <b>follicular lymphoma</b>; PET: small nodes above and below the diaphragm → <span class="k">stage IIIA</span>, asymptomatic → <b>watch and wait</b>.</div>
`}
],
rr:["NHL >>> HL (HL ~15%). NHL: B 85–90%, T 10–15%. Lymphoma = 2nd leading cancer death age 15–34.","Present: painless nodes, B symptoms (fever, night sweats, weight loss), local mass effects, cytopenias. HL extras: pruritus, alcohol-induced node pain.","HL: young (median 26), neck → contiguous spread. DLBCL: aggressive, any age. Follicular: indolent, older, asymptomatic, stage III/IV.","Work-up: excisional biopsy; CBC, chemistry, LDH, HBV/HCV/HIV; PET/CT; ± marrow; ± echo/LP.","Ann Arbor: I one region; II ≥2 same side; III both sides of diaphragm; IV extranodal organs. A = no B symptoms, B = B symptoms. Bulky >10 cm.","IPI (DLBCL) APLES: age >60, ECOG 2–4, LDH, >1 extranodal, stage III/IV. FLIPI NoLASH: >4 nodal areas, LDH, age >60, stage III/IV, Hb <120.","Early HL unfavourable if any of: high ESR, large mediastinal mass, ≥3 regions, extranodal. Favourable 2 ABVD + 20 Gy; unfavourable 4 ABVD + 30 Gy (>90% cure). Advanced: ABVD ×2 + AVD ×4 (60–80% cure).","DLBCL: CHOP-R q21 days; I/II 3 cycles + RT; III/IV 6 cycles. Follicular: stage I RT; II–IV asymptomatic watch; symptomatic BR ×6 + 2 y rituximab.","Treatable ≠ curable; remission ≠ cure; watch and wait for indolent asymptomatic disease."],
cards:[["Which is more common, HL or NHL?","NHL by far (HL ~15% of lymphomas)."],["What are B symptoms?","Fever, drenching night sweats, weight loss."],["Two Hodgkin-specific symptoms to ask about?","Pruritus and lymph node pain after alcohol."],["Median age at diagnosis of Hodgkin lymphoma?","26."],["How does Hodgkin lymphoma spread?","Predictably to contiguous nodal sites."],["Biopsy preference for diagnosing lymphoma?","Excisional > core >>>> needle."],["Which viral tests are part of the lymphoma work-up?","Hepatitis B, hepatitis C, HIV."],["How does a PET scan detect lymphoma?","Tumour cells take up FDG (radioactive glucose) faster than normal tissue."],["Ann Arbor stage II?","Two or more node regions on the same side of the diaphragm."],["Ann Arbor stage III?","Node regions on both sides of the diaphragm."],["Ann Arbor stage IV?","Diffuse extranodal organ involvement (e.g. liver, marrow)."],["Meaning of suffix A vs B?","A = no B symptoms; B = at least one B symptom."],["Definition of bulky disease?","A tumour mass more than 10 cm."],["IPI factors for DLBCL (APLES)?","Age >60, ECOG 2–4, high LDH, >1 extranodal site, stage III/IV."],["FLIPI factors (NoLASH)?","Nodal areas >4, high LDH, age >60, stage III/IV, Hb <120 g/L."],["Four poor prognostic factors in early HL?","High ESR, large mediastinal mass, ≥3 nodal regions, extranodal disease."],["Early favourable HL treatment?","2 cycles ABVD + 20 Gy radiation (>90% cure)."],["Early unfavourable HL treatment?","4 cycles ABVD + 30 Gy radiation."],["Advanced HL treatment and cure rate?","6 cycles (ABVD ×2 then AVD ×4), RT if PET-positive residual; 60–80% cure."],["Spell out CHOP-R.","Cyclophosphamide, hydroxydaunorubicin (doxorubicin), Oncovin (vincristine), prednisone, rituximab."],["How often is CHOP-R given?","Every 21 days."],["DLBCL stage III/IV treatment?","6 cycles CHOP-R."],["Asymptomatic stage III follicular lymphoma: management?","Watch and wait (observation)."],["Symptomatic advanced follicular lymphoma treatment?","6 cycles BR, then 2 years rituximab maintenance."],["Target of rituximab?","CD20 on B cells."]]}
]},
{name:"3 · Plasma cells", lectures:[
{id:"w12-myeloma", title:"Multiple Myeloma and Other Plasma Cell Dyscrasias", who:"Dr. Martha L. Louzada", y:3, mins:11,
big:"One plasma cell clone fills the marrow and pours out a single antibody (the M-protein); myeloma is diagnosed when that clone causes organ damage (CRAB), and everything before that (MGUS, smoldering) is watched.",
los:["Describe the spectrum of plasma cell dyscrasias: MGUS, smoldering myeloma, multiple myeloma, plasma cell leukemia, solitary plasmacytoma, AL amyloidosis and POEMS syndrome","Describe the clinical features of multiple myeloma","Outline the essential investigations for multiple myeloma","Discuss the prognostic factors and prognosis of myeloma","Describe the complications of myeloma and their supportive therapy"],
secs:[
{t:"Plasma cells and the M-protein", lo:[1,2], y:"H", h:`
<p class="why">Every feature of myeloma comes from three things the clone does: it crowds the marrow, it eats bone, and it makes too much of one protein.</p>
<p>Plasma cells are mature B cells that make <b>immunoglobulins</b> (antibodies): heavy chain <b>G, A, D, M or E</b> plus a <b>kappa or lambda</b> light chain. In myeloma, a damaged plasma cell clones itself and makes one identical antibody: the <span class="k">M-protein</span> (monoclonal protein, paraprotein).</p>
<table class="tbl"><tr><th>What the clone does</th><th>Result</th></tr>
<tr><td>Fills the marrow, local inflammation</td><td><span class="k">Anemia</span> (also low WBC → infection, low platelets → bleeding)</td></tr>
<tr><td>Upsets osteoblast/osteoclast balance (RANKL, IL-6 drive osteoclasts)</td><td><span class="k">Lytic lesions, fractures, hypercalcemia</span></td></tr>
<tr><td>Floods the blood with M-protein (light chains)</td><td><span class="k">Acute kidney injury</span>; increased viscosity</td></tr>
<tr><td>Suppresses normal antibodies</td><td>Infections</td></tr></table>
<p><b>Epidemiology:</b> 1% of cancers, 13% of blood cancers, ~2000 Canadians a year. <span class="k">Median age 66</span> (10% under 50, 2% under 40). Men &gt; women; Black &gt; White.</p>
`},
{t:"The spectrum: MGUS to plasma cell leukemia", lo:[1], y:"H", h:`
<p class="why">Classic exam move: give you a patient's numbers and ask which stage of the spectrum it is.</p>
<p class="flow">Normal plasma cell → (genetic hits) → abnormal plasma cell → MGUS → smoldering myeloma → active myeloma → plasma cell leukemia</p>
<p><span class="k">All myeloma passes through MGUS, but not all MGUS becomes myeloma.</span></p>
<table class="tbl"><tr><th></th><th>MGUS</th><th>Smoldering myeloma</th><th>Overt myeloma</th><th>Plasma cell leukemia</th></tr>
<tr><td>Symptoms / CRAB</td><td>None</td><td>None</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Marrow plasma cells</td><td><span class="k">&lt;10%</span></td><td><span class="k">≥10%</span></td><td>≥10%</td><td>Plasma cells in blood (20%)</td></tr>
<tr><td>Risk of progression</td><td>~1%/year (0.5–2%)</td><td>10–20%/year (5–25%)</td><td>—</td><td>—</td></tr>
<tr><td>Management</td><td><span class="k">Monitor 1–2 times a year</span></td><td>Close follow-up every 3–6 months</td><td>Therapy</td><td>High-dose combination chemo; emergency</td></tr></table>
<p class="small">The progression rates differ between slides (MGUS 0.5–2%/yr vs 1%/yr; smoldering 5–25%/yr vs 10–20%/yr); the ranges in brackets are from the earlier slides. Current IMWG criteria define plasma cell leukemia at ≥5% circulating plasma cells; the slide uses 20%.</p>
<table class="tbl"><tr><th>Other dyscrasia</th><th>Key point</th></tr>
<tr><td><b>Plasmacytoma</b></td><td>A "solid" plasma cell tumour. <span class="k">Solitary = good prognosis</span>; multiple = end-stage disease</td></tr>
<tr><td><b>Plasma cell leukemia</b></td><td>Very aggressive, medical emergency, genetically very abnormal, chemo-resistant, very poor prognosis</td></tr>
<tr><td><b>AL amyloidosis</b></td><td>The M-protein (light chain) becomes <span class="k">insoluble and deposits in organs</span>. Primary (idiopathic) or with myeloma</td></tr>
<tr><td><b>POEMS</b></td><td><span class="k">Polyneuropathy, Organomegaly, Endocrinopathy, M-protein, Skin changes</span>; primary or with myeloma</td></tr></table>
`},
{t:"Diagnosis: CRAB plus clone", lo:[2,3], y:"H", h:`
<p class="why">The diagnostic criteria. Learn the CRAB numbers.</p>
<p>Multiple myeloma =</p>
<ol class="steps"><li><span class="k">More than 10% monoclonal plasma cells</span> in the marrow</li>
<li>A <b>monoclonal protein</b> in serum or urine (absent in <b>non-secretory</b> myeloma, ~3%)</li>
<li>Organ damage, <b>CRAB</b>:</li></ol>
<table class="tbl"><tr><th>CRAB</th><th>Cut-off on the slide</th></tr>
<tr><td><b>C</b>alcium</td><td><span class="k">Hypercalcemia &gt;2.52 mmol/L</span></td></tr>
<tr><td><b>R</b>enal</td><td><span class="k">Creatinine &gt;175 µmol/L or CrCl &lt;40 mL/min</span></td></tr>
<tr><td><b>A</b>nemia</td><td><span class="k">Hb &lt;100 g/L or &gt;20 g/L below the patient's baseline</span></td></tr>
<tr><td><b>B</b>one</td><td>Lytic lesions or fractures on X-ray, CT, PET/CT or MRI</td></tr></table>
<p class="small">The slide's calcium cut-off (2.52 mmol/L) is the upper limit of normal in many labs; the IMWG criteria use &gt;2.75 mmol/L or &gt;0.25 mmol/L above the upper limit of normal. Use the slide value for this course.</p>
`},
{t:"Clinical features", lo:[2], y:"H", h:`
<p class="why">The typical patient is a man in his 60s–70s with back pain, anemia and a high creatinine.</p>
<ul>
<li><b>Fatigue</b>: mostly from <b>anemia</b>; also the disease itself, drugs, infections, mood</li>
<li><b>Infections</b>: weakened immune system (normal antibodies suppressed)</li>
<li><b>Bone pain</b>: bone thinning → osteoporosis, pain, fractures; <span class="k">spine is the most common site</span></li>
<li><b>Hypercalcemia</b> (calcium released from bone): thirst, nausea, vomiting, abdominal pain, frequent urination, confusion, even coma</li>
<li><b>Kidney injury</b>: M-protein and high calcium damage the kidneys; severe cases need dialysis</li>
<li><b>Neurological</b>: fractures can compress nerves or the spinal cord</li></ul>
<p><b>How patients actually present</b> (Kyle 2003, on the slide): M-protein in serum/urine <span class="k">97%</span>, anemia <span class="k">73%</span>, lytic lesions 66%, bone pain 58%, renal insufficiency 19%, hypercalcemia 13%, non-secretory 3%.</p>
`},
{t:"Investigations", lo:[3], y:"H", h:`
<p class="why">Prove there's a clone (protein + marrow), then look for damage (CBC, creatinine, calcium, bones).</p>
<div class="cmp"><div><h5>Blood and urine</h5><ul>
<li>CBC</li><li>Quantitative IgG, IgA, IgM (normal + M-protein together)</li>
<li><span class="k">Protein electrophoresis</span>, serum and urine (24-hour)</li>
<li><span class="k">Serum free light chains</span> (kappa, lambda, ratio)</li>
<li>Creatinine, calcium and albumin, LDH, liver tests, β2-microglobulin</li></ul></div>
<div><h5>Bone marrow and imaging</h5><ul>
<li>Morphology: <span class="k">plasma cells &lt;3% normal; &gt;10% likely myeloma</span></li>
<li>Flow cytometry (myeloma markers on plasma cells)</li>
<li>Cytogenetics / FISH (risk mutations)</li>
<li>Pathology (plasma cell infiltrate, amyloid)</li>
<li><span class="k">Skeletal survey</span>, CT, PET/CT or MRI for lytic lesions</li></ul></div></div>
<p><b>Protein electrophoresis</b> separates serum proteins by charge. Normal antibodies make a broad gamma hump; a clone makes a narrow <b>M-spike</b> in the gamma region. Immunofixation then names it (e.g. IgG kappa).</p>
<table class="tbl"><tr><th></th><th>Example 1</th><th>Example 2</th></tr>
<tr><td>Patient</td><td>75M, well</td><td>75M, dyspnea, fatigue, new back pain</td></tr>
<tr><td>M-protein</td><td>IgG kappa 3 g/L</td><td>IgG kappa 23 g/L; kappa 2500, lambda 5 (ratio 500)</td></tr>
<tr><td>CRAB</td><td>None (normal CBC, creatinine, calcium)</td><td><b>R</b> creatinine 324; <b>A</b> Hb 96 (baseline 132); <b>B</b> lytic skull/humeri, L4–L5 compression fractures; calcium 2.43 (normal)</td></tr>
<tr><td>Marrow</td><td>Normal</td><td>75% plasma cells</td></tr>
<tr><td>Diagnosis</td><td><span class="k">MGUS</span></td><td><span class="k">Multiple myeloma</span></td></tr></table>
`},
{t:"Prognosis: ISS, R-ISS and FISH", lo:[4], y:"H", h:`
<p class="why">Two blood tests (β2-microglobulin, albumin) plus FISH and LDH put a patient in a risk group.</p>
<table class="tbl"><tr><th>Stage</th><th>ISS (2005)</th><th>Revised ISS (R-ISS)</th></tr>
<tr><td>I</td><td>β2M &lt;3.5 and albumin ≥35 g/L (median OS ~60 months)</td><td>ISS 1 + standard-risk FISH + normal LDH</td></tr>
<tr><td>II</td><td>Neither I nor III (~40 months)</td><td>Not R-ISS I or III</td></tr>
<tr><td>III</td><td><span class="k">β2M ≥5.5</span> (~20 months)</td><td><span class="k">ISS 3 + high-risk FISH or high LDH</span></td></tr></table>
<p><b>High-risk FISH:</b> <span class="k">del(17p), t(4;14), t(14;16)</span>. Standard risk includes t(11;14). In the molecular model, median survival was 24.7 months (poor: t(4;14), t(14;16), del 17p), 42.3 (intermediate: del 13) and 51.0 (good: all others).</p>
<p>Example 2 again: β2M 6.5 → ISS 3; FISH t(4;14) and LDH 525 → <b>R-ISS III</b>.</p>
<p class="small">The slide gives β2M in mg/dL; the ISS uses <b>mg/L</b>. Survival figures are from older studies; modern therapy has improved them. The Durie-Salmon system is no longer used.</p>
`},
{t:"Complications and supportive care", lo:[5], y:"H", h:`
<p class="why">Treating the myeloma fixes most complications; supportive care covers the rest.</p>
<table class="tbl"><tr><th>Complication</th><th>Supportive therapy</th></tr>
<tr><td>Anemia</td><td>Anti-myeloma therapy; red cell transfusion; <b>erythropoietin</b> (subcutaneous)</td></tr>
<tr><td>Neutropenia (disease or treatment)</td><td><b>G-CSF</b> (filgrastim)</td></tr>
<tr><td>Thrombocytopenia</td><td>From disease or treatment</td></tr>
<tr><td>Bone pain, fractures</td><td>Orthopedic surgery; <span class="k">bisphosphonates (pamidronate, zoledronate) or denosumab</span></td></tr>
<tr><td><b>Spinal cord compression</b></td><td><span class="k">Urgent surgery and/or radiation</span></td></tr>
<tr><td><b>Hypercalcemia</b></td><td><span class="k">IV hydration, bisphosphonates</span>, anti-myeloma therapy</td></tr>
<tr><td>Renal failure</td><td>Anti-myeloma therapy; hemodialysis</td></tr></table>
<p>The anti-myeloma drugs themselves (dexamethasone, bortezomib, lenalidomide, daratumumab) are in Pharmacological Treatment of Hematological Cancer.</p>
`}
],
rr:["Plasma cell clone → one immunoglobulin = M-protein. Marrow crowding → anemia; osteoclast activation → lytic lesions, fractures, hypercalcemia; light chains → AKI.","Median age 66; men > women; Black > White.","MGUS: no CRAB, <10% plasma cells, ~1%/yr progression, monitor 1–2×/yr. Smoldering: no CRAB, ≥10%, 10–20%/yr, follow q3–6 mo. Myeloma: CRAB → treat.","All myeloma starts as MGUS; not all MGUS progresses.","MM = >10% clonal marrow plasma cells + M-protein + CRAB: Ca >2.52 mmol/L, Cr >175 µmol/L or CrCl <40, Hb <100 or >20 below baseline, lytic lesions/fractures.","Present: M-protein 97%, anemia 73%, lytic lesions 66%, bone pain 58% (spine), renal 19%, hypercalcemia 13%.","Tests: CBC, IgG/A/M, SPEP + 24 h UPEP, serum free light chains, Ca, albumin, creatinine, LDH, β2M; marrow (morphology, flow, FISH); skeletal imaging.","ISS: β2M <3.5 + albumin ≥35 = I; β2M ≥5.5 = III. R-ISS III = ISS 3 + high-risk FISH (del17p, t(4;14), t(14;16)) or high LDH.","Solitary plasmacytoma good prognosis; PCL = emergency; AL amyloid = insoluble light chains; POEMS. Supportive: EPO, G-CSF, bisphosphonates/denosumab, IV fluids, urgent RT/surgery for cord compression, dialysis."],
cards:[["What is an M-protein?","A monoclonal immunoglobulin (or light chain) made by a single plasma cell clone."],["Three mechanisms behind myeloma's main features?","Marrow infiltration (anemia), osteoclast activation (bone lesions, hypercalcemia), M-protein (kidney injury)."],["Median age at myeloma diagnosis?","66."],["MGUS: marrow plasma cells and CRAB?","Less than 10% plasma cells; no CRAB."],["Smoldering myeloma: marrow plasma cells and CRAB?","10% or more plasma cells; no CRAB."],["Annual progression risk of MGUS?","About 1% per year (0.5–2%)."],["Management of MGUS?","Monitor 1–2 times a year."],["Does all MGUS become myeloma?","No, but all myeloma starts as MGUS."],["CRAB stands for?","hyperCalcemia, Renal insufficiency, Anemia, Bone lesions."],["CRAB anemia cut-off?","Hb <100 g/L or more than 20 g/L below baseline."],["CRAB renal cut-off?","Creatinine >175 µmol/L or CrCl <40 mL/min."],["Marrow plasma cell percentage suggesting myeloma?","More than 10% (normal <3%)."],["Most common site of myeloma bone pain?","The spine."],["Symptoms of hypercalcemia?","Thirst, polyuria, nausea, vomiting, abdominal pain, confusion, coma."],["Most common presenting finding in myeloma?","M-protein in serum or urine (97%), then anemia (73%)."],["Key tests to find the M-protein?","Serum and urine protein electrophoresis, serum free light chains (plus immunofixation)."],["ISS stage III?","β2-microglobulin ≥5.5."],["High-risk FISH abnormalities in myeloma?","del(17p), t(4;14), t(14;16)."],["What does R-ISS add to ISS?","FISH risk and LDH."],["Prognosis of solitary vs multiple plasmacytomas?","Solitary: good. Multiple: end-stage disease."],["What is AL amyloidosis?","M-protein (light chains) become insoluble and deposit in organs."],["POEMS stands for?","Polyneuropathy, organomegaly, endocrinopathy, M-protein, skin changes."],["Treatment of myeloma hypercalcemia?","IV hydration, bisphosphonates, anti-myeloma therapy."],["Bone-protecting drugs in myeloma?","Bisphosphonates (pamidronate, zoledronate) or denosumab."],["Myeloma with spinal cord compression: treatment?","Urgent surgery and/or radiation."]]}
]},
{name:"4 · Treating blood cancers", lectures:[
{id:"w12-chemo", title:"Pharmacological Treatment of Hematological Cancer", who:"Dr. Caroline Hamm", y:3, mins:11,
big:"Classic chemo kills anything that divides (hence hair loss, mucositis, low counts); targeted drugs and antibodies hit something only the cancer has (CD20, CD38, BCR-ABL, PML-RARα), so learn each drug as a target-disease pair.",
los:["Describe the roles of surgery, radiation and systemic therapy in hematologic cancers","Explain how classic chemotherapy works, its drug classes and shared toxicities, and the principles of combining drugs","Describe the mechanism and uses of glucocorticoids in lymphoid cancers","Describe the types of monoclonal antibody (naked, conjugated, checkpoint inhibitor, CAR-T) and match each to its target and disease","Match small-molecule targeted therapies (imatinib, BTK, FLT3 and proteasome inhibitors, lenalidomide, ATRA) to their targets, diseases and key toxicities"],
secs:[
{t:"The treatment menu", lo:[1], y:"M", h:`
<p class="why">Blood cancers are systemic, so drugs do most of the work.</p>
<table class="tbl"><tr><th>Tool</th><th>Role in blood cancer</th></tr>
<tr><td><b>Surgery</b></td><td><span class="k">Diagnosis only</span> (biopsy)</td></tr>
<tr><td><b>Radiotherapy</b></td><td>Palliation; curative for <b>limited-stage lymphoma</b>; CNS prophylaxis in ALL</td></tr>
<tr><td><b>Systemic therapy</b></td><td>1. Classic chemotherapy 2. Targeted therapy 3. Immunotherapy 4. Hormones (glucocorticoids)</td></tr></table>
<div class="case">46M with an armpit lump. Role of surgery? <b>Remove some tissue to make a diagnosis</b>, not resect all the nodes for cure. He has an ultrasound-guided core biopsy → DLBCL → R-CHOP.</div>
`},
{t:"Classic chemotherapy: the five classes", lo:[2], y:"H", h:`
<p class="why">Chemo stops cells dividing. Know the class of each R-CHOP drug and the toxicities they all share.</p>
<p>The cell cycle: <b>G1</b> (organelles copy) → <b>S</b> (DNA copies) → <b>G2</b> (prepares) → <b>M</b> (mitosis, using microtubules). Chemo hits <b>dividing cells</b>, and the dividing cells in your body are <span class="k">hair, oral mucosa, neutrophils and cancer</span>.</p>
<table class="tbl"><tr><th>Class</th><th>How it works</th><th>Examples</th></tr>
<tr><td><b>Alkylating agents</b></td><td><span class="k">Bind guanine and cross-link the DNA strands</span> so the cell can't divide and arrests</td><td><b>Cyclophosphamide</b>, chlorambucil, cisplatin, carboplatin</td></tr>
<tr><td><b>Antimetabolites</b></td><td>Mimic DNA building blocks and block DNA synthesis (S phase)</td><td>Methotrexate, 5-fluorouracil, 6-mercaptopurine, 6-thioguanine</td></tr>
<tr><td><b>Anti-tumour antibiotics</b></td><td>Damage DNA</td><td><b>Doxorubicin</b>, daunorubicin, bleomycin</td></tr>
<tr><td><b>Topoisomerase II inhibitors</b></td><td>Stop the enzyme that untangles DNA, so strands break</td><td>Etoposide, anthracyclines (doxorubicin, daunorubicin)</td></tr>
<tr><td><b>Anti-microtubule agents</b></td><td>Disrupt the mitotic spindle → <span class="k">M phase</span></td><td><b>Vincristine</b>, paclitaxel, docetaxel</td></tr></table>
<p><b>Toxicities common to all classic chemo:</b> <span class="k">myelosuppression (infection risk), alopecia, mucositis</span>.</p>
<p>Quiz answers from the lecture: <b>vincristine</b> affects cells in <b>M phase</b>. <b>Cyclophosphamide</b> damages DNA in any phase (cell-cycle non-specific), but the damage kills when a cell tries to copy its DNA and divide, so <b>dividing cells</b> are the ones hurt.</p>
<p class="small">The slides don't show the answer to the cyclophosphamide question; the answer above is standard pharmacology. Mechanism wording for antimetabolites, antibiotics and topoisomerase inhibitors is standard context (the slides give the drug lists with diagrams).</p>
`},
{t:"Building a regimen: R-CHOP", lo:[2], y:"H", h:`
<p class="why">Regimens combine drugs that kill in different ways without stacking the same toxicity.</p>
<table class="tbl"><tr><th>Letter</th><th>Drug</th><th>Class</th></tr>
<tr><td>R</td><td>Rituximab</td><td>Anti-CD20 monoclonal antibody</td></tr>
<tr><td>C</td><td>Cyclophosphamide</td><td>Alkylating agent</td></tr>
<tr><td>H</td><td>Hydroxydaunorubicin (doxorubicin, Adriamycin)</td><td>Topo II inhibitor (anthracycline)</td></tr>
<tr><td>O</td><td>Oncovin (vincristine)</td><td>Vinca alkaloid, anti-microtubule</td></tr>
<tr><td>P</td><td>Prednisone</td><td>Glucocorticoid, cytotoxic to lymphocytes</td></tr></table>
<p><b>Rules for combining</b> (from the regimen quiz):</p>
<ul><li><span class="k">Don't combine two drugs with the same mechanism</span>: cyclophosphamide + cisplatin are both alkylating agents.</li>
<li><span class="k">Don't stack overlapping toxicity</span>: doxorubicin + daunorubicin are both cardiotoxic anthracyclines.</li>
<li>Cyclophosphamide + vincristine + doxorubicin + prednisone (= CHOP) is the sound combination.</li></ul>
<p>Adding rituximab to CHOP improved event-free and overall survival in DLBCL (<b>GELA trial</b>, Coiffier 2002).</p>
<p class="small">The slide calls vincristine a "tubule stabilizer". Vinca alkaloids actually <i>block</i> microtubule assembly; it's the taxanes (paclitaxel, docetaxel) that stabilise microtubules. Either way the spindle fails and the cell stops in M phase.</p>
`},
{t:"Glucocorticoids", lo:[3], y:"M", h:`
<p><b>Prednisone</b> (converted to prednisolone in the liver) and <b>dexamethasone</b>.</p>
<p class="flow">Glucocorticoid response element → ↑ lipocortin (blocks phospholipase A2) + ↓ COX-2 → less arachidonic acid → fewer prostaglandins and thromboxane A2 → less inflammation</p>
<p>Glucocorticoids are also <span class="k">cytotoxic to lymphocytes</span>, so they kill lymphoid cancers.</p>
<p><b>Uses:</b> lymphomas (follicular, DLBCL), CLL, B-cell ALL, <b>multiple myeloma</b>, autoimmune disease, and to reduce swelling around brain metastases or spinal cord compression.</p>
`},
{t:"Monoclonal antibodies", lo:[4], y:"H", h:`
<p class="why">Antibodies find a CD marker that's on the cancer and flag the cell for killing. Match drug → target → disease.</p>
<p><b>Types:</b> naked (rituximab, daratumumab), conjugated (carry a radioactive or drug payload: Zevalin, Bexxar, brentuximab vedotin), CAR-T, bispecific. Naked antibodies kill by <b>complement-mediated cytotoxicity</b> and <b>antibody-dependent cell-mediated cytotoxicity (ADCC)</b>, or work as immune checkpoint inhibitors.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th><th>Disease</th></tr>
<tr><td><b>Rituximab</b></td><td><span class="k">CD20</span> (pan-B-cell; the first targeted antibody)</td><td><span class="k">Any B-cell malignancy</span>: DLBCL, follicular, CLL; also immune diseases (RA, ITP, autoimmune hemolytic anemia, GPA)</td></tr>
<tr><td>Obinutuzumab, ofatumumab</td><td>CD20</td><td>CLL (obinutuzumab also follicular)</td></tr>
<tr><td>Ibritumomab (Zevalin), tositumomab (Bexxar)</td><td>CD20, radio-conjugated</td><td>Relapsed follicular lymphoma</td></tr>
<tr><td><b>Daratumumab</b></td><td><span class="k">CD38</span></td><td><span class="k">Multiple myeloma</span></td></tr>
<tr><td><b>Brentuximab vedotin</b></td><td><span class="k">CD30</span>, drug-conjugated</td><td>Hodgkin lymphoma, anaplastic large cell lymphoma</td></tr>
<tr><td>Alemtuzumab</td><td>CD52</td><td>CLL</td></tr></table>
<p><b>Rituximab</b> improved survival in DLBCL (GELA, 2002) and CLL (CLL-8, 2009).</p>
<p><b>Daratumumab</b> kills myeloma cells by complement, antibody-dependent phagocytosis, ADCC and apoptosis. It also kills CD38+ immune-suppressing cells (Tregs, myeloid-derived suppressor cells) and lowers adenosine in the tumour, which relieves local immune anergy.</p>
<p>Quiz answer: the diseases that benefit from monoclonal antibodies are <b>multiple myeloma, B-cell lymphoma and CLL</b>.</p>
`},
{t:"Checkpoint inhibitors and CAR-T", lo:[4], y:"H", h:`
<p><b>Immune checkpoint inhibitors.</b> When <b>PD-1</b> on a T cell binds <b>PD-L1</b> on a tumour cell, the T cell switches off and the cancer escapes. <span class="k">Pembrolizumab and nivolumab</span> block PD-1, which "takes the brakes off" the immune system. Used in melanoma, lung cancer and <b>Hodgkin lymphoma with few options left</b>.</p>
<p><b>Toxicities are immune attacks on normal organs</b> (&lt;5% of patients): colitis, pneumonitis, rash, hepatitis, hypophysitis, nephritis, thyroiditis, diabetes.</p>
<p><b>CAR-T cells.</b> The patient's own T cells are engineered to carry a receptor that recognises a B-cell antigen, then re-infused. <b>Tisagenlecleucel</b>: first approved for relapsed pediatric ALL (under age 26), then relapsed DLBCL after ≥2 lines of therapy. <b>Axicabtagene ciloleucel</b> also approved. About <b>$500,000 per person</b>; saves about half of patients who previously would have died.</p>
<p class="small">The CAR-T target (usually CD19) is standard context; the slide shows it only as a diagram.</p>
`},
{t:"Small-molecule targeted drugs", lo:[5], y:"H", h:`
<p class="why">Each drug blocks the one abnormal protein that drives a specific cancer.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th><th>Disease</th><th>Key toxicities</th></tr>
<tr><td><b>Imatinib</b> (tyrosine kinase inhibitor)</td><td><span class="k">BCR-ABL</span> from t(9;22), the Philadelphia chromosome; also KIT and PDGFR</td><td><span class="k">CML</span>; also GIST</td><td>Muscle cramps, periorbital edema, diarrhea, cytopenias, pleural/pericardial effusions</td></tr>
<tr><td>2nd-generation BCR-ABL TKIs</td><td>BCR-ABL</td><td>CML</td><td>Slightly more effective; <b>cardiovascular</b> (arterial occlusion, ischemic heart disease, stroke, VTE); pleural effusions</td></tr>
<tr><td><b>Bruton tyrosine kinase (BTK) inhibitor</b></td><td>B-cell receptor signalling</td><td><span class="k">CLL</span></td><td><span class="k">Bruising, atrial fibrillation</span>, diarrhea</td></tr>
<tr><td>PI3K-delta inhibitors</td><td>B-cell receptor pathway</td><td>B-cell cancers</td><td>—</td></tr>
<tr><td><b>FLT3 inhibitors</b></td><td>FLT3</td><td><span class="k">AML</span> (improve survival)</td><td>—</td></tr>
<tr><td><b>Bortezomib</b> (proteasome inhibitor)</td><td>Proteasome</td><td><span class="k">Multiple myeloma</span> (one of two staples)</td><td>—</td></tr>
<tr><td><b>Lenalidomide</b> (immunomodulatory drug)</td><td>Immune modulation</td><td>Multiple myeloma</td><td>—</td></tr>
<tr><td><b>ATRA</b> (all-trans retinoic acid)</td><td><span class="k">PML-RARα</span> from t(15;17)</td><td>Acute promyelocytic leukemia</td><td>—</td></tr></table>
<p><b>CML logic:</b> t(9;22) fuses <i>BCR</i> and <i>ABL</i>; the BCR-ABL tyrosine kinase is <b>always on</b> (constitutively active) and drives division. Imatinib blocks it: 89% 5-year survival, replacing bone marrow transplant as standard care in the early 2000s.</p>
<p><b>APL logic:</b> PML-RARα arrests myeloid maturation at the promyelocyte. ATRA releases the block so the cells mature into granulocytes.</p>
<p class="small">The imatinib toxicity slide also lists pneumonia and encephalitis. Drug names for the BTK and FLT3 inhibitors (e.g. ibrutinib, midostaurin) aren't on the slides.</p>
`}
],
rr:["Surgery = diagnosis only. RT = palliation, limited-stage lymphoma, CNS prophylaxis in ALL. Systemic = chemo, targeted, immunotherapy, glucocorticoids.","Chemo hits dividing cells → shared toxicities: myelosuppression, alopecia, mucositis.","Alkylating (cross-link guanine): cyclophosphamide, chlorambucil, cisplatin, carboplatin. Antimetabolites: MTX, 5-FU, 6-MP, 6-TG. Antibiotics: doxorubicin, daunorubicin, bleomycin. Topo II: etoposide, anthracyclines. Microtubule: vincristine, taxanes (M phase).","Combine different mechanisms; avoid overlapping toxicity (two anthracyclines = cardiotoxicity). R-CHOP for DLBCL; rituximab improved survival (GELA 2002).","Glucocorticoids: ↑ lipocortin, ↓ COX-2; lymphocyte-cytotoxic; used in lymphoma, CLL, ALL, myeloma, cerebral/cord edema.","mAbs: rituximab CD20 (B-cell cancers, ITP, AIHA, RA); daratumumab CD38 (myeloma); brentuximab CD30 (HL, ALCL); alemtuzumab CD52 (CLL); Zevalin/Bexxar (relapsed FL).","Checkpoint inhibitors (pembrolizumab, nivolumab) block PD-1 → immune toxicity (colitis, pneumonitis, thyroiditis, hypophysitis). CAR-T: relapsed ALL <26, DLBCL after ≥2 lines.","Imatinib → BCR-ABL (CML, GIST): cramps, periorbital edema, effusions. BTK inhibitor → CLL: bruising, AF. FLT3 inhibitor → AML. Bortezomib, lenalidomide → myeloma. ATRA → APL (PML-RARα)."],
cards:[["Role of surgery in lymphoma?","Diagnosis (biopsy) only."],["Three toxicities common to all classic chemotherapy?","Myelosuppression, alopecia, mucositis."],["Why does chemo cause hair loss and mucositis?","Hair follicles and oral mucosa are rapidly dividing tissues."],["How do alkylating agents work? Two examples.","Bind guanine and cross-link DNA strands; cyclophosphamide, cisplatin (also chlorambucil, carboplatin)."],["Name two antimetabolites.","Methotrexate, 5-FU (also 6-MP, 6-TG)."],["Which cell-cycle phase does vincristine act in?","M phase (mitosis)."],["Two topoisomerase II inhibitors?","Etoposide and anthracyclines (doxorubicin)."],["What class is the H in CHOP?","Doxorubicin: anthracycline / topoisomerase II inhibitor (anti-tumour antibiotic)."],["Why not combine doxorubicin with daunorubicin?","Overlapping cardiotoxicity."],["Why not combine cyclophosphamide with cisplatin?","Same mechanism (both alkylating)."],["How do glucocorticoids kill lymphoma?","They are cytotoxic to lymphocytes."],["Glucocorticoid anti-inflammatory mechanism?","Increase lipocortin (inhibits PLA2) and decrease COX-2 → fewer prostaglandins and TXA2."],["Rituximab target and uses?","CD20: B-cell lymphomas, CLL, RA, ITP, autoimmune hemolytic anemia."],["Daratumumab target and disease?","CD38, multiple myeloma."],["Brentuximab vedotin target and disease?","CD30: Hodgkin lymphoma and anaplastic large cell lymphoma."],["Alemtuzumab target?","CD52 (CLL)."],["Zevalin and Bexxar: what are they?","Radio-conjugated anti-CD20 antibodies for relapsed follicular lymphoma."],["How do pembrolizumab and nivolumab work?","Block PD-1 so tumour PD-L1 can't switch off T cells."],["Typical checkpoint inhibitor toxicities?","Colitis, pneumonitis, rash, hepatitis, hypophysitis, thyroiditis, nephritis."],["CAR-T approvals for tisagenlecleucel?","Relapsed ALL under age 26; relapsed DLBCL after ≥2 lines."],["Imatinib target and diseases?","BCR-ABL tyrosine kinase (CML) and KIT/PDGFR (GIST)."],["Key imatinib toxicities?","Muscle cramps, periorbital edema, diarrhea, cytopenias, pleural/pericardial effusions."],["BTK inhibitor: disease and toxicities?","CLL; bruising, atrial fibrillation, diarrhea."],["Proteasome inhibitor used in myeloma?","Bortezomib."],["ATRA: disease and mechanism?","APL; releases the PML-RARα maturation block so promyelocytes differentiate."],["Which targeted drug class improves survival in AML?","FLT3 inhibitors."]]},

{id:"w12-radonc", title:"Principles of Radiation Oncology", who:"Dr. Vikram Velker", y:2, mins:9,
big:"Radiation breaks DNA; splitting the dose into daily fractions lets normal tissue repair between doses while tumour cells don't, which is why it cures (and palliates) so well, but in young Hodgkin survivors the price is late heart disease and second cancers.",
los:["Describe how radiation causes cellular damage","Explain fractionation and its effect on therapeutic efficacy, and list the 4 Rs","Appreciate the role of radiation in curative and palliative cancer therapy","Appreciate the role of radiation in Hodgkin lymphoma and the risk of late toxicities"],
secs:[
{t:"What radiation therapy is", lo:[1,3], y:"H", h:`
<p class="why">Up to 60% of cancer patients get radiation at some point.</p>
<p>Radiation therapy uses <b>ionizing radiation</b> to treat tumours.</p>
<ul><li><b>External beam (EBRT)</b>: X-ray (photon) or electron beams from outside. <span class="k">Most EBRT uses photons from a linear accelerator</span> (electrons hit a target and make X-rays).</li>
<li><b>Brachytherapy</b>: radioactive sources placed in or next to the tumour (gynecologic, genitourinary). <span class="k">No defined role in blood cancers.</span></li></ul>
<table class="tbl"><tr><th>Source</th><th>Examples</th></tr>
<tr><td>Photons</td><td>Gamma rays (from a radioactive nucleus: cobalt machine, brachytherapy isotopes); X-rays (linear accelerator)</td></tr>
<tr><td>Particles</td><td>Protons, neutrons, electrons</td></tr></table>
<p class="small">London, Ontario hosted the world's first cobalt-60 cancer treatment on October 27, 1951 (Drs. Ivan Smith and Harold Johns).</p>
`},
{t:"How radiation kills cells", lo:[1], y:"H", h:`
<p class="why">Objective 1: radiation damages DNA, and cancer cells are worse at fixing it.</p>
<ul><li><b>Direct effect</b>: radiation ionizes the DNA itself.</li>
<li><b>Indirect effect</b>: radiation splits water (<b>radiolysis</b>) into <span class="k">free radicals that then damage DNA</span>.</li>
<li>DNA damage leads to cell death or apoptosis (tissue necrosis), mutation, or transformation (carcinogenesis).</li></ul>
<p><span class="k">Normal and cancer cells are both damaged, but cancer cells are worse at repairing it</span>, so they die. Every tissue has a <b>tolerance dose</b> beyond which damage can't be repaired.</p>
<p>Cells are most sensitive in <span class="k">G2–M</span>, when DNA is exposed during mitosis. So <b>fast-growing tumours respond faster</b> than slow ones.</p>
`},
{t:"Fractionation and the 4 Rs", lo:[2], y:"H", h:`
<p class="why">The idea behind every radiation schedule, and the list you're asked to recite.</p>
<p>Radiation damage adds up. The goal is <b>lethal</b> damage in the tumour but only <b>sublethal</b>, repairable damage in normal tissue. <span class="k">Fractionation</span> splits the total dose into small daily doses over weeks to exploit that difference (the <b>therapeutic ratio</b>).</p>
<table class="tbl"><tr><th>Term</th><th>Dose per fraction</th></tr>
<tr><td>Dose unit</td><td><b>Gray (Gy)</b>; fractions written "#" or "fx"</td></tr>
<tr><td>Standard fractionation</td><td><span class="k">1.8–2 Gy per fraction</span></td></tr>
<tr><td>Hypofractionation</td><td>&gt;2 Gy per fraction</td></tr>
<tr><td>Hyperfractionation</td><td>&lt;1.8 Gy per fraction</td></tr>
<tr><td>Stereotactic (SABR / radiosurgery)</td><td>Usually &gt;5 Gy per fraction, 1–5 treatments, with precise image guidance</td></tr></table>
<p><b>The 4 Rs of radiobiology</b></p>
<table class="tbl"><tr><th>R</th><th>What happens between fractions</th><th>Helps</th></tr>
<tr><td><span class="k">Repair</span></td><td>Cells repair sublethal damage</td><td>Spares <b>normal tissue</b></td></tr>
<tr><td><span class="k">Repopulation</span></td><td>Surviving cells regrow</td><td>Spares <b>normal tissue</b></td></tr>
<tr><td><span class="k">Redistribution</span></td><td>Cells move into radiosensitive phases of the cycle</td><td>Kills <b>tumour</b></td></tr>
<tr><td><span class="k">Reoxygenation</span></td><td>Hypoxic tumour cells get oxygen and become more sensitive</td><td>Kills <b>tumour</b></td></tr></table>
<p>Critical organs have a <b>lifetime dose limit</b> (spinal cord, bowel, kidney, lung), which limits re-irradiating the same area, though limited palliative re-treatment is often possible.</p>
`},
{t:"Curative and palliative radiation", lo:[3], y:"H", h:`
<p class="why">Radiation either cures or relieves symptoms; know the palliative emergencies.</p>
<div class="cmp"><div><h5>Curative</h5><ul>
<li>Destroy tumours that haven't spread</li>
<li>Kill residual microscopic disease after surgery or chemo (<b>adjuvant</b>)</li>
<li>Primary (radical) or adjuvant in breast, prostate, lung, rectum, head and neck, brain, skin, gynecologic, bladder, sarcoma, <b>lymphoma</b></li></ul></div>
<div><h5>Palliative</h5><ul>
<li><span class="k">Bone pain</span>: ~50% get complete relief, 80–90% some relief</li>
<li><span class="k">Spinal cord compression</span></li>
<li><span class="k">SVC syndrome</span> and other vascular compression</li>
<li>Bronchial or esophageal obstruction</li>
<li>Bleeding from GI or gynecologic tumours</li></ul></div></div>
<p><b>The experience:</b> painless; usually 5 days a week for 1–10 weeks. Effects are <span class="k">cumulative, worst near the end</span>, and resolve over a few weeks. Small risk of a second cancer years later.</p>
<p><span class="k">Side effects are mostly limited to the treated area</span> (unlike chemo's systemic effects): breast swelling and redness; nausea and diarrhea (abdomen); cough and esophagitis (chest); dry mouth, taste change, mucositis (head and neck); hair loss (brain); diarrhea and urinary frequency (pelvis). Fatigue when large areas are treated.</p>
`},
{t:"Radiation in Hodgkin lymphoma", lo:[4], y:"H", h:`
<p class="why">HL is the classic disease where radiation cures, but its long-term cost reshaped treatment.</p>
<p>Classical HL is <span class="k">potentially curable at all stages</span>; it's very sensitive to both radiation and chemo. Early cures used radiation alone over large fields (subtotal nodal irradiation): early-stage 10-year survival &gt;90%, but by 20 years survival had fallen to 78%, with ongoing <b>late toxicity</b> (non-cancer deaths from second cancers and heart disease). Now early-stage HL gets <span class="k">combined modality treatment: chemo plus reduced-dose, smaller-field radiation</span>.</p>
<table class="tbl"><tr><th>Group</th><th>Chemo</th><th>If PET-CT negative</th></tr>
<tr><td>Early, non-bulky, <b>favourable</b></td><td>ABVD × 2</td><td>RT 20 Gy in 10 fractions</td></tr>
<tr><td>Early, non-bulky, <b>unfavourable</b></td><td>ABVD × 4</td><td>RT 30 Gy in 20 fractions</td></tr>
<tr><td><span class="k">Bulky stage II</span> and advanced III/IV</td><td>ABVD × 6–8</td><td>RT to the bulky site, 30–36 Gy</td></tr></table>
<p>PET-positive after chemo → more ABVD and repeat PET, or tumour board (salvage radiation, high-dose chemo with stem cell transplant). <span class="k">Bulky disease is often treated like advanced stage.</span></p>
<div class="case"><b>31F, stage IIAX HL</b>: bulky (&gt;10 cm) mediastinal mass, PET-avid supraclavicular nodes, healthy non-smoker. If PET is negative after chemo: targeted consolidative mediastinal RT, <b>30 Gy in 20 fractions over 4 weeks</b>.</div>
<p><b>What the radiation oncologist weighs:</b> stage and bulk (dose, target); PET response (whether to give RT); <b>age</b> (second-cancer risk); location (heart and lungs: acute pericarditis and pneumonitis, later coronary disease and lung fibrosis; low neck: carotid stenosis; breast and lung: second cancers); contraindications (connective tissue disease, pregnancy).</p>
<p class="small">Approach to Lymphoma gives advanced HL as ABVD × 2 + AVD × 4 with RT only for a PET-positive residual mass; this lecture's flowchart shows ABVD × 6–8 with RT to bulky sites. Same idea (full chemo, RT selectively); the lymphoma lecture's regimen is the one to quote for treatment questions.</p>
`},
{t:"Toxicity: acute, subacute, late", lo:[4], y:"H", h:`
<p class="why">Mediastinal and neck radiation for HL: know the early effects, the 6–12-week ones, and the late ones that matter decades later.</p>
<table class="tbl"><tr><th>Timing</th><th>Effects (mediastinal / neck RT)</th></tr>
<tr><td><b>Acute</b> (during RT)</td><td>Fatigue, occipital hair loss, mild skin redness, <b>esophagitis and dysphagia</b>, dry mouth, altered taste, dry cough, nausea, diarrhea</td></tr>
<tr><td><b>Subacute</b></td><td>Myelosuppression (large pelvic marrow volumes); <span class="k">radiation pneumonitis 6–12 weeks after mediastinal RT</span> (&lt;5% symptomatic: fever, cough, dyspnea; treat with steroids); pericarditis (&lt;5%); <span class="k">Lhermitte sign</span> (electric tingling down arms or legs on neck flexion, from transient spinal cord demyelination); xerostomia; fatigue</td></tr>
<tr><td><b>Late</b></td><td><span class="k">Hypothyroidism</span> (subclinical in 50%; replace thyroid hormone); herpes zoster (10%, in the field); infertility if gonads in the field; coronary artery disease, lung fibrosis, carotid stenosis; <span class="k">second malignancies</span></td></tr></table>
<p><b>Second cancers</b> are linked to large fields, doses &gt;40 Gy and older techniques: mostly solid tumours (breast, lung), occasionally lymphoma, rarely AML. In a Dutch study of 3905 long-term HL survivors, second cancer incidence was <span class="k">4.6 times the general population</span>, with a 48.5% cumulative risk at 40 years. Women at 30 years: breast cancer 16.6%, lung cancer 8.3%. Smaller fields than the old "mantle" field reduced breast cancer but not lung cancer.</p>
`},
{t:"Modern delivery and the team", lo:[3], y:"M", h:`
<ul><li><b>IMRT</b> (intensity-modulated RT) and image guidance "dose paint" the target while sparing normal tissue, to maximise the therapeutic ratio.</li>
<li><b>SABR / radiosurgery</b>: very high doses in 1–5 treatments (Gamma Knife, CyberKnife).</li>
<li><b>Brachytherapy</b>: low dose rate permanent implants (e.g. iodine seeds for prostate, half-life 60 days) or high dose rate temporary implants delivered over minutes.</li></ul>
<p><b>The team:</b> radiation oncologists (MDs who consult, design treatment, manage side effects and follow up), radiation therapists (deliver daily treatment), medical physicists, dosimetrists/planners. Radiologists diagnose; they are a separate specialty.</p>
<p class="flow">Consent → CT simulation (positioning, tattoos) → contouring targets and organ limits → dosimetry plan → review and QA → daily 10–15 min treatments with weekly review → follow-up</p>
<p class="small">Career: radiation oncology is a 5-year direct-entry Royal College residency.</p>
`}
],
rr:["Radiation = ionizing; most EBRT = linac photons; brachytherapy has no role in blood cancers.","DNA damage: direct (ionizes DNA) and indirect (radiolysis of water → free radicals). Cancer cells repair worse; most sensitive in G2–M.","Fractionation exploits the therapeutic ratio. Standard 1.8–2 Gy/#; hypo >2; hyper <1.8; SABR >5 Gy in 1–5 #.","4 Rs: Repair and Repopulation spare normal tissue; Redistribution and Reoxygenation kill tumour.","Curative (primary or adjuvant) vs palliative (bone pain ~50% complete, 80–90% some relief; cord compression; SVC syndrome; obstruction; bleeding).","Effects are local to the field and cumulative (worst at end of course); fatigue if large areas.","HL: curable at all stages; now combined modality with smaller fields/doses. Bulky disease treated like advanced; case IIAX → 30 Gy in 20 # if PET-negative.","Subacute: pneumonitis 6–12 wk (steroids), pericarditis, Lhermitte sign. Late: hypothyroidism (50% subclinical), zoster, infertility, CAD, carotid stenosis, second cancers (4.6× risk; breast, lung)."],
cards:[["Proportion of cancer patients who receive radiation?","Up to 60%."],["Most common source of external beam radiation?","Photons from a linear accelerator."],["Role of brachytherapy in hematologic cancers?","None defined."],["Direct vs indirect radiation damage?","Direct: ionizes DNA. Indirect: radiolysis of water makes free radicals that damage DNA."],["Why does radiation kill cancer more than normal tissue?","Cancer cells repair DNA damage less effectively."],["Most radiosensitive cell-cycle phase?","G2–M."],["Why do fast-growing tumours respond faster?","More cells are dividing (in G2–M) at any time."],["Standard fractionation dose?","1.8–2 Gy per fraction."],["Hypofractionation vs hyperfractionation?","Hypo: >2 Gy per fraction. Hyper: <1.8 Gy per fraction."],["List the 4 Rs.","Repair, repopulation, redistribution, reoxygenation."],["Which Rs spare normal tissue?","Repair and repopulation."],["Which Rs increase tumour kill?","Redistribution and reoxygenation."],["Palliative bone pain RT: response rates?","About 50% complete relief; 80–90% some relief."],["Name three palliative radiation emergencies.","Spinal cord compression, SVC syndrome, bronchial obstruction (also bleeding, esophageal obstruction)."],["When are side effects worst during a course of RT?","Near the end (effects are cumulative)."],["How is bulky early HL treated?","Like advanced stage: full chemo, then RT to the bulky site if PET-negative."],["Radiation pneumonitis: timing and treatment?","6–12 weeks after mediastinal RT; steroids."],["What is Lhermitte sign?","Electric paresthesia down the limbs on neck flexion from transient cord demyelination."],["Most common late endocrine effect of neck RT?","Hypothyroidism (subclinical in 50%)."],["Second cancer risk in long-term HL survivors?","About 4.6 times the general population (breast and lung especially)."],["Risk factors for radiation-induced second cancers?","Large fields, doses >40 Gy, older techniques, young age."]]}
]}
]});

// Week 9 · exam calibration (built from each lecture's objectives and summary slides, not from past papers)
Object.assign(BK.cal,{
"w9-hemato":{exam:{ask:"Likely as short recall or a labelled diagram: where blood is made at a given age, which lineage a cell belongs to, which growth factor drives it, or what a marrow sample shows.",know:["Sites of hematopoiesis: yolk sac → liver/spleen → marrow; adult marrow in axial skeleton and proximal long bones","HSC (CD34+) → common myeloid vs common lymphoid progenitor; which cells come from each","Growth factors: EPO (red cells, kidney), TPO (platelets, liver), G-CSF (neutrophils)","Erythroid maturation: pronormoblast → normoblasts → reticulocyte → red cell (nucleus lost)","Normal marrow vs blood: blasts belong in marrow, not blood","Aspirate (smears: morphology, flow, cytogenetics) vs core biopsy (cellularity, architecture), posterior iliac crest"],recog:["Myeloid maturation stage names (myeloblast to band)","Stromal components and niche","Leukemia examples on the slides (AML, APL, CML)"],skip:"Detailed cytokine networks beyond EPO, TPO and G-CSF."}},
"w9-fatigue":{exam:{ask:"Likely as a CBC printout or a blood film picture: name the abnormality, the cell shape or the likely cause.",know:["CBC lines: WBC, RBC, Hb, Hct, MCV, RDW, platelets; what the diff adds","Reference range = mean ± 2 SD; anemia at LHSC Hb <135 g/L men, <115 g/L women","MCV bins and their causes (<79, 79–97, >97 fL)","RDW = size variability; high in iron deficiency","Shape → cause: spherocytes, bite cells, schistocytes, target cells, teardrops, sickle cells","Rouleaux (paraprotein, inflammation) vs agglutination (cold agglutinin, IgM)"],recog:["Coulter principle (resistance pulse ∝ volume)","Acanthocytes and elliptocytes","Cell sizes: red 7–9 µm, white 10–15 µm, platelets 1–3 µm"],skip:"Apparatus parts of the Coulter counter."}},
"w9-micro":{exam:{ask:"Likely as a vignette with CBC and iron studies: iron deficiency vs chronic inflammation vs thalassemia trait, the next test, or the cause to look for.",know:["Iron studies pattern: IDA (low ferritin, high TIBC) vs ACI (normal/high ferritin, low TIBC)","Ferritin <30 µg/L = iron deficient; >100 µg/L excludes it; 30–100 needs more tests","Iron deficiency in a man or postmenopausal woman → look for GI blood loss","Hepcidin blocks ferroportin: the mechanism of anemia of inflammation","Thalassemia trait: microcytosis out of proportion to anemia, normal iron, high RBC count; HbA2 raised in β-trait","Sideroblastic anemia: ring sideroblasts; lead: basophilic stippling"],recog:["Symptoms of low iron itself: pica, brittle nails, difficulty swallowing","HbH inclusions and Hb Barts","Ring sideroblasts and basophilic stippling on the film"],skip:"Molecular details of iron transporters beyond ferroportin, DMT1 and hepcidin."}},
"w9-normo":{exam:{ask:"Likely as a normocytic anemia vignette: decide whether the marrow is responding (retic count) and then pick the category or test.",know:["Reticulocyte count first: high = bleeding or hemolysis; low = production problem","Low retics: marrow empty (aplasia, PRCA), abnormal (MDS), replaced (myelophthisis) or not stimulated (inflammation, CKD)","Aplastic anemia: pancytopenia + hypocellular marrow on biopsy","PRCA: isolated anemia, very low retics, absent erythroid precursors; congenital (Diamond-Blackfan) or acquired","Myelophthisis: teardrops + leucoerythroblastic film","Anemia of CKD = low EPO"],recog:["Treatments for aplastic anemia (ATG, cyclosporine, transplant)","Mixed micro/macro causes giving a normal MCV"],skip:"Rare inherited marrow failure syndromes."}},
"w9-macro":{exam:{ask:"Likely as a macrocytic anemia vignette: megaloblastic or not, B12 vs folate, the cause, or the test that settles it.",know:["Megaloblastic (B12, folate, drugs) vs non-megaloblastic (alcohol, liver, hypothyroid, retics, MDS)","Megaloblast = nucleus lags behind cytoplasm (impaired DNA synthesis)","Film: oval macrocytes and hypersegmented neutrophils","B12 deficiency causes: pernicious anemia, gastrectomy, terminal ileum disease or resection, vegan diet","MMA and homocysteine both high in B12 deficiency; only homocysteine in folate deficiency","B12 deficiency gives neurological damage; folate alone does not"],recog:["Anti-intrinsic factor antibodies","Drugs: methotrexate, hydroxyurea, azathioprine","Pseudo-Pelger-Huët cells pointing to MDS"],skip:"The Schilling test (no longer available)."}},
"w9-hemolytic":{exam:{ask:"Likely as a vignette with anemia, jaundice and lab clues: confirm hemolysis, then use the DAT and the film to name the cause.",know:["Hemolysis labs: high retics, LDH, unconjugated bilirubin; low haptoglobin","Two steps: DAT positive = immune; DAT negative → look at the film","Spherocytes (HS, warm AIHA), bite cells/Heinz bodies (G6PD), schistocytes (MAHA)","G6PD: X-linked, oxidant triggers (infection, antimalarials such as primaquine, sulfonamides)","HS: spectrin/ankyrin defect, splenomegaly, gallstones; splenectomy if severe","Warm (IgG) vs cold (IgM, complement) AIHA"],recog:["PNH: CD55/CD59 loss, thrombosis, hemoglobinuria","Malaria, burns, valve hemolysis","Intra- vs extravascular features"],skip:"Membrane protein biochemistry beyond spectrin and ankyrin."}},
"w9-hgbopathy":{exam:{ask:"Likely as an electrophoresis result or a sickle cell or thalassemia vignette: name the genotype, the complication or the management step.",know:["Globin genes: α on chromosome 16 (4 genes), β on chromosome 11 (2 genes); fetal-to-adult switch at 3–6 months","HbS: Glu6Val; polymerises when deoxygenated; autosomal recessive","Complications: vaso-occlusive pain, acute chest syndrome, stroke, splenic sequestration, infection","Electrophoresis: trait (A > S), disease (S, no A), β-thal minor (high A2)","Management: hydration, analgesia, oxygen; hydroxyurea raises HbF; penicillin and vaccines; TCD screening","α-thal by genes lost: 1 silent, 2 trait, 3 HbH disease, 4 hydrops (Hb Barts)"],recog:["β-thal major: transfusion dependence, iron overload, chelators","Dactylitis in infants","HbC and HbSC disease"],skip:"Rare hemoglobin variants and gene regulatory detail."}},
"w9-mds":{exam:{ask:"Likely as an older patient with unexplained (often macrocytic) cytopenias: recognise MDS, exclude mimics, pick the diagnostic test or treatment by risk.",know:["Definition: clonal stem cell malignancy, ineffective hematopoiesis, cytopenias, risk of AML","Anemia 80% (macrocytic), neutropenia 40%, thrombocytopenia 30%","Exclude mimics: B12/folate, drugs, infection, liver disease, other cancers","Diagnosis by marrow aspirate (morphology, flow, cytogenetics) and core biopsy","IPSS: blasts, cytogenetics, number of cytopenias","Lower risk: transfusion, EPO ± G-CSF, chelation; del(5q) → lenalidomide. Higher risk: azacitidine/decitabine, transplant"],recog:["Pseudo-Pelger-Huët and ring sideroblasts","Chelation thresholds (>20 units, ferritin >1000 µg/L)"],skip:"Dysplasia images, FAB and WHO classification tables (the notes say not examined)."}},
"w9-pharm":{exam:{ask:"Likely as a treatment choice: when to transfuse, which iron and route, what response to expect and when, B12 vs folate replacement, or EPO risks.",know:["Transfuse for brisk bleeding, symptomatic anemia or profound anemia (usually Hb <70 g/L); draw diagnostic bloods first","Oral iron: elemental iron content differs by salt; GI side effects; avoid enteric-coated forms","IV iron when oral iron is not tolerated, not absorbed, or cannot keep up with losses","Response timeline: retics in 5–7 days, Hb rises over 2–4 weeks, corrected by 3 months, continue 3–6 months to refill stores","Never give folate alone in B12 deficiency (neurological damage progresses)","B12 by injection or high-dose oral; EPO for anemia of kidney disease, keep Hb <120 g/L (hypertension, thrombosis)"],recog:["Iron balance numbers (losses 1–2 mg/day, about 10% of dietary iron absorbed)","Heme iron is best absorbed; vitamin C helps, phytates hinder"],skip:"Brand names and exact tablet strengths."}}
});

/* ============ WEEK 10 — EXAM CALIBRATION ============ */
Object.assign(BK.cal,{
"w10-hemostasis":{exam:{
ask:"Expect questions that link a platelet receptor or clotting step to its drug or inherited disorder, and that place factors in the right pathway.",
know:["Four steps: vasoconstriction, platelet plug (primary), fibrin via tissue factor and thrombin (secondary), permanent plug kept local","Adhesion = vWF + GP Ib/IX/V; aggregation = GP IIb/IIIa + fibrinogen; TxA2 via COX","Aspirin = COX, clopidogrel = P2Y12, abciximab = IIb/IIIa; Glanzmann = IIb/IIIa, Bernard-Soulier = Ib/IX/V","Extrinsic = VII (PT); intrinsic = XII, XI, IX, VIII (aPTT); common = X, V, II, fibrinogen; XIIIa cross-links","Vitamin K–dependent: II, VII, IX, X, C, S","Brakes: TFPI (TF–VIIa), protein C/S (Va, VIIIa), antithrombin (IIa, Xa)","Fibrinolysis: tPA → plasmin → D-dimer; PAI-1, α2-antiplasmin, TAFI"],
recog:["Platelet zones and granule contents","Cell-based model: why hemophiliacs bleed","Acquired vs congenital bleeding and thrombotic disorders chart"],
skip:"Platelet ultrastructure detail (sol-gel zone, membrane systems) beyond granule contents.",
note:"This lecture is the vocabulary for the rest of the week; most of it is tested indirectly through the clinical lectures."}},
"w10-massive":{exam:{
ask:"Expect transfusion facts: thresholds, storage, product contents, risks, blood bank tests, and the steps for a bleeding anticoagulated patient.",
know:["Approach: ABCs → stop bleeding and replace components → work up the cause","Group (ABO/RhD), antibody screen, crossmatch; elements of informed consent","RBC 4 °C/42 d, +10 g/L per unit, Hb <70; platelets 20–24 °C/7 d, <10 or <50 for surgery, not in TTP/HIT; plasma −18 °C/1 y, INR ≥1.8","Cryo = fibrinogen, VIII, XIII, vWF; PCC = II, VII, IX, X (+ IV vitamin K) for warfarin reversal","Infectious risks (bacteria commonest, platelets) and non-infectious reactions (TRALI, TACO, hemolysis, FNHTR, allergy)","Unknown group: O red cells (O-neg if female <45), AB plasma; MTP guided by protocol or labs, early TXA"],
recog:["Exact residual infection risks per unit","Idarucizumab for dabigatran; PCC/andexanet for Xa inhibitors","ROTEM/TEG as point-of-care guides"],
skip:"Unit volumes and preparation details (buffy coat, SAGM, male plasma).",
note:"The lab's answer key calls fibrinogen factor II; it is factor I."}},
"w10-coagadult":{exam:{
ask:"Expect an INR/aPTT pattern to interpret, a mixing study, primary vs secondary bleeding features, and acquired hemophilia A.",
know:["Mucocutaneous/petechiae/immediate = primary; deep joints and muscles/delayed = secondary","PT/INR = VII + common; aPTT = XII, XI, IX, VIII + common; TT = fibrinogen → fibrin","Differential for isolated ↑PTT, isolated ↑INR, both ↑, and both normal","Mixing study: corrects = deficiency; doesn't = inhibitor (lupus anticoagulant, factor inhibitor)","Acquired hemophilia A: older adult, skin/muscle bleeds, isolated PTT not correcting, Bethesda titre; bypassing agents + immunosuppression","A normal ISTH-BAT (<6) essentially rules out a mild bleeding disorder"],
recog:["Petechiae <2 mm, purpura 3–5 mm, ecchymoses >5 mm; wet purpura","Prevalence of inherited disorders","Rebalanced hemostasis in liver disease"],
skip:"Specialised platelet tests (lumiaggregometry, EM) beyond knowing they exist."}},
"w10-coagpeds":{exam:{
ask:"Expect vignettes of a bruised newborn, a boy with a hemarthrosis and a teenager with heavy periods, plus factor dosing and VWD tests.",
know:["Bleeding site → disorder: bruising = platelets, epistaxis/HMB = VWD, joints = hemophilia, umbilical/ICH = FXIII, fibrinogen, FX","HDN: early/classic (days 2–7, breast-fed)/late; vitamin K at birth","Hemophilia A = VIII, B = IX, X-linked; severe <1%, moderate 1–5%, mild 5–40%","1 U/kg FVIII = +2%, FIX = +1%; CNS/surgery target >100%","VWD: commonest, type 1 (80%, AD), tests = antigen, RiCof activity, FVIII, blood group; DDAVP, TXA, OCP","Contact factor deficiency prolongs aPTT without bleeding; FXIII deficiency has normal PT/aPTT"],
recog:["Neonatal reference ranges (longer PT/aPTT, high FVIII)","Lab table separating DIC, vitamin K deficiency and liver disease","FFP vs cryo contents"],
skip:"Exact U/kg doses for each bleed site beyond the 2%/1% rule and the >100% CNS target.",
note:"The lab table footnote calls FXI vitamin K–dependent; FIX is."}},
"w10-thrombocytopenia":{exam:{
ask:"Expect a low platelet count to classify, pseudothrombocytopenia, and a compare-and-contrast of ITP, TTP, HUS, DIC and HIT including management.",
know:["Severity bands: <10 spontaneous bleeding; 10–49 bleeding with procedures","Mechanisms: production, destruction, sequestration, dilution/EDTA artefact (repeat in citrate)","ITP: isolated, exclusion diagnosis; children post-viral and self-limiting, adults chronic; steroids first, IVIg","TTP: low ADAMTS-13, plasma exchange, no platelets; HUS: Shiga toxin, AKI, supportive, no antibiotics","DIC: triggers, low platelets/fibrinogen, high D-dimer/INR; treat cause; cryo if fibrinogen <1","HIT: anti-PF4, days 5–10, thrombosis; 4T score; stop all heparin, non-heparin anticoagulant, no platelets, delay warfarin"],
recog:["4T scoring details","Second-line ITP therapies (rituximab, TPO mimetics, splenectomy)","Drug causes of TTP"],
skip:"Incidence figures."}},
"w10-thrombosis":{exam:{
ask:"Expect Wells scores, the DVT and PE diagnostic algorithms, treatment regimens, duration decisions and thrombophilia testing.",
know:["Virchow's triad; prophylaxis for non-ambulatory inpatients (dalteparin 2500/5000 U)","Wells DVT likely >1; Wells PE likely >4; negative D-dimer + unlikely = excluded","Likely DVT with negative US: D-dimer; if positive, repeat US in 5–7 days without anticoagulation","CTPA vs V/Q choice; non-diagnostic V/Q → leg ultrasound","Regimens: LMWH ≥5 d + warfarin to INR >1.9; rivaroxaban 15 bid × 21 d; apixaban 10 bid × 7 d; edoxaban after 5 d LMWH; minimum 3 months","Duration by provocation; cancer ≥6 months (LMWH/apixaban/edoxaban); pregnancy LMWH","Thrombophilias weak (FVL, prothrombin) vs strong (C, S, AT, APLA); who to test and not protein C/S on warfarin"],
recog:["REVERSE criteria for women","SOME trial: no routine occult cancer screening","Thrombolysis only for limb- or life-threatening clots"],
skip:"Study percentages (CTPA vs V/Q diagnostic yields).",
note:"The slides write Wells DVT unlikely as <1 and PE unlikely as <4; standard Wells uses ≤1 and ≤4."}},
"w10-anticoag":{exam:{
ask:"Expect mechanism-to-drug matching, monitoring and clearance, warfarin INR management, and the right antidote for each drug.",
know:["Heparins act via antithrombin; UFH anti-IIa = anti-Xa, LMWH mostly anti-Xa (no aPTT change)","UFH: aPTT 60–80 s, liver clearance, protamine 10 mg/1000 U; LMWH: SC, renal, anti-Xa if needed, protamine partial","Warfarin: VKORC1 → II, VII, IX, X, C, S; overlap 5–7 days; INR 2–3 (mechanical mitral 2.5–3.5)","Serious bleed on warfarin: hold, vitamin K 10 mg IV + PCC","DOAC targets, renal clearance (dabigatran 80%), P-gp/3A4 interactions","Antidotes: idarucizumab (dabigatran), andexanet (Xa inhibitors)","Fondaparinux = synthetic pentasaccharide, anti-Xa, renal, no antidote; IV DTIs need no AT, used in HIT"],
recog:["Factor half-lives on warfarin","DOAC pharmacokinetic table numbers","Hirudin vs argatroban details"],
skip:"Molecular weights and saccharide counts beyond the 18-sugar bridging rule."}},
"w10-appraisal":{exam:{
ask:"Expect definitions (bias, confounding, ITT, p-value, type I/II error, power) and an ARR/RRR/NNT calculation.",
know:["Bias = systematic (inaccurate), chance = random (imprecise)","Confounder criteria and how randomisation controls confounding","Blinding terms (single, double, triple)","ITT vs per-protocol: ITT unbiased and conservative, PP exaggerates","p-value definition; type I = false positive (α 0.05), type II = false negative; power = 1 − β (≥80%)","ARR, RR, RRR, NNT formulas and the 20% vs 15% example"],
recog:["Trial phases and sizes","Superiority, non-inferiority (delta) and equivalence","Composite endpoint pros and cons; subgroup analysis cautions"],
skip:"Protocol components and CONSORT layout details.",
note:"The text for this deck was read from slide images."}}
});

/* Week 11 exam calibration (no Block 3 QBank: based on objectives, summary slides and emphasis) */
Object.assign(BK.cal,{
"w11-leukocytosis":{exam:{ask:"A CBC with a high WBC and a differential or film description: name the lineage and maturity, decide reactive vs neoplastic, and pick the next step (repeat, flow cytometry, BCR-ABL, or a same-day call to hematology).",know:["Algorithm: myeloid vs lymphoid, immature (blasts → AML/ALL) vs mature (primary vs secondary)","Blasts on the film (>10% concerning) → call hematology today; check DIC, leukostasis, TLS","Reactive neutrophilia causes (infection, steroids, smoking, necrosis, demargination) vs neoplastic clues (blasts, WBC >30, high eos/basos)","Toxic granules, vacuoles, Döhle bodies = reactive; leukoerythroblastic = marrow infiltration","Lymphocytosis: EBV in the young; persistent after 4–6 weeks → flow cytometry (CLL)","Leukostasis thresholds (AML/ALL >100, CML >250, CLL >400) and the four TLS lab changes"],recog:["VITAMIN C mnemonic for reactive causes","Benign causes of eosinophilia, basophilia, monocytosis","Allopurinol vs rasburicase in the uric acid pathway"],skip:"Normal percentages of each white cell beyond the total WBC range; lymphocyte subset percentages.",note:"The summary slide uses >10% blasts as 'concerning'; the formal WHO threshold for diagnosing acute leukemia is ≥20% (Approach to Leukemia)."}},
"w11-leukopenia":{exam:{ask:"A neutropenic patient (often on chemotherapy) with a fever: grade the neutropenia, call it febrile neutropenia, and list the first steps and empiric antibiotics. Also cause-matching for an isolated low ANC.",know:["Neutropenia ANC <1.5; severe <0.5 (mild 1.0–1.5, moderate 0.5–0.99)","Febrile neutropenia: T >38.3 once or ≥38.0 for 1 h + ANC <0.5 (or expected within 48 h) = oncologic emergency","Management: stabilise, cultures, CXR, no DRE, carbapenem or pip-tazo (+ vancomycin for skin/line), admit","Acquired causes: infection, drugs/chemo, autoimmune (incl. aplastic anemia), B12/folate/copper, marrow failure, splenomegaly","Constitutional neutropenia doesn't raise infection risk; neutrophil count needs a differential"],recog:["Congenital neutropenia syndromes (cyclic, Chédiak-Higashi, Shwachman-Diamond, Barth)","Organisms in severe neutropenia"],skip:"Lymphopenia (only defined on the slides)."}},
"w11-leukemia":{exam:{ask:"Vignettes that hinge on recognising the leukemia type from age, CBC and film (blasts with Auer rods, smudge cells, basophilia), plus the urgent complication (DIC in APL, TLS) or the treatment principle (ATRA, imatinib, watch-and-wait in CLL).",know:["Acute vs chronic × myeloid vs lymphoid; typical age for each","Presentation: cytopenias + leukostasis, TLS, infiltration; work-up incl. PT/PTT/fibrinogen for DIC","WHO ≥20% blasts; t(8;21), inv(16), t(15;17) = AML at any count; Auer rod = myeloid","AML: 3+7, inpatient 4–6 weeks; anthracycline cardiotoxicity, cytarabine cerebellar toxicity; transplant for poor risk","APL: t(15;17) PML-RARA, DIC, ATRA + arsenic","ALL: childhood, 85–90% cured, 2–3 years, CNS and testes sanctuary sites","CML: t(9;22) BCR-ABL → imatinib. CLL: CD5/CD19/CD23, >5 × 10⁹/L, Rai stages, treat only with cytopenias/bulky nodes/AIHA-ITP/B symptoms"],recog:["FAB M0–M7 (only M3 and M4/M5 needed)","Adverse cytogenetics list","p190/p210 BCR-ABL isoforms","MBL count cut-offs, SLL"],skip:"Survival curves and the specific trial regimens.",note:"The WHO 2002 slide's second arrow implies 'AML not otherwise categorised' doesn't need a blast threshold; it does (≥20%). The genetic exception applies to the recurrent-abnormality group."}},
"w11-pedsleuk":{exam:{ask:"A child with pallor, bruising, fever, bone pain or limp: recognise ALL, assign a risk group from age and WBC, and name the treatment principles (phases, CNS therapy, MRD) or contrast with pediatric AML.",know:["ALL 80%, AML 15%, CML 5% of pediatric leukemia; classic presenting signs","NCI standard risk: age 1 to <10 and WBC <50","Good genetics: ETV6-RUNX1, hyperdiploidy. Bad: Ph+, MLL, hypodiploidy, iAMP21","MRD-negative after induction = best outcome; M1 marrow <5% blasts","Phases: induction (steroids, asparaginase, CNS prophylaxis) → intensification → CNS therapy → maintenance (MTX + 6-MP)","Pediatric AML: bleeding/gum swelling, 6–9 months inpatient, worse prognosis"],recog:["Blinatumomab (CD19 BiTE), inotuzumab (CD22), CAR-T; CRS treated with tocilizumab","Cranial radiation late effects"],skip:"Drug-by-decade table, pCODR, cause-of-death tables."}},
"w11-testing":{exam:{ask:"A fever + pancytopenia case: describe the marrow work-up (site, five tests), then interpret results into aplastic anemia, APL or MDS, with one management or genetic fact.",know:["Pancytopenia: production vs destruction vs sequestration; infection first","PSIS for aspirate and core; no sternal core; tibial aspirate only in children; never skull/ribs","Five tests: aspirate morphology, flow, cytogenetics, molecular, core (cellularity ≈ 100 − age)","Aplastic anemia: empty marrow, normal flow and karyotype, not cancer; ATG + cyclosporine, transplant","APL: DIC (high INR and D-dimer), Auer rods, CD34−/HLA-DR−, t(15;17) PML-RARA; early death from bleeding","Fanconi (thumbs, short stature) vs dyskeratosis congenita (pigmentation, nails, leukoplakia)"],recog:["APL fibrinolysis mechanisms (t-PA, u-PA, annexin II)","M3 vs M3v","MDS: del(5q), SF3B1 with ring sideroblasts"],skip:"Interpreting flow plots and karyotype images (the module says you won't be asked)."}},
"w11-thrombocytosis":{exam:{ask:"High platelet count with clues to a reactive cause (iron deficiency, infection, post-op, splenectomy): name it as reactive and choose ferritin or cause-directed tests before any JAK2 or marrow.",know:["Thrombocytosis ≥450; extreme ≥1000","Secondary causes are commoner, even at ≥1000 (82%)","Secondary list: infection, inflammation, tissue damage, iron deficiency, bleeding/hemolysis, hyposplenism, cancer, rebound","Work-up order: H&P → CBC/film, ferritin, hemolysis screen → then JAK2/CALR/MPL/BCR::ABL1, marrow","MPN thrombocytosis: thrombosis; bleeding at very high counts from acquired von Willebrand syndrome"],recog:["Spurious causes (red cell fragments, cryoglobulins)"],skip:"Study citations and percentages beyond 'most are secondary'."}},
"w11-mpn":{exam:{ask:"A CBC + symptom pattern (itch after a bath and high Hb; isolated platelets 980; early satiety, huge spleen, teardrops): name the MPN, its driver mutation, the diagnostic criteria that apply, and risk-based treatment.",know:["Four MPNs and their main cell line; shared features (splenomegaly, AML, thrombosis, bleeding, MF)","Mutations: CML BCR-ABL 100%; PV JAK2 >90–95%; ET/MF JAK2 50–60%, else CALR/MPL","JAK2 V617F = loss of JH2 brake → cytokine-independent signalling","PV criteria: Hb >165/160, panmyelosis, JAK2; minor low EPO","PV/ET treatment: ASA 81; ≥60 or prior thrombosis → hydroxyurea; low-risk PV phlebotomy, low-risk ET monitor","MF: teardrops, leukoerythroblastic, fibrosis; allo SCT only cure; ruxolitinib"],recog:["ET and PMF WHO criteria details","Transformation rates (PV/ET → MF 10–20%, MF → AML 8–30%)"],skip:"MPN history timeline; the hematologic malignancy family tree."}},
"w11-erythrocytosis":{exam:{ask:"A high Hb: decide primary vs secondary using the CBC pattern and EPO level, choose the next test (JAK2, exon 12, PFT/echo/sleep study/CT), and give initial PV management or the warning about phlebotomy in hypoxic patients.",know:["EPO: made by kidney interstitial fibroblasts in response to hypoxia via HIF","Erythrocytosis Hb >170 men / >160 women (lecture)","Primary: low EPO (PV, EPOR mutation). Secondary: normal/high EPO","Secondary causes: hypoxia (COPD, OSA, smoking, shunt, altitude), renal (RAS, cysts, transplant), tumours (cerebellar hemangioblastoma, RCC, HCC, pheo), drugs (testosterone, EPO, SGLT2i)","Algorithm: EPO + JAK2 V617F → PV / exon 12 + marrow / secondary work-up","PV: ASA 81 + Hct <0.45; ≥60 or prior thrombosis → hydroxyurea; else phlebotomy","Secondary: treat cause, low clot risk, caution with phlebotomy"],recog:["Congenital oxygen-sensing defects (VHL/Chuvash, PHD2, HIF2A), high-affinity Hb","Mechanisms of thrombosis in PV"],skip:"EPO molecular weight and non-erythroid roles.",note:"The lecture defines erythrocytosis as Hb >170 g/L (men), but the WHO 2016 PV criterion (also on these slides) uses >165 g/L for men. Women are >160 in both."}}
});

/* ============ WEEK 12 EXAM CALIBRATION ============
   No QBank for Block 3: built from the objectives, summary slides and what each lecturer stresses. */
Object.assign(BK.cal,{
"w12-lad":{exam:{ask:"A patient with a lump: you're given the site, the history and the feel of the node, and asked for the most likely cause, the red flag, or the next step (observe 2 weeks, serology, imaging, or biopsy).",know:["VITAMIN C differential, including drug causes (phenytoin, allopurinol, sulfa, penicillin)","Site → cause: supraclavicular = malignancy (Virchow's), epitrochlear = secondary syphilis, axillary = breast/melanoma, inguinal = STI, leg infection, anogenital SCC","Red flags: B symptoms, supraclavicular, generalized, fixed/matted/non-tender, ≥2 cm not settling after 2 weeks of antibiotics, abnormal CXR/CBC","Algorithm: likely benign → observe 2 weeks; persistent >4–6 weeks → broaden work-up; suspicious → CBC, LDH, uric acid, CXR, US → biopsy","Biopsy (excisional preferred) goes for histology, flow, Gram/AFB and cultures"],recog:["Childhood nodes are very common (up to 90% aged 4–8); ultrasound first","TB lymphadenitis can mimic lymphoma (granulomas, AFB+)","Rarer causes: Castleman, Kikuchi, HLH"],skip:"The full list of uncommon generalized causes and every drug on the medication slide.",note:"One slide says ultrasound is first choice in children '>14 years'; the algorithm says consider CT instead of US in children >14. Read it as US for younger children."}},
"w12-mediastinal":{exam:{ask:"A young adult with an anterior mediastinal mass (often with a neck node, dyspnea or facial swelling): name the differential, the urgent complication on exam, the marker or imaging to order, and how to get tissue.",know:["The 5 Ts of the anterior mediastinum; age: <40 lymphoma, >40 thymoma","Onset: days = lymphoblastic lymphoma/NSGCT; months = HL/NHL/seminoma; years = thymoma/teratoma","SVC obstruction features and Pemberton sign; Horner syndrome","Markers: AFP/β-hCG (germ cell), LDH (lymphoma), anti-AChR (thymoma with myasthenia)","Widened mediastinum >6 cm PA / >8 cm AP; CT with contrast next; always biopsy suspected lymphoma by the least invasive route"],recog:["Middle and posterior compartment differentials","Biopsy methods (Chamberlain, mediastinoscopy, VATS)","Large anterior masses can compress the airway when supine"],skip:"Detailed anatomy of every mediastinal structure."}},
"w12-lymphclass":{exam:{ask:"Compare Hodgkin with non-Hodgkin lymphoma, identify a lymphoma from its markers (CD15/CD30 vs CD20; CD5/CD10), and pick the best sampling method or lab test and say why.",know:["HL vs NHL table: nodal vs any site, contiguous vs not, cure vs some watched, RS cells vs none, polyclonal vs monoclonal, young vs old","Classical HL: RS cells CD15+ CD30+ CD20− CD45−; NLPHL popcorn cells are the opposite","Nodular sclerosis is the most common HL (young adults, mediastinal mass); DLBCL is the most common NHL (aggressive)","FNA vs core vs excisional: architecture and tissue quantity decide; excisional is the gold standard","Flow proves clonality (kappa or lambda only, aberrant CD5) but can't see Hodgkin; FISH for MYC in Burkitt"],recog:["CD5/CD10 table (CLL CD23+, mantle cyclin D1+)","B markers CD19/20/79a; T markers CD3/5/7","GCB vs ABC DLBCL prognosis"],skip:"Interpreting the histology, immunostain or flow images (the lecturer says you're not expected to) and the full WHO list.",note:"The translocation-to-lymphoma pairings (t(14;18) follicular, t(11;14) mantle, t(8;14) Burkitt) are standard knowledge, but the slide only lists the translocations."}},
"w12-lymphoma":{exam:{ask:"A case with nodes, B symptoms and PET results: assign the Ann Arbor stage with A/B, name the prognostic score, and choose the treatment (ABVD + RT, CHOP-R cycles, or watch and wait).",know:["Ann Arbor I–IV with A/B suffix; bulky = >10 cm","Work-up: excisional biopsy; CBC, chemistry, LDH, HBV/HCV/HIV; PET/CT; ± marrow","IPI (APLES) for DLBCL; early HL unfavourable factors (high ESR, large mediastinal mass, ≥3 regions, extranodal)","HL: favourable 2 ABVD + 20 Gy, unfavourable 4 ABVD + 30 Gy (>90% cure); advanced ABVD ×2 + AVD ×4","DLBCL: CHOP-R q21 days, 3 cycles + RT (I/II) or 6 cycles (III/IV); follicular: watch and wait if asymptomatic, BR + rituximab maintenance if symptomatic","Treatable ≠ curable; remission ≠ cure"],recog:["FLIPI (NoLASH) and the advanced-HL IPS factors","Survival percentages for each risk group","HL-specific symptoms: pruritus, alcohol-induced node pain"],skip:"Survival percentages beyond the general pattern; T-cell lymphoma subtypes."}},
"w12-myeloma":{exam:{ask:"An older patient with back pain, anemia, high creatinine or calcium and an M-spike: decide MGUS vs smoldering vs myeloma, list the investigations, and manage a complication (hypercalcemia, cord compression).",know:["CRAB with cut-offs (Ca >2.52 mmol/L, Cr >175 µmol/L or CrCl <40, Hb <100 or >20 below baseline, lytic lesions)","MGUS (<10% plasma cells, no CRAB, monitor) vs smoldering (≥10%, no CRAB, close follow-up) vs myeloma (CRAB, treat)","Investigations: SPEP/UPEP, serum free light chains, Ig levels, CBC, Ca, creatinine, albumin, LDH, β2M, marrow with FISH, skeletal imaging","ISS (β2M, albumin) and R-ISS (adds high-risk FISH: del17p, t(4;14), t(14;16), and LDH)","Supportive care: IV fluids + bisphosphonates for hypercalcemia; urgent RT/surgery for cord compression; EPO, G-CSF, bisphosphonates/denosumab, dialysis"],recog:["Solitary plasmacytoma, plasma cell leukemia, AL amyloidosis, POEMS","Presenting frequencies (M-protein 97%, anemia 73%)"],skip:"Durie-Salmon staging and survival curves.",note:"Slides disagree on progression rates (MGUS 0.5–2% vs 1%/yr; smoldering 5–25% vs 10–20%/yr). The slide's hypercalcemia cut-off (>2.52) is lower than IMWG (>2.75 mmol/L). β2M units on the slide say mg/dL; ISS uses mg/L."}},
"w12-chemo":{exam:{ask:"Match-the-drug questions: class or mechanism of each R-CHOP drug, which drug targets which antigen or kinase in which disease, why a regimen combination is bad, and the signature toxicity.",know:["Classic chemo classes with examples; shared toxicities: myelosuppression, alopecia, mucositis","R-CHOP components and classes; don't combine same mechanism or overlapping toxicity (two anthracyclines)","Rituximab CD20 (B-cell cancers, ITP, AIHA, RA); daratumumab CD38 (myeloma); brentuximab CD30 (HL)","Imatinib → BCR-ABL in CML (and GIST); ATRA → PML-RARα in APL; BTK inhibitor → CLL (bruising, AF); bortezomib → myeloma; FLT3 inhibitor → AML","PD-1 inhibitors (pembrolizumab, nivolumab) and their immune toxicities"],recog:["Glucocorticoid mechanism (lipocortin, COX-2)","CAR-T approvals and cost","Zevalin/Bexxar, alemtuzumab, obinutuzumab"],skip:"Trial survival curves (GELA, CLL-8) beyond 'rituximab improved survival'.",note:"The slide calls vincristine a 'tubule stabilizer'; vinca alkaloids actually block microtubule assembly (taxanes stabilise). Both stop cells in M phase. Text-only lecture: no figures available."}},
"w12-radonc":{exam:{ask:"Explain how radiation kills cells, list the 4 Rs, define fractionation terms, give palliative indications, and name the late toxicities of mediastinal RT in a young Hodgkin survivor.",know:["Direct vs indirect (free radical) DNA damage; cancer cells repair less; G2–M most sensitive","Fractionation: standard 1.8–2 Gy/#, hypo >2, hyper <1.8","4 Rs: repair and repopulation (spare normal tissue), redistribution and reoxygenation (kill tumour)","Palliative uses: bone pain, cord compression, SVC syndrome, obstruction, bleeding","HL late effects: second cancers (breast, lung), coronary disease, hypothyroidism; subacute pneumonitis 6–12 weeks, Lhermitte sign"],recog:["Bulky early HL treated like advanced; case dose 30 Gy in 20 fractions","IMRT, SABR, brachytherapy; the RT workflow and team","London's first cobalt-60 treatment (1951)"],skip:"History timeline, career slides and the Dutch study numbers beyond 'second cancers are several-fold more common'."}}
});

// Week 9 · plain-English primers
Object.assign(BK.story,{
"w9-hemato":`<p>Your blood cells only live days to months, so your body runs a factory that never stops. Before birth the factory moves: first the yolk sac, then the liver and spleen, and finally the bone marrow. In adults it sits in the marrow of the flat bones and the ends of the long bones.</p>
<p>Every blood cell starts as a hematopoietic stem cell. It can copy itself and can also commit to one of two families. The myeloid family makes red cells, platelets, neutrophils, monocytes, eosinophils and basophils. The lymphoid family makes B cells, T cells and NK cells.</p>
<p>Hormone-like growth factors tell the factory what to make. The kidney sends erythropoietin (EPO) when oxygen is low, the liver sends thrombopoietin for platelets, and G-CSF drives neutrophils. The marrow's supporting tissue (stroma) gives the cells a home to grow in.</p>
<p>Cells mature step by step and only leave once they are finished. A red cell loses its nucleus before release, and for its first day in the blood it is a reticulocyte. Immature cells (blasts) belong in the marrow; seeing them in the blood is a warning sign.</p>
<p>To look at the factory directly you sample the marrow, usually from the back of the hip bone: an aspirate (liquid, for looking at single cells and running special tests) and a core biopsy (a solid piece, to see how full the marrow is).</p>`,
"w9-fatigue":`<p>A tired patient gets a CBC almost every time. The machine counts white cells, red cells and platelets, measures hemoglobin, and sizes the red cells. A "normal range" just covers the middle 95% of healthy people, so it varies by lab and by sex.</p>
<p>The counter works by pulling cells one at a time through a tiny hole carrying an electric current. Each cell blocks the current for an instant; the bigger the cell, the bigger the blip. That is how the machine gets the MCV (average red cell size) and the RDW (how mixed the sizes are).</p>
<p>Anemia simply means the hemoglobin is low. It is a finding, not a diagnosis. The quickest way to start finding the cause is the MCV: small cells point to iron or globin problems, normal-sized cells to bleeding, destruction or a quiet marrow, and big cells to vitamin, liver or marrow problems.</p>
<p>The blood film adds what numbers can't: the shapes. Small dense spheres, cells with bites taken out, broken fragments, teardrops, sickles, stacks of coins and clumps each point to a short list of diseases, which the rest of the week explains.</p>`,
"w9-micro":`<p>A red cell is small when it can't fill itself with hemoglobin. Hemoglobin needs two things: iron (in heme) and globin chains. Microcytic anemia is almost always a shortage of one of these.</p>
<p>The commonest cause by far is iron deficiency, and in adults that usually means blood loss: heavy periods, or bleeding from the gut that must be looked for. A low ferritin (the body's iron store) settles the diagnosis.</p>
<p>Inflammation can mimic it. During illness the liver releases hepcidin, which locks iron inside cells so bacteria can't use it. Iron stores are full (ferritin normal or high) but the marrow can't reach them.</p>
<p>If the iron is fine, think about globin. In thalassemia the body makes too little α or β chain. Carriers have tiny cells but only mild anemia, and giving them iron does nothing. Rarer causes are sideroblastic anemia, where iron piles up in rings in the marrow, and lead poisoning.</p>`,
"w9-normo":`<p>When red cells are normal in size, the first question is whether the marrow is trying. The reticulocyte count answers it: young red cells are released when the marrow is working hard.</p>
<p>If reticulocytes are high, red cells are being lost, either by bleeding or by being destroyed (hemolysis). The marrow is fine; the problem is downstream.</p>
<p>If reticulocytes are low, the factory itself is failing. It may be empty (aplastic anemia, where all three cell lines fall; or pure red cell aplasia, red cells only), making faulty cells (MDS), crowded out by cancer or scar tissue (myelophthisis, with teardrop cells), or simply not being told to work (low EPO in kidney disease, or inflammation).</p>
<p>A marrow biopsy is often what separates these. Treatment depends on the cause, from fixing kidney anemia with EPO to suppressing the immune system in aplastic anemia.</p>`,
"w9-macro":`<p>Big red cells come in two kinds. In megaloblastic anemia the cells are big because DNA can't be copied properly: the cytoplasm keeps growing while the nucleus waits to divide. The usual culprits are low vitamin B12, low folate, or drugs that block DNA synthesis.</p>
<p>The clues are oval giant red cells and neutrophils with too many nuclear lobes. Because so many faulty cells die in the marrow, the bilirubin and LDH can rise as in hemolysis.</p>
<p>B12 is absorbed through a long route: it needs stomach acid, intrinsic factor from the stomach, and a healthy last part of the small bowel. Pernicious anemia, an autoimmune attack on intrinsic factor, is the classic cause. Folate comes from leafy greens and is used up fast, so poor diet, alcohol and pregnancy cause deficiency.</p>
<p>B12 deficiency matters most because it also damages nerves. Two blood tests separate the two: methylmalonic acid rises only in B12 deficiency, while homocysteine rises in both.</p>
<p>If the cells are big but not megaloblastic, think alcohol, liver disease, an underactive thyroid, lots of reticulocytes (which are naturally larger), or MDS.</p>`,
"w9-hemolytic":`<p>Hemolysis means red cells are being destroyed early. The marrow speeds up (reticulocytes rise), the contents of broken cells spill out (LDH and bilirubin rise, causing jaundice) and the scavenger protein haptoglobin gets used up.</p>
<p>The cause can be inside the cell (faulty hemoglobin, enzymes or membrane, usually inherited) or outside it (antibodies, machinery, infection, heat, usually acquired).</p>
<p>The workup has two steps. First, the direct antiglobulin test (DAT) asks whether antibodies are coating the cells. If yes, it is immune hemolysis, warm (IgG) or cold (IgM). If no, the blood film usually tells the story.</p>
<p>Spherocytes suggest hereditary spherocytosis, where weak membrane scaffolding lets the cell lose surface and round up. Bite cells suggest G6PD deficiency, where cells can't defend against oxidants such as some drugs or infection. Fragmented cells suggest damage in small vessels or from a heart valve.</p>
<p>A rarer cause, PNH, leaves cells missing the proteins that protect them from complement, so they burst and the patient also clots easily.</p>`,
"w9-hgbopathy":`<p>Adult hemoglobin is made of two α chains and two β chains. The α genes sit on chromosome 16 (four copies) and the β gene on chromosome 11 (two copies). Babies use γ chains instead of β, which is why β-chain diseases only show up after the first few months.</p>
<p>In sickle cell disease a single change in the β chain makes hemoglobin S. When it gives up its oxygen it sticks together into rods, stretching the cell into a sickle. These stiff cells block small vessels and break down early, causing pain crises, lung problems (acute chest syndrome), stroke, and loss of the spleen, which leaves patients open to serious infection.</p>
<p>Care focuses on prevention: penicillin and vaccines in childhood, stroke screening with ultrasound, and hydroxyurea, which raises fetal hemoglobin to dilute the sickling. Crises are treated with fluids, pain control and oxygen, with transfusion for severe complications.</p>
<p>Thalassemias are a shortage of a chain rather than a faulty one. In β-thalassemia major, extra α chains damage red cell precursors, so patients need lifelong transfusion and drugs to remove the iron it brings. In α-thalassemia the severity depends on how many of the four genes are lost, from no symptoms with one, to HbH disease with three, to a fatal fetal condition with all four.</p>`,
"w9-mds":`<p>Myelodysplastic syndrome is a cancer of the blood stem cell that mostly affects people over 60. The marrow is usually busy, but the cells it makes are faulty and many die before leaving, a bit like a car factory turning out cars that break down before they reach the road.</p>
<p>So the blood counts fall. Anemia is the most common problem and the red cells are often large. Low neutrophils bring infections and low platelets bring bruising. Over time some patients progress to acute leukemia.</p>
<p>Because vitamin deficiency, drugs, infection and other cancers can look similar, these are ruled out first. The diagnosis is made on a marrow sample showing abnormal-looking (dysplastic) cells, with special tests to count immature cells and look for chromosome changes.</p>
<p>Treatment depends on risk. Lower-risk patients mainly need support: transfusions, growth factors and removal of excess iron. One subtype with a chromosome 5 deletion responds well to lenalidomide. Higher-risk patients may get drugs such as azacitidine to slow the disease, and fit patients may have a stem cell transplant, the only cure.</p>`,
"w9-pharm":`<p>Treating anemia always has two parts: find and fix the cause, and replace what is missing. A transfusion is a quick bridge for heavy bleeding or a very low or symptomatic hemoglobin, but it doesn't fix anything; take blood for tests before giving it.</p>
<p>The body has no way to get rid of iron, so it controls iron by absorption only. Iron tablets work but cause stomach upset, and the response is slow: young red cells appear in about a week, the hemoglobin climbs over weeks, and the stores take months to refill. IV iron is for people who can't take, absorb or keep up with oral iron.</p>
<p>B12 and folate are both needed to make DNA. B12 can be given by injection or high-dose tablets. Folate fixes the blood picture of B12 deficiency too, but not the nerve damage, so giving folate alone to someone who lacks B12 is dangerous.</p>
<p>Erythropoietin is the kidney's signal to make red cells. Synthetic EPO treats the anemia of kidney disease, but pushing the hemoglobin too high raises blood pressure and clotting risk.</p>`
});

/* ============ WEEK 10 — STORIES ============ */
Object.assign(BK.story,{
"w10-hemostasis":`<p>A vessel is cut. For a few seconds the arteriole clamps down, buying time. Underneath, collagen is suddenly exposed, and von Willebrand factor grabs it. Passing platelets snag on that vWF through their GP Ib receptors and stick.</p>
<p>The stuck platelets wake up. They turn from discs into spiky spheres, dump ADP and thromboxane A2 to call in more platelets, and flip phosphatidylserine to their surface. Through GP IIb/IIIa they grab fibrinogen and link arms with each other. That's the soft platelet plug. Aspirin, clopidogrel and abciximab each cut one wire in this circuit.</p>
<p>Meanwhile tissue factor in the wall meets factor VIIa and makes a trickle of thrombin. The trickle switches on V, VIII, XI and the platelets themselves, and the IXa–VIIIa complex on the platelet surface turns the trickle into a flood. Thrombin turns fibrinogen into fibrin, and XIIIa welds the strands. Without VIII or IX the flood never comes: that's hemophilia.</p>
<p>Brakes keep the clot where it belongs. TFPI shuts off TF–VIIa, thrombomodulin turns thrombin into a protein C activator that destroys Va and VIIIa, and antithrombin mops up free thrombin and Xa. Days later, tPA turns plasminogen into plasmin, which chews the fibrin into fragments, including D-dimer.</p>`,
"w10-massive":`<p>A 74-year-old man on warfarin for atrial fibrillation arrives pale, with blood pouring from the rectum. His pressure is 90/54 and his heart rate 122. You start with his airway, breathing and circulation, get two large IVs in and send blood for a CBC, INR, PTT, fibrinogen, group and screen.</p>
<p>His hemoglobin is 56 and his INR 8.0, but his platelets are normal. That's a secondary hemostatic problem: warfarin has starved him of factors II, VII, IX and X. You activate the massive transfusion protocol. With no blood group yet he gets group O red cells and AB plasma.</p>
<p>The fix for his INR is PCC, which contains those four factors, plus IV vitamin K so his liver can keep making them once the PCC wears off. When his fibrinogen comes back at 0.8 g/L he gets cryoprecipitate. Tranexamic acid helps protect the clots he's forming.</p>
<p>Products only buy time. The bleeding stops when the surgeon removes the bleeding segment of colon. By then he has had 24 units of red cells, 24 of plasma and 6 doses of platelets, each with its own small risk of infection, lung injury or volume overload.</p>`,
"w10-coagadult":`<p>A 32-year-old woman is booked for hernia repair. On questioning, her periods soak a pad in under two hours, she bled after delivery, a tooth socket needed stitches, and small cuts ooze for more than 20 minutes. Her ISTH bleeding score is 8, well above normal.</p>
<p>Everything in her story is mucocutaneous and immediate, which points to the platelet plug rather than the fibrin clot. Her platelet count, INR, PTT and fibrinogen are all normal, which fits: those tests don't see platelet function, VWD with normal FVIII, or FXIII.</p>
<p>Platelet function testing finds an inherited platelet disorder. She gets DDAVP before surgery and does well.</p>
<p>Contrast a 75-year-old with no bleeding history who suddenly develops huge bruises and a thigh hematoma. His PTT alone is long, and mixing with normal plasma doesn't fix it: an inhibitor. His FVIII is low with a Bethesda titre. This is acquired hemophilia A, treated with bypassing agents and immunosuppression while you look for a cancer behind it.</p>`,
"w10-coagpeds":`<p>Three children come to clinic. The first is 5 days old, exclusively breast-fed, and bruised all over. She missed vitamin K at birth. Her factors VII and IX are low but V is normal: classic hemorrhagic disease of the newborn, fixed with vitamin K.</p>
<p>The second is a 2-year-old boy whose knee ballooned after a minor fall. His PT is normal and his aPTT long. His FVIII is below 1%: severe hemophilia A, inherited on his mother's X chromosome. Each unit per kg of factor VIII raises his level by 2%, and he will start primary prophylaxis at home to protect his joints.</p>
<p>The third is a 13-year-old with heavy periods and iron deficiency. Her mother has nosebleeds. Her vWF antigen and activity are both around 25%: type 1 von Willebrand disease, the most common inherited bleeding disorder. DDAVP, tranexamic acid and the pill control her periods.</p>
<p>Before labelling a newborn, remember their normal PT and aPTT are longer than an adult's, and that a long aPTT from FXII deficiency never causes bleeding.</p>`,
"w10-thrombocytopenia":`<p>A lab calls with a platelet count of 40. First question: is it real? A look at the film shows clumps; repeated in a citrate tube the count is 230. That was EDTA pseudothrombocytopenia.</p>
<p>A 5-year-old has petechiae two weeks after a cold, a count of 6, and is otherwise well with a normal film. That's ITP: antibodies are clearing his platelets in the spleen. Most children recover within six months; steroids or IVIg are used if he bleeds.</p>
<p>A 40-year-old woman is confused, anemic and has a count of 8, with fragmented red cells on her film. Her ADAMTS-13 is very low: TTP. She needs urgent plasma exchange, and platelet transfusion could make her clots worse. A toddler with bloody diarrhea then kidney failure and schistocytes has HUS from Shiga toxin, with normal ADAMTS-13.</p>
<p>On day 7 of heparin after hip surgery, a man's count falls from 250 to 90 and his leg swells with a DVT. His 4T score is high: HIT. You stop every heparin, start argatroban or fondaparinux, give no platelets, and hold warfarin until his count recovers.</p>`,
"w10-thrombosis":`<p>A 55-year-old has a swollen calf a week after flying home from abroad. You can't diagnose DVT by looking. You score Wells: the whole leg swollen, pitting edema, no likelier explanation. DVT is likely, so she goes straight to compression ultrasound, which shows a clot in the popliteal vein.</p>
<p>Had her score been low, a negative D-dimer would have ended the work-up. A positive D-dimer would have meant nothing on its own. And if her first ultrasound had been negative with a positive D-dimer, you'd repeat the ultrasound in a week rather than treat.</p>
<p>She starts apixaban 10 mg twice daily for a week, then 5 mg twice daily. Her clot had no clear trigger. After the minimum three months you check her REVERSE criteria: she is under 65, slim, with no post-thrombotic signs, so with a low D-dimer she could stop at six months.</p>
<p>Her brother had a clot at 40, so you consider thrombophilia testing, drawn after she's off anticoagulants. Factor V Leiden would be a weak risk factor; antithrombin deficiency would be strong.</p>`,
"w10-anticoag":`<p>Picture the cascade with five places to jam it. Heparins don't jam anything themselves: they make antithrombin work a thousand times faster. Long UFH chains wrap around thrombin and Xa; short LMWH chains mainly catch Xa, which is why LMWH doesn't move the aPTT.</p>
<p>Warfarin works upstream, in the liver. It blocks VKORC1, so factors II, VII, IX and X (and proteins C and S) come out unable to bind calcium. Factor VII disappears in hours, but prothrombin takes days, and protein C falls early, so warfarin starts out briefly prothrombotic and needs a heparin overlap.</p>
<p>DOACs go straight for the target: rivaroxaban, apixaban and edoxaban block Xa, dabigatran blocks thrombin. Fixed doses, no monitoring, but the kidneys matter, especially for dabigatran, and P-gp drugs like amiodarone push levels up.</p>
<p>Each target has its antidote. Protamine neutralises heparin. PCC and vitamin K refill warfarin's missing factors. Idarucizumab binds dabigatran, and andexanet soaks up Xa inhibitors. Fondaparinux and argatroban are for special cases like HIT, where no heparin can be used.</p>`,
"w10-appraisal":`<p>A new stent is tested against the old one. If doctors chose which patients got which, sicker patients might get the old stent, and the new one would look better for the wrong reason. That's confounding. Randomisation fixes it by balancing every patient feature, even ones nobody measured.</p>
<p>If the surgeons judging restenosis knew which stent was used, their judgement could tilt. Blinding patients and assessors prevents that. And when some patients cross over or drop out, you still analyse them in the group they were randomised to: intention to treat.</p>
<p>Ten restenoses with the new stent versus 20 with the old sounds like a big difference. With 10 patients the p-value is 0.53; with 100 it's 0.048. The p-value asks how likely a difference this big would be if the stents were really the same.</p>
<p>In a stroke trial, placebo patients had 20% strokes and treated patients 15%. The relative risk reduction is 25%, but the absolute reduction is 5%, so 20 people must be treated to prevent one stroke. Always look for the absolute numbers.</p>`
});

/* Week 11: plain-English primers */
Object.assign(BK.story,{
"w11-leukocytosis":`<p>A high white count is one of the most common abnormal results you'll see, and almost always it's the body doing its job: fighting an infection, reacting to steroids, or responding to stress. Occasionally it's a cancer of the marrow. This lecture is about telling those apart quickly.</p>
<p>The trick is to stop thinking of "the white count" as one number. It's five different cells. First ask <b>which one is high</b>. Neutrophils and their cousins (monocytes, eosinophils, basophils) come from the myeloid side of the marrow; lymphocytes come from the lymphoid side.</p>
<p>Then ask <b>how mature the cells look</b>. Mature cells in excess usually mean a reaction (infection, inflammation, drugs) or a slow chronic disease (CML, CLL). Immature cells, called blasts, should never be in the blood in large numbers. Blasts mean acute leukemia, which moves in days, so you phone the hematologist the same day.</p>
<p>For mature cells, the blood film gives clues. Neutrophils fighting bacteria show "toxic" changes (dark granules, vacuoles, Döhle bodies). A cancer like CML shows every stage of maturation at once and extra basophils. If you can't find a reactive cause, you prove a cancer by showing the cells are a clone: a gene test (BCR-ABL) for myeloid cells, flow cytometry for lymphocytes.</p>
<p>Finally, very high counts of blasts are dangerous in themselves: they sludge in small vessels (leukostasis) and, when they die, spill potassium, phosphate and uric acid into the blood (tumour lysis syndrome).</p>`,
"w11-leukopenia":`<p>If too many white cells raise the question "is this cancer?", too few raise a more immediate one: "can this patient fight infection?"</p>
<p>A low white count is nearly always a low <b>neutrophil</b> count, because neutrophils are the biggest share. Neutrophils are the first responders against bacteria and fungi, so their number (the absolute neutrophil count, ANC) predicts infection risk. Under 1.5 is neutropenia; under 0.5 is severe, and that's where serious infections happen.</p>
<p>The causes make sense if you think about the life of a neutrophil. It can fail to be <b>made</b> (chemotherapy, other drugs, a damaged or infiltrated marrow, missing B12 or folate), be <b>destroyed</b> (autoimmune disease), or be <b>hidden</b> (pooled in a big spleen). A few people are simply born with a lower normal count and are perfectly healthy.</p>
<p>The one thing you must act on is <b>febrile neutropenia</b>: fever in someone with an ANC under 0.5. Without neutrophils the body can't wall off an infection or even show the usual signs of it, so a fever may be the only warning before septic shock. You stabilise, take cultures and start broad-spectrum IV antibiotics right away, then hunt for the source.</p>`,
"w11-leukemia":`<p>Leukemia is a cancer of the blood-forming cells. A single cell in the marrow picks up genetic damage and its descendants multiply without listening to the normal signals that say "enough". Two questions classify every leukemia: is it <b>acute or chronic</b>, and is it <b>myeloid or lymphoid</b>?</p>
<p><b>Acute</b> leukemias are made of blasts, cells stuck at an early stage. They pile up in the marrow and crowd out normal blood-making, so patients arrive tired (anemia), bleeding (low platelets) and infected (no working neutrophils). They can kill in weeks but some are curable with intensive chemotherapy. AML is mostly a disease of adults; ALL is the commonest cancer of childhood, and most children are now cured.</p>
<p>One AML subtype deserves special respect: acute promyelocytic leukemia (APL). Its cells set off widespread clotting and bleeding (DIC), which can kill before treatment starts. But a vitamin A derivative (ATRA) plus arsenic forces the cells to mature, and most patients are cured.</p>
<p><b>Chronic</b> leukemias are made of cells that look mature. <b>CML</b> is caused by one swapped piece of chromosome that creates an always-on enzyme (BCR-ABL); a pill that blocks it (imatinib) turned CML into a manageable condition. <b>CLL</b> is the common leukemia of older adults, usually found by accident on a blood test. It's slow, and since treating it early doesn't help, you watch and wait until it causes problems.</p>`,
"w11-pedsleuk":`<p>Childhood leukemia is one of medicine's great success stories. In the late 1960s almost every child with ALL died; now well over 80% are cured. Remarkably, the drugs barely changed. What changed was how they were combined, how carefully children were supported through treatment, and how treatment was tailored to each child's risk.</p>
<p>A child with leukemia usually looks pale and bruised, has fevers, and may limp or complain of bone pain because the marrow is packed with blasts. Most have ALL.</p>
<p>The key idea is <b>risk stratification</b>. Some features predict a good outcome (age 1 to 9, a low white count, certain chromosome changes); others predict trouble (infants, teenagers, very high counts, the Philadelphia chromosome). The strongest predictor of all is how the leukemia responds. After the first month, sensitive tests look for <b>minimal residual disease</b>, leukemia cells too few to see under a microscope. Children with none do very well; those with lots need more intense treatment.</p>
<p>Treatment runs in phases over two to three years: an intense start to get remission, more chemo to mop up resistant cells, treatment aimed at the brain (where leukemia hides behind the blood-brain barrier), and a long, gentler maintenance phase of daily pills. Newer immune therapies that point the child's own T cells at the leukemia are changing what's possible after relapse. Childhood AML is a harder disease: it needs months of inpatient treatment and has a worse outlook.</p>`,
"w11-testing":`<p>This online lab walks you through what happens when a patient's blood counts are low and the blood alone can't explain why. The answer is in the bone marrow, the factory where all blood cells are made.</p>
<p>When all three counts are low (pancytopenia), the factory might be making too little, cells might be destroyed after they leave, or a big spleen might be hoarding them. If you suspect the factory, you sample it: a needle into the back of the hip bone draws liquid marrow (aspirate) and a small core of bone and marrow (biopsy).</p>
<p>That sample goes to five tests, each answering a different question. The microscope shows what the cells look like. Flow cytometry reads the proteins on their surface to tell what type they are and whether they're one clone. Cytogenetics looks at whole chromosomes; molecular testing looks for mutations inside genes. The core biopsy shows how full the marrow is and whether it's scarred.</p>
<p>The three cases show three different marrows. In <b>aplastic anemia</b> the factory is empty but what's there is normal: it's not cancer, and it's treated by calming the immune attack or with a transplant. In <b>APL</b> the marrow is packed with one abnormal cell, the patient is bleeding from DIC, and a specific chromosome swap, t(15;17), confirms it. In <b>MDS</b> the marrow is busy but its cells are defective, so the blood counts are low anyway, and some of its genetic changes predict how it will behave.</p>`,
"w11-thrombocytosis":`<p>A high platelet count looks alarming, but the main message of this lecture is reassuring: most of the time it's the marrow reacting to something else.</p>
<p>Platelet production is driven by signals (mainly thrombopoietin and inflammatory cytokines like IL-6). Infection, inflammation, surgery, bleeding and especially <b>iron deficiency</b> all push those signals up. Losing the spleen, which normally holds about a third of the platelets, also raises the count. These are <b>secondary</b> or reactive causes, and they explain most cases, even counts over 1000.</p>
<p>Less often the problem is inside the marrow: a stem cell has a mutation that makes it overproduce platelets on its own. These are the <b>myeloproliferative neoplasms</b>, chiefly essential thrombocythemia.</p>
<p>So the approach is simple and ordered. Look for a reactive cause first (history, exam, film, ferritin). Only if none turns up do you test for MPN mutations (JAK2, CALR, MPL) and consider a marrow. The distinction matters because reactive thrombocytosis rarely causes clots, while MPN thrombocytosis causes both clots and, at very high counts, bleeding.</p>`,
"w11-mpn":`<p>The myeloproliferative neoplasms are cancers of the blood stem cell, but slow ones. Unlike acute leukemia, the cells still mature and work; there are just too many of them. Which cell line overflows gives the disease its name.</p>
<p>The four classic MPNs are CML (too many neutrophils), polycythemia vera (too many red cells), essential thrombocythemia (too many platelets) and myelofibrosis (where the marrow scars and counts eventually fall).</p>
<p>The unifying idea is a growth signal stuck in the "on" position. In CML it's the BCR-ABL fusion. In the other three it's usually a mutation in <b>JAK2</b>, the enzyme that passes on the signal from the EPO and thrombopoietin receptors. The common JAK2 V617F mutation breaks the part of the enzyme that normally keeps it off, so the cell behaves as if it's always being told to divide. Most PV patients have it; about half of ET and MF patients do, and most of the rest have CALR or MPL mutations.</p>
<p>What harms patients is the same across the group: blood clots (thick blood, overactive platelets), bleeding, and the long-term risk that the disease scars the marrow (myelofibrosis) or turns into acute leukemia. That's why treatment in PV and ET is about preventing clots: aspirin for everyone, and lowering the counts (phlebotomy or hydroxyurea) according to risk, which is mostly age 60 or more and previous thrombosis. Myelofibrosis is the most serious; only a stem cell transplant cures it, and the JAK inhibitor ruxolitinib eases symptoms.</p>`,
"w11-erythrocytosis":`<p>Red cell production is controlled by one hormone, erythropoietin (EPO), and the kidney is its thermostat. When the kidney senses low oxygen, it makes more EPO; the marrow responds with more red cells; oxygen rises and EPO falls again.</p>
<p>That loop gives you the whole approach to a high hemoglobin. If the <b>marrow itself</b> is out of control (polycythemia vera), it makes red cells without being asked. The extra red cells carry plenty of oxygen, so the kidney turns EPO <b>down</b>. If instead something is <b>telling a normal marrow</b> to make more (low oxygen from lung disease, sleep apnea, smoking or altitude; a tumour that secretes EPO; testosterone), EPO is <b>normal or high</b>.</p>
<p>So you measure EPO and test for the JAK2 mutation. Low EPO with JAK2 is PV. Normal or high EPO sends you looking for the secondary cause with lung tests, an echocardiogram, a sleep study and sometimes a CT.</p>
<p>The distinction changes treatment. PV is a clotting disease: everyone gets low-dose aspirin, the hematocrit is kept under 0.45 by phlebotomy, and older patients or those who've had a clot get hydroxyurea. In secondary erythrocytosis you treat the cause, and you're cautious about removing blood, because the extra red cells may be the body's sensible answer to low oxygen.</p>`
});

/* ============ WEEK 12 — LEARN IT FIRST ============ */
Object.assign(BK.story,{
"w12-lad":`<p>Lymph nodes are the immune system's checkpoints. Every region of the body drains its lymph through a set of nodes, and when those nodes meet an infection they swell as lymphocytes multiply. So almost every enlarged node is a node doing its job. In primary care, more than 98% of them are benign.</p>
<p>That gives you the mental model: an enlarged node is a clue pointing back to the area it drains, or to something affecting the whole body. A tender node in the neck after a sore throat points to the throat. Nodes in many regions point to something systemic, like a virus, an autoimmune disease or a lymphoma. A node above the collarbone drains the chest and abdomen, where cancers hide, so it is always taken seriously.</p>
<p>The history and exam sort the benign from the worrying. You ask about time course, infections, medications and the B symptoms (fever, night sweats, weight loss). You feel the node: soft, tender and mobile sounds reactive; hard, rubbery, fixed or matted sounds malignant.</p>
<p>Then you follow a simple path. Likely benign? Watch for two weeks; most go away. Still there after 4–6 weeks or after antibiotics? Broaden the tests. Red flags? Image and biopsy. And when you biopsy, you send the tissue to pathology, flow cytometry and microbiology all at once, because the lecture's case shows that a "lymphoma-looking" node can turn out to be tuberculosis.</p>`,
"w12-mediastinal":`<p>The mediastinum is the crowded space in the middle of the chest, between the lungs. It's split into front, middle and back compartments, and each compartment holds different organs. So the first question with a mediastinal mass is simply where it sits, because that tells you what it can be made of.</p>
<p>Most exam questions are about the <b>anterior</b> compartment, and the list is the "5 Ts": thymoma, "terrible" lymphoma, teratoma and other germ cell tumours, thyroid (a goitre that has slipped down), and the thoracic aorta. Age reorders that list: in young adults it's usually lymphoma, and over 40 it's usually thymoma. How fast symptoms came on helps too: days suggests an aggressive lymphoblastic lymphoma or germ cell tumour, years suggests a slow thymoma.</p>
<p>The danger with a big anterior mass is what it squeezes. Press on the superior vena cava and blood backs up into the head and arms: a swollen face and neck, and swollen veins on the chest. Press on the airway and the patient becomes breathless, especially lying flat. Press on the sympathetic chain and you get Horner syndrome.</p>
<p>Work-up follows: tumour markers (AFP and β-hCG for germ cell tumours, LDH for lymphoma), CT with contrast, PET if lymphoma is likely, and tissue taken in the least invasive way possible, often from a node in the neck. The classic answer is a young woman with nodular sclerosis Hodgkin lymphoma.</p>`,
"w12-lymphclass":`<p>"Lymphoma" isn't one disease; it's dozens of cancers of lymphocytes. Pathologists name them by asking a few questions. Is it a B cell, a T cell or an NK cell? Is it a mature cell or an immature "blast"? Are the cells small or large? Do they still form follicles, or have they wiped out the node in a diffuse sheet? Does it carry a known chromosome translocation? Each name is the answer to those questions.</p>
<p>The first split is Hodgkin vs everything else. Hodgkin lymphoma is strange: the cancer cells (Reed-Sternberg cells, which look like owl eyes) are only a tiny fraction of the node. The rest is a crowd of normal inflammatory cells the cancer has attracted. Because the malignant cells are so few, and because they don't display antibody light chains, flow cytometry looks normal. You need tissue under the microscope.</p>
<p>Non-Hodgkin lymphomas are the opposite: the node is full of one clone. That's the key to proving malignancy. Normal B cells are a mix, some carrying kappa light chains and some lambda. A lymphoma is one cell copied many times, so every cell carries the same light chain. Flow cytometry sees that instantly.</p>
<p>So diagnosis depends on getting enough tissue, ideally a whole node (excisional biopsy), so the pathologist can see the architecture and run the extra tests: immunohistochemistry to see which cells carry which markers, flow cytometry to prove clonality, and FISH to find a specific translocation.</p>`,
"w12-lymphoma":`<p>Once a biopsy says "lymphoma", the clinician asks three questions: what type, how far has it spread, and is it curable?</p>
<p>The <b>type</b> matters most, because lymphomas behave completely differently. Hodgkin lymphoma hits young adults, usually starts in the neck and creeps node to node in a predictable order; it's curable. Diffuse large B-cell lymphoma is aggressive and grows fast, but it's also curable because fast-dividing cells are very sensitive to chemo. Follicular lymphoma grows slowly in older people, often causes no symptoms, and can't be cured; treating it early doesn't help, so you watch and wait.</p>
<p>The <b>spread</b> (stage) comes from a PET/CT scan, which lights up tumour because it burns glucose fast. The Ann Arbor system uses the diaphragm as the dividing line: one region (I), several on one side (II), both sides (III), or organs involved (IV). Add "B" if the patient has fevers, sweats or weight loss.</p>
<p>Each lymphoma also has a <b>risk score</b> built from simple things like age, LDH, stage and fitness. These scores help predict outcome and, for early Hodgkin, decide how much treatment to give.</p>
<p>Treatment then follows the type: ABVD chemo plus a little radiation for early Hodgkin, CHOP-R chemo for DLBCL, and watchful waiting for an asymptomatic follicular lymphoma. Rituximab, an antibody against the B-cell marker CD20, is added to chemo for most B-cell lymphomas.</p>`,
"w12-myeloma":`<p>Plasma cells are the antibody factories of the immune system. Normally you have many different plasma cells making many different antibodies. In myeloma, one plasma cell goes wrong and copies itself until the marrow is full of identical cells, all making the same antibody. That single antibody shows up on a blood test as a sharp spike: the M-protein.</p>
<p>Almost everything about myeloma comes from three things the clone does. It <b>crowds the marrow</b>, so the patient becomes anemic. It <b>switches on osteoclasts</b>, the bone-eating cells, so bones develop holes, break, and leak calcium into the blood. And the flood of antibody pieces (light chains) <b>damages the kidneys</b>. That's CRAB: calcium, renal, anemia, bone.</p>
<p>The disease develops in stages. Many older people have a small M-protein and no damage at all: that's MGUS, which only becomes myeloma in about 1% a year. A bigger clone (10% or more of the marrow) without damage is smoldering myeloma. Only when CRAB damage appears is it myeloma that needs treatment. So the exam skill is to look at the numbers and place the patient on that ladder.</p>
<p>Investigations prove the clone (protein electrophoresis, free light chains, bone marrow) and look for damage (blood count, creatinine, calcium, bone imaging). Prognosis comes from two simple blood tests, β2-microglobulin and albumin, refined with genetic testing and LDH. Supportive care handles the damage: fluids and bisphosphonates for high calcium, bone protection, transfusion, and urgent radiation or surgery if a collapsing vertebra presses on the spinal cord.</p>`,
"w12-chemo":`<p>There are two ways a drug can kill a cancer cell. It can attack something every dividing cell needs, or something only the cancer has.</p>
<p><b>Classic chemotherapy</b> does the first. It damages DNA or jams the machinery of cell division, so it kills any cell that's dividing. Cancer cells divide a lot, but so do hair follicles, the lining of the mouth and gut, and the marrow making neutrophils. That's why chemo causes hair loss, mouth sores and infections. There are five classes (alkylating agents, antimetabolites, anti-tumour antibiotics, topoisomerase inhibitors and microtubule drugs), and a good regimen like CHOP combines drugs from different classes so they attack in different ways, without doubling up the same side effect.</p>
<p><b>Targeted drugs</b> do the second. Monoclonal antibodies recognise a marker on the cancer cell's surface and flag it for the immune system to destroy: rituximab sees CD20 on B cells, daratumumab sees CD38 on myeloma cells. Small-molecule drugs slip inside the cell and block the one broken protein driving it: imatinib switches off the BCR-ABL kinase that causes CML, and ATRA releases the maturation block in acute promyelocytic leukemia.</p>
<p><b>Immunotherapy</b> takes the brakes off the patient's own immune system (checkpoint inhibitors) or re-engineers their T cells to hunt the cancer (CAR-T). Its side effects are the immune system attacking normal organs.</p>
<p>For the exam, learn each targeted drug as a pair: target and disease, plus one signature toxicity.</p>`,
"w12-radonc":`<p>Radiation therapy is a beam of high-energy X-rays aimed at a tumour. It works by breaking DNA, either directly or by splitting water molecules into free radicals that then attack the DNA. A cell with badly broken DNA dies when it tries to divide.</p>
<p>The catch is that radiation also hits normal tissue in its path. The trick that makes it work is <b>fractionation</b>: instead of one huge dose, you give small daily doses over weeks. Between doses, normal cells repair themselves and regrow; cancer cells are worse at both. Meanwhile, tumour cells shuffle into the radiation-sensitive phase of the cell cycle and oxygen-starved tumour cells get reoxygenated, making them easier to kill. Those are the 4 Rs: repair, repopulation, redistribution and reoxygenation.</p>
<p>Radiation is used to cure (alone or after surgery or chemo) and to relieve symptoms: bone pain, a spinal cord being squeezed by a tumour, a blocked vena cava or airway. Its side effects stay mostly within the area treated.</p>
<p>Hodgkin lymphoma shows both sides of radiation. It's so sensitive that radiation alone used to cure most early cases, but the patients were young, and decades later many developed heart disease and second cancers (breast, lung) in the old large fields. So modern treatment uses chemo first, then smaller, lower-dose radiation, aimed precisely with modern techniques.</p>`
});

// Week 9 · glossary
BK.gloss.push(...[
["Hematopoiesis","Production of all blood cells from stem cells; in adults it happens in the bone marrow.",["haematopoiesis","hemopoiesis"]],
["Extramedullary hematopoiesis","Blood cell production outside the marrow (liver, spleen), seen when the marrow fails or is overwhelmed.",["EMH"]],
["Hematopoietic stem cell","Self-renewing marrow cell that can give rise to every blood cell line; marked by CD34.",["HSC","stem cell"]],
["CD34","Surface marker of hematopoietic stem and progenitor cells, used to count and collect them.",[]],
["Common myeloid progenitor","Committed progenitor that makes red cells, platelets, granulocytes and monocytes.",["CMP","myeloid progenitor"]],
["Common lymphoid progenitor","Committed progenitor that makes B cells, T cells and NK cells.",["CLP","lymphoid progenitor"]],
["Erythropoietin","Hormone made by the kidney in response to low oxygen; drives red cell production. Also given as a drug.",["EPO"]],
["Thrombopoietin","Hormone made mainly by the liver that drives megakaryocyte and platelet production.",["TPO"]],
["G-CSF","Granulocyte colony-stimulating factor; drives neutrophil production. Filgrastim is the drug form.",["filgrastim","granulocyte colony-stimulating factor"]],
["Stroma","Supporting marrow tissue (fibroblasts, fat, vessels, matrix) that forms the niche where blood cells grow.",["marrow stroma"]],
["Pronormoblast","Earliest recognisable red cell precursor in the marrow.",["proerythroblast"]],
["Normoblast","Nucleated red cell precursor; normally found only in the marrow.",["nucleated red cell","erythroblast","NRBC"]],
["Reticulocyte","Young red cell that has just lost its nucleus; still has RNA. A raised count means the marrow is responding.",["retic","retics"]],
["Megakaryocyte","Large marrow cell whose cytoplasm fragments into platelets.",["megakaryocytes"]],
["Blast","Immature precursor cell; normally a small fraction of marrow cells and absent from the blood.",["blasts","myeloblast"]],
["Bone marrow aspirate","Liquid marrow drawn by needle for smears (cell morphology), flow cytometry and cytogenetics.",["marrow aspirate","aspirate"]],
["Bone marrow biopsy","Solid core of marrow showing cellularity and architecture.",["core biopsy","trephine biopsy","marrow biopsy"]],
["Cellularity","Proportion of marrow space filled by blood-forming cells rather than fat; falls with age.",[]],
["Flow cytometry","Lab method that identifies cells by surface markers using lasers; counts blasts and clonal cells.",["flow"]],
["Cytogenetics","Study of chromosomes in cells; shows clonal changes and gives prognosis in marrow cancers.",["karyotype"]],
["Complete blood count","Automated blood test reporting white cells, red cells, hemoglobin, hematocrit, red cell indices and platelets.",["CBC","CBC with differential","CBC+diff"]],
["White cell differential","Breakdown of white cells into neutrophils, lymphocytes, monocytes, eosinophils and basophils.",["differential","diff"]],
["Reference range","Lab interval covering the mean ± 2 SD of healthy people (95%); differs by lab, age and sex.",["normal range"]],
["Coulter principle","Cells passing through a small charged aperture each cause a resistance pulse proportional to their volume.",["Coulter counter","electrical impedance"]],
["Hematocrit","Fraction of blood volume made up of red cells.",["Hct","packed cell volume","PCV"]],
["Mean cell volume","Average red cell size in femtolitres; sorts anemia into micro-, normo- and macrocytic.",["MCV","mean corpuscular volume"]],
["Red cell distribution width","Measure of the spread of red cell sizes; high in iron deficiency and mixed populations.",["RDW"]],
["Mean platelet volume","Average platelet size reported on the CBC.",["MPV"]],
["Anemia","Hemoglobin below the reference range for age and sex (LHSC: <135 g/L men, <115 g/L women).",["anaemia"]],
["Microcytic anemia","Anemia with small red cells (low MCV): iron deficiency, thalassemia, sideroblastic anemia, lead, some chronic inflammation.",["microcytosis"]],
["Normocytic anemia","Anemia with normal-sized red cells: bleeding, hemolysis, marrow failure, inflammation, kidney disease.",[]],
["Macrocytic anemia","Anemia with large red cells (high MCV): B12/folate deficiency, alcohol, liver disease, hypothyroidism, reticulocytosis, MDS.",["macrocytosis"]],
["Pancytopenia","Low red cells, white cells and platelets together.",[]],
["Anisocytosis","Variation in red cell size on the film.",[]],
["Poikilocytosis","Variation in red cell shape on the film.",["poikilocytes"]],
["Central pallor","Pale centre of a normal biconcave red cell, about one third of its diameter.",[]],
["Hypochromia","Red cells with enlarged central pallor because they contain little hemoglobin.",["hypochromic"]],
["Spherocyte","Small dense red cell with no central pallor; hereditary spherocytosis or warm autoimmune hemolysis.",["spherocytes","microspherocyte"]],
["Schistocyte","Fragmented red cell (helmet, triangle) from damage in small vessels or by a valve.",["schistocytes","fragmented red cell","helmet cell"]],
["Bite cell","Red cell with a bite-shaped piece removed by the spleen after oxidant damage; G6PD deficiency.",["bite cells","degmacyte"]],
["Heinz body","Clump of denatured hemoglobin inside a red cell, seen with special stain after oxidant injury.",["Heinz bodies"]],
["Target cell","Red cell with a dense centre in its pallor, like a bullseye; liver disease, thalassemia, hyposplenism.",["target cells","codocyte"]],
["Acanthocyte","Red cell with irregular spiky projections and no central pallor; liver disease, hyposplenism.",["acanthocytes","spur cell"]],
["Elliptocyte","Elongated oval red cell; hereditary elliptocytosis or severe iron deficiency.",["elliptocytes","pencil cell"]],
["Teardrop cell","Red cell drawn out to a tail; myelofibrosis or marrow infiltration.",["teardrop cells","dacrocyte"]],
["Sickle cell","Elongated red cell with pointed ends from polymerised HbS.",["sickle cells","drepanocyte"]],
["Rouleaux","Red cells stacked like coins because of high plasma protein (inflammation, myeloma).",[]],
["Agglutination","Irregular clumping of red cells by IgM antibodies, as in cold agglutinin disease.",["red cell agglutination"]],
["Ferritin","Iron storage protein; a low serum level means iron deficiency (<30 µg/L), but it rises with inflammation.",["serum ferritin"]],
["Transferrin","Plasma protein that carries iron to the marrow.",[]],
["Total iron binding capacity","Measure of transferrin available to bind iron; high in iron deficiency, low in inflammation.",["TIBC"]],
["Transferrin saturation","Percentage of transferrin carrying iron; low in iron deficiency.",["TSAT","iron saturation"]],
["Hepcidin","Liver hormone that blocks iron absorption and release by degrading ferroportin; rises with inflammation.",[]],
["Ferroportin","The only cell iron exporter, on gut cells and macrophages; target of hepcidin.",[]],
["DMT1","Divalent metal transporter 1; carries ferrous iron into duodenal cells.",["divalent metal transporter"]],
["Iron deficiency anemia","Microcytic anemia from too little iron, usually from blood loss.",["IDA"]],
["Anemia of chronic inflammation","Anemia of illness where hepcidin traps iron in stores; ferritin normal or high.",["ACI","anemia of chronic disease","ACD","anemia of inflammation"]],
["Pica","Craving for non-food items (ice, clay, starch), a symptom of iron deficiency.",["pagophagia"]],
["Sideroblastic anemia","Anemia from a defect in heme synthesis with iron trapped in mitochondria around the nucleus.",[]],
["Ring sideroblast","Erythroid precursor with an iron-stained ring of mitochondria around its nucleus.",["ring sideroblasts"]],
["Basophilic stippling","Fine blue dots in red cells from clumped ribosomes; seen in lead poisoning and thalassemia.",["stippling"]],
["Thalassemia","Inherited reduced production of α or β globin chains, causing microcytosis.",["thalassaemia"]],
["HbA2","Minor adult hemoglobin (α2δ2); raised in β-thalassemia trait.",["hemoglobin A2"]],
["HbF","Fetal hemoglobin (α2γ2); high in infancy and raised by hydroxyurea.",["fetal hemoglobin"]],
["HbH","Hemoglobin of four β chains (β4), formed when three α genes are lost.",["hemoglobin H","HbH disease"]],
["Hb Barts","Hemoglobin of four γ chains (γ4), seen when all four α genes are lost (hydrops fetalis).",["hemoglobin Barts"]],
["HbS","Sickle hemoglobin from glutamate to valine at position 6 of β-globin.",["sickle hemoglobin"]],
["HbC","Hemoglobin variant with glutamate replaced by lysine at position 6 of β-globin.",["hemoglobin C"]],
["Hemoglobin electrophoresis","Test separating hemoglobin types by charge to diagnose hemoglobinopathies; HPLC is the modern equivalent.",["HPLC","electrophoresis"]],
["Sickle cell trait","Carrier state (HbAS), with more HbA than HbS; usually healthy.",["HbAS"]],
["Vaso-occlusive crisis","Painful episode from sickled cells blocking small vessels.",["VOC","pain crisis","sickle crisis"]],
["Acute chest syndrome","Sickle complication with new lung infiltrate, chest pain, fever or hypoxia.",["ACS"]],
["Dactylitis","Painful swelling of the hands and feet in infants with sickle cell disease.",["hand-foot syndrome"]],
["Splenic sequestration","Sudden pooling of blood in the spleen in sickle cell disease, causing severe anemia.",[]],
["Transcranial Doppler","Ultrasound of brain arteries used to find children with sickle cell disease at high stroke risk.",["TCD"]],
["Hydroxyurea","Oral drug that raises HbF; reduces sickle crises. Can cause macrocytosis.",["hydroxycarbamide"]],
["Megaloblast","Large erythroid precursor whose nucleus matures more slowly than its cytoplasm, from impaired DNA synthesis.",["megaloblastic"]],
["Hypersegmented neutrophil","Neutrophil with too many nuclear lobes; a sign of megaloblastic anemia.",["hypersegmented neutrophils"]],
["Intrinsic factor","Protein from gastric parietal cells needed to absorb B12 in the terminal ileum.",["IF"]],
["Pernicious anemia","Autoimmune loss of intrinsic factor causing B12 deficiency.",[]],
["Methylmalonic acid","Metabolite that rises in B12 deficiency but not folate deficiency.",["MMA"]],
["Homocysteine","Amino acid that rises in both B12 and folate deficiency.",[]],
["Cobalamin","Vitamin B12.",["vitamin B12","B12","cyanocobalamin"]],
["Folate","Vitamin B9, needed for DNA synthesis; found in leafy greens and used up quickly.",["folic acid","vitamin B9"]],
["Hemolysis","Premature destruction of red cells.",["hemolytic anemia"]],
["Haptoglobin","Plasma protein that binds free hemoglobin; low in hemolysis.",[]],
["Lactate dehydrogenase","Intracellular enzyme released from broken cells; high in hemolysis and ineffective erythropoiesis.",["LDH"]],
["Unconjugated bilirubin","Bilirubin from heme breakdown before liver processing; raised in hemolysis.",["indirect bilirubin"]],
["Direct antiglobulin test","Test for antibody or complement on the patient's red cells; positive in immune hemolysis.",["DAT","Coombs test","direct Coombs"]],
["Autoimmune hemolytic anemia","Hemolysis from antibodies against one's own red cells; warm (IgG) or cold (IgM).",["AIHA","warm AIHA"]],
["Cold agglutinin disease","Cold-type autoimmune hemolysis from IgM that binds red cells in the cold.",["cold AIHA","cold agglutinins"]],
["G6PD deficiency","X-linked enzyme defect leaving red cells unable to resist oxidant stress.",["glucose-6-phosphate dehydrogenase deficiency","G6PD"]],
["Hereditary spherocytosis","Inherited membrane skeleton defect (spectrin, ankyrin, band 3) making red cells spherical and fragile.",["HS"]],
["Spectrin","Main protein of the red cell membrane skeleton.",[]],
["Microangiopathic hemolytic anemia","Hemolysis with schistocytes from damage in small vessels (DIC, TTP, HUS).",["MAHA"]],
["Paroxysmal nocturnal hemoglobinuria","Acquired PIGA mutation leaving cells without CD55/CD59, causing complement hemolysis and thrombosis.",["PNH"]],
["CD55 and CD59","GPI-anchored proteins that protect cells from complement; absent in PNH.",["CD59","CD55"]],
["Aplastic anemia","Marrow failure with pancytopenia and an empty, fatty marrow.",[]],
["Pure red cell aplasia","Failure of red cell production alone with very low reticulocytes and absent erythroid precursors.",["PRCA"]],
["Diamond-Blackfan anemia","Congenital pure red cell aplasia.",[]],
["Antithymocyte globulin","Immunosuppressive antibody therapy used for aplastic anemia.",["ATG"]],
["Myelophthisis","Marrow replaced by tumour, fibrosis or granulomas, with teardrop cells and a leucoerythroblastic film.",["myelophthisic anemia","marrow infiltration"]],
["Leucoerythroblastic film","Immature white cells and nucleated red cells in the blood, from marrow infiltration.",["leukoerythroblastic"]],
["Myelofibrosis","Marrow scarring, a cause of teardrop cells and extramedullary hematopoiesis.",[]],
["Myelodysplastic syndrome","Clonal stem cell malignancy with ineffective hematopoiesis, cytopenias and risk of AML.",["MDS","myelodysplasia"]],
["Ineffective hematopoiesis","Blood cells that die in the marrow before release, so counts fall despite a busy marrow.",["ineffective erythropoiesis"]],
["Dysplasia","Abnormal cell appearance in the marrow, the hallmark of MDS.",["dysplastic"]],
["Pseudo-Pelger-Huët cell","Bilobed, often hypogranular neutrophil typical of MDS.",["pseudo-Pelger"]],
["IPSS","International Prognostic Scoring System for MDS: marrow blasts, cytogenetics, number of cytopenias.",["International Prognostic Scoring System"]],
["del(5q)","Deletion of the long arm of chromosome 5; an MDS subtype with good prognosis that responds to lenalidomide.",["5q minus","5q- syndrome"]],
["Lenalidomide","Oral drug used for MDS with isolated del(5q).",["Revlimid"]],
["Hypomethylating agent","Drug class (azacitidine, decitabine) used in higher-risk MDS.",["azacitidine","decitabine","epigenetic therapy"]],
["Iron chelation","Drug removal of excess iron from transfusions (deferoxamine, deferasirox).",["chelation","deferoxamine","deferasirox","Desferal","Exjade"]],
["Transfusional iron overload","Iron build-up from repeated red cell transfusions damaging liver, heart and endocrine glands.",["iron overload","hemosiderosis"]],
["Erythropoiesis-stimulating agent","Synthetic erythropoietin drug used for anemia of kidney disease and some MDS.",["ESA","epoetin","darbepoetin"]],
["Elemental iron","The actual iron content of an iron salt tablet, which varies between preparations.",[]],
["Heme iron","Iron in meat, absorbed intact and better than non-heme iron.",["heme iron polypeptide"]]
]);

/* ============ WEEK 10 — GLOSSARY ============ */
BK.gloss.push(...[
["primary hemostasis","Formation of the platelet plug: adhesion, activation and aggregation of platelets at a site of vessel injury.",[]],
["secondary hemostasis","Formation of a fibrin clot by the coagulation cascade, started by tissue factor and driven by thrombin.",[]],
["von Willebrand factor","Large plasma protein that tethers platelets to exposed collagen (via GP Ib) and carries and protects factor VIII.",["vWF","VWF"]],
["GP Ib/IX/V","Platelet surface receptor that binds collagen-bound vWF during adhesion; absent in Bernard-Soulier syndrome.",["GP Ib","glycoprotein Ib"]],
["GP IIb/IIIa","Platelet integrin that binds fibrinogen (and vWF) to link platelets during aggregation; target of abciximab, defective in Glanzmann thrombasthenia.",["glycoprotein IIb/IIIa","integrin αIIbβ3"]],
["thromboxane A2","Platelet product of arachidonic acid via cyclooxygenase; causes aggregation and vasoconstriction. Blocked by aspirin.",["TxA2"]],
["prostacyclin","Endothelial prostaglandin that dilates vessels and inhibits platelet aggregation.",["PGI2"]],
["P2Y12","Platelet ADP receptor; blocked by clopidogrel.",["ADP receptor"]],
["alpha granules","Platelet granules containing fibrinogen, vWF, factors V, VIII, XI, XIII, HMWK and PAI-1; absent in gray platelet syndrome.",["α-granules"]],
["dense granules","Platelet granules containing ADP, ATP, calcium, serotonin, histamine and epinephrine.",["delta granules","δ-granules"]],
["phosphatidylserine","Negatively charged membrane phospholipid flipped to the outer surface of activated platelets, where coagulation complexes assemble.",[]],
["Glanzmann thrombasthenia","Inherited lack or dysfunction of GP IIb/IIIa, so platelets can't aggregate; mucocutaneous bleeding.",[]],
["Bernard-Soulier syndrome","Inherited defect of GP Ib/IX/V, so platelets can't adhere to vWF; mucocutaneous bleeding.",[]],
["tissue factor","Membrane protein exposed at vessel injury that binds factor VIIa and starts the extrinsic pathway.",["TF"]],
["extrinsic pathway","Tissue factor + factor VIIa activating factor X; measured by the PT/INR.",[]],
["intrinsic pathway","Contact factors XII, XI, then IX and VIII activating factor X; measured by the aPTT.",[]],
["common pathway","Factors X, V, prothrombin (II) and fibrinogen (I), leading from Xa to fibrin.",[]],
["prothrombinase","Complex of factor Xa and Va on phospholipid with calcium that converts prothrombin to thrombin.",[]],
["thrombin","Activated factor II; converts fibrinogen to fibrin and activates platelets, V, VIII, XI and XIII.",["factor IIa"]],
["factor XIII","Transglutaminase that cross-links fibrin; deficiency causes bleeding with a normal PT and aPTT.",["FXIII","fibrin stabilising factor"]],
["vitamin K–dependent factors","Factors II, VII, IX, X and proteins C and S, which need vitamin K for gamma-carboxylation.",[]],
["cell-based model of coagulation","Initiation by TF–VIIa, amplification by thrombin activating platelets and cofactors, and propagation by IXa–VIIIa on platelets; explains why hemophilia causes bleeding.",[]],
["TFPI","Tissue factor pathway inhibitor; shuts off the TF–VIIa complex.",["tissue factor pathway inhibitor"]],
["antithrombin","Natural anticoagulant that inhibits thrombin and Xa (and IXa, XIa, XIIa); accelerated by heparin.",["ATIII","antithrombin III"]],
["protein C","Vitamin K–dependent anticoagulant activated by thrombin–thrombomodulin; with protein S it inactivates Va and VIIIa.",["activated protein C"]],
["thrombomodulin","Endothelial receptor that binds thrombin and turns it into an activator of protein C.",[]],
["plasmin","Enzyme that breaks down fibrin; formed from plasminogen by tPA or uPA.",[]],
["tPA","Tissue plasminogen activator; converts plasminogen to plasmin on fibrin. Used as a thrombolytic drug.",["tissue plasminogen activator"]],
["PAI-1","Plasminogen activator inhibitor-1; inhibits tPA.",["plasminogen activator inhibitor"]],
["α2-antiplasmin","Inhibitor of plasmin.",["alpha-2 antiplasmin"]],
["D-dimer","Breakdown product of cross-linked fibrin; a negative result helps exclude VTE, a positive one is non-specific.",[]],
["tranexamic acid","Antifibrinolytic that blocks plasminogen binding to fibrin; used in massive and mucosal bleeding.",["TXA"]],
["PT/INR","Prothrombin time and its standardised ratio; tests factor VII and the common pathway; monitors warfarin.",["INR","prothrombin time"]],
["aPTT","Activated partial thromboplastin time; tests XII, XI, IX, VIII and the common pathway; monitors UFH.",["PTT","activated partial thromboplastin time"]],
["thrombin time","Test of fibrinogen-to-fibrin conversion after adding thrombin to plasma.",["TT"]],
["mixing study","Patient plasma mixed 1:1 with normal plasma; correction means factor deficiency, no correction means an inhibitor.",[]],
["lupus anticoagulant","Antiphospholipid antibody that prolongs the aPTT in vitro but causes thrombosis, not bleeding.",[]],
["ISTH-BAT","International bleeding assessment tool; adult score <6 is normal and essentially rules out a mild bleeding disorder.",["bleeding assessment tool","BAT"]],
["petechiae","Pinpoint (<2 mm) non-blanching skin bleeds, typical of low platelets.",[]],
["wet purpura","Blood blisters on mucosa; a sinister sign of severe thrombocytopenia linked to intracranial bleeding.",[]],
["acquired hemophilia A","Autoantibody against factor VIII in someone with no prior bleeding disorder; isolated long PTT not corrected by mixing.",["AHA"]],
["Bethesda assay","Test that measures the strength of a factor VIII inhibitor in Bethesda units.",["Bethesda units"]],
["bypassing agents","Products that make thrombin without factor VIII, used with inhibitors: recombinant FVIIa and FEIBA.",["FEIBA","rFVIIa"]],
["hemophilia A","X-linked deficiency of factor VIII causing joint and muscle bleeds.",[]],
["hemophilia B","X-linked deficiency of factor IX.",["Christmas disease"]],
["hemarthrosis","Bleeding into a joint; the hallmark of severe hemophilia.",[]],
["emicizumab","Bispecific antibody that bridges IXa and X, replacing factor VIII's function; used as hemophilia A prophylaxis.",[]],
["von Willebrand disease","Most common inherited bleeding disorder; low or abnormal vWF causing mucocutaneous bleeding.",["VWD"]],
["ristocetin cofactor activity","Functional assay of vWF's ability to bind platelets.",["RiCof","vWF activity"]],
["DDAVP","Desmopressin; releases stored vWF and factor VIII. Used in mild hemophilia A, type 1 VWD and platelet dysfunction.",["desmopressin"]],
["hemorrhagic disease of the newborn","Bleeding from vitamin K deficiency in infants; early, classic (days 2–7) or late; prevented by vitamin K at birth.",["HDN","vitamin K deficiency bleeding"]],
["developmental hemostasis","Physiological immaturity of coagulation in infants: lower factor levels and longer PT/aPTT for about 6 months.",[]],
["contact factors","Factor XII, prekallikrein and HMWK; deficiency prolongs the aPTT without causing bleeding.",[]],
["thrombocytopenia","Platelet count below the reference range (about 150 × 10⁹/L).",[]],
["pseudothrombocytopenia","Falsely low platelet count from EDTA-dependent clumping in the tube; repeat in citrate.",[]],
["ITP","Immune thrombocytopenia: antibody-mediated platelet destruction and impaired production; isolated low count, diagnosis of exclusion.",["immune thrombocytopenia"]],
["thrombopoietin","Liver-made hormone driving megakaryocyte and platelet production.",["TPO"]],
["TPO receptor agonists","Drugs that stimulate platelet production (romiplostim, eltrombopag); used in ITP.",["romiplostim","eltrombopag"]],
["IVIg","Intravenous immunoglobulin pooled from many donors; a temporary treatment for ITP.",["intravenous immunoglobulin"]],
["thrombotic microangiopathy","Microvascular clotting causing thrombocytopenia and hemolytic anemia with schistocytes (TTP, HUS, DIC).",["TMA","MAHA"]],
["schistocytes","Fragmented red cells sheared in small clotted vessels.",[]],
["TTP","Thrombotic thrombocytopenic purpura: severe ADAMTS-13 deficiency allowing ultra-large vWF to form platelet clots; treated with plasma exchange.",["thrombotic thrombocytopenic purpura"]],
["ADAMTS-13","Plasma enzyme that cleaves ultra-large vWF multimers; deficient in TTP.",[]],
["HUS","Hemolytic uremic syndrome: Shiga toxin damages kidney endothelium, causing thrombocytopenia, hemolysis and kidney injury.",["hemolytic uremic syndrome"]],
["DIC","Disseminated intravascular coagulation: systemic coagulation activation consuming platelets and factors, causing bleeding and thrombosis.",["disseminated intravascular coagulation"]],
["HIT","Heparin-induced thrombocytopenia: antibodies to heparin–PF4 activate platelets, causing a falling count and thrombosis.",["heparin-induced thrombocytopenia"]],
["platelet factor 4","Platelet protein that complexes with heparin to form the HIT antigen.",["PF4"]],
["4T score","Clinical probability score for HIT: thrombocytopenia, timing, thrombosis, other causes.",["4Ts"]],
["serotonin release assay","Functional HIT test that is both sensitive and specific.",["SRA"]],
["packed red blood cells","Red cell unit (~300 mL) stored at 4 °C up to 42 days; one unit raises Hb about 10 g/L.",["PRBC","red cell unit"]],
["frozen plasma","Plasma containing all coagulation factors, stored at −18 °C up to 1 year.",["FFP","fresh frozen plasma","FP"]],
["cryoprecipitate","Plasma fraction rich in fibrinogen, factor VIII, factor XIII and vWF.",["cryo"]],
["prothrombin complex concentrate","Concentrate of factors II, VII, IX and X used for urgent warfarin reversal.",["PCC","Octaplex","Beriplex"]],
["antibody screen","Test of patient plasma for antibodies against red cell antigens, formed after transfusion or pregnancy.",[]],
["crossmatch","Test that the recipient's plasma doesn't agglutinate the donor's red cells.",[]],
["massive transfusion protocol","Rapid release of red cells, plasma and platelets for massive bleeding, guided by a fixed protocol or by lab tests.",["MTP"]],
["TRALI","Transfusion-related acute lung injury; acute dyspnea and hypoxemia after transfusion.",[]],
["TACO","Transfusion-associated circulatory overload.",[]],
["ROTEM/TEG","Point-of-care viscoelastic tests of whole-blood clotting used to guide transfusion.",["ROTEM","TEG","thromboelastography"]],
["Virchow's triad","Stasis, vessel wall injury and hypercoagulability: the three drivers of thrombosis.",[]],
["venous thromboembolism","Deep vein thrombosis and pulmonary embolism.",["VTE"]],
["proximal DVT","Deep vein thrombosis in the popliteal vein or higher; the clinically important kind.",[]],
["Wells score","Clinical pre-test probability score for DVT (likely >1) or PE (likely >4).",["Wells criteria"]],
["compression ultrasound","First imaging test for DVT; a vein that won't compress contains clot.",["CUS"]],
["CTPA","CT pulmonary angiogram; first imaging test for most suspected PE.",["CT pulmonary angiogram"]],
["V/Q scan","Ventilation–perfusion lung scan; mismatched perfusion defects suggest PE.",["ventilation-perfusion scan"]],
["post-thrombotic syndrome","Chronic leg pain, swelling and skin changes after DVT.",[]],
["factor V Leiden","Inherited factor V variant resistant to activated protein C; a common, weak thrombophilia.",["FVL"]],
["prothrombin gene mutation","Inherited variant raising prothrombin levels; a weak thrombophilia.",["prothrombin G20210A"]],
["antiphospholipid antibodies","Acquired antibodies (including lupus anticoagulant) causing arterial and venous thrombosis.",["APLA"]],
["unfractionated heparin","Long-chain heparin that inhibits thrombin and Xa via antithrombin; IV, aPTT-monitored, reversed by protamine.",["UFH"]],
["low molecular weight heparin","Short-chain heparin acting mainly on Xa; SC, no routine monitoring, renally cleared.",["LMWH","dalteparin","tinzaparin","enoxaparin"]],
["protamine","Positively charged protein that neutralises heparin; fully reverses UFH, partly LMWH.",["protamine sulfate"]],
["anti-Xa level","Assay of heparin (or Xa inhibitor) activity; used to monitor LMWH in pregnancy or renal failure.",[]],
["warfarin","Vitamin K antagonist that blocks VKORC1, lowering II, VII, IX, X, C and S.",["VKA","vitamin K antagonist"]],
["VKORC1","Vitamin K epoxide reductase; the enzyme warfarin inhibits.",["vitamin K epoxide reductase"]],
["DOAC","Direct oral anticoagulant: rivaroxaban, apixaban, edoxaban (anti-Xa) or dabigatran (anti-thrombin).",["direct oral anticoagulant","NOAC"]],
["P-glycoprotein","Drug efflux pump; inhibitors raise and inducers lower DOAC levels.",["P-gp"]],
["idarucizumab","Antibody fragment that reverses dabigatran.",[]],
["andexanet alfa","Decoy Xa that reverses factor Xa inhibitors.",["andexanet"]],
["fondaparinux","Synthetic pentasaccharide; antithrombin-dependent pure anti-Xa, SC, renally cleared, no antidote.",[]],
["direct thrombin inhibitor","Drug that binds thrombin without antithrombin: dabigatran (oral), bivalirudin and argatroban (IV).",["DTI","argatroban","bivalirudin","hirudin"]],
["equipoise","Genuine uncertainty about which treatment is better; needed for a trial to be ethical.",[]],
["bias","Systematic error favouring some outcomes; produces inaccurate results not fixed by a larger sample.",[]],
["confounding","A spurious exposure–outcome association caused by a third variable linked to both and not on the causal path.",["confounder"]],
["lead time bias","Apparent survival gain from earlier detection rather than longer life.",[]],
["length time bias","Apparent survival gain because screening finds slowly progressing cases.",[]],
["intention-to-treat","Analysing patients in the group they were randomised to, regardless of treatment received.",["ITT"]],
["per-protocol analysis","Analysing only patients who completed their assigned treatment; tends to exaggerate effects.",["PP"]],
["non-inferiority margin","Pre-specified largest loss of efficacy acceptable for a new treatment.",["delta"]],
["composite endpoint","Outcome counting any of two or more events, all weighted equally.",[]],
["p-value","Probability of observing the result, or one more extreme, if the null hypothesis is true.",[]],
["type I error","False positive: finding a difference that isn't real (α, usually 0.05).",["alpha error"]],
["type II error","False negative: missing a real difference (β).",["beta error"]],
["power","Probability of detecting a true difference; 1 − β, usually at least 80%.",["statistical power"]],
["absolute risk reduction","Control event rate minus treatment event rate.",["ARR"]],
["relative risk reduction","1 − relative risk; the proportional fall in risk with treatment.",["RRR"]],
["number needed to treat","1 ÷ ARR; patients treated to prevent one bad outcome.",["NNT"]],
["external validity","How well trial results generalise to the wider population.",["generalisability"]]
]);

/* Week 11 glossary: white cells, leukemia, MPNs */
BK.gloss.push(...[
/* ---- counts and the film ---- */
["leukocytosis","A white blood cell count above the reference range (over 10 × 10⁹/L in adults). Named by the cell that is high, e.g. neutrophilia.",["leucocytosis"]],
["leukopenia","A white blood cell count below the reference range. Usually caused by a low neutrophil count.",["leucopenia"]],
["neutropenia","Absolute neutrophil count below 1.5 × 10⁹/L. Severe below 0.5, where serious bacterial and fungal infections occur.",[]],
["ANC","Absolute neutrophil count: total WBC × fraction of neutrophils (plus bands). The number that predicts infection risk.",["absolute neutrophil count"]],
["bands","Slightly immature neutrophils with a curved, unsegmented nucleus. Normally 3–5% of neutrophils; rise in infection (left shift).",["band cells","band neutrophils"]],
["left shift","More immature neutrophils (bands, metamyelocytes) in the blood, usually because the marrow is releasing cells early to fight infection.",["left-shifted"]],
["demargination","Neutrophils that normally cling to vessel walls let go into the flowing blood (after epinephrine, steroids, exercise or stress), so the count rises within minutes without new production.",["margination"]],
["myeloblast","The earliest recognisable cell of the neutrophil line: large, fine chromatin, nucleoli. Should not be in normal blood.",["myeloblasts"]],
["promyelocyte","The stage after the myeloblast, packed with large primary granules. The cell that accumulates in APL.",["promyelocytes"]],
["myelocyte","An intermediate neutrophil precursor with secondary granules. Seen in blood in CML and leukoerythroblastic pictures.",["myelocytes"]],
["metamyelocyte","The neutrophil precursor just before the band, with a kidney-shaped nucleus.",["metamyelocytes"]],
["blast","A very immature blood cell (large, open chromatin, nucleoli, little cytoplasm). Many blasts in the blood or marrow mean acute leukemia.",["blasts"]],
["toxic granules","Dark, coarse granules in neutrophils during bacterial infection or inflammation, from rushed maturation.",["toxic granulation"]],
["toxic vacuoles","Clear holes in neutrophil cytoplasm where engulfed material is being digested. A sign of bacterial infection.",["vacuoles"]],
["Döhle bodies","Pale blue patches in neutrophil cytoplasm (remnants of rough ER), usually with toxic granulation in infection or inflammation.",["Döhle body","Dohle bodies"]],
["leukoerythroblastic","A blood film with immature myeloid cells and nucleated red cells together. Means the marrow is infiltrated or fibrosed (e.g. cancer, myelofibrosis).",["leukoerythroblastic picture","leukoerythroblastosis","leucoerythroblastic"]],
["nucleated red cells","Immature red cells that still have a nucleus (nRBC). Not normally in adult blood.",["nRBC","nucleated RBC","erythroblast"]],
["reactive lymphocytes","Large lymphocytes with abundant cytoplasm that seems to hug neighbouring red cells. Typical of viral infections, especially EBV.",["atypical lymphocytes"]],
["smudge cells","Fragile CLL lymphocytes crushed into a smear when the blood film is made. A classic clue to CLL.",["smudge cell"]],
["Monospot","A rapid test for heterophile antibodies that diagnoses infectious mononucleosis (EBV).",["heterophile antibody test"]],
["EBV","Epstein-Barr virus, the cause of infectious mononucleosis: sore throat, fever, fatigue, lymphadenopathy, hepatosplenomegaly, reactive lymphocytosis.",["Epstein-Barr virus","mononucleosis"]],
["pancytopenia","Low red cells, white cells and platelets together.",[]],
["myelophthisis","Replacement of normal marrow by something else (cancer, fibrosis, granulomas), causing cytopenias and a leukoerythroblastic film.",["myelophthisic","marrow infiltration"]],
["hypersplenism","An enlarged spleen that traps and destroys blood cells, causing cytopenias.",[]],
/* ---- clonality tests ---- */
["clonality","Evidence that a population of cells all descend from one abnormal cell, which marks a neoplasm rather than a reaction.",["clonal"]],
["flow cytometry","A test that reads surface proteins (CD markers) on thousands of single cells with lasers, to identify cell type, count blasts and show clonality.",[]],
["cytogenetics","The study of whole chromosomes (number and structure), by karyotype or FISH.",["cytogenetic"]],
["karyotype","A picture of a cell's chromosomes arranged in pairs, used to find translocations, deletions and extra or missing chromosomes. 46,XY[20] = 20 normal male cells.",["karyotyping","G banding"]],
["FISH","Fluorescence in situ hybridisation: fluorescent DNA probes that light up specific genes, showing fusions like BCR-ABL or PML-RARA within hours.",["fluorescence in situ hybridization"]],
["NGS","Next-generation sequencing: reads many genes at once to find mutations such as JAK2, CALR or SF3B1.",["next-generation sequencing"]],
["light chain restriction","All the B cells in a sample make only κ or only λ light chain, proving they're one clone (normal B cells are a mix).",["κ/λ restriction","clonal light chain"]],
["CD34","A surface marker on stem cells and most blasts. Notably absent in APL.",[]],
["HLA-DR","A surface marker present on most myeloid blasts but absent in APL, a useful flow cytometry clue.",[]],
/* ---- emergencies ---- */
["leukostasis","Sludging of very high numbers of blasts in small vessels, causing poor perfusion (headache, confusion, stroke, chest pain, dyspnea). A medical emergency.",["hyperleukocytosis"]],
["tumour lysis syndrome","Release of cell contents when many cancer cells die: high uric acid, potassium and phosphate, low calcium → kidney failure, arrhythmia, seizures.",["TLS","tumor lysis syndrome"]],
["allopurinol","A xanthine oxidase inhibitor that stops uric acid being made. Used to prevent tumour lysis and treat gout.",[]],
["rasburicase","An enzyme that converts uric acid to soluble allantoin. Used to treat or prevent tumour lysis.",[]],
["DIC","Disseminated intravascular coagulation: widespread clotting that consumes platelets and clotting factors, causing bleeding (high PT/INR, low fibrinogen, high D-dimer). Classic in APL.",["disseminated intravascular coagulation"]],
["febrile neutropenia","Fever (>38.3°C once or ≥38.0°C for an hour) with ANC <0.5 × 10⁹/L (or expected to fall below 0.5). An oncologic emergency.",["FN"]],
["piperacillin-tazobactam","A broad-spectrum IV penicillin + β-lactamase inhibitor that covers Pseudomonas. First-line for febrile neutropenia.",["pip-tazo","Tazocin"]],
["carbapenem","Very broad-spectrum β-lactam antibiotics (imipenem, meropenem). An option for febrile neutropenia.",["carbapenems","imipenem","meropenem"]],
["G-CSF","Granulocyte colony-stimulating factor: a growth factor (given as filgrastim) that raises neutrophil production. Also a cause of neutrophilia.",["filgrastim"]],
["constitutional neutropenia","A lifelong, mildly low neutrophil count that is a normal variant and doesn't raise infection risk.",["benign ethnic neutropenia"]],
/* ---- leukemia ---- */
["AML","Acute myeloid leukemia: accumulation of myeloid blasts (≥20%) in marrow/blood. Mostly adults.",["acute myeloid leukemia","acute myeloblastic leukemia"]],
["ALL","Acute lymphoblastic leukemia: accumulation of B or T lymphoblasts. The most common childhood cancer.",["acute lymphoblastic leukemia","acute lymphocytic leukemia"]],
["CML","Chronic myeloid leukemia: an MPN caused by the Philadelphia chromosome (BCR-ABL). High WBC with all myeloid stages and basophilia.",["chronic myeloid leukemia","chronic myelogenous leukemia"]],
["CLL","Chronic lymphocytic leukemia: clonal mature B cells (>5 × 10⁹/L, CD5+ CD19+ CD23+). The most common Western leukemia, mostly in older adults.",["chronic lymphocytic leukemia"]],
["CMML","Chronic myelomonocytic leukemia: an overlap MDS/MPN disease with persistent monocytosis in older adults.",["chronic myelomonocytic leukemia"]],
["Auer rod","A pink, needle-shaped inclusion (fused granules) in the cytoplasm of a blast. Proves the blast is myeloid. Many in APL.",["Auer rods"]],
["APL","Acute promyelocytic leukemia (FAB M3): AML with t(15;17) PML-RARA, abnormal promyelocytes and DIC. Treated with ATRA and arsenic; highly curable.",["acute promyelocytic leukemia","APML","M3"]],
["PML-RARA","The fusion gene made by t(15;17) in APL. It blocks the retinoic acid receptor, arresting cells at the promyelocyte stage.",["PML/RARA","PML-RARα","t(15;17)"]],
["ATRA","All-trans retinoic acid, a vitamin A derivative that overcomes the PML-RARA block so APL cells mature. Core APL treatment.",["all-trans retinoic acid","tretinoin"]],
["arsenic trioxide","A drug that degrades PML-RARA. Used with ATRA in APL.",["arsenic"]],
["FAB classification","The 1982 French-American-British system that sorted acute leukemias by appearance and stains (AML M0–M7, ALL L1–L3). Replaced by WHO.",["FAB"]],
["MPO","Myeloperoxidase: an enzyme in myeloid granules. A positive stain or flow marker means a blast is myeloid.",["myeloperoxidase"]],
["TdT","Terminal deoxynucleotidyl transferase: a nuclear enzyme in lymphoblasts. A marker of ALL.",["terminal deoxynucleotidyl transferase"]],
["3+7","Standard AML induction: an anthracycline for 3 days plus cytarabine for 7 days.",["7+3"]],
["complete remission","No detectable leukemia by microscope, with recovered blood counts. Not the same as cure: MRD may remain.",[]],
["anthracycline","A class of chemotherapy (daunorubicin, doxorubicin) used in AML and ALL. Main specific toxicity: heart damage.",["anthracyclines","daunorubicin","doxorubicin"]],
["cytarabine","An antimetabolite chemotherapy central to AML treatment. Toxicities include rash and cerebellar damage.",["Ara-C","cytosine arabinoside"]],
["asparaginase","An enzyme that depletes asparagine, which ALL cells can't make. A core ALL drug.",["L-asparaginase"]],
["vincristine","A vinca alkaloid chemotherapy used in ALL. Main toxicity: peripheral neuropathy.",["vinca alkaloids","vinca alkaloid"]],
["methotrexate","An antifolate chemotherapy. Given orally in ALL maintenance, intrathecally, and in high IV doses for CNS protection.",["MTX"]],
["6-mercaptopurine","An oral purine antimetabolite; with methotrexate it forms the backbone of ALL maintenance.",["6-MP","mercaptopurine"]],
["intrathecal","Given into the CSF by lumbar puncture, to reach leukemia behind the blood-brain barrier.",["IT chemotherapy"]],
["sanctuary site","A place chemotherapy reaches poorly (CNS, testes) where leukemia can hide and later relapse.",["sanctuary sites"]],
["stem cell transplant","Replacing a patient's marrow with healthy stem cells. Allogeneic (from a donor) adds an immune attack on leukemia; the only cure for some AML and myelofibrosis.",["allogeneic stem cell transplant","bone marrow transplant","SCT","allo SCT"]],
["Philadelphia chromosome","The short chromosome 22 made by t(9;22), carrying the BCR-ABL fusion gene. In 100% of CML and some ALL.",["Ph chromosome","Ph+","t(9;22)"]],
["BCR-ABL","The fusion gene/protein made by t(9;22): a tyrosine kinase that is always switched on, driving CML. Target of imatinib.",["BCR::ABL1","BCR/ABL","BCR-ABL1"]],
["imatinib","The first BCR-ABL tyrosine kinase inhibitor (Gleevec). Transformed CML into a chronic, controllable disease.",["Gleevec"]],
["tyrosine kinase inhibitor","A drug that blocks a kinase enzyme's ATP site, e.g. imatinib, dasatinib, nilotinib (BCR-ABL) and ibrutinib (BTK).",["TKI","TKIs","dasatinib","nilotinib"]],
["blast crisis","Transformation of CML into an acute leukemia with many blasts.",["blast phase"]],
["Rai staging","The CLL staging system: 0 lymphocytosis, I + nodes, II + spleen, III + anemia, IV + thrombocytopenia.",["Rai stage","Rai classification"]],
["SLL","Small lymphocytic lymphoma: the same disease as CLL, but mainly in lymph nodes rather than blood.",["small lymphocytic lymphoma"]],
["MBL","Monoclonal B-cell lymphocytosis: a small CLL-like clone (<5 × 10⁹/L) without disease. High-count MBL precedes almost all CLL.",["monoclonal B-cell lymphocytosis"]],
["hypogammaglobulinemia","Low antibody (immunoglobulin) levels, causing recurrent infections. Common in CLL.",[]],
["AIHA","Autoimmune hemolytic anemia: antibodies destroy red cells. A complication of CLL.",["autoimmune hemolytic anemia"]],
["ibrutinib","An oral inhibitor of Bruton tyrosine kinase (BTK) that blocks B-cell receptor signalling. Used in CLL.",["BTK inhibitor"]],
["BTK","Bruton tyrosine kinase: an enzyme in B-cell receptor signalling that CLL cells depend on.",["Bruton tyrosine kinase","Burton's tyrosine kinase"]],
["anti-CD20","Monoclonal antibodies (e.g. rituximab) that bind CD20 on B cells and kill them. Used in CLL and B-cell lymphomas.",["rituximab","anti-CD20 monoclonal antibodies"]],
/* ---- pediatric ALL ---- */
["MRD","Minimal (measurable) residual disease: leukemia cells below microscope detection, found by flow cytometry or PCR. MRD-negative after induction predicts cure.",["minimal residual disease","measurable residual disease"]],
["M1 marrow","A bone marrow with <5% blasts on visual review: morphological remission.",[]],
["hyperdiploidy","More than 50 chromosomes in leukemic cells. Favourable in childhood ALL.",["hyperdiploid"]],
["hypodiploidy","Fewer than 44 chromosomes in leukemic cells. Unfavourable in ALL.",["hypodiploid"]],
["ETV6-RUNX1","The fusion gene from t(12;21), the most common favourable genetic change in childhood ALL.",["TEL-AML1","t(12;21)"]],
["MLL rearrangement","A translocation involving the KMT2A (MLL) gene at 11q23. Unfavourable in ALL; typical of infant leukemia.",["MLL","11q23"]],
["iAMP21","Intrachromosomal amplification of chromosome 21 (extra RUNX1). Unfavourable in ALL.",[]],
["NCI risk","National Cancer Institute (Rome) risk group for childhood ALL. Standard: age 1 to <10 and WBC <50; everything else high.",["NCI/Rome criteria","NCI risk criteria"]],
["blinatumomab","A bispecific T-cell engager that links CD19 on B-ALL cells to CD3 on T cells so T cells kill the blasts. Given as a 28-day infusion.",["Blincyto"]],
["BiTE","Bispecific T-cell engager: an antibody with two arms, one for a tumour marker and one for CD3 on T cells.",["bispecific T-cell engager"]],
["inotuzumab","An antibody-drug conjugate: anti-CD22 linked to the toxin calicheamicin. Used in relapsed ALL.",["inotuzumab ozogamicin"]],
["CAR-T","Chimeric antigen receptor T cells: the patient's own T cells engineered to recognise a tumour marker (e.g. CD19) and kill it.",["CAR T-cell","tisagenlecleucel"]],
["cytokine release syndrome","A surge of cytokines from activated T cells after BiTE or CAR-T therapy: fever, capillary leak, hypotension, coagulopathy.",["CRS"]],
["tocilizumab","An antibody that blocks the IL-6 receptor. Treats cytokine release syndrome.",[]],
/* ---- marrow testing and failure ---- */
["PSIS","Posterior superior iliac spine: the safest site for bone marrow aspirate and core biopsy.",["posterior superior iliac spine"]],
["bone marrow aspirate","Liquid marrow drawn up through a needle, smeared for morphology and sent for flow, cytogenetics and molecular tests.",["marrow aspirate"]],
["core biopsy","A solid cylinder of bone and marrow that shows architecture, cellularity, fibrosis and infiltration.",["trephine biopsy"]],
["M:E ratio","Myeloid-to-erythroid ratio in the marrow; normally 1:1 to 3:1.",["myeloid:erythroid ratio"]],
["cellularity","The percentage of marrow space filled with blood-forming cells (rest is fat). Roughly 100 minus age.",["hypocellular","hypercellular"]],
["aplastic anemia","Marrow failure with a markedly empty (hypocellular) marrow and pancytopenia. Not a cancer; often immune-mediated.",["AA"]],
["ATG","Antithymocyte globulin: antibodies that deplete T cells. With cyclosporine, the immunosuppressive treatment for aplastic anemia.",["antithymocyte globulin"]],
["cyclosporine","A calcineurin inhibitor that suppresses T cells. Used with ATG in aplastic anemia.",["ciclosporin"]],
["Fanconi anemia","An inherited DNA-repair disorder causing marrow failure, short stature, thumb/radial defects, pigmentation and high cancer risk.",[]],
["dyskeratosis congenita","An inherited telomere disorder: marrow failure with the triad of skin pigmentation, nail dystrophy and oral leukoplakia.",[]],
["del(5q)","Deletion of part of the long arm of chromosome 5, a key cytogenetic change in MDS.",["5q deletion","5q-"]],
["SF3B1","A splicing gene whose mutation marks MDS with ring sideroblasts.",[]],
["ring sideroblasts","Red cell precursors with iron-laden mitochondria forming a ring around the nucleus (iron stain). Seen in some MDS.",["ring sideroblast"]],
/* ---- platelets, red cells, MPNs ---- */
["thrombocytosis","Platelet count ≥450 × 10⁹/L. Extreme thrombocytosis is ≥1000.",["extreme thrombocytosis"]],
["MPN","Myeloproliferative neoplasm: a clonal stem cell disease producing too many mature myeloid cells (CML, PV, ET, MF).",["myeloproliferative neoplasm","myeloproliferative neoplasms","MPNs"]],
["polycythemia vera","An MPN driven by JAK2 mutation, with too many red cells (often also WBC and platelets), low EPO, itch, plethora, splenomegaly and thrombosis.",["PV"]],
["essential thrombocythemia","An MPN with a persistently high platelet count from megakaryocyte overgrowth; JAK2, CALR or MPL mutated.",["ET","essential thrombocytosis"]],
["myelofibrosis","An MPN in which the marrow scars (reticulin/collagen), causing cytopenias, teardrop cells, a leukoerythroblastic film and massive splenomegaly.",["MF","primary myelofibrosis","PMF"]],
["JAK2 V617F","The most common MPN mutation: valine → phenylalanine at codon 617 in the JH2 brake domain of JAK2, so it signals without a cytokine.",["JAK2V617F","V617F"]],
["JAK2","Janus kinase 2: a tyrosine kinase attached to the EPO, thrombopoietin and G-CSF receptors that passes their signal into the cell.",["Janus kinase 2"]],
["JAK2 exon 12","A less common JAK2 mutation found in JAK2 V617F-negative PV.",[]],
["CALR","Calreticulin gene; mutated in many JAK2-negative ET and myelofibrosis cases.",["calreticulin"]],
["MPL","The thrombopoietin receptor gene; W515L/K mutations occur in some ET and myelofibrosis.",["MPL W515L/K"]],
["hydroxyurea","An oral chemotherapy that lowers all blood counts (cytoreduction). Used in high-risk PV and ET.",["hydroxycarbamide"]],
["phlebotomy","Removing blood (venesection) to lower the hematocrit. Lowers red cells only.",["venesection","bloodletting"]],
["ruxolitinib","An oral JAK1/JAK2 inhibitor that shrinks the spleen and relieves symptoms in myelofibrosis.",["JAK inhibitor"]],
["teardrop cells","Red cells shaped like a teardrop, deformed squeezing out of a scarred marrow. Classic for myelofibrosis.",["dacrocytes","tear drop cells","teardrop cell"]],
["reticulin fibrosis","Increased reticulin (and later collagen) fibres in the marrow, seen with a silver stain. Graded 0–3; grade 2–3 in myelofibrosis.",["reticulin"]],
["panmyelosis","Proliferation of all three marrow lines (red cell, granulocyte, megakaryocyte), typical of PV.",[]],
["extramedullary hematopoiesis","Blood cell production outside the marrow (spleen, liver), which enlarges them in myelofibrosis.",[]],
["acquired von Willebrand syndrome","Loss of large von Willebrand factor multimers (absorbed by huge numbers of platelets) causing bleeding at very high platelet counts.",["acquired VWS"]],
["erythrocytosis","Hemoglobin above the reference range (lecture: >170 g/L men, >160 g/L women). Primary (PV) or secondary.",["polycythemia"]],
["apparent polycythemia","A high hematocrit from low plasma volume (dehydration, diuretics) with a normal red cell mass.",["relative polycythemia","apparent erythrocytosis"]],
["EPO","Erythropoietin: the kidney hormone, made in response to low oxygen, that drives red cell production. Low in PV, normal/high in secondary erythrocytosis.",["erythropoietin","sEPO"]],
["HIF","Hypoxia-inducible factor: a transcription factor stabilised by low oxygen that switches on the EPO gene.",["hypoxia-inducible factor"]],
["EPOR","The erythropoietin receptor on red cell precursors. Rare activating mutations cause congenital primary erythrocytosis.",["EPO receptor"]],
["high-affinity hemoglobin","A hemoglobin variant that holds oxygen too tightly (left-shifted curve), so tissues sense hypoxia and EPO rises.",[]],
["cerebellar hemangioblastoma","A benign vascular brain tumour that can secrete EPO.",[]],
["RCC","Renal cell carcinoma: kidney cancer that can secrete EPO.",["renal cell carcinoma"]],
["HCC","Hepatocellular carcinoma: liver cancer that can secrete EPO.",["hepatocellular carcinoma"]],
["pheochromocytoma","A catecholamine-secreting adrenal tumour; a rare EPO-producing cause of erythrocytosis.",[]],
["SGLT2 inhibitor","A diabetes drug class (e.g. empagliflozin) that can raise hemoglobin.",["SGLT2 inhibitors","SGLT2i"]],
["OSA","Obstructive sleep apnea: the airway collapses during sleep, causing nocturnal hypoxia and secondary erythrocytosis.",["obstructive sleep apnea","sleep apnea"]],
["plethora","A ruddy, red complexion from too many red cells.",["plethoric"]],
["erythromelalgia","Burning pain, warmth and redness of the hands and feet from microvascular platelet activation in PV and ET.",[]],
["aquagenic pruritus","Itching after contact with water (a hot bath or shower), classic in PV.",["pruritus after bathing"]],
["ASA 81","Low-dose acetylsalicylic acid (aspirin) 81 mg daily, used to prevent thrombosis in PV and ET.",["ECASA","low-dose aspirin"]]
]);

/* ============ WEEK 12 GLOSSARY ============ */
BK.gloss.push(...[
/* ---- nodes & masses ---- */
["lymphadenopathy","Lymph nodes that are abnormal in size or character. Isolated = one node, localized = one area, generalized = more than one area.",["lymphadenopathies","adenopathy"]],
["lymphadenitis","Inflammation of a lymph node, usually from infection; the node is often tender and warm."],
["Virchow's node","An enlarged left supraclavicular node, a classic sign of cancer in the abdomen (it's where the thoracic duct drains).",["Virchow node"]],
["VITAMIN C","Mnemonic for the lymphadenopathy differential: vascular, infectious, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital."],
["cat scratch disease","Bartonella henselae infection after a cat scratch; causes tender regional lymphadenopathy, often in the axilla.",["cat-scratch disease","Bartonella"]],
["PPD","Purified protein derivative: the tuberculin skin test for exposure to TB.",["tuberculin skin test"]],
["HLH","Hemophagocytic lymphohistiocytosis: a dangerous over-activation of macrophages and T cells, with fever, cytopenias, big spleen and nodes.",["hemophagocytic lymphohistiocytosis"]],
["granuloma","A tight cluster of macrophages walling off something they can't kill; typical of TB, fungi and sarcoidosis.",["granulomas"]],
["mediastinum","The space between the lungs, from the thoracic inlet to the diaphragm. Split into anterior, middle and posterior compartments.",["mediastinal"]],
["5 Ts","Anterior mediastinal mass differential: thymoma, terrible lymphoma, teratoma/germ cell tumour, thyroid, thoracic aorta.",["5Ts"]],
["thymoma","A tumour of the thymus epithelium; the most common anterior mediastinal mass over age 40. Linked to myasthenia gravis.",["thymomas"]],
["teratoma","A germ cell tumour containing several tissue types (hair, teeth, fat); usually slow growing."],
["germ cell tumour","Tumour of the cells that normally make eggs or sperm; can arise in the anterior mediastinum. Seminoma or non-seminomatous.",["germ cell tumor","germ cell tumours"]],
["NSGCT","Non-seminomatous germ cell tumour: often raises AFP and β-hCG; can grow over days.",["non-seminomatous germ cell tumour"]],
["AFP","Alpha-fetoprotein: a tumour marker raised in non-seminomatous germ cell tumours (and liver cancer).",["alpha-fetoprotein"]],
["β-hCG","Beta human chorionic gonadotropin: pregnancy hormone that is also a tumour marker for germ cell tumours.",["beta-hCG","hCG"]],
["myasthenia gravis","Autoimmune attack on muscle acetylcholine receptors causing fatigable weakness; associated with thymoma."],
["SVC obstruction","Blockage of the superior vena cava (often by a mediastinal tumour): swelling of face, neck and arms, dilated chest veins, dyspnea.",["SVC syndrome","superior vena cava syndrome","superior vena cava obstruction"]],
["Pemberton sign","Raising both arms against the head causes facial congestion, cyanosis and breathlessness within a minute: a sign of a mass at the thoracic inlet.",["Pemberton's sign"]],
["Horner syndrome","Damage to the sympathetic chain: small pupil (miosis), droopy lid (ptosis) and no sweating (anhidrosis) on the same side.",["Horner's syndrome"]],
["widened mediastinum","A mediastinum wider than 6 cm on an upright PA chest X-ray (8 cm on supine AP): mass, aneurysm or dissection."],
["VATS","Video-assisted thoracoscopic surgery: keyhole chest surgery, used for biopsy or resection."],
/* ---- lymphoma pathology ---- */
["Hodgkin lymphoma","A lymphoma defined by scattered Reed-Sternberg cells in an inflammatory background; mostly young adults, nodal, spreads to neighbouring nodes, curable.",["HL","Hodgkin's lymphoma","classical Hodgkin lymphoma","CHL"]],
["non-Hodgkin lymphoma","All lymphomas other than Hodgkin: over 50 subtypes, mostly B-cell, behaviour ranging from indolent to very aggressive.",["NHL","non-Hodgkin lymphomas"]],
["Reed-Sternberg cell","The malignant cell of classical Hodgkin lymphoma: large, binucleate, with 'owl-eye' nucleoli. CD15+ and CD30+.",["Reed-Sternberg cells","RS cell","RS cells","R-S cell"]],
["popcorn cell","The malignant 'LP' cell of nodular lymphocyte predominant Hodgkin lymphoma; its folded nucleus looks like popcorn. CD20+, CD15−, CD30−.",["popcorn cells","LP cell","LP cells"]],
["nodular sclerosis","The most common Hodgkin subtype (~70%): young adults, mediastinal mass, collagen bands dividing the node into nodules."],
["NLPHL","Nodular lymphocyte predominant Hodgkin lymphoma: ~5% of Hodgkin, popcorn cells, peripheral nodes, indolent.",["nodular lymphocyte predominant Hodgkin lymphoma"]],
["DLBCL","Diffuse large B-cell lymphoma: the most common NHL (~50%); aggressive but curable with CHOP-R.",["diffuse large B-cell lymphoma"]],
["follicular lymphoma","An indolent B-cell NHL of germinal-centre cells that keeps a follicular pattern; usually advanced at diagnosis, treatable but not curable. Linked to t(14;18).",["FL"]],
["SLL","Small lymphocytic lymphoma: the nodal form of CLL; indolent, CD5+ CD23+ B cells.",["small lymphocytic lymphoma"]],
["mantle cell lymphoma","A B-cell NHL from the mantle zone; CD5+ and cyclin D1+, linked to t(11;14)."],
["Burkitt lymphoma","A very aggressive B-cell lymphoma with a 'starry sky' pattern and Ki-67 near 100%; MYC rearranged, classically t(8;14).",["Burkitt"]],
["germinal centre","The pale centre of a lymph node follicle where B cells mature and edit their antibodies. Origin of follicular, Burkitt and many DLBCLs.",["germinal center","GCB"]],
["lymphoblastic","Made of immature lymphoid cells (blasts). Lymphoblastic lymphoma is aggressive and can grow over days.",["lymphoblastic lymphoma"]],
["starry sky","A histology pattern where pale macrophages scattered among sheets of dark tumour cells look like stars: typical of Burkitt lymphoma.",["starry-sky"]],
["Ki-67","A protein in dividing cells; the percentage of Ki-67+ cells measures how fast a tumour is growing."],
["cyclin D1","A cell-cycle protein overexpressed in mantle cell lymphoma (from t(11;14))."],
["MYC","An oncogene that drives cell division; rearranged in Burkitt lymphoma.",["C-MYC","c-MYC"]],
["BCL2","An anti-apoptosis protein; overexpressed in follicular lymphoma via t(14;18). Negative in Burkitt."],
["CD","Cluster of differentiation: a numbered surface (or internal) protein used to identify cell types, e.g. CD20 on B cells."],
["CD20","A protein on almost all mature B cells; the target of rituximab."],
["CD30","A marker positive on classical Reed-Sternberg cells and anaplastic large cell lymphoma; the target of brentuximab vedotin."],
["CD38","A protein strongly expressed on plasma cells; the target of daratumumab."],
["immunohistochemistry","Staining a tissue section with labelled antibodies to show which cells carry a marker, while keeping the architecture.",["IHC","immunostain"]],
["flow cytometry","Passing cells in single file past a laser to measure size, granularity and fluorescent-antibody markers on each cell; proves clonality.",["flow cytometric"]],
["FISH","Fluorescence in situ hybridization: fluorescent DNA probes that show a specific chromosome rearrangement or deletion."],
["monoclonal","Derived from a single clone. In lymphoma, every B cell carries the same light chain (only kappa or only lambda).",["monoclonality"]],
["polyclonal","A normal mix of many clones; reactive B cells carry both kappa and lambda light chains."],
["light chain","The small chain of an antibody, either kappa or lambda. Light-chain restriction (only one type) proves a B-cell or plasma cell clone.",["light chains","kappa","lambda"]],
["FNA","Fine needle aspiration: sucking cells out of a lump through a thin needle. Quick and safe but gives no architecture.",["fine needle aspiration"]],
["core biopsy","A thicker needle (16–18 gauge) that removes a thin cylinder of tissue; some architecture, limited amount.",["core needle biopsy"]],
["excisional biopsy","Surgically removing the whole node: the gold standard for diagnosing lymphoma."],
/* ---- staging, scores, treatment ---- */
["B symptoms","Fever, drenching night sweats and weight loss (>10% of body weight) from lymphoma. Their presence adds 'B' to the stage.",["B-symptoms"]],
["Ann Arbor","The lymphoma staging system: I one node region, II ≥2 on one side of the diaphragm, III both sides, IV organ involvement; A or B for symptoms.",["Ann Arbor staging"]],
["bulky","A tumour mass more than 10 cm (written 'X' in some staging, e.g. IIAX). Often treated more intensively."],
["PET","Positron emission tomography: a functional scan showing where radioactive glucose (FDG) is taken up; active lymphoma lights up.",["PET/CT","PET-CT","CT-PET"]],
["IPI","International Prognostic Index for DLBCL: age >60, ECOG 2–4, high LDH, >1 extranodal site, stage III/IV (APLES)."],
["FLIPI","Follicular Lymphoma International Prognostic Index: >4 nodal areas, high LDH, age >60, stage III/IV, Hb <120 g/L (NoLASH)."],
["ECOG","A 0–5 scale of how much a patient's illness limits daily activity (performance status); 0 = fully active, 4 = bedbound.",["performance status"]],
["remission","No detectable cancer after treatment. It isn't the same as cure: disease may return."],
["watch and wait","Observation without treatment for indolent, incurable lymphoma that isn't causing symptoms, because early treatment doesn't improve outcome.",["watch & wait"]],
["ABVD","Standard Hodgkin chemo: doxorubicin (Adriamycin), bleomycin, vinblastine, dacarbazine. AVD = the same without bleomycin."],
["CHOP-R","Standard DLBCL regimen: cyclophosphamide, hydroxydaunorubicin (doxorubicin), Oncovin (vincristine), prednisone + rituximab, every 21 days.",["R-CHOP","CHOP"]],
["combined modality","Chemotherapy followed by radiation, e.g. for early-stage Hodgkin lymphoma.",["combined modality therapy","CMT"]],
/* ---- plasma cells ---- */
["plasma cell","A fully mature B cell that secretes antibodies. Has an off-centre nucleus and lots of blue cytoplasm.",["plasma cells"]],
["plasma cell dyscrasia","Any disorder caused by a clone of plasma cells: MGUS, smoldering myeloma, myeloma, plasmacytoma, AL amyloidosis, POEMS.",["plasma cell dyscrasias"]],
["multiple myeloma","A cancer of a plasma cell clone that fills the marrow, makes an M-protein and causes CRAB damage.",["myeloma","MM"]],
["M-protein","A monoclonal antibody (or light chain) made by a plasma cell clone; seen as a spike on protein electrophoresis.",["M protein","paraprotein","M-spike","monoclonal protein"]],
["MGUS","Monoclonal gammopathy of undetermined significance: small M-protein, <10% marrow plasma cells, no CRAB. ~1%/year become myeloma.",["monoclonal gammopathy of undetermined significance"]],
["smoldering myeloma","≥10% marrow plasma cells (or a larger M-protein) but no CRAB damage; watched closely.",["smouldering myeloma","SMM"]],
["plasma cell leukemia","Aggressive myeloma with plasma cells circulating in the blood; a medical emergency with a very poor prognosis.",["PCL"]],
["plasmacytoma","A solid tumour of clonal plasma cells in bone or soft tissue; solitary ones have a good prognosis."],
["AL amyloidosis","Disease where misfolded light chains from a plasma cell clone deposit as insoluble amyloid in organs (heart, kidney, nerves).",["amyloidosis","amyloid"]],
["POEMS","Plasma cell syndrome: polyneuropathy, organomegaly, endocrinopathy, M-protein, skin changes."],
["CRAB","Myeloma organ damage: hyperCalcemia, Renal impairment, Anemia, Bone lesions."],
["lytic lesion","A punched-out hole in bone where osteoclasts have eaten it away; typical of myeloma.",["lytic lesions","osteolytic"]],
["protein electrophoresis","A test that separates blood or urine proteins by charge. A clone makes a narrow M-spike in the gamma region.",["SPEP","UPEP","serum protein electrophoresis"]],
["serum free light chains","A blood test measuring unattached kappa and lambda light chains; an abnormal ratio points to a clone.",["free light chains","FLC"]],
["β2-microglobulin","A small protein on cell surfaces; high blood levels reflect myeloma burden and kidney function. Used in ISS staging.",["beta-2 microglobulin","β2M","B2M"]],
["ISS","International Staging System for myeloma, using β2-microglobulin and albumin."],
["R-ISS","Revised ISS for myeloma: adds high-risk FISH (del17p, t(4;14), t(14;16)) and LDH to the ISS.",["revised ISS","RISS"]],
["RANKL","A signal that switches on osteoclasts; myeloma cells increase it, causing bone destruction."],
["bisphosphonate","Drugs that stop osteoclasts resorbing bone (pamidronate, zoledronate); used for myeloma bone disease and hypercalcemia.",["bisphosphonates","pamidronate","zoledronate","zoledronic acid"]],
["denosumab","An antibody against RANKL that blocks osteoclasts; an alternative to bisphosphonates."],
["G-CSF","Granulocyte colony-stimulating factor (filgrastim): boosts neutrophil production after chemo.",["filgrastim"]],
["cord compression","A tumour or collapsed vertebra pressing on the spinal cord: back pain, weakness, sensory level, bladder problems. Emergency: steroids, radiation or surgery.",["spinal cord compression"]],
/* ---- drugs ---- */
["alkylating agent","Chemo that cross-links DNA strands at guanine so the cell can't divide (cyclophosphamide, chlorambucil, cisplatin).",["alkylating agents"]],
["antimetabolite","Chemo that mimics DNA building blocks and blocks DNA synthesis in S phase (methotrexate, 5-FU, 6-MP).",["antimetabolites","anti-metabolites"]],
["anthracycline","Chemo class (doxorubicin, daunorubicin) that blocks topoisomerase II and damages DNA; main toxicity is heart damage.",["anthracyclines"]],
["topoisomerase II inhibitor","Drug that blocks the enzyme that untangles DNA, causing strand breaks (etoposide, anthracyclines).",["topo II inhibitor","topoisomerase inhibitors"]],
["vinca alkaloid","Anti-microtubule chemo (vincristine, vinblastine) that blocks spindle formation and stops cells in M phase.",["vinca alkaloids"]],
["doxorubicin","An anthracycline (Adriamycin, hydroxydaunorubicin); the H in CHOP and A in ABVD. Cardiotoxic.",["Adriamycin","hydroxydaunorubicin"]],
["vincristine","A vinca alkaloid (Oncovin), the O in CHOP; acts in M phase. Causes nerve damage.",["Oncovin"]],
["myelosuppression","Reduced blood cell production by the marrow, causing infections, anemia and bleeding.",["bone marrow suppression"]],
["mucositis","Painful inflammation and ulceration of the mouth and gut lining from chemo or radiation."],
["rituximab","A monoclonal antibody against CD20 on B cells; added to chemo for most B-cell lymphomas and used in ITP, AIHA and RA."],
["daratumumab","A monoclonal antibody against CD38 on myeloma cells."],
["brentuximab vedotin","An anti-CD30 antibody carrying a toxin; used in Hodgkin and anaplastic large cell lymphoma.",["brentuximab"]],
["checkpoint inhibitor","A drug that blocks a brake on T cells (PD-1 or PD-L1) so they attack the cancer; side effects are autoimmune.",["checkpoint inhibitors","immune checkpoint inhibitor"]],
["PD-1","Programmed death-1: a brake receptor on T cells. When tumour PD-L1 binds it, the T cell switches off.",["PD-L1"]],
["CAR-T","Chimeric antigen receptor T cells: the patient's T cells engineered to recognise a cancer antigen, then re-infused.",["CAR T","CAR-T cells"]],
["tyrosine kinase inhibitor","A small-molecule drug that blocks a kinase enzyme that's stuck 'on' in a cancer, e.g. imatinib for BCR-ABL.",["TKI","TKIs","tyrosine kinase inhibitors"]],
["imatinib","A tyrosine kinase inhibitor of BCR-ABL (CML) and KIT (GIST). Side effects: cramps, periorbital edema, effusions."],
["BCR-ABL","The always-on tyrosine kinase made by the Philadelphia chromosome t(9;22); drives CML.",["BCR-Abl"]],
["Philadelphia chromosome","The shortened chromosome 22 from the t(9;22) translocation that creates BCR-ABL.",["t(9;22)"]],
["BTK inhibitor","A drug that blocks Bruton tyrosine kinase in B-cell receptor signalling; used in CLL. Side effects: bruising, atrial fibrillation.",["Bruton tyrosine kinase inhibitor","Bruton kinase inhibitor"]],
["FLT3 inhibitor","A drug that blocks a mutated FLT3 receptor kinase in AML.",["FLT3 inhibitors"]],
["bortezomib","A proteasome inhibitor (Velcade); a staple of myeloma treatment.",["Velcade","proteasome inhibitor"]],
["lenalidomide","An immunomodulatory drug (Revlimid) used in myeloma.",["Revlimid"]],
["ATRA","All-trans retinoic acid: releases the PML-RARα maturation block so APL promyelocytes mature.",["all-trans retinoic acid"]],
["PML-RARα","The fusion protein from t(15;17) that freezes myeloid cells at the promyelocyte stage in acute promyelocytic leukemia.",["PML-RARa","t(15;17)"]],
/* ---- radiation ---- */
["ionizing radiation","Radiation with enough energy to knock electrons off atoms, breaking DNA directly or through free radicals."],
["fractionation","Splitting the total radiation dose into small daily doses so normal tissue can recover between them.",["fractions"]],
["therapeutic ratio","The balance between killing tumour and sparing normal tissue."],
["4 Rs","Repair, repopulation, redistribution, reoxygenation: why fractionated radiation spares normal tissue and kills tumour.",["four Rs"]],
["linear accelerator","The machine that makes therapeutic X-rays by firing accelerated electrons at a target.",["linac"]],
["brachytherapy","Radiation from radioactive sources placed inside or next to a tumour."],
["IMRT","Intensity-modulated radiation therapy: shapes the dose closely to the target to spare nearby organs."],
["SABR","Stereotactic ablative body radiation: very high, precise doses in 1–5 treatments.",["SBRT","radiosurgery","SRS"]],
["radiation pneumonitis","Lung inflammation 6–12 weeks after chest radiation: cough, fever, dyspnea; treated with steroids."],
["Lhermitte sign","An electric-shock feeling down the spine and limbs on bending the neck; after neck radiation it reflects temporary spinal cord demyelination.",["L'Hermitte's sign","Lhermitte's sign"]],
]);

// Week 9 · study sheet (organised by idea, not by lecture)
BK.sheets[9]={center:"Red cells & anemia",sub:"Where do red cells come from, how big are they, is the marrow trying, are they being destroyed, and what do we replace?",
branches:[
{t:"Making and measuring blood",q:"Where are blood cells made, and what does the CBC tell you about them?",img:"img/w9-hemato-01-14.jpg",cap:"One stem cell, two lineages",n:[
["Sites","Yolk sac → liver and spleen → <span class='k'>bone marrow</span>. Adults: pelvis, sternum, vertebrae, proximal long bones. Sample at the posterior iliac crest: aspirate (morphology, flow, cytogenetics) + core biopsy (cellularity)."],
["Lineages","HSC (CD34+) → <span class='k'>myeloid</span> (red cells, platelets, granulocytes, monocytes) or <span class='k'>lymphoid</span> (B, T, NK). Growth factors: EPO (kidney), TPO (liver), G-CSF."],
["Red cell path","Pronormoblast → normoblasts → nucleus expelled → <span class='k'>reticulocyte</span> → mature red cell. Blasts and nucleated red cells belong in the marrow, not the blood."],
["CBC","Hb, Hct, <span class='k'>MCV</span> (average size), <span class='k'>RDW</span> (spread of sizes), platelets, WBC + diff. Reference range = mean ± 2 SD. Coulter counter: pulse height ∝ cell volume."],
["Anemia","Hb below range for age and sex (LHSC: <span class='k'>&lt;135 g/L men, &lt;115 g/L women</span>). A finding, not a diagnosis: sort by MCV, then by reticulocyte count."]],
x:"Film shapes are listed under each cause below."},
{t:"Small cells: iron or globin?",q:"Microcytic anemia: is it iron deficiency, inflammation, thalassemia or a heme synthesis problem?",img:"img/w9-micro-03-31.jpg",cap:"Iron deficiency vs anemia of chronic inflammation",n:[
["Iron deficiency","Commonest anemia. Usually <span class='k'>blood loss</span> (menses; in men and postmenopausal women, GI loss until proven otherwise). High RDW, pencil cells, often high platelets. <span class='k'>Ferritin &lt;30 µg/L</span> = iron deficient."],
["Chronic inflammation","IL-6 → <span class='k'>hepcidin</span> → blocks ferroportin → iron trapped. Ferritin normal/high, TIBC low. Ferritin 30–100: need further tests; &gt;100 rules out iron deficiency."],
["Thalassemia trait","Microcytosis out of proportion to anemia, high RBC count, normal iron. Normal RDW. β-trait: <span class='k'>HbA2 &gt;3.5%</span>. α-trait: normal HPLC, needs gene studies. Don't give iron."],
["Sideroblastic / lead","Heme synthesis defects. <span class='k'>Ring sideroblasts</span> in marrow; lead: <span class='k'>basophilic stippling</span> and Pappenheimer bodies."]],
x:"Treatment: oral vs IV iron, see 'Treating anemia'."},
{t:"Normal-sized cells: is the marrow trying?",q:"With a normal MCV, does the reticulocyte count point to loss or to a failing factory?",img:"img/w9-normo-04-17.jpg",cap:"Normocytic anemia by reticulocyte response",n:[
["High retics","Marrow is fine: <span class='k'>bleeding or hemolysis</span> (high LDH, unconjugated bilirubin, low haptoglobin)."],
["Low retics: empty marrow","<span class='k'>Aplastic anemia</span>: pancytopenia, fatty marrow; ATG + cyclosporine or transplant. <span class='k'>PRCA</span>: red cells only, no erythroid precursors (Diamond-Blackfan if congenital)."],
["Low retics: abnormal or replaced","<span class='k'>MDS</span>: clonal, dysplastic, ineffective hematopoiesis, older patients, risk of AML. <span class='k'>Myelophthisis</span>: teardrops + leucoerythroblastic film."],
["Low retics: no marrow disease","Anemia of inflammation; <span class='k'>kidney disease (low EPO)</span>."],
["MDS management","Lower risk: transfusion, EPO ± G-CSF, chelation (&gt;20 units, ferritin &gt;1000 µg/L), <span class='k'>lenalidomide for del(5q)</span>. Higher risk: <span class='k'>azacitidine/decitabine</span>, transplant (only cure)."]],
x:"MDS often has big cells too: see 'Big cells'."},
{t:"Big cells: DNA can't keep up",q:"Macrocytic anemia: megaloblastic (B12, folate, drugs) or not?",img:"img/w9-macro-05-8.jpg",cap:"Normoblastic vs megaloblastic maturation",n:[
["Megaloblastic","Nucleus lags behind cytoplasm. <span class='k'>Oval macrocytes + hypersegmented neutrophils</span>; LDH and bilirubin up from ineffective erythropoiesis."],
["B12 causes","<span class='k'>Pernicious anemia</span> (anti-intrinsic factor), gastrectomy, terminal ileum disease or resection, vegan diet. Neurological damage."],
["Folate causes","Poor diet, alcohol, small bowel disease, increased use (pregnancy, hemolysis), folate antagonists (methotrexate, trimethoprim)."],
["Telling them apart","<span class='k'>MMA + homocysteine high = B12</span>; homocysteine alone high = folate."],
["Non-megaloblastic","Alcohol, liver disease, hypothyroidism, <span class='k'>reticulocytosis</span>, MDS (pseudo-Pelger-Huët), drugs (hydroxyurea)."]],
x:"Slide cut-off for macrocytosis is MCV &gt;97 fL (many references use &gt;100)."},
{t:"Cells destroyed early",q:"Hemolysis and hemoglobinopathies: who is destroying the red cells, and why?",img:"img/w9-hemolytic-06-19.jpg",cap:"DAT negative: let the film guide you",n:[
["Confirm hemolysis","High retics, LDH, unconjugated bilirubin; <span class='k'>low haptoglobin</span>; jaundice, splenomegaly, gallstones."],
["Step 1: DAT","Positive = immune: <span class='k'>warm (IgG, spherocytes)</span> or <span class='k'>cold (IgM, agglutination)</span> AIHA, or alloimmune (transfusion, newborn)."],
["Step 2: film","<span class='k'>Spherocytes</span> = HS (spectrin/ankyrin) · <span class='k'>bite cells/Heinz bodies</span> = G6PD (X-linked, oxidants) · <span class='k'>schistocytes</span> = DIC, TTP, HUS, valves · PNH: CD55/CD59 loss, thrombosis."],
["Sickle cell","Glu6Val in β-globin; deoxy-HbS polymerises. Pain crises, <span class='k'>acute chest syndrome</span>, stroke, splenic loss → infection. Prevent: penicillin, vaccines, <span class='k'>TCD screening, hydroxyurea</span>."],
["Thalassemia major","β-thal major: transfusion-dependent, iron overload → chelation. α-thal: 1 gene silent, 2 trait, <span class='k'>3 = HbH</span>, 4 = hydrops (Hb Barts)."]],
x:"Electrophoresis: sickle trait A &gt; S; sickle disease S with no A; β-thal minor HbA2 &gt;3.5%."},
{t:"Treating anemia",q:"Fix the cause, replace what is missing, and transfuse only when needed",img:"img/w9-pharm-09-29.jpg",cap:"B12 absorption: stomach to terminal ileum",n:[
["Transfusion","Brisk bleeding, symptomatic anemia, or profound anemia (usually <span class='k'>Hb &lt;70 g/L</span>). Draw diagnostic bloods first."],
["Iron","Oral salts differ in elemental iron; GI side effects; avoid enteric-coated. IV iron if intolerant, malabsorbing or losses too fast. <span class='k'>Retics 5–7 days, Hb up over 2–4 weeks, continue 3–6 months after Hb normal</span>."],
["B12 and folate","B12 by injection or high-dose oral. <span class='k'>Never folate alone in B12 deficiency</span>: blood improves, nerves keep failing."],
["EPO","For anemia of kidney disease (and some chemo/MDS). <span class='k'>Keep Hb &lt;120 g/L</span>: hypertension and thrombosis."],
["Iron overload","After many transfusions (thal major, MDS): chelate with deferoxamine (injection) or deferasirox (oral)."]],
x:"Always look for and correct the underlying cause."}
]};

/* ============ WEEK 10 — ONE-PAGE SHEET ============ */
BK.sheets[10]={
center:"Hemostasis in balance",
sub:"Plug, clot, brakes, removal: every bleed or clot is one of these out of balance",
branches:[
{t:"The platelet plug", q:"Which receptor, drug or disease?",
img:"img/w10-hemostasis-11-22.jpg", cap:"Where antiplatelet drugs act",
n:[["Adhesion","Collagen–vWF binds <span class='k'>GP Ib/IX/V</span>; absent in Bernard-Soulier"],
["Aggregation","<span class='k'>GP IIb/IIIa</span> + fibrinogen; absent in Glanzmann; blocked by abciximab"],
["Amplifiers","TxA2 via COX (<span class='k'>aspirin</span>); ADP via P2Y12 (<span class='k'>clopidogrel</span>)"],
["Clinical clue","Mucocutaneous bleeding, petechiae, <span class='k'>immediate</span> onset"],
["VWD","Commonest inherited bleeding disorder; test <span class='k'>antigen, activity, FVIII, blood group</span>; DDAVP"]],
x:"Low platelet numbers: see the thrombocytopenia branch."},
{t:"The fibrin clot and its tests", q:"Which test is long, and why?",
img:"img/w10-coagadult-13-12.jpg", cap:"Reading the PTT and INR",
n:[["PT/INR","<span class='k'>VII</span> + common; warfarin, liver disease, vitamin K deficiency"],
["aPTT","<span class='k'>XII, XI, IX, VIII</span> + common; heparin, lupus anticoagulant, hemophilia"],
["Both long","DIC, severe liver disease, DOACs, deficiency of <span class='k'>X, V, II, I</span>"],
["Mixing study","Corrects = <span class='k'>deficiency</span>; doesn't = inhibitor (acquired hemophilia A)"],
["Hemophilia","A = VIII, B = IX, X-linked; severe <span class='k'>&lt;1%</span>; joints and muscles"]],
x:"Newborns have physiologically long PT/aPTT; FXIII deficiency has normal tests."},
{t:"Brakes and clot removal", q:"What keeps clots small, and what breaks them down?",
img:"img/w10-hemostasis-11-32.jpg", cap:"TFPI and the protein C pathway",
n:[["TFPI","Shuts off <span class='k'>TF–VIIa</span>"],
["Protein C/S","Thrombomodulin-activated; destroy <span class='k'>Va and VIIIa</span>"],
["Antithrombin","Inhibits thrombin and Xa; <span class='k'>heparin</span> speeds it up"],
["Fibrinolysis","tPA → plasmin → <span class='k'>D-dimer</span>; TXA blocks it"]],
x:"Losing a brake (protein C, S, AT deficiency, factor V Leiden) causes VTE."},
{t:"Low platelets", q:"Not made, destroyed, pooled or fake?",
img:"img/w10-thrombocytopenia-15-57.jpg", cap:"Destructive causes compared",
n:[["Check first","EDTA clumping: repeat in <span class='k'>citrate</span>"],
["ITP","Isolated, exclusion diagnosis; <span class='k'>steroids</span> first, IVIg"],
["TTP / HUS","Schistocytes; TTP = low <span class='k'>ADAMTS-13</span> → plasma exchange; HUS = Shiga toxin, AKI"],
["DIC","Low platelets and fibrinogen, high D-dimer and INR; <span class='k'>treat the cause</span>"],
["HIT","Days 5–10 of heparin, <span class='k'>clots not bleeding</span>; stop all heparin, no platelets"]],
x:"Never transfuse platelets in TTP or HIT."},
{t:"Stopping a bleed", q:"Which product or antidote?",
img:"img/w10-anticoag-17-28.jpg", cap:"Managing a high INR on warfarin",
n:[["First","ABCs, then stop the source, then replace; <span class='k'>MTP</span> with early TXA"],
["Thresholds","RBC Hb <span class='k'>&lt;70</span>; platelets &lt;10 (&lt;50 surgery); plasma INR ≥1.8"],
["Products","Cryo = fibrinogen, VIII, XIII, vWF; <span class='k'>PCC = II, VII, IX, X</span>"],
["Warfarin","Hold, <span class='k'>vitamin K 10 mg IV + PCC</span> for serious bleeding"],
["Antidotes","Protamine (heparin), <span class='k'>idarucizumab</span> (dabigatran), andexanet (Xa inhibitors)"]],
x:"Unknown group: O red cells (O-negative for women under 45) and AB plasma."},
{t:"Diagnosing and treating clots", q:"Likely or unlikely, and for how long?",
img:"img/w10-thrombosis-16-12.jpg", cap:"DVT diagnostic algorithm",
n:[["Pre-test","Wells DVT likely <span class='k'>&gt;1</span>; PE likely <span class='k'>&gt;4</span>"],
["D-dimer","Negative + unlikely = excluded; <span class='k'>positive means nothing</span>"],
["Imaging","Compression US for DVT; CTPA or V/Q for PE"],
["Treat","DOAC or LMWH → warfarin; minimum <span class='k'>3 months</span>; LMWH in pregnancy"],
["Duration","Provoked 3 months; unprovoked ≥6 months; recurrent often <span class='k'>lifelong</span>"]],
x:"Trial evidence behind these choices: ITT, NNT and confidence intervals in Critical Appraisal."}
]};

/* ============ WEEK 11 STUDY SHEET ============ */
BK.sheets[11]={center:"White cells, leukemia & the MPNs",
sub:"Abnormal count → which line, how mature, reactive or clonal? → film, then flow, cytogenetics and molecular → name it (acute leukemia, CML, CLL, MPN, marrow failure) → treat to the risk",
branches:[
{t:"A white count out of range", q:"Which line is off, how mature are the cells, and is it a reaction or the marrow itself?", img:"img/w11-leukocytosis-19-19.jpg", cap:"Toxic granulation: a reactive neutrophil response to bacterial infection",
n:[["First questions","Which line, how high, since when (old results), symptoms, cause, how urgent. <span class='k'>Blasts on the film = call hematology the same day</span>."],
["Neutrophilia","Reactive: <span class='k'>toxic granules, vacuoles, Döhle bodies</span>, a few bands, no blasts. Favours neoplasm: <span class='k'>WBC &gt;30</span>, immature cells, more basophils/eosinophils, Philadelphia chromosome."],
["Lymphocytosis","Young: usually viral, <span class='k'>EBV</span> (Monospot, reactive lymphocytes). Older with persistent lymphocytosis: <span class='k'>CLL until flow says otherwise</span>. Repeat in 4–6 weeks."],
["Neutropenia","<span class='k'>ANC &lt;1.5</span>; mild 1.0–1.5, moderate 0.5–0.99, <span class='k'>severe &lt;0.5</span>. Constitutional neutropenia is a normal variant with no extra infection risk."],
["Febrile neutropenia","<span class='k'>Temp &gt;38.3 once or ≥38.0 for 1 h + ANC &lt;0.5</span>. Cultures, no rectal exam, <span class='k'>IV pip-tazo or a carbapenem within the hour</span>; add vancomycin for line or skin infection."],
["High-count emergencies","<span class='k'>Leukostasis</span> (blasts &gt;100 in AML/ALL): headache, confusion, dyspnea. <span class='k'>Tumour lysis</span>: high urate, K, phosphate, low Ca → allopurinol or rasburicase."]],
x:"When the blasts are the problem: Acute leukemia"},
{t:"Acute leukemia", q:"How do you prove it, name it, and decide how hard to treat?", img:"img/w11-leukemia-21-17.jpg", cap:"Myeloid blasts: look for the thin pink Auer rod",
n:[["Presentation","Marrow failure (anemia, bleeding, infection) ± infiltration: <span class='k'>gums and skin in monocytic AML</span>, bone pain and limp in children, CNS headache."],
["Definition","WHO: <span class='k'>≥20% blasts</span> in blood or marrow (FAB used 30%). <span class='k'>t(8;21), inv(16), t(15;17)</span> make it AML at any blast count."],
["AML","Adults. <span class='k'>Induction (3+7) → consolidation</span> ± transplant, about 4–6 months. Cytogenetics set risk: t(15;17), t(8;21), inv(16) favourable; complex, −7, −5 adverse."],
["APL (M3)","<span class='k'>t(15;17) PML-RARA</span>. Granular promyelocytes, bundles of Auer rods, <span class='k'>DIC with early fatal bleeding</span>. Treat urgently with <span class='k'>ATRA + arsenic</span>; highly curable."],
["ALL","Children's leukemia (~80% of pediatric cases). <span class='k'>2–3 years</span>: induction, consolidation, maintenance, with <span class='k'>CNS and testis</span> protection. Ph+ ALL is aggressive."],
["Kids' risk","Standard risk: <span class='k'>age 1–9 and WBC &lt;50</span>. Good genetics: ETV6-RUNX1, hyperdiploidy. Strongest predictor: <span class='k'>MRD</span> after induction. Survival &gt;80% in ALL vs about 55% in AML."]],
x:"The other end of maturity: Chronic leukemias"},
{t:"Chronic leukemias: CML and CLL", q:"Why does one need a pill straight away, while the other often needs nothing?", img:"img/w11-leukemia-21-58.jpg", cap:"CLL: small mature lymphocytes and a smudge cell",
n:[["CML","An MPN. High WBC with <span class='k'>every stage of maturation, basophilia</span>, splenomegaly. Blasts usually &lt;10% in chronic phase."],
["Philadelphia","<span class='k'>t(9;22) BCR-ABL</span>: a tyrosine kinase that is always on. p210 in CML, p190 in Ph+ ALL."],
["Imatinib","Blocks the ATP pocket of BCR-ABL: <span class='k'>about 95% alive at 5 years</span>. Untreated or resistant CML ends in a blast crisis."],
["CLL","Commonest Western leukemia; older, often an incidental finding. <span class='k'>Clonal B cells &gt;5 × 10⁹/L</span>; flow <span class='k'>CD19, CD5, CD23, dim CD20</span>, one light chain."],
["When to treat","Rai 0 (lymphocytosis only) to IV (low platelets). <span class='k'>Early treatment doesn't prolong survival</span>. Treat for <span class='k'>progressive cytopenias</span>, bulky nodes, AIHA/ITP, B symptoms (e.g. ibrutinib)."]],
x:"Proving the clone: Into the marrow"},
{t:"Into the marrow", q:"Where does the needle go, and what do the five tests tell you?", img:"img/w11-testing-23-15.jpg", cap:"Aplastic anemia core: almost all fat",
n:[["Site","<span class='k'>PSIS</span> for aspirate and core. Sternum: aspirate only, <span class='k'>never a sternal core</span>. Tibia: aspirate in children only."],
["Five tests","<span class='k'>Morphology, flow, cytogenetics (karyotype, FISH), molecular, core</span>. Cellularity about 100 − age %."],
["Aplastic anemia","Empty marrow, normal flow and karyotype, no dysplasia. Mostly idiopathic (T-cell attack): <span class='k'>ATG + cyclosporine</span>, or transplant. Congenital: Fanconi, dyskeratosis congenita."],
["APL lab","Low counts, <span class='k'>high INR and D-dimer, low fibrinogen</span>; CD34 and HLA-DR negative; PML-RARA fusion on FISH."],
["MDS","Older patient, full but useless marrow, <span class='k'>macrocytic cytopenias</span>, risk of AML. <span class='k'>del(5q)</span> and <span class='k'>SF3B1</span> (ring sideroblasts) define subtypes."]],
x:"When the clone makes too many mature cells: MPNs"},
{t:"Myeloproliferative neoplasms", q:"Which driver mutation, which count, and who needs more than aspirin?", img:"img/w11-mpn-25-36.jpg", cap:"Teardrop cells from a fibrotic marrow",
n:[["The family","Clonal stem cell disease with too many mature cells: <span class='k'>CML, PV, ET, MF</span>. Shared: splenomegaly, <span class='k'>thrombosis</span>, bleeding, AML risk."],
["Drivers","<span class='k'>JAK2 V617F</span> signals without EPO: <span class='k'>&gt;90% of PV</span> (plus exon 12), about 50–60% of ET and MF; the rest CALR or MPL. BCR-ABL = CML."],
["PV","High Hb (often WBC and platelets too), <span class='k'>itch after a bath</span>, ruddy face. WHO <span class='k'>Hb &gt;165 men / &gt;160 women</span>, panmyelosis, JAK2; low EPO is minor."],
["ET","<span class='k'>Platelets ≥450</span>, big megakaryocytes, JAK2/CALR/MPL; a diagnosis of exclusion. ASA; hydroxyurea if high risk; <span class='k'>no phlebotomy</span>."],
["MF","Fatigue, early satiety, <span class='k'>huge spleen</span>, <span class='k'>teardrops and a leukoerythroblastic film</span>, reticulin fibrosis. Worst prognosis; ruxolitinib for spleen and symptoms."],
["Risk and fate","High risk = <span class='k'>age ≥60 or prior clot</span> → hydroxyurea. PV/ET → MF 10–20%; MF → AML 8–30%."]],
x:"Most high counts are not an MPN: Reactive or clonal?"},
{t:"High platelets or hemoglobin: reactive or clonal?", q:"What is driving the marrow, and what do you test before looking for a mutation?", img:"img/w11-erythrocytosis-26-7.jpg", cap:"Hypoxia → kidney EPO → more red cells",
n:[["Thrombocytosis","<span class='k'>≥450</span>; extreme ≥1000. Rule out spurious counts. <span class='k'>Mostly secondary</span>, even when extreme (82% of counts ≥1000)."],
["Reactive platelets","Infection, inflammation, surgery or trauma, <span class='k'>iron deficiency</span>, bleeding, hyposplenism, cancer. Check film and <span class='k'>ferritin</span> first; no marrow if secondary is likely."],
["Erythrocytosis","Lecture cut-off <span class='k'>Hb &gt;170 men, &gt;160 women</span>. Exclude low plasma volume (dehydration, diuretics) first."],
["EPO first","<span class='k'>Low EPO → JAK2 V617F</span> (+ → PV; − → exon 12 and marrow). <span class='k'>Normal or high EPO = secondary</span>."],
["Secondary causes","<span class='k'>Hypoxia</span> (COPD, smoking, sleep apnea, altitude, shunt), kidney (renal artery stenosis, cysts, transplant), EPO-making tumours, <span class='k'>testosterone</span>, SGLT2 inhibitors."],
["Treatment","PV: <span class='k'>ASA 81 + phlebotomy to Hct &lt;0.45</span>; hydroxyurea if high risk. Secondary: <span class='k'>treat the cause</span>."]],
x:"The clonal side of the split: Myeloproliferative neoplasms"}
]};

/* ============ WEEK 12 STUDY SHEET ============ */
BK.sheets[12]={center:"Lymph nodes, lymphoma, myeloma & treatment",
sub:"Lump or mass → tissue → name it (HL vs NHL vs plasma cell) → stage and score → cure, control or watch → chemo, targeted drugs, radiation",
branches:[
{t:"A lump or a mass", q:"Which nodes need a biopsy, and what is a mediastinal mass squeezing?", img:"img/w12-lad-27-23.jpg", cap:"The lymphadenopathy work-up algorithm",
n:[["Nodes","<span class='k'>&gt;98% benign</span> in primary care. VITAMIN C differential; drugs (phenytoin, allopurinol). <span class='k'>Supraclavicular = malignancy</span>; epitrochlear = syphilis."],
["Red flags and path","B symptoms, fixed/matted/non-tender, <span class='k'>≥2 cm not settling after 2 wk antibiotics</span>, abnormal CXR/CBC. Benign-looking → observe 2 wk; suspicious → CBC, LDH, CXR, US → excisional biopsy (histology, flow, AFB, culture)."],
["Mediastinum: 5 Ts","Anterior: <span class='k'>thymoma, terrible lymphoma, teratoma/germ cell, thyroid, thoracic aorta</span>. <span class='k'>&lt;40 lymphoma, &gt;40 thymoma</span>. Days = lymphoblastic lymphoma, NSGCT."],
["Compression","<span class='k'>SVC obstruction</span> (face/neck swelling, chest collaterals, Pemberton sign), Horner, airway compression when supine."],
["Work-up","AFP/β-hCG = germ cell; LDH = lymphoma. Widened mediastinum <span class='k'>&gt;6 cm PA</span> → CT with contrast → PET; biopsy suspected lymphoma by the least invasive route."]],
x:"What the lab does with the tissue: Getting and reading tissue"},
{t:"Getting and reading tissue", q:"How do you sample a node, and what does each test add?", img:"img/w12-lymphclass-29-48.jpg", cap:"Flow: lambda-only B cells = monoclonal",
n:[["Sampling","FNA: easy, safe, but <span class='k'>no architecture</span> → can't subtype. Core: middle ground, may be too small. <span class='k'>Excisional = gold standard</span> (excisional &gt; core &gt;&gt;&gt; needle)."],
["IHC","Antibodies on a tissue section; keeps architecture. B markers <span class='k'>CD19, CD20, CD79a</span>; T markers <span class='k'>CD3, CD5, CD7</span>."],
["Flow","Cells past a laser; proves clonality: <span class='k'>only kappa or only lambda</span>, aberrant CD5 on B cells, lost T markers. <span class='k'>Normal in Hodgkin</span>."],
["FISH","Finds a known rearrangement: <span class='k'>MYC break-apart for Burkitt</span> (starry sky)."],
["CD5 / CD10","CD5+ CD10−: CLL (CD23+), mantle (cyclin D1+). CD5− CD10+: follicular, DLBCL, Burkitt."]],
x:"Myeloma uses the same tools on marrow (flow, FISH for risk): Plasma cell disorders"},
{t:"Hodgkin vs non-Hodgkin", q:"How do the two families differ, and which lymphomas matter most?", img:"img/w12-lymphclass-29-16.jpg", cap:"Nodular sclerosis HL and the owl-eye RS cell",
n:[["Hodgkin","Few <span class='k'>Reed-Sternberg cells</span> in inflammation; nodal, young (median 26), <span class='k'>contiguous spread</span>, all treated for cure. Pruritus, alcohol-induced node pain."],
["Markers","Classical RS: <span class='k'>CD15+ CD30+ CD20− CD45−</span>. NLPHL popcorn cells: the opposite, indolent. Nodular sclerosis ~70%: mediastinal mass."],
["Non-Hodgkin","&gt;50 subtypes, mostly B; nodal or extranodal, non-contiguous, <span class='k'>monoclonal</span>, older; some watched, some incurable."],
["DLBCL","<span class='k'>Most common NHL</span>, aggressive, fatal untreated, curable with chemo. GCB better than ABC."],
["Follicular, CLL","Indolent, older, often asymptomatic, usually stage III/IV: <span class='k'>treatable, not curable</span>."]],
x:"Their behaviour decides the plan: Stage, score, treat"},
{t:"Stage, score, treat lymphoma", q:"How far has it spread, what's the risk, and what do you give?", img:"img/w12-lymphoma-30-16.jpg", cap:"Ann Arbor staging",
n:[["Work-up","CBC, chemistry, <span class='k'>LDH, HBV/HCV/HIV</span>; PET/CT (FDG uptake); ± marrow; ± echo before doxorubicin."],
["Ann Arbor","I one region; II ≥2 same side; <span class='k'>III both sides of diaphragm</span>; IV organs. A/B for symptoms; bulky &gt;10 cm."],
["Scores","<span class='k'>IPI (APLES)</span>: age &gt;60, ECOG 2–4, LDH, &gt;1 extranodal, stage III/IV. Early HL unfavourable: high ESR, big mediastinal mass, ≥3 regions, extranodal."],
["HL","<span class='k'>2 ABVD + 20 Gy</span> (favourable) or <span class='k'>4 ABVD + 30 Gy</span> (unfavourable): &gt;90% cure. Advanced: ABVD ×2 + AVD ×4 (60–80%)."],
["NHL","DLBCL: <span class='k'>CHOP-R q21 d</span>, 3 cycles + RT (I/II) or 6 (III/IV). Follicular: stage I RT; asymptomatic → <span class='k'>watch and wait</span>; symptomatic BR + rituximab."]],
x:"How the drugs and the radiation work: Killing the cancer"},
{t:"Plasma cell disorders", q:"Is it MGUS, smoldering or myeloma, and what's the damage?", img:"img/w12-myeloma-31-32.jpg", cap:"MGUS vs smoldering vs myeloma vs PCL",
n:[["Mechanism","One clone → <span class='k'>M-protein</span>. Marrow crowding → anemia; osteoclasts → lytic lesions, hypercalcemia; light chains → AKI. Median age 66."],
["Ladder","MGUS: <span class='k'>&lt;10% plasma cells, no CRAB</span>, ~1%/yr, monitor. Smoldering: ≥10%, no CRAB. Myeloma: CRAB → treat. PCL: emergency."],
["CRAB","<span class='k'>Ca &gt;2.52 mmol/L, Cr &gt;175 µmol/L, Hb &lt;100</span> (or &gt;20 below baseline), lytic lesions. Plus &gt;10% clonal plasma cells + M-protein."],
["Tests","SPEP/UPEP, <span class='k'>serum free light chains</span>, Ig levels, CBC, Ca, creatinine, β2M, LDH; marrow with FISH; skeletal imaging."],
["Prognosis and care","ISS (β2M, albumin); <span class='k'>R-ISS adds del17p, t(4;14), t(14;16) and LDH</span>. Fluids + bisphosphonates; urgent RT/surgery for cord compression."]],
x:"Myeloma drugs (bortezomib, lenalidomide, daratumumab, dexamethasone): Killing the cancer"},
{t:"Killing the cancer", q:"How do chemo, targeted drugs and radiation work, and what do they cost?", img:"img/w12-radonc-33-14.jpg", cap:"Radiation damages DNA directly and through free radicals",
n:[["Classic chemo","Hits dividing cells → <span class='k'>myelosuppression, alopecia, mucositis</span>. Alkylating (cyclophosphamide), antimetabolites (MTX), anthracyclines (doxorubicin, cardiotoxic), vincristine (M phase). Combine different mechanisms, avoid shared toxicity."],
["Antibodies","<span class='k'>Rituximab CD20</span> (B-cell cancers, ITP, AIHA); <span class='k'>daratumumab CD38</span> (myeloma); brentuximab CD30 (HL). PD-1 blockers: immune toxicity. CAR-T for relapsed ALL/DLBCL."],
["Small molecules","<span class='k'>Imatinib → BCR-ABL (CML)</span>; ATRA → PML-RARα (APL); BTK inhibitor → CLL (bruising, AF); FLT3 → AML; bortezomib, lenalidomide → myeloma."],
["Radiation","DNA damage; tumour repairs worse. Standard <span class='k'>1.8–2 Gy/fraction</span>. <span class='k'>4 Rs</span>: repair, repopulation (spare normal), redistribution, reoxygenation (kill tumour)."],
["Uses and late effects","Cure or palliate (bone pain, cord compression, SVC syndrome). HL survivors: <span class='k'>second cancers (breast, lung), heart disease, hypothyroidism</span>; pneumonitis at 6–12 wk."]],
x:"Where each regimen fits: Stage, score, treat lymphoma"}
]};

/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"anemia",title:"The hemoglobin is low",q:"How big are the red cells, and is the marrow keeping up?",
sum:["<b>Anemia:</b> <span class='k'>Hb &lt;135 g/L in men, &lt;115 g/L in women</span> (LHSC). Confirm it, then look at the MCV.",
"<b>The MCV splits it three ways:</b> <span class='k'>&lt;80 microcytic · 80–97 normocytic · &gt;97 macrocytic</span> (the slide's cut-off; many books use 100).",
"<b>Normocytic → reticulocyte count next.</b> Low retics = production problem; high retics = bleeding or hemolysis.",
"<b>Transfuse</b> for brisk bleeding, symptoms or <span class='k'>Hb &lt;70 g/L</span>, and draw your labs first."],
br:[
{n:"Microcytic",tell:"MCV &lt;80: too little heme or too little globin (TAILS)",l:["w9-micro","w9-hgbopathy","w9-pharm"],r:[
["test","<span class='k'>Ferritin first: &lt;30 = iron deficiency; &gt;100 = chronic inflammation</span>; 30–100 → soluble transferrin receptor"],
["tell","Iron deficiency: high RDW, high platelets, pencil cells. Thal: higher RBC count, normal RDW"],
["test","Thal suspected and iron normal → HPLC: <span class='k'>HbA2 &gt;3.5% = β-thal trait</span>; α-thal trait has a normal HPLC"],
["do","Iron: oral first (elemental dose, not enteric-coated); retics in 5–7 days, Hb up in 2–4 weeks, keep going 3–6 months after"],
["trap","<span class='k'>Replacing iron without finding the cause</span>: GI loss in men and post-menopausal women, menses, celiac"]]},
{n:"Normocytic, low retics",tell:"The marrow isn't answering",l:["w9-normo","w9-mds","w11-testing"],r:[
["tell","Empty (aplastic: pancytopenia, fatty marrow; PRCA: red cells only), abnormal (MDS), replaced (myelophthisis), or no marrow disease (inflammation, kidney/EPO)"],
["watch","Teardrops + leukoerythroblastic film = marrow infiltration or fibrosis"],
["test","Kidney function and inflammation first; then aspirate + core biopsy for marrow disease"]]},
{n:"Normocytic, high retics",tell:"Losing red cells: bleeding or hemolysis",l:["w9-normo","w9-hemolytic"],r:[
["test","<span class='k'>Hemolysis: ↑ retics, ↑ indirect bilirubin, ↑ LDH, ↓ haptoglobin</span>"],
["test","<span class='k'>Then DAT: IgG = warm AIHA; C3 = cold agglutinin</span>. DAT negative → read the film"],
["tell","Film: spherocytes (HS, warm AIHA), bite cells (G6PD), schistocytes (DIC, TTP, HUS, valve), sickle cells"],
["do","Warm AIHA → prednisone 1 mg/kg; cold → treat the cause, keep warm (steroids and splenectomy don't help)"],
["watch","<span class='k'>Schistocytes + low platelets → think TMA today</span> (see Platelets are low)"]]},
{n:"Macrocytic",tell:"MCV &gt;97: megaloblastic or not",l:["w9-macro","w9-pharm","w9-mds"],r:[
["tell","Megaloblastic film: oval macrocytes + hypersegmented neutrophils"],
["test","<span class='k'>MMA and homocysteine both high = B12; homocysteine alone = folate</span>"],
["watch","<span class='k'>Neuro signs = B12 only</span>, and can come without anemia"],
["do","B12 IM (or high-dose oral) for life if the cause persists; folate 1–5 mg/day"],
["trap","<span class='k'>Folate alone in B12 deficiency fixes the blood but not the nerves</span>"],
["tell","Not megaloblastic: alcohol, liver (targets), hypothyroid, retics, MDS in older adults"]]},
{n:"Hemoglobin variant",tell:"Family origin, newborn screen, lifelong hemolysis or pain",l:["w9-hgbopathy"],r:[
["test","Hb electrophoresis/HPLC: <span class='k'>no HbA = SS, Sβ0 or SC</span>"],
["watch","<span class='k'>Acute chest syndrome = fever + hypoxia + new infiltrate</span>; stroke; dactylitis in infants"],
["do","Pain crisis: fluids, O2, analgesia. <span class='k'>Hydroxyurea ↑ HbF</span>; penicillin to age 5; transcranial Doppler"],
["trap","Transfusing a stable patient at their baseline (~70 g/L): transfuse only if failing, unstable or Hb &lt;50"]]}
],foot:"Pancytopenia at any MCV points to the marrow: aplastic anemia, MDS, infiltration or B12 deficiency."},

{id:"bleed",title:"A patient is bleeding",q:"Platelet plug or fibrin clot, and which test is long?",
sum:["<b>First:</b> ABCs → stop the bleed and replace what's missing → only then work up the cause.",
"<b>Where they bleed:</b> <span class='k'>mucosal, petechiae, immediate = primary (platelets, vWF); joints, muscles, delayed = secondary (factors)</span>.",
"<b>Tests:</b> <span class='k'>PT/INR = VII + common; aPTT = XII, XI, IX, VIII + common</span>. Common = X, V, II, fibrinogen. Memory: 12-11-9-8 | 7 | 10-5-2-1.",
"<b>Long test → mixing study:</b> <span class='k'>corrects = deficiency; doesn't correct = inhibitor</span>."],
br:[
{n:"Massive bleed",tell:"Trauma, GI or obstetric bleed with shock",l:["w10-massive"],r:[
["do","Massive transfusion protocol: red cells, plasma, platelets early; <span class='k'>early tranexamic acid</span>; source control"],
["do","Unknown group: <span class='k'>O red cells (O-neg if female &lt;45), AB plasma</span>"],
["test","Guide with INR, aPTT, fibrinogen, platelets (or ROTEM/TEG)"],
["do","<span class='k'>Warfarin bleed → IV vitamin K + PCC</span>. Dabigatran → idarucizumab. Xa inhibitor → andexanet or PCC"]]},
{n:"Both tests normal",tell:"Mucosal bleeding with normal PT and aPTT",l:["w10-coagadult","w10-coagpeds","w10-hemostasis"],r:[
["tell","Platelet count or function, <span class='k'>VWD (commonest inherited)</span>, FXIII, fibrinolysis, vessels"],
["test","VWD panel: vWF antigen, activity (RiCof), FVIII, blood group"],
["tell","Drugs: aspirin (COX), clopidogrel (P2Y12). Glanzmann = IIb/IIIa; Bernard-Soulier = Ib/IX/V"],
["do","VWD: DDAVP, tranexamic acid, hormonal therapy for heavy menses, concentrate"],
["trap","<span class='k'>FXIII deficiency has a normal PT and aPTT</span>: umbilical stump or intracranial bleed"]]},
{n:"Isolated long aPTT",tell:"PT normal, aPTT long",l:["w10-coagadult","w10-coagpeds"],r:[
["tell","Heparin, lupus anticoagulant, VIII / IX / XI deficiency, VWD; XII and contact factors don't bleed"],
["tell","<span class='k'>Boy with joint or muscle bleeds = hemophilia</span> (A = FVIII, B = FIX, X-linked)"],
["watch","<span class='k'>Older adult, sudden skin/muscle bleeds, aPTT doesn't correct = acquired hemophilia A</span>"],
["do","Hemophilia: 1 U/kg FVIII raises it 2% (FIX 1%); CNS or surgery target &gt;100%"],
["trap","Lupus anticoagulant prolongs the aPTT but clots, not bleeds"]]},
{n:"Isolated long INR",tell:"PT/INR long, aPTT normal",l:["w10-coagadult","w10-coagpeds","w10-anticoag"],r:[
["tell","Warfarin, liver disease, vitamin K deficiency, FVII deficiency (VII has the shortest half-life)"],
["watch","Newborn bleeding days 2–7, breast-fed, no vitamin K at birth = <span class='k'>hemorrhagic disease of the newborn</span>"],
["do","Vitamin K; PCC + IV vitamin K if bleeding on warfarin"]]},
{n:"Both long",tell:"PT and aPTT both long",l:["w10-coagadult","w10-thrombocytopenia","w11-testing"],r:[
["tell","DIC, severe liver disease or vitamin K deficiency, DOACs, X / V / II / fibrinogen deficiency"],
["test","<span class='k'>DIC: low platelets and fibrinogen, high D-dimer and INR</span>"],
["watch","<span class='k'>APL presents with DIC</span>: blasts with Auer rods → ATRA the same day"],
["trap","Mild INR rise in liver disease isn't a bleeding risk on its own: the system is rebalanced"]]}
],foot:"Plasma is for bleeding or surgery with INR ≥1.8; cryoprecipitate replaces fibrinogen; PCC replaces II, VII, IX, X."},

{id:"lowplt",title:"The platelets are low",q:"Is it real, and is the marrow failing, or are platelets being used up?",
sum:["<b>Normal 150–400.</b> <span class='k'>&lt;50: bleeding with procedures; &lt;10: spontaneous bleeding</span>.",
"<b>Is it real?</b> <span class='k'>EDTA clumping → repeat in citrate</span>, and look at the film.",
"<b>Mechanism:</b> production · destruction · sequestration (spleen, rarely &lt;50) · dilution.",
"<b>Schistocytes + low platelets = thrombotic microangiopathy</b> until proven otherwise."],
br:[
{n:"Low production",tell:"Other lines low too, or a marrow cause",l:["w10-thrombocytopenia","w9-normo","w9-mds"],r:[
["tell","Aplasia, MDS, infiltration, B12/folate, alcohol, liver (less TPO), chemo"],
["test","B12/folate, liver tests, film; marrow if unexplained"]]},
{n:"ITP",tell:"Isolated low platelets, otherwise well",l:["w10-thrombocytopenia","w10-coagpeds"],r:[
["tell","<span class='k'>Isolated &lt;100, diagnosis of exclusion</span>. Kids: after a virus, 70% resolve by 6 months. Adults: chronic"],
["do","<span class='k'>Steroids first</span>, IVIg for fast rise; then rituximab, TPO mimetics, splenectomy"]]},
{n:"TTP",tell:"Very sick: schistocytes, low platelets, confusion, fever",l:["w10-thrombocytopenia"],r:[
["test","<span class='k'>Low ADAMTS-13</span>"],
["do","<span class='k'>Urgent plasma exchange</span>"],
["trap","<span class='k'>Platelet transfusion</span>: fuels the clots"]]},
{n:"HUS",tell:"Child, bloody diarrhea, then kidney injury",l:["w10-thrombocytopenia"],r:[
["tell","<span class='k'>Shiga toxin <i>E. coli</i> O157:H7</span>; ADAMTS-13 normal"],
["do","Supportive care, dialysis if needed"],
["trap","<span class='k'>Antibiotics</span>"]]},
{n:"DIC",tell:"Sepsis, trauma, obstetric catastrophe or APL",l:["w10-thrombocytopenia","w11-testing","w11-leukemia"],r:[
["test","<span class='k'>Low platelets and fibrinogen, high INR and D-dimer</span>"],
["do","<span class='k'>Treat the cause</span>. If bleeding: cryo for fibrinogen &lt;1, platelets &lt;50, plasma for raised INR"]]},
{n:"HIT",tell:"Platelets fall day 5–10 of heparin; new clot",l:["w10-thrombocytopenia","w10-anticoag"],r:[
["tell","<span class='k'>Clots, not bleeds</span>; UFH ≫ LMWH"],
["test","<span class='k'>4T score → anti-PF4 ELISA → serotonin release assay</span>"],
["do","<span class='k'>Stop all heparin; start a non-heparin anticoagulant</span> (argatroban, bivalirudin, fondaparinux, DOAC)"],
["trap","<span class='k'>Platelet transfusion; warfarin before the platelets recover</span>"]]}
],foot:"Never give platelets in TTP or HIT. Pregnant with low platelets and high liver enzymes: think HELLP."},

{id:"clot",title:"Could this be a clot?",q:"How likely is it, what proves it, and what do you treat with and for how long?",
sum:["<b>Can't diagnose VTE clinically.</b> Score first, then D-dimer or imaging.",
"<b>D-dimer:</b> <span class='k'>negative helps exclude; positive means nothing</span>.",
"<b>Treat at least 3 months.</b> Thrombolysis only for limb- or life-threatening clots.",
"<b>Prevent it:</b> prophylaxis for any non-ambulatory inpatient (dalteparin 2500 or 5000 U)."],
br:[
{n:"Leg swollen (DVT?)",tell:"Unilateral swelling, pain, risk factors",l:["w10-thrombosis"],r:[
["test","<span class='k'>Wells DVT: likely &gt;1</span>. Unlikely + negative D-dimer = no DVT"],
["test","Likely → ultrasound. Negative US + positive D-dimer → <span class='k'>repeat US in 5–7 days</span>, no anticoagulation meanwhile"]]},
{n:"Short of breath (PE?)",tell:"Pleuritic pain, tachycardia, hypoxia",l:["w10-thrombosis"],r:[
["test","<span class='k'>Wells PE: likely &gt;4</span>. Unlikely + negative D-dimer = excluded"],
["test","Otherwise CTPA or V/Q; non-diagnostic V/Q → bilateral leg ultrasound"],
["watch","More than half of PEs have no leg symptoms"]]},
{n:"Treat it",tell:"VTE confirmed",l:["w10-thrombosis","w10-anticoag"],r:[
["do","<span class='k'>DOAC</span>: rivaroxaban 15 bid ×21 d → 20 daily; apixaban 10 bid ×7 d → 5 bid; edoxaban 60 after 5 d LMWH"],
["do","Or LMWH ≥5 days + warfarin to INR 2–3; stop LMWH when INR &gt;1.9"],
["watch","<span class='k'>Cancer → LMWH, edoxaban or apixaban ≥6 months. Pregnancy → LMWH only</span>"],
["trap","Warfarin without heparin overlap: protein C falls first, so it clots before it thins"]]},
{n:"How long",tell:"After the first 3 months",l:["w10-thrombosis"],r:[
["do","<span class='k'>Reversible cause 3 months; unprovoked ≥6 months, often indefinite</span>; recurrent or strong thrombophilia lifelong"],
["test","Thrombophilia testing only if unprovoked, young, recurrent, family history or unusual site; <span class='k'>no protein C/S on warfarin</span>"],
["watch","<span class='k'>Antiphospholipid antibodies: strongest risk, arterial clots too</span>"]]},
{n:"Bleeding on a blood thinner",tell:"Serious bleed on an anticoagulant",l:["w10-anticoag","w10-massive"],r:[
["do","<span class='k'>Warfarin → vitamin K 10 mg IV + PCC</span> (or plasma)"],
["do","<span class='k'>Dabigatran → idarucizumab. Xa inhibitors → andexanet</span> (or PCC)"],
["do","<span class='k'>Heparin → protamine</span> (only partial for LMWH); fondaparinux has no antidote"],
["trap","DOAC + strong inducer (rifampin, carbamazepine, phenytoin, St John's wort) = clots; + P-gp/3A4 inhibitor = bleeding"]]}
],foot:"Low platelets on heparin with a new clot is HIT, not heparin failure: see Platelets are low."},

{id:"high",title:"A count is too high",q:"Which line is up, and is it reactive or a clone?",
sum:["<b>Use absolute counts</b> and read the film before anything else.",
"<b>Reactive is commoner</b> for every line: infection, inflammation, iron deficiency, smoking, drugs, stress.",
"<b>Clone clues:</b> more than one line up, splenomegaly, immature cells or blasts, basophilia, thrombosis, itch after a shower.",
"<b>Driver tests come after secondary causes:</b> <span class='k'>BCR::ABL1 for CML; JAK2, then CALR or MPL, for PV, ET and MF</span>."],
br:[
{n:"Blasts on the film",tell:"Immature cells, cytopenias, bleeding or infection",l:["w11-leukocytosis","w11-leukemia","w11-pedsleuk"],r:[
["watch","<span class='k'>&gt;10% blasts → call hematology the same day</span>; check DIC, leukostasis, tumour lysis"],
["test","Marrow: morphology, flow, cytogenetics, molecular. <span class='k'>≥20% blasts = AML, except t(8;21), inv(16), t(15;17)</span>"],
["watch","<span class='k'>Leukostasis: AML/ALL WBC &gt;100, CML &gt;250, CLL &gt;400</span>"],
["do","<span class='k'>APL t(15;17) → ATRA + arsenic</span>; AML → 3+7 induction; ALL → multi-year therapy with CNS protection"]]},
{n:"Neutrophils up",tell:"Mature neutrophils, often with a clear trigger",l:["w11-leukocytosis","w11-leukemia"],r:[
["tell","Reactive: infection, necrosis, steroids, lithium, G-CSF, smoking. Clues: toxic granules, Döhle bodies, no blasts"],
["watch","<span class='k'>CML: every stage of maturation, high basos and eos, splenomegaly</span>"],
["test","<span class='k'>FISH or PCR for t(9;22) BCR-ABL1</span>"],
["do","<span class='k'>CML → imatinib</span> (or nilotinib, dasatinib)"]]},
{n:"Lymphocytes up",tell:"Young and febrile, or older and well",l:["w11-leukocytosis","w11-leukemia"],r:[
["tell","Young → EBV (Monospot); repeat in 4–6 weeks"],
["test","Persistent → flow: <span class='k'>CLL = &gt;5 clonal B cells, CD5+ CD19+ CD23+, smudge cells</span>"],
["do","<span class='k'>CLL: treat only for cytopenias, bulky nodes, AIHA/ITP or B symptoms</span>"]]},
{n:"Hemoglobin up",tell:"Hb &gt;170 men, &gt;160 women (lecture)",l:["w11-erythrocytosis","w11-mpn"],r:[
["trap","Apparent erythrocytosis: dehydration, diuretics"],
["test","<span class='k'>EPO + JAK2 V617F first. Low EPO + JAK2 = PV</span>. Normal/high EPO → look for hypoxia, kidney, tumour, testosterone"],
["do","<span class='k'>PV: ASA 81 + phlebotomy to Hct &lt;0.45; age ≥60 or prior clot → hydroxyurea</span>"],
["trap","Phlebotomy in hypoxia-driven secondary erythrocytosis"]]},
{n:"Platelets up",tell:"≥450, extreme ≥1000",l:["w11-thrombocytosis","w11-mpn"],r:[
["tell","<span class='k'>Secondary is commoner, even above 1000</span>: iron deficiency, infection, inflammation, cancer, no spleen"],
["test","Film, ferritin, CRP first; only then JAK2 / CALR / MPL / BCR::ABL1 and marrow"],
["watch","ET: arterial and venous clots; <span class='k'>bleeding at very high counts from acquired von Willebrand syndrome</span>"],
["do","ET: ASA; high risk → hydroxyurea"]]},
{n:"Huge spleen, falling counts",tell:"Early satiety, teardrops, leukoerythroblastic film",l:["w11-mpn"],r:[
["tell","<span class='k'>Myelofibrosis: reticulin fibrosis, JAK2 / CALR / MPL</span>"],
["do","Ruxolitinib for spleen and symptoms; <span class='k'>allogeneic transplant is the only cure</span>"],
["watch","PV and ET can turn into MF or AML"]]}
],foot:"Leukoerythroblastic film (immature myeloid cells + nucleated red cells) means the marrow is infiltrated."},

{id:"lowwbc",title:"The white count is low or the patient is febrile on chemo",q:"How low are the neutrophils, why, and is this an emergency?",
sum:["<b>Get the differential:</b> leukopenia is usually neutropenia. <span class='k'>ANC &lt;1.5 = neutropenia; &lt;0.5 = severe</span>.",
"<b>Infection risk tracks the ANC</b>; constitutional neutropenia doesn't raise it.",
"<b>Febrile neutropenia:</b> <span class='k'>T &gt;38.3 once, or ≥38.0 for 1 h, + ANC &lt;0.5 (or expected &lt;0.5 within 48 h)</span> = oncologic emergency."],
br:[
{n:"Febrile neutropenia",tell:"Fever after chemo",l:["w11-leukopenia","w11-leukemia"],r:[
["do","Stabilise, cultures, then <span class='k'>broad-spectrum antibiotics now: carbapenem or pip-tazo ± vancomycin</span> (skin, line); admit"],
["trap","<span class='k'>Rectal exam or thermometer</span>"],
["tell","Bugs: gram-negatives (<i>Pseudomonas</i>, <i>E. coli</i>), gram-positives, herpesviruses, <i>Candida</i>, <i>Aspergillus</i>"]]},
{n:"Isolated neutropenia",tell:"Well patient, other lines normal",l:["w11-leukopenia"],r:[
["tell","Drugs (chemo, antithyroid, antiepileptic, antipsychotic, antibiotics), infection, autoimmune, B12/folate/copper, spleen"],
["do","Stop the likely drug; repeat the count"]]},
{n:"Pancytopenia",tell:"All three lines low, ± fever",l:["w11-testing","w9-normo","w9-mds"],r:[
["tell","Rule out infection first; then production vs destruction vs sequestration"],
["test","Marrow: aspirate (morphology, flow, cytogenetics, molecular) + core for cellularity (≈ 100 − age)"],
["tell","<span class='k'>Aplastic anemia: empty marrow, normal flow and karyotype; not cancer</span> → ATG + cyclosporine or transplant"],
["tell","Young with short stature, thumb defects, pigmentation → Fanconi anemia"],
["watch","Blasts on the film → acute leukemia (see A count is too high)"]]}
],foot:"Marrow sampling: posterior superior iliac spine; sternum is aspirate only; never skull or ribs."},

{id:"lump",title:"A lump, a mass or a bone lesion",q:"Benign node, lymphoma, or a plasma cell disorder?",
sum:["<b>Most enlarged nodes in primary care are benign</b> (&gt;98%).",
"<b>Red flags:</b> <span class='k'>B symptoms, supraclavicular, generalized, fixed or matted, ≥2 cm not gone after 2 weeks of antibiotics</span>, abnormal CBC or CXR.",
"<b>Tissue is the diagnosis:</b> <span class='k'>excisional biopsy is the gold standard</span>; FNA can't subtype lymphoma.",
"<b>Stage with PET/CT</b> once lymphoma is proven."],
br:[
{n:"A node",tell:"Isolated, localized or generalized lymph node",l:["w12-lad"],r:[
["tell","<span class='k'>Supraclavicular = malignancy (Virchow's)</span>; epitrochlear = syphilis; generalized = systemic"],
["tell","Differential: VITAMIN C (vascular, infection, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital)"],
["do","Likely benign → observe 2 weeks. Persistent or red flags → CBC, LDH, CXR, ultrasound → excisional biopsy"],
["watch","Children: nodes are common; ultrasound first"]]},
{n:"Mediastinal mass",tell:"Wide mediastinum on CXR, cough, SVC signs",l:["w12-mediastinal"],r:[
["tell","<span class='k'>Anterior = 5 Ts: thymoma, terrible lymphoma, teratoma/germ cell, thyroid, thoracic aorta</span>"],
["tell","&lt;40 → lymphoma or germ cell; &gt;40 → thymoma (myasthenia)"],
["test","CT chest with contrast; AFP, β-hCG, LDH; biopsy the least invasive site"],
["watch","<span class='k'>SVC obstruction</span>: face and arm swelling, chest collaterals, Pemberton sign"]]},
{n:"Hodgkin lymphoma",tell:"Young adult, neck node, spreads to the next group",l:["w12-lymphclass","w12-lymphoma","w12-radonc"],r:[
["tell","<span class='k'>Reed-Sternberg cells; classical HL CD15+ CD30+</span>; nodular sclerosis with mediastinal mass"],
["do","ABVD ± involved-site radiation; curable at every stage"],
["watch","Late effects of chest radiation: hypothyroidism, heart disease, second cancers (breast, lung)"]]},
{n:"Non-Hodgkin lymphoma",tell:"Any age, any site, non-contiguous",l:["w12-lymphclass","w12-lymphoma","w12-chemo"],r:[
["tell","<span class='k'>DLBCL: commonest, aggressive, curable → R-CHOP</span>"],
["tell","<span class='k'>Follicular: indolent, t(14;18) → watch and wait if no symptoms</span>"],
["test","CD5+ CD10−: CLL/SLL (CD23+), mantle (cyclin D1). CD5− CD10+: follicular, DLBCL, Burkitt"],
["test","Ann Arbor stage + IPI (DLBCL) or FLIPI (follicular)"]]},
{n:"Bone pain, high calcium, kidney injury",tell:"Older adult, back pain, anemia, rouleaux",l:["w12-myeloma"],r:[
["test","<span class='k'>SPEP + UPEP, serum free light chains</span>, calcium, creatinine, β2M, albumin; marrow; skeletal imaging"],
["tell","<span class='k'>Myeloma = clonal plasma cells + CRAB</span> (calcium, renal, anemia, bone). No CRAB: MGUS (&lt;10%) or smoldering (≥10%)"],
["do","Treat myeloma (bortezomib, lenalidomide, daratumumab); bisphosphonates; urgent radiation for cord compression"],
["trap","Treating MGUS: monitor it"]]}
],foot:"Remission isn't cure, and treatable isn't curable: indolent lymphoma and myeloma are usually controlled, not cured."}
];

/* Lecture-slide figures (generated by figs_extract.py) */
BK.figs={
"w9-hemato": {
"The stem cell and its two lineages": [
{
"f": "img/w9-hemato-01-14.jpg",
"c": "The hematopoietic hierarchy: one stem cell, a myeloid and a lymphoid branch, and the mature cells each makes.",
"s": "Module 1: Introduction to Hematopoiesis, slide 14"
}
],
"Maturation sequences": [
{
"f": "img/w9-hemato-01-16.jpg",
"c": "Red cell maturation in the marrow: the nucleus condenses and is expelled before the reticulocyte enters the blood.",
"s": "Module 1: Introduction to Hematopoiesis, slide 16"
}
],
"Getting a marrow sample": [
{
"f": "img/w9-hemato-01-19.jpg",
"c": "Bone marrow aspirate and core biopsy, usually from the posterior iliac crest.",
"s": "Module 1: Introduction to Hematopoiesis, slide 19"
}
]
},
"w9-fatigue": {
"The Coulter counter": [
{
"f": "img/w9-fatigue-02-12.jpg",
"c": "Coulter principle: each cell crossing the aperture makes a pulse; a large cell (C) gives a taller pulse than a small one (D).",
"s": "Module 2: Approach to Fatigue Bloody Online Lab, slide 12"
}
],
"Anemia and the MCV differential": [
{
"f": "img/w9-fatigue-02-29.jpg",
"c": "The lab's anemia differential sorted by MCV (LHSC range 79–97 fL).",
"s": "Module 2: Approach to Fatigue Bloody Online Lab, slide 29"
}
],
"Red cell shapes from membrane and hemoglobin changes": [
{
"f": "img/w9-fatigue-02-38.jpg",
"c": "Spherocytes (arrows): small, dense, no central pallor. Seen in hereditary spherocytosis and warm AIHA.",
"s": "Module 2: Approach to Fatigue Bloody Online Lab, slide 38"
}
],
"Fragments, teardrops, stacks and clumps": [
{
"f": "img/w9-fatigue-02-37.jpg",
"c": "Schistocytes (arrows) in microangiopathic hemolysis, with computer-arranged examples on the right.",
"s": "Module 2: Approach to Fatigue Bloody Online Lab, slide 37"
}
]
},
"w9-micro": {
"Iron deficiency: diagnosis and management": [
{
"f": "img/w9-micro-03-22.jpg",
"c": "Iron deficiency film: hypochromic microcytes with pencil cells.",
"s": "Module 3: Approach to Microcytic Anemia, slide 22"
}
],
"Anemia of chronic inflammation": [
{
"f": "img/w9-micro-03-31.jpg",
"c": "Separating iron deficiency from anemia of chronic inflammation with ferritin and iron studies.",
"s": "Module 3: Approach to Microcytic Anemia, slide 31"
}
],
"Sideroblastic anemia and lead poisoning": [
{
"f": "img/w9-micro-03-38.jpg",
"c": "Ring sideroblast on marrow iron stain: blue iron granules around the nucleus of a red cell precursor.",
"s": "Module 3: Approach to Microcytic Anemia, slide 38"
}
],
"Thalassemias: too little globin": [
{
"f": "img/w9-micro-03-51.jpg",
"c": "Thalassemia film: microcytes and target cells.",
"s": "Module 3: Approach to Microcytic Anemia, slide 51"
}
]
},
"w9-normo": {
"The normocytic differential": [
{
"f": "img/w9-normo-04-17.jpg",
"c": "Normocytic anemia sorted by the reticulocyte count.",
"s": "Module 4: Approach to Normocytic Anemia, slide 17"
}
],
"Empty marrow: red cell aplasia and aplastic anemia": [
{
"f": "img/w9-normo-04-26.jpg",
"c": "Aplastic anemia: a fatty, empty marrow biopsy compared with normal cellularity.",
"s": "Module 4: Approach to Normocytic Anemia, slide 26"
}
],
"Abnormal or replaced marrow: MDS and myelophthisis": [
{
"f": "img/w9-normo-04-31.jpg",
"c": "Myelophthisis: teardrop cells and a leucoerythroblastic film.",
"s": "Module 4: Approach to Normocytic Anemia, slide 31"
}
]
},
"w9-macro": {
"What a megaloblast is": [
{
"f": "img/w9-macro-05-8.jpg",
"c": "Normoblastic vs megaloblastic maturation: in megaloblasts the nucleus lags behind the cytoplasm.",
"s": "Module 5: Approach to Macrocytic Anemia, slide 8"
}
],
"Working up megaloblastic anemia": [
{
"f": "img/w9-macro-05-23.jpg",
"c": "Hypersegmented neutrophil, a clue to B12 or folate deficiency.",
"s": "Module 5: Approach to Macrocytic Anemia, slide 23"
}
],
"Non-megaloblastic causes": [
{
"f": "img/w9-macro-05-39.jpg",
"c": "Pseudo-Pelger-Huët (bilobed) neutrophil, pointing to MDS.",
"s": "Module 5: Approach to Macrocytic Anemia, slide 39"
}
]
},
"w9-hemolytic": {
"The two-step approach: DAT, then film": [
{
"f": "img/w9-hemolytic-06-19.jpg",
"c": "After a negative DAT, the blood film points to the cause of hemolysis.",
"s": "Module 6: Approach to Hemolytic Anemia, slide 19"
}
],
"G6PD deficiency": [
{
"f": "img/w9-hemolytic-06-26.jpg",
"c": "G6PD deficiency: bite cells on the film and Heinz bodies on supravital stain.",
"s": "Module 6: Approach to Hemolytic Anemia, slide 26"
}
],
"Hereditary spherocytosis": [
{
"f": "img/w9-hemolytic-06-30.jpg",
"c": "Hereditary spherocytosis: defects in the membrane skeleton proteins that tie the bilayer down.",
"s": "Module 6: Approach to Hemolytic Anemia, slide 30"
}
],
"Infection, mechanical, thermal and PNH": [
{
"f": "img/w9-hemolytic-06-50.jpg",
"c": "Schistocytes from mechanical red cell damage.",
"s": "Module 6: Approach to Hemolytic Anemia, slide 50"
}
]
},
"w9-hgbopathy": {
"Sickle cell disease: genetics and mechanism": [
{
"f": "img/w9-hgbopathy-07-6.jpg",
"c": "Peripheral smear with sickle cells (arrows).",
"s": "Module 7: Hemoglobinopathy, slide 6"
}
],
"Diagnosing hemoglobinopathies": [
{
"f": "img/w9-hgbopathy-07-17.jpg",
"c": "Hemoglobin electrophoresis patterns: normal, β-thalassemia minor, sickle trait and sickle-β+ thalassemia.",
"s": "Module 7: Hemoglobinopathy, slide 17"
}
],
"β-thalassemia": [
{
"f": "img/w9-hgbopathy-07-28.jpg",
"c": "β-thalassemia major film: target cells, a nucleated red cell, microcytosis and hypochromia.",
"s": "Module 7: Hemoglobinopathy, slide 28"
}
],
"α-thalassemia: counting genes": [
{
"f": "img/w9-hgbopathy-07-32.jpg",
"c": "α-thalassemia by number of genes lost, with Hb Barts at birth and HbH in adults.",
"s": "Module 7: Hemoglobinopathy, slide 32"
}
]
},
"w9-mds": {
"What MDS is": [
{
"f": "img/w9-mds-08-4.jpg",
"c": "In MDS the blast stem cell fails to produce normal red cells, white cells and platelets.",
"s": "Module 8: Myelodysplastic Syndrome, slide 4"
}
],
"Diagnosis and the differential": [
{
"f": "img/w9-mds-08-8.jpg",
"c": "Dysplasia in each line: pseudo-Pelger-Huët neutrophils, nuclear bridging in erythroblasts, micromegakaryocytes (not specifically examined).",
"s": "Module 8: Myelodysplastic Syndrome, slide 8"
}
]
},
"w9-pharm": {
"Iron physiology that guides treatment": [
{
"f": "img/w9-pharm-09-13.jpg",
"c": "Iron bioavailability: heme iron is absorbed best; acid and vitamin C help, phytates hinder.",
"s": "Module 9: Pharmacological Treatment of Anemias, slide 13"
}
],
"B12 and folate: absorption and the key distinction": [
{
"f": "img/w9-pharm-09-29.jpg",
"c": "The B12 absorption pathway from stomach to terminal ileum.",
"s": "Module 9: Pharmacological Treatment of Anemias, slide 29"
}
]
},
"w10-hemostasis": {
"Antiplatelet drugs and platelet function disorders": [
{
"f": "img/w10-hemostasis-11-22.jpg",
"c": "Where antiplatelet drugs act: aspirin on cyclooxygenase, clopidogrel on the ADP receptor, abciximab on GP IIb/IIIa.",
"s": "Module 11: Hemostasis, slide 22"
}
],
"Coagulation factors and the classic cascade": [
{
"f": "img/w10-hemostasis-11-26.jpg",
"c": "The classic cascade: extrinsic (TF–VIIa), intrinsic (XII, XI, IX, VIII) and common (X, V, II, fibrinogen) pathways.",
"s": "Module 11: Hemostasis, slide 26"
}
],
"The brakes: natural anticoagulants": [
{
"f": "img/w10-hemostasis-11-32.jpg",
"c": "Protein C pathway: thrombin bound to thrombomodulin activates protein C, which with protein S inactivates Va and VIIIa.",
"s": "Module 11: Hemostasis, slide 32"
}
],
"Fibrinolysis: removing the clot": [
{
"f": "img/w10-hemostasis-11-34.jpg",
"c": "Plasmin breaks cross-linked fibrin into degradation products, including D-dimer.",
"s": "Module 11: Hemostasis, slide 34"
}
]
},
"w10-massive": {
"Approach to bleeding": [
{
"f": "img/w10-massive-12-6.jpg",
"c": "Primary vs secondary hemostasis: platelet plug versus fibrin clot.",
"s": "Module 12: Approach to Massively Bleeding Patient, slide 6"
}
],
"Blood bank tests and informed consent": [
{
"f": "img/w10-massive-12-13.jpg",
"c": "ABO red cell compatibility: which donor groups each recipient can receive.",
"s": "Module 12: Approach to Massively Bleeding Patient, slide 13"
}
],
"Risks of transfusion": [
{
"f": "img/w10-massive-12-36.jpg",
"c": "Non-infectious transfusion reactions grouped by presenting sign.",
"s": "Module 12: Approach to Massively Bleeding Patient, slide 36"
}
]
},
"w10-coagadult": {
"The coagulation tests: PT/INR, aPTT, TT, fibrinogen": [
{
"f": "img/w10-coagadult-13-8.jpg",
"c": "Memorising the cascade: which factors the PTT and the INR measure.",
"s": "Module 13: Approach to Coagulopathy in Adults, slide 8"
}
],
"Physical exam: platelet plug vs fibrin clot": [
{
"f": "img/w10-coagadult-13-29.jpg",
"c": "Primary vs secondary bleeding: site, lesions and timing.",
"s": "Module 13: Approach to Coagulopathy in Adults, slide 29"
}
],
"Interpreting the pattern (and the mixing study)": [
{
"f": "img/w10-coagadult-13-12.jpg",
"c": "Differential diagnosis of an isolated long PTT, an isolated high INR, or both.",
"s": "Module 13: Approach to Coagulopathy in Adults, slide 12"
}
]
},
"w10-coagpeds": {
"Where the child bleeds points to the disorder": [
{
"f": "img/w10-coagpeds-14-6.jpg",
"c": "Types of bleeding and the disorders they suggest in children.",
"s": "Module 14: Coagulopathy in Children, slide 6"
}
],
"Labs, and why newborns have long clotting times": [
{
"f": "img/w10-coagpeds-14-17.jpg",
"c": "Lab findings in congenital factor deficiency, DIC, vitamin K deficiency and liver disease.",
"s": "Module 14: Coagulopathy in Children, slide 17"
}
],
"Scenario 2: hemophilia": [
{
"f": "img/w10-coagpeds-14-26.jpg",
"c": "Hemophilia severity by factor level, with the X-linked inheritance pattern.",
"s": "Module 14: Coagulopathy in Children, slide 26"
}
],
"Scenario 3: von Willebrand disease": [
{
"f": "img/w10-coagpeds-14-38.jpg",
"c": "Types of von Willebrand disease: defect, frequency and inheritance.",
"s": "Module 14: Coagulopathy in Children, slide 38"
}
]
},
"w10-thrombocytopenia": {
"Confirm it, grade it, find the mechanism": [
{
"f": "img/w10-thrombocytopenia-15-11.jpg",
"c": "Causes of thrombocytopenia by mechanism: production, destruction, sequestration, other.",
"s": "Module 15: Approach to Thrombocytopenia, slide 11"
}
],
"Increased destruction: the comparison table": [
{
"f": "img/w10-thrombocytopenia-15-57.jpg",
"c": "Summary: onset, severity and key features of ITP, TTP, HUS, DIC, HIT, splenomegaly and marrow disease.",
"s": "Module 15: Approach to Thrombocytopenia, slide 57"
}
],
"Thrombotic microangiopathies: TTP, HUS, DIC": [
{
"f": "img/w10-thrombocytopenia-15-36.jpg",
"c": "ADAMTS-13 cleaves ultra-large vWF multimers; without it, platelets string together in TTP.",
"s": "Module 15: Approach to Thrombocytopenia, slide 36"
}
],
"Heparin-induced thrombocytopenia (HIT)": [
{
"f": "img/w10-thrombocytopenia-15-52.jpg",
"c": "The 4T score for estimating the probability of HIT.",
"s": "Module 15: Approach to Thrombocytopenia, slide 52"
}
]
},
"w10-thrombosis": {
"Diagnosing DVT": [
{
"f": "img/w10-thrombosis-16-12.jpg",
"c": "DVT algorithm: Wells probability, D-dimer and compression ultrasound.",
"s": "Module 16: Thrombosis, slide 12"
}
],
"Diagnosing PE": [
{
"f": "img/w10-thrombosis-16-17.jpg",
"c": "PE algorithm: pre-test probability, D-dimer, V/Q or CTPA, and leg ultrasound.",
"s": "Module 16: Thrombosis, slide 17"
}
],
"How long to anticoagulate": [
{
"f": "img/w10-thrombosis-16-23.jpg",
"c": "Duration of anticoagulation by risk of recurrence.",
"s": "Module 16: Thrombosis, slide 23"
}
]
},
"w10-anticoag": {
"Who gets anticoagulated, and the trade-off": [
{
"f": "img/w10-anticoag-17-30.jpg",
"c": "Where each anticoagulant acts in the cascade.",
"s": "Module 17: Pharmacology and Reversal of Anticoagulant, slide 30"
}
],
"Low molecular weight heparin (LMWH)": [
{
"f": "img/w10-anticoag-17-14.jpg",
"c": "How heparin and LMWH act through antithrombin on thrombin and factor Xa.",
"s": "Module 17: Pharmacology and Reversal of Anticoagulant, slide 14"
}
],
"Warfarin (vitamin K antagonist)": [
{
"f": "img/w10-anticoag-17-28.jpg",
"c": "Managing a high INR or bleeding on warfarin.",
"s": "Module 17: Pharmacology and Reversal of Anticoagulant, slide 28"
}
],
"Direct oral anticoagulants (DOACs)": [
{
"f": "img/w10-anticoag-17-33.jpg",
"c": "Comparison of warfarin and the DOACs: target, dosing, half-life, renal clearance, interactions.",
"s": "Module 17: Pharmacology and Reversal of Anticoagulant, slide 33"
}
]
},
"w10-appraisal": {
"Evidence-based medicine and study designs": [
{
"f": "img/w10-appraisal-18-3.jpg",
"c": "Research designs: descriptive vs analytical, observational vs experimental.",
"s": "Module 18: Clinical Epidemiology Critical Appraisal, slide 3"
}
],
"Trial phases, protocol and designs": [
{
"f": "img/w10-appraisal-18-19.jpg",
"c": "CONSORT flow diagram: enrolment, allocation, follow-up and analysis.",
"s": "Module 18: Clinical Epidemiology Critical Appraisal, slide 19"
}
],
"P-values, confidence intervals, error and power": [
{
"f": "img/w10-appraisal-18-24.jpg",
"c": "Confidence intervals for a difference: superiority shown when the interval excludes zero.",
"s": "Module 18: Clinical Epidemiology Critical Appraisal, slide 24"
}
],
"Quantifying treatment effects: ARR, RRR, NNT": [
{
"f": "img/w10-appraisal-18-41.jpg",
"c": "Worked example: ARR, RR, RRR and NNT for stroke prevention.",
"s": "Module 18: Clinical Epidemiology Critical Appraisal, slide 41"
}
]
},
"w11-leukocytosis": {
"The master algorithm: lineage and maturity": [
{
"f": "img/w11-leukocytosis-19-11.jpg",
"c": "The whole lecture on one slide: lineage, then maturity, then primary vs secondary. Blasts mean a same-day call.",
"s": "Module 19: Approach to Leukocytosis, slide 11"
},
{
"f": "img/w11-leukocytosis-19-12.jpg",
"c": "AML and ALL arise from blasts (boxed): cells near the top of the tree that should stay in the marrow.",
"s": "Module 19: Approach to Leukocytosis, slide 12"
}
],
"Reactive or neoplastic neutrophilia?": [
{
"f": "img/w11-leukocytosis-19-19.jpg",
"c": "Toxic granulation: coarse dark granules in neutrophils responding to bacterial infection.",
"s": "Module 19: Approach to Leukocytosis, slide 19"
},
{
"f": "img/w11-leukocytosis-19-21.jpg",
"c": "Döhle body (DB): a pale blue patch of rough ER at the edge of the neutrophil cytoplasm.",
"s": "Module 19: Approach to Leukocytosis, slide 21"
}
],
"Lymphocytosis": [
{
"f": "img/w11-leukocytosis-19-28.jpg",
"c": "Reactive lymphocyte in EBV: abundant cytoplasm that seems to wrap around the red cells beside it.",
"s": "Module 19: Approach to Leukocytosis, slide 28"
}
],
"Complications: leukostasis and tumour lysis": [
{
"f": "img/w11-leukocytosis-19-37.jpg",
"c": "Tumour lysis: DNA → uric acid, plus phosphate and potassium spill out. Allopurinol and rasburicase act on the uric acid arm.",
"s": "Module 19: Approach to Leukocytosis, slide 37"
}
]
},
"w11-leukopenia": {
"Counting white cells": [
{
"f": "img/w11-leukopenia-20-6.jpg",
"c": "LHSC reference ranges. Neutropenia and lymphopenia are defined against these absolute counts.",
"s": "Module 20: Approach to Leukopenia, slide 6"
}
]
},
"w11-leukemia": {
"Presentation and work-up": [
{
"f": "img/w11-leukemia-21-17.jpg",
"c": "Myeloid blasts: large cells with fine chromatin and nucleoli. Look for the thin pink Auer rod in the cytoplasm.",
"s": "Module 21: Approach to Leukemia, slide 17"
},
{
"f": "img/w11-leukemia-21-13.jpg",
"c": "Infiltration: skin lesion, gum hypertrophy (typical of monocytic AML) and a mass on CT.",
"s": "Module 21: Approach to Leukemia, slide 13"
}
],
"Classifying acute leukemia": [
{
"f": "img/w11-leukemia-21-22.jpg",
"c": "WHO 2002: AML with t(8;21), inv(16) or t(15;17) is AML whatever the blast count.",
"s": "Module 21: Approach to Leukemia, slide 22"
}
],
"Treating AML, and APL": [
{
"f": "img/w11-leukemia-21-35.jpg",
"c": "APL: t(15;17) joins PML to RARA. ATRA releases the co-repressor so the cell can mature.",
"s": "Module 21: Approach to Leukemia, slide 35"
}
],
"CML: one translocation, one pill": [
{
"f": "img/w11-leukemia-21-46.jpg",
"c": "t(9;22): BCR (chromosome 22) joins ABL (chromosome 9). Different breakpoints give p190, p210 and p230 proteins.",
"s": "Module 21: Approach to Leukemia, slide 46"
},
{
"f": "img/w11-leukemia-21-49.jpg",
"c": "Survival in CML by era: the imatinib cohort (top line) at about 95% versus far lower in earlier decades.",
"s": "Module 21: Approach to Leukemia, slide 49"
}
],
"CLL: diagnosis": [
{
"f": "img/w11-leukemia-21-58.jpg",
"c": "CLL film: small lymphocytes with clumped chromatin and a smudge cell.",
"s": "Module 21: Approach to Leukemia, slide 58"
}
]
},
"w11-pedsleuk": {
"How leukemia shows up in a child": [
{
"f": "img/w11-pedsleuk-22-9.jpg",
"c": "ALL marrow: sheets of uniform lymphoblasts replacing normal marrow next to bone.",
"s": "Module 22: Leukemia in Pediatrics, slide 9"
}
],
"Why ALL became a success story": [
{
"f": "img/w11-pedsleuk-22-12.jpg",
"c": "Each cooperative-group era pushed childhood ALL survival higher, from under 10% to over 80%.",
"s": "Module 22: Leukemia in Pediatrics, slide 12"
}
],
"Risk stratification in ALL": [
{
"f": "img/w11-pedsleuk-22-22.jpg",
"c": "MRD after induction predicts outcome: MRD-negative (≤0.01%) about 88% vs about 30% when MRD is over 1%.",
"s": "Module 22: Leukemia in Pediatrics, slide 22"
},
{
"f": "img/w11-pedsleuk-22-23.jpg",
"c": "Remission is not cure: 10¹⁰ cells can remain below the detection line, so therapy continues long after the marrow looks normal.",
"s": "Module 22: Leukemia in Pediatrics, slide 23"
}
],
"Targeted and immune therapy": [
{
"f": "img/w11-pedsleuk-22-38.jpg",
"c": "Targeting ALL surface markers: naked antibodies, inotuzumab (drug conjugate), blinatumomab (BiTE), CAR-T cells.",
"s": "Module 22: Leukemia in Pediatrics, slide 38"
}
],
"Pediatric AML: a harder disease": [
{
"f": "img/w11-pedsleuk-22-49.jpg",
"c": "Pediatric AML survival has improved by era but plateaus around 55%, well below ALL.",
"s": "Module 22: Leukemia in Pediatrics, slide 49"
}
]
},
"w11-testing": {
"Bone marrow sampling and the five tests": [
{
"f": "img/w11-testing-23-12.jpg",
"c": "Normal aspirate: mixed red and myeloid precursors at all stages, no dysplasia.",
"s": "Module 23: Specialized Testing for Hematological Malignancies, slide 12"
}
],
"Aplastic anemia": [
{
"f": "img/w11-testing-23-15.jpg",
"c": "Aplastic anemia core: almost all fat, no precursors or megakaryocytes.",
"s": "Module 23: Specialized Testing for Hematological Malignancies, slide 15"
}
],
"Fanconi anemia vs dyskeratosis congenita": [
{
"f": "img/w11-testing-23-27.jpg",
"c": "Fanconi anemia: thumb and radial ray defects alongside marrow failure.",
"s": "Module 23: Specialized Testing for Hematological Malignancies, slide 27"
}
],
"APL: the lab picture and why it bleeds": [
{
"f": "img/w11-testing-23-40.jpg",
"c": "APL promyelocytes: heavily granular cytoplasm and folded nuclei.",
"s": "Module 23: Specialized Testing for Hematological Malignancies, slide 40"
},
{
"f": "img/w11-testing-23-36.jpg",
"c": "FISH with PML and RARA probes: fused signals confirm t(15;17).",
"s": "Module 23: Specialized Testing for Hematological Malignancies, slide 36"
}
]
},
"w11-thrombocytosis": {
"Work-up: secondary causes first": [
{
"f": "img/w11-thrombocytosis-24-20.jpg",
"c": "Only after secondary causes are excluded: film for other lineages, driver mutations, then marrow.",
"s": "Module 24: Approach to Thrombocytosis, slide 20"
}
]
},
"w11-mpn": {
"Driver mutations and JAK2": [
{
"f": "img/w11-mpn-25-13.jpg",
"c": "BCR-ABL in all CML; JAK2 or MPL in about 97% of PV, 50% of ET and 60% of PMF.",
"s": "Module 25: Myeloproliferative Neoplasm, slide 13"
},
{
"f": "img/w11-mpn-25-22.jpg",
"c": "Normal JAK2 signals only when EPO binds; JAK2 V617F signals with no EPO at all.",
"s": "Module 25: Myeloproliferative Neoplasm, slide 22"
}
],
"Myelofibrosis": [
{
"f": "img/w11-mpn-25-36.jpg",
"c": "Teardrop cells: red cells deformed squeezing out of a fibrotic marrow.",
"s": "Module 25: Myeloproliferative Neoplasm, slide 36"
},
{
"f": "img/w11-mpn-25-37.jpg",
"c": "Leukoerythroblastic film: a nucleated red cell (erythroblast) and myelocytes in peripheral blood.",
"s": "Module 25: Myeloproliferative Neoplasm, slide 37"
},
{
"f": "img/w11-mpn-25-39.jpg",
"c": "Reticulin stain of a myelofibrosis marrow: a dense web of black fibres.",
"s": "Module 25: Myeloproliferative Neoplasm, slide 39"
}
],
"Natural history: where MPNs go": [
{
"f": "img/w11-mpn-25-40.jpg",
"c": "PV and ET progress to MF in 10–20%; MF transforms to AML in 8–30%.",
"s": "Module 25: Myeloproliferative Neoplasm, slide 40"
}
]
},
"w11-erythrocytosis": {
"Erythropoietin: the oxygen thermostat": [
{
"f": "img/w11-erythrocytosis-26-7.jpg",
"c": "Hypoxia → kidney pericytes make EPO → EPO acts on EPO-dependent progenitors (CFU-E to basophilic erythroblast).",
"s": "Module 26: Approach to Erythrocytosis, slide 7"
}
],
"The work-up: EPO first, then JAK2": [
{
"f": "img/w11-erythrocytosis-26-25.jpg",
"c": "EPO level and JAK2 V617F split PV from secondary erythrocytosis.",
"s": "Module 26: Approach to Erythrocytosis, slide 25"
}
],
"Polycythemia vera: features and treatment": [
{
"f": "img/w11-erythrocytosis-26-30.jpg",
"c": "PV thrombosis: arterial, venous (incl. unusual sites) and microcirculatory (erythromelalgia).",
"s": "Module 26: Approach to Erythrocytosis, slide 30"
},
{
"f": "img/w11-erythrocytosis-26-34.jpg",
"c": "PV treatment by thrombosis risk: everyone gets ASA 81 and Hct <0.45; age ≥60 or prior clot → hydroxyurea.",
"s": "Module 26: Approach to Erythrocytosis, slide 34"
}
]
},
"w12-lad": {
"What counts as lymphadenopathy": [
{
"f": "img/w12-lad-27-5.jpg",
"c": "Lymph node structure: follicles in the cortex filter lymph arriving through afferent vessels",
"s": "Module 27: Approach to Lymphadenopathy, slide 5"
}
],
"Location points to the cause": [
{
"f": "img/w12-lad-27-15.jpg",
"c": "Head and neck node groups, what each drains, and their differentials; supraclavicular nodes drain the chest and abdomen",
"s": "Module 27: Approach to Lymphadenopathy, slide 15"
},
{
"f": "img/w12-lad-27-16.jpg",
"c": "Arm nodes: epitrochlear (ulnar forearm and hand) and axillary (breast, arm); infraclavicular nodes are highly suspicious for lymphoma",
"s": "Module 27: Approach to Lymphadenopathy, slide 16"
}
],
"Work-up algorithm and when to biopsy": [
{
"f": "img/w12-lad-27-23.jpg",
"c": "The work-up algorithm: observe benign-looking nodes for 2 weeks; persistent or suspicious nodes get tests, then biopsy",
"s": "Module 27: Approach to Lymphadenopathy, slide 23"
}
]
},
"w12-mediastinal": {
"Differential by compartment: the 5 Ts": [
{
"f": "img/w12-mediastinal-28-11.jpg",
"c": "Differential by compartment: the 5 Ts in front, nodes and cysts in the middle, neurogenic tumours behind",
"s": "Module 28: Approach to Mediastinal Mass, slide 11"
},
{
"f": "img/w12-mediastinal-28-12.jpg",
"c": "Age matters: lymphoma (red) dominates anterior masses under 40; thymoma (green) dominates over 40",
"s": "Module 28: Approach to Mediastinal Mass, slide 12"
}
],
"Physical exam and complications of a big mass": [
{
"f": "img/w12-mediastinal-28-17.jpg",
"c": "SVC obstruction: a mass blocks the SVC, so the face, neck and upper chest swell and collateral veins distend",
"s": "Module 28: Approach to Mediastinal Mass, slide 17"
},
{
"f": "img/w12-mediastinal-28-19.jpg",
"c": "Horner syndrome: small pupil and drooping lid on the affected side",
"s": "Module 28: Approach to Mediastinal Mass, slide 19"
}
],
"Investigations: markers, imaging, biopsy": [
{
"f": "img/w12-mediastinal-28-22.jpg",
"c": "The case CXR: widened mediastinum from a large anterior mass",
"s": "Module 28: Approach to Mediastinal Mass, slide 22"
}
]
},
"w12-lymphclass": {
"Hodgkin lymphoma: Reed-Sternberg cells and the subtypes": [
{
"f": "img/w12-lymphclass-29-16.jpg",
"c": "Nodular sclerosis HL: collagen bands, the owl-eye Reed-Sternberg cell, and CD15/CD30 staining",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 16"
}
],
"Three NHLs to know": [
{
"f": "img/w12-lymphclass-29-9.jpg",
"c": "DLBCL: sheets of large cells with visible nucleoli; the normal node architecture is gone",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 9"
},
{
"f": "img/w12-lymphclass-29-10.jpg",
"c": "CLL/SLL: small mature lymphocytes, with smudge cells on the blood smear",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 10"
}
],
"Lab tests: IHC, flow and FISH": [
{
"f": "img/w12-lymphclass-29-32.jpg",
"c": "CD3 immunostain: T cells fill the paracortex; the B-cell follicles stay unstained",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 32"
},
{
"f": "img/w12-lymphclass-29-48.jpg",
"c": "Flow cytometry in follicular lymphoma: CD19+ CD10+ B cells that are lambda-positive, kappa-negative (monoclonal)",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 48"
},
{
"f": "img/w12-lymphclass-29-53.jpg",
"c": "Starry-sky pattern: suspect Burkitt lymphoma and order FISH for MYC",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 53"
}
],
"The CD5 / CD10 table for B-cell lymphomas": [
{
"f": "img/w12-lymphclass-29-33.jpg",
"c": "Two markers (CD5, CD10) plus one clue sort the common B-cell lymphomas",
"s": "Module 29: Classification and Diagnostic Testing for Lymphoma, slide 33"
}
]
},
"w12-lymphoma": {
"Diagnosis and staging work-up": [
{
"f": "img/w12-lymphoma-30-16.jpg",
"c": "Ann Arbor: the diaphragm separates stage II from III; organ involvement is IV; A or B for symptoms",
"s": "Module 30: Approach to Lymphoma, slide 16"
},
{
"f": "img/w12-lymphoma-30-19.jpg",
"c": "CT-PET: abdominal nodes (arrows) light up with FDG",
"s": "Module 30: Approach to Lymphoma, slide 19"
}
],
"Prognostic scores": [
{
"f": "img/w12-lymphoma-30-21.jpg",
"c": "IPI for DLBCL (APLES): 0 factors 92%, 1–2 82%, 3–5 58% 4-year survival",
"s": "Module 30: Approach to Lymphoma, slide 21"
}
],
"Treatment by lymphoma": [
{
"f": "img/w12-lymphoma-30-46.jpg",
"c": "Early HL: 2 ABVD + 20 Gy if favourable, 4 ABVD + 30 Gy if any risk factor; >90% cure",
"s": "Module 30: Approach to Lymphoma, slide 46"
}
],
"Three cases": [
{
"f": "img/w12-lymphoma-30-38.jpg",
"c": "Case 1 CXR: widened mediastinum from a Hodgkin lymphoma mass (arrows)",
"s": "Module 30: Approach to Lymphoma, slide 38"
}
]
},
"w12-myeloma": {
"Plasma cells and the M-protein": [
{
"f": "img/w12-myeloma-31-21.jpg",
"c": "How the myeloma clone causes lytic lesions, hypercalcemia, cytopenias, infection and renal failure",
"s": "Module 31: Multiple Myeloma, slide 21"
}
],
"The spectrum: MGUS to plasma cell leukemia": [
{
"f": "img/w12-myeloma-31-19.jpg",
"c": "The progression: normal plasma cell → MGUS → smoldering → active myeloma → plasma cell leukemia",
"s": "Module 31: Multiple Myeloma, slide 19"
},
{
"f": "img/w12-myeloma-31-32.jpg",
"c": "Telling MGUS, smoldering myeloma, overt myeloma and plasma cell leukemia apart: CRAB and marrow plasma cells",
"s": "Module 31: Multiple Myeloma, slide 32"
}
],
"Clinical features": [
{
"f": "img/w12-myeloma-31-26.jpg",
"c": "Presenting features: M-protein 97%, anemia 73%, lytic lesions 66%, bone pain 58%",
"s": "Module 31: Multiple Myeloma, slide 26"
}
],
"Investigations": [
{
"f": "img/w12-myeloma-31-30.jpg",
"c": "Protein electrophoresis: a broad normal gamma region (left) vs a sharp M-spike (right)",
"s": "Module 31: Multiple Myeloma, slide 30"
}
]
},
"w12-radonc": {
"How radiation kills cells": [
{
"f": "img/w12-radonc-33-14.jpg",
"c": "Direct and indirect (free radical) DNA damage, and what it does to cells and organs",
"s": "Module 33: Principles of Radiation Oncology, slide 14"
}
],
"Curative and palliative radiation": [
{
"f": "img/w12-radonc-33-25.jpg",
"c": "Skin reaction confined to the treatment field: erythema with moist desquamation after weeks of radiotherapy",
"s": "Module 33: Principles of Radiation Oncology, slide 25"
}
],
"Modern delivery and the team": [
{
"f": "img/w12-radonc-33-41.jpg",
"c": "Modern planning shapes the dose ('dose painting') to spare the heart and lungs",
"s": "Module 33: Principles of Radiation Oncology, slide 41"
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


/* ================= WEEK 9 VISUALS: red cells and anemia ================= */
Object.assign(VTXT,{
w9mcv:['Is it anemia, and which MCV column?','Choose the sex, then drag the hemoglobin and MCV sliders. Tap a cause in the lit column to see the clue that points to it.','Anemia is a description, not a diagnosis. Hb <135 (men) or <115 (women) confirms it; the MCV then picks the differential: <79 micro, 79–97 normo, >97 macro (this lab\'s range).'],
w9iron:['Empty stores vs locked stores: reading iron studies','Pick a pattern. The top shows where the iron is; the rows show each test as low, normal or high. Then drag the ferritin slider to run the slide\'s algorithm.','Both conditions starve the marrow of iron. In iron deficiency the stores are empty (ferritin low, TIBC high); in chronic inflammation hepcidin locks iron inside the cells (ferritin normal to high, TIBC low to normal).'],
w9dat:['Hemolysis in two steps: DAT, then the film','Step 1: choose the DAT result. If it is negative, step 2: choose what the film shows.','A positive DAT means antibody or complement is on the red cell (IgG = warm AIHA, C3 only = cold agglutinin disease). A negative DAT sends you to the film, where the cell shape names the cause.'],
w9alpha:['α-thalassemia: count the genes','Tap how many of the 4 α genes are lost. Watch the α chains run out and the leftover chains pair up with each other.','Severity is simply how many α genes are lost: 1 silent carrier, 2 trait, 3 HbH disease, 4 hydrops fetalis. Leftover β chains form HbH (β₄); leftover fetal γ chains form Hb Barts (γ₄).'],
w9b12:['Where B12 absorption breaks, and how to tell it from folate','Pick a scenario. Follow B12 through the gut; a cross marks where the path breaks. The tiles below show MMA, homocysteine and the risk to nerves.','B12 needs acid, intrinsic factor and the terminal ileum. MMA and homocysteine are both high in B12 deficiency; only homocysteine is high in folate deficiency, and only B12 deficiency damages nerves.']
});
SIDE.add('w9alpha');SIDE.add('w9b12');

/* ---- MCV sorter ---- */
V.w9mcv=el=>{
 const b=frame(el,{t:'Is it anemia, and which MCV column?'});
 const BIN=[
  {n:'Microcytic',r:'MCV <79 fL',c:'var(--iod)',nx:'Too little hemoglobin is made: too little heme or too little globin (TAILS).',
   cs:[['Iron deficiency','High RDW, often high platelets, and a reason to bleed. First test: serum ferritin.'],
       ['Thalassemia','RBC count normal or high, RDW normal (cells uniformly small), platelets normal. Iron does nothing.'],
       ['Sideroblastic anemia','Ring sideroblasts in the marrow; Pappenheimer bodies on the film.'],
       ['Lead poisoning','Basophilic stippling. Ask about old paint, industrial work or non-prescribed remedies.'],
       ['Anemia of chronic disease','In brackets on the slide: normocytic or mildly microcytic (MCV rarely <75 fL), ferritin normal to high.']]},
  {n:'Normocytic',r:'MCV 79–97 fL',c:'var(--ok)',nx:'Next test: the reticulocyte count. High = loss or destruction; low or normal = production problem.',
   cs:[['Hemolytic anemias','High retics, high bilirubin and LDH, low haptoglobin. Jaundice and a big spleen hint at it.'],
       ['Blood loss','High retics: a healthy marrow replacing what was lost.'],
       ['Marrow production disorders','Retics low or normal despite anemia: aplasia, MDS, a replaced marrow.'],
       ['Anemia of chronic disease','Retics low or normal, ferritin normal to high, signs of the inflammatory disease.'],
       ['MDS','In brackets on the slide here, and also in the macrocytic column.']]},
  {n:'Macrocytic',r:'MCV >97 fL',c:'var(--vio)',nx:'First sort: megaloblastic (B12, folate, drugs, MDS) or not (liver, alcohol, retics, thyroid).',
   cs:[['B12 or folate deficiency','Megaloblastic: oval macrocytes and hypersegmented neutrophils. Check B12, RBC folate, MMA and homocysteine.'],
       ['Liver disease or alcohol','Non-megaloblastic. Liver: extra lipid in the membrane, target cells. Alcohol: direct marrow toxicity.'],
       ['Hypothyroidism','Non-megaloblastic. Cold intolerance, weight gain, constipation; can coexist with pernicious anemia.'],
       ['Reticulocytosis','Reticulocytes are larger than mature cells, so a burst of them raises the MCV.'],
       ['MDS','Older patient, slight macrocytic anemia; needs marrow morphology and cytogenetics.']]}];
 let sex=0,hb=98,mcv=72,sel=null;
 b.innerHTML=pills(['Man','Woman'],sex)+`<svg viewBox="0 0 480 150" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Hemoglobin: <b class="hbv"></b> g/L</label><input type="range" min="60" max="170" step="1" value="${hb}" class="rng2 rhb" aria-label="Hemoglobin"><label class="small" style="display:block">MCV: <b class="mcvv"></b> fL</label><input type="range" min="60" max="120" step="1" value="${mcv}" class="rng2 rmcv" aria-label="MCV"></div>
 <div class="mcols" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),cols=b.querySelector('.mcols'),info=b.querySelector('.vinfo');
 const binOf=m=>m<79?0:m<=97?1:2;
 const draw=()=>{
  const cut=sex?115:135,an=hb<cut,bi=binOf(mcv);
  b.querySelector('.hbv').textContent=hb;b.querySelector('.mcvv').textContent=mcv;
  const XH=v=>40+(v-60)/110*420,XM=v=>40+(v-60)/60*420;
  let g=T(40,20,'Hemoglobin (g/L)',{s:12,w:700})+T(460,20,an?'anemia':'not anemic',{a:'end',s:12,w:800,c:an?'var(--bad)':'var(--ok)'});
  g+=`<rect x="40" y="28" width="420" height="16" rx="8" fill="var(--panel)" stroke="var(--line)"/><rect x="40" y="28" width="${XH(cut)-40}" height="16" rx="8" fill="var(--bad-bg)"/>`;
  g+=`<rect x="40" y="31" width="${Math.max(4,XH(hb)-40)}" height="10" rx="5" fill="${an?'var(--bad)':'var(--ok)'}" class="tr"/>`;
  g+=`<line x1="${XH(cut)}" x2="${XH(cut)}" y1="24" y2="50" stroke="var(--ink)" stroke-width="2"/>`+T(XH(cut),62,`cut-off ${cut} (${sex?'women':'men'})`,{a:'middle',s:11,c:'var(--mute)'});
  g+=T(40,86,'MCV (fL)',{s:12,w:700});
  [[60,79],[79,97],[97,120]].forEach(([a,z],k)=>{g+=`<rect x="${XM(a)}" y="94" width="${XM(z)-XM(a)}" height="22" fill="${BIN[k].c}" opacity="${k===bi?.9:.22}" class="tr"/>`+T((XM(a)+XM(z))/2,109,BIN[k].n,{a:'middle',s:11.5,w:700,c:k===bi?'#fff':'var(--ink)'});});
  [79,97].forEach(v=>{g+=T(XM(v),132,v,{a:'middle',s:11,c:'var(--mute)'});});
  g+=`<path d="M${XM(mcv)} 92 l-6 -9 h12 z" fill="var(--saf)"/><line x1="${XM(mcv)}" x2="${XM(mcv)}" y1="92" y2="118" stroke="var(--saf)" stroke-width="2.5"/>`+T(XM(mcv),146,mcv+' fL',{a:'middle',s:12,w:800,c:'var(--saf)'});
  sv.innerHTML=g;
  cols.innerHTML=BIN.map((B,k)=>`<div style="display:flex;flex-direction:column;gap:5px;opacity:${k===bi?1:.45}"><b style="font:700 13px 'Inter Tight';color:${B.c}">${B.n}<span style="display:block;font-weight:600;color:var(--mute);font-size:11.5px">${B.r}</span></b>${B.cs.map((c,j)=>`<button class="pill ${sel&&sel[0]===k&&sel[1]===j?'on':''}" data-k="${k}" data-j="${j}" style="border-radius:10px;text-align:left;font-size:12.5px;padding:6px 9px;min-height:32px;line-height:1.25">${c[0]}</button>`).join('')}</div>`).join('');
  cols.querySelectorAll('button').forEach(x=>x.onclick=()=>{sel=[+x.dataset.k,+x.dataset.j];draw();});
  const B=BIN[bi];
  let h=an?`<b>Hb ${hb} g/L in a ${sex?'woman':'man'}: anemia</b> (below ${cut}). MCV ${mcv} fL puts it in the <b>${B.n.toLowerCase()}</b> column. ${B.nx}`:`<b>Hb ${hb} g/L in a ${sex?'woman':'man'}: not anemic</b> by the LHSC cut-off (${cut}). The MCV differential is for working up an anemia.`;
  if(sel)h+=`<div class="rx">${BIN[sel[0]].cs[sel[1]][0]} (${BIN[sel[0]].n.toLowerCase()}): ${BIN[sel[0]].cs[sel[1]][1]}</div>`;
  info.innerHTML=h;
 };
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{sex=+p.dataset.i;setPills(b.querySelector('.pills'),sex);draw();});
 b.querySelector('.rhb').oninput=e=>{hb=+e.target.value;draw();};
 b.querySelector('.rmcv').oninput=e=>{mcv=+e.target.value;sel=null;draw();};
 draw();
};

/* ---- Iron studies: empty stores vs locked stores ---- */
V.w9iron=el=>{
 const b=frame(el,{t:'Empty stores vs locked stores: reading iron studies'});
 // L = low, N = normal, H = high; two letters = a range
 const ROWS=['Serum iron','TIBC (transferrin)','Saturation','Ferritin','sTfR','sTfR / log ferritin'];
 const M=[
  {n:'Normal',v:['N','N','N','N','N','N'],st:5,tf:6,fill:3,blk:0,x:'Stores hold iron, ferroportin lets it out, and transferrin carries it to the marrow.'},
  {n:'Iron deficiency',v:['L','H','L','L','H','H'],st:0,tf:9,fill:1,blk:0,x:'<b>Stores are empty.</b> Ferritin (the store) is low. The liver makes more transferrin to grab scarce iron, so TIBC is high but saturation is low. The marrow wants iron, so sTfR is high (ratio >2).'},
  {n:'Chronic inflammation',v:['L','LN','L','NH','N','L'],st:9,tf:4,fill:1,blk:1,x:'<b>Stores are full but locked.</b> IL-6 makes the liver overproduce hepcidin, which blocks ferroportin. Iron is trapped in gut cells and macrophages (ferritin normal to high), TIBC is low to normal, and the marrow is starved anyway (functional iron deficiency). Ratio <1.'},
  {n:'Both',v:['L','L','L','LN','NH','H'],st:2,tf:4,fill:1,blk:1,x:'<b>Chronic disease with true iron deficiency.</b> Hepcidin blocks release and the stores are also low. Ferritin falls only to low or normal (it is an acute phase reactant), so the sTfR ratio (>2) is what reveals the iron deficiency.'}];
 let m=1,fer=20,ratio=null;
 b.innerHTML=pills(M.map(x=>x.n),m)+`<svg viewBox="0 0 480 290" class="vz"><g class="mech"></g><g class="labs"></g></svg>
 <div><label class="small" style="display:block;margin-top:4px">Ferritin algorithm (anemia + inflammation + transferrin saturation &lt;16%): ferritin <b class="fv"></b> µg/L</label><input type="range" min="5" max="250" step="1" value="${fer}" class="rng2 rf" aria-label="Ferritin"><div class="vctl rat" style="justify-content:flex-start"></div></div><div class="vinfo"></div>`;
 const mech=b.querySelector('.mech'),labs=b.querySelector('.labs'),info=b.querySelector('.vinfo'),rat=b.querySelector('.rat');
 const drawLabs=()=>{const R=M[m];let g='';
  const x0=185,w=280,seg=w/3;
  g+=T(x0+seg/2,132,'low',{a:'middle',s:11,c:'var(--mute)'})+T(x0+seg*1.5,132,'normal',{a:'middle',s:11,c:'var(--mute)'})+T(x0+seg*2.5,132,'high',{a:'middle',s:11,c:'var(--mute)'});
  ROWS.forEach((r,k)=>{const y=142+k*24,v=R.v[k];
   g+=T(10,y+13,r,{s:12,w:600});
   g+=`<rect x="${x0}" y="${y}" width="${w}" height="18" rx="9" fill="var(--panel)" stroke="var(--line)"/><rect x="${x0+seg}" y="${y}" width="${seg}" height="18" fill="var(--ok-bg)"/>`;
   const a='LNH'.indexOf(v[0]),z='LNH'.indexOf(v[v.length-1]);
   const col=v==='N'?'var(--ok)':v.includes('H')&&!v.includes('L')?'var(--saf)':v.includes('L')&&!v.includes('H')?'var(--iod)':'var(--vio)';
   g+=`<rect x="${x0+a*seg+6}" y="${y+3}" width="${(z-a+1)*seg-12}" height="12" rx="6" fill="${col}" class="tr"/>`;
   const ar=v==='L'?'↓ low':v==='H'?'↑ high':v==='N'?'normal':v==='LN'?'↓ to normal':'normal to ↑';
   g+=T(x0+(a+z+1)*seg/2,y+13,ar,{a:'middle',s:11,w:800,c:'#fff'});});
  labs.innerHTML=g;};
 const cellG=(x,y,w,h,lab,st,blk,t,full)=>{let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>`+T(x+w/2,y-6,lab,{a:'middle',s:11.5,w:700});
  for(let k=0;k<st;k++)g+=`<circle cx="${x+14+(k%5)*12}" cy="${y+16+Math.floor(k/5)*14}" r="4.5" fill="#b5651d"/>`;
  // ferroportin channel on the right wall
  g+=`<rect x="${x+w-6}" y="${y+h/2-9}" width="12" height="18" rx="3" fill="var(--sla)"/>`;
  if(blk)g+=`<circle cx="${x+w+9}" cy="${y+h/2}" r="7" fill="var(--bad)"/>`+T(x+w+9,y+h/2+4,'H',{a:'middle',s:10,w:800,c:'#fff'});
  return g;};
 const drawMech=t=>{const R=M[m];let g='';
  // vessel
  g+=`<rect x="20" y="88" width="440" height="20" rx="10" fill="#fbe3e3"/>`+T(24,121,'blood (transferrin)',{s:11,c:'var(--mute)'});
  g+=cellG(24,26,74,46,'gut cell',Math.min(R.st,5),R.blk)+cellG(140,26,74,46,'macrophage',R.st,R.blk);
  g+=`<path d="M${24+74+6} 49 q8 0 8 39" stroke="var(--line)" stroke-width="2" fill="none"/><path d="M${140+74+6} 49 q8 0 8 39" stroke="var(--line)" stroke-width="2" fill="none"/>`;
  if(R.blk)g+=T(240,28,'hepcidin (H)',{s:11,w:700,c:'var(--bad)'})+T(240,42,'blocks ferroportin',{s:11,w:700,c:'var(--bad)'})+T(240,58,'from liver, via IL-6',{s:10.5,c:'var(--mute)'});
  else g+=T(240,42,'ferroportin open',{s:11,w:700,c:'var(--ok)'});
  // marrow
  const starved=m>0;
  g+=`<rect x="388" y="20" width="76" height="52" rx="14" fill="${starved?'var(--bad-bg)':'var(--ok-bg)'}" stroke="${starved?'var(--bad)':'var(--ok)'}" stroke-width="2"/>`+T(426,42,'marrow',{a:'middle',s:12,w:700})+T(426,58,starved?'starved':'fed',{a:'middle',s:11,w:800,c:starved?'var(--bad)':'var(--ok)'});
  g+=`<path d="M426 88 V76" stroke="var(--line)" stroke-width="2"/>`;
  // transferrin carriers moving right
  for(let k=0;k<R.tf;k++){const x=30+((k*440/R.tf+t*34)%420),f=k<R.fill;g+=`<circle cx="${x}" cy="98" r="6" fill="${f?'#b5651d':'var(--panel)'}" stroke="#b5651d" stroke-width="2"/>`;}
  mech.innerHTML=g;};
 const algo=()=>{b.querySelector('.fv').textContent=fer;let s='',pick=null;
  if(fer<30){s='Ferritin &lt;30: <b>iron deficiency</b>.';pick=1;rat.innerHTML='';}
  else if(fer>100){s='Ferritin &gt;100: <b>anemia of chronic disease</b>.';pick=2;rat.innerHTML='';}
  else{s='Ferritin 30–100: not decided yet. <b>Check the soluble transferrin receptor</b> (sTfR / log ferritin).';
   rat.innerHTML=`<span class="small">Ratio:</span>`+pills(['>2','<1'],ratio===null?-1:ratio,'sm');
   rat.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{ratio=+p.dataset.i;draw(true);});
   if(ratio===0){s+=' Ratio &gt;2: <b>chronic disease with true iron deficiency</b>.';pick=3;}else if(ratio===1){s+=' Ratio &lt;1: <b>chronic disease alone</b>.';pick=2;}}
  return [s,pick];};
 const draw=(fromAlgo)=>{const [s,pick]=algo();if(fromAlgo&&pick!==null)m=pick;setPills(b.querySelector('.pills'),m);drawLabs();drawMech(0);
  info.innerHTML=`<b>${M[m].n}:</b> ${M[m].x}<div class="rx">${s}</div>`;};
 let lp=null;
 b.querySelectorAll('.pills .pill').forEach(p=>{if(p.closest('.rat'))return;p.onclick=()=>{m=+p.dataset.i;draw(false);};});
 b.querySelector('.rf').oninput=e=>{fer=+e.target.value;ratio=null;draw(true);};
 lp=loop(el,t=>drawMech(t));
 draw(true);
};

/* ---- Hemolysis: DAT then film ---- */
V.w9dat=el=>{
 const b=frame(el,{t:'Hemolysis in two steps: DAT, then the film'});
 const DAT=['Positive: IgG','Positive: C3 only','Negative'];
 const FILM=[
  {n:'Spherocytes',th:'AIHA, hereditary spherocytosis, burns, PNH, liver disease',nx:'DAT, HS/PNH screen, liver tests',k:'sph'},
  {n:'Elliptocytes',th:'Hereditary elliptocytosis',nx:'None listed',k:'ell'},
  {n:'Sickle cells',th:'Sickle cell disease (not trait)',nx:'Sickledex, Hb electrophoresis',k:'sic'},
  {n:'Schistocytes',th:'DIC, TTP, HUS, mechanical valve, drugs',nx:'INR/PTT/fibrinogen, renal function, echo',k:'sch'},
  {n:'Bite cells',th:'G6PD deficiency, PK deficiency, drugs',nx:'G6PD level',k:'bit'},
  {n:'Targets, stippling',th:'Thalassemia',nx:'Hb electrophoresis, gene sequencing, metals',k:'tar'}];
 let d=2,f=0;
 const rbc=(x,y,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d64545"/><circle cx="${x}" cy="${y}" r="${r*.42}" fill="#f2a7a7"/>`;
 const shape=(k,x,y)=>{switch(k){
  case 'sph':return `<circle cx="${x}" cy="${y}" r="9.5" fill="#b52f2f"/>`;
  case 'ell':return `<ellipse cx="${x}" cy="${y}" rx="16" ry="8" fill="#d64545"/><ellipse cx="${x}" cy="${y}" rx="7" ry="3" fill="#f2a7a7"/>`;
  case 'sic':return `<path d="M${x-16} ${y+4} Q${x} ${y-18} ${x+16} ${y+4} Q${x} ${y-6} ${x-16} ${y+4}Z" fill="#b52f2f"/>`;
  case 'sch':return `<path d="M${x-12} ${y+8} L${x-2} ${y-11} L${x+12} ${y+6} Q${x} ${y-1} ${x-12} ${y+8}Z" fill="#c43c3c"/>`;
  case 'bit':return `<path d="M${x+9} ${y-9.5} A13 13 0 1 0 ${x+12.5} ${y+3} A6 6 0 0 1 ${x+9} ${y-9.5}Z" fill="#d64545"/><circle cx="${x-2}" cy="${y}" r="4.5" fill="#f2a7a7"/>`;
  case 'tar':return `<circle cx="${x}" cy="${y}" r="13" fill="#d64545"/><circle cx="${x}" cy="${y}" r="8" fill="#f2a7a7"/><circle cx="${x}" cy="${y}" r="3.6" fill="#d64545"/>`;}};
 b.innerHTML=`<div class="vctl"><span class="small">Step 1 · DAT</span>${pills(DAT,d,'sm')}</div><div class="vctl filmc"></div><svg viewBox="0 0 480 210" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),fc=b.querySelector('.filmc');
 const draw=()=>{
  setPills(b.querySelector('.vctl'),d);
  fc.innerHTML=d===2?`<span class="small">Step 2 · film</span>${pills(FILM.map(x=>x.n),f,'sm')}`:'';
  fc.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{f=+p.dataset.i;draw();});
  const pos=d<2;let g='';
  // step 1 panel: the DAT tube
  g+=`<rect x="6" y="6" width="200" height="198" rx="14" fill="var(--panel)" stroke="var(--line)"/>`+T(106,26,'Step 1: DAT',{a:'middle',s:13,w:800});
  g+=T(106,42,'cells + anti-IgG / C3',{a:'middle',s:11,c:'var(--mute)'});
  const P=pos?[[78,96],[104,90],[90,118],[118,116],[132,94]]:[[48,90],[150,84],[90,130],[160,150],[56,160]];
  P.forEach(([x,y])=>{g+=rbc(x,y);if(pos){for(let a=0;a<4;a++){const an=a*1.57+.6;const cx=x+15*Math.cos(an),cy=y+15*Math.sin(an);g+=d===0?`<path d="M${cx} ${cy} l3 -5 M${cx} ${cy} l-3 -5 M${cx} ${cy} v5" stroke="var(--vio)" stroke-width="2" stroke-linecap="round"/>`:`<circle cx="${cx}" cy="${cy}" r="3" fill="var(--iod)"/>`;}}});
  if(pos)[[[78,96],[104,90]],[[90,118],[118,116]],[[104,90],[132,94]],[[78,96],[90,118]]].forEach(([p,q])=>{g+=`<line x1="${(p[0]+q[0])/2-4}" y1="${(p[1]+q[1])/2}" x2="${(p[0]+q[0])/2+4}" y2="${(p[1]+q[1])/2}" stroke="var(--saf)" stroke-width="3"/>`;});
  g+=T(106,186,pos?'cells clump: positive':'no clumping: negative',{a:'middle',s:12.5,w:800,c:pos?'var(--bad)':'var(--ok)'});
  if(pos)g+=T(106,200,d===0?'coated with IgG':'coated with C3 only',{a:'middle',s:11,c:'var(--mute)'});
  // arrow
  g+=`<path d="M212 105 h18" stroke="var(--mute)" stroke-width="2.5"/><path d="M230 99 l8 6 l-8 6z" fill="var(--mute)"/>`;
  // step 2 panel: the film
  g+=`<rect x="244" y="6" width="230" height="198" rx="14" fill="${pos?'var(--soft)':'var(--panel)'}" stroke="var(--line)"/>`;
  g+=T(359,26,pos?'Film in this case':'Step 2: read the film',{a:'middle',s:13,w:800});
  const F=[[280,70],[330,62],[384,74],[436,64],[300,118],[356,112],[414,122],[276,164],[332,160],[390,166],[442,156]];
  const ab=pos?(d===0?'sph':'agg'):FILM[f].k;
  F.forEach(([x,y],k)=>{
   if(ab==='agg'){return;}
   g+=k%2===0?shape(ab,x,y):rbc(x,y,12);});
  if(ab==='agg'){[[300,90],[312,100],[296,108],[322,88],[318,112],[400,140],[414,130],[408,152],[424,146],[392,126],[360,70],[440,80]].forEach(([x,y])=>{g+=rbc(x,y,10);});g+=T(359,190,'agglutination (clumps)',{a:'middle',s:11.5,w:700,c:'var(--saf)'});}
  else g+=T(359,196,pos?'spherocytes':FILM[f].n.toLowerCase(),{a:'middle',s:11.5,w:700,c:'var(--saf)'});
  sv.innerHTML=g;
  if(d===0)info.innerHTML=`<b>DAT positive for IgG: warm AIHA</b> (70%). IgG binds at 37 °C; the spleen eats the coated cells (extravascular), leaving spherocytes. Causes: idiopathic (60%), CLL or lymphoma, SLE, drugs (penicillin, quinidine, α-methyldopa).<div class="rx">Treat: prednisone 1 mg/kg/day first, then splenectomy, then other immunosuppressants.</div>`;
  else if(d===1)info.innerHTML=`<b>DAT positive for C3 only: cold agglutinin disease</b> (30%). IgM binds at 4–30 °C, fixes complement, then falls off when warmed, leaving only C3. The film shows clumps (can cause pseudomacrocytosis). Causes: Mycoplasma, mononucleosis (acute); lymphoproliferative disease, hepatitis (chronic).<div class="rx">Treat the cause. Steroids, splenectomy and immunosuppression don't work.</div>`;
  else info.innerHTML=`<b>DAT negative, film shows ${FILM[f].n.toLowerCase()}:</b> think ${FILM[f].th}.<div class="rx">Next test: ${FILM[f].nx}</div>`;
 };
 b.querySelector('.vctl').querySelectorAll('.pill').forEach(p=>p.onclick=()=>{d=+p.dataset.i;draw();});
 draw();
};

/* ---- α-thalassemia gene counting ---- */
V.w9alpha=el=>{
 const b=frame(el,{t:'α-thalassemia: count the genes'});
 const R=[
  {n:'Normal',g:'αα/αα',bart:'None',x:'All 4 α genes work: α and β chains are made in balance and pair up as HbA (α₂β₂).'},
  {n:'Silent carrier',g:'−α/αα',bart:'None',x:'Microcytosis with or without anemia. No treatment.'},
  {n:'α-thal trait',g:'',bart:'2–10%',x:'Microcytosis, mild anemia, usually no treatment. A diagnosis of exclusion: rule out iron deficiency and avoid needless iron. HPLC is normal, so it needs α-globin gene studies.'},
  {n:'HbH disease',g:'−−/−α',bart:'20–40%',x:'Leftover β chains form HbH (β₄), 5–40% in adults: microcytosis, hemolytic anemia, splenomegaly; needs transfusion and chelation. HbH "golf ball" inclusions on brilliant cresyl blue stain.'},
  {n:'Hydrops fetalis',g:'−−/−−',bart:'100%',x:'No α chains at all. The fetus makes only γ₄ (Hb Barts), which can\'t deliver O₂: stillbirth, erythroblastosis.'}];
 let n=2,cis=1;
 b.innerHTML=`<div class="vctl"><span class="small">α genes lost</span>${pills(['0','1','2','3','4'],n)}</div><div class="vctl cisc"></div><svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),cc=b.querySelector('.cisc');
 const lost=()=>{ // [chrom A gene1, gene2, chrom B gene1, gene2] true = deleted
  if(n===2)return cis?[1,1,0,0]:[1,0,1,0];
  return [[0,0,0,0],[1,0,0,0],null,[1,1,1,0],[1,1,1,1]][n];};
 const draw=()=>{
  setPills(b.querySelector('.vctl'),n);
  cc.innerHTML=n===2?pills(['Cis (−−/αα)','Trans (−α/−α)'],cis?0:1,'sm'):'';
  cc.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{cis=p.dataset.i==='0';draw();});
  const L=lost();let g='';
  // chromosomes
  g+=T(10,18,'Chromosome 16 pair',{s:12,w:700});
  [0,1].forEach(c=>{const y=32+c*36;g+=`<rect x="10" y="${y}" width="200" height="22" rx="11" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>`;
   [0,1].forEach(j=>{const del=L[c*2+j],x=70+j*70;g+=`<rect x="${x}" y="${y+2}" width="52" height="18" rx="5" fill="${del?'var(--panel)':'var(--vio)'}" stroke="${del?'var(--bad)':'var(--vio)'}" stroke-dasharray="${del?'4 3':''}" class="tr"/>`+T(x+26,y+15,del?'deleted':'α',{a:'middle',s:11.5,w:800,c:del?'var(--bad)':'#fff'});});});
  // chain pool
  const a=(4-n)*2,beta=8;const hbA=Math.min(a,beta)/2,left=beta-hbA*2,tet=n>=3?Math.floor(left/4):0;
  g+=T(240,18,n===4?'Chains made (fetus)':'Chains made',{s:12,w:700});
  g+=T(240,40,`α chains: ${a}`,{s:11.5,c:'var(--vio)',w:700})+T(360,40,`${n===4?'γ':'β'} chains: ${beta}`,{s:11.5,c:'var(--saf)',w:700});
  for(let k=0;k<8;k++){g+=`<ellipse cx="${246+k*13}" cy="56" rx="5" ry="8" fill="${k<a?'var(--vio)':'none'}" stroke="var(--vio)" stroke-dasharray="${k<a?'':'2 2'}" opacity="${k<a?1:.5}"/>`;g+=`<ellipse cx="${366+k*13}" cy="56" rx="5" ry="8" fill="var(--saf)"/>`;}
  // molecules formed
  g+=T(10,116,'Hemoglobin formed',{s:12,w:700});
  const mol=(x,y,cs,lab)=>{let s=`<rect x="${x-26}" y="${y-22}" width="52" height="44" rx="12" fill="var(--panel)" stroke="var(--line)"/>`;cs.forEach((c,k)=>{s+=`<ellipse cx="${x-9+(k%2)*18}" cy="${y-9+Math.floor(k/2)*18}" rx="7" ry="7.5" fill="${c}"/>`;});return s+T(x,y+36,lab,{a:'middle',s:11,w:700});};
  let x=40;
  for(let k=0;k<hbA;k++){g+=mol(x,150,['var(--vio)','var(--saf)','var(--vio)','var(--saf)'],'HbA');x+=70;}
  for(let k=0;k<tet;k++){g+=mol(x,150,['var(--saf)','var(--saf)','var(--saf)','var(--saf)'],n===4?'Barts γ₄':'HbH β₄');x+=70;}
  const spare=left-tet*4;for(let k=0;k<spare;k++){g+=`<ellipse cx="${x+k*14}" cy="150" rx="5" ry="8" fill="var(--saf)" opacity=".6"/>`;}
  if(spare)g+=T(x-6,186,`excess ${n===4?'γ':'β'}, unpaired`,{s:11,c:'var(--mute)'});
  g+=T(10,218,'Schematic: 8 α and 8 β per cell for counting only.',{s:10.5,c:'var(--mute)'});
  g+=T(10,240,`${R[n].n} · Hb Barts (γ₄) at birth: ${R[n].bart}`,{s:12.5,w:800,c:n>=3?'var(--bad)':n?'var(--saf)':'var(--ok)'});
  sv.innerHTML=g;
  const gt=n===2?(cis?'−−/αα (cis)':'−α/−α (trans)'):R[n].g;
  info.innerHTML=`<b>${n} lost (${gt}): ${R[n].n}.</b> ${R[n].x}${n===2?`<div class="rx">${cis?'Cis: both genes gone from one chromosome (common in Southeast Asia). Only cis carriers can pass on a −− chromosome, so two cis carriers can have a child with hydrops fetalis.':'Trans: one gene gone from each chromosome. These carriers can\'t pass on a −− chromosome.'}</div>`:''}`;
 };
 b.querySelector('.vctl').querySelectorAll('.pill').forEach(p=>p.onclick=()=>{n=+p.dataset.i;draw();});
 draw();
};

/* ---- B12 absorption and the B12 vs folate distinction ---- */
V.w9b12=el=>{
 const b=frame(el,{t:'Where B12 absorption breaks, and how to tell it from folate'});
 const ST=[{x:30,y:40,n:'food'},{x:105,y:96,n:'stomach'},{x:190,y:120,n:'duodenum'},{x:275,y:104,n:'jejunum'},{x:365,y:120,n:'terminal ileum'},{x:440,y:44,n:'blood → liver store'}];
 const SC=[
  {n:'Normal B12',brk:-1,fol:0,x:'Acid frees B12 from food and it binds R protein. Pancreatic enzymes free it in the duodenum, where it binds intrinsic factor from the parietal cells. B12 + intrinsic factor is absorbed in the terminal ileum. The liver stores 2–5 mg: 3–5 years\' worth.'},
  {n:'Vegan diet',brk:0,fol:0,x:'B12 is made only by bacteria and eaten in meat, fish, eggs and dairy, so a vegan diet supplies none. The gut works fine.'},
  {n:'Pernicious anemia',brk:2,fol:0,x:'An antibody to intrinsic factor: B12 is freed in the duodenum but has nothing to bind, so the ileum can\'t take it up. Test for anti-intrinsic factor antibodies.'},
  {n:'Gastrectomy',brk:1,fol:0,x:'No stomach means no acid to free B12 and no parietal cells to make intrinsic factor. Anyone with gastric or ileal resection should get B12 automatically after surgery.'},
  {n:'Ileal resection or Crohn\'s',brk:4,fol:0,x:'B12 is bound to intrinsic factor correctly, but the terminal ileum where it is absorbed is gone or diseased.'},
  {n:'Folate deficiency',brk:-1,fol:1,x:'Folate is absorbed in the jejunum (polyglutamates → monoglutamates at the brush border). Stores last only 3–4 months. Causes: poor diet, jejunal resection, pregnancy, hemolysis, drugs such as methotrexate and trimethoprim.'}];
 let s=2;
 b.innerHTML=pills(SC.map(x=>x.n),s,'sm')+`<svg viewBox="0 0 480 250" class="vz"><g class="gut"></g><g class="dot"></g><g class="lab"></g></svg><div class="vinfo"></div>`;
 const gut=b.querySelector('.gut'),dot=b.querySelector('.dot'),lab=b.querySelector('.lab'),info=b.querySelector('.vinfo');
 const drawGut=()=>{const S=SC[s];let g='';
  g+=`<path d="M30 40 C60 50 70 70 78 84" stroke="#e7b9a0" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="105" cy="96" rx="36" ry="24" fill="#f6d5c4" stroke="#e7b9a0" stroke-width="3" ${s===3?'stroke-dasharray="5 4" opacity=".45"':''}/>`;
  g+=`<path d="M140 104 C170 140 210 140 228 112 C245 92 262 124 280 104 C298 86 312 124 330 108 C345 96 352 124 380 120" stroke="#e7b9a0" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  g+=`<path d="M380 120 C420 120 440 90 440 52" stroke="#d64545" stroke-width="5" fill="none" stroke-dasharray="6 5" class="flow"/>`;
  g+=`<rect x="414" y="16" width="56" height="24" rx="8" fill="#c9845f"/>`+T(442,32,'liver',{a:'middle',s:11,w:700,c:'#fff'});
  ST.forEach((p,k)=>{if(k===0||k===5)return;const on=S.fol?k===3:true;g+=T(p.x,p.y+(k===1?40:34),p.n,{a:'middle',s:11,w:700,c:on?'var(--ink)':'var(--mute)'});});
  g+=T(44,38,S.fol?'folate in food':'B12 in food',{s:11,w:700});
  if(!S.fol){g+=T(105,62,'acid + R protein',{a:'middle',s:10.5,c:'var(--mute)'});g+=T(112,101,'IF',{a:'middle',s:10,w:700,c:s===2||s===3?'var(--bad)':'var(--vio)'});
   g+=T(190,96,'pancreatic enzymes',{a:'middle',s:10.5,c:'var(--mute)'});}
  if(S.brk>=0){const p=ST[S.brk];g+=`<g transform="translate(${p.x},${S.brk===0?p.y+14:p.y-2})"><circle r="11" fill="var(--bad)"/><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>`;}
  gut.innerHTML=g;};
 const drawLab=()=>{const S=SC[s];const def=s>0;
  const tiles=[['MMA',S.fol?'normal':def?'high':'normal'],['Homocysteine',def?'high':'normal'],['Nerve damage',S.fol?'no':def?'yes':'no']];
  let g='';tiles.forEach(([t,v],k)=>{const x=10+k*158,bad=v==='high'||v==='yes';g+=`<rect x="${x}" y="176" width="146" height="58" rx="12" fill="${bad?'var(--bad-bg)':'var(--ok-bg)'}" stroke="${bad?'var(--bad)':'var(--ok)'}" stroke-width="1.5"/>`+T(x+73,198,t,{a:'middle',s:12,w:700})+T(x+73,222,v,{a:'middle',s:15,w:800,c:bad?'var(--bad)':'var(--ok)'});});
  lab.innerHTML=g;};
 const path=k=>{ // position along the station list, k in [0,5]
  const i=Math.min(4,Math.floor(k)),f=k-i,a=ST[i],z=ST[i+1];return [a.x+(z.x-a.x)*f,a.y+(z.y-a.y)*f];};
 const drawDot=t=>{const S=SC[s];const end=S.fol?3:S.brk>=0?S.brk:5;const dur=Math.max(1,end)*1.1+1.2;const tt=t%dur;
  const k=RM?end:Math.max(0,Math.min(end,tt/1.1));const [x,y]=path(k);const stuck=k>=end&&(S.brk>=0||S.fol);
  const col=S.fol?'var(--ok)':'var(--vio)';
  const lb=S.fol?(stuck?'folate absorbed':'folate'):k<1||s===3?'B12':k<2?'B12 + R':s===2?'B12, no IF':'B12 + IF';
  dot.innerHTML=`<circle cx="${x}" cy="${y-14}" r="7" fill="${stuck&&S.brk>=0?'var(--bad)':col}" stroke="var(--panel)" stroke-width="2"/>`+T(x,y-26,lb,{a:'middle',s:10.5,w:800,c:stuck&&S.brk>=0?'var(--bad)':col,h:1});};
 const draw=()=>{setPills(b.querySelector('.pills'),s);drawGut();drawLab();drawDot(RM?20:0);
  const S=SC[s];info.innerHTML=`<b>${S.n}:</b> ${S.x}<div class="rx">${s===0?'1–5% of B12 also crosses the whole gut by passive diffusion, which is why high-dose oral B12 can work.':S.fol?'Only homocysteine is high. Folic acid would also fix the anemia of B12 deficiency but not the nerve damage, so separate them before treating.':'B12 deficiency: MMA and homocysteine both high. Megaloblastic anemia plus neuropathy and posterior column damage, which can be irreversible and can occur without anemia.'}</div>`;};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{s=+p.dataset.i;draw();});
 draw();
 loop(el,t=>drawDot(t));
};

VMAPX['w9-fatigue']=Object.assign(VMAPX['w9-fatigue']||{},{'Anemia and the MCV differential':['w9mcv']});
VMAPX['w9-micro']=Object.assign(VMAPX['w9-micro']||{},{'Anemia of chronic inflammation':['w9iron']});
VMAPX['w9-hemolytic']=Object.assign(VMAPX['w9-hemolytic']||{},{'The two-step approach: DAT, then film':['w9dat']});
VMAPX['w9-hgbopathy']=Object.assign(VMAPX['w9-hgbopathy']||{},{'α-thalassemia: counting genes':['w9alpha']});
VMAPX['w9-pharm']=Object.assign(VMAPX['w9-pharm']||{},{'B12 and folate: absorption and the key distinction':['w9b12']});

/* ================= WEEK 10 VISUALS: hemostasis, bleeding and clotting ================= */
Object.assign(VTXT,{
w10steps:['The four steps of hemostasis','The animation runs through the 4 steps; the current one is highlighted below. Tap a step to hold it, tap it again to let it play.','Vasoconstriction buys time, platelets make the plug (primary hemostasis), and thrombin turns fibrinogen into fibrin to hold it (secondary hemostasis). That is why bleeding sorts into "platelet plug problem" or "fibrin clot problem".'],
w10cascade:['Which factors does each test see?','Pick PT, aPTT or TT to light up the factors it tests. Then tap any factor to make it missing and see which tests go long.','PT = VII + common (X, V, II, fibrinogen). aPTT = XII, XI, IX, VIII + common. TT = fibrinogen only. Memory line: PTT 12 → 11 → 9 → 8; PT 7; both 10, 5, 2, 1.'],
w10pattern:['From INR and PTT to a differential','Tap a box in the grid to choose the pattern. For an isolated long PTT, choose what the mixing study shows.','The pattern points to the arm: isolated PTT = intrinsic, isolated INR = VII, both = common pathway or many factors, neither = a platelet, VWF, XIII, fibrinolysis or vessel problem. A PTT that corrects on 1:1 mixing = deficiency; one that doesn\'t = inhibitor.'],
w10warf:['Why warfarin is slow, and briefly prothrombotic','Drag the slider through the first week. Each line is a vitamin K–dependent protein falling by its half-life once warfarin starts.','VII (3–8 h) falls first, so the INR rises early, but anticoagulation needs II (60–72 h) to fall, which takes days. Protein C (8–14 h) falls early too, so overlap with UFH or LMWH for 5–7 days.'],
w10wells:['Suspected DVT: Wells, then D-dimer or ultrasound','Tick the Wells items the patient has. Then answer each test as positive or negative and follow the highlighted path.','DVT unlikely (≤1) → D-dimer first; a negative D-dimer rules it out. DVT likely (>1) → ultrasound first. A positive D-dimer means nothing on its own.']
});
SIDE.add('w10cascade');SIDE.add('w10warf');

/* ---- Four steps of hemostasis ---- */
V.w10steps=el=>{
 const b=frame(el,{t:'The four steps of hemostasis'});
 const ST=[
  {n:'Vasoconstriction',s:'endothelin',x:'The arteriole constricts: reflex and neurogenic, boosted by <b>endothelin</b>. It is <b>transient</b>: bleeding would restart if platelets and coagulation didn\'t take over.'},
  {n:'Primary hemostasis',s:'platelet plug',x:'The injury exposes subendothelial matrix, especially <b>collagen</b> (highly thrombogenic). Platelets <b>stick, change shape, release their granules and clump</b> into a platelet plug.'},
  {n:'Secondary hemostasis',s:'fibrin clot',x:'<b>Tissue factor</b> exposed at the injury starts the coagulation cascade, which makes <b>thrombin</b>. Thrombin recruits more platelets and turns <b>fibrinogen into fibrin</b>.'},
  {n:'Permanent plug',s:'stable, local',x:'Polymerised <b>fibrin plus aggregated platelets</b>. Counter-regulatory mechanisms keep the plug at the site of injury. Later the clot is removed (fibrinolysis) and the vessel repaired.'}];
 let hold=-1,last='';
 b.innerHTML=`<svg viewBox="0 0 480 240" class="vz"></svg><div class="steps2" style="grid-template-columns:repeat(4,minmax(0,1fr))">${ST.map((s,k)=>`<button data-k="${k}"><i>${k+1}</i>${s.n}<em>${s.s}</em></button>`).join('')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),btns=[...b.querySelectorAll('.steps2 button')];
 btns.forEach(x=>x.onclick=()=>{hold=hold===+x.dataset.k?-1:+x.dataset.k;draw(cur);});
 const PL=[[214,146],[228,141],[242,146],[256,141],[268,146],[221,154],[235,155],[249,154],[262,155],[228,131],[246,131],[262,132],[216,162],[240,166],[258,163],[234,121],[252,122]];
 const plt=(x,y,act)=>act?`<g transform="translate(${x},${y})"><path d="M-7 0 L-3 -2 L0 -7 L3 -2 L7 0 L3 2 L0 7 L-3 2Z" fill="#c9b6e4" stroke="var(--sla)" stroke-width="1.2"/></g>`:`<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="#c9b6e4" stroke="var(--sla)" stroke-width="1"/>`;
 let cur=0;
 const draw=t=>{t=Math.max(0,t||0);cur=t;
  const T0=18,tt=t%T0,stp=hold>-1?hold:Math.min(3,Math.floor(tt/4.5)),p=hold>-1||RM?1:Math.min(1,(tt%4.5)/3.2);
  const con=stp===0?p:stp<3?1:1-p; // constriction amount
  let g=`<rect x="0" y="0" width="480" height="240" fill="var(--panel)"/>`;
  g+=`<rect x="0" y="170" width="480" height="70" fill="#f6e9e0" opacity=".6"/>`+T(470,232,'tissue',{a:'end',s:11,c:'var(--mute)'});
  // lumen with constriction around the injury
  const top=y0=>`M0 ${y0} L150 ${y0} C190 ${y0} 200 ${y0+22*con} 240 ${y0+22*con} C280 ${y0+22*con} 290 ${y0} 330 ${y0} L480 ${y0}`;
  g+=`<path d="${top(46)} L480 140 L0 140Z" fill="#fbe3e3"/>`;
  g+=`<path d="${top(46)}" stroke="#e7a6a6" stroke-width="8" fill="none"/>`;
  g+=`<path d="M0 144 H206 M274 144 H480" stroke="#e7a6a6" stroke-width="8"/>`;
  // subendothelium: collagen and tissue factor
  g+=`<rect x="0" y="148" width="480" height="22" fill="#f3dccb"/>`;
  for(let x=200;x<284;x+=12)g+=`<path d="M${x} 152 q3 6 0 12 q-3 6 0 12" stroke="#e0a14a" stroke-width="2" fill="none" opacity="${stp>=1?1:.7}"/>`;
  [204,226,252,276].forEach(x=>{g+=`<rect x="${x-4}" y="164" width="8" height="8" rx="2" fill="var(--vio)" opacity="${stp>=2?1:.45}"/>`;});
  g+=T(300,164,'collagen',{s:10.5,c:'#b8782a'})+T(300,178,'tissue factor',{s:10.5,c:'var(--vio)'});
  // red cells in the lumen
  const sp=stp===0?60:80;for(let k=0;k<12;k++){const x=((k*43+t*sp)%520)-20,cy=70+((k*17)%54);const narrow=x>170&&x<310?con*14:0;g+=`<ellipse cx="${x}" cy="${Math.max(60+narrow,cy)}" rx="8" ry="5" fill="#d64545" opacity=".85"/>`;}
  // bleeding through the gap
  const leak=stp===0?6:stp===1?Math.round(5*(1-p))+1:stp===2?Math.round(2*(1-p)):0;
  for(let k=0;k<leak;k++){const dy=((t*30+k*14)%60);g+=`<ellipse cx="${226+k*6}" cy="${150+dy}" rx="6" ry="4" fill="#d64545" opacity="${1-dy/70}"/>`;}
  // platelets at the injury
  const np=stp===0?0:stp===1?Math.floor(p*12):PL.length;
  for(let k=0;k<np;k++)g+=plt(PL[k][0],PL[k][1],stp>=2||(stp===1&&p>.5));
  if(stp<2)for(let k=0;k<3;k++){const x=((k*160+t*70)%520)-20;g+=plt(x,104+k*10,false);}
  // fibrin strands
  if(stp>=2){const nf=stp===2?Math.floor(p*12):12;for(let k=0;k<nf;k++){const a=PL[k%PL.length],z=PL[(k*5+3)%PL.length];g+=`<line x1="${a[0]-6}" y1="${a[1]}" x2="${z[0]+6}" y2="${z[1]}" stroke="#e0a14a" stroke-width="${stp===3?2.4:1.6}"/>`;}
   if(stp===2&&p<1)[[210,124],[270,126],[240,112]].forEach(([x,y],k)=>{if((t*2+k)%2<1)g+=`<circle cx="${x}" cy="${y}" r="4" fill="var(--saf)"/>`;});}
  // labels
  g+=`<g transform="translate(10,16)"><ellipse cx="6" cy="0" rx="6" ry="4" fill="#d64545"/>${T(16,4,'red cell',{s:11})}${plt(84,0,false)}${T(94,4,'platelet',{s:11})}<line x1="150" y1="0" x2="166" y2="0" stroke="#e0a14a" stroke-width="2.4"/>${T(172,4,'fibrin',{s:11})}<rect x="218" y="-4" width="8" height="8" rx="2" fill="var(--vio)"/>${T(232,4,'tissue factor',{s:11})}</g>`;
  if(stp===0)g+=T(240,40,'vessel narrows',{a:'middle',s:11,w:700,c:'var(--saf)',h:1});
  if(stp===3)g+=T(240,112,'plug stays at the injury',{a:'middle',s:11.5,w:800,c:'var(--saf)',h:1});
  g+=T(130,200,leak?'blood escaping':'bleeding stopped',{a:'middle',s:11.5,w:700,c:leak?'var(--bad)':'var(--ok)'});
  sv.innerHTML=g;
  const key=stp+'|'+hold;
  if(key!==last){last=key;btns.forEach((x,k)=>{x.classList.toggle('on',k===stp);});info.innerHTML=`<b>${stp+1}. ${ST[stp].n}</b>: ${ST[stp].x}`;}
 };
 loop(el,draw);
};

/* ---- Coagulation cascade: what each test sees ---- */
V.w10cascade=el=>{
 const b=frame(el,{t:'Which factors does each test see?'});
 const F={XII:[70,40,58],XI:[70,86,58],IX:[70,132,58],VIII:[134,132,50],TF:[338,132,44],VII:[404,132,58],X:[240,176,58],V:[304,176,50],II:[240,220,92],I:[240,264,104],XIII:[366,264,58]};
 const LAB={II:'II → thrombin',I:'I → fibrin',TF:'TF'};
 const TEST=[
  {n:'PT / INR',f:['VII','X','V','II','I'],x:'Plasma + thromboplastin (tissue factor) + calcium. Normal 9–15 s. Tests <b>VII + common</b>. The INR is a standardised PT, first used to monitor warfarin.'},
  {n:'aPTT',f:['XII','XI','IX','VIII','X','V','II','I'],x:'Plasma + contact activator + phospholipid, then calcium. Normal 25–35 s. Tests <b>XII, XI, IX, VIII + common</b>.'},
  {n:'TT',f:['I'],x:'Thrombin added to diluted plasma. Tests only the last step: <b>fibrinogen → fibrin</b>.'}];
 let m=0,miss=null;
 b.innerHTML=pills(TEST.map(x=>x.n),m)+`<svg viewBox="0 0 480 298" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{setPills(b.querySelector('.pills'),m);const on=TEST[m].f;let g='';
  g+=`<defs><marker id="w10ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--mute)"/></marker></defs>`;
  const ar=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--mute)" stroke-width="2" marker-end="url(#w10ar)"/>`;
  g+=ar(70,55,70,71)+ar(70,101,70,117)+ar(76,147,210,169)+ar(404,147,270,168)+ar(240,191,240,205)+ar(240,235,240,249)+ar(336,264,293,264);
  g+=`<path d="M360 132 H375" stroke="var(--mute)" stroke-width="2"/>`;
  g+=T(10,16,'Intrinsic arm',{s:12,w:800,c:'var(--vio)'})+T(470,88,'Extrinsic arm',{s:12,w:800,c:'var(--saf)',a:'end'})+T(300,224,'common pathway',{s:11,c:'var(--mute)'});
  g+=T(150,112,'cofactor',{a:'middle',s:10,c:'var(--mute)'})+T(304,200,'cofactor',{a:'middle',s:10,c:'var(--mute)'})+T(366,290,'cross-links fibrin',{a:'middle',s:10,c:'var(--mute)'});
  Object.entries(F).forEach(([k,[x,y,w]])=>{const lit=on.includes(k)||(k==='TF'&&m===0),ms=miss===k,cof=k==='VIII'||k==='V'||k==='TF';
   const fill=ms?'var(--bad-bg)':lit?(k==='TF'?'var(--soft)':'var(--vio)'):'var(--panel)';
   g+=`<g class="fx" data-k="${k}" style="cursor:${k==='TF'?'default':'pointer'}"><rect x="${x-w/2}" y="${y-14}" width="${w}" height="28" rx="${cof?14:8}" fill="${fill}" stroke="${ms?'var(--bad)':lit?'var(--vio)':'var(--line)'}" stroke-width="2" stroke-dasharray="${ms?'5 3':''}" class="tr"/>${T(x,y+5,LAB[k]||k,{a:'middle',s:12.5,w:800,c:ms?'var(--bad)':lit&&k!=='TF'?'#fff':'var(--ink)'})}${ms?`<path d="M${x-w/2+4} ${y-10} L${x+w/2-4} ${y+10}" stroke="var(--bad)" stroke-width="2"/>`:''}</g>`;});
  if(m===0)g+=T(338,108,'in the PT reagent',{a:'middle',s:10,c:'var(--mute)'});
  sv.innerHTML=g;
  sv.querySelectorAll('.fx').forEach(n=>{if(n.dataset.k==='TF')return;n.onclick=()=>{miss=miss===n.dataset.k?null:n.dataset.k;draw();};});
  let h=`<b>${TEST[m].n}:</b> ${TEST[m].x}`;
  if(miss){const r=TEST.map(T2=>[T2.n,T2.f.includes(miss)]);
   const pat=miss==='XIII'?'All three are normal: XIII acts after fibrin forms. FXIII deficiency is on the "normal INR and PTT but bleeding" list.':
    miss==='VII'?'Isolated long INR: the pattern of VII deficiency or inhibitor.':['XII','XI','IX','VIII'].includes(miss)?'Isolated long PTT: the pattern of a VIII, IX, XI or XII deficiency or inhibitor.':'INR and PTT both long: a common pathway factor (X, V, II, I).'+(miss==='I'?' The TT is long too, because fibrinogen is the only thing it tests.':'');
   h+=`<div class="rx">Factor ${miss} missing → ${r.map(([n,p])=>`${n} ${p?'long':'normal'}`).join(' · ')}</div><div class="small" style="margin-top:4px">${pat}</div>`;}
  else h+=`<div class="small" style="margin-top:4px">Tap a factor to remove it.</div>`;
  info.innerHTML=h;};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;draw();});
 draw();
};

/* ---- INR / PTT pattern grid and mixing study ---- */
V.w10pattern=el=>{
 const b=frame(el,{t:'From INR and PTT to a differential'});
 const C=[
  {n:'Both normal',inr:0,ptt:0,arm:3,d:'Platelet disorders (thrombocytopenia, inherited or acquired dysfunction, antiplatelet drugs, kidney disease), VWD with normal FVIII, FXIII deficiency, hyperfibrinolysis, abnormal vessels, very mild factor deficiency.'},
  {n:'Isolated ↑ PTT',inr:0,ptt:1,arm:0,d:'Heparin, lupus anticoagulant, severe VWD (low VIII), single deficiency or inhibitor of VIII, IX, XI, XII.'},
  {n:'Isolated ↑ INR',inr:1,ptt:0,arm:1,d:'Liver disease, warfarin, vitamin K deficiency, single deficiency or inhibitor of VII.'},
  {n:'↑ INR and ↑ PTT',inr:1,ptt:1,arm:2,d:'Multiple factor deficiencies (DIC, severe liver disease, severe vitamin K deficiency or warfarin), high-dose heparin, DOACs, single deficiency or inhibitor of X, V, II, I.'}];
 const ARM=[['Intrinsic',['XII · XI · IX · VIII']],['Extrinsic',['VII']],['Common',['X · V · II · I']],['Outside both tests',['platelets · VWF · XIII','fibrinolysis · vessels']]];
 let c=1,mix=-1;
 b.innerHTML=`<svg viewBox="0 0 480 210" class="vz"></svg><div class="mixc"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mc=b.querySelector('.mixc');
 const tube=(x,y,lab,col,dots)=>`<rect x="${x-13}" y="${y}" width="26" height="54" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/><rect x="${x-10}" y="${y+18}" width="20" height="33" rx="6" fill="${col}"/>${dots||''}${T(x,y+70,lab,{a:'middle',s:11,w:700})}`;
 const draw=()=>{const isP=c===1;let g='';
  sv.setAttribute('viewBox',`0 0 480 ${isP?320:210}`);
  // grid
  g+=T(165,16,'PTT',{a:'middle',s:12,w:800})+T(118,32,'normal',{a:'middle',s:11,c:'var(--mute)'})+T(212,32,'↑ long',{a:'middle',s:11,c:'var(--mute)'});
  g+=T(10,60,'INR',{s:12,w:800})+T(66,96,'normal',{a:'end',s:11,c:'var(--mute)'})+T(66,176,'↑ high',{a:'end',s:11,c:'var(--mute)'});
  C.forEach((q,k)=>{const x=72+q.ptt*94,y=40+q.inr*80,on=k===c;g+=`<g class="cell" data-k="${k}" style="cursor:pointer"><rect x="${x}" y="${y}" width="90" height="76" rx="12" fill="${on?'var(--vio)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="2" class="tr"/>${[['Both','normal'],['Isolated','↑ PTT'],['Isolated','↑ INR'],['↑ INR and','↑ PTT']][k].map((l,j)=>T(x+45,y+34+j*16,l,{a:'middle',s:12,w:800,c:on?'#fff':'var(--ink)'})).join('')}</g>`;});
  // arms
  g+=T(290,16,'Where the problem is',{s:12,w:800});
  ARM.forEach(([a,f],k)=>{const y=24+k*42,on=C[c].arm===k;g+=`<rect x="282" y="${y}" width="192" height="${f.length>1?52:37}" rx="10" fill="${on?'var(--saf-bg)':'var(--panel)'}" stroke="${on?'var(--saf)':'var(--line)'}" stroke-width="${on?2.5:1.5}" class="tr"/>${T(292,y+15,a,{s:12,w:800,c:on?'var(--saf)':'var(--ink)'})}${f.map((l,j)=>T(292,y+30+j*14,l,{s:10.5,c:'var(--mute)'})).join('')}`;});
  if(isP){
   g+=`<line x1="10" x2="470" y1="214" y2="214" stroke="var(--line)"/>`+T(10,232,'Mixing study: 1:1 with normal plasma',{s:12,w:800});
   const pd=mix===0?[[0,0]]:mix===1?[[-4,28],[4,36],[-2,44]]:[];
   const dots=pd.map(([dx,dy])=>`<circle cx="${60+dx}" cy="${244+dy}" r="3" fill="var(--bad)"/>`).join('');
   g+=tube(60,240,'patient','#f0d48a',mix===1?dots:'')+T(100,276,'+',{a:'middle',s:18,w:800})+tube(140,240,'normal','#f6e4b0','');
   g+=`<path d="M170 268 h36" stroke="var(--mute)" stroke-width="2" marker-end="url(#w10ar2)"/><defs><marker id="w10ar2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--mute)"/></marker></defs>`+T(188,262,'1:1',{a:'middle',s:11,c:'var(--mute)'});
   g+=tube(236,240,'mixed','#f3dc9c',mix===1?pd.map(([dx,dy])=>`<circle cx="${236+dx}" cy="${244+dy}" r="3" fill="var(--bad)"/>`).join(''):'')+`<path d="M266 268 h36" stroke="var(--mute)" stroke-width="2" marker-end="url(#w10ar2)"/>`;
   const res=mix===0?['PTT corrects','deficiency','var(--ok)']:mix===1?['PTT stays long','inhibitor','var(--bad)']:['pick a result','below','var(--mute)'];
   g+=`<circle cx="334" cy="266" r="20" fill="var(--panel)" stroke="${res[2]}" stroke-width="3"/><path d="M334 266 V252 M334 266 L344 272" stroke="${res[2]}" stroke-width="2.5" stroke-linecap="round"/>`;
   g+=T(360,262,res[0],{s:12.5,w:800,c:res[2]})+T(360,278,res[1],{s:11.5,c:'var(--mute)'});
   if(mix===1)g+=T(364,298,'red dots = inhibitor',{s:10.5,c:'var(--bad)'});}
  sv.innerHTML=g;
  sv.querySelectorAll('.cell').forEach(n=>n.onclick=()=>{c=+n.dataset.k;mix=-1;draw();});
  mc.innerHTML=isP?`<div class="vctl" style="justify-content:flex-start;margin:4px 0 8px"><span class="small">Mixing study:</span>${pills(['PTT corrects','PTT does not correct'],mix,'sm')}</div>`:'';
  mc.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{mix=+p.dataset.i;draw();});
  let h=`<b>${C[c].n}:</b> ${C[c].d}`;
  if(isP)h+=`<div class="rx">${mix===0?'Corrects: the normal plasma supplied the missing factor → factor deficiency.':mix===1?'Doesn\'t correct: something in the patient\'s plasma blocks clotting → inhibitor (lupus anticoagulant or a factor inhibitor).':'Next: a 1:1 mixing study separates a deficiency from an inhibitor.'}</div>`;
  if(c===0)h+=`<div class="rx">Bleeding with normal tests? Look past the cascade: platelet count and function, VWD panel, FXIII assay.</div>`;
  info.innerHTML=h;};
 draw();
};

/* ---- Warfarin: factors fall by half-life ---- */
V.w10warf=el=>{
 const b=frame(el,{t:'Why warfarin is slow, and briefly prothrombotic'});
 const F=[
  {n:'VII',h:5.5,r:'3–8 h',c:'var(--saf)',ac:0},
  {n:'Protein C',h:11,r:'8–14 h',c:'var(--ok)',ac:1},
  {n:'IX',h:24,r:'24 h',c:'var(--iod)',ac:0},
  {n:'Protein S',h:36,r:'30–42 h',c:'var(--sla)',ac:1},
  {n:'X',h:45,r:'40–50 h',c:'var(--vio)',ac:0},
  {n:'II',h:66,r:'60–72 h',c:'var(--bad)',ac:0}];
 let hr=24;
 b.innerHTML=`<svg viewBox="0 0 480 258" class="vz"></svg><div><label class="small" style="display:block">Time since the first dose: <b class="hv"></b></label><input type="range" min="0" max="168" step="2" value="${hr}" class="rng2" aria-label="Hours since starting warfarin"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const lev=(f,t)=>100*Math.pow(.5,t/f.h);
 const X=t=>50+t/168*410,Y=v=>212-v/100*170;
 const draw=()=>{let g='';
  g+=`<rect x="${X(0)}" y="40" width="${X(120)-X(0)}" height="172" fill="var(--vio-bg)" opacity=".55"/><rect x="${X(120)}" y="40" width="${X(168)-X(120)}" height="172" fill="var(--vio-bg)" opacity=".25"/>`;
  g+=T(X(84),56,'overlap with UFH or LMWH for 5–7 days',{a:'middle',s:11,w:700,c:'var(--vio)'});
  for(let v=0;v<=100;v+=25)g+=`<line x1="50" x2="460" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(44,Y(v)+4,v+'%',{a:'end',s:10.5,c:'var(--mute)'});
  for(let d=0;d<=7;d++)g+=T(X(d*24),232,'day '+d,{a:'middle',s:10.5,c:'var(--mute)'});
  F.forEach((f,k)=>{let d='';for(let t=0;t<=168;t+=2)d+=(t?'L':'M')+X(t).toFixed(1)+' '+Y(lev(f,t)).toFixed(1)+' ';
   g+=`<path d="${d}" fill="none" stroke="${f.c}" stroke-width="2.6" ${f.ac?'stroke-dasharray="6 4"':''}/>`;
   g+=`<circle cx="${X(hr)}" cy="${Y(lev(f,hr))}" r="4.5" fill="${f.c}" stroke="var(--panel)" stroke-width="1.5"/>`;
   const lx=10+k*78;g+=`<line x1="${lx}" x2="${lx+16}" y1="14" y2="14" stroke="${f.c}" stroke-width="3" ${f.ac?'stroke-dasharray="4 3"':''}/>`+T(lx+20,18,f.n,{s:11,w:700});});
  g+=`<line x1="${X(hr)}" x2="${X(hr)}" y1="34" y2="212" stroke="var(--ink)" stroke-width="1.5"/>`;
  g+=T(470,254,'solid = clotting factor · dashed = natural anticoagulant',{a:'end',s:10,c:'var(--mute)'});
  sv.innerHTML=g;
  const d=hr/24;b.querySelector('.hv').textContent=`${hr} h (day ${d.toFixed(1)})`;
  const L=F.map(f=>`<span style="color:${f.c};font-weight:700">${f.n} ${Math.round(lev(f,hr))}%</span>`).join(' · ');
  const v7=lev(F[0],hr),v2=lev(F[5],hr),vc=lev(F[1],hr);
  let msg;
  if(hr===0)msg='Warfarin blocks VKORC1, so vitamin K can\'t be recycled and the liver stops making working II, VII, IX, X, C and S. What is already in the blood decays at its own pace.';
  else if(d<5)msg=`VII is down to ${Math.round(v7)}%, so the INR is already rising. But II is still at ${Math.round(v2)}%: real anticoagulation needs thrombin to fall. Protein C is at ${Math.round(vc)}%, so the patient is briefly prothrombotic. Keep the heparin overlap.`;
  else msg=`By day ${d.toFixed(0)}, II is down to ${Math.round(v2)}%. This is the end of the 5–7 day overlap window.`;
  info.innerHTML=`${L}<div style="margin-top:6px">${msg}</div><div class="small" style="margin-top:6px">Half-lives (slide): ${F.map(f=>`${f.n} ${f.r}`).join(', ')}. Simplified: assumes production stops at the first dose and each protein falls by the middle of its half-life range.</div>`;};
 b.querySelector('.rng2').oninput=e=>{hr=+e.target.value;draw();};
 draw();
};

/* ---- Wells score and the DVT pathway ---- */
V.w10wells=el=>{
 const b=frame(el,{t:'Suspected DVT: Wells, then D-dimer or ultrasound'});
 const W=[['Active cancer',1],['Paralysis, paresis or leg immobilised',1],['Bedridden >3 days or surgery <4 weeks',1],['Tender along the deep veins',1],['Entire leg swollen',1],['Calf >3 cm bigger than other side',1],['Pitting edema, symptomatic leg only',1],['Collateral superficial veins',1],['Previous DVT',1],['Alternative diagnosis at least as likely',-2]];
 let on=W.map(()=>false);on[0]=true;on[4]=true;let r1=null,r2=null;
 b.innerHTML=`<div class="qsg wq" style="grid-template-columns:repeat(2,minmax(0,1fr))"></div><svg viewBox="0 0 480 240" class="vz" style="margin-top:8px"></svg><div class="wt"></div><div class="vinfo"></div>`;
 const wq=b.querySelector('.wq'),sv=b.querySelector('svg'),wt=b.querySelector('.wt'),info=b.querySelector('.vinfo');
 const N={root:[240,20],u0:[120,76],un:[52,136],up:[188,136],upp:[146,200],upn:[230,200],l0:[360,76],lp:[292,136],ln:[428,136],lnn:[356,200],lnp:[436,200]};
 const LB={u0:['D-dimer'],un:['No DVT'],up:['Ultrasound'],upp:['Treat'],upn:['No DVT'],l0:['Ultrasound'],lp:['Treat'],ln:['D-dimer'],lnn:['No DVT'],lnp:['Repeat US','5–7 days','+ → treat']};
 const E=[['root','u0','≤1'],['u0','un','−'],['u0','up','+'],['up','upp','+'],['up','upn','−'],['root','l0','>1'],['l0','lp','+'],['l0','ln','−'],['ln','lnn','−'],['ln','lnp','+']];
 const draw=()=>{
  wq.innerHTML=W.map(([t,p],k)=>`<button class="qs ${on[k]?'on':''}" data-k="${k}" style="font-size:12.5px;padding:7px 9px"><i>${on[k]?'✓':''}</i>${t} <span style="margin-left:auto;color:var(--mute);font-weight:600">${p>0?'+':''}${p}</span></button>`).join('');
  wq.querySelectorAll('.qs').forEach(x=>x.onclick=()=>{on[+x.dataset.k]=!on[+x.dataset.k];r1=null;r2=null;draw();});
  const sc=W.reduce((s,[,p],k)=>s+(on[k]?p:0),0),lik=sc>1;
  // path through the tree
  const path=['root'];let next=null,end=null;
  if(!lik){path.push('u0');if(r1===null)next='D-dimer';else if(r1==='-'){path.push('un');end='No DVT: a negative D-dimer rules it out when DVT is unlikely.';}
   else{path.push('up');if(r2===null)next='Ultrasound';else if(r2==='+'){path.push('upp');end='Treat: the ultrasound shows a vein that won\'t compress.';}else{path.push('upn');end='No DVT: positive D-dimer but a negative ultrasound in a low-probability patient.';}}}
  else{path.push('l0');if(r1===null)next='Ultrasound';else if(r1==='+'){path.push('lp');end='Treat: a vein that won\'t compress is a clot.';}
   else{path.push('ln');if(r2===null)next='D-dimer';else if(r2==='-'){path.push('lnn');end='No DVT: negative ultrasound plus negative D-dimer.';}else{path.push('lnp');end='Repeat the ultrasound in 5–7 days and treat if it turns positive. Don\'t anticoagulate while waiting for the serial scan.';}}}
  let g='';
  E.forEach(([a,z,l])=>{const pa=N[a],pz=N[z],hot=path.includes(a)&&path.includes(z);g+=`<line x1="${pa[0]}" y1="${pa[1]+14}" x2="${pz[0]}" y2="${pz[1]-14}" stroke="${hot?'var(--saf)':'var(--line)'}" stroke-width="${hot?3:1.5}"/>`+T((pa[0]+pz[0])/2+(pz[0]<pa[0]?-8:8),(pa[1]+pz[1])/2+4,l,{a:pz[0]<pa[0]?'end':'start',s:11,w:700,c:hot?'var(--saf)':'var(--mute)'});});
  Object.entries(N).forEach(([k,[x,y]])=>{if(k==='root'){g+=`<rect x="${x-100}" y="${y-14}" width="200" height="28" rx="14" fill="${lik?'var(--bad)':'var(--ok)'}"/>`+T(x,y+5,`Wells ${sc}: DVT ${lik?'likely':'unlikely'}`,{a:'middle',s:12.5,w:800,c:'#fff'});return;}
   const hot=path.includes(k),lb=LB[k],leaf=['un','upp','upn','lp','lnn','lnp'].includes(k),tr=lb[0]==='Treat';
   const h=lb.length>1?44:28,w=lb.length>1?72:80;
   g+=`<rect x="${x-w/2}" y="${y-14}" width="${w}" height="${h}" rx="9" fill="${hot?(leaf?(tr?'var(--bad-bg)':k==='lnp'?'var(--saf-bg)':'var(--ok-bg)'):'var(--vio)'):'var(--panel)'}" stroke="${hot?(leaf?(tr?'var(--bad)':k==='lnp'?'var(--saf)':'var(--ok)'):'var(--vio)'):'var(--line)'}" stroke-width="1.5" opacity="${hot?1:.6}"/>`;
   lb.forEach((t,j)=>{g+=T(x,y+4+j*13-(lb.length>1?0:0),t,{a:'middle',s:lb.length>1?10.5:11.5,w:800,c:hot?(leaf?(tr?'var(--bad)':k==='lnp'?'var(--saf)':'var(--ok)'):'#fff'):'var(--mute)'});});});
  sv.innerHTML=g;
  wt.innerHTML=next?`<div class="vctl" style="justify-content:flex-start;margin:6px 0"><span class="small">${next} result:</span>${pills([`${next} negative`,`${next} positive`],-1,'sm')}</div>`:`<div class="vctl" style="justify-content:flex-start;margin:6px 0"><button class="pill wr">Start the tests again</button></div>`;
  wt.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{const v=p.dataset.i==='1'?'+':'-';if(r1===null)r1=v;else r2=v;draw();});
  const rb=wt.querySelector('.wr');if(rb)rb.onclick=()=>{r1=null;r2=null;draw();};
  info.innerHTML=end?`<b>${end}</b>`:`<b>Wells ${sc}: DVT ${lik?'likely (&gt;1)':'unlikely (≤1)'}.</b> ${lik?'Go straight to compression ultrasound (&gt;95% sensitive and specific for proximal DVT).':'Start with a D-dimer: a negative result helps exclude DVT; a positive one means nothing on its own.'} Choose the ${next.toLowerCase()==='d-dimer'?'D-dimer':'ultrasound'} result below the tree.`+(lik&&r1===null?'<div class="rx">If the ultrasound can\'t be done the same day, give one therapeutic LMWH dose while waiting.</div>':'');};
 draw();
};

VMAPX['w10-hemostasis']=Object.assign(VMAPX['w10-hemostasis']||{},{'The four steps of hemostasis':['w10steps']});
VMAPX['w10-coagadult']=Object.assign(VMAPX['w10-coagadult']||{},{'The coagulation tests: PT/INR, aPTT, TT, fibrinogen':['w10cascade'],'Interpreting the pattern (and the mixing study)':['w10pattern']});
VMAPX['w10-anticoag']=Object.assign(VMAPX['w10-anticoag']||{},{'Warfarin (vitamin K antagonist)':['w10warf']});
VMAPX['w10-thrombosis']=Object.assign(VMAPX['w10-thrombosis']||{},{'Diagnosing DVT':['w10wells']});

/* ================= WEEK 11 VISUALS: white cells, leukemia, MPNs ================= */
Object.assign(VTXT,{
 w11algo:['Sorting a high white count in two questions','Pick a case, or tap a box on the bottom row. The path from "High WBC" lights up and the box beside it says what to do next.','Myeloid or lymphoid, then immature or mature. Blasts mean acute leukemia and a same-day call to hematology; mature cells mean rule out a reactive cause first, then prove clonality.'],
 w11fn:['Is this febrile neutropenia?','Drag the ANC, pick a temperature, and say whether the count is about to fall. The verdict updates as you go.','Neutropenia is ANC <1.5, severe <0.5. Fever means one oral reading >38.3°C or ≥38.0°C sustained over 1 hour. Fever plus ANC <0.5 (or expected <0.5 within 48 h) is an oncologic emergency: IV antibiotics within the hour.'],
 w11jak2:['JAK2 V617F: a kinase with its brake cut','Switch between the three states. Moving dots are signals running from JAK2 to the nucleus; the bottom row shows which blood lines go up.','Normal JAK2 fires only when its cytokine binds. V617F breaks the JH2 brake, so JAK2 signals with no EPO: red cells rise, often with platelets and granulocytes, and serum EPO falls.'],
 w11epo:['EPO: the thermostat that splits primary from secondary','Pick a cause. Follow the loop and read the two gauges: serum EPO and red cells.','Secondary erythrocytosis drives the marrow with EPO, so EPO is normal or high. In PV the marrow runs on its own (JAK2 V617F) and feedback pushes EPO low. That is why the work-up is EPO first, then JAK2.'],
 w11allrisk:['Pediatric ALL: standard or high risk?','Drag age and white count to move the dot on the grid, then pick the leukemia genetics.','Standard risk needs both age 1 to under 10 and WBC <50. Genetics shift the risk, and response to treatment (MRD) is the strongest predictor of all.']
});
SIDE.add('w11algo');SIDE.add('w11jak2');SIDE.add('w11epo');

/* ---- Leukocytosis master algorithm ---- */
V.w11algo=el=>{
 const b=frame(el,{t:'Sorting a high white count'});
 const N={
  root:{x:240,y:22,w:112,h:28,l:['High WBC']},
  my:{x:120,y:76,w:104,h:28,l:['Myeloid']},
  ly:{x:360,y:76,w:104,h:28,l:['Lymphoid']},
  myI:{x:60,y:132,w:104,h:34,l:['Immature','(blasts)']},
  myM:{x:180,y:132,w:104,h:34,l:['Mature']},
  lyM:{x:300,y:132,w:104,h:34,l:['Mature']},
  lyI:{x:420,y:132,w:104,h:34,l:['Immature','(blasts)']},
  aml:{x:52,y:204,w:84,h:34,l:['AML']},
  cml:{x:146,y:204,w:84,h:34,l:['CML, CMML,','other MPN'],s:'primary'},
  rea:{x:240,y:204,w:84,h:34,l:['Reactive'],s:'secondary'},
  cll:{x:334,y:204,w:84,h:34,l:['CLL, other','LPD'],s:'primary'},
  all:{x:428,y:204,w:84,h:34,l:['ALL']}};
 const E=[['root','my'],['root','ly'],['my','myI'],['my','myM'],['ly','lyM'],['ly','lyI'],['myI','aml'],['myM','cml'],['myM','rea'],['lyM','rea'],['lyM','cll'],['lyI','all']];
 const C=[
  {n:'Blasts with Auer rods',p:['root','my','myI','aml'],x:'<b>AML.</b> Immature myeloid cells: an Auer rod means the blast is myeloid. More than 10% blasts is concerning for acute leukemia.',rx:'Call the on-call hematologist the day you get the result. They will ask about DIC, leukostasis and tumour lysis.'},
  {n:'6-year-old with blasts',p:['root','ly','lyI','all'],x:'<b>ALL.</b> Lymphoid blasts. Suspect ALL in children and young patients with blasts on the film.',rx:'Same-day call to hematology, with the same three questions: DIC, leukostasis, tumour lysis.'},
  {n:'Every myeloid stage, high basophils',p:['root','my','myM','cml'],x:'<b>CML or another MPN.</b> Mature myeloid cells driven by a marrow problem. In CML the film shows every stage of maturation, often with high basophils and eosinophils, and blasts usually <10% in chronic phase.',rx:'Prove clonality: karyotype for the Philadelphia chromosome, FISH for t(9;22), BCR-ABL.'},
  {n:'Neutrophilia with toxic granules',p:['root','my','myM','rea'],x:'<b>Reactive neutrophilia.</b> Mature cells with toxic granules, vacuoles or Döhle bodies, and no blasts or promyelocytes. Think infection, tissue necrosis, trauma, autoimmune disease, steroids, lithium, G-CSF, smoking.',rx:'Rule out secondary causes first. Only then look for a marrow problem.'},
  {n:'Young adult, sore throat, reactive lymphs',p:['root','ly','lyM','rea'],x:'<b>Reactive lymphocytosis.</b> Viral infection is the commonest benign cause, and EBV (mono) is most common in young people. Reactive lymphocytes have abundant cytoplasm that wraps around neighbouring red cells.',rx:'Monospot. Repeat the count in 4–6 weeks.'},
  {n:'70-year-old, mature lymphs for 6 weeks',p:['root','ly','lyM','cll'],x:'<b>CLL or another lymphoproliferative disorder.</b> The lymphocytosis persists past 4–6 weeks with no secondary cause. The cells look mature, so the film can\'t prove clonality.',rx:'Peripheral blood flow cytometry.'}];
 const leafCase={aml:0,all:1,cml:2,rea:3,cll:5};
 let i=0;
 const draw=()=>{
  const c=C[i],on=new Set(c.p);
  let g=`<svg viewBox="0 0 480 250" class="vz">`;
  E.forEach(([a,z])=>{const A=N[a],Z=N[z],hl=on.has(a)&&on.has(z);g+=`<line x1="${A.x}" y1="${A.y+A.h/2}" x2="${Z.x}" y2="${Z.y-Z.h/2}" stroke="${hl?'var(--saf)':'var(--line)'}" stroke-width="${hl?3:1.6}" class="tr"/>`;});
  Object.entries(N).forEach(([k,n])=>{const hl=on.has(k),leaf=k in leafCase,end=hl&&k===c.p[3];
   const fill=end?'var(--saf)':hl?'var(--saf-bg)':'var(--panel)',st=hl?'var(--saf)':'var(--line)',tc=end?'#fff':hl?'var(--saf)':'var(--ink)';
   g+=`<g ${leaf?`class="lf" data-k="${k}" style="cursor:pointer"`:''}><rect x="${n.x-n.w/2}" y="${n.y-n.h/2}" width="${n.w}" height="${n.h}" rx="9" fill="${fill}" stroke="${st}" stroke-width="${hl?2:1.2}" class="tr"/>`;
   g+=n.l.length>1?T(n.x,n.y-4,n.l[0],{a:'middle',s:11.5,w:700,c:tc})+T(n.x,n.y+12,n.l[1],{a:'middle',s:11.5,w:700,c:tc}):T(n.x,n.y+4,n.l[0],{a:'middle',s:12.5,w:800,c:tc});
   if(n.s)g+=T(n.x,n.y+n.h/2+13,n.s,{a:'middle',s:10.5,c:hl?'var(--saf)':'var(--mute)'});
   g+='</g>';});
  g+='</svg>';
  b.innerHTML=g+pills(C.map(x=>x.n),i,'sm')+`<div class="vinfo">${c.x}<div class="rx">${c.rx}</div></div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
  b.querySelectorAll('.lf').forEach(n=>n.onclick=()=>{i=leafCase[n.dataset.k];draw();});
 };
 draw();
};
VMAPX['w11-leukocytosis']=Object.assign(VMAPX['w11-leukocytosis']||{},{'The master algorithm: lineage and maturity':['w11algo']});

/* ---- ANC grading and febrile neutropenia ---- */
V.w11fn=el=>{
 const b=frame(el,{t:'Is this febrile neutropenia?'});
 const TP=[{n:'37.4°C',f:0,r:'below 38.0'},{n:'38.1°C once',f:0,r:'once, not >38.3'},{n:'38.0°C for 1 h',f:1,r:'≥38.0 for 1 h'},{n:'38.5°C once',f:1,r:'once, >38.3'}];
 let anc=0.3,t=3,exp=false;
 b.innerHTML=`<svg viewBox="0 0 480 160" class="vz"></svg><input type="range" min="0" max="3" step="0.05" value="${anc}" class="rng2" aria-label="Absolute neutrophil count">${pills(TP.map(x=>x.n),t,'sm')}<div style="display:flex;margin:4px 0 8px"><button class="qs" style="flex:1"><i></i>ANC expected to fall below 0.5 within 48 hours (e.g. after chemo)</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo'),qb=b.querySelector('.qs');
 const X=a=>30+Math.min(a,3)/3*420;
 const B=[[0,0.5,'Severe','var(--bad)'],[0.5,1,'Moderate','var(--iod)'],[1,1.5,'Mild','var(--sky)'],[1.5,3,'Not neutropenic','var(--ok)']];
 const box=(x,w,on,l1,l2,big)=>`<rect x="${x}" y="104" width="${w}" height="46" rx="10" fill="${on?(big?'var(--bad)':'var(--bad-bg)'):'var(--panel)'}" stroke="${on?'var(--bad)':'var(--line)'}" stroke-width="1.5" class="tr"/>`+T(x+w/2,123,l1,{a:'middle',s:12,w:800,c:on?(big?'#fff':'var(--bad)'):'var(--ink)'})+T(x+w/2,140,l2,{a:'middle',s:10.5,c:on&&big?'#fff':'var(--mute)'});
 const draw=()=>{
  const fev=TP[t].f===1,low=anc<0.5,neu=low||exp,fn=fev&&neu;
  let g=T(30,16,'ANC (× 10⁹/L)',{s:11.5,w:700,c:'var(--mute)'})+T(450,16,'LHSC normal starts at 2.0',{a:'end',s:10.5,c:'var(--mute)'});
  B.forEach(([a,z,l,c])=>{const on=anc>=a&&(anc<z||(z===3&&anc>=3));g+=`<rect x="${X(a)}" y="26" width="${X(z)-X(a)}" height="30" fill="${c}" opacity="${on?.38:.14}" class="tr"/>`+T((X(a)+X(z))/2,45,l,{a:'middle',s:11,w:on?800:600,c:c});});
  [0,0.5,1,1.5,2,2.5,3].forEach(v=>g+=`<line x1="${X(v)}" y1="56" x2="${X(v)}" y2="62" stroke="var(--mute)"/>`+T(X(v),75,v===3?'3.0+':v.toFixed(1),{a:'middle',s:10.5,c:'var(--mute)'}));
  g+=`<line x1="${X(anc)}" y1="22" x2="${X(anc)}" y2="62" stroke="var(--ink)" stroke-width="2.5"/><polygon points="${X(anc)-6},84 ${X(anc)+6},84 ${X(anc)},77" fill="var(--ink)"/>`+T(Math.min(440,Math.max(40,X(anc))),97,anc.toFixed(2),{a:'middle',s:11.5,w:800});
  g+=box(10,122,fev,fev?'Fever: yes':'Fever: no',TP[t].r)+T(141,132,'+',{a:'middle',s:18,w:800,c:'var(--mute)'})+box(150,122,neu,low?'ANC <0.5':exp?'Expected <0.5':'ANC ≥0.5',low?'now '+anc.toFixed(2):exp?'within 48 h':'not met')+T(281,132,'=',{a:'middle',s:18,w:800,c:'var(--mute)'})+box(290,180,fn,fn?'Febrile neutropenia':'Not febrile',fn?'oncologic emergency':'neutropenia',true);
  sv.innerHTML=g;
  qb.classList.toggle('on',exp);qb.querySelector('i').textContent=exp?'✓':'';
  const grade=anc<0.5?'<b>Severe neutropenia</b> (ANC <0.5)':anc<1?'<b>Moderate neutropenia</b> (0.5–0.99)':anc<1.5?'<b>Mild neutropenia</b> (1.0–1.5)':'<b>No neutropenia</b> (ANC ≥1.5)';
  let x=grade+(exp&&anc>=0.5?', but expected to fall below 0.5 within 48 hours, which meets the criterion':'')+'. ';
  if(anc<0.5)x+='Expect Gram-negatives (<i>E. coli</i>, <i>Pseudomonas</i>, <i>Klebsiella</i>), Gram-positives (<i>S. aureus</i>, strep, enterococci), HSV, CMV or VZV reactivation, and fungi (<i>Candida</i>, <i>Aspergillus</i>, Mucor). ';
  if(fn)x+='<b>Febrile neutropenia.</b> The patient can\'t make pus, so fever may be the only sign of sepsis. Treat first, find the source second.<div class="rx">Stabilise · CBC, cultures, chest X-ray · look for a source (perianal inspection, no rectal exam) · IV carbapenem or pip-tazo, add vancomycin for skin or line infection · admit</div>';
  else if(neu&&!fev)x+='No fever by the definition yet. With an ANC under 0.5, a fever at any point becomes an emergency.';
  else if(fev)x+='Fever, but the ANC is not below 0.5 and not expected to fall there, so this is not febrile neutropenia by the definition.';
  else x+='Neither criterion is met.';
  vi.innerHTML=x;
 };
 b.querySelector('.rng2').oninput=e=>{anc=+e.target.value;draw();};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{t=+p.dataset.i;setPills(b,t);draw();});
 qb.onclick=()=>{exp=!exp;draw();};
 draw();
};
VMAPX['w11-leukopenia']=Object.assign(VMAPX['w11-leukopenia']||{},{'Febrile neutropenia: an oncologic emergency':['w11fn']});

/* ---- JAK2 V617F switch ---- */
V.w11jak2=el=>{
 const b=frame(el,{t:'JAK2 V617F'});
 const M=['Normal JAK2, no EPO','Normal JAK2 + EPO','JAK2 V617F, no EPO'];
 const ACT=[[0,0,0],[1,0,0],[1,1,1]];
 const R=[{x:152,n:'EPO receptor',o:'Red cells'},{x:272,n:'TPO receptor',o:'Platelets'},{x:392,n:'G-CSF receptor',o:'Granulocytes'}];
 const INFO=[
  '<b>Resting.</b> JAK2 is a tyrosine kinase attached to the inside of cytokine receptors. Its JH2 pseudokinase domain works as a brake, so with no cytokine bound, nothing signals.',
  '<b>EPO binds, JAK2 fires.</b> EPO docks on its receptor, JAK2 switches on and signals (STAT, PI3K, RAS-MAPK), so red cell precursors survive and divide. Only EPO is added here, so only the EPO receptor fires.',
  '<b>V617F cuts the brake.</b> Valine becomes phenylalanine at position 617, inside the JH2 domain. JAK2 now signals with no cytokine at all. JAK2 also serves the TPO and G-CSF receptors, so PV often raises all three lines. The extra red cells switch EPO off: serum EPO is low.<div class="rx">JAK2 V617F: >90–95% of PV, 50–60% of ET and MF. Gene on chromosome 9p.</div>'];
 let m=2,lt=0;
 b.innerHTML=`<svg viewBox="0 0 480 250" class="vz"><g class="st"></g><g class="dots"></g></svg>${pills(M,m,'sm')}<div class="vinfo"></div>`;
 const st=b.querySelector('.st'),dots=b.querySelector('.dots'),vi=b.querySelector('.vinfo');
 const draw=()=>{
  const a=ACT[m],mut=m===2;
  let g=`<rect x="0" y="58" width="480" height="16" fill="var(--soft)" stroke="var(--line)"/>`+T(474,90,'cell membrane',{a:'end',s:10,c:'var(--mute)'});
  g+=`<rect x="34" y="182" width="420" height="28" rx="12" fill="var(--vio-bg)" stroke="var(--vio)" stroke-opacity=".35"/>`+T(244,200,'Nucleus: STAT, PI3K, RAS-MAPK → survive and divide',{a:'middle',s:11.5,w:700,c:'var(--vio)'});
  g+=T(106,111,'JH1 kinase',{a:'end',s:10.5,c:'var(--mute)'})+T(106,135,mut?'JH2 broken':'JH2 brake',{a:'end',s:10.5,w:mut?800:400,c:mut?'var(--bad)':'var(--mute)'});
  R.forEach((r,k)=>{const on=a[k];
   g+=T(r.x,16,r.n,{a:'middle',s:11.5,w:700,c:on?'var(--vio)':'var(--ink)'});
   g+=`<path d="M${r.x-16},34 Q${r.x},52 ${r.x+16},34" fill="none" stroke="var(--sla)" stroke-width="5" stroke-linecap="round"/>`;
   g+=`<rect x="${r.x-11}" y="40" width="7" height="58" rx="3" fill="var(--sla)"/><rect x="${r.x+4}" y="40" width="7" height="58" rx="3" fill="var(--sla)"/>`;
   if(k===0){if(m===1)g+=`<circle cx="${r.x}" cy="36" r="10" fill="var(--iod)" class="tr"/>`+T(r.x+16,34,'EPO',{s:11,w:800,c:'var(--iod)'});
    else g+=`<circle cx="${r.x}" cy="34" r="9" fill="none" stroke="var(--mute)" stroke-dasharray="3 3"/>`+T(r.x+16,34,mut?'EPO low':'no EPO',{s:10.5,w:mut?800:400,c:mut?'var(--bad)':'var(--mute)'});}
   [-1,1].forEach(sd=>{const jx=r.x+sd*24;
    g+=`<ellipse cx="${jx}" cy="108" rx="13" ry="10" fill="${on?'var(--vio)':'var(--sla)'}" opacity="${on?1:.45}" class="tr"/>`;
    g+=`<ellipse cx="${jx}" cy="131" rx="11" ry="8" fill="${mut?'var(--bad)':'var(--iod)'}" opacity="${mut?.9:.75}"/>`;
    if(mut)g+=`<path d="M${jx-6},126 l4,4 -3,3 5,4" fill="none" stroke="var(--panel)" stroke-width="1.8"/>`;
    if(on)g+=T(jx,112,'P',{a:'middle',s:10,w:800,c:'#fff'});});
   g+=T(r.x,236,(on?'↑ ':'')+r.o,{a:'middle',s:12,w:on?800:500,c:on?'var(--vio)':'var(--mute)'});
  });
  st.innerHTML=g;
  vi.innerHTML=INFO[m];
  paint(lt);
 };
 const paint=t=>{const a=ACT[m];let d='';
  R.forEach((r,k)=>{if(!a[k])return;for(let j=0;j<3;j++){const ph=(t*0.7+j/3)%1;[-1,1].forEach(sd=>{const x=r.x+sd*24*(1-ph),y=142+ph*36;d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="var(--vio)" opacity="${(1-ph*.6).toFixed(2)}"/>`;});}});
  dots.innerHTML=d;};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;setPills(b,m);draw();});
 draw();
 loop(el,t=>{lt=t;paint(t);});
};
VMAPX['w11-mpn']=Object.assign(VMAPX['w11-mpn']||{},{'Driver mutations and JAK2':['w11jak2']});

/* ---- EPO feedback loop: primary vs secondary erythrocytosis ---- */
V.w11epo=el=>{
 const b=frame(el,{t:'EPO thermostat'});
 const S=[
  {n:'Normal',epo:1,hb:1,x:'<b>The thermostat.</b> Low oxygen stabilises HIF in kidney cells, which switches on the EPO gene. EPO tells marrow precursors (through JAK2) to survive and divide. More red cells deliver more oxygen, and EPO turns back down.'},
  {n:'Hypoxia (COPD, sleep apnea)',epo:2,hb:2,x:'<b>Secondary: hypoxia.</b> COPD, right-to-left shunt, smoking, sleep apnea or high altitude keep the kidney short of oxygen, so EPO stays up and Hb rises. The extra red cells are compensating, so be careful suggesting phlebotomy.',rx:'EPO normal/high, JAK2 negative → find the cause: PFTs, echo, sleep study.'},
  {n:'EPO-producing tumour',epo:2,hb:2,x:'<b>Secondary: EPO-producing tumour.</b> Renal cell carcinoma, hepatocellular carcinoma, cerebellar hemangioblastoma or pheochromocytoma make EPO outside the feedback loop. EPO is high although oxygen is fine.',rx:'EPO normal/high, JAK2 negative → if PFTs, echo and sleep study are negative, consider CT for an EPO-producing tumour.'},
  {n:'Polycythemia vera',epo:0,hb:2,x:'<b>Primary: polycythemia vera.</b> JAK2 V617F makes the marrow divide without EPO. Red cells (often platelets and white cells too) rise, oxygen is plentiful, and the kidney shuts EPO off. A low EPO says the marrow itself is the driver.',rx:'Low EPO + JAK2 V617F positive → PV: treat and refer. JAK2 V617F negative → JAK2 exon 12 and bone marrow.'}];
 let i=3;
 const fl=RM?'':'flow';
 const gauge=(x,y,v)=>{let s='';['low','normal','high'].forEach((l,k)=>{const on=k===v;s+=`<rect x="${x+k*48}" y="${y}" width="46" height="18" rx="5" fill="${on?(k===1?'var(--ok)':'var(--bad)'):'var(--soft)'}" class="tr"/>`+T(x+k*48+23,y+13,l,{a:'middle',s:10.5,w:on?800:500,c:on?'#fff':'var(--mute)'});});return s;};
 const box=(x,y,t1,t2)=>`<rect x="${x}" y="${y}" width="164" height="64" rx="12" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>`+T(x+12,y+21,t1,{s:12.5,w:800})+(t2?T(x+12,y+40,t2,{s:10.5,c:'var(--mute)'}):'');
 const arr=(x1,y1,x2,y2,on,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'var(--vio)'}" stroke-width="${on?3:1.6}" stroke-dasharray="${on?'7 5':'3 5'}" opacity="${on?1:.45}" class="${on?fl:''}" marker-end="url(#w11ah)"/>`;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 480 250" class="vz"><defs><marker id="w11ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--vio)"/></marker></defs>`;
  g+=box(14,16,'Kidney','senses O₂ (HIF)')+box(302,16,'Serum EPO','')+gauge(314,50,s.epo)+box(302,160,'Marrow','EPO receptor → JAK2')+box(14,160,'Red cells (Hb)','')+gauge(26,194,s.hb);
  // arrows
  g+=arr(178,40,298,40,i!==3&&i!==2)+T(238,32,'makes EPO',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=arr(384,82,384,156,i!==3)+T(392,122,i===3?'not needed':'drives',{s:10.5,c:i===3?'var(--bad)':'var(--mute)',w:i===3?800:400});
  g+=arr(298,192,182,192,true)+T(240,184,'new red cells',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=arr(96,156,96,84,true,i===1?'var(--bad)':'')+T(104,124,i===1?'O₂ delivery low':i===0?'O₂ delivery':'O₂ plentiful',{s:10.5,w:i===1?800:400,c:i===1?'var(--bad)':'var(--mute)'});
  if(i===1)g+=T(104,140,'(lungs, shunt, altitude)',{s:10,c:'var(--bad)'});
  if(i===2)g+=`<rect x="196" y="96" width="98" height="40" rx="10" fill="var(--bad-bg)" stroke="var(--bad)"/>`+T(245,113,'Tumour',{a:'middle',s:12,w:800,c:'var(--bad)'})+T(245,128,'makes EPO',{a:'middle',s:10.5,c:'var(--bad)'})+arr(294,104,330,84,true,'var(--bad)');
  if(i===2)g+=T(245,150,'(outside the feedback loop)',{a:'middle',s:9.5,c:'var(--mute)'});
  if(i===3)g+=`<rect x="376" y="166" width="84" height="19" rx="6" fill="var(--bad)"/>`+T(418,179,'JAK2 V617F',{a:'middle',s:10.5,w:800,c:'#fff'})+T(238,100,'EPO turned off by feedback',{a:'middle',s:10,w:800,c:'var(--bad)'});
  g+='</svg>';
  b.innerHTML=g+pills(S.map(x=>x.n),i,'sm')+`<div class="vinfo">${s.x}${s.rx?`<div class="rx">${s.rx}</div>`:''}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
 };
 draw();
};
VMAPX['w11-erythrocytosis']=Object.assign(VMAPX['w11-erythrocytosis']||{},{'The work-up: EPO first, then JAK2':['w11epo']});

/* ---- Pediatric ALL risk ---- */
V.w11allrisk=el=>{
 const b=frame(el,{t:'Pediatric ALL risk'});
 const G=[{n:'Genetics not back',k:0},{n:'t(12;21) ETV6-RUNX1',k:1},{n:'Hyperdiploidy >50',k:1},{n:'t(9;22) Philadelphia',k:-1},{n:'MLL (11q23)',k:-1},{n:'Hypodiploidy <44',k:-1},{n:'iAMP21',k:-1}];
 let age=4,wbc=20,gi=0;
 b.innerHTML=`<svg viewBox="0 0 480 220" class="vz"></svg><label style="display:block;font-size:13.5px;color:var(--mute)">Age: <b class="la"></b></label><input type="range" min="0.5" max="18" step="0.5" value="${age}" class="rng2 ra" aria-label="Age in years"><label style="display:block;font-size:13.5px;color:var(--mute)">WBC at diagnosis: <b class="lw"></b></label><input type="range" min="1" max="150" step="1" value="${wbc}" class="rng2 rw" aria-label="White count">${pills(G.map(x=>x.n),gi,'sm')}<div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo');
 const X=a=>54+a/18*410,Y=w=>188-Math.min(w,150)/150*168;
 const draw=()=>{
  const sr=age>=1&&age<10&&wbc<50;
  let g=`<rect x="${X(0)}" y="${Y(150)}" width="${X(18)-X(0)}" height="${Y(0)-Y(150)}" fill="var(--bad)" opacity=".07"/><rect x="${X(1)}" y="${Y(50)}" width="${X(10)-X(1)}" height="${Y(0)-Y(50)}" fill="var(--ok)" opacity="${sr?.3:.16}" class="tr"/>`;
  g+=T((X(1)+X(10))/2,Y(25)+4,'Standard risk',{a:'middle',s:12.5,w:800,c:'var(--ok)',h:1})+T(X(14),Y(110),'High risk',{a:'middle',s:12.5,w:800,c:'var(--bad)'});
  g+=`<line x1="${X(1)}" y1="${Y(150)}" x2="${X(1)}" y2="${Y(0)}" stroke="var(--mute)" stroke-dasharray="4 3"/><line x1="${X(10)}" y1="${Y(150)}" x2="${X(10)}" y2="${Y(0)}" stroke="var(--mute)" stroke-dasharray="4 3"/><line x1="${X(0)}" y1="${Y(50)}" x2="${X(18)}" y2="${Y(50)}" stroke="var(--mute)" stroke-dasharray="4 3"/>`;
  g+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(18)}" y2="${Y(0)}" stroke="var(--ink)" stroke-opacity=".5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(150)}" stroke="var(--ink)" stroke-opacity=".5"/>`;
  [0,1,5,10,15,18].forEach(v=>g+=T(X(v),Y(0)+15,v,{a:'middle',s:10.5,c:(v===1||v===10)?'var(--ink)':'var(--mute)',w:(v===1||v===10)?800:400}));
  g+=T(X(18),Y(0)+29,'age (years)',{a:'end',s:10.5,c:'var(--mute)'});
  [0,50,100,150].forEach(v=>g+=T(X(0)-6,Y(v)+4,v,{a:'end',s:10.5,c:v===50?'var(--ink)':'var(--mute)',w:v===50?800:400}));
  g+=T(X(0)+6,Y(150)+12,'WBC × 10⁹/L',{s:10.5,c:'var(--mute)'});
  g+=`<circle cx="${X(age)}" cy="${Y(wbc)}" r="8" fill="${sr?'var(--ok)':'var(--bad)'}" stroke="var(--panel)" stroke-width="2.5" class="tr"/>`;
  sv.innerHTML=g;
  b.querySelector('.la').textContent=age<1?age+' years (infant)':age+' years';
  b.querySelector('.lw').textContent=wbc+(wbc>=150?'+':'')+' × 10⁹/L';
  const why=[];if(age<1)why.push('infant');if(age>=10)why.push('age ≥10');if(wbc>=50)why.push('WBC ≥50');
  let x=sr?'<b>NCI/Rome: standard risk.</b> Age ≥1 and <10 years and WBC <50.':`<b>NCI/Rome: high risk</b> (${why.join(', ')}). Standard risk needs both age 1 to under 10 and WBC <50.`;
  const gg=G[gi];
  x+=gg.k===1?` <b>${gg.n}</b> is favourable genetics (as are trisomies 4, 10 and 17).`:gg.k===-1?` <b>${gg.n}</b> is unfavourable genetics.`:' Genetics will refine this: favourable are t(12;21), hyperdiploidy and trisomies 4, 10, 17; unfavourable are Ph, MLL, hypodiploidy, iAMP21.';
  x+='<div class="small">Also counted: CNS status from the diagnostic LP (CNS 1–3) and testicular disease. Then response decides the most: MRD-negative (≤0.01%) children had about 88% survival vs about 30% with MRD >1%.</div>';
  vi.innerHTML=x;
 };
 b.querySelector('.ra').oninput=e=>{age=+e.target.value;draw();};
 b.querySelector('.rw').oninput=e=>{wbc=+e.target.value;draw();};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{gi=+p.dataset.i;setPills(b,gi);draw();});
 draw();
};
VMAPX['w11-pedsleuk']=Object.assign(VMAPX['w11-pedsleuk']||{},{'Risk stratification in ALL':['w11allrisk']});

/* ================= WEEK 12 VISUALS: nodes, lymphoma, myeloma ================= */
Object.assign(VTXT,{
 w12nodes:['Where is the node? Follow the drainage','Tap a node group on the body (or a button). The shaded area is what it drains, and the box says what to look for.','A node points to the area it drains. Supraclavicular is malignancy until proven otherwise (Virchow\'s node, classically left); epitrochlear suggests secondary syphilis, local infection or lymphoma.'],
 w12medi:['Mediastinal mass: the compartment gives the differential','Tap a compartment on this side view of the chest (front on the left, spine on the right). Read what lives there and what grows there.','Anterior masses are the 5 Ts: thymoma, "terrible" lymphoma, teratoma, thyroid, thoracic aorta. Under 40 think lymphoma; over 40 thymoma is the most common anterior mass.'],
 w12annarbor:['Ann Arbor staging on the body','Pick a stage and the involved sites light up. Add B symptoms or bulk to build the full label.','The diaphragm is the dividing line: I one node region, II two or more on one side, III both sides, IV diffuse organ involvement such as liver or marrow. Add A or B for B symptoms, and X for a mass >10 cm.'],
 w12cd5:['Two markers sort the B-cell lymphomas','Set CD5 and CD10 with the buttons, or tap a box. Then tap a lymphoma to see the clue that confirms it.','CD5+ B cells = SLL/CLL (CD23+) or mantle cell (cyclin D1+). CD10/BCL6+ = germinal-centre lymphomas: follicular, DLBCL, Burkitt. Neither = marginal zone or lymphoplasmacytic.'],
 w12mgus:['MGUS, smoldering or myeloma?','Drag the marrow plasma cell percentage and tick any CRAB organ damage. The spectrum at the top shows where the patient sits.','Under 10% plasma cells and no CRAB = MGUS (about 1%/year). 10% or more and no CRAB = smoldering myeloma (10–20%/year). 10% or more plus CRAB = myeloma, which needs treatment.']
});
SIDE.add('w12nodes');SIDE.add('w12medi');SIDE.add('w12annarbor');SIDE.add('w12cd5');

/* shared front-view body, centred at x=180 in a 360-wide viewBox */
const W12_body=()=>{
 const limb=(x1,y1,x2,y2,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--line)" stroke-width="${w+2.5}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--soft)" stroke-width="${w}" stroke-linecap="round"/>`;
 return limb(160,174,156,292,24)+limb(200,174,204,292,24)+limb(138,80,120,146,17)+limb(120,146,110,214,15)+limb(222,80,240,146,17)+limb(240,146,250,214,15)
  +`<circle cx="108" cy="224" r="9" fill="var(--soft)" stroke="var(--line)"/><circle cx="252" cy="224" r="9" fill="var(--soft)" stroke="var(--line)"/>`
  +`<path d="M136,76 Q180,66 224,76 L218,178 L142,178 Z" fill="var(--soft)" stroke="var(--line)" stroke-width="1.3"/>`
  +`<rect x="170" y="54" width="20" height="16" fill="var(--soft)" stroke="var(--line)"/><circle cx="180" cy="36" r="22" fill="var(--soft)" stroke="var(--line)" stroke-width="1.3"/>`
  +T(20,296,'patient\'s right',{s:10,c:'var(--mute)'})+T(340,296,'patient\'s left',{a:'end',s:10,c:'var(--mute)'});
};

/* ---- Lymph node site map ---- */
V.w12nodes=el=>{
 const b=frame(el,{t:'Lymph node sites'});
 const S=[
  {n:'Cervical',p:[[166,58],[194,58]],r:`<circle cx="180" cy="36" r="22"/><rect x="170" y="54" width="20" height="16"/>`,d:'Scalp, mouth, pharynx, neck',k:'Infection (EBV, pharyngitis, tonsillitis, TB); lymphoma; head and neck squamous cell carcinoma.'},
  {n:'Supraclavicular',p:[[156,74],[204,74]],big:1,r:`<path d="M136,76 Q180,66 224,76 L218,178 L142,178 Z"/>`,d:'Chest and abdomen',k:'Malignancy until proven otherwise: intra-thoracic or intra-abdominal cancer. Virchow\'s node is classically the left one, where the thoracic duct drains.'},
  {n:'Mediastinal',p:[[180,100]],dash:1,r:`<ellipse cx="163" cy="106" rx="13" ry="24"/><ellipse cx="197" cy="106" rx="13" ry="24"/>`,d:'Lungs, mediastinum',k:'TB, sarcoidosis, primary or secondary malignancy.'},
  {n:'Axillary',p:[[142,92],[218,92]],r:`<line x1="138" y1="80" x2="120" y2="146" stroke-width="17" stroke-linecap="round"/><line x1="120" y1="146" x2="110" y2="214" stroke-width="15" stroke-linecap="round"/><line x1="222" y1="80" x2="240" y2="146" stroke-width="17" stroke-linecap="round"/><line x1="240" y1="146" x2="250" y2="214" stroke-width="15" stroke-linecap="round"/><circle cx="160" cy="108" r="11"/><circle cx="200" cy="108" r="11"/>`,d:'Breast, arm, chest wall',k:'Breast carcinoma, melanoma, arm infection (cat scratch).'},
  {n:'Epitrochlear',p:[[129,148],[231,148]],r:`<line x1="120" y1="150" x2="110" y2="214" stroke-width="15" stroke-linecap="round"/><circle cx="108" cy="224" r="9"/><line x1="240" y1="150" x2="250" y2="214" stroke-width="15" stroke-linecap="round"/><circle cx="252" cy="224" r="9"/>`,d:'Ulnar forearm and hand',k:'Secondary syphilis, local infection, lymphoma.'},
  {n:'Inguinal',p:[[164,182],[196,182]],r:`<line x1="160" y1="178" x2="156" y2="292" stroke-width="24" stroke-linecap="round"/><line x1="200" y1="178" x2="204" y2="292" stroke-width="24" stroke-linecap="round"/><path d="M160,176 L200,176 L180,198 Z"/>`,d:'Leg, external genitalia, anal canal',k:'Leg infection, STI; squamous cell cancer of the penis, vulva or anus.'}];
 let i=1;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 360 300" class="vz">`+W12_body();
  g+=`<g fill="var(--saf)" stroke="var(--saf)" opacity=".28" style="pointer-events:none">${s.r}</g>`;
  S.forEach((n,k)=>{const on=k===i;n.p.forEach(([x,y],j)=>{const left=n.big&&j===1;
   g+=`<g class="nd" data-k="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on?(left?7.5:6.5):5}" fill="${n.dash?'var(--panel)':on?'var(--saf)':'var(--vio)'}" stroke="${n.dash?(on?'var(--saf)':'var(--vio)'):'var(--panel)'}" stroke-width="${n.dash?2:1.5}" ${n.dash?'stroke-dasharray="3 2"':''} class="tr"/></g>`;});});
  g+=T(i===2?250:s.p[s.p.length-1][0]+14,(i===2?100:s.p[s.p.length-1][1])+4,s.n,{s:12,w:800,c:'var(--saf)',h:1});
  g+='</svg>';
  b.innerHTML=g+pills(S.map(x=>x.n),i,'sm')+`<div class="vinfo"><b>${s.n} nodes</b> drain the ${s.d.toLowerCase()}.<div class="rx">Think: ${s.k}</div>${i===2?'<div class="small">Mediastinal nodes are inside the chest: seen on imaging, not felt.</div>':''}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
  b.querySelectorAll('.nd').forEach(n=>n.onclick=()=>{i=+n.dataset.k;draw();});
 };
 draw();
};
VMAPX['w12-lad']=Object.assign(VMAPX['w12-lad']||{},{'Location points to the cause':['w12nodes']});

/* ---- Mediastinal compartments and the 5 Ts ---- */
V.w12medi=el=>{
 const b=frame(el,{t:'Mediastinal compartments'});
 const R=[
  {n:'Anterior',d:'M76,30 L165,30 C140,80 135,130 140,150 C142,190 150,215 160,236 L76,236 Z',lx:118,
   c:'Sternum to pericardium: thymus, lymph nodes, internal thoracic arteries, fat, connective tissue.',
   x:'<b>The 5 Ts:</b><br><b>T</b>hymoma · "<b>T</b>errible" lymphoma · <b>T</b>eratoma / germ cell tumour · <b>T</b>hyroid (substernal goitre) · <b>T</b>horacic aorta',
   a:'Under 40: lymphoma (Hodgkin and non-Hodgkin) dominates, with germ cell tumours in young men. Over 40: thymoma is the most common anterior mass. Children: lymphoblastic lymphoma, Hodgkin, teratoma, thymic lesions.'},
  {n:'Middle',d:'M165,30 L300,30 C292,90 290,190 300,236 L160,236 C150,215 142,190 140,150 C135,130 140,80 165,30 Z',lx:222,
   c:'Heart and pericardium, ascending aorta, pulmonary trunk, SVC/IVC, pulmonary veins, phrenic and recurrent laryngeal nerves, lymph nodes.',
   x:'<b>Differential:</b> lymphadenopathy (lymphoma, sarcoid, metastatic lung cancer), benign cysts (bronchogenic, pericardial, enteric; 20%), esophageal tumours, vascular masses.'},
  {n:'Posterior',d:'M300,30 L380,30 L380,236 L300,236 C290,190 292,90 300,30 Z',lx:340,
   c:'Esophagus, descending aorta, vagus nerves, azygos system, thoracic duct, sympathetic trunk.',
   x:'<b>Differential:</b> neurogenic tumours, meningoceles, thoracic spine lesions.'}];
 let i=0;
 const vt=(x,y,s,c)=>`<text x="${x}" y="${y}" transform="rotate(-90 ${x} ${y})" text-anchor="middle" fill="${c||'var(--mute)'}" style="font-size:calc(10px + var(--fb,0px))">${s}</text>`;
 const draw=()=>{const r=R[i];
  let g=`<svg viewBox="0 0 480 262" class="vz">`;
  R.forEach((q,k)=>{const on=k===i;g+=`<path d="${q.d}" class="cp tr" data-k="${k}" style="cursor:pointer" fill="${on?'var(--vio)':'var(--soft)'}" fill-opacity="${on?.22:.7}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="${on?2:1}"/>`;
   g+=T(q.lx,254,q.n,{a:'middle',s:12.5,w:on?800:600,c:on?'var(--vio)':'var(--mute)'});});
  g+=`<g style="pointer-events:none">`;
  g+=`<rect x="54" y="30" width="18" height="206" rx="7" fill="var(--panel)" stroke="var(--ink)" stroke-opacity=".45"/>`+vt(63,133,'sternum','var(--ink)');
  for(let y=30;y<232;y+=34)g+=`<rect x="388" y="${y}" width="40" height="30" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-opacity=".45"/>`;
  g+=vt(446,133,'spine','var(--ink)')+T(30,20,'front',{s:10.5,c:'var(--mute)'})+T(458,20,'back',{a:'end',s:10.5,c:'var(--mute)'});
  g+=`<ellipse cx="110" cy="76" rx="24" ry="15" fill="var(--panel)" stroke="var(--mute)"/>`+T(110,80,'thymus',{a:'middle',s:10});
  g+=`<rect x="196" y="36" width="20" height="96" rx="9" fill="var(--panel)" stroke="var(--mute)"/><rect x="222" y="44" width="18" height="86" rx="8" fill="var(--panel)" stroke="var(--mute)"/>`+T(246,58,'great',{s:10,c:'var(--mute)'})+T(246,72,'vessels',{s:10,c:'var(--mute)'});
  g+=`<ellipse cx="220" cy="172" rx="58" ry="48" fill="var(--panel)" stroke="var(--mute)"/>`+T(220,176,'heart',{a:'middle',s:11,w:700});
  g+=`<rect x="312" y="30" width="16" height="206" rx="7" fill="var(--panel)" stroke="var(--mute)"/><rect x="342" y="40" width="20" height="196" rx="9" fill="var(--panel)" stroke="var(--mute)"/>`+vt(320,150,'esophagus')+vt(352,160,'descending aorta');
  g+=`<path d="M40,236 Q240,226 470,236" fill="none" stroke="var(--ink)" stroke-opacity=".4" stroke-width="2"/>`+T(470,230,'diaphragm',{a:'end',s:9.5,c:'var(--mute)'});
  g+='</g></svg>';
  b.innerHTML=g+pills(R.map(x=>x.n),i)+`<div class="vinfo"><b>${r.n}</b>: ${r.c}<div style="margin-top:6px">${r.x}</div>${r.a?`<div class="small" style="margin-top:6px">${r.a}</div>`:''}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
  b.querySelectorAll('.cp').forEach(p=>p.onclick=()=>{i=+p.dataset.k;draw();});
 };
 draw();
};
VMAPX['w12-mediastinal']=Object.assign(VMAPX['w12-mediastinal']||{},{'Differential by compartment: the 5 Ts':['w12medi']});

/* ---- Ann Arbor staging ---- */
V.w12annarbor=el=>{
 const b=frame(el,{t:'Ann Arbor staging'});
 const P={cR:[166,58],cL:[194,58],axL:[218,92],med:[180,100],pa:[184,158],inR:[164,182],inL:[196,182]};
 const ST=[
  {n:'Stage I',s:['cL'],d:'One node region.'},
  {n:'Stage II',s:['cL','axL','med'],d:'Two or more node regions on the same side of the diaphragm.'},
  {n:'Stage III',s:['cL','med','pa','inR','inL'],d:'Node regions on both sides of the diaphragm.'},
  {n:'Stage IV',s:['cL','med','pa'],o:1,d:'Diffuse organ (extranodal) involvement, for example liver or bone marrow.'}];
 const RN=['I','II','III','IV'];
 let i=1,bs=0,bulk=false;
 b.innerHTML=`<svg viewBox="0 0 360 300" class="vz"></svg><div class="pills sm aast">${ST.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><div class="pills sm aab">${['A: no B symptoms','B: fever, night sweats, weight loss'].map((x,k)=>`<button class="pill ${k===bs?'on':''}" data-i="${k}">${x}</button>`).join('')}</div><div style="display:flex;margin:2px 0 8px"><button class="qs" style="flex:1"><i></i>Bulky: a mass over 10 cm</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo'),qb=b.querySelector('.qs');
 const draw=()=>{const st=ST[i],on=new Set(st.s),bk=on.has('med')?'med':'cL';
  let g=W12_body();
  g+=`<line x1="40" y1="128" x2="320" y2="128" stroke="var(--ink)" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="6 4"/>`+T(322,124,'diaphragm',{a:'end',s:10,c:'var(--mute)'});
  g+=T(40,122,'above',{s:10,c:'var(--mute)'})+T(40,142,'below',{s:10,c:'var(--mute)'});
  g+=`<ellipse cx="157" cy="142" rx="18" ry="10" fill="${st.o?'var(--saf)':'var(--panel)'}" fill-opacity="${st.o?.75:1}" stroke="${st.o?'var(--saf)':'var(--line)'}" class="tr"/>`+T(134,146,'liver',{a:'end',s:10,h:1,w:st.o?800:400,c:st.o?'var(--saf)':'var(--mute)'});
  g+=`<line x1="158" y1="196" x2="157" y2="278" stroke="${st.o?'var(--saf)':'var(--line)'}" stroke-width="${st.o?5:3}" stroke-linecap="round" class="tr"/>`+T(140,250,'marrow',{a:'end',s:10,w:st.o?800:400,c:st.o?'var(--saf)':'var(--mute)'});
  Object.entries(P).forEach(([k,[x,y]])=>{const lit=on.has(k);
   if(bulk&&k===bk)g+=`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="var(--saf)" stroke-width="2.5" stroke-dasharray="4 3"/>`;
   g+=`<circle cx="${x}" cy="${y}" r="${lit?8:5}" fill="${lit?'var(--saf)':'var(--panel)'}" stroke="${lit?'var(--panel)':'var(--mute)'}" stroke-width="1.5" class="tr"/>`;});
  g+=T(300,40,RN[i]+(bs?'B':'A')+(bulk?'X':''),{a:'middle',s:28,w:800,c:'var(--saf)'})+T(300,58,'stage',{a:'middle',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  qb.classList.toggle('on',bulk);qb.querySelector('i').textContent=bulk?'✓':'';
  vi.innerHTML=`<b>${st.n}</b>: ${st.d}<div style="margin-top:6px"><b>${bs?'B':'A'}</b>: ${bs?'one or more B symptoms (fever, night sweats, weight loss).':'no B symptoms.'}${bulk?' <b>X</b>: bulky, a mass over 10 cm.':''}</div><div class="small" style="margin-top:6px">Stage with PET or CT (± bone marrow biopsy). PET lights up active lymphoma because it takes up FDG faster than normal tissue.</div>`;
 };
 b.querySelectorAll('.aast .pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;setPills(b.querySelector('.aast'),i);draw();});
 b.querySelectorAll('.aab .pill').forEach(p=>p.onclick=()=>{bs=+p.dataset.i;setPills(b.querySelector('.aab'),bs);draw();});
 qb.onclick=()=>{bulk=!bulk;draw();};
 draw();
};
VMAPX['w12-lymphoma']=Object.assign(VMAPX['w12-lymphoma']||{},{'Diagnosis and staging work-up':['w12annarbor']});

/* ---- CD5 / CD10 sorter ---- */
V.w12cd5=el=>{
 const b=frame(el,{t:'CD5 and CD10'});
 const L=[{n:'SLL / CLL',q:[0,1],x:'CD23+'},{n:'Mantle cell',q:[0,1],x:'Cyclin D1+'},{n:'Follicular',q:[1,0],x:'follicular pattern of small cells'},{n:'DLBCL',q:[1,0],x:'diffuse pattern of large cells'},{n:'Burkitt',q:[1,0],x:'BCL2−, Ki-67 ~100%, MYC rearranged'},{n:'Marginal zone',q:[1,1],x:'monocytoid appearance'},{n:'Lymphoplasmacytic',q:[1,1],x:'lab clues (high IgM)'}];
 const QI={'0,0':'<b>CD5+ and CD10+</b>: none of the B-cell lymphomas in the lecture table sits here.',
  '0,1':'<b>CD5+ B cells.</b> CD5 normally marks T cells, so a CD5+ B-cell lymphoma is SLL/CLL or mantle cell. CD23 (SLL/CLL) or cyclin D1 (mantle cell) tells them apart.',
  '1,0':'<b>CD10/BCL6+</b> normally marks germinal-centre B cells: follicular, DLBCL and Burkitt. Pattern and cell size split them, and Burkitt is BCL2− with Ki-67 near 100%.',
  '1,1':'<b>Neither marker</b>: marginal zone (monocytoid look) or lymphoplasmacytic (high IgM).'};
 let c5=0,c10=1,sel=-1;
 const sg=v=>v?'−':'+';
 const QX=[66,274],QY=[30,146],QW=204,QH=110;
 b.innerHTML=`<svg viewBox="0 0 480 262" class="vz"></svg><div class="pills sm p5">${['CD5 +','CD5 −'].map((x,k)=>`<button class="pill ${k===c5?'on':''}" data-i="${k}">${x}</button>`).join('')}</div><div class="pills sm p10">${['CD10/BCL6 +','CD10/BCL6 −'].map((x,k)=>`<button class="pill ${k===c10?'on':''}" data-i="${k}">${x}</button>`).join('')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo');
 const draw=()=>{
  let g=T(QX[0]+QW/2,20,'CD10 / BCL6 +',{a:'middle',s:12,w:800,c:c10===0?'var(--vio)':'var(--mute)'})+T(QX[1]+QW/2,20,'CD10 / BCL6 −',{a:'middle',s:12,w:800,c:c10===1?'var(--vio)':'var(--mute)'});
  g+=T(32,QY[0]+QH/2+4,'CD5 +',{a:'middle',s:12,w:800,c:c5===0?'var(--vio)':'var(--mute)'})+T(32,QY[1]+QH/2+4,'CD5 −',{a:'middle',s:12,w:800,c:c5===1?'var(--vio)':'var(--mute)'});
  for(let r=0;r<2;r++)for(let c=0;c<2;c++){const on=r===c5&&c===c10;
   g+=`<rect x="${QX[c]}" y="${QY[r]}" width="${QW}" height="${QH}" rx="12" class="qd tr" data-q="${r},${c}" style="cursor:pointer" fill="${on?'var(--vio-bg)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="${on?2.2:1.2}"/>`;
   const items=L.map((l,k)=>[l,k]).filter(([l])=>l.q[0]===r&&l.q[1]===c);
   if(!items.length)g+=T(QX[c]+QW/2,QY[r]+QH/2+4,'none in the table',{a:'middle',s:11.5,c:'var(--mute)'});
   const y0=QY[r]+QH/2-items.length*16+2;
   items.forEach(([l,k],j)=>{const s=k===sel,y=y0+j*32;
    g+=`<g class="ch" data-k="${k}" style="cursor:pointer"><rect x="${QX[c]+14}" y="${y}" width="${QW-28}" height="26" rx="8" fill="${s?'var(--vio)':on?'var(--panel)':'var(--soft)'}" stroke="${on?'var(--vio)':'var(--line)'}" class="tr"/>`+T(QX[c]+QW/2,y+17,l.n,{a:'middle',s:12,w:700,c:s?'#fff':'var(--ink)'})+'</g>';});
  }
  sv.innerHTML=g;
  setPills(b.querySelector('.p5'),c5);setPills(b.querySelector('.p10'),c10);
  if(sel>=0){const l=L[sel];vi.innerHTML=`<b>${l.n}</b>: CD5 ${sg(l.q[0])}, CD10/BCL6 ${sg(l.q[1])}.<div class="rx">Confirming clue: ${l.x}</div>`;}
  else vi.innerHTML=QI[c5+','+c10]+'<div class="small" style="margin-top:6px">Tap a lymphoma for its confirming clue.</div>';
  sv.querySelectorAll('.qd').forEach(q=>q.onclick=()=>{[c5,c10]=q.dataset.q.split(',').map(Number);sel=-1;draw();});
  sv.querySelectorAll('.ch').forEach(q=>q.onclick=e=>{e.stopPropagation();sel=+q.dataset.k;[c5,c10]=L[sel].q;draw();});
 };
 b.querySelectorAll('.p5 .pill').forEach(p=>p.onclick=()=>{c5=+p.dataset.i;sel=-1;draw();});
 b.querySelectorAll('.p10 .pill').forEach(p=>p.onclick=()=>{c10=+p.dataset.i;sel=-1;draw();});
 draw();
};
VMAPX['w12-lymphclass']=Object.assign(VMAPX['w12-lymphclass']||{},{'The CD5 / CD10 table for B-cell lymphomas':['w12cd5']});

/* ---- MGUS to myeloma spectrum ---- */
V.w12mgus=el=>{
 const b=frame(el,{t:'Plasma cell spectrum'});
 const CR=[['C','Calcium >2.52 mmol/L'],['R','Creatinine >175 µmol/L or CrCl <40 mL/min'],['A','Hb <100 g/L or >20 g/L below baseline'],['B','Lytic lesions or fractures on imaging']];
 const STG=[['MGUS'],['Smoldering'],['Myeloma'],['Plasma cell','leukemia']];
 const RISK=['~1%/year to myeloma','10–20%/year to myeloma','Organ damage present','Very aggressive, emergency'];
 const PLAN=['Monitor 1–2 times a year','Close follow-up every 3–6 months','Start therapy','High-dose combination chemo'];
 let pc=6,cr=[false,false,false,false],pcl=false;
 b.innerHTML=`<svg viewBox="0 0 480 220" class="vz"></svg><label style="display:block;font-size:13.5px;color:var(--mute)">Marrow plasma cells: <b class="lp"></b></label><input type="range" min="0" max="60" step="1" value="${pc}" class="rng2" aria-label="Marrow plasma cell percentage"><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px;margin:4px 0 8px">${CR.map((c,k)=>`<button class="qs" data-k="${k}"><i></i><span><b>${c[0]}</b>: ${c[1]}</span></button>`).join('')}<button class="qs" data-k="9"><i></i>Plasma cells circulating in the blood (20%)</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),vi=b.querySelector('.vinfo');
 const perm=[...Array(100).keys()].map(k=>(k*37)%100);
 const draw=()=>{
  const n=cr.filter(Boolean).length;
  const s=pcl?3:n&&pc>=10?2:n?-1:pc>=10?1:0;
  let g='';
  STG.forEach((l,k)=>{const x=8+k*118,on=k===s;
   g+=`<rect x="${x}" y="8" width="108" height="44" rx="10" fill="${on?'var(--vio)':'var(--panel)'}" stroke="${on?'var(--vio)':'var(--line)'}" stroke-width="1.5" class="tr"/>`;
   g+=l.length>1?T(x+54,26,l[0],{a:'middle',s:11.5,w:800,c:on?'#fff':'var(--ink)'})+T(x+54,41,l[1],{a:'middle',s:11.5,w:800,c:on?'#fff':'var(--ink)'}):T(x+54,35,l[0],{a:'middle',s:12.5,w:800,c:on?'#fff':'var(--ink)'});
   if(k<3)g+=T(x+113,35,'›',{a:'middle',s:16,w:800,c:'var(--mute)'});});
  g+=T(16,76,'Marrow: each dot = 1%',{s:10.5,c:'var(--mute)'});
  const on=new Set(perm.slice(0,pc));
  for(let k=0;k<100;k++){const x=22+(k%10)*15,y=90+Math.floor(k/10)*13;g+=`<circle cx="${x}" cy="${y}" r="5" fill="${on.has(k)?'var(--saf)':'var(--line)'}" class="tr"/>`;}
  CR.forEach((c,k)=>{const x=186+k*70,o=cr[k];g+=`<rect x="${x}" y="72" width="60" height="54" rx="10" fill="${o?'var(--bad)':'var(--soft)'}" stroke="${o?'var(--bad)':'var(--line)'}" class="tr"/>`+T(x+30,108,c[0],{a:'middle',s:26,w:800,c:o?'#fff':'var(--mute)'});});
  g+=T(186,150,s<0?'Criteria not met':RISK[s],{s:12.5,w:800,c:s>=2?'var(--bad)':'var(--ink)'});
  g+=T(186,172,s<0?'Myeloma needs ≥10% plasma cells':PLAN[s],{s:11.5,c:'var(--mute)'});
  g+=T(186,198,'Assumes an M-protein is present',{s:10,c:'var(--mute)'});
  sv.innerHTML=g;
  b.querySelector('.lp').textContent=pc+'%';
  b.querySelectorAll('.qs').forEach(q=>{const k=+q.dataset.k,o=k===9?pcl:cr[k];q.classList.toggle('on',o);q.querySelector('i').textContent=o?'✓':'';});
  const X=[
   `<b>MGUS.</b> Under 10% plasma cells and no CRAB. About 1% a year progress (0.5–2% on earlier slides). All myeloma passes through MGUS, but not all MGUS becomes myeloma.`,
   `<b>Smoldering myeloma.</b> 10% or more plasma cells but no CRAB. 10–20% a year progress (5–25% on earlier slides), so follow closely.`,
   `<b>Multiple myeloma.</b> Clonal plasma cells in the marrow (10% or more), an M-protein, and CRAB organ damage (${CR.filter((c,k)=>cr[k]).map(c=>c[0]).join(', ')}). This needs treatment.`,
   `<b>Plasma cell leukemia.</b> Plasma cells in the blood (20% on the slide). Very aggressive, genetically very abnormal and chemo-resistant: a medical emergency with a very poor prognosis.`];
  vi.innerHTML=s<0?'<b>Organ damage, but under 10% plasma cells.</b> The myeloma definition needs both: a marrow clone of 10% or more and CRAB.':X[s];
 };
 b.querySelector('.rng2').oninput=e=>{pc=+e.target.value;draw();};
 b.querySelectorAll('.qs').forEach(q=>q.onclick=()=>{const k=+q.dataset.k;if(k===9)pcl=!pcl;else cr[k]=!cr[k];draw();});
 draw();
};
VMAPX['w12-myeloma']=Object.assign(VMAPX['w12-myeloma']||{},{'The spectrum: MGUS to plasma cell leukemia':['w12mgus']});

const VM = (typeof VMAPX !== 'undefined' ? VMAPX : {});
GM_MED_REGISTER("fom-block-3", { BK, V: typeof V !== "undefined" ? V : {}, VM, mountViz: typeof mountViz === "function" ? mountViz : () => {}, stopAllViz: typeof stopAllViz === "function" ? stopAllViz : () => {} });
})();
