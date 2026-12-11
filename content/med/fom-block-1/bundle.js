/* Block 1: Foundations & Child Health. Copied from MedNotes blocks/fom-block-1 by tools/import_mednotes.js. Do not edit here. */
(function () {
"use strict";
const BK = {weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}}; const B4 = BK;
// Week 1 · The Physician's Tasks & the Practice of Medicine (Aug 31 – Sep 4, 2026)
BK.weeks.push({n:1, title:"The Physician's Tasks & the Practice of Medicine", blurb:"How a clinical presentation is sorted, how a patient-centred doctor moves from history to differential to tests to a plan, and the wider lenses (populations, social determinants, ethics, culture and history) that shape every one of those steps.", groups:[
{name:"1 · From presentation to diagnosis", lectures:[
{id:"w1-mcc", title:"Introduction to MCC Clinical Presentations", who:"Dr. D. Van Dam & Dr. M. Weir", y:2, mins:8,
big:"Every patient problem is an MCC clinical presentation that can be named (symptom/sign, test abnormality or diagnosis), timed (life threatening, acute or chronic) and typed (one of five kinds), and that label decides how fast you act and how you work it up.",
los:["Classify MCC presentations as symptom/sign, test or diagnosis","Contrast definitions of life threatening, acute and chronic clinical presentations","Categorize clinical presentations into 5 main types in preparation for clinical decision making questions"],
secs:[
{t:"What counts as an MCC presentation", lo:[1], y:"H", h:`
<p class="why">The Medical Council of Canada (MCC) lists the presentations you must be able to handle; exam stems open with one, and naming what kind it is tells you where to start.</p>
<p>An MCC <b>clinical presentation</b> is the reason the patient is in front of you. It comes in three forms:</p>
<table class="tbl"><tr><th>Patient symptom or sign</th><th>Test abnormality</th><th>Diagnosis</th></tr>
<tr><td>Bleeding, pain, swelling or mass, heart murmur, mental health issue</td><td>Blood sugar, salts, acid/base, blood in urine, anemia</td><td>Burn, trauma, stroke, poisoning, violence</td></tr></table>
<ul><li>A <span class="k">symptom</span> is what the <b>patient perceives</b> as not normal for them (e.g. diarrhea, weight loss).</li>
<li>A <span class="k">sign</span> is what the <b>health care practitioner identifies on physical examination</b> (e.g. a murmur). A skin rash can be both.</li>
<li>A <b>diagnosis</b> names the cause (e.g. allergic reaction, child abuse). Diarrhea is <i>not</i> a diagnosis: it is a symptom with many causes.</li></ul>
<p>The MCC list also has <b>other topics</b> that aren't complaints: periodic health encounter, population health, ethics, preventive health care, and legal and organizational topics.</p>
<div class="case">Matching practice from the slides: abnormal chest X-ray → <b>abnormal test</b>; weight loss → <b>symptom</b>; skin rash → <b>sign and/or symptom</b>; child abuse → <b>diagnosis</b>; allergic reaction → <b>diagnosis</b>.</div>
`},
{t:"Why they matter: the MCC exam blueprint", lo:[1], y:"L", h:`
<p class="why">The same list drives the licensing exam at the end of year 4 and, more importantly, real practice.</p>
<p>The <b>MCC Part 1</b> licensing exam ("the big exam") is written at the end of year 4. Its blueprint crosses what the physician does with the dimension of care:</p>
<table class="tbl"><tr><th>Physician activity</th><th>Weight</th><th>Dimension of care</th><th>Weight</th></tr>
<tr><td>Assessment/diagnosis</td><td><span class="k">45 ± 5%</span></td><td>Health promotion and illness prevention</td><td>20 ± 5%</td></tr>
<tr><td>Management</td><td>35 ± 5%</td><td>Acute</td><td>35 ± 5%</td></tr>
<tr><td>Communication</td><td>10 ± 5%</td><td>Chronic</td><td>30 ± 5%</td></tr>
<tr><td>Professional behaviours</td><td>10 ± 5%</td><td>Psychosocial aspects</td><td>15 ± 5%</td></tr></table>
<p>In Foundations, each week uses one or more MCC presentations (Week 1: <span class="k">Approach to Fatigue</span>; Weeks 5–6: Approach to Adult Screening). A presentation is introduced in pre-clerkship, revisited, reinforced in clerkship and consolidated in year 4, through patient cases, clinical experiences and simulation.</p>
<p class="small">The Foundations mapping table marks each week's key MCC presentation in yellow and ones being built toward (not covered in detail) in blue. Week 1 is yellow for Fatigue (33) and blue for anxiety, depressed mood, legal/ethical aspects, population health and substance use.</p>
`},
{t:"Immediacy: life threatening, acute, chronic", lo:[2], y:"H", h:`
<p class="why">How urgent a presentation is decides what you do first. A life-threatening one means you stop and do the ABCs before anything else.</p>
<table class="tbl"><tr><th></th><th>Life threatening</th><th>Acute</th><th>Chronic</th></tr>
<tr><td>Meaning</td><td><span class="k">May cause death</span>, potentially fatal, serious condition</td><td><span class="k">Severe, sudden onset</span></td><td><span class="k">Persistent, long lasting</span></td></tr>
<tr><td>Time course</td><td>Hours–days</td><td>Hours–days</td><td>Months to develop</td></tr>
<tr><td>Examples</td><td>Sudden loss of consciousness, vomiting blood, allergic reaction</td><td>Abdominal pain, shortness of breath (asthma attack), fracture</td><td>Diabetes, autoimmune disorder, arthritis</td></tr></table>
<p>Why it matters: immediacy <b>links to assessment and management</b>. With a life-threatening presentation you must decide and act, starting with the <span class="k">ABCs: Airway, Breathing, Circulation</span>.</p>
<div class="case">35-year-old woman in Emergency: 2 days of frequent bloody diarrhea and vomiting, arrives in a wheelchair, disoriented, then faints. BP 70 systolic (diastolic undetectable), HR 140. Diarrhea and vomiting alone would be <b>acute</b>; confusion, fainting, low blood pressure and a heart rate over 100 make it <span class="k">life threatening</span> (think dehydration, shock, salt abnormalities from the volume loss).</div>
<p class="mn">Life threatening and acute share the hours–days time course; what separates them is whether the patient could die from it.</p>
`},
{t:"Five types of clinical presentation", lo:[3], y:"H", h:`
<p class="why">The type tells you how wide to cast the net: an undifferentiated complaint needs a broad differential, a single typical one points to one body system.</p>
<table class="tbl"><tr><th>Type</th><th>What it means</th><th>Examples</th></tr>
<tr><td><b>Undifferentiated</b></td><td>Symptom <span class="k">not specific to one body system</span></td><td>Fatigue, malaise, weight loss</td></tr>
<tr><td><b>Single typical</b></td><td>Symptom <span class="k">specific to one body system</span></td><td>Abdominal pain, diarrhea, knee swelling, skin rash, red eye</td></tr>
<tr><td><b>Multiple problems / multisystem</b></td><td><span class="k">Several symptoms across body systems</span>; one cause or several</td><td>Fever, cough, shortness of breath, fatigue</td></tr>
<tr><td><b>Life threatening</b></td><td>May cause death within hours–days</td><td>Sudden loss of consciousness, vomiting blood</td></tr>
<tr><td><b>Preventive care / health promotion</b></td><td>No complaint: <span class="k">screening and advice</span></td><td>Pap test, fecal blood test, blood sugar, serum lipids, vaccine counselling</td></tr></table>
<p class="small">The slides list "life threatening" as one of the five types without a separate example slide; its examples come from the immediacy table.</p>
`},
{t:"What to know for every presentation", lo:[3], y:"M", h:`
<p class="why">These four headings are the template for every "Approach to..." session in the next four years, and each has a Week 1 tool attached.</p>
<table class="tbl"><tr><th>For each presentation, know</th><th>Week 1 tool</th></tr>
<tr><td>Causal conditions (the <b>differential diagnosis</b>)</td><td><span class="k">VITAMIN C &amp; D</span></td></tr>
<tr><td>Relevant <b>history and physical examination</b> (symptoms and signs)</td><td><span class="k">Diagnostic pathway</span></td></tr>
<tr><td><b>Investigations</b></td><td>Diagnostic toolkit</td></tr>
<tr><td><b>Initial management plan</b></td><td><span class="k">Choosing Wisely</span></td></tr></table>
<p>You'll learn, practise and be assessed on the approach to each MCC presentation before seeing real patients.</p>
`}
],
rr:["MCC presentation = symptom/sign, test abnormality or diagnosis; plus other topics (periodic health encounter, population health, ethics, prevention, legal/organizational).","Symptom = what the patient perceives; sign = what the clinician finds on exam; diagnosis = the cause.","Diarrhea and weight loss are symptoms; abnormal chest X-ray is a test; child abuse and allergic reaction are diagnoses.","Life threatening: may cause death, hours–days. Acute: severe, sudden, hours–days. Chronic: persistent, months.","Life threatening → act first: ABCs (Airway, Breathing, Circulation).","Five types: undifferentiated, single typical, multisystem, life threatening, preventive care/health promotion.","Undifferentiated = not specific to one system (fatigue); single typical = one system (red eye, rash).","For each presentation know: differential (VITAMIN C&D), history and exam (diagnostic pathway), investigations, initial management (Choosing Wisely).","MCC Part 1 blueprint: assessment/diagnosis 45%, management 35%; acute 35%, chronic 30%."],
cards:[["Three forms an MCC clinical presentation can take?","Patient symptom or sign, test abnormality, or diagnosis."],["Symptom vs sign?","Symptom: what the patient perceives as not normal for them. Sign: what the clinician identifies on physical examination."],["A 35-year-old with 5 days of non-bloody diarrhea: what kind of presentation?","A symptom (not a diagnosis, since diarrhea has many causes)."],["Classify: abnormal chest X-ray.","Abnormal test."],["Classify: weight loss.","Symptom."],["Classify: skin rash.","Sign and/or symptom."],["Classify: child abuse; allergic reaction.","Both are diagnoses."],["Name the MCC 'other topics' that are not complaints.","Periodic health encounter, population health, ethics, preventive health care, legal and organizational topics."],["Define a life-threatening presentation.","May cause death; potentially fatal, serious, over hours to days."],["Define an acute presentation.","Severe, sudden onset, over hours to days."],["Define a chronic presentation.","Persistent, long lasting, takes months to develop."],["What do you do first for a life-threatening presentation?","The ABCs: Airway, Breathing, Circulation."],["Bloody diarrhea, confusion, fainting, BP 70 systolic, HR 140: immediacy?","Life threatening (shock from volume loss), not just acute."],["The five types of clinical presentation?","Undifferentiated, single typical, multiple problems/multisystem, life threatening, preventive care/health promotion."],["Undifferentiated presentation: definition and example?","Symptom not specific to one body system, e.g. fatigue, malaise, weight loss."],["Single typical presentation: definition and example?","Symptom specific to one body system, e.g. abdominal pain, knee swelling, red eye, skin rash."],["Vaccine counselling is which type?","Preventive care/health promotion."],["Four things to know for every MCC presentation?","Causal conditions (differential), relevant history and physical, investigations, initial management plan."],["Which Week 1 tool goes with each of the four?","Differential: VITAMIN C&D. History/exam: diagnostic pathway. Investigations: diagnostic toolkit. Management: Choosing Wisely."],["When is MCC Part 1 written?","At the end of year 4 (the licensing exam)."],["Largest physician-activity weighting on the MCC blueprint?","Assessment/diagnosis, 45 ± 5% (management 35 ± 5%)."],["Week 1 key MCC presentation in Foundations?","Fatigue."]]}
,
{id:"w1-pccm", title:"Tasks of a Physician 1: Patient Centered Approach", who:"Dr. Darren Van Dam", y:3, mins:10,
big:"Doctors treat people, not just disease or illness: the diagnostic pathway handles the disease (stability, history, exam, tests, differential), while the patient-centred clinical method adds the illness experience (FIFE) and the person's proximal and distal context.",
los:["Explain the concepts of the Patient Centered Clinical Method and how they apply to clinical reasoning","Describe the tools we use in medicine to help navigate the diagnostic pathway"],
secs:[
{t:"The tasks of a physician", lo:[1,2], y:"H", h:`
<p class="why">This six-item list is the frame for all of Week 1 and for the fatigue case you'll work through.</p>
<ol><li>Take a <b>history</b> (Hx)</li><li>Perform a <b>physical examination</b> (PEx)</li><li>Order <b>tests/investigations</b> (Ix)</li><li>Develop a <b>differential diagnosis</b> (DDx)</li><li>Develop a <b>treatment plan</b> and arrange disposition and follow-up</li><li>Do all of the above in a <span class="k">patient-centred and socially responsible manner</span></li></ol>
<p>Do we treat <b>disease</b> (germs, cancer, diabetes, coronary artery disease) or <b>illness</b> (headache, cold/flu, depression, anxiety)? <span class="k">Neither: we treat people</span>, and all the context they bring with them.</p>
<p>Two tools help: the <b>Patient-Centred Clinical Method (PCCM)</b> and the <b>Diagnostic Pathway</b>.</p>
<p class="small">The week's outcomes: outline creating a differential, outline choosing investigations, and give examples of how overuse or inappropriate use of limited health care resources affects care.</p>
`},
{t:"Disease first: urgency, ABCs and the diagnostic pathway", lo:[2], y:"H", h:`
<p class="why">Before you explore anyone's feelings or context, you make sure they aren't dying.</p>
<p>The WHO defines health as <i>"a state of complete physical, mental and social well-being and not merely the absence of disease or infirmity."</i> Assessing <b>disease</b> starts with <span class="k">urgency</span>: a runny nose and a man clutching his chest are not the same problem.</p>
<p><b>Is the patient stable? Check the ABCs:</b></p>
<ol><li><b>Airway</b>: is it patent (clear)?</li><li><b>Breathing</b>: is the patient exchanging air?</li><li><b>Circulation</b>: is the circulatory system functioning and intact?</li></ol>
<p>If stable, follow the <b>diagnostic pathway</b>:</p>
<ol class="steps"><li><b>Stable? Vitals?</b></li><li><b>History</b>: enough provided? need more?</li><li><b>Physical exam</b>: focused or general?</li><li><b>Investigations</b>: bloodwork/urine/other fluid (biochemistry, microbiology, hematology); imaging; pathology (tissue sampling, Pap test, cytology).</li></ol>
`},
{t:"Taking a history: the ten parts", lo:[2], y:"H", h:`
<p class="why">The history is where most diagnoses come from; this order is how every case write-up you read will be laid out.</p>
<table class="tbl"><tr><th>Part</th><th>Mr. JS (46, brought in by EMS)</th></tr>
<tr><td>1. Patient identification (PtID)</td><td>46-year-old man from home, partner present</td></tr>
<tr><td>2. Chief complaint (CC)</td><td>Unwell since this morning; partner says "not himself"</td></tr>
<tr><td>3. History of presenting illness (HPI)</td><td>12 h of fatigue, weakness, nausea without vomiting, <span class="k">excessive thirst and frequent urination</span>, episodes of confusion</td></tr>
<tr><td>4. Past medical history (PMHx)</td><td>Diabetes (type unclear) for 10 years, hypertension, high cholesterol, GERD</td></tr>
<tr><td>5. Past surgical history (PSHx)</td><td>Cholecystectomy 1998, anal fistula repair 2007</td></tr>
<tr><td>6. Medications</td><td><span class="k">Insulin, not taken in many months</span>; rosuvastatin, ramipril, ranitidine</td></tr>
<tr><td>7. Allergies</td><td>NKDA (no known drug allergies)</td></tr>
<tr><td>8. Family history (FHx)</td><td>Type 2 diabetes (grandfather, sister); sister renal cell carcinoma at 40; father MI with CABG at 55</td></tr>
<tr><td>9. Social history (SHx)</td><td>Mechanic and truck driver, rural, divorced, lives with girlfriend; smoker 1 pack/day × 30 years</td></tr>
<tr><td>10. Review of systems (RoS)</td><td>Sweaty; SOB at rest for 24 h; nausea; frequent urination; numb, tingling toes for 6 months; confusion today</td></tr></table>
<p class="small">Drug-order shorthand on the slides: po = orally, od = once daily, bid = twice daily. RoS runs general, HEENT, CVS, RS, GI, GU, MSK, skin, neuro, psychiatric.</p>
`},
{t:"VITAMIN C & D: building a differential", lo:[2], y:"H", h:`
<p class="why">Once you have the history, exam and tests, you need a list of possible causes. This template stops you forgetting whole categories.</p>
<table class="tbl"><tr><th>Letter</th><th>Category</th></tr>
<tr><td>V</td><td>Vascular</td></tr><tr><td>I</td><td>Infection, inflammation</td></tr><tr><td>T</td><td>Traumatic, toxic</td></tr><tr><td>A</td><td>Autoimmune, acquired, allergic</td></tr><tr><td>M</td><td>Metabolic, mental health</td></tr><tr><td>I</td><td><span class="k">Iatrogenic</span> (caused by medical treatment)</td></tr><tr><td>N</td><td>Neoplastic (cancer/tumour)</td></tr><tr><td>C</td><td>Congenital</td></tr><tr><td>D</td><td>Degenerative</td></tr></table>
<p class="small">The Approach to Diagnostics slides use a slightly different version: T = trauma only, and C = congenital, cyst. The categories otherwise match.</p>
`},
{t:"Illness: the patient's experience (FIFE)", lo:[1], y:"H", h:`
<p class="why">Two patients with the same disease can have very different illnesses; missing the illness is why a "correct" plan can still fail.</p>
<p><b>Illness</b> is "the ill health the person identifies themselves with, often based on self-reported mental or physical symptoms": a <span class="k">highly individual, personal experience</span> related to a disease. Explore it with <b>FIFE</b>:</p>
<table class="tbl"><tr><th></th><th>Ask about</th></tr>
<tr><td><b>F</b>eelings</td><td>How does your disease or symptom make you feel?</td></tr>
<tr><td><b>I</b>deas</td><td>What do you think is wrong?</td></tr>
<tr><td><b>F</b>unction</td><td>How are your symptoms affecting your function or enjoyment of life?</td></tr>
<tr><td><b>E</b>xpectations</td><td>What do you hope to get out of this visit?</td></tr></table>
<table class="tbl"><tr><th>Disease (doctor's plan)</th><th>Feelings</th><th>Ideas / function</th><th>Expectation</th></tr>
<tr><td>Viral pharyngitis: Tylenol, rest</td><td>Can't swallow; Tylenol isn't working</td><td>Had strep before; can't miss more work</td><td>Antibiotics</td></tr>
<tr><td>Ankle sprain: RICE, NSAIDs</td><td>Heard a snap, can't walk</td><td>Must be broken; vacation in 2 weeks</td><td>X-rays</td></tr>
<tr><td>Migraine: NSAIDs, rest</td><td>Headaches getting more frequent</td><td>Coworker's aunt died of a brain tumour</td><td>MRI</td></tr></table>
`},
{t:"The whole person: proximal and distal context", lo:[1], y:"H", h:`
<p class="why">Context explains why a patient can't follow a plan, and it is where the social determinants of health enter the clinic room.</p>
<p>Each patient lives in a unique context that <b>makes a disease more or less impactful</b>. Context determines how they view disease and its causes, guides views on treatment, shapes expectations of the plan, and informs how they behave when ill.</p>
<div class="cmp"><div><h5>Proximal context</h5><p>(Generally) <span class="k">modifiable</span>; the patient can influence it; <b>directly</b> affects illness and disease.</p><ul><li>Family</li><li>Education</li><li>Employment</li><li>Social supports</li><li>Financial security</li></ul></div><div><h5>Distal context</h5><p>(Generally) <span class="k">non-modifiable</span>; the setting the patient lives within; <b>indirectly</b> affects illness and disease.</p><ul><li>Culture</li><li>Community</li><li>Faith/beliefs</li><li>Ecosystem</li><li>Society</li></ul></div></div>
<div class="case"><b>Mr. JS, continued.</b> BP 150/95, HR 110, O₂ sat 94%, T 37.8 °C, sweaty, GCS 15 with mild confusion. Further history: he stopped his diabetes medication over a year ago because <b>he couldn't afford it</b>, worked long days after his divorce, and had no family doctor. Diagnosis: <span class="k">diabetic ketoacidosis (DKA)</span>, life threatening. A new family doctor found a compassionate care program and his control improved. But in the years since he has lost both legs to critical limb ischemia, had a heart attack needing open-heart surgery, is depressed, can't work, and lives with his mother because accessible affordable housing isn't available. The disease was diagnosed correctly; the <b>context</b> drove the outcome.</div>
`},
{t:"The six components of the PCCM", lo:[1], y:"M", h:`
<p class="why">This diagram (Stewart) is the full patient-centred method; the first two components are what you practise this week.</p>
<ol><li><b>Exploring both disease and illness experience</b>: history, physical, lab (disease) alongside feelings, ideas, function, expectations (illness).</li>
<li><b>Understanding the whole person</b>: disease and illness within the person, within proximal then distal context.</li>
<li><span class="k">Finding common ground</span>: agreeing on problems, goals and roles → mutual decisions (the centre of the diagram).</li>
<li><b>Incorporating prevention and health promotion</b>.</li>
<li><b>Enhancing the patient-physician relationship</b> (runs under everything).</li>
<li><b>Being realistic</b>.</li></ol>
`}
],
rr:["Tasks: history, physical, investigations, differential, treatment plan/disposition/follow-up, all patient-centred and socially responsible.","We treat people (not disease, not illness) and all their context.","Two tools: the patient-centred clinical method (PCCM) and the diagnostic pathway.","Assess disease urgency first: ABCs (airway patent? exchanging air? circulation intact?).","Diagnostic pathway: stable/vitals → history → physical → investigations (lab, imaging, pathology).","History order: PtID, CC, HPI, PMHx, PSHx, meds, allergies, FHx, SHx, RoS.","VITAMIN C&D: vascular, infection/inflammation, traumatic/toxic, autoimmune/acquired/allergic, metabolic/mental, iatrogenic, neoplastic, congenital, degenerative.","Illness = the patient's personal experience; explore with FIFE (feelings, ideas, function, expectations).","Proximal context: modifiable, direct (family, education, employment, supports, finances). Distal: non-modifiable, indirect (culture, community, faith, ecosystem, society).","PCCM components: disease + illness; whole person; common ground; prevention; relationship; being realistic."],
cards:[["List the six tasks of a physician.","History, physical exam, investigations, differential diagnosis, treatment plan with disposition and follow-up, all done in a patient-centred and socially responsible manner."],["Do physicians treat disease or illness?","Neither: they treat people, and all the context they bring."],["What are the two 'tools of the tasks'?","The Patient-Centred Clinical Method and the Diagnostic Pathway."],["First step in assessing disease?","Urgency: is the patient stable? Check the ABCs."],["What do the ABCs check?","Airway patent, Breathing (exchanging air), Circulation functioning and intact."],["Order of the diagnostic pathway?","Stable/vitals → history → physical exam → investigations."],["Three groups of investigations on the pathway?","Bloodwork/urine/other fluid (biochem, micro, hem); imaging; pathology (tissue, Pap test, cytology)."],["Ten parts of the history in order?","PtID, chief complaint, HPI, PMHx, PSHx, medications, allergies, FHx, SHx, review of systems."],["What does NKDA mean?","No known drug allergies."],["What does the I in 'iatrogenic' (VITAMIN C&D) mean?","Caused by medical treatment or examination."],["Expand VITAMIN C&D.","Vascular, Infection/inflammation, Traumatic/toxic, Autoimmune/acquired/allergic, Metabolic/mental health, Iatrogenic, Neoplastic, Congenital, Degenerative."],["Define illness (as on the slides).","The ill health the person identifies with, often based on self-reported mental or physical symptoms: a personal experience of disease."],["What does FIFE stand for?","Feelings, Ideas, Function, Expectations."],["Patient with viral pharyngitis expects antibiotics. Which FIFE element is that?","Expectations."],["Proximal context: definition and examples?","Generally modifiable factors that directly affect illness: family, education, employment, social supports, financial security."],["Distal context: definition and examples?","Generally non-modifiable factors that indirectly affect illness: culture, community, faith/beliefs, ecosystem, society."],["Why had Mr. JS stopped his diabetes medication?","He couldn't afford it."],["What was Mr. JS's diagnosis?","Diabetic ketoacidosis (DKA), a life-threatening condition."],["Which HPI symptoms pointed to high blood sugar in Mr. JS?","Excessive thirst and frequent urination (plus fatigue, nausea, confusion)."],["Six components of the PCCM?","Exploring disease and illness; understanding the whole person; finding common ground; prevention and health promotion; enhancing the relationship; being realistic."],["What three things are agreed on in 'finding common ground'?","Problems, goals and roles, leading to mutual decisions."],["WHO definition of health?","A state of complete physical, mental and social well-being and not merely the absence of disease or infirmity."]]}
,
{id:"w1-dx", title:"Tasks of a Physician 2: Approach to Diagnostics", who:"Dr. J. Chong, J. Wihlidal & Dr. M. Weir", y:3, mins:13,
big:"Use the history and exam clues to build a VITAMIN C&D differential, then choose the least invasive test that will change management, because a test on a patient with a low pre-test probability mostly produces false positives, cost and anxiety.",
los:["Define the term differential diagnosis","Outline the process of creating a differential diagnosis","Develop a generic list of problems that can lead to a differential diagnosis","Compile appropriate investigations from a diagnostic toolkit using a framework","Build an approach to selecting investigations","Outline the principles of Choosing Wisely","Select appropriate investigations from a diagnostic toolkit using a Choosing Wisely approach","Apply Choosing Wisely principles to reduce inappropriate test utilization and unnecessary testing"],
secs:[
{t:"Diagnostic pathway and differential diagnosis", lo:[1,2,3], y:"H", h:`
<p class="why">Tests come <i>after</i> a differential: the list of possible causes is what tells you which tests are worth ordering.</p>
<p>The pathway (ABCs and vitals → history → physical → differential → investigations) has one rule this lecture adds: <span class="k">use the clues, and limit investigations based on history and physical exam</span>.</p>
<p>A <b>differential diagnosis</b> = the <span class="k">possible causes of the symptom(s) or presenting issue</span>. To build it:</p>
<ul><li>Start from the <b>VITAMIN C&amp;D</b> template (see Patient Centered Approach; here C = congenital, cyst).</li>
<li>Relate anatomy, pathology and clinical findings; pick out clues from the history and exam.</li>
<li>Weigh <b>age and gender</b>, <b>common vs "zebra" (rare)</b>, <b>life threatening vs acute vs chronic</b>, and <b>treatable vs not</b>.</li></ul>
<table class="tbl"><tr><th>Clues</th><th>Points to</th></tr>
<tr><td>Fatigue, cough, sore throat, <b>fever</b>, enlarged neck lymph nodes</td><td><span class="k">Infection</span></td></tr>
<tr><td>Fatigue, suspicious skin lesion on the face, <b>no fever</b>, enlarged neck lymph nodes</td><td><span class="k">Tumour</span></td></tr></table>
<div class="case">Fatigue, weight loss, unwell, no fever, nothing on exam: few clues, so think broadly across VITAMIN C&amp;D. Top 3: <b>infection/inflammation, neoplasm, metabolic</b>.</div>
`},
{t:"The diagnostic toolkit: lab medicine and pathology", lo:[4], y:"M", h:`
<p class="why">You need to know which lab answers which question before you can order sensibly.</p>
<p>The toolkit has two halves: <b>laboratory medicine and pathology</b> (biochemistry, microbiology, hematology, pathology) and <b>medical imaging</b> (ultrasound, X-ray, CT/MRI, PET). The lab is part of the team: at LHSC about 7 million lab tests and 70 000 tissue specimens a year, costing <span class="k">$10 to $3000 per test</span>.</p>
<table class="tbl"><tr><th>Lab</th><th>Answers</th></tr>
<tr><td>Biochemistry</td><td>Function tests (thyroid, kidney), metabolic tests (sugar, salt), inflammation markers, tumour markers</td></tr>
<tr><td>Microbiology</td><td>Infection work-up: bacteria, viruses, yeast, parasites</td></tr>
<tr><td>Hematology</td><td>Blood cells and elements, clotting parameters</td></tr>
<tr><td>Pathology</td><td>Interprets <b>cells and tissue</b>: normal or not, and gives a diagnosis. <b>Autopsy</b> (whole body), <b>surgical pathology</b> (tissue), <b>cytopathology</b> (cells)</td></tr></table>
`},
{t:"Medical imaging and radiologists", lo:[4], y:"M", h:`
<p class="why">Imaging is the other half of the toolkit, and each modality has its own strengths, risks and costs.</p>
<div class="cmp"><div><h5>Diagnostic radiology</h5><ul><li>Radiographs (X-ray)</li><li>CT</li><li>Ultrasound</li><li>MRI</li><li>Interventional</li></ul></div><div><h5>Nuclear medicine</h5><ul><li><b>Positron emission</b>: PET-CT, PET-MRI</li><li><b>Gamma rays</b>: bone scan, thyroid scan, tagged RBC, gastric emptying, WBC scan</li></ul></div></div>
<p><b>Radiologists</b> are physicians: a 5-year Royal College residency plus 1–2 years of subspecialty fellowship (MSK, chest/cardiac, neuro, breast, body, women's imaging, interventional, interventional neuro). They find abnormalities, screen for cancers, treat with minimally invasive image-guided procedures, do image-guided biopsies and ensure safe use of radiation.</p>
<div class="case"><b>Terry, 18, soccer player</b>: knee gives out → family doctor orders an <b>X-ray</b> → radiologist recommends urgent <b>CT/MRI</b> → concern for <b>osteosarcoma</b> → orthopedic surgeon <b>biopsies</b> → <b>pathologist confirms</b> → oncologist starts chemo; <b>interventional radiology</b> places a Port-A-Cath; surgery with internal prosthesis; regular chest X-rays to watch for spread. Alive and well 3 years later. Each specialty in the toolkit had a step.</div>
`},
{t:"Choosing Wisely: why less testing", lo:[6,7,8], y:"H", h:`
<p class="why">Unnecessary tests aren't harmless: they cost money, cause anxiety and lead to more tests. This is the stewardship part of being "socially responsible".</p>
<p><b>Choosing Wisely Canada</b> is the national voice for reducing unnecessary tests and treatments (campaigns include Opioid Wisely, Using Antibiotics Wisely, Using Blood Wisely; students run <b>STARS</b>). <span class="k">Up to 30% of tests, treatments and procedures in Canada are unnecessary.</span> Why they happen: fear of lawsuits, hard-to-change habits, patients requesting tests without knowing the risks and benefits, and lack of time for shared decision-making.</p>
<div class="box"><b>6 things for medical students to question</b><ol><li>Consider the <span class="k">least invasive</span> testing option first</li><li>Only order tests that will <span class="k">change patient management</span></li><li>Discuss and educate patients on whether tests are necessary</li><li>Seek clarification if you believe something was ordered unnecessarily</li><li>Don't recommend tests just for the learning experience</li><li>Don't recommend tests in anticipation of preceptor preference</li></ol></div>
<p><b>Pre-op tests:</b> healthy patients don't need pre-op testing before low-risk surgery. North York General cut pre-op assessments and investigations by a sustained <span class="k">30–40% with no change in outcomes</span>.</p>
<div class="case">Jin, 21, healthy, having a neck lump removed. Pre-op urine, chest X-ray, baseline bloods or ECG? <b>None of the above</b>: his pre-test likelihood of disease is very low and none would change management.</div>
`},
{t:"Pre-test probability and predictive value", lo:[7,8], y:"H", h:`
<p class="why">This is the reason behind Choosing Wisely: the same test means something different in a low-risk patient than in a high-risk one.</p>
<ul><li><span class="k">Pre-test probability</span>: before ordering the test, how likely is this patient to have the disease?</li>
<li><span class="k">Positive predictive value (PPV)</span>: the probability that a patient with a <b>positive</b> result <b>does</b> have the disease.</li></ul>
<p>Test results in people without the disease and people with it form two overlapping curves. A cut-off splits them into <b>true negatives</b> and <b>true positives</b>, but the overlap produces <b>false negatives</b> and <b>false positives</b>. When few patients have the disease, most positives come from the large healthy group, so <span class="k">low pre-test probability → low PPV</span>.</p>
<p>So for patients at very low pre-test probability: extra tests often aren't needed to "rule out" a diagnosis, and evidence shows <b>more tests do not reassure patients, reduce anxiety, resolve symptoms, or change surgery or outcome</b>. Use baseline risk, decision tools and "<span class="k">how will this change my management?</span>"</p>
<p class="small">The visual's numbers are illustrative; the slides give the definitions and the curves, not figures.</p>
`},
{t:"Ordering tests: the ABCDE approach", lo:[5], y:"H", h:`
<p class="why">Ordering is a skill: the wrong container, missing label or missing clinical information can waste a sample or a scan.</p>
<table class="tbl"><tr><th></th><th>Step</th><th>Meaning</th></tr>
<tr><td><b>A</b></td><td>Acquire</td><td>Prepare for the sample, specimen or test: what will you choose and why? Do your homework; check guidelines.</td></tr>
<tr><td><b>B</b></td><td>Be aware</td><td>Know collection techniques: right <span class="k">container</span>, right <span class="k">fixative</span>, <span class="k">patient ID labels (a must)</span>; look up the test in the lab guide first.</td></tr>
<tr><td><b>C</b></td><td>Communicate</td><td>Talk to the lab, the patient, the family.</td></tr>
<tr><td><b>D</b></td><td>Diagnose</td><td>Interpret the report/results.</td></tr>
<tr><td><b>E</b></td><td>Expedite</td><td>Contact the lab or imaging if it is urgent.</td></tr></table>
<p><b>An imaging request is a <span class="k">consultation</span></b> (entered online in PowerChart). Before requesting, have done a physical exam, the appropriate bloodwork, a differential and a favoured diagnosis or diagnosis of concern. The radiologist needs: relevant history, clinical findings, bloodwork (especially <span class="k">creatinine</span>, for contrast), the differential and the diagnosis of greatest concern.</p>
<p>A <b>modality</b> is a specific method of imaging the body's structure and function. Modalities differ in strengths, in how they're done (IV or oral contrast, field of view, arterial or portal venous phase) and in risk: radiation and contrast; <b>false positives</b> (anxiety, more tests); <b>false negatives</b> (wrong modality or protocol misses a finding or falsely reassures).</p>
`},
{t:"Getting tissue: biopsy types", lo:[4,7], y:"H", h:`
<p class="why">Pathology gives the final diagnosis of a mass, and the least invasive sample is usually the right first step.</p>
<table class="tbl"><tr><th>Specimen</th><th>Gets</th><th>Used for</th></tr>
<tr><td><b>Fine needle aspiration biopsy (FNAB)</b></td><td>Cells</td><td>Fine needle; palpable or deep lesions; <span class="k">usually the first test</span></td></tr>
<tr><td><b>Needle core biopsy</b></td><td>Tissue</td><td>Large-bore needle; deeper lesions</td></tr>
<tr><td><b>Punch biopsy</b></td><td>Tissue</td><td><span class="k">Skin lesions only</span></td></tr>
<tr><td><b>Incisional biopsy</b></td><td>Part of the lesion</td><td>Diagnosis</td></tr>
<tr><td><b>Excisional biopsy</b></td><td>Whole lesion</td><td><span class="k">Diagnosis and/or treatment</span></td></tr></table>
<div class="case">Arav, 28, healthy, asymptomatic right neck mass. Next step? <b>Fine needle aspiration biopsy</b>: least invasive, safest and cheapest, and it usually gives a diagnosis for treatment planning. Not surgery first (some masses aren't treated surgically), not incisional biopsy first, and not MRI (expensive, long wait, not indicated yet).</div>
<p><b>Interventional radiology</b> does image-guided procedures: biopsy, thoracentesis/paracentesis, joint injections/aspirations, feeding tubes (G, J, GJ), nephrostomy tubes, vascular access (PermCath, PortaCath), embolization of bleeding vessels or aneurysms, interventional oncology, and stroke thrombectomy.</p>
`}
],
rr:["Differential diagnosis = possible causes of the symptom(s); build it with VITAMIN C&D plus clues from history and exam.","Weigh age/gender, common vs zebra, life threatening vs acute vs chronic, treatable vs not.","Fever + sore throat + nodes → infection; no fever + skin lesion + nodes → tumour. Few clues: infection/inflammation, neoplasm, metabolic.","Toolkit: biochem, micro, hematology, pathology (autopsy, surgical, cyto); imaging: X-ray, US, CT, MRI, interventional; nuclear medicine: PET, gamma scans.","Choosing Wisely: up to 30% of tests/treatments unnecessary. Least invasive first; only order tests that change management.","Healthy patient, low-risk surgery: no pre-op tests (North York: 30–40% fewer, same outcomes).","Low pre-test probability → low PPV: positives are mostly false.","Ordering ABCDE: acquire, be aware (container, fixative, labels), communicate, diagnose, expedite.","Imaging request = consultation; give history, findings, creatinine, differential, diagnosis of concern.","FNAB first for a neck mass; punch for skin only; excisional = diagnosis and/or treatment."],
cards:[["Define differential diagnosis.","The list of possible causes of the patient's symptom(s) or presenting issue."],["Four things to weigh when ranking a differential?","Age and gender; common vs zebra (rare); life threatening vs acute vs chronic; treatable vs not."],["Fatigue, cough, sore throat, fever, neck nodes: likely category?","Infection."],["Fatigue, suspicious facial skin lesion, no fever, neck nodes: likely category?","Tumour (neoplasm)."],["Fatigue, weight loss, no fever, normal exam: top 3 categories?","Infection/inflammation, neoplasm, metabolic."],["Rule for limiting investigations?","Base them on the history and physical exam (use the clues)."],["Four labs in laboratory medicine and pathology?","Biochemistry, microbiology, hematology, pathology."],["Three branches of pathology?","Autopsy (whole body), surgical pathology (tissue), cytopathology (cells)."],["What does biochemistry test?","Function (thyroid, kidney), metabolic (sugar, salt), inflammation markers, tumour markers."],["Two branches of medical imaging?","Diagnostic radiology and nuclear medicine."],["Name nuclear medicine gamma-ray scans on the slide.","Bone scan, thyroid scan, tagged RBC, gastric emptying, WBC scan."],["Training of a radiologist?","Physician, 5-year Royal College residency, plus 1–2 years of subspecialty fellowship."],["What share of Canadian tests, treatments and procedures may be unnecessary?","Up to 30%."],["Four reasons unnecessary tests happen?","Fear of lawsuits, hard-to-change habits, patients requesting tests without risk/benefit information, lack of time for shared decision-making."],["First two of the 6 things medical students should question?","Consider the least invasive option first; only order tests that will change management."],["Healthy 21-year-old, low-risk neck lump surgery: which pre-op tests?","None: low pre-test probability and no change in management."],["Define pre-test probability.","How likely the patient is to have the disease before the test is ordered."],["Define positive predictive value.","The probability that a patient with a positive test actually has the disease."],["Why do low-risk patients get many false positives?","With few true cases, most positive results come from the large disease-free group, so PPV is low."],["What does ABCDE stand for in ordering investigations?","Acquire, Be aware, Communicate, Diagnose, Expedite."],["Three must-knows for collecting a lab or pathology specimen?","Container type, fixative type, patient identification labels."],["Which blood test must accompany an imaging request?","Creatinine."],["Two risks of a wrongly chosen imaging modality?","False negatives (missed finding, false reassurance) and false positives (anxiety, more tests); plus radiation/contrast risks."],["Which biopsy is for skin lesions only?","Punch biopsy."],["Incisional vs excisional biopsy?","Incisional removes part of a lesion for diagnosis; excisional removes it all, for diagnosis and/or treatment."],["Healthy 28-year-old with an asymptomatic neck mass: next step?","Fine needle aspiration biopsy (least invasive, safest, cheapest)."],["Name four interventional radiology procedures.","Any four: biopsy, thoracentesis/paracentesis, joint injection/aspiration, feeding tubes, nephrostomy, vascular access, embolization, interventional oncology, stroke thrombectomy."]]}
]},
{name:"2 · The whole patient and the plan", lectures:[
{id:"w1-bps", title:"Tasks of a Physician 3: Psychological and Socioeconomic Factors", who:"Dr. Sujata Ojha", y:3, mins:9,
big:"Illness has biological, psychological and social causes, and the 4P grid (predisposing, precipitating, perpetuating, protective) sorts them into why me, why now, why does it continue and what can I rely on; ADLs and IADLs measure what it does to daily life.",
los:["Identify how psychosocial and biological factors can influence the causation, presentation and impact of illness or wellness","Define the social determinants of health","Define the activities of daily living (ADL) and instrumental activities of daily living (IADL)","Identify the effects of stress on physical and mental well being and understand predisposing, precipitating and perpetuating factors in psychosocial formulation"],
secs:[
{t:"The biopsychosocial model", lo:[1], y:"H", h:`
<p class="why">A purely biological history misses half of why people get sick and stay sick; this model is the structure for a full assessment.</p>
<p>Health is best understood as a combination of <span class="k">biological, psychological and social factors</span>. Traces of the idea go back to ancient Asian (2600 BC) and Greek (600 BC) medicine; it was formally theorized by psychiatrist <span class="k">George L. Engel</span> (1977).</p>
<p><b>Why use it:</b> a comprehensive assessment covers all three domains, helps you understand risk factors, and supports a sound diagnosis, formulation, follow-up and management plan.</p>
<div class="cmp"><div><h5>Biological factors</h5><ul><li>Genetics</li><li>Infections</li><li>Trauma</li><li>Nutrition</li><li>Hormones</li><li>Toxins</li></ul></div><div><h5>Psychological factors</h5><ul><li>Personality</li><li>Emotional development</li><li>Coping strategies</li><li>Insight</li><li>Response to stressors</li><li>Relationship styles</li><li>Chronic stress</li></ul></div><div><h5>Social factors</h5><p>The social determinants of health (next section).</p></div></div>
<p class="small">The slide dates the WHO definition of health to 2021; it is the WHO's long-standing definition (from its constitution), quoted unchanged. Stress appears here as "chronic stress" and "response to stressors" and in the 4P examples; the module has no separate section on the effects of stress.</p>
`},
{t:"Social determinants of health (this module's list)", lo:[2], y:"M", h:`
<p class="why">These are the "social" column of the 4P grid; the population health lecture covers them in depth.</p>
<ul><li>Income and social protection</li><li>Education</li><li>Unemployment and job insecurity</li><li>Food insecurity</li><li>Housing, basic amenities and the environment</li><li>Culture and religion</li><li>Social inclusion and non-discrimination</li><li>Access to affordable health services of decent quality</li></ul>
<p class="small">Each Week 1 lecture uses a slightly different list of social determinants (see Population Health and Cultural Competence); the ideas overlap.</p>
`},
{t:"The 4P formulation", lo:[1,4], y:"H", h:`
<p class="why">The 4P grid turns a long, messy history into a formulation you can present and act on. Exams give a case and ask you to place a factor.</p>
<table class="tbl"><tr><th>P</th><th>Question</th><th>Meaning</th><th>Examples</th></tr>
<tr><td><b>Predisposing</b></td><td><span class="k">Why me?</span></td><td>Features that make the person <b>vulnerable</b>; raise the likelihood but don't guarantee it</td><td>Medical and psychiatric history, family history, genetics, chronic social stressors, adverse childhood events</td></tr>
<tr><td><b>Precipitating</b></td><td><span class="k">Why now?</span></td><td>The specific <b>event or trigger</b> for the current problem</td><td>Bullying, catastrophic events (fires, floods, pandemics), rising stress, substance use, grief and loss</td></tr>
<tr><td><b>Perpetuating</b></td><td><span class="k">Why does it continue?</span></td><td>Current factors that keep it going or prevent recovery</td><td>Abusive relationship, substance use, unsupportive environment, ongoing illness, unresolved triggers (ongoing bullying)</td></tr>
<tr><td><b>Protective</b></td><td><span class="k">What can I rely on?</span></td><td><b>Strengths</b> that reduce severity and promote recovery and prevent recurrence</td><td>Resilience, self-esteem, firm support, education, healthy habits, financial stability, avoiding substances</td></tr></table>
<p>Each P is crossed with the three columns (biological, psychological, social) to make a <b>12-cell matrix</b>.</p>
<p class="mn">Predisposing = past (before it started); precipitating = the trigger; perpetuating = present (keeping it going); protective = strengths.</p>
`},
{t:"Worked case: Ms. AB", lo:[1,4], y:"H", h:`
<p class="why">This is the practice case from the slides; the same skill is asked of the Week 1 fatigue case (two factors per P).</p>
<div class="case"><b>Ms. AB, 24</b>: 3 months of fatigue, low motivation and mood, poor appetite, weight loss and suicidal ideation. Relationship break-up 5 months ago; quit university (not coping, financial stress). Alcohol and cannabis use; alcohol up in the last month. Family history of anxiety and depression. Past depression with poor response to 6 months of antidepressants. Car accident at 15 with chronic back pain. Mother used substances in pregnancy; NICU stay; parents separated at 3; bullied in elementary school; multiple hockey concussions. Supportive grandparents, very insightful, supportive GP.</div>
<table class="tbl"><tr><th>4P</th><th>Biological</th><th>Psychological</th><th>Social</th></tr>
<tr><td>Predisposing</td><td>Genetic vulnerability, antenatal exposure, birth complications, traumatic brain injury</td><td>Attachment style, personality, isolation, insecurity, fear of abandonment</td><td>Domestic violence, poverty, unstable home life, divorce</td></tr>
<tr><td>Precipitating</td><td>Poor sleep, substance use</td><td>Recent loss, stress, re-experienced abandonment fears</td><td>Loss of home and relationship, financial stress</td></tr>
<tr><td>Perpetuating</td><td>Poor response to medication, chronic pain</td><td>Personality traits, coping, sense of self and others</td><td>Poor finances, ongoing transition, grief</td></tr>
<tr><td>Protective</td><td>Diet, sleep, genes, resilience</td><td><span class="k">Insight</span></td><td>Community, family (grandparents) and faith support</td></tr></table>
<p class="small">The slide's answer grid includes items (domestic violence, poverty, loss of home, faith) that aren't stated in the case text; treat them as examples of what belongs in each cell.</p>
`},
{t:"ADLs and IADLs", lo:[3], y:"H", h:`
<p class="why">Function is how illness shows up in a person's life, and ADL loss decides whether someone can safely go home.</p>
<div class="cmp"><div><h5>Basic ADLs</h5><p>Fundamental skills to <span class="k">care for oneself</span>.</p><ul><li>Ambulating</li><li>Feeding</li><li>Dressing</li><li>Personal hygiene (bathing)</li><li>Continence</li><li>Toileting</li></ul></div><div><h5>Instrumental ADLs</h5><p>More complex activities that are <span class="k">instrumental to living independently in the community</span>.</p><ul><li>Transportation</li><li>Managing finances</li><li>Shopping and meal preparation</li><li>House cleaning and home maintenance</li><li>Managing communication</li><li>Managing medications</li></ul></div></div>
<p class="mn"><b>DEATH</b> for basic ADLs: Dressing, Eating, Ambulating, Toileting, Hygiene (plus continence). <b>SHAFT</b> for IADLs: Shopping, Housekeeping, Accounting (finances), Food preparation, Transportation (plus communication and medications).</p>
<p><b>Clinical significance:</b> being unable to do ADLs leads to unsafe conditions and poor quality of life. Assessing them is routine and tells you whether a patient needs rehabilitation, help at home, or a skilled nursing or long-term care facility.</p>
<div class="case">"All of the following are ADLs except: feeding, transportation, bathing, dressing." Answer: <span class="k">transportation</span> (an IADL).</div>
<p class="small">The DEATH and SHAFT mnemonics are common teaching aids, not on the slides.</p>
`}
],
rr:["Biopsychosocial model: health = biological + psychological + social factors; theorized by George Engel.","Biological: genetics, infection, trauma, nutrition, hormones, toxins.","Psychological: personality, emotional development, coping, insight, response to stressors, relationship styles, chronic stress.","4P: predisposing (why me?), precipitating (why now?), perpetuating (why does it continue?), protective (what can I rely on?).","Predisposing raises likelihood but doesn't guarantee illness (family history, genetics, adverse childhood events).","Precipitating = trigger (loss, bullying, disaster, substance use); perpetuating = ongoing (abusive relationship, poor treatment response).","Protective = strengths: resilience, insight, support, education, healthy habits, financial stability.","4P × bio/psycho/social = 12-cell formulation grid.","Basic ADLs: ambulating, feeding, dressing, hygiene, continence, toileting.","IADLs: transportation, finances, shopping/meals, housework, communication, medications."],
cards:[["Who theorized the biopsychosocial model?","Psychiatrist George L. Engel."],["Three domains of the biopsychosocial model?","Biological, psychological, social."],["List the biological factors on the slide.","Genetics, infections, trauma, nutrition, hormones, toxins."],["List four psychological factors.","Any four: personality, emotional development, coping strategies, insight, response to stressors, relationship styles, chronic stress."],["Name four social determinants from this module's list.","Any four: income and social protection, education, unemployment/job insecurity, food insecurity, housing and environment, culture and religion, social inclusion, access to affordable health services."],["Question answered by predisposing factors?","Why me? (What makes this person vulnerable.)"],["Question answered by precipitating factors?","Why now? (The trigger for the current problem.)"],["Question answered by perpetuating factors?","Why does it continue? (What keeps it going or blocks recovery.)"],["Question answered by protective factors?","What can I rely on? (Strengths that reduce severity and recurrence.)"],["Do predisposing factors guarantee illness?","No: they raise the likelihood but don't guarantee it."],["Ms. AB's relationship break-up 5 months ago is which P?","Precipitating (social)."],["Ms. AB's poor response to antidepressants is which P?","Perpetuating (biological)."],["Ms. AB's family history of depression is which P?","Predisposing (biological/genetic)."],["Ms. AB's insight and supportive grandparents are which P?","Protective (psychological and social)."],["Ms. AB's multiple concussions and her mother's substance use in pregnancy are which P?","Predisposing (biological: traumatic brain injury, antenatal exposure)."],["Define ADLs.","Fundamental skills needed to care for oneself independently (eating, bathing, mobility)."],["Define IADLs.","More complex activities needed to live independently in the community."],["List the six basic ADLs on the slide.","Ambulating, feeding, dressing, personal hygiene, continence, toileting."],["List the six IADLs on the slide.","Transportation, managing finances, shopping and meal preparation, housework/home maintenance, managing communication, managing medications."],["Feeding, transportation, bathing, dressing: which is not an ADL?","Transportation (it's an IADL)."],["Why assess ADLs?","To judge safety and need for rehab, help at home, or skilled nursing/long-term care."]]}
,
{id:"w1-mgmt", title:"Tasks of a Physician 4: Rational, Effective and Evidence-based Management Planning", who:"Dr. Michael Rieder", y:2, mins:7,
big:"Treatment means weighing benefit against harm for this patient: know the diagnosis, its natural history, the person and the options, follow the WHO 6 steps from problem to monitoring, use the best evidence that fits your patient, and remember who is the most important person in the room.",
los:["Define drug, pharmacology and therapeutics","Describe what is meant by treatment","Provide examples of pharmacological and non-pharmacological approaches to therapeutics","Outline the 6 steps of the World Health Organization's framework to rational prescribing","Outline the process of creating a management plan","Explain the broad principles of how to select and monitor a treatment"],
secs:[
{t:"Therapy, treatment and 'first do no harm'", lo:[1,2], y:"M", h:`
<p class="why">Medicine has a long record of harming people with good intentions; the benefit-risk habit is the response.</p>
<p><b>Therapy</b> (Greek <i>therapeia</i>, healing; common from the mid-19th century) = <span class="k">treatment intended to relieve or heal a disorder</span> (also, specifically, treating mental disorders by psychological means). Healers have treated disease since prehistory; by the Bronze Age there were physicians (Code of Hammurabi), using physical methods, talking, religion and traditional medicines.</p>
<p><b><i>Primum non nocere</i></b>, "first do no harm": attributed to Hippocrates (<i>Epidemics</i>: "to help, or at least to do no harm"); the modern phrasing probably comes from <b>Thomas Sydenham</b> (1642–1689).</p>
<p><span class="k">Iatrogenic</span> = harm caused by the physician (<i>iatros</i>, physician). Historical examples: <b>bloodletting, puerperal fever, lobotomy</b>. The benefit-risk balance changed dramatically with <b>anaesthesia, aseptic surgery and specific drug therapy</b>.</p>
<p class="small">The objectives ask you to define "drug" and "pharmacology", but the slides only define therapy. Usual meanings: a drug is a substance used to diagnose, prevent or treat disease; pharmacology is the study of drugs and their effects; therapeutics is the use of treatments (drug or not) for disease. The slide writes "Code of Harruabi" for the Code of Hammurabi.</p>
`},
{t:"Balancing benefit and risk", lo:[2,6], y:"H", h:`
<p class="why">This five-part list reappears on the lecture's final slide as the long-range goal of medical school: it is the core of choosing any treatment.</p>
<p>Rather than "no harm at all", the realistic approach is to <span class="k">balance potential benefit against potential risk</span>. To do that well you need:</p>
<ol><li>An <b>accurate diagnosis</b></li><li>A clear understanding of the <b>natural history</b> of that diagnosis</li><li>A comprehensive understanding of the <b>individual patient</b></li><li>Knowledge of the <b>potential therapies</b> and their benefits and risks</li><li><b>Clear communication</b> with the patient and family about all of the above</li></ol>
<p>And above all: <span class="k">never forget who the most important person in the room is, and it's not you</span>.</p>
`},
{t:"Kinds of therapy", lo:[3], y:"M", h:`
<p class="why">Drugs are only one tool; often talking, physical therapy or surgery is the better treatment.</p>
<div class="cmp"><div><h5>Non-pharmacological</h5><ul><li>Talking with patients</li><li>Psychotherapy</li><li>Physical therapy</li><li>Surgery</li></ul></div><div><h5>Pharmacological</h5><ul><li>Medication: very common, used by all age groups in Canada; use depends on condition and age</li><li><b>Non-prescription</b>: bought without a "learned intermediary" (e.g. ibuprofen)</li><li><b>Prescription</b>: needs a licensed prescriber, usually a physician; in some provinces a specially trained nurse practitioner or a pharmacist (e.g. infliximab)</li></ul></div></div>
<p class="small">The slide's pie chart of drug use by age is low resolution; approximate shares: about 60% working-age (15–64), 37% seniors (65+), 3% children (0–14).</p>
`},
{t:"WHO 6-step rational prescribing", lo:[4,6], y:"H", h:`
<p class="why">A named, ordered framework: expect to list or sequence the steps.</p>
<table class="tbl"><tr><th>Step</th><th>Includes</th></tr>
<tr><td>1. Define the <b>patient's problem</b></td><td>Symptoms, diagnosis, patient characteristics</td></tr>
<tr><td>2. Specify the <b>therapeutic objective</b></td><td>With parameters: <span class="k">curative, symptomatic or preventive</span></td></tr>
<tr><td>3. Choose the <b>treatment</b></td><td>(a) a standard treatment based on available evidence; (b) <span class="k">verify suitability for this patient</span>: contraindications, interactions, co-medications</td></tr>
<tr><td>4. <b>Start</b> treatment</td><td>Write the prescription, start treatment</td></tr>
<tr><td>5. Give <b>information, instructions and warnings</b></td><td>To the patient</td></tr>
<tr><td>6. <b>Monitor</b> treatment</td><td>Based on effect: <span class="k">continue, adjust or stop</span></td></tr></table>
<p class="mn">Problem → Objective → Choice → Start → Tell → Monitor.</p>
`},
{t:"Building a management plan", lo:[5,6], y:"H", h:`
<p class="why">Every management answer on an exam has these four parts, and follow-up has two separate purposes.</p>
<ol class="steps"><li><b>Identify the problem</b></li><li><b>Set goals</b> for treatment</li><li><b>Determine methods</b> to achieve the goals</li><li><b>Estimate the timeline</b> of therapy and the need for follow-up:<ul><li>Follow up for <span class="k">success</span> (is it working?)</li><li>Follow up for <span class="k">safety</span> (adverse effects)</li></ul></li></ol>
<p>Prescriptions follow a standard form: drug, dose, route and frequency (e.g. "atenolol 25 mg, take 1 po QD, #30"); the pharmacy label repeats the instructions, quantity and refills.</p>
`},
{t:"Using evidence", lo:[6], y:"H", h:`
<p class="why">The evidence pyramid tells you how much to trust a study; the caveats tell you whether it applies to your patient.</p>
<table class="tbl"><tr><th>Evidence pyramid (strongest at top)</th></tr>
<tr><td>1. <span class="k">Systematic reviews</span></td></tr><tr><td>2. Randomized controlled trials</td></tr><tr><td>3. Non-randomized controlled trials</td></tr><tr><td>4. Observational studies with comparison groups</td></tr><tr><td>5. Case series and case reports</td></tr><tr><td>6. Expert opinion</td></tr></table>
<ul><li>Evidence is great when it's there; <b>often it isn't</b>.</li>
<li>Check that <b>your patient resembles the study patients</b>: pre-approval research <span class="k">rarely involves children or the elderly, and often not women</span>.</li>
<li>Without evidence, use <b>sound clinical judgement, extrapolation and common sense</b>, and do more research.</li></ul>
`}
],
rr:["Therapy = treatment to relieve or heal a disorder (Greek therapeia).","Primum non nocere: Hippocrates ('help, or at least do no harm'); modern phrase from Sydenham.","Iatrogenic = caused by the physician; historic harms: bloodletting, puerperal fever, lobotomy.","Benefit-risk needs: accurate diagnosis, natural history, the individual patient, therapies' benefits/risks, clear communication.","Therapies: talking, psychotherapy, physical therapy, surgery, medication.","Prescription drugs need a licensed prescriber (physician; in some provinces NP or pharmacist).","WHO 6 steps: problem → therapeutic objective (curative/symptomatic/preventive) → choose (standard + suitability) → start → inform → monitor (continue/adjust/stop).","Management plan: problem, goals, methods, timeline and follow-up (success + safety).","Evidence pyramid: systematic reviews > RCTs > non-randomized trials > observational > case series > expert opinion.","Trials often exclude children, elderly and women: check your patient fits."],
cards:[["Define therapy.","Treatment intended to relieve or heal a disorder."],["What does primum non nocere mean, and who is it attributed to?","First do no harm; attributed to Hippocrates, modern usage from Thomas Sydenham."],["Hippocrates' wording of the principle?","As to diseases, make a habit of two things: to help, or at least, to do no harm."],["Define iatrogenic.","Caused by the physician or by medical treatment."],["Three historical therapies that caused harm?","Bloodletting, puerperal fever, lobotomy."],["Three advances that shifted the benefit-risk balance?","Anaesthesia, aseptic surgery and specific drug therapy."],["Five things needed to balance benefit and risk well?","Accurate diagnosis, natural history, understanding the individual patient, knowledge of therapies' benefits and risks, clear communication."],["Name four non-drug therapies.","Talking with patients, psychotherapy, physical therapy, surgery."],["Non-prescription vs prescription drug?","Non-prescription: bought without a learned intermediary. Prescription: needs a licensed prescriber."],["Who can prescribe besides physicians (in some provinces)?","Specially trained nurse practitioners and pharmacists."],["List the WHO 6 steps of rational prescribing.","Define the problem, specify the therapeutic objective, choose the treatment, start it, give information/instructions/warnings, monitor."],["Three kinds of therapeutic objective?","Curative, symptomatic, preventive."],["Step 3 of WHO prescribing has two parts: what are they?","Choose a standard evidence-based treatment, then verify suitability for this patient (contraindications, interactions, co-medications)."],["Three outcomes of monitoring (step 6)?","Continue, adjust or stop."],["Four steps of a management plan?","Identify the problem, set goals, determine methods, estimate timeline and follow-up."],["Two reasons for follow-up?","Success (is it working) and safety (adverse effects)."],["Top of the evidence pyramid? Bottom?","Systematic reviews; expert opinion."],["Order the evidence pyramid.","Systematic reviews, RCTs, non-randomized controlled trials, observational studies with comparison groups, case series/reports, expert opinion."],["Which groups are under-represented in pre-approval drug research?","Children and the elderly (rarely), and often women."],["What do you use when there's no evidence?","Sound clinical judgement, extrapolation and common sense (and more research)."],["Who is the most important person in the room?","The patient, not you."]]}
]},
{name:"3 · Populations, equity and culture", lectures:[
{id:"w1-pophealth", title:"Introduction to Population Health and Social Determinants of Health", who:"Dr. Saverio Stranges", y:3, mins:16,
big:"As countries develop, deaths shift from infections in the young to chronic disease in the old; preventing that chronic disease means acting on shared risk factors, either by treating high-risk individuals or by shifting the whole population's risk, and both sit inside the social determinants that decide who gets sick.",
los:["Examine the basic principles of global health","Explain approaches to the prevention and control of diseases with a clinical versus a population approach","Identify some of the major modifiable risk factors that influence health, and how their prevalence is changing over time","Analyze the impact of the social determinants of health on individual and public health, disease, and the practice of medicine from an epidemiological perspective"],
secs:[
{t:"The epidemiological transition", lo:[1], y:"H", h:`
<p class="why">Explains why Canadian medicine is mostly chronic disease, and why the global burden looks so different.</p>
<p><b>Epidemiological transition</b> (Omran, 1971): <span class="k">a characteristic shift in a population's disease pattern as countries develop economically: acute infectious diseases fall, chronic degenerative diseases rise, and deaths shift from younger to older ages</span>.</p>
<table class="tbl"><tr><th>Stage</th><th>What happens</th><th>Life expectancy</th><th>CVD deaths</th><th>Examples today</th></tr>
<tr><td>1. <span class="k">Pestilence and famine</span></td><td>Malnutrition and infection predominate</td><td>35</td><td>5–10%</td><td>Sub-Saharan Africa</td></tr>
<tr><td>2. <span class="k">Receding pandemics</span></td><td>Better nutrition and public health cut infection; people live long enough for chronic disease</td><td>50</td><td>15–35%</td><td>South Asia, parts of Latin America</td></tr>
<tr><td>3. <span class="k">Degenerative and man-made diseases</span></td><td>More tobacco, alcohol, fat and calories; chronic disease deaths overtake infection</td><td>60</td><td>&gt;50%</td><td>Europe, central Asia, Middle East, urban India</td></tr>
<tr><td>4. <span class="k">Delayed degenerative diseases</span></td><td>CVD and cancer lead; prevention delays onset and treatment prolongs survival, so age-adjusted rates fall; more Alzheimer's</td><td>&gt;70</td><td>&lt;50%</td><td>High-income countries</td></tr></table>
<p>Omran's propositions: mortality drives population change; the biggest changes are in <b>children, youth and young women</b>; the transition travels with a <b>demographic and socioeconomic transition</b>; three models: <b>classical (western), accelerated (Japan), contemporary (low- and middle-income countries)</b>. Within CVD, hypertensive disease peaks first and atherosclerotic disease later, as smoking, fat and salt intake rise with urbanization and affluence.</p>
<div class="cmp"><div><h5>Canada 1921–25: top causes of death</h5><ol><li>Cardiovascular-renal disease</li><li>Influenza, bronchitis, pneumonia</li><li>Diseases of early infancy</li><li>Tuberculosis</li><li>Cancer</li></ol></div><div><h5>Canada 2012</h5><ol><li>Cancer (30%)</li><li>Heart disease (20%)</li><li>Cerebrovascular disease (5%)</li><li>Accidents (5%)</li><li>Chronic lower respiratory disease (5%)</li></ol><p class="small">Then diabetes, Alzheimer's, influenza/pneumonia, suicide, renal disease.</p></div></div>
`},
{t:"Levels of prevention", lo:[2], y:"H", h:`
<p class="why">Classifying an intervention by level is a classic exam question; the trick is where the patient is on the disease timeline.</p>
<table class="tbl"><tr><th>Level</th><th>When on the timeline</th><th>Aim</th></tr>
<tr><td><b>Primordial</b> (health promotion)</td><td>Before risk factors exist; whole population</td><td><span class="k">Prevent the development of risk factors</span>; lower average population risk</td></tr>
<tr><td><b>Primary</b></td><td>No disease yet; one or more risk factors</td><td><span class="k">Manage risk factors; prevent onset of disease</span></td></tr>
<tr><td><b>Secondary</b></td><td>Asymptomatic (limited) disease, between onset and clinical diagnosis</td><td><span class="k">Early diagnosis and prompt treatment</span>; prevent progression or recurrence</td></tr>
<tr><td><b>Tertiary</b></td><td>Symptomatic or advanced disease (clinical course)</td><td><span class="k">Reduce complications and disability</span></td></tr></table>
<p><b>Goals of prevention and control:</b> reduce incidence, delay onset of disease and disability, alleviate severity, and improve health-related quality and length of life.</p>
<p class="small">One slide calls the first level "health promotion" (whole population, prevent risk factors); the next calls it "primordial prevention". They describe the same level.</p>
`},
{t:"High-risk vs population strategy", lo:[2], y:"H", h:`
<p class="why">Geoffrey Rose's two strategies, and his prevention paradox, explain why public health measures help so many but feel pointless to each individual.</p>
<div class="cmp"><div><h5>Clinical / individual approach</h5><p>Why did <b>this patient</b> get the disease at this time? Looks for the <span class="k">causes of cases</span> (individual susceptibility, genetics).</p></div><div><h5>Population approach</h5><p>Why did this happen, and could it have been prevented? Looks for the <span class="k">causes of incidence</span> (behaviour, lifestyle, social context, environment).</p></div></div>
<p>Example: systolic BP in <b>Kenyan nomads</b> vs <b>London civil servants</b>. Each group has its own spread, but the whole London curve sits to the right: the difference between populations is a shift of the whole distribution.</p>
<table class="tbl"><tr><th></th><th>High-risk strategy</th><th>Population strategy</th></tr>
<tr><td>What it does</td><td>Finds high-risk susceptible individuals and protects them: <span class="k">truncates</span> the tail of the distribution</td><td>Controls the determinants of incidence: <span class="k">shifts the whole distribution</span> (lowers the mean) by mass environmental control and changing behaviour</td></tr>
<tr><td>Advantages</td><td>Fits the individual; motivates subject and physician; cost-effective; good benefit-to-risk; may reduce mortality (cancer screening)</td><td>Radical; large potential for the population; may reduce incidence; behaviourally and socially appropriate</td></tr>
<tr><td>Disadvantages</td><td>Medicalises prevention; screening costs; palliative and temporary, not radical; weak prediction for individuals; little effect on incidence; behaviourally inappropriate</td><td><span class="k">Small benefit to each individual (prevention paradox)</span>; poor motivation of subject and physician; benefit-to-risk can be worrisome (e.g. immunization)</td></tr></table>
<div class="box"><b>Prevention paradox</b>: "A preventive measure that brings large benefits to the community offers little to each participating individual." Many must change, only a few benefit, you can't predict who, yet the community gains a lot.</div>
<table class="tbl"><tr><th>Population-wide drop in systolic BP</th><th>Stroke mortality</th><th>CHD mortality</th><th>Total mortality</th></tr>
<tr><td>2 mmHg</td><td>−6%</td><td>−4%</td><td>−3%</td></tr><tr><td>3 mmHg</td><td>−8%</td><td>−5%</td><td>−4%</td></tr><tr><td>5 mmHg</td><td>−14%</td><td>−9%</td><td>−7%</td></tr></table>
<p>Rose: many diseases will need both approaches, but "the priority of concern should always be the discovery and control of the <b>causes of incidence</b>."</p>
`},
{t:"Chronic disease, risk factors and risk conditions", lo:[3], y:"H", h:`
<p class="why">These terms are easy to blur; exams test the difference between a risk factor, a risk condition and multimorbidity.</p>
<p><b>Chronic disease</b>: uncertain cause, multiple risk factors, long latency, prolonged illness, non-contagious, functional impairment, incurable. Core features: <span class="k">prolonged course, doesn't resolve on its own, complete cure rarely achieved</span>.</p>
<p><b>Chronic disease continuum</b> (over the life course): upstream social and economic determinants → individual behaviours (<b>risk factors</b>) → chronic conditions (<b>risk conditions</b>) → chronic disease → disability and death.</p>
<table class="tbl"><tr><th>Term</th><th>Definition</th><th>Example</th></tr>
<tr><td><b>Risk</b></td><td>Probability that an action or exposure leads to a negative health outcome</td><td></td></tr>
<tr><td><b>Risk factor</b></td><td>Individual characteristic or behaviour that raises the likelihood of a bad outcome; genetic, social/economic/environmental, or lifestyle</td><td>Smoking</td></tr>
<tr><td><b>Risk condition</b></td><td>A <span class="k">chronic condition</span> that adds to the risk of disease, disability or death</td><td>Obesity, pre-diabetes</td></tr>
<tr><td><b>Multimorbidity</b></td><td><span class="k">Two or more chronic conditions</span> in one person, none necessarily central; holistic, patient-centred</td><td></td></tr>
<tr><td><b>Comorbidity</b></td><td>An <span class="k">index disease</span> takes priority over the others; specialist, disease-centred</td><td></td></tr></table>
<p>Chronic diseases <b>share risk factors and conditions</b>: non-modifiable, behavioural and cultural/environmental factors → intermediate conditions (<b>hypertension, high lipids, overweight/obesity, pre-diabetes</b>) → CVD, diabetes, arthritis, chronic respiratory disease, several cancers.</p>
<p>Risk factors <b>cluster</b> (healthy people tend to be healthy across behaviours; disadvantage clusters with unhealthy lifestyles) and can be <b>synergistic</b> (calcium builds bone, exercise maintains it). You can't run randomized trials of risk factors (unethical), only prevention trials.</p>
`},
{t:"Modifiable risk factors in Canada", lo:[3], y:"M", h:`
<p class="why">The numbers are illustrative, but the direction of each trend and each factor's main diseases are fair game.</p>
<table class="tbl"><tr><th>Factor</th><th>Key facts (PHAC Atlas)</th><th>Trend 1994–2005</th></tr>
<tr><td><b>Smoking</b></td><td>18.1% in 2014 (men 21.4%, women 14.8%). <span class="k">Leading preventable cause of premature death</span>: 37 000 deaths/yr; $17.0 billion. Lung cancer, heart disease, stroke, chronic respiratory disease</td><td>Falling in all groups</td></tr>
<tr><td><b>Alcohol</b></td><td>About 78% drink; $14.6 billion. High-risk use linked to over 60 conditions (GI, neuro, CVD); half the harm chronic, half acute (accidents, violence). About 23% of drinkers exceed the low-risk guidelines</td><td>Heavy drinking rising, especially in youth</td></tr>
<tr><td><b>Diet</b></td><td>&lt;5 servings of fruit and vegetables a day = at risk. Diet causes about <span class="k">30% of cancers</span>; also heart disease, stroke, hypertension, diabetes, obesity</td><td></td></tr>
<tr><td><b>Physical inactivity</b></td><td>&lt;1.5 kcal/kg/day. Linked to many physical and mental conditions; $5.3 billion; <b>inversely related to socioeconomic status</b></td><td>Slowly falling</td></tr></table>
<p class="small">The slide's alcohol guideline (no more than 14 drinks a week for men, 9 for women, two a day) is the older Low-Risk Drinking Guidelines; Canada's 2023 Guidance on Alcohol and Health is much lower. Most figures on these slides are from 2005–2014 surveys.</p>
`},
{t:"Risk conditions: obesity, hypertension, metabolic syndrome", lo:[3], y:"M", h:`
<p class="why">These intermediate conditions are where clinical medicine and prevention meet: you'll measure them in every adult.</p>
<table class="tbl"><tr><th>BMI (kg/m²), adults</th><th>Category</th></tr>
<tr><td>25.0–29.9</td><td>Overweight</td></tr><tr><td><span class="k">30.0–34.9</span></td><td>Class 1 obesity</td></tr><tr><td>35.0–39.9</td><td>Class 2 obesity</td></tr><tr><td>40+</td><td>Class 3 obesity</td></tr></table>
<p>Children: 85th to &lt;95th percentile for age and sex = overweight; <span class="k">≥95th percentile = obese</span>.</p>
<ul><li><b>Obesity</b>: 20–25% of Canadians, rising (measured 13.8% in 1978/79 → 23.1% in 2004); ~35% in First Nations populations; rises with age to 65 then falls; unclear link with income. Contributes to CVD, liver disease, cancer, stroke, arthritis, diabetes.</li>
<li><b>Hypertension</b>: <span class="k">more than 1 in 5</span> people, many unaware; the <b>most common reason to see a doctor</b> and the <b>number one reason for taking medication</b>; lifetime risk 90% for normotensive adults aged 55–65. Leads to CVD, stroke, chronic kidney disease.</li>
<li><b>Metabolic syndrome</b>: overweight/obesity, high cholesterol, high glucose, high BP; <span class="k">3 or more raises heart attack or stroke risk 2–6 times</span>.</li>
<li>Fewer than <b>1 in 10 Canadian adults</b> (1 in 5 youth) are in ideal cardiovascular health.</li></ul>
<table class="tbl"><tr><th>Share of North American DALYs</th></tr><tr><td>Tobacco 12% · high BP 11% · heavy alcohol 9% · high cholesterol 8% · overweight/obesity 7% · diet 4% · inactivity 3%</td></tr></table>
`},
{t:"What determines health: social determinants", lo:[4], y:"H", h:`
<p class="why">Most of what makes Canadians sick happens outside the clinic; this is why the PCCM asks about context.</p>
<p><b>Social determinants of health (SDH)</b>: <span class="k">the conditions in which people are born, grow, work, live and age, and the wider forces and systems (economic policies, development agendas, social norms, social policies, political systems) shaping daily life</span>.</p>
<table class="tbl"><tr><th>What makes Canadians sick?</th><th>Share</th><th>Includes</th></tr>
<tr><td>Your life (social and economic)</td><td><span class="k">50%</span></td><td>Income, early childhood, education, employment, housing, food, gender, race, Aboriginal status, disability, social exclusion, social safety net, community belonging</td></tr>
<tr><td>Your health care</td><td>25%</td><td>Access, the system, wait times</td></tr>
<tr><td>Your biology</td><td>15%</td><td>Biology, genetics</td></tr>
<tr><td>Your environment</td><td>10%</td><td>Air quality, civic infrastructure</td></tr></table>
<p>The <b>Dahlgren–Whitehead rainbow</b> layers determinants from the person outward: age, sex and hereditary factors → individual lifestyle → social and community networks → living and working conditions (food, education, work, unemployment, water and sanitation, health care, housing) → general socio-economic, cultural and environmental conditions.</p>
<div class="box"><b>Indigenous determinants of health</b> (Reading &amp; Wien)<ul><li><b>Proximal</b>: health behaviours, physical environment, employment and income, education, food insecurity</li><li><b>Intermediate</b>: health care and education systems, community infrastructure, environmental stewardship, <b>cultural continuity</b></li><li><b>Distal</b>: <span class="k">colonialism, racism and social exclusion, self-determination</span></li></ul></div>
`},
{t:"Health equity and the physician's role", lo:[4], y:"H", h:`
<p class="why">Equity, not equality, is the goal; and physicians are expected to act as advocates, not only as prescribers.</p>
<ul><li><b>Health equity</b> (WHO): <span class="k">the absence of avoidable or remediable differences among groups</span> defined socially, economically, demographically or geographically.</li>
<li><b>Health inequities</b> (US CDC): unfair, avoidable health differences closely linked to social, economic, political or environmental disadvantage.</li>
<li><b>Equality</b> gives everyone the same box; <b>equity</b> gives each person what they need to see over the fence.</li></ul>
<p>The <b>WHO Commission on SDH (2008)</b>: inequities are "killing people on a grand scale"; social environment determines access to health services and shapes lifestyle choices in the first place. Its <b>three recommendations</b>: <span class="k">improve daily living conditions; tackle the inequitable distribution of power, money and resources; measure and understand the problem and assess the impact of action</span>.</p>
<p><b>Global picture</b>: 736 million people lived on under US$1.90/day (2015); nearly half the world on under $5.50; women are more likely to be poor; 80% of extreme poverty is in South Asia and sub-Saharan Africa. The disease burden (DALYs) is highest where health spending is lowest. <b>Marginalized groups</b> include new immigrants and refugees, Indigenous peoples, LGBTQ people, low-income, ethno-racial minorities, people with disabilities or mental illness, the elderly, children, women, and the homeless or unemployed.</p>
<p><b>SDH and health care</b>: understand SDH in individual and community health; support public policies that reach the most people while meeting individual needs; act as an <span class="k">advocate</span> for patients; a <b>health-in-all-policies</b> approach.</p>
`}
],
rr:["Epidemiological transition (Omran 1971): infections fall, chronic disease rises, deaths shift to older ages as countries develop.","Four stages: pestilence/famine (LE 35) → receding pandemics (50) → degenerative/man-made (60, CVD >50%) → delayed degenerative (>70).","Prevention: primordial (prevent risk factors), primary (prevent onset), secondary (early diagnosis, prompt treatment), tertiary (reduce complications/disability).","Rose: high-risk strategy truncates the tail; population strategy shifts the whole curve.","Prevention paradox: large community benefit, little benefit to each individual.","A 5 mmHg population drop in systolic BP: stroke deaths −14%, CHD −9%, total −7%.","Risk factor = behaviour/characteristic (smoking); risk condition = chronic condition (obesity, pre-diabetes); multimorbidity = 2+ chronic conditions, none central.","Smoking: leading preventable cause of premature death (37 000/yr). Diet: ~30% of cancers. Hypertension: >1 in 5, top reason for meds.","SDH = conditions where people are born, grow, work, live, age; 'your life' = 50% of what makes Canadians sick.","Indigenous determinants: distal = colonialism, racism/exclusion, self-determination. WHO SDH: improve living conditions, redistribute power/money/resources, measure and assess."],
cards:[["Define the epidemiological transition.","A shift in a population's disease pattern as countries develop: acute infections fall, chronic degenerative diseases rise, and deaths shift to older ages (Omran 1971)."],["Four stages of the epidemiological transition?","Pestilence and famine; receding pandemics; degenerative and man-made diseases; delayed degenerative diseases."],["Life expectancy and CVD share at the 'degenerative and man-made' stage?","About 60 years; over 50% of deaths from CVD."],["Three models of transition?","Classical (western), accelerated (Japan), contemporary (low- and middle-income countries)."],["Leading cause of death in Canada in 2012?","Malignant neoplasms (cancer), 30%; heart disease second, 20%."],["Primordial prevention?","Preventing the development of risk factors."],["Primary prevention?","Managing risk factors to prevent the onset of disease."],["Secondary prevention?","Early diagnosis and prompt treatment of asymptomatic disease."],["Tertiary prevention?","Reducing complications and disability in symptomatic disease."],["Four goals of prevention and control?","Reduce incidence, delay onset, alleviate severity, improve health-related quality and length of life."],["Clinical vs population approach: what does each explain?","Clinical: causes of cases (why this patient). Population: causes of incidence (why this population)."],["What does the high-risk strategy do to the risk distribution?","Truncates it: treats the high-risk tail."],["What does the population strategy do to the risk distribution?","Shifts the whole distribution (lowers the mean)."],["Two advantages of the high-risk strategy?","Any two: fits the individual, motivates subject and physician, cost-effective, favourable benefit-to-risk, may reduce mortality."],["Main disadvantage of the population strategy?","Small benefit to each individual (the prevention paradox); poor motivation."],["State the prevention paradox.","A preventive measure that brings large benefits to the community offers little to each participating individual."],["Effect of a 5 mmHg population-wide fall in systolic BP?","Stroke mortality −14%, CHD −9%, total −7%."],["Three core features of chronic disease?","Prolonged course, doesn't resolve spontaneously, complete cure rarely achieved."],["Order of the chronic disease continuum?","Upstream social/economic determinants → behaviours → chronic conditions → chronic disease → disability and death."],["Risk factor vs risk condition?","Risk factor: characteristic or behaviour (smoking). Risk condition: a chronic condition adding risk (obesity, pre-diabetes)."],["Multimorbidity vs comorbidity?","Multimorbidity: 2+ chronic diseases, none central (holistic). Comorbidity: an index disease takes priority (disease-centred)."],["Four intermediate risk conditions shared by chronic diseases?","Hypertension, high blood lipids, overweight/obesity, pre-diabetes."],["Why can't we run RCTs on risk factors?","It would be unethical; prevention trials are used instead."],["Leading preventable cause of premature death in Canada?","Smoking (about 37 000 deaths a year)."],["Share of cancers attributed to diet?","About 30%."],["Physical inactivity is related to SES how?","Inversely: more inactivity at lower socioeconomic status."],["BMI cut-off for class 1 obesity? Childhood obesity?","30.0–34.9 kg/m²; ≥95th percentile for age and sex in children."],["Hypertension facts on the slides?","Affects >1 in 5; most common reason to see a doctor; number one reason for medication; 90% lifetime risk at 55–65."],["Define metabolic syndrome and its risk.","3+ of: overweight/obesity, high cholesterol, high glucose, high BP; raises MI/stroke risk 2–6 times."],["Top risk factor for DALYs in North America?","Tobacco (12%), then high BP (11%)."],["Define the social determinants of health.","The conditions in which people are born, grow, work, live and age, and the wider forces and systems shaping daily life."],["What share of what makes Canadians sick is 'your life' (social/economic)?","50% (health care 25%, biology 15%, environment 10%)."],["Distal Indigenous determinants of health?","Colonialism, racism and social exclusion, self-determination."],["WHO definition of health equity?","The absence of avoidable or remediable differences among groups of people defined socially, economically, demographically or geographically."],["WHO SDH Commission's three recommendations?","Improve daily living conditions; tackle inequitable distribution of power, money and resources; measure and understand the problem and assess action."]]}
,
{id:"w1-culture", title:"Introduction to Cultural Competence and Refugee Health", who:"Dr. Bhooma Bhayana, Dr. Shiva Ahanchian & Dr. Allison Henderson", y:3, mins:10,
big:"Culture is mostly below the waterline, so good care needs competence (skills), safety (a spiritually, socially and physically safe space), humility (knowing you'll never master another culture) and attention to your own implicit bias; refugees add trauma, access barriers and specific health problems.",
los:["Define culture, cultural competence, cultural safety and cultural humility","Examine and understand one's own implicit bias","Demonstrate understanding of the reasons for incorporating cultural competence in medical practice","Demonstrate understanding of these concepts in the context of equity and social determinants of health","Demonstrate understanding of the special needs of refugees and the factors that impact their health care"],
secs:[
{t:"Culture, competence, safety and humility", lo:[1], y:"H", h:`
<p class="why">Four terms that sound alike but mean different things; definitions are the most testable part of this module.</p>
<table class="tbl"><tr><th>Term</th><th>Definition</th></tr>
<tr><td><b>Culture</b></td><td>The <span class="k">knowledge, beliefs and values shared by members of a society</span></td></tr>
<tr><td><b>Cultural competence</b></td><td>The <span class="k">ability to understand and interact effectively</span> with people of other cultures</td></tr>
<tr><td><b>Cultural safety</b></td><td>Fostering an environment that is <span class="k">spiritually, socially and physically safe</span>: respect, no denial of identity, recognition of power differences</td></tr>
<tr><td><b>Cultural humility</b></td><td>A <span class="k">lifelong process of self-reflection and self-critique</span>: acknowledging personal biases and recognizing you can't fully master another person's culture</td></tr></table>
<p>The <b>cultural iceberg</b>: above the waterline are visible things (dress, art, holidays, language, food, laws, etiquette); below are the hidden ones that drive behaviour (<b>values, traditions, beliefs, ethics, customs, morals, meaning of life</b>).</p>
<p>Cultural safety was first defined by <span class="k">Irihapeti Ramsden</span>, a Māori nurse in New Zealand, after poor Māori health outcomes and discontent with a health system; it is grounded in <b>self-determination and decolonization</b>. Cultural humility recognizes that your own perspective is not the only one, and not necessarily the "correct" one.</p>
`},
{t:"The cultural competency continuum", lo:[1,3], y:"H", h:`
<p class="why">Places individuals and organizations on a scale; "treat everyone the same" is lower on it than most people expect.</p>
<table class="tbl"><tr><th>Stage</th><th>Looks like</th></tr>
<tr><td>1. Cultural destructiveness</td><td><span class="k">Forced assimilation</span>, subjugation, rights for dominant groups only</td></tr>
<tr><td>2. Cultural incapacity</td><td>Racism, stereotypes, unfair hiring</td></tr>
<tr><td>3. <b>Cultural blindness</b></td><td>Differences ignored, <span class="k">"treat everyone the same"</span>, only the dominant group's needs met</td></tr>
<tr><td>4. Cultural pre-competence</td><td>Explores cultural issues, committed, assesses needs</td></tr>
<tr><td>5. Cultural competence</td><td><span class="k">Recognizes differences</span>, seeks advice from diverse groups, hires culturally unbiased staff</td></tr>
<tr><td>6. Cultural proficiency</td><td><span class="k">Implements changes</span> to improve services based on cultural needs</td></tr></table>
`},
{t:"Implicit bias", lo:[2], y:"H", h:`
<p class="why">Bias you can't see still shapes what you ask, what you believe and what you offer; naming it is the first step to checking it.</p>
<p><b>Implicit bias</b>: <span class="k">associations outside conscious awareness that lead to negative assumptions about a person based on irrelevant characteristics</span> such as gender or race (also age, religion, income, education, sexual orientation...).</p>
<p>How to find yours: <b>self-reflection</b> and the <span class="k">Implicit Association Test (IAT)</span>.</p>
<div class="warn"><b>The limits of "implicit bias"</b> (Lancet commentary, 2019): focusing on individual psychology can<ul><li><b>erase structure</b>: deflect attention from the historical and political systems that maintain marginalization;</li><li><b>overlook intersectionality</b>: treat one form of bias as universal, ignoring how class, race and sexuality intersect;</li><li><b>ignore explicit bias</b>: overshadow intentional discrimination.</li></ul></div>
`},
{t:"Why cultural competence matters", lo:[3], y:"H", h:`
<p class="why">This is the "why" an exam asks you to justify: it is about outcomes and safety, not politeness.</p>
<ul><li><span class="k">Culture is a determinant of health</span> and affects the health status of diverse communities.</li>
<li>Cultural competence <b>reduces disparities</b>, addresses inequitable access, increases detection of culture-specific diseases, responds to Ontario's increasingly diverse population and <b>improves outcomes</b>.</li>
<li>It is part of <b>patient-centredness</b>.</li>
<li>It lowers the risk of <span class="k">miscommunication, misdiagnosis, medication non-adherence, reduced trust, inadequate informed consent and patient-family conflict</span>.</li></ul>
`},
{t:"Equity and the social determinants", lo:[4], y:"M", h:`
<p class="why">Links culture to the population health lecture: culture sits inside the social determinants.</p>
<ul><li>Treating people <b>equally</b> ignores differences; treating them <b>equitably</b> <span class="k">recognizes, respects and responds to differences</span>.</li></ul>
<table class="tbl"><tr><th>Reality</th><th>Equality</th><th>Equity</th><th>Justice</th></tr>
<tr><td>One gets more than needed, another less: a disparity</td><td>Everyone gets the same support</td><td>Everyone gets the support they need</td><td><span class="k">The cause of the inequity is removed</span>: no supports needed</td></tr></table>
<p>The <b>KFF framework</b> groups SDH into six domains that drive health outcomes (mortality, morbidity, life expectancy, costs, health status, function): <b>economic stability</b>, <b>neighbourhood and physical environment</b>, <b>education</b>, <b>food</b>, <b>community and social context</b> (including discrimination and stress), and the <b>health care system</b> (coverage, availability, <span class="k">provider linguistic and cultural competency</span>, quality).</p>
`},
{t:"Who is a refugee", lo:[5], y:"H", h:`
<p class="why">Refugee category decides health coverage and supports, and the terms are used precisely in Canada.</p>
<p><b>Convention refugee</b> (1951 UN Geneva Convention): a person with a <span class="k">well-founded fear of being persecuted</span> for <b>race, religion, nationality, membership of a particular social group or political opinion</b>, who is <b>outside their country of nationality</b> and unable or, owing to that fear, unwilling to seek its protection.</p>
<table class="tbl"><tr><th>Category</th><th>Status and support</th></tr>
<tr><td><b>Government-assisted refugees (GARs)</b></td><td>Resettled: selected abroad, arrive as <b>permanent residents</b>; federal resettlement help and <span class="k">Interim Federal Health Program (IFHP)</span> coverage; in London, settlement through the Cross Cultural Learner Centre</td></tr>
<tr><td><b>Privately sponsored refugees (PSRs)</b></td><td>Resettled: selected abroad, permanent residents, sponsored by organizations, individuals or groups; <b>no government sponsorship</b> but some IFHP coverage</td></tr>
<tr><td><b>Refugee claimants</b></td><td><b>Temporary residents</b> who ask for protection on or after arrival; protected after a hearing finds them a Convention refugee or at risk (to life, cruel treatment, torture). IFHP while waiting and until removal if refused; accepted claimants (<b>protected persons</b>) can apply for permanent residence</td></tr>
<tr><td><b>Forced migrants</b></td><td>Asylum seekers (claim not yet made), undocumented migrants, temporary foreign workers, special programs (CUAET for Ukrainians, TRV for Palestinians)</td></tr></table>
<p><b>Numbers:</b> 2024 saw the <span class="k">highest forced displacement ever recorded</span>. Canada took 483 000 immigrants in 2024, including <b>77 000 refugees</b>: 50 000 resettled (30 000 PSRs, 19 000 GARs) and 27 000 claimants.</p>
<p class="small">The slide's global subtotals (40 million refugees, 72 million internally displaced, 8.3 million asylum seekers, 5.9 million others) add up to more than its 108.4 million total, so treat the global figures as approximate.</p>
`},
{t:"Refugee health and care", lo:[5], y:"H", h:`
<p class="why">Knowing the journey and the common problems tells you what to screen for and how to make care feel safe.</p>
<table class="tbl"><tr><th>Pre-migration</th><th>Migration</th><th>Post-migration</th></tr>
<tr><td>Physical and emotional trauma; witnessing violence; instability; mental health impact</td><td>Dangerous trek, refugee or detention camps; ongoing safety issues; family separation</td><td>New community, language and culture; loss of home and family; housing and financial stability; access to services; discrimination</td></tr></table>
<p>Refugees are <b>likely to be healthy in general</b> but face <b>access barriers</b> and often a broken health system at home. <span class="k">PTSD is more common</span> than in the host population; <b>unaccompanied children</b> are especially vulnerable; <b>lower cancer rates except cervical cancer</b>.</p>
<table class="tbl"><tr><th>Infectious</th><th>Chronic</th><th>Women's health</th><th>Mental health</th></tr>
<tr><td>TB, HIV, malaria, intestinal parasites, hepatitis B and C</td><td>Diabetes, hypertension, vision problems, dental caries, iron deficiency anemia, malnutrition</td><td>Pregnancy, unmet contraceptive needs, cervical cancer</td><td>Depression, PTSD, child maltreatment, intimate partner violence</td></tr></table>
<div class="box"><b>Providing care</b><ul><li>Use <span class="k">professional interpreters</span></li><li>Refugees from the same country may have had very different journeys</li><li><span class="k">Safety is paramount</span>: healing can't start until people feel safe</li><li>Check your own implicit bias and watch for discriminatory structures and policies</li><li>Give <b>trauma-informed care</b>; help them navigate the system; know local resources</li></ul></div>
`}
],
rr:["Culture = shared knowledge, beliefs, values; most of it is below the iceberg's waterline.","Cultural competence = ability to understand and interact effectively across cultures.","Cultural safety = spiritually, socially, physically safe environment; first defined by Māori nurse Irihapeti Ramsden.","Cultural humility = lifelong self-reflection; you can't master another's culture.","Continuum: destructiveness → incapacity → blindness ('treat everyone the same') → pre-competence → competence → proficiency.","Implicit bias = unconscious associations → negative assumptions; find it with self-reflection and the IAT.","Equality = same for all; equity = what each needs; justice = barrier removed.","Convention refugee: well-founded fear of persecution (race, religion, nationality, social group, political opinion), outside own country.","GARs and PSRs: selected abroad, permanent residents; claimants: temporary residents claiming in Canada; all get IFHP.","Refugee care: professional interpreters, safety first, trauma-informed, watch for TB, hepatitis, parasites, PTSD, cervical cancer."],
cards:[["Define culture.","The knowledge, beliefs and values shared by members of a society."],["Define cultural competence.","The ability to understand and interact effectively with people of other cultures."],["Define cultural safety.","Fostering an environment that is spiritually, socially and physically safe, respecting identity and recognizing power differences."],["Define cultural humility.","A lifelong process of self-reflection and self-critique, acknowledging one's biases and that one can't fully master another's culture."],["Who first defined cultural safety?","Irihapeti Ramsden, a Māori nurse in New Zealand."],["Name four things below the waterline of the cultural iceberg.","Any four: values, traditions, beliefs, philosophy, ethics, customs, morals, meaning of life."],["Six stages of the cultural competency continuum?","Destructiveness, incapacity, blindness, pre-competence, competence, proficiency."],["'Treat everyone the same' is which stage?","Cultural blindness."],["What separates cultural proficiency from competence?","Proficiency implements changes to improve services based on cultural needs."],["Define implicit bias.","Associations outside conscious awareness that lead to negative assumptions about a person based on irrelevant characteristics (e.g. gender, race)."],["Two ways to identify your own implicit bias?","Self-reflection and the Implicit Association Test (IAT)."],["Three criticisms of focusing on implicit bias (Lancet 2019)?","Structural erasure, overlooking intersectionality, ignoring explicit bias."],["Five risks that cultural competence lowers?","Any five: miscommunication, misdiagnosis, medication non-adherence, reduced trust, inadequate informed consent, patient-family conflict."],["Equal vs equitable treatment?","Equal ignores differences; equitable recognizes, respects and responds to them."],["What does 'justice' add beyond equity in the fence cartoon?","The cause of the inequity (the systemic barrier) is removed, so no supports are needed."],["Six KFF domains of social determinants?","Economic stability, neighbourhood/physical environment, education, food, community and social context, health care system."],["Five grounds of persecution in the refugee definition?","Race, religion, nationality, membership of a particular social group, political opinion."],["GAR vs PSR?","Both selected abroad as permanent residents; GARs get federal resettlement support, PSRs are sponsored by private groups (both get some IFHP coverage)."],["What is a refugee claimant?","A temporary resident who asks for refugee protection on or after arrival in Canada."],["What health coverage do refugees and claimants get?","The Interim Federal Health Program (IFHP)."],["How many refugees did Canada accept in 2024?","About 77 000 (50 000 resettled, 27 000 claimants)."],["Three phases of the refugee experience?","Pre-migration, migration, post-migration."],["Which cancer is more common in refugees despite lower cancer rates overall?","Cervical cancer."],["Name four infectious diseases to consider in refugees.","TB, HIV, malaria, intestinal parasites, hepatitis B and C."],["Which mental health condition is more prevalent in refugees than hosts?","PTSD."],["Five principles for providing care to refugees?","Professional interpreters; remember different journeys; safety first; check implicit bias and structural barriers; trauma-informed care and local resources."]]}
]},
{name:"4 · Ethics and history: how doctors decide", lectures:[
{id:"w1-ethics", title:"Introduction to Ethics: Decision-Making Tools and Frameworks", who:"Launa Elliott, RN, MHSc (Bioethics)", y:3, mins:11,
big:"Ethics is deliberate, reasoned decision-making about what ought to be done (not personal moral intuition): theories give different lenses (consequences, duties, principles, cases, relationships, character), the four relationship models set who decides, and a six-step framework turns a dilemma into an action.",
los:["Describe the relationship between ethics and decision making in healthcare","Formulate deliberative ethical decision-making in clinical scenarios justified by ethical theory and physician-patient relationships","Describe the discipline of ethics","Classify the difference between ethics/morals and facts/values","Analyze the difference in ethical experience relative to role in decision making","Differentiate between ethical theories","Appreciate the limitations and applications of ethical theory in the reality of medicine","Apply models of patient-physician relationship and decision-making frameworks to complex biomedical issues"],
secs:[
{t:"What ethics is: facts vs values, morals vs ethics", lo:[3,4], y:"H", h:`
<p class="why">Ethical arguments go wrong when facts are treated as if they settle values, or when gut feelings are presented as reasons.</p>
<div class="cmp"><div><h5>Fact ("is")</h5><p>A description of the way the world is.</p><p class="small">"Opt-out (presumed consent) countries have significantly higher organ donation rates."</p></div><div><h5>Value ("ought")</h5><p>A judgement about the way things should be.</p><p class="small">"Therefore all countries ought to adopt opt-out donation."</p></div></div>
<p><span class="k">"Ought statements cannot be derived from is statements"</span> (David Hume): the value needs its own justification.</p>
<div class="cmp"><div><h5>Morals</h5><p><span class="k">Personal, intuitive</span>, hard to argue or debate.</p><p class="small">"I believe family support is necessary for recovery, so the family should be told."</p></div><div><h5>Ethics</h5><p><span class="k">Rational, deliberative</span>: an intellectual framework for decision-making.</p><p class="small">"I must respect the patient's autonomy and privacy by getting consent before sharing information with family."</p></div></div>
<p>Choices fall on a spectrum: <b>obligatory / right / consensus</b> (green) → <b>permissible</b>, within ethical boundaries, settled by process and moral reasoning (yellow) → <b>prohibited / wrong / authoritarian</b> (red). Most real dilemmas live in the yellow zone.</p>
`},
{t:"How decisions get made: intuition vs deliberation", lo:[1,5], y:"M", h:`
<p class="why">Most decisions are fast and intuitive; ethics asks you to slow down for the complex ones.</p>
<div class="cmp"><div><h5>Social intuitionism (Haidt)</h5><p>Moral dilemma → <b>moral judgement</b> (gut) → rationalization afterwards.</p></div><div><h5>Ethical deliberation</h5><p>Moral dilemma → <b>rational deliberation</b> → moral judgement.</p></div></div>
<table class="tbl"><tr><th>Everyday decisions (heuristics)</th><th>Complex decisions</th></tr><tr><td>Fast, unconscious, automatic, <span class="k">error-prone</span></td><td>Slow, conscious, effortful, <span class="k">reliable</span></td></tr></table>
<p>Medicine builds heuristics into tools so that common decisions are made consistently: triage categories, organ and blood donation protocols, ACLS algorithms, Choosing Wisely.</p>
<p><b>Which values matter?</b> Your role changes your ethical experience: <span class="k">personal, professional (CanMEDS), organizational (e.g. Schulich, LHSC), patient/family and community</span> values all bear on a decision and can conflict.</p>
`},
{t:"Monistic theories: utilitarianism and deontology", lo:[6,7], y:"H", h:`
<p class="why">These two are the classic opposites: one judges by outcomes, the other by duty regardless of outcome.</p>
<p><b>Monistic</b> theories have <span class="k">one supreme principle</span> that decides right and wrong. <b>Pluralistic</b> theories balance several principles (principlism).</p>
<table class="tbl"><tr><th></th><th>Utilitarianism</th><th>Deontology</th></tr>
<tr><td>Supreme principle</td><td>Always act to <span class="k">maximize utility</span> (happiness, flourishing) and minimize bad</td><td><b>Duty</b>, from pure reason: the <span class="k">categorical imperative</span></td></tr>
<tr><td>Slogan</td><td>"The ends justify the means"</td><td>Act only on a rule you could will as a universal law; treat people never merely as a means, always also as an end</td></tr>
<tr><td>Consequences</td><td>Everything</td><td><b>Not considered</b>: e.g. no lying</td></tr>
<tr><td>Where it fits in medicine</td><td>Policy, public health, drug funding</td><td>Informed consent, disclosure of error, equipoise in research; duty to the patient is overarching</td></tr></table>
<p class="small">The slide spells it "pleuristic"; the usual term is pluralistic.</p>
`},
{t:"Principlism and the other approaches", lo:[6,7], y:"H", h:`
<p class="why">Principlism is the working language of clinical ethics; the others are lenses for when it doesn't fit the case.</p>
<p><b>Principlism</b> (pluralistic), seen as the most practical in applied medical ethics:</p>
<ul><li>(Respect for) <span class="k">autonomy</span></li><li><span class="k">Beneficence</span> (do good)</li><li><span class="k">Non-maleficence</span> (avoid harm)</li><li><span class="k">Justice</span></li></ul>
<table class="tbl"><tr><th>Approach</th><th>Core idea</th></tr>
<tr><td><b>Casuistry</b></td><td><span class="k">Bottom-up</span>: infer rules from past cases and apply them to similar ones, like case law. Needs a trusted analogous case; the less similar, the harder</td></tr>
<tr><td><b>Feminist (communitarian)</b></td><td>Criticized bioethics for neglecting women's issues and perspectives (abortion, maternal-fetal relations, reproductive technology, women missing from research). Lasting lesson: <span class="k">a person exists within relationships</span>, which matter for how they should be treated (relational, not individualistic, autonomy)</td></tr>
<tr><td><b>Pragmatism</b></td><td>Find a workable "third way" rather than the "right" answer (e.g. <b>advance directives</b> for incapable patients); interest in empirical bioethics</td></tr>
<tr><td><b>Virtue</b></td><td><span class="k">Character</span>: what would a good physician do? Aim is eudaemonia (a good life) through practice, balancing traits between vices (rashness – courage – cowardice); the key virtue is <b>practical wisdom</b></td></tr>
<tr><td><b>Narrative</b></td><td>Reflection and broader lessons through <b>story</b>; personal identity; highly contextual and intentionally subjective</td></tr>
<tr><td><b>Antitheory</b></td><td>Recognizes the cultural embeddedness and "ineradicable untidiness" of moral life; a response to the limits of monistic and pluralistic theories</td></tr></table>
`},
{t:"Four models of the physician-patient relationship", lo:[2,8], y:"H", h:`
<p class="why">The model you use decides how much you inform, interpret, persuade or decide; exams describe a doctor's behaviour and ask which model it is.</p>
<table class="tbl"><tr><th></th><th>Informative</th><th>Interpretive</th><th>Deliberative</th><th>Paternalistic</th></tr>
<tr><td>Patient's values</td><td>Defined, fixed, known to the patient</td><td>Inchoate and conflicting, need elucidating</td><td>Open to development through moral discussion</td><td>Objective, shared by doctor and patient</td></tr>
<tr><td>Physician's obligation</td><td>Give facts; implement the patient's choice</td><td>Help elucidate and interpret values; inform; implement the patient's choice</td><td>Articulate and <b>persuade</b> toward the most admirable values; inform; implement the patient's choice</td><td>Promote the patient's well-being <b>regardless of current preferences</b></td></tr>
<tr><td>Autonomy means</td><td>Choice and control</td><td>Self-understanding</td><td>Moral self-development</td><td>Assenting to objective values</td></tr>
<tr><td>Physician's role</td><td><span class="k">Technical expert</span></td><td><span class="k">Counsellor/advisor</span></td><td><span class="k">Friend/teacher</span></td><td><span class="k">Guardian</span></td></tr></table>
<p class="mn">Expert, Counsellor, Teacher, Guardian: the further right, the more the doctor shapes the decision. In all but paternalism, the patient's choice is implemented.</p>
`},
{t:"A six-step ethical decision-making framework", lo:[2,8], y:"H", h:`
<p class="why">A process you can actually follow in a hard case; it moves you from intuition to deliberation.</p>
<div class="cmp"><div><h5>Identify the problem</h5><ol><li><b>Recognition</b>: gather and manage the right data, considering the relevant values</li><li><b>Designation</b>: clarify the goals and describe the ethical conflict</li><li><b>Evaluation</b>: explain why the problem exists, find the cause, highlight the ethical issues</li></ol></div><div><h5>Resolve the dilemma</h5><ol start="4"><li><b>Clarification</b>: evaluate the feasible options and their implications</li><li><b>Determination</b>: decide the "best" solution</li><li><b>Implementation</b>: act, with an established evaluation process</li></ol></div></div>
<p class="small">Assigned readings (four models paper, "Brute", the process of ethical decision-making) are posted with the module and not transcribed here.</p>
`}
],
rr:["Fact = 'is'; value = 'ought'. Hume: ought can't be derived from is.","Morals = personal, intuitive; ethics = rational, deliberative framework.","Spectrum: obligatory (green) – permissible (yellow) – prohibited (red).","Intuitionism: judgement first, reasons after. Deliberation: reasoning first. Heuristics are fast but error-prone.","Values sources: personal, professional, organizational, patient/family, community.","Monistic (one principle): utilitarianism (maximize utility, ends justify means) and deontology (duty, categorical imperative, no lying).","Principlism: autonomy, beneficence, non-maleficence, justice; most practical.","Casuistry = case-based like case law; virtue = character, practical wisdom; feminist = relational autonomy; pragmatism = workable third way; narrative = story.","Four models: informative (expert), interpretive (counsellor), deliberative (friend/teacher), paternalistic (guardian).","Six steps: recognition, designation, evaluation (identify); clarification, determination, implementation (resolve)."],
cards:[["Fact vs value?","Fact: how the world is ('is'). Value: how it ought to be ('ought')."],["Hume's point about is and ought?","Ought statements cannot be derived from is statements."],["Morals vs ethics?","Morals: personal, intuitive, hard to debate. Ethics: rational, deliberative framework for decisions."],["'I must get consent before telling the family' is an example of?","Ethics (respecting autonomy and privacy), as opposed to a personal moral view."],["Social intuitionist model of moral judgement?","Dilemma → intuitive judgement → rationalization afterwards (Haidt)."],["Heuristic (everyday) vs complex decisions?","Heuristic: fast, unconscious, automatic, error-prone. Complex: slow, conscious, effortful, reliable."],["Five sources of values in a clinical decision?","Personal, professional, organizational, patient/family, community."],["Monistic vs pluralistic ethical theory?","Monistic: one supreme principle (utilitarianism, deontology). Pluralistic: balances several (principlism)."],["Supreme principle of utilitarianism?","Act to maximize utility (happiness/flourishing) and minimize bad: the ends justify the means."],["Where does utilitarian reasoning fit in medicine?","Policy, public health, drug funding."],["What is deontology based on?","Duty from pure reason: the categorical imperative; consequences are not considered."],["Two formulations of the categorical imperative?","Act only on a maxim you could will as universal law; treat humanity never merely as a means but always also as an end."],["Medical examples of deontology?","Informed consent, disclosure of error, equipoise in research."],["Four principles of principlism?","Respect for autonomy, beneficence, non-maleficence, justice."],["What is casuistry?","Bottom-up, case-based reasoning: applying lessons from similar past cases, like case law."],["Feminist ethics' most enduring lesson?","A person exists within complex relationships, which matter for how they should be treated (relational autonomy)."],["Pragmatist solution example on the slides?","Advance directives for patients who are incapable."],["Virtue ethics asks what?","What would a good physician do? Focus on character; key virtue is practical wisdom."],["What is narrative ethics?","Reflection through stories and personal identity; contextual and intentionally subjective."],["Informative model: physician's role?","Competent technical expert: gives facts, implements the patient's choice."],["Interpretive model: physician's role?","Counsellor or advisor: helps the patient clarify unclear values."],["Deliberative model: physician's role?","Friend or teacher: persuades toward the most admirable values through moral discussion."],["Paternalistic model: physician's role?","Guardian: promotes well-being regardless of the patient's current preferences."],["In which model are the patient's values fixed and known?","Informative."],["Six steps of the ethical decision-making framework?","Recognition, designation, evaluation (identify the problem); clarification, determination, implementation (resolve the dilemma)."],["Which step describes the ethical conflict and clarifies goals?","Designation (step 2)."]]}
,
{id:"w1-history", title:"Physicians and the Practice of Medicine: Challenges and Changes in History", who:"Prof. Shelley McKellar", y:1, mins:9,
big:"What doctors believe and do depends on time and place: disease theory moved from supernatural causes to humoral imbalance to specific germs, and the ideal doctor moved from Hippocrates' careful observer to Osler's calm, humane bedside physician.",
los:["Identify the historical and cultural contingency of medical practice: time and place matter regarding what we think we know and how we practise medicine","Infer history as a research discipline and humanities as an enrichment towards an understanding of present-day medicine","Describe changing concepts of disease through history, from humoral theory to germ theory and bacteriology","Describe evolving ideals of being a good doctor, as demonstrated through key physicians in history including Hippocrates and William Osler"],
secs:[
{t:"Time and place matter: The Doctor (1891)", lo:[1,2], y:"M", h:`
<p class="why">One painting meant three different things in three eras: the clearest example of why "time and place matter".</p>
<table class="tbl"><tr><th>Year</th><th>How Luke Fildes' <i>The Doctor</i> was used</th></tr>
<tr><td>1891</td><td>Praised in the <i>BMJ</i> as the typical doctor "as we would like to be shown": an honest gentleman doing his best to relieve suffering (a "comforting fiction")</td></tr>
<tr><td>1949</td><td>American Medical Association poster ("Keep politics out of this picture") in the most expensive lobbying effort in US history, to <span class="k">block a US version of the NHS</span></td></tr>
<tr><td>1998</td><td><i>The Lancet</i> used it to mark <span class="k">50 years of the NHS</span>: the doctor's devotion and the state's commitment to the people's health</td></tr></table>
<p><b>Why study medical history?</b> To understand how medical knowledge and practice evolved; to appreciate that <span class="k">what we think we know and how we practise are historically and culturally contingent</span>; to see history and the humanities as enriching present-day medicine; to reflect on and respect the profession; and to understand your own biases and the frameworks that shape practice today. These all feed <b>professionalism</b>.</p>
<p class="small">At Western: rare books and artifacts, the Osler Club/Society, history of medicine prizes and a 4th-year selective.</p>
`},
{t:"Theories of disease: from humours to germs", lo:[3], y:"H", h:`
<p class="why">The central shift of this lecture: from imbalance of the whole body to a specific external cause.</p>
<p>Theories <b>overlapped</b> rather than replaced each other: supernatural theory, divine intervention and astrology; <b>humoral theory</b> (with miasma inside it); then <b>contagion</b> and <b>germ theory</b>.</p>
<p><b>Humoral theory</b>: health is a proper, even balance of the <span class="k">four humours</span>; <span class="k">imbalance causes disease</span>. Adopted by Greek, Roman and Islamic physicians and the dominant European view until modern research in the 19th century.</p>
<table class="tbl"><tr><th>Humour</th><th>Element</th><th>Qualities</th><th>Temperament (Galen)</th></tr>
<tr><td>Blood</td><td>Air</td><td>Hot, moist</td><td><b>Sanguine</b>: passionate, optimistic</td></tr>
<tr><td>Yellow bile</td><td>Fire</td><td>Hot, dry</td><td><b>Choleric</b>: quick-tempered, stubborn</td></tr>
<tr><td>Black bile</td><td>Earth</td><td>Cold, dry</td><td><b>Melancholic</b>: depressed, despondent</td></tr>
<tr><td>Phlegm</td><td>Water</td><td>Cold, moist</td><td><b>Phlegmatic</b>: unemotional, apathetic</td></tr></table>
<p><b>Timeline of disease concepts:</b> miasma (500–420 BC) → contagion (1546) → germ theory (<span class="k">1860s–1870s</span>) → genetic, nutritional, immunological (20th century).</p>
`},
{t:"Hippocrates and Galen", lo:[3,4], y:"H", h:`
<p class="why">The two figures who set Western medicine's model of the physician for nearly 2000 years.</p>
<div class="cmp"><div><h5>Hippocrates of Cos (ca 460–377 BC)</h5><p>"<b>Father of Western medicine</b>"; a disciplined observer and experimenter. His era of medicine:</p><ul><li><span class="k">rejected religious and magical healing</span></li><li>gave a new natural system for understanding the diseased body</li><li>introduced the physician as <span class="k">diagnostician and therapist</span>, a model ever since</li></ul><p class="small">"Life is short and the Art is long..."; "to help, or at least, to do no harm"; bedside observations ("in acute disease, coldness of the extremities is bad").</p></div>
<div><h5>Galen of Pergamum (129–c. 216 AD)</h5><p>Greek, trained as a Hippocratic physician; argued humoral theory must be <b>supplemented by practical experience</b>; wrote 350+ texts. He <span class="k">set clinical Hippocratic medicine within anatomy and physiology</span> (animal dissection, e.g. pigs). Latin editions spread his work.</p></div></div>
<table class="tbl"><tr><th>Galen's successes</th><th>Galen's failures</th></tr>
<tr><td>Diagnosis by pulse and urine; cataract removal; physical symptoms from psychological disturbance; urine made in the kidneys; arteries carry blood, not air; 7 of 12 cranial nerves; four one-way heart valves</td><td>Disease from bad air (miasma); venous blood made in the liver as food; arterial blood carries "vital spirits"; routine <span class="k">bloodletting</span>; pores in the heart's septum</td></tr></table>
<p>Greek ideas spread because they were <b>translated into Latin</b>. In Egypt, Greece and Rome the diseases were the same (infection, chronic disease, trauma); the approach shifted from supernatural (priest-physicians such as Imhotep and Asclepius) to <b>humoral</b> (Hippocrates) to <b>humoral plus anatomy/physiology</b> (Galen).</p>
<p class="small">One listed "failure" (arteries linked to veins by fine vessels carrying blood and air) is wrong mainly in the "air" part; the fine connecting vessels (capillaries) do exist.</p>
`},
{t:"Medieval medicine: texts, universities and urine", lo:[1,3], y:"L", h:`
<p class="why">Shows how knowledge was preserved and how a single test (the urine flask) defined the doctor for centuries.</p>
<ul><li>Medicine survived in Greek and Latin manuscripts and <b>Arabic texts</b>: the clinical treatises of <b>Rhazes</b> and the <i>Canon of Medicine</i> by <span class="k">Avicenna</span>.</li>
<li>University medical education: <b>Salerno (985 AD)</b>; 13th century Montpellier, Paris, Bologna. Students studied translated Hippocratic texts with "glosses" (margin notes).</li>
<li>The <span class="k">urine flask</span> was the symbol of the medieval physician's expertise; the <b>wheel of urines</b> linked urine colours to diagnosis and prognosis.</li></ul>
`},
{t:"Germ theory and the biomedical model", lo:[3], y:"H", h:`
<p class="why">Germ theory created the "specific cause, specific cure" model that still shapes how we think about disease.</p>
<p><b>Germ theory</b>: micro-organisms ("wee beasties") cause disease; it <span class="k">disproved spontaneous generation</span>. Key figures: <b>Louis Pasteur</b> (French chemist, 1822–1895), <b>Joseph Lister</b> (English surgeon, 1827–1912), <b>Robert Koch</b> (German physician, 1843–1910).</p>
<p>The "microbe hunters" sought first to <b>isolate</b> and then to <b>destroy</b> microbes, giving the <b>biomedical model</b>:</p>
<ol><li><span class="k">Specific causality</span>: identify the micro-organism</li><li><span class="k">Objective diagnosis</span>: a laboratory test for its presence</li><li><span class="k">Specific treatment</span>: a chemotherapeutic agent against it</li></ol>
`},
{t:"Osler and the ideal physician", lo:[4], y:"H", h:`
<p class="why">Osler's ideals are the bridge back to this week's patient-centred method.</p>
<p><b>Sir William Osler (1849–1919)</b> emphasized the <span class="k">doctor-patient relationship and good bedside manner</span>: "Care more particularly for the individual patient than for the especial features of the disease." His method: "Observation, Auscultation, Palpation, and Contemplation." He wrote <i>The Principles and Practice of Medicine</i>.</p>
<p>His writings endure for their <b>humanism, pragmatism and sensibility</b>. His most famous advice (valedictory address "<b>Aequanimitas</b>", 1889): develop <span class="k">imperturbability or equanimity</span>. "Be calm. Apply common sense. Rely on a good heart and a thorough education."</p>
<div class="box">Questions to keep in mind: How has the practice of medicine changed, or not? What makes the ideal physician? (Hippocrates: careful observer, natural causes, do no harm. Osler: calm, humane, focused on the individual patient.)</div>
`}
],
rr:["Time and place matter: knowledge and practice are historically and culturally contingent.","The Doctor (Fildes 1891): ideal doctor (1891), AMA anti-NHS campaign (1949), NHS at 50 (1998).","Theories overlap: supernatural → humoral (with miasma) → contagion → germ theory.","Humours: blood (air, sanguine), yellow bile (fire, choleric), black bile (earth, melancholic), phlegm (water, phlegmatic); imbalance = disease.","Hippocrates (ca 460–377 BC): father of Western medicine; rejected magic; physician as diagnostician and therapist.","Galen (129–c. 216 AD): humoral theory + practical experience, anatomy and physiology; added the four temperaments; bloodletting.","Medieval: Avicenna's Canon, Rhazes; Salerno 985 AD; urine flask and wheel of urines.","Contagion 1546; germ theory 1860s–70s (Pasteur, Lister, Koch); disproved spontaneous generation.","Biomedical model: specific cause, objective (lab) diagnosis, specific treatment.","Osler (1849–1919): bedside manner, the individual patient, equanimity ('Aequanimitas')."],
cards:[["Key message of Part 1 of the history lecture?","Time and place matter: what we think we know and how we practise medicine are historically and culturally contingent."],["Who painted The Doctor, and when?","Sir Luke Fildes, 1891."],["How was The Doctor used in 1949?","By the AMA in a campaign to block a US version of the NHS ('keep politics out of this picture')."],["How was The Doctor used in 1998?","The Lancet used it to mark the 50th anniversary of the NHS."],["Name the overlapping theories of disease on the slide.","Supernatural, divine intervention, astrology, humoral (with miasma), contagion, germ theory."],["What is humoral theory?","Health is an even balance of four humours (blood, yellow bile, black bile, phlegm); imbalance causes disease."],["Until when was humoral theory the dominant European view?","Until modern medical research in the 19th century."],["Match each humour to its temperament.","Blood: sanguine; yellow bile: choleric; black bile: melancholic; phlegm: phlegmatic."],["Which humour goes with earth, cold and dry?","Black bile (melancholic)."],["Three ways Hippocratic medicine was new?","Rejected religious/magical healing; a natural system of disease; the physician as diagnostician and therapist."],["Who is the 'father of Western medicine'?","Hippocrates of Cos."],["Galen's main contribution to Hippocratic medicine?","Set it within a wider anatomy and physiology framework, supplemented by practical experience."],["What did Galen add to humoral theory?","Four temperaments, one for each humour."],["Three of Galen's successes?","Any three: diagnosis by pulse and urine, cataract removal, urine made in kidneys, arteries carry blood, 7 cranial nerves, one-way heart valves, psychological causes of physical symptoms."],["Three of Galen's failures?","Any three: miasma, liver makes venous blood as food, vital spirits, routine bloodletting, pores in the septum."],["Why did Greek medical ideas spread?","They were translated into Latin."],["Two Arabic medical authors on the slides?","Rhazes and Avicenna (Canon of Medicine)."],["Earliest medical school on the slide, and date?","Salerno, 985 AD."],["What object symbolized the medieval physician?","The urine flask (and the wheel of urines for diagnosis)."],["When did the contagion concept and germ theory appear on the timeline?","Contagion 1546; germ theory 1860s–1870s."],["Three founders of germ theory on the slide?","Louis Pasteur, Joseph Lister, Robert Koch."],["What theory did germ theory disprove?","Spontaneous generation."],["Three parts of the biomedical model?","Specific causality, objective (laboratory) diagnosis, specific treatment."],["Osler's emphasis in practice?","The doctor-patient relationship and good bedside manner; care for the individual patient over the disease."],["Osler's most famous advice?","Develop imperturbability or equanimity ('Aequanimitas', 1889)."],["Osler's four-word method?","Observation, auscultation, palpation, and contemplation."]]}
]}
]});

// Week 2 · Building Blocks: Molecules, Cells, Tissues and the Body (Sep 8 – Sep 11, 2026)
BK.weeks.push({n:2, title:"Building Blocks: Molecules to Body Systems", blurb:"The molecules a cell is built from, how the membrane keeps the inside steady, the four basic tissues under the microscope, how a nerve signal makes muscle contract, the language and landmarks of anatomy, how imaging shows the body, and how to find and judge the evidence behind care.", groups:[
{name:"1 · Molecules, membranes and homeostasis", lectures:[
{id:"w2-biochem", title:"Biochemistry: Introduction to Micro and Macromolecules", who:"Dr. Ilka Heinemann", y:2, mins:9,
big:"Small molecules (micromolecules) link up into four classes of macromolecules (carbohydrates, lipids, proteins, nucleic acids); a single DNA change can wreck one protein, and knowing which enzyme or transporter failed can point straight to a treatment.",
los:["Compare and contrast the structure of DNA and RNA, explaining the difference between the constituent bases, sugars, nucleosides and nucleotides","Describe what micromolecules are and how they combine to form macromolecules","Classify macromolecules (carbohydrates, lipids, proteins, and nucleic acids) and explain their roles with respect to cell structure and function","Explain the mechanism of enzyme action, enzyme kinetics and enzyme inhibition"],
secs:[
{t:"The case: an infant with encephalopathy", lo:[2,3], y:"M", h:`
<p class="why">The whole lecture hangs on this case: it shows how DNA, a protein and a vitamin connect, and why basic biochemistry changes what you do at the bedside.</p>
<div class="case">A previously healthy <b>5-week-old boy</b> arrives with 2 hours of inconsolable, atypical crying and irritability. His eyes deviate downward when he cries. Head CT shows multiple large, bilateral hypodensities. Preliminary diagnosis: <b>infantile encephalopathy</b>. EEG the next morning shows frequent seizures.</div>
<p><b>Infantile encephalopathy</b> is a neurological disorder with seizures, linked to about <span class="k">1500 genetic diseases</span> that are often <b>clinically indistinguishable but have unique, effective treatments</b>. You need the cause to treat it.</p>
<table class="tbl"><tr><th>Step</th><th>Timing (from the NEJM timeline)</th></tr>
<tr><td>Blood drawn → sample prep (DNA isolated)</td><td>Day of life 42, 3:52 p.m. → 5:50 p.m.</td></tr>
<tr><td>Rapid genome sequencing</td><td>Started 7:23 p.m.; complete 6:30 a.m.</td></tr>
<tr><td>Bioinformatics + AI analysis</td><td>Variants uploaded 7:24 a.m.; provisional diagnosis 7:34 a.m.</td></tr>
<tr><td>Treatment</td><td>Biotin and thiamine given 12:13 p.m.; irritability and seizures resolved by 6:00 p.m.</td></tr>
<tr><td>Home</td><td>Discharged day of life 46</td></tr></table>
<p><b>Diagnosis:</b> autosomal recessive <span class="k">thiamine metabolism dysfunction syndrome 2 (THMD2)</span>; gene <b>SLC19A3</b> (thiamine transporter 2); homozygous pathogenic variant c.597dup. The parents were first cousins; ten years earlier a sibling with a similar picture died at 11 months without a diagnosis.</p>
<p>Diagnosis came <b>16.5 hours after the blood draw</b> (genome sequenced in just over 11 hours). The first human genome (2001) took years. The lesson: sequencing plus decades of enzyme and mutation research gives precision medicine, "less Dr. House, more precision medicine".</p>
<p class="small">DNA was isolated from <b>white cells</b> because red cells have no nucleus. The lab separates nucleic acids from proteins, lipids and carbohydrates by their chemical differences, and removes RNA with an enzyme.</p>
`},
{t:"Micromolecules build macromolecules", lo:[2,3], y:"H", h:`
<p class="why">The four "organic compound classes of a cell" and the small units each is built from are the first comprehension questions on the slides.</p>
<p><b>Micromolecules</b> are relatively small molecules that combine to form a <b>macromolecule</b>. The most essential ones are <span class="k">nucleotides, amino acids, monosaccharides, fatty acids and glycerol</span>. Minerals, water, cofactors, vitamins and metabolites can also be counted as micromolecules.</p>
<table class="tbl"><tr><th>Micromolecule (unit)</th><th>Macromolecule</th><th>Main roles</th></tr>
<tr><td>Amino acids (20 or 21)</td><td><b>Proteins</b></td><td>Structure, enzymes, hormones, transport, signalling, antibodies</td></tr>
<tr><td>Fatty acids + glycerol</td><td><b>Lipids</b></td><td>Energy storage, membranes, signalling</td></tr>
<tr><td>Monosaccharides (simple sugars)</td><td><b>Carbohydrates</b></td><td>Energy; storage and structure as polysaccharides</td></tr>
<tr><td>Nucleotides (base + sugar + phosphate)</td><td><b>Nucleic acids</b> (DNA, RNA)</td><td>Store and carry genetic information</td></tr></table>
<p>In the case: thiamine transporter 2 is a <b>macromolecule</b> (a protein of about 500 amino acids) that carries a <b>micromolecule</b> (thiamine, vitamin B1) across membranes into central nervous system cells.</p>
`},
{t:"Carbohydrates and lipids", lo:[3], y:"H", h:`
<p class="why">"What is the function of carbohydrates?" and "Name the three general functions of lipids" are both on the comprehension slide.</p>
<div class="cmp"><div><h5>Carbohydrates</h5><ul><li><b>Simple sugars</b>: 3, 5 or 6 carbons, linear or cyclic. Trioses (glyceraldehyde), pentoses (ribose), hexoses (glucose, C6H12O6).</li>
<li>Simple sugars are <span class="k">nutrients that give energy</span> when metabolized.</li>
<li><b>Polysaccharides</b> (100s to 1000s of sugars) <span class="k">store sugar and give structure</span>: glycogen and starch (α1→4 chains with α1→6 branches), cellulose (unbranched β1→4).</li></ul></div>
<div><h5>Lipids</h5><ul><li><b>Hydrophobic</b>, often linked to other molecules. Simplest form: fatty acids, saturated (straight chain, e.g. palmitate C16, stearate C18) or unsaturated (kinked, e.g. oleate C18).</li>
<li>Three roles: <span class="k">1. energy storage</span> as triacylglycerols (glycerol + 3 fatty acids, i.e. fat); <span class="k">2. membranes</span>: phospholipids, glycolipids, cholesterol; <span class="k">3. signalling</span>: cholesterol and steroid hormones (cholesterol is the precursor of testosterone and estradiol).</li></ul></div></div>
`},
{t:"Nucleic acids and the genetic code", lo:[1,3], y:"H", h:`
<p class="why">The case turns on one extra DNA base; to follow it you need the parts of a nucleotide and how codons spell a protein.</p>
<p>Nucleic acids are made of <b>4 bases</b> on a <b>sugar-phosphate backbone</b>.</p>
<table class="tbl"><tr><th></th><th>DNA</th><th>RNA</th></tr>
<tr><td>Strands</td><td>Double helix (base pairs)</td><td>Usually single-stranded</td></tr>
<tr><td>Bases</td><td>A, G, C, <span class="k">T (thymine)</span></td><td>A, G, C, <span class="k">U (uracil)</span></td></tr>
<tr><td>Sugar</td><td>Deoxyribose</td><td>Ribose</td></tr></table>
<p><b>Nucleoside</b> = base + sugar. <b>Nucleotide</b> = nucleoside + phosphate; nucleotides are the units of DNA and RNA.</p>
<p>The <b>genetic code</b> reads mRNA in 3-letter words (<b>codons</b>), each coding one amino acid, ending at a stop codon. So a change in DNA can change the protein.</p>
<div class="case"><b>Reading the variant.</b> c.597dup = base 597 of the coding DNA is duplicated. One extra base shifts every downstream codon: a <span class="k">frameshift</span>. p.His200SerfsTer25 = histidine 200 becomes serine, the frame shifts, and a stop codon (Ter) appears 25 amino acids later. The ~500-amino-acid transporter is cut short and fails.</div>
<p class="small">The slides defer DNA and RNA detail to next week and don't draw the sugars or the nucleoside vs nucleotide difference; the definitions above are the standard ones the objective asks for.</p>
`},
{t:"Proteins: structure and many jobs", lo:[3], y:"H", h:`
<p class="why">"Name three functions of proteins" is a slide question, and the protein levels explain why one wrong amino acid can wreck a whole protein.</p>
<p>Proteins are chains of <b>20 or 21 amino acids</b>, folded at four levels:</p>
<ol class="steps"><li><b>Primary</b>: the amino acid sequence.</li><li><b>Secondary</b>: regular local shapes (α helix, β sheet).</li><li><b>Tertiary</b>: the whole 3-D fold.</li><li><b>Quaternary</b>: several protein chains in one complex.</li></ol>
<table class="tbl"><tr><th>Function</th><th>Examples on the slide</th></tr>
<tr><td><span class="k">Structure and mechanics</span></td><td>Actin, myosin, troponin</td></tr>
<tr><td><span class="k">Enzymes</span></td><td>Trypsin, pepsin, DNA polymerase</td></tr>
<tr><td><span class="k">Hormones</span></td><td>Insulin, glucagon, gastrin</td></tr>
<tr><td>Signalling</td><td>Adenylate cyclase</td></tr>
<tr><td>Antibodies</td><td>Immunoglobulins</td></tr>
<tr><td>Fluid and acid-base balance</td><td>Albumin, vasopressin; plasma proteins</td></tr>
<tr><td>Channels, pumps, transport</td><td>Band 3, Na⁺/K⁺ ATPase, GLUT, albumin</td></tr></table>
`},
{t:"Enzymes: catalysis and kinetics", lo:[4], y:"H", h:`
<p class="why">Enzyme kinetics explains the treatment: flood the patient with thiamine so the remaining transporters work faster.</p>
<p>An <b>enzyme</b> speeds a reaction by <span class="k">lowering the activation energy</span>. The start and end energies (ΔG) are the same; only the hill between them is lower.</p>
<ol class="steps"><li>Substrate enters the <b>active site</b>.</li><li>The enzyme changes shape slightly as it binds (<b>induced fit</b>): enzyme–substrate complex.</li><li>Enzyme–product complex.</li><li>Products leave; the enzyme is unchanged and reused.</li></ol>
<p><b>Membrane transporters</b> behave like enzymes for moving things: e.g. the Na⁺/K⁺ pump uses ATP to push Na⁺ out and K⁺ in against their gradients.</p>
<p><b>Kinetics (Michaelis–Menten curve):</b> at low substrate concentration few enzymes are busy and product forms slowly; as [S] rises, the rate rises, then <span class="k">plateaus at Vmax when all enzymes are saturated</span>.</p>
<div class="case"><b>Treatment logic:</b> high-dose thiamine raises transport through other thiamine transporters (more substrate = faster transport). Biotin (vitamin B7) was given too; how it helps is not clear. Both were based on earlier reports of dramatic improvement.</div>
<p class="small">The slide says "make the reaction more efficient by adding more substrate": true only below saturation; once enzymes are saturated (Vmax), more substrate adds nothing. <b>Enzyme inhibition</b> is in the objectives but is not covered on the slides.</p>
`}
],
rr:["Micromolecules (nucleotides, amino acids, monosaccharides, fatty acids, glycerol; also vitamins, cofactors, minerals, water) combine into macromolecules.","4 macromolecule classes: carbohydrates, lipids, proteins, nucleic acids.","Carbohydrates: simple sugars = energy; polysaccharides (glycogen, starch, cellulose) = storage and structure.","Lipids: energy storage (triacylglycerol), membranes (phospholipids, glycolipids, cholesterol), signalling (steroid hormones from cholesterol).","DNA: double helix, deoxyribose, A G C T. RNA: single strand, ribose, A G C U. Nucleoside = base + sugar; nucleotide = + phosphate.","Codons = 3-base words; a 1-base duplication causes a frameshift and an early stop.","Proteins: 20–21 amino acids, 4 levels of structure; structural, enzymes, hormones, antibodies, transport, channels.","Enzymes lower activation energy (induced fit); rate rises with [S] until saturation at Vmax.","Case: THMD2, SLC19A3 (thiamine transporter 2) c.597dup frameshift; rapid genome sequencing → biotin + thiamine → seizures resolved."],
cards:[["What are the 4 organic compound classes (macromolecules) of a cell?","Carbohydrates, lipids, proteins, nucleic acids."],["What is a micromolecule?","A relatively small molecule that combines with others to form a macromolecule."],["Five most essential micromolecules?","Nucleotides, amino acids, monosaccharides, fatty acids, glycerol."],["Function of carbohydrates?","Simple sugars give energy; polysaccharides store sugar and provide structure."],["Three examples of polysaccharides?","Glycogen, starch, cellulose."],["Three general functions of lipids?","Energy storage, membrane components, cell signalling."],["How are fatty acids stored?","As triacylglycerols (fats): glycerol plus three fatty acids."],["What does cholesterol give rise to?","Steroid hormones such as testosterone and estradiol."],["Saturated vs unsaturated fatty acid shape?","Saturated: straight chain. Unsaturated: kinked chain."],["Base found in DNA but not RNA, and vice versa?","Thymine in DNA; uracil in RNA."],["Sugar in DNA vs RNA?","Deoxyribose in DNA; ribose in RNA."],["Nucleoside vs nucleotide?","Nucleoside = base + sugar; nucleotide = base + sugar + phosphate."],["What is a codon?","A 3-letter word of mRNA that codes one amino acid (or stop)."],["What does c.597dup cause?","A duplication of base 597 that shifts the reading frame (frameshift)."],["What does p.His200SerfsTer25 mean?","Histidine 200 becomes serine, the frame shifts, and a stop codon appears 25 amino acids downstream."],["Four levels of protein structure?","Primary (sequence), secondary (helix/sheet), tertiary (3-D fold), quaternary (several chains)."],["Three protein functions with examples?","Enzymes (trypsin), hormones (insulin), structure (actin/myosin); also antibodies, transport (albumin), pumps (Na⁺/K⁺ ATPase)."],["How does an enzyme speed a reaction?","It lowers the activation energy; ΔG is unchanged."],["What is induced fit?","The enzyme changes shape slightly as the substrate binds."],["What happens to reaction rate as substrate rises?","It rises, then plateaus at Vmax when enzymes are saturated."],["Why was DNA isolated from white cells?","Red blood cells have no nucleus (no DNA)."],["Gene and protein defective in THMD2?","SLC19A3, thiamine transporter 2 (carries vitamin B1 into CNS cells)."],["Why does high-dose thiamine help THMD2?","More substrate increases transport through other thiamine transporters."],["How long from blood draw to diagnosis in the case?","About 16.5 hours (genome sequenced in just over 11 hours)."]]}
,
{id:"w2-homeo", title:"Homeostasis", who:"", y:3, mins:10,
big:"Homeostasis keeps the internal environment (blood, interstitial fluid, cells) steady whatever happens outside, and it depends on a lipid membrane that lets some things through freely, makes others use channels and carriers, and spends ATP to push the rest uphill.",
los:["Define and describe basic concepts of human physiology and how the body is organized","Describe homeostatic regulation and the difference between the internal and external environment","Describe body fluid composition and how substances and water cross the cell membrane","Explain the consequences of perturbation in homeostasis and factors leading to disease"],
secs:[
{t:"Physiology, organization and the internal environment", lo:[1,2], y:"H", h:`
<p class="why">"Internal vs external" is a favourite trick: the gut lumen, airways and urinary tract are technically outside the body.</p>
<p><b>Physiology</b> = the study of body systems and their normal function in maintaining life. The body is organized from small to large: <b>atom → molecule → organelle → cell → tissue → organ → organ system → organism</b>.</p>
<p><b>Homeostasis</b> = a <span class="k">dynamic process that keeps the internal environment steady regardless of changes in the external environment</span>. Think of a thermostat holding a room at 22.5° whatever the weather.</p>
<div class="cmp"><div><h5>Internal environment</h5><p><span class="k">Interstitial fluid, cells and blood</span> (plasma, interstitial fluid, intracellular fluid).</p></div>
<div><h5>External environment</h5><p>Any part of the body <span class="k">contiguous with the outside</span>: the lumen of the digestive tract, the airways of the respiratory system, the urinary tract.</p></div></div>
<p><b>Perturbation</b>: when a change outpaces the body's ability to correct it, the internal environment drifts and disease follows. The rest of this lecture is the machinery (membranes and transport) that homeostasis relies on.</p>
`},
{t:"The plasma membrane: a selective barrier", lo:[3], y:"H", h:`
<p class="why">What can cross the lipid bilayer by itself and what needs a protein decides how every drug, gas and ion moves.</p>
<p>The membrane is a <b>phospholipid bilayer</b>: hydrophilic heads (phosphate, glycerol; "love of water") face the watery fluid on each side; hydrophobic fatty acid tails ("fear of water") form a fatty core.</p>
<div class="cmp"><div><h5>Pass the fatty core</h5><p>Lipid-like and <span class="k">non-polar</span> (uncharged) molecules: <b>O₂, CO₂, steroid hormones</b>.</p></div>
<div><h5>Blocked by the core</h5><p><span class="k">Polar</span>/charged, water-loving molecules: <b>Na⁺, Cl⁻, K⁺, glucose, urea</b>. These need channels or carriers.</p></div></div>
<p><b>Membrane proteins and lipids (fluid mosaic):</b></p>
<ul><li><b>Cell-identity markers</b> (glycoproteins): self vs foreign, and tissue type.</li>
<li><b>Receptors</b> for chemical messengers (neurotransmitters, hormones).</li>
<li><b>Enzymes</b>: e.g. maltase breaks maltose to glucose.</li>
<li><b>Channels</b>: action potentials, muscle contraction, cell-to-cell signalling. <b>Gated channels</b> open to a chemical, a voltage or a mechanical stimulus.</li>
<li><b>Structural</b> proteins hold cell shape (linked to the cytoskeleton).</li>
<li><b>Cholesterol</b> keeps the membrane flexible as temperature changes.</li></ul>
`},
{t:"Passive transport: diffusion and what sets its rate", lo:[3,4], y:"H", h:`
<p class="why">The rate factors explain real disease: emphysema destroys alveolar surface area, so less O₂ diffuses into the blood.</p>
<p><b>Diffusion</b> = net movement down a concentration gradient until evenly spread; no ATP.</p>
<ul><li><b>Simple diffusion</b>: <span class="k">small non-polar molecules</span> straight through the bilayer; small ions through <b>channel proteins</b>.</li>
<li><b>Facilitated diffusion</b>: polar molecules (sugars, amino acids) bind a <span class="k">carrier protein</span> that changes shape to release them on the other side.</li></ul>
<table class="tbl"><tr><th>Factor</th><th>Effect on net flux</th></tr>
<tr><td>Concentration gradient</td><td>Bigger difference → more flux</td></tr>
<tr><td>Electrical gradient</td><td>Charge difference across the membrane pushes or pulls ions</td></tr>
<tr><td>Lipid solubility</td><td>Higher → more flux</td></tr>
<tr><td>Molecular size</td><td>Smaller → faster</td></tr>
<tr><td>Membrane surface area</td><td>Greater → more flux</td></tr>
<tr><td>Composition of the lipid layer</td><td>Matches the cell's function</td></tr></table>
<p><b>Channels</b>: pore diameter and charge set <b>which</b> ions pass (selectivity); the <b>electrochemical gradient</b> sets <b>how fast</b>.</p>
<p><b>Carrier-mediated transport</b> is <span class="k">slower, prone to competition, and limited by saturation</span>.</p>
<div class="case"><b>Clinical application:</b> in <b>emphysema</b> the alveolar walls are destroyed into fewer, larger air spaces. Less membrane surface area means less O₂ (and CO₂) diffusion between alveolus and capillary.</div>
`},
{t:"Active transport and the carriers", lo:[3], y:"H", h:`
<p class="why">The Na⁺/K⁺ pump builds the gradient that drives secondary transport in the kidney and gut, so pump failure ripples through many systems.</p>
<p><b>Active transport</b> uses energy (<span class="k">ATP</span>) to move a substance <span class="k">against its concentration gradient</span>, like bailing water out of a boat.</p>
<table class="tbl"><tr><th>Carrier type</th><th>Moves</th><th>Slide example</th></tr>
<tr><td><b>Uniport</b></td><td>One kind of substrate</td><td>Glucose (GLUT)</td></tr>
<tr><td><b>Symport</b> (cotransporter)</td><td>Two or more substrates, <span class="k">same direction</span></td><td>Na⁺ with glucose (SGLT)</td></tr>
<tr><td><b>Antiport</b> (cotransporter)</td><td>Substrates in <span class="k">opposite directions</span></td><td>Na⁺/K⁺-ATPase</td></tr></table>
<p><b>Na⁺/K⁺ pump cycle:</b> 3 Na⁺ bind from inside → ATP phosphorylates the pump → shape change releases Na⁺ outside → K⁺ binds from outside → phosphate released → pump returns to its shape and releases K⁺ inside.</p>
<p><b>Secondary active transport</b> uses the Na⁺ gradient made by the Na⁺/K⁺-ATPase instead of ATP directly:</p>
<ul><li><b>Proximal tubule</b>: apical <b>SGLT</b> carries Na⁺ and glucose into the cell (symport); basolateral Na⁺/K⁺-ATPase pumps Na⁺ out; glucose leaves to the blood by <b>GLUT</b> (facilitated).</li>
<li><b>Distal convoluted tubule</b>: apical <b>NCC</b> (Na⁺-Cl⁻ symport); basolateral <b>Ca²⁺/Na⁺ exchanger</b> (antiport); Ca²⁺ entry is boosted by PTH.</li></ul>
<p class="small">The pump moves 3 Na⁺ out and 2 K⁺ in per ATP (standard numbers; the slide shows the cycle without counts).</p>
`},
{t:"Osmosis and body fluid composition", lo:[3,4], y:"H", h:`
<p class="why">Water follows solute: this one idea explains cell swelling and shrinking and why ECF osmolarity is tightly guarded.</p>
<p><b>Osmosis</b> = net movement of <b>water</b> across a selectively permeable membrane, driven by a difference in solute concentration. <span class="k">High solute = low water concentration</span>, so water moves toward the side with more solute.</p>
<p>The body is in <b>osmotic equilibrium</b>: <span class="k">ECF osmolarity ≈ 290 mOsM</span>, matched inside cells.</p>
<table class="tbl"><tr><th>Ion</th><th>Mostly</th></tr>
<tr><td>Na⁺, Cl⁻, Ca²⁺</td><td><span class="k">Outside</span> the cell (ECF)</td></tr>
<tr><td>K⁺</td><td><span class="k">Inside</span> the cell (leaks outward)</td></tr></table>
<p>The inside face of the membrane is <b>negative</b> relative to the outside, the electrical gradient that drives ions along with their concentration gradients.</p>
<p class="small">The slide labels calcium "Ca⁺"; it is Ca²⁺.</p>
`}
],
rr:["Physiology = normal function of body systems. Organization: atom → molecule → organelle → cell → tissue → organ → system → organism.","Homeostasis = dynamic maintenance of the internal environment despite external change (thermostat).","Internal environment = blood, interstitial fluid, cells. External = anything contiguous with the outside (gut lumen, airways, urinary tract).","Bilayer passes non-polar molecules (O₂, CO₂, steroids); blocks polar/charged (Na⁺, K⁺, Cl⁻, glucose, urea).","Membrane proteins: identity markers, receptors, enzymes, channels (chemical, voltage, mechanical gates), structure; cholesterol keeps flexibility.","Diffusion rate rises with gradient, lipid solubility, surface area; falls with size. Emphysema = less surface area.","Carrier transport: slower, competition, saturation.","Uniport (GLUT), symport (SGLT: Na⁺ + glucose), antiport (Na⁺/K⁺-ATPase). Secondary active uses the Na⁺ gradient.","Osmosis: water moves toward higher solute. ECF ≈ 290 mOsM. Na⁺/Cl⁻/Ca²⁺ outside, K⁺ inside; inside negative."],
cards:[["Define physiology.","The study of body systems and their normal function in maintaining life."],["Define homeostasis.","A dynamic process that maintains the internal environment regardless of changes in the external environment."],["What makes up the internal environment?","Blood (plasma), interstitial fluid and cells (intracellular fluid)."],["Is the lumen of the gut internal or external environment?","External: it is contiguous with the outside."],["Order of organization from small to large?","Atom, molecule, organelle, cell, tissue, organ, organ system, organism."],["Which molecules pass the lipid bilayer directly?","Non-polar, lipid-soluble ones: O₂, CO₂, steroid hormones."],["Which molecules are blocked by the hydrophobic core?","Polar/charged ones: Na⁺, Cl⁻, K⁺, glucose, urea."],["Three ways a channel can be gated?","Chemically (ligand), voltage, mechanically."],["Role of cholesterol in the membrane?","Keeps the membrane flexible as temperature varies."],["Simple vs facilitated diffusion?","Simple: through the bilayer or a channel. Facilitated: via a carrier protein that changes shape. Both down the gradient, no ATP."],["Factors that increase diffusion rate?","Larger concentration gradient, higher lipid solubility, smaller molecule, greater surface area (plus electrical gradient)."],["Why does emphysema impair gas exchange?","Destroyed alveolar walls reduce membrane surface area for diffusion."],["Three characteristics of carrier-mediated transport?","Slower, prone to competition, limited by saturation."],["What determines a channel's selectivity vs its rate?","Selectivity: pore diameter and charge. Rate: electrochemical gradient."],["Define active transport.","Moving a substance against its gradient using energy (ATP)."],["Uniport, symport, antiport: one example each.","Uniport: GLUT (glucose). Symport: SGLT (Na⁺ + glucose). Antiport: Na⁺/K⁺-ATPase."],["What is secondary active transport?","Transport powered by the Na⁺ gradient that the Na⁺/K⁺-ATPase creates (e.g. SGLT, NCC, Na⁺/Ca²⁺ exchanger)."],["How does glucose leave a proximal tubule cell into blood?","Through basolateral GLUT (facilitated diffusion)."],["Define osmosis.","Net movement of water across a selectively permeable membrane driven by a solute concentration difference."],["Normal ECF osmolarity?","About 290 mOsM."],["Which ions are high outside vs inside the cell?","Outside: Na⁺, Cl⁻, Ca²⁺. Inside: K⁺."],["Which side of the membrane is negative at rest?","The inside."]]}
]},
{name:"2 · The four basic tissues", lectures:[
{id:"w2-epith", title:"Histology of Cells and Epithelia", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"A cell's shape, organelles and surface are built for its job, and epithelial cells are tied together by four junctions (tight, adherens, desmosome, gap) into sheets that are named by layers and top-cell shape.",
los:["Describe the general organization of a cell and how its compartmentalization is related to function","Using examples, explain how cell structure is customized for specific functions in tissues","Describe the four basic types of junctional complexes found between epithelial cells","Explain how epithelia are characterized and named","List at least four types of epithelia, and name their main functions"],
secs:[
{t:"Seeing tissue: H&E and microscopy", lo:[1], y:"H", h:`
<p class="why">Every histology image this week is H&E; knowing what is blue and what is pink lets you read any slide.</p>
<ol class="steps"><li>Embed tissue in <b>paraffin</b> (or quick-freeze) and cut thin sections.</li>
<li><b>Hematoxylin</b> = a <span class="k">basic</span> stain that colours <span class="k">acids blue</span> (DNA, so nuclei).</li>
<li><b>Eosin</b> = an <span class="k">acidic</span> stain that colours <span class="k">bases pink</span> (cytoplasmic proteins).</li>
<li>View by light microscopy.</li></ol>
<div class="cmp"><div><h5>Light microscopy</h5><p>Quick, routine, enough for most diagnosis. Resolution about 0.2 µm.</p></div>
<div><h5>Electron microscopy</h5><p>Slow, specialized, mainly research. Much finer resolution. Used clinically to diagnose <span class="k">kidney pathologies</span>.</p></div></div>
<p class="small">The slide gives resolutions as "0.2 mm" (light) and "0.001 mm" (EM). Light microscopy actually resolves about 0.2 µm, and EM about 1 nm (0.001 µm); the units on the slide are off by a factor of 1000.</p>
`},
{t:"Organelles and compartments", lo:[1], y:"H", h:`
<p class="why">Compartments let a cell run incompatible jobs side by side; how much of each organelle a cell has tells you what it does.</p>
<table class="tbl"><tr><th>Compartment</th><th>Job</th></tr>
<tr><td>Nucleus, nucleolus</td><td>DNA; the nucleolus makes ribosomes</td></tr>
<tr><td>Rough ER (with ribosomes)</td><td>Makes proteins for secretion and membranes</td></tr>
<tr><td>Smooth ER</td><td>Lipid synthesis, detoxification, Ca²⁺ storage</td></tr>
<tr><td>Golgi apparatus</td><td>Modifies, sorts and packages proteins into vesicles</td></tr>
<tr><td>Mitochondria</td><td>ATP production</td></tr>
<tr><td>Lysosomes</td><td>Digestion of material</td></tr>
<tr><td>Cytoskeleton</td><td>Microfilaments (actin), intermediate filaments, microtubules (centrioles)</td></tr></table>
<p>The <b>plasma membrane</b> is a lipid bilayer with cholesterol, integral proteins (spanning it) and peripheral proteins, coated outside by a carbohydrate <b>glycocalyx</b>.</p>
<div class="case"><b>Liver cell (EM):</b> cytoplasm packed with stacked <b>rough ER</b> and many mitochondria, a sign of a cell that makes and secretes large amounts of protein.</div>
<p class="small">The slides label the organelles; the jobs in the table are the standard ones, added for clarity.</p>
`},
{t:"Structure fits function: specialized cells", lo:[2], y:"H", h:`
<p class="why">The examples show the three things a cell can customize: its overall shape, its organelles and its membrane surface.</p>
<table class="tbl"><tr><th>Cell</th><th>Specialization</th><th>Why</th></tr>
<tr><td><b>Rod photoreceptor</b></td><td>Outer segment of stacked membrane discs joined by a connecting cilium to the inner segment</td><td>Huge membrane area to hold light-sensing protein</td></tr>
<tr><td><b>Intestinal absorptive cell</b></td><td><span class="k">Microvilli</span> forming a brush border. Each has a core of <b>F-actin</b> cross-linked by <b>villin and fimbrin</b>, tied to the membrane by myosin-I and calmodulin, rooted in the terminal web</td><td>Multiplies surface area for absorption</td></tr>
<tr><td><b>Ciliated cell</b></td><td><span class="k">Cilia</span>: axoneme of microtubules in a <b>9+2</b> pattern with <b>dynein arms</b>, anchored in a <b>basal body</b> (9 triplets)</td><td>Motility (move fluid/mucus) or sensing</td></tr></table>
<p class="mn">Microvilli = actin, for absorption. Cilia = microtubules, for movement.</p>
`},
{t:"The four junctions (plus the hemidesmosome)", lo:[3], y:"H", h:`
<p class="why">Junction questions are matching questions: know each junction's protein, the filament it links to, and its job.</p>
<p>From apical to basal along the lateral membrane: <b>tight junction → adherens junction → desmosome → gap junction</b>. <span class="k">3 structural, 1 communication</span>. Adherens junctions and desmosomes are together called <b>anchoring junctions</b>.</p>
<table class="tbl"><tr><th>Junction</th><th>Proteins / filament</th><th>Job</th></tr>
<tr><td><b>Tight junction</b></td><td>Claudins, occludin, JAMs, linked via ZO-1/2/3 to actin</td><td><span class="k">Barrier</span> (seals the gap between cells); <span class="k">fence</span> that keeps apical and basolateral domains separate (polarity); signalling</td></tr>
<tr><td><b>Adherens junction</b></td><td><span class="k">Cadherins</span>; a belt of <b>actin</b> bundles</td><td>Cell–cell adhesion</td></tr>
<tr><td><b>Desmosome</b></td><td>Cadherins + dense cytoplasmic plaque; <span class="k">intermediate filaments</span></td><td>Strong "snap-like" spot adhesion; plentiful where tissue is stretched (e.g. skin)</td></tr>
<tr><td><b>Gap junction</b></td><td><span class="k">Connexins</span> form channels between cells</td><td>Direct communication: ions, amino acids, glucose, microRNAs, second messengers (ATP, IP3, cAMP)</td></tr>
<tr><td><b>Hemidesmosome</b></td><td>Intermediate filaments to the basement membrane</td><td><span class="k">Cell–matrix</span> adhesion</td></tr></table>
<p><b>Connexins:</b> a family of about 21 (named by mass: Cx26, Cx32, Cx43...). Most cells make at least 2. Connexins assemble into a <b>connexon</b> (hemichannel), which can open to the outside; two connexons from neighbouring cells dock to form an intercellular channel. Mixing connexins (homomeric/heteromeric, homotypic/heterotypic) increases channel diversity.</p>
`},
{t:"What makes an epithelium, and how it's named", lo:[4], y:"H", h:`
<p class="why">Naming an epithelium on a micrograph takes two looks: count the layers, then look at the shape of the top cells.</p>
<p><b>Four basic tissues:</b> epithelial (lines surfaces, ducts, glands), muscle (contractile), connective (underlies and supports), nervous (transmits signals).</p>
<p>Epithelia and their cells: <span class="k">avascular</span>, <span class="k">polarized</span> (apical vs basolateral surfaces), and form a <span class="k">selective barrier</span>. They sit on a <b>basal lamina</b>, below which the <b>lamina propria</b> (connective tissue) carries the capillaries that feed them.</p>
<table class="tbl"><tr><th>Look at</th><th>Term</th></tr>
<tr><td>Layers</td><td>One layer = <b>simple</b>; more than one = <b>stratified</b></td></tr>
<tr><td>Shape of surface cells (judge by nucleus)</td><td>Flat nucleus = <b>squamous</b>; round = <b>cuboidal</b>; tall = <b>columnar</b></td></tr>
<tr><td>Surface specializations</td><td>Cilia, microvilli, goblet (mucus) cells, keratin</td></tr></table>
<p class="small">A stratified epithelium is named by its <b>top</b> layer: skin's basal cells are cuboidal, but it is stratified squamous.</p>
`},
{t:"Types of epithelia and their jobs", lo:[5], y:"H", h:`
<p class="why">The objective asks you to list at least four types and their main functions; tie each to where it lives.</p>
<table class="tbl"><tr><th>Type</th><th>Main function</th><th>Typical example</th></tr>
<tr><td>Simple squamous</td><td>Fast diffusion and filtration</td><td>Alveoli, vessel lining (endothelium)</td></tr>
<tr><td>Simple cuboidal</td><td>Secretion and absorption</td><td>Kidney tubules, gland ducts</td></tr>
<tr><td>Simple columnar</td><td>Absorption and secretion (microvilli, goblet cells)</td><td>Intestine</td></tr>
<tr><td>Stratified squamous</td><td>Protection from abrasion; <b>keratinized</b> also resists drying</td><td>Skin (keratinized); mouth, esophagus (non-keratinized)</td></tr>
<tr><td>Pseudostratified (ciliated)</td><td>Moves mucus; all cells touch the basal lamina but nuclei sit at different heights</td><td>Airways</td></tr>
<tr><td>Transitional</td><td>Stretches</td><td>Bladder, ureters</td></tr></table>
<div class="case"><b>Thin skin (H&E):</b> keratinized stratified squamous epithelium. From the surface down: stratum corneum, stratum granulosum, stratum spinosum, stratum basale, then the dermis.</div>
<p class="small">The slides list the six types and send you to videos for their functions; the functions and examples here are the standard ones.</p>
`}
],
rr:["Hematoxylin (basic) stains acids blue (nuclei); eosin (acidic) stains bases pink (cytoplasm).","Light microscopy: routine diagnosis. EM: research and kidney biopsies. (Slide resolution units are off: 0.2 µm, not mm.)","Liver EM: packed rough ER and mitochondria = protein factory.","Microvilli (actin core, villin, fimbrin) = brush border for absorption; cilia (9+2 microtubules, dynein, basal body) = motility or sensing.","Apical to basal: tight → adherens → desmosome → gap. 3 structural, 1 communication.","Tight: claudins/occludin, barrier + fence (polarity). Adherens: cadherins + actin. Desmosome: cadherins + intermediate filaments. Gap: connexins. Hemidesmosome: cell to basement membrane.","Epithelia: avascular, polarized, selective barrier, on a basal lamina.","Name = layers (simple/stratified) + top-cell shape (squamous/cuboidal/columnar).","Six types: simple squamous, simple cuboidal, simple columnar, stratified squamous (keratinized or not), pseudostratified, transitional."],
cards:[["What does hematoxylin stain, and what colour?","Acidic structures (DNA, nuclei) blue; it is a basic stain."],["What does eosin stain, and what colour?","Basic structures (cytoplasmic proteins) pink; it is an acidic stain."],["Clinical use of electron microscopy mentioned on the slides?","Diagnosing kidney pathologies."],["What dominates the cytoplasm of a liver cell on EM?","Stacked rough ER and mitochondria."],["What is the glycocalyx?","The carbohydrate coat on the outer surface of the plasma membrane."],["Core of a microvillus?","A bundle of F-actin cross-linked by villin and fimbrin, linked to the membrane by myosin-I/calmodulin, rooted in the terminal web."],["Microtubule pattern of a cilium's axoneme vs basal body?","Axoneme 9+2 doublets with dynein arms; basal body 9 triplets."],["How is a rod photoreceptor specialized?","Outer segment of stacked membrane discs connected by a cilium to the inner segment."],["Order of junctions from apical to basal?","Tight junction, adherens junction, desmosome, gap junction."],["Which junctions are 'anchoring junctions'?","Adherens junctions and desmosomes."],["Which junction establishes apical/basolateral polarity?","Tight junction (fence function)."],["Proteins of the tight junction?","Claudins, occludin, JAMs, linked to ZO-1/2/3 and actin."],["Which junction links to intermediate filaments with snap-like plaques between cells?","Desmosome."],["Which junction uses cadherins and an actin belt?","Adherens junction."],["What attaches intermediate filaments to the basement membrane?","Hemidesmosome."],["Which junction is built from connexins and what passes through?","Gap junction: ions, amino acids, glucose, microRNAs, second messengers (ATP, IP3, cAMP)."],["What is a connexon?","A hemichannel made of connexins; two docked connexons form a gap junction channel."],["How many connexins do most cells make?","At least 2."],["Three features of all epithelia?","Avascular, polarized (apical/basolateral), selective barrier."],["How are epithelia named?","By number of layers (simple vs stratified) and shape of the surface cells (squamous, cuboidal, columnar)."],["Six types of epithelia on the slides?","Simple squamous, simple cuboidal, simple columnar, stratified squamous, pseudostratified, transitional."],["Epithelium of skin?","Keratinized stratified squamous."],["Layers of thin skin from surface down?","Stratum corneum, granulosum, spinosum, basale, then dermis."],["Four basic tissues?","Epithelial, muscle, connective, nervous."]]}
,
{id:"w2-ct", title:"Histology of Connective Tissue", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"Connective tissue is cells (mostly fibroblasts) sitting in matrix they make (collagen and elastic fibres plus a gel of ground substance); the fibres' type and arrangement decide its strength, and faults in making them cause scurvy-like weakness, Ehlers-Danlos and Marfan syndrome.",
los:["Describe the general classification of connective tissue (CT)","Name the components and functions of CT in terms of cells and extracellular matrix","Recognize different types of CT in histological slides and give examples of common locations","Distinguish the properties/characteristics of white and brown adipose tissue","Explain two pathological conditions caused by CT abnormalities"],
secs:[
{t:"What connective tissue does and how it's classified", lo:[1], y:"H", h:`
<p class="why">The classification tree is the map for this lecture and the next (cartilage and bone are specialized CT).</p>
<div class="case">A teenage hockey player is hit into the boards, hears a "pop", and has knee pain and no strength. No fracture: he has torn his <b>anterior cruciate ligament (ACL)</b>.</div>
<p>Connective tissue is a <b>glue</b> (joins and supports tissues and organs), a <b>sponge</b> (absorbs fluid, mediates exchange of nutrients and wastes between tissues and blood) and a <b>storehouse</b> (fat for energy and insulation).</p>
<ul class="tree"><li><b>Embryonic CT</b>: mesenchyme</li>
<li><b>CT proper</b>: loose; dense (irregular, regular); reticular</li>
<li><b>Specialized CT</b>: adipose tissue; cartilage and bone (next module); hematopoietic tissue (later)</li></ul>
`},
{t:"Cells, fibres and ground substance", lo:[2], y:"H", h:`
<p class="why">Every CT type is just a different mix of the same three ingredients; know them and you can describe any CT.</p>
<p>CT = <b>cells</b> + <b>extracellular matrix</b> (fibres + non-fibre component, called ground substance).</p>
<p><b>Cells:</b> a pluripotent <b>mesenchymal cell</b> gives rise to fibroblasts (CT), chondroblasts (cartilage), osteoblasts (bone), adipocytes (fat) and muscle cells. Fibroblasts make both collagen and elastin.</p>
<table class="tbl"><tr><th>Fibre</th><th>Key facts</th></tr>
<tr><td><b>Collagen</b></td><td><span class="k">28 types</span>; <span class="k">25–30% of all human protein</span>. Builds up from microfibrils (1–20 nm) → fibrils (20–90 nm) → fibres → bundles. Strength along the fibre direction.</td></tr>
<tr><td><b>Elastic fibres</b></td><td>An elastin core wrapped in <b>fibrillin</b> microfibrils; stretch <span class="k">up to 150%</span> and recoil. Loose CT, blood vessel walls (aorta), vocal cords.</td></tr>
<tr><td><b>Reticular fibres</b></td><td>Type III collagen, a fine mesh (stains black with silver).</td></tr></table>
<p><b>Ground substance:</b> a semifluid gel of <b>glycoproteins</b> (fibronectin, laminin) and <b>proteoglycans</b> (a core protein bristling with glycosaminoglycans, attached to <b>hyaluronan</b> by link proteins). It lets water, nutrients, wastes and gases diffuse.</p>
`},
{t:"Making collagen and elastin", lo:[2,5], y:"H", h:`
<p class="why">Each synthesis step is a place a disease can strike: vitamin C at hydroxylation, enzyme defects in Ehlers-Danlos.</p>
<ol class="steps"><li>RER makes <b>pre-procollagen</b>; <span class="k">hydroxylation of proline and lysine needs vitamin C</span> to activate the hydroxylases.</li>
<li>Procollagen (a triple helix) is packed into secretory vesicles.</li>
<li>Procollagen is secreted.</li>
<li><b>Procollagen peptidase</b> cuts off the non-helical ends, giving <b>tropocollagen</b> ("collagen").</li>
<li>Molecules self-assemble in a staggered array into a <b>fibril</b>; <b>lysyl oxidase</b> cross-links lysines for strength.</li></ol>
<p><b>Elastin</b>: RER makes <b>proelastin</b>, <b>fibrillin</b> and <b>MAGP</b> (microfibril-associated glycoprotein) → all three are secreted → co-assemble into immature elastic fibres → bundle and cross-link into mature fibres.</p>
<p class="small">Without vitamin C, collagen can't be properly hydroxylated and cross-linked, so it is weak (scurvy). The slide's "Pepidase" means procollagen peptidase.</p>
`},
{t:"When connective tissue goes wrong", lo:[5], y:"H", h:`
<p class="why">The objective asks you to explain two CT diseases; link each to the fibre and the step that fails.</p>
<table class="tbl"><tr><th>Condition</th><th>What's wrong</th><th>What you see</th></tr>
<tr><td><b>Scleroderma</b></td><td>Autoimmune; <span class="k">excess collagen</span></td><td>Tight, shiny, thickened skin; dermis packed with dense collagen</td></tr>
<tr><td><b>Ehlers-Danlos syndrome</b></td><td>Mis- and poorly aligned collagen fibrils, e.g. a defect in <span class="k">lysyl hydroxylase</span> or <span class="k">procollagen peptidase</span> (collagen genes can also be involved)</td><td>Hypermobile joints, hyperelastic skin</td></tr>
<tr><td><b>Marfan syndrome</b></td><td>Mutation in <span class="k">fibrillin-1 (FBN1)</span>: loss of elastic fibre organization; secondary effects through TGF-β binding</td><td>Cardiovascular (aorta with fragmented, disorganized elastic laminae) and skeletal problems</td></tr></table>
<p class="mn">Marfan = fibrillin (elastic). EDS = collagen processing. Scleroderma = too much collagen.</p>
`},
{t:"Types of CT proper under the microscope", lo:[3], y:"H", h:`
<p class="why">On a slide, ask: how many cells, how much fibre, and are the fibres parallel? That separates every type below.</p>
<table class="tbl"><tr><th>Type</th><th>Cells</th><th>Fibres</th><th>Ground substance</th><th>Where</th></tr>
<tr><td><b>Embryonic (mesenchyme)</b></td><td>Many undifferentiated stellate stem cells</td><td>Few</td><td>Abundant gel (spreads morphogens)</td><td>Throughout the embryo</td></tr>
<tr><td><b>Loose</b></td><td>Fibroblasts, macrophages, leukocytes, mast cells, plasma cells</td><td>Type I collagen, elastic, reticular (type III), loosely arranged</td><td>Abundant (GAGs, hyaluronan, proteoglycans, glycoproteins)</td><td><span class="k">Under epithelia</span>; carries vessels and nerves</td></tr>
<tr><td><b>Dense irregular</b></td><td>Fibroblasts</td><td>Type I and III collagen woven into a mat</td><td>Less</td><td><span class="k">Reticular dermis, organ capsules</span>; resilient, protective</td></tr>
<tr><td><b>Dense regular</b></td><td>Few fibroblasts <span class="k">in rows</span></td><td>Mostly type I collagen, <span class="k">parallel</span></td><td>Low</td><td><span class="k">Tendons, ligaments</span>, joint capsules; high stress resistance</td></tr>
<tr><td><b>Reticular</b></td><td>Reticular cells wrap type III bundles</td><td>Type III collagen mesh</td><td>Low</td><td>Hematopoietic tissue: <span class="k">marrow, lymph nodes, spleen</span></td></tr></table>
<div class="case"><b>Back to the ACL:</b> a ligament is dense regular CT, collagen-rich with <b>few cells</b> and no stem cells to lay down new collagen, so it can't repair itself unless the tear is mild. Treatment is surgery with a tendon graft, then physiotherapy; he'll likely miss the season.</div>
<p class="small">Dense CT is enriched in collagen, not elastic fibres; elastic-rich tissue is specialized (aorta, skin).</p>
`},
{t:"White vs brown fat", lo:[4], y:"H", h:`
<p class="why">A direct objective: the two fats look and behave differently, and brown fat is the newborn's heater.</p>
<div class="cmp"><div><h5>White adipose tissue</h5><ul><li><span class="k">Unilocular</span>: one big lipid droplet, nucleus squashed to the edge (looks empty on H&E)</li><li>20–25% of body weight</li><li><span class="k">Energy storage</span>, insulation</li></ul></div>
<div><h5>Brown adipose tissue</h5><ul><li><span class="k">Multilocular</span>: many small droplets, central round nucleus</li><li><span class="k">Abundant mitochondria</span></li><li>Newborns: <span class="k">2–5% of body weight</span></li><li><span class="k">Thermoregulation</span> (makes heat)</li></ul></div></div>
`}
],
rr:["CT = glue, sponge, storehouse. Embryonic (mesenchyme), CT proper (loose, dense irregular/regular, reticular), specialized (fat, cartilage, bone, blood-forming).","CT = cells + extracellular matrix (fibres + ground substance).","Collagen: 28 types, 25–30% of body protein; vitamin C needed to hydroxylate proline/lysine; lysyl oxidase cross-links.","Elastic fibres: elastin core + fibrillin microfibrils; stretch to 150%; aorta, vocal cords.","Ground substance: glycoproteins (fibronectin, laminin) + proteoglycans on hyaluronan.","Scleroderma = excess collagen; EDS = faulty collagen processing (lysyl hydroxylase, procollagen peptidase); Marfan = FBN1 fibrillin.","Loose: under epithelia. Dense irregular: dermis, capsules. Dense regular: tendons, ligaments. Reticular: marrow, nodes, spleen.","Ligaments are hypocellular dense regular CT, so tears don't heal well (ACL graft).","White fat: unilocular, storage, 20–25% of weight. Brown fat: multilocular, mitochondria-rich, heat, 2–5% in newborns."],
cards:[["Three general roles of connective tissue?","Glue (support), sponge (exchange of nutrients/wastes), storehouse (fat, insulation)."],["Three categories of CT?","Embryonic (mesenchyme), CT proper, specialized CT."],["Subtypes of CT proper?","Loose, dense irregular, dense regular, reticular."],["Two parts of the extracellular matrix?","Fibres and non-fibre ground substance."],["What does a mesenchymal cell give rise to?","Fibroblasts, chondroblasts, osteoblasts, adipocytes, muscle cells."],["How many collagen types, and what share of body protein?","28 types; 25–30% of all protein."],["Which vitamin is needed for collagen synthesis and why?","Vitamin C, to activate the hydroxylases for proline and lysine."],["Which enzyme removes procollagen's non-helical ends?","Procollagen peptidase."],["Which enzyme cross-links collagen?","Lysyl oxidase."],["Three components secreted to build elastic fibres?","Proelastin, fibrillin, MAGP."],["How far can elastic fibres stretch?","Up to 150%."],["Components of ground substance?","Glycoproteins (fibronectin, laminin) and proteoglycans (core protein + GAGs on hyaluronan)."],["Defect in Marfan syndrome?","Fibrillin-1 (FBN1) mutation: disorganized elastic fibres (aorta, skeleton), TGF-β effects."],["Two enzyme defects in Ehlers-Danlos on the slides?","Lysyl hydroxylase and procollagen peptidase."],["Signs of Ehlers-Danlos?","Joint hypermobility and skin hyperelasticity."],["What is scleroderma?","An autoimmune disease with excess collagen (thick, tight skin)."],["Where is loose CT found?","Under epithelia, carrying vessels and nerves."],["Where is dense irregular CT found?","Reticular dermis and most organ capsules."],["Where is dense regular CT found?","Tendons, ligaments, joint capsules."],["What collagen forms reticular fibres, and where are they?","Type III; marrow, lymph nodes, spleen."],["Why does a torn ACL not heal on its own?","Dense regular CT has few cells and no stem cells to lay down new collagen."],["Which CT type is rich in undifferentiated cells?","Embryonic CT (mesenchyme)."],["White vs brown adipocyte appearance?","White: unilocular (one droplet). Brown: multilocular, many mitochondria."],["Main function of brown fat, and how much in newborns?","Thermoregulation; 2–5% of body weight."],["Main function of white fat, and how much of body weight?","Energy storage and insulation; 20–25%."]]}
,
{id:"w2-bone", title:"Histology of Cartilage and Bone", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"Cartilage is avascular, water-rich matrix with chondrocytes in lacunae (hyaline, elastic, fibrocartilage); bone is mineralized matrix built in osteons, laid down by osteoblasts, sensed by osteocytes and eaten by osteoclasts in a constant remodeling balance.",
los:["List the 3 types of cartilage and describe the distinguishing features","Describe the structure and functions of osteoblasts, osteocytes and osteoclasts","Describe the organization of compact and spongy bone","Explain bone remodeling"],
secs:[
{t:"Cartilage: what it is and how it grows", lo:[1], y:"H", h:`
<p class="why">Cartilage has no blood supply, which explains why joint cartilage heals poorly and why osteoarthritis is so common.</p>
<p>Cartilage is an <span class="k">avascular, hydrated shock absorber</span> that also shapes and supports long-bone development.</p>
<table class="tbl"><tr><th>Hyaline cartilage (wet weight)</th><th>%</th></tr>
<tr><td>Water</td><td><span class="k">60–80%</span></td></tr><tr><td>Collagens (80% type II)</td><td>15%</td></tr><tr><td>Proteoglycans</td><td>9%</td></tr><tr><td>Glycoproteins</td><td>5%</td></tr><tr><td>Cells</td><td>3–5%</td></tr></table>
<ul><li><b>Perichondrium</b>: an outer fibrous layer (fibroblasts) and an inner <b>chondrogenic</b> layer whose chondroblasts secrete cartilage matrix.</li>
<li><b>Appositional growth</b>: new cartilage added at the surface from the perichondrium.</li>
<li><b>Interstitial growth</b>: chondrocytes divide <i>within</i> the cartilage, leaving <span class="k">isogenous groups (cell nests)</span> in a shared lacuna. The darker matrix right around a group is <b>territorial</b>; the paler matrix between groups is <b>interterritorial</b>.</li>
<li><b>Articular cartilage</b> (hyaline) <span class="k">lacks a perichondrium</span>, turns over slowly, is commonly injured, and wears in <b>osteoarthritis</b>.</li></ul>
<p class="small">The slide says the fibrous perichondrium's fibroblasts secrete "type II collagen"; the fibrous layer is usually described as making type I, with type II made by chondroblasts/chondrocytes. It also words appositional growth as "chondrocytes divide and add matrix"; appositional growth comes from perichondrial chondroblasts adding to the surface.</p>
`},
{t:"Three types of cartilage", lo:[1], y:"H", h:`
<p class="why">A classic table question: matrix, cell arrangement, location and function for each type.</p>
<table class="tbl"><tr><th></th><th>Matrix</th><th>Chondrocytes</th><th>Main locations</th><th>Function</th></tr>
<tr><td><b>Hyaline</b></td><td>Type II collagen</td><td>Isogenous groups</td><td>Trachea, bronchi, nose, ventral ends of ribs, articular ends, <span class="k">epiphyseal (growth) plates</span></td><td>Shape and flexibility; fetal model for bone; smooth joint surface</td></tr>
<tr><td><b>Elastic</b></td><td>Type II + <span class="k">elastin</span></td><td>Isogenous groups</td><td><span class="k">Epiglottis, larynx, pinna of the ear</span>, auditory canal and tube</td><td>Shape and elasticity</td></tr>
<tr><td><b>Fibrocartilage</b></td><td>Type <span class="k">I and II</span></td><td><span class="k">Parallel rows</span></td><td><span class="k">Intervertebral discs</span>, articular discs (knee, jaw), tendon insertions</td><td>Resists compression, cushions, tensile strength</td></tr></table>
<div class="case">In elderly people, parts of the hyaline tracheal rings can turn into bone.</div>
`},
{t:"Bone organization: compact and spongy", lo:[3], y:"H", h:`
<p class="why">The osteon is the unit you must draw and label; spongy bone is where the marrow lives.</p>
<p><b>Long bone:</b> epiphysis (with articular cartilage cap and epiphyseal line), metaphysis, diaphysis. Covered outside by <b>periosteum</b>, lined inside by <b>endosteum</b>; marrow fills the cavity.</p>
<div class="cmp"><div><h5>Compact (lamellar) bone</h5><ul><li>Built of <span class="k">osteons (Haversian systems)</span>: concentric lamellae around a <b>Haversian canal</b> carrying blood vessels</li><li>Collagen fibres alternate direction in successive lamellae (strength)</li><li>Osteocytes sit in lacunae between lamellae</li><li><span class="k">Volkmann's canals</span> connect osteons (and the periosteum) to each other</li><li>Also: outer and inner circumferential lamellae, interstitial lamellae (old osteon pieces), cement lines</li></ul></div>
<div><h5>Spongy (cancellous, trabecular) bone</h5><ul><li>A lattice of <b>trabeculae (spicules)</b></li><li>Lamellar but usually <span class="k">not Haversian</span></li><li>Spaces are continuous with the marrow cavity</li></ul></div></div>
<p><b>Periosteum</b>: an outer layer of collagen fibres and vessels (which enter Volkmann's canals) and an inner layer of osteoprogenitor cells. <b>Sharpey's fibres</b> anchor it into the bone. <b>Endosteum</b>: osteoprogenitor cells and reticular fibres; in adults these become osteoblasts when bone must be repaired, e.g. after a fracture.</p>
<div class="case">The hockey player in this module has a <b>broken femur</b>; repair depends on osteoprogenitor cells in the periosteum and endosteum turning into osteoblasts.</div>
`},
{t:"The bone cells", lo:[2], y:"H", h:`
<p class="why">"Which cell..." questions: origin, location and job for each of the four bone cells.</p>
<table class="tbl"><tr><th>Cell</th><th>Origin</th><th>Where</th><th>Job</th></tr>
<tr><td><b>Osteoprogenitor</b></td><td>Marrow-derived <span class="k">mesenchymal stem cell</span></td><td>Periosteum, endosteum</td><td>Becomes osteoblasts</td></tr>
<tr><td><b>Osteoblast</b></td><td>Osteoprogenitor</td><td>Lines bone (osteogenic layer)</td><td>Secretes matrix (<span class="k">osteoid</span>, "prebone") on demand; starts mineralization by secreting <span class="k">alkaline phosphatase</span> in matrix vesicles</td></tr>
<tr><td><b>Osteocyte</b></td><td>An <span class="k">osteoblast</span> walled in by its own matrix</td><td>Lacunae, linked by <b>canaliculi</b> (gap junctions between processes)</td><td>Maintains the mineralized matrix, nutrient transport; <span class="k">mechanosensor</span> that regulates osteoblasts and osteoclasts</td></tr>
<tr><td><b>Osteoclast</b></td><td>Fusion of <span class="k">monocytes/macrophages</span></td><td><span class="k">Howship's lacunae</span> (resorption bays) on the bone surface</td><td>Large, <b>multinucleated</b> (~30 nuclei), migratory; secretes acid and metalloproteinases to resorb bone (and cartilage); remodeling and Ca²⁺/phosphate balance</td></tr></table>
<p class="mn">Osteo<b>b</b>last <b>b</b>uilds; osteo<b>c</b>last <b>c</b>uts (and comes from blood monocytes, not from bone stem cells).</p>
`},
{t:"Bone remodeling", lo:[4], y:"H", h:`
<p class="why">Remodeling is a balance; tipping it either way is the basis of many bone diseases you'll meet later.</p>
<ol class="steps"><li><b>Resting</b>: bone surface covered by lining cells.</li>
<li><b>Osteoclast recruitment and activation.</b></li>
<li><b>Resorption</b>: osteoclasts dig a pit (Howship's lacuna).</li>
<li><b>Transition</b>: osteoclasts leave; osteoblasts are recruited and line the pit.</li>
<li><b>Matrix synthesis and formation</b>: osteoblasts fill the pit with new bone, then the surface rests again.</li></ol>
<p>Remodeling is <span class="k">a balance between osteoclast and osteoblast activity</span>; on a micrograph you can see osteoblasts on one trabecular surface and an osteoclast in its resorption bay on another.</p>
`},
{t:"How bone forms: two routes", lo:[1,4], y:"H", h:`
<p class="why">Achondroplasia shows the difference: only bones built on a cartilage template are short.</p>
<div class="cmp"><div><h5>Intramembranous ossification</h5><p><span class="k">Without</span> a cartilage template. Skull, maxilla, mandible, pelvis, clavicle, subperiosteal surface of long bones.</p></div>
<div><h5>Endochondral ossification</h5><p><span class="k">Replaces</span> a cartilage template. Length of long bones, vertebrae, pelvis, base of skull.</p></div></div>
<div class="case"><b>Achondroplasia:</b> cartilage does not form normally, so endochondral ossification fails and long bones are short; intramembranous ossification is normal, so the skull is of normal size.</div>
`}
],
rr:["Cartilage: avascular, 60–80% water, collagen 15% (80% type II), cells 3–5%.","Perichondrium: fibrous + chondrogenic layers. Appositional growth at the surface; interstitial growth → isogenous groups (cell nests).","Articular cartilage has no perichondrium, slow turnover → osteoarthritis.","Hyaline (type II; trachea, ribs, joints, growth plates); elastic (type II + elastin; ear, epiglottis, larynx); fibrocartilage (types I + II, rows; discs, tendon insertions).","Compact bone: osteons with Haversian canals, concentric lamellae, Volkmann's canals. Spongy bone: trabeculae, not Haversian, continuous with marrow.","Osteoblasts: secrete osteoid, alkaline phosphatase. Osteocytes: from osteoblasts, canaliculi with gap junctions, mechanosensors.","Osteoclasts: fused monocytes, multinucleated, Howship's lacunae, acid + metalloproteinases.","Remodeling cycle: resting → osteoclast resorption → transition → osteoblast formation.","Intramembranous (no template: skull, clavicle) vs endochondral (cartilage template: long bone length). Achondroplasia hits endochondral only."],
cards:[["What makes up most of hyaline cartilage by wet weight?","Water, 60–80%."],["Main collagen of hyaline and elastic cartilage?","Type II."],["Collagen types in fibrocartilage?","Types I and II."],["Where is elastic cartilage found?","Epiglottis, larynx, pinna of the ear, auditory canal and tube."],["Where is fibrocartilage found?","Intervertebral discs, articular discs (knee, jaw), tendon insertions."],["How are chondrocytes arranged in fibrocartilage vs hyaline?","Fibrocartilage: parallel rows. Hyaline: isogenous groups."],["What are isogenous groups?","Clusters of chondrocytes from interstitial division sharing a lacuna (cell nests)."],["Appositional vs interstitial cartilage growth?","Appositional: added at the surface from the perichondrium. Interstitial: chondrocytes divide within the cartilage."],["Which cartilage lacks a perichondrium?","Articular (hyaline) cartilage."],["What is an osteon?","Concentric bone lamellae around a Haversian canal carrying vessels (Haversian system)."],["What do Volkmann's canals do?","Connect osteons (and periosteal vessels) to each other."],["Is spongy bone Haversian?","No: lamellar but usually not Haversian; its spaces join the marrow cavity."],["Origin of osteoprogenitor cells?","Bone-marrow-derived mesenchymal stem cells."],["What do osteoblasts secrete?","Osteoid (bone matrix) and alkaline phosphatase in matrix vesicles to start mineralization."],["Origin of osteocytes?","Osteoblasts that become enclosed in bone matrix."],["How do osteocytes communicate?","Through processes in canaliculi joined by gap junctions."],["Key sensing role of osteocytes?","Mechanosensory: regulate osteoblast and osteoclast activity."],["Origin of osteoclasts?","Fusion of peripheral blood monocytes/macrophages."],["Where are osteoclasts found?","In Howship's lacunae (resorption bays)."],["How do osteoclasts resorb bone?","By secreting acid and metalloproteinases."],["Bone remodeling is a balance between?","Osteoclast resorption and osteoblast formation."],["Which bones form by intramembranous ossification?","Skull, maxilla, mandible, pelvis, clavicle, subperiosteal surfaces of long bones."],["Why is the skull normal-sized in achondroplasia?","It forms by intramembranous ossification, which is normal; only endochondral ossification fails."],["Which cells repair bone after a fracture?","Osteoprogenitor cells of the periosteum and endosteum becoming osteoblasts."]]}
,
{id:"w2-muscle", title:"Histology of Muscle Tissue", who:"Dr. Dale W. Laird", y:3, mins:11,
big:"Skeletal, cardiac and smooth muscle share actin and myosin but differ in striations, nuclei, junctions and how the signal reaches the inside: skeletal fibres use triads, cardiac cells are coupled by intercalated discs, and smooth muscle uses dense bodies and caveolae.",
los:["Compare the histological features of the 3 muscle tissue types","Describe the organization of the conducting system used in muscle contraction","Explain the morphological and molecular basis of the cross-striations seen in skeletal muscle fibers","List the components of an intercalated disc and name their functions","Describe the similarities and differences between smooth, cardiac and skeletal muscle contraction"],
secs:[
{t:"Three muscle types at a glance", lo:[1,5], y:"H", h:`
<p class="why">The micrograph question is always "which muscle is this?": look at striations, nucleus position and branching.</p>
<div class="case">A teenage hockey player is hit into the boards: intense upper leg pain, no fracture, tendon, ligament or nerve injury. He has <b>torn his right hamstring</b>.</div>
<table class="tbl"><tr><th></th><th>Skeletal</th><th>Cardiac</th><th>Smooth</th></tr>
<tr><td>Striated?</td><td>Yes</td><td>Yes</td><td><span class="k">No</span></td></tr>
<tr><td>Cells</td><td>Long multinucleated syncytium</td><td><span class="k">Branching</span> cells</td><td>Spindle-shaped</td></tr>
<tr><td>Nuclei</td><td>Many, <span class="k">peripheral</span></td><td>One, <span class="k">central</span></td><td>One, central, cigar-shaped</td></tr>
<tr><td>Where</td><td>Attaches to bone</td><td>Only in the heart</td><td>Soft tissues, vessels, gut, airways, gland ducts</td></tr>
<tr><td>Control</td><td>Voluntary</td><td>Involuntary</td><td>Involuntary (autonomic)</td></tr>
<tr><td>Activity</td><td>Strong, quick, discontinuous</td><td>Strong, quick, continuous</td><td>Weak, slow</td></tr>
<tr><td>Gap junctions</td><td><span class="k">No</span></td><td>Yes</td><td>Yes (visceral type)</td></tr>
<tr><td>Conducting system</td><td>T-tubules + SR in triads</td><td>Wider T-tubules at Z line; diads</td><td>No T-tubules; caveolae</td></tr></table>
`},
{t:"Skeletal muscle: from whole muscle to myofibril", lo:[1], y:"H", h:`
<p class="why">The wrapping layers carry the vessels and nerves; the fibre types explain why postural muscles resist fatigue.</p>
<p>Muscle (wrapped in <b>epimysium</b>) → <b>fascicles</b> (wrapped in <b>perimysium</b>, which carries blood vessels) → <b>muscle fibres</b> = cells (wrapped in <b>endomysium</b>) → <b>myofibrils</b>.</p>
<ul><li>A fibre is a <span class="k">multinucleated syncytium</span> that can span the whole muscle length; nuclei sit at the periphery.</li>
<li>Voluntary. Can be repaired by <span class="k">satellite cells</span> at the fibre edge.</li></ul>
<table class="tbl"><tr><th>Fibre type</th><th>Features</th><th>Example</th></tr>
<tr><td><b>Red</b></td><td>Slow-twitch, high myoglobin, many mitochondria</td><td>Limbs, back</td></tr>
<tr><td><b>White</b></td><td>Fast-twitch, low myoglobin, few mitochondria, glycogen-rich</td><td>Digits</td></tr>
<tr><td><b>Intermediate</b></td><td>Between the two</td><td></td></tr></table>
<p class="small">The slide gives fibre size as "1–40 mm long, 10–100 mm in diameter"; the diameter should be 10–100 µm.</p>
`},
{t:"Why skeletal muscle is striated: the sarcomere", lo:[3], y:"H", h:`
<p class="why">Striations are just thick and thin filaments lined up in register; knowing which band changes length is a guaranteed question.</p>
<ul><li><b>I band</b> (isotropic, light): thin filaments only; bisected by the <span class="k">Z line (disc)</span>.</li>
<li><b>A band</b> (anisotropic, dark): the length of the thick (myosin) filaments; its centre is the paler <b>H zone</b> (thick only), bisected by the <b>M line</b>.</li>
<li><span class="k">Sarcomere = Z line to Z line</span>, the functional unit of contraction. Sarcomeres of neighbouring myofibrils are <b>in register</b>, so bands line up across the whole fibre.</li>
<li><b>Titin</b> anchors the thick filaments to the Z line.</li></ul>
<p>During contraction, myosin heads walk along actin: <span class="k">the I band and H zone shorten</span>; the A band stays the same length because the filaments slide, not shrink.</p>
<p><b>Thin filament regulation:</b></p>
<table class="tbl"><tr><th>Protein</th><th>Role</th></tr>
<tr><td>Tropomyosin</td><td>Lies along actin and <span class="k">blocks the myosin-binding sites</span> when Ca²⁺ is absent</td></tr>
<tr><td>Troponin T</td><td>Binds tropomyosin</td></tr>
<tr><td>Troponin I</td><td>Inhibitory; binds actin</td></tr>
<tr><td>Troponin C</td><td><span class="k">Binds Ca²⁺</span>; this shifts tropomyosin and exposes the binding sites</td></tr></table>
`},
{t:"The conducting system: T-tubules and SR", lo:[2], y:"H", h:`
<p class="why">The surface signal has to reach myofibrils deep in the fibre at the same instant; the T-tubule and SR arrangement is how.</p>
<ul><li><b>Sarcolemma</b> = muscle cell membrane. It dips into the fibre as <span class="k">T-tubules</span> (transverse tubules) that carry the impulse inside.</li>
<li><b>Sarcoplasmic reticulum (SR)</b> = the Ca²⁺ store wrapped around each myofibril, swelling into <b>terminal cisternae</b>.</li>
<li><span class="k">Triad = one T-tubule + two terminal cisternae</span>. In skeletal muscle triads sit at the <b>A–I band junctions</b>, with rows of mitochondria between myofibrils.</li></ul>
<table class="tbl"><tr><th></th><th>Skeletal</th><th>Cardiac</th><th>Smooth</th></tr>
<tr><td>T-tubules</td><td>At A–I junction</td><td>At the <span class="k">Z line</span>, wider</td><td><span class="k">None</span>; caveolae take their place</td></tr>
<tr><td>SR</td><td>Well developed, triads</td><td>Less developed, small terminal cisternae; triads poor, <span class="k">diads</span> more common</td><td>Rudimentary</td></tr>
<tr><td>Mitochondria</td><td>Rows between myofibrils</td><td>Very many, large, packed among myofibrils</td><td>Some</td></tr></table>
`},
{t:"Cardiac muscle and the intercalated disc", lo:[1,4], y:"H", h:`
<p class="why">The intercalated disc lets the heart contract as one unit: mechanical junctions hold cells together and gap junctions pass the impulse.</p>
<p>Cardiac muscle: <b>branching cardiomyocytes</b>, a single <b>central nucleus</b>, striated, joined end to end at stepped <span class="k">intercalated discs</span> (dark transverse lines on light microscopy).</p>
<table class="tbl"><tr><th>Disc component</th><th>Part of the disc</th><th>Function</th></tr>
<tr><td><b>Adherens junctions</b></td><td>Transverse part</td><td>Anchor actin of the end sarcomere; cell–cell adhesion</td></tr>
<tr><td><b>Desmosomes</b></td><td>Transverse part</td><td>Hold cells together under strain (intermediate filaments)</td></tr>
<tr><td><b>Gap junctions</b></td><td><span class="k">Longitudinal part</span></td><td><span class="k">Electrical coupling</span>: the impulse spreads cell to cell</td></tr></table>
<p class="small">Slide size "15 mm wide x 100 mm long" should read µm. The slide asks "Do they divide?": adult cardiomyocytes have very little capacity to divide, so lost heart muscle is replaced by scar.</p>
`},
{t:"Smooth muscle", lo:[1,5], y:"H", h:`
<p class="why">Smooth muscle has no sarcomeres, so its contraction looks different: the whole cell bunches up around dense bodies.</p>
<ul><li>Spindle cells with a central, elongated nucleus; <b>no striated sarcomeres</b>; not voluntary (autonomic).</li>
<li>Actin filaments attach to <span class="k">dense bodies</span> (α-actinin, the equivalent of Z lines); a lattice of intermediate filaments (<b>desmin, vimentin</b>) links dense bodies, so the cell shortens and bulges when it contracts.</li>
<li><span class="k">No T-tubules</span>: <b>caveolae</b> (flask-shaped membrane pits for Ca²⁺ delivery) act like T-tubules; SR is rudimentary.</li>
<li>Found in the respiratory tract, gut, gland ducts and blood vessels.</li></ul>
<div class="cmp"><div><h5>Visceral (single-unit)</h5><p>Spontaneous contractions, peristalsis. <span class="k">Few nerve contacts</span>; <span class="k">gap junctions</span> pass the impulse cell to cell. Intestine, uterus.</p></div>
<div><h5>Multiunit</h5><p>Contracts only with <span class="k">nerve stimulation</span>; many nerve contacts; <span class="k">no gap junctions</span>. Iris of the eye.</p></div></div>
`}
],
rr:["Skeletal: striated, multinucleated, peripheral nuclei, voluntary, no gap junctions, satellite cells repair.","Cardiac: striated, branched, central nucleus, intercalated discs, involuntary.","Smooth: no striations, spindle, central nucleus, dense bodies, caveolae, autonomic.","Epimysium (muscle) → perimysium (fascicle, carries vessels) → endomysium (fibre).","Red fibres: slow, myoglobin, mitochondria (back, limbs). White: fast, glycogen (digits).","Sarcomere = Z to Z. I band = thin only (Z line). A band = thick filament length (H zone, M line). Contraction shortens I and H, not A.","Tropomyosin blocks myosin sites; troponin C binds Ca²⁺ to uncover them (T binds tropomyosin, I inhibits).","Triad = T-tubule + 2 terminal cisternae at A–I junction (skeletal); cardiac T-tubules at Z line, diads.","Intercalated disc: adherens + desmosomes (transverse, mechanical) and gap junctions (longitudinal, electrical).","Visceral smooth muscle: gap junctions, spontaneous (gut, uterus). Multiunit: nerve-driven, no gap junctions (iris)."],
cards:[["Which muscle types are striated?","Skeletal and cardiac."],["Nucleus position: skeletal vs cardiac vs smooth?","Skeletal: many, peripheral. Cardiac: one, central. Smooth: one, central, elongated."],["Which muscle type lacks gap junctions?","Skeletal muscle."],["What repairs skeletal muscle?","Satellite cells."],["Connective tissue layers of skeletal muscle?","Epimysium (whole muscle), perimysium (fascicle, carries vessels), endomysium (each fibre)."],["Red vs white skeletal fibres?","Red: slow-twitch, high myoglobin and mitochondria. White: fast-twitch, low myoglobin, glycogen-rich."],["Define the sarcomere.","The segment from Z line to Z line; the functional unit of contraction."],["What does the I band contain and what divides it?","Thin (actin) filaments only; divided by the Z line."],["What does the A band represent?","The length of the thick (myosin) filaments; contains the H zone and M line."],["Which bands shorten during contraction?","I band and H zone (the A band stays the same)."],["Role of tropomyosin?","Blocks myosin-binding sites on actin in the absence of Ca²⁺."],["Roles of troponin T, I and C?","T binds tropomyosin, I inhibits (binds actin), C binds Ca²⁺."],["What is a triad?","A T-tubule flanked by two terminal cisternae of SR."],["Where are triads in skeletal muscle?","At the A–I band junctions."],["How do cardiac T-tubules differ from skeletal?","Located at the Z line and wider; SR less developed; diads more common than triads."],["Three components of the intercalated disc?","Adherens junctions, desmosomes, gap junctions."],["Function of gap junctions in the intercalated disc?","Electrical coupling so the impulse spreads cell to cell."],["Where in the disc are gap junctions found?","On the longitudinal part of the stepped disc."],["What replaces T-tubules in smooth muscle?","Caveolae."],["What do actin filaments anchor to in smooth muscle?","Dense bodies (α-actinin)."],["Intermediate filaments in smooth muscle?","Desmin and vimentin."],["Visceral vs multiunit smooth muscle?","Visceral: spontaneous, few nerves, gap junctions (gut, uterus). Multiunit: needs nerve stimulation, no gap junctions (iris)."],["Contraction character of each muscle type?","Skeletal: strong, quick, discontinuous, voluntary. Cardiac: strong, quick, continuous, involuntary. Smooth: weak, slow, involuntary."]]}
,
{id:"w2-nerve", title:"Histology of Nerves and Supporting Cells", who:"Dr. Dale W. Laird", y:3, mins:10,
big:"Neurons carry the signal and never divide; Schwann cells (PNS, one axon segment each) and oligodendrocytes (CNS, many axons each) wrap them in myelin with gaps at the nodes of Ranvier, astrocytes, microglia and ependymal cells support the CNS, and only peripheral nerves can regrow because Schwann cells guide the new axon.",
los:["Describe the organization of a neuron","Describe myelination","Explain the structure and function of a synapse","Identify neuroglia cells and explain their function","Describe peripheral nerve fiber repair"],
secs:[
{t:"The case and the architecture of a nerve", lo:[1], y:"H", h:`
<p class="why">A nerve is wrapped like a muscle, and the three neuron types (motor, sensory, integrative) tell you which way a signal runs, which is exactly what the case asks about the sciatic nerve.</p>
<div class="case">A teenage hockey player is hit heavily into the boards. Afterwards he has <b>pain running down the back of his right leg, tingling in the right foot</b> and general weakness of the right leg. No fracture, muscle damage or torn ligament: likely <b>compression of the sciatic nerve</b> (e.g. at a herniated disc); MRI ordered.</div>
<p>A peripheral nerve is bundled in three connective tissue layers:</p>
<table class="tbl"><tr><th>Layer</th><th>Wraps</th></tr>
<tr><td><span class="k">Epineurium</span></td><td>The entire nerve</td></tr>
<tr><td><span class="k">Perineurium</span></td><td>Each fascicle (bundle of fibres)</td></tr>
<tr><td><span class="k">Endoneurium</span></td><td>Each nerve fibre</td></tr></table>
<p>Nervous tissue has two kinds of cell: <b>neurons</b> (about 80–100 billion; receive and conduct electrical signals) and <b>supporting cells</b> (Schwann cells, oligodendrocytes, astrocytes), which are non-conducting and <b>nourish, protect and insulate</b> nerve fibres.</p>
<table class="tbl"><tr><th>Type</th><th>Shape</th><th>Carries</th></tr>
<tr><td><b>Motor</b></td><td>Multipolar</td><td>Brain, cord, ganglia → effector cells (muscle, glands): <span class="k">efferent</span></td></tr>
<tr><td><b>Sensory</b></td><td>Pseudo-unipolar or bipolar, cell body in ganglia</td><td>Receptors → CNS: <span class="k">afferent</span></td></tr>
<tr><td><b>Integrative</b> (interneurons)</td><td>Multipolar</td><td>Networks between sensory and motor neurons; <span class="k">99% of all neurons</span></td></tr></table>
<p>The sciatic nerve carries <b>both motor and sensory</b> fibres, and <b>both myelinated and unmyelinated</b> ones (most nerves are mixed), which is why the boy has pain, tingling and weakness together. Sciatica usually settles with rest, physical therapy and medication; surgery is occasionally needed.</p>
`},
{t:"Inside a neuron", lo:[1], y:"H", h:`
<p class="why">The perikaryon makes everything the axon needs, so anything that must reach the synapse has to be shipped down the axon on microtubules.</p>
<ul><li><b>Perikaryon</b> = soma = cell body: large round nucleus with a prominent nucleolus.</li>
<li><span class="k">Nissl bodies</span> = stacks of rough ER (protein synthesis); they stain purple on H&amp;E.</li>
<li>Organelles extend into the <b>dendrites</b>, but <span class="k">Nissl bodies and Golgi are not found in the axon</span>.</li>
<li>The <span class="k">axon hillock</span> is the pale start of the axon, free of Nissl substance.</li>
<li><span class="k">Axonal transport on microtubules</span> delivers vesicles to the synapse (neurofilaments, the neuron's intermediate filaments, give structure).</li>
<li><span class="k">Neurons do not divide.</span></li></ul>
`},
{t:"The synapse and the neuromuscular junction", lo:[3], y:"H", h:`
<p class="why">Every message between neuron and target crosses a gap chemically; the neuromuscular junction is the version you will see on a slide and meet again in excitation-contraction coupling.</p>
<ul><li><span class="k">Terminal bouton</span> = the axon terminus at the effector cell, full of mitochondria and synaptic vesicles.</li>
<li><span class="k">Synaptic cleft</span> = the narrow gap (<b>20–30 nm</b>) between the presynaptic and postsynaptic membranes.</li>
<li><b>Synaptic vesicles</b> carry <b>acetylcholine or norepinephrine</b>; they travel along <span class="k">microtubules</span> using motor proteins (not intermediate filaments) and release their contents into the cleft when an action potential arrives.</li>
<li>The <b>neurotransmitter</b> stimulates receptors on the postsynaptic membrane. At the muscle, the postsynaptic membrane is thrown into <b>junctional folds</b>.</li></ul>
<p>At a <span class="k">motor end plate</span>, one motor neuron branches to contact many muscle fibres. Each fibre needs its own ending because <span class="k">skeletal muscle fibres have no gap junctions</span> to pass depolarization along.</p>
`},
{t:"Myelination in the PNS: Schwann cells", lo:[2], y:"H", h:`
<p class="why">Myelin is how axons conduct fast, and the Schwann cell rules (one cell, one axon segment) are the classic true/false trap.</p>
<div class="cmp"><div><h5>Unmyelinated fibres</h5><p>Axons sit in pockets of <b>Schwann cell cytoplasm</b> ("ensheathing"). <span class="k">One Schwann cell can engulf many axons.</span> The fold of membrane leading into each pocket is the <b>mesaxon</b>.</p></div>
<div><h5>Myelinated fibres</h5><p>The Schwann cell wraps its membrane round the axon <b>&gt;150 times</b>, squeezing out its cytoplasm. <span class="k">Each Schwann cell myelinates only one axon</span> (a segment of it); <span class="k">one axon is myelinated by many Schwann cells</span>.</p></div></div>
<ul><li>The <b>myelin sheath</b> = concentric layers of lipid membrane plus proteins (<b>myelin basic protein</b>) that insulate the axon. Thick (dense) lines form where the <b>inner leaflets of the bilayer fuse</b>.</li>
<li><b>Schmidt-Lantermann clefts</b>: pockets of Schwann cell cytoplasm that cross the compact myelin. Here <b>connexin 32 (Cx32)</b> channels let small molecules pass <i>within</i> the Schwann cell, needed for myelin health.</li>
<li><span class="k">Charcot-Marie-Tooth disease</span>: Cx32 mutations at the clefts. The slide quiz stresses that this is <b>not</b> a failure of gap junctions <i>between</i> Schwann cells.</li></ul>
<p class="small">The slide titled "Schmidt-Lantermann Cleft" mostly shows the one-cell, one-axon rule and the chain of Schwann cells, with satellite cells around the sensory cell body in its ganglion.</p>
`},
{t:"Nodes of Ranvier and myelin in the CNS", lo:[2,4], y:"H", h:`
<p class="why">The nodes are what make conduction saltatory, and the oligodendrocyte's one-to-many pattern is the mirror image of the Schwann cell's.</p>
<ul><li><span class="k">Node of Ranvier</span> = the space between adjacent Schwann cells, <b>devoid of myelin</b>; it <span class="k">allows fast saltatory signal transmission</span>. The myelin ends on each side in cytoplasm-filled paranodal loops. The myelinated stretch between two nodes is an <b>internode</b>.</li>
<li><span class="k">Oligodendrocytes</span> myelinate in the <b>CNS</b>: <span class="k">one cell myelinates many axons</span> (40–50 internodal segments) through separate processes. On H&amp;E: small, round, dark nuclei with a perinuclear halo, next to larger neurons with pale nuclei and big nucleoli.</li>
<li>Demyelinating disease causes severe neurological disorders: <span class="k">multiple sclerosis = loss of myelination in the CNS</span>.</li></ul>
<table class="tbl"><tr><th></th><th>Schwann cell</th><th>Oligodendrocyte</th></tr>
<tr><td>Where</td><td>PNS</td><td>CNS</td></tr>
<tr><td>Axons myelinated per cell</td><td>One (a single segment)</td><td>Many (40–50 segments)</td></tr>
<tr><td>Unmyelinated axons</td><td>Ensheathes many</td><td></td></tr>
<tr><td>After injury</td><td>Proliferates, guides regrowth</td><td>Does not proliferate</td></tr></table>
`},
{t:"Neuroglia of the CNS", lo:[4], y:"H", h:`
<p class="why">"Match the glial cell to its job" is the slide's own quiz format.</p>
<table class="tbl"><tr><th>Cell</th><th>Function</th></tr>
<tr><td><span class="k">Astrocytes</span></td><td>Star-shaped network scaffold between capillaries, fibres and neurons; <b>end feet</b> on capillaries; metabolic exchange and <b>potassium spatial buffering</b>; <span class="k">maintain the blood-brain barrier</span> (bridging cells between axons and blood vessels)</td></tr>
<tr><td><span class="k">Microglia</span></td><td>CNS defence: migratory; <span class="k">become phagocytic</span> (amoeboid) when the CNS is damaged</td></tr>
<tr><td><span class="k">Ependymal cells</span></td><td>Simple epithelial lining of the <b>ventricles and spinal canal</b>; <span class="k">ciliated to move cerebrospinal fluid</span></td></tr>
<tr><td><span class="k">Oligodendrocytes</span></td><td>CNS myelin (one cell, many axons)</td></tr></table>
<p>The blood-brain barrier itself is made by the <span class="k">tight junctions of the capillary endothelial cells</span>; astrocytes maintain it.</p>
`},
{t:"Peripheral nerve repair", lo:[5], y:"H", h:`
<p class="why">This is why a cut finger can regain feeling but a cut spinal cord does not: only the PNS has the Schwann cells and endoneurium to guide regrowth.</p>
<ol class="steps"><li><b>Schwann cells proliferate.</b></li>
<li><b>Schwann cells and macrophages phagocytose the myelin.</b></li>
<li><b>The axon degenerates</b>: the distal stump fully (<span class="k">anterograde, Wallerian degeneration</span>) and the proximal stump back a short way (retrograde). The soma swells and its Nissl bodies break up (<span class="k">chromatolysis</span>).</li>
<li><b>The proximal axon sends out sprouts</b> that grow between cords of Schwann cells; one sprout bridges the gap and re-innervates the muscle, and stray sprouts degenerate.</li>
<li><b>Schwann cells make new myelin</b> once the axon has regrown. The neuromuscular junction is re-established, chromatolysis reverses, and the new <span class="k">internodes are shorter</span>.</li></ol>
<p><span class="k">No repair in the CNS</span>: oligodendrocytes do not proliferate and no endoneurium is produced.</p>
`}
],

rr:["Epineurium (whole nerve) → perineurium (fascicle) → endoneurium (fibre).","Motor = multipolar, efferent. Sensory = pseudo-unipolar or bipolar, afferent, cell body in ganglion. Interneurons = 99% of neurons.","Perikaryon has Nissl bodies (rough ER) and Golgi; the axon has neither. Axon hillock = start of axon. Neurons do not divide.","Vesicles ride microtubules to the terminal bouton; cleft 20–30 nm; ACh or norepinephrine.","One motor neuron → many end plates; each muscle fibre must be innervated (no gap junctions).","Schwann cell: myelinates one segment of one axon, or ensheathes many unmyelinated axons. Oligodendrocyte: myelinates 40–50 segments of many axons.","Myelin = >150 membrane wraps with myelin basic protein. Schmidt-Lantermann clefts carry Cx32 (CMT when mutated).","Node of Ranvier: unmyelinated gap between Schwann cells → saltatory conduction. MS = CNS demyelination.","Astrocytes: scaffold, K⁺ buffering, maintain BBB (endothelial tight junctions form it). Microglia: phagocytes. Ependyma: ciliated lining moving CSF.","PNS repair: Schwann cells proliferate, clear myelin with macrophages, guide sprouts, remyelinate (shorter internodes). CNS: no repair."],
cards:[["Three connective tissue layers of a peripheral nerve?","Epineurium (whole nerve), perineurium (each fascicle), endoneurium (each fibre)."],["What do supporting cells of the nervous system do?","Non-conducting; nourish, protect and insulate nerve fibres."],["Shape of motor neurons?","Multipolar."],["Shape of sensory neurons?","Pseudo-unipolar or bipolar, with cell bodies in ganglia."],["Afferent vs efferent?","Afferent = sensory, toward the CNS. Efferent = motor, from the CNS to effectors."],["What share of neurons are interneurons?","99%."],["What are Nissl bodies?","Stacks of rough ER in the neuron cell body."],["Which organelles are absent from the axon?","Nissl bodies (rough ER) and Golgi."],["Can neurons divide?","No."],["Along what do synaptic vesicles travel to the terminal?","Microtubules (motor proteins), not intermediate filaments."],["Width of the synaptic cleft?","20–30 nm."],["Why must every skeletal muscle fibre have its own nerve ending?","Muscle fibres have no gap junctions to pass depolarization."],["How many axons does a myelinating Schwann cell wrap?","One (a single segment of one axon)."],["How many axons can a non-myelinating Schwann cell hold?","Many, ensheathed in its cytoplasm."],["How many internodes does one oligodendrocyte make?","40–50, on many axons."],["What is myelin made of?","Concentric lipid membrane layers with proteins such as myelin basic protein."],["What is a Schmidt-Lantermann cleft?","A pocket of Schwann cell cytoplasm crossing the myelin; has Cx32 channels for intracellular transfer of small molecules."],["Cause of Charcot-Marie-Tooth disease (as taught)?","Cx32 mutations at Schmidt-Lantermann clefts."],["What is a node of Ranvier?","The unmyelinated gap between adjacent Schwann cells; allows saltatory conduction."],["Multiple sclerosis is loss of myelin where?","In the CNS."],["Three functions of astrocytes?","Scaffold between capillaries and neurons; metabolic exchange and K⁺ buffering; maintain the blood-brain barrier."],["What actually forms the blood-brain barrier?","Tight junctions between capillary endothelial cells."],["Which glial cell becomes phagocytic after CNS injury?","Microglia."],["Function of ependymal cells?","Ciliated simple epithelium lining ventricles and spinal canal; moves CSF."],["What is Wallerian degeneration?","Anterograde degeneration of the axon distal to an injury."],["What is chromatolysis?","Breakdown of Nissl bodies with swelling of the injured neuron's soma."],["Who guides the regenerating peripheral axon?","Schwann cells (cords of proliferating Schwann cells)."],["How do repaired internodes differ?","They are shorter."],["Why doesn't the CNS repair?","Oligodendrocytes don't proliferate and no endoneurium is made."]]}
]},
{name:"3 · Cell communication: nerve to muscle", lectures:[
{id:"w2-cc1", title:"Cellular Communication 1: Propagating the Action Potential", who:"", y:2, mins:7,
big:"An action potential moves down the axon because the depolarized patch pulls positive charge into the next patch of membrane, it cannot go backwards because the membrane behind it is refractory (Na⁺ channels inactivated, extra K⁺ channels open), and myelin makes it leap from node to node.",
los:["Analyze the role of cellular communication in homeostasis and disease (Cellular Communication parts 1 and 2 and the small group session)"],
secs:[
{t:"Body to brain and brain to body", lo:[1], y:"M", h:`
<p class="why">Every movement and every sensation is a chain of cells passing a signal one way; this module is the "how does the signal move" part of that chain.</p>
<p>The module frames communication across the levels of organization: <b>cell → tissue → organ → organ system</b>. A simple yoga stretch needs two directions of traffic:</p>
<div class="cmp"><div><h5>Brain to body (efferent)</h5><p>Neurons carry messages that make the body <b>move, secrete or react</b>. A motor neuron's cell body sits in the spinal cord and its axon runs all the way to the leg muscle (cell body, axon, axon terminal).</p></div>
<div><h5>Body to brain (afferent)</h5><p>Different neurons <b>sense changes in the internal or external environment</b> and send that information back to the brain.</p></div></div>
<p><span class="k">Action potentials are unidirectional.</span> The two directions of traffic use different neurons; a single axon never sends its signal backwards.</p>
<p class="small">This module is an image set with captions; the narration (and the in-class cases on disrupted communication) is not in the PDF, so these notes follow the captions and the questions they pose.</p>
`},
{t:"How an action potential moves forward", lo:[1], y:"H", h:`
<p class="why">The slide asks "what causes it to move forward down the axon?": the answer is local current plus a refractory wake behind it.</p>
<p><span class="k">Propagation relies on attraction of positive charge to negative charge.</span></p>
<ol class="steps"><li><b>Depolarize.</b> In response to a signal, the soma end of the axon becomes depolarized: the inside turns positive.</li>
<li><b>Spread.</b> Positive charge inside flows (local current) toward the still-negative inside of the next patch, depolarizing it to threshold. Meanwhile the first patch <b>repolarizes</b>.</li>
<li><b>Can't go back.</b> Behind the wave, <span class="k">Na⁺ channels are inactivated and additional K⁺ channels have opened</span>, so that membrane cannot depolarize again (it is refractory).</li>
<li><b>Travel on.</b> The pattern "resting | depolarized | repolarizing" slides along the axon to the terminal.</li></ol>
<p>So the <span class="k">inactivation gate</span> of the Na⁺ channel is what makes the action potential one-way.</p>
`},
{t:"Myelin and saltatory conduction", lo:[1], y:"H", h:`
<p class="why">Myelin is the difference between a fast and a slow nerve, so losing it causes disease.</p>
<ul><li>In a myelinated axon (Schwann cells in the PNS), the myelin sheath insulates the axon; the gaps are the <span class="k">nodes of Ranvier</span>.</li>
<li>Na⁺ enters only at a node. The voltage pulse spreads quickly under the myelin segment and <span class="k">regenerates at the next node</span>: the signal jumps node to node (<b>saltatory conduction</b>), which is faster than the continuous wave in an unmyelinated axon.</li>
<li>Behind the pulse the membrane is depolarized; ahead it is still polarized (+ outside, − inside).</li></ul>
<p><b>Development:</b> <span class="k">myelin begins to develop in the womb but takes up to two years</span> to be fully established.</p>
<div class="case"><b>In class:</b> what symptoms would you predict in a person with myelin degradation? Reason it through: slower or failed conduction along the affected axons, so motor axons give weakness and sensory axons give altered sensation (the nerve lecture's example is multiple sclerosis in the CNS).</div>
`}
],

rr:["Levels: cell → tissue → organ → organ system.","Efferent neurons (brain to body) and afferent neurons (body to brain) are different cells.","Action potentials are unidirectional because of the Na⁺ channel inactivation gate.","Forward movement: positive charge inside is attracted to the negative inside of the next segment (local current).","Behind the wave: Na⁺ channels inactivated + extra K⁺ channels open = refractory.","Myelin insulates; Na⁺ enters at nodes of Ranvier; the pulse regenerates node to node (saltatory, faster).","Myelin starts in the womb and takes up to 2 years to be fully established."],
cards:[["Why can't an action potential travel backwards?","The membrane behind it is refractory: Na⁺ channels are inactivated (inactivation gate) and extra K⁺ channels are open."],["What drives the action potential forward?","Attraction of positive charge (inside the depolarized zone) to negative charge (inside the next resting segment): local current."],["What happens to the first segment as the depolarization spreads?","It repolarizes."],["Where does Na⁺ enter in a myelinated axon?","At the nodes of Ranvier."],["What is saltatory conduction?","The action potential regenerates only at nodes, jumping node to node under the insulating myelin."],["Myelinated vs unmyelinated conduction speed?","Myelinated is faster."],["When is myelination complete?","It starts in the womb and takes up to two years after birth."],["Brain-to-body neurons are called?","Efferent (motor)."],["Body-to-brain neurons are called?","Afferent (sensory)."],["Order of the three parts of a neuron the signal travels?","Cell body (soma) → axon → axon terminal."],["Predict a symptom of myelin degradation.","Slowed or failed conduction: weakness and altered sensation."],["Levels of organization shown at the start of the module?","Cell, tissue, organ, organ system."],["Charge across a resting axon membrane?","Positive outside, negative inside."],["Which ion enters at a node of Ranvier to regenerate the impulse?","Na⁺."],["What happens to the resting membrane just ahead of the depolarized zone?","Local current brings it to threshold, so it depolarizes next."]]}
,
{id:"w2-cc2", title:"Cellular Communication 2: The NMJ and Muscle Contraction", who:"", y:3, mins:10,
big:"Weakness and fatigue can come from anywhere along the chain from brain to sarcomere; at the end of the chain, an action potential crosses the NMJ, runs down the T-tubules, makes the SR release Ca²⁺ onto troponin, and myosin heads pull the thin filaments toward the M line until Ca²⁺ is pumped back.",
los:["Analyze the role of cellular communication in homeostasis and disease","Describe the structural components of the skeletal muscle fibre (cell), thick myofilament, thin myofilament and its associated proteins","Explain how the sliding filament theory of muscle contraction works","Describe the events that occur within the muscle during excitation-contraction coupling","Explain how muscle contractions can be graded"],
secs:[
{t:"Weakness and fatigue: where the chain can break", lo:[1], y:"M", h:`
<p class="why">"Weak and tired" is a common complaint, and the module's opening map shows how many different places along the path from brain to muscle can cause it.</p>
<p>The opening slide circles <b>muscle weakness and fatigue</b> with eight causes. Sorting them by where they act along the pathway:</p>
<table class="tbl"><tr><th>Level</th><th>Causes on the slide</th></tr>
<tr><td>Brain</td><td>Stroke</td></tr>
<tr><td>Spinal cord</td><td>Spinal cord injury</td></tr>
<tr><td>Motor neurons</td><td>ALS</td></tr>
<tr><td>Myelin</td><td>MS (CNS), Guillain-Barré syndrome (peripheral nerves)</td></tr>
<tr><td>Neuromuscular junction</td><td><span class="k">Myasthenia gravis</span>; poisoning (many poisons act here)</td></tr>
<tr><td>Muscle fibre</td><td>Muscular dystrophy</td></tr></table>
<p class="small">The slide only lists the eight conditions; the level each acts at is added to organize them. Their details come in later blocks.</p>
`},
{t:"From muscle to myofilament", lo:[2], y:"H", h:`
<p class="why">You need the parts list (fibre, SR, T-tubules, actin, troponin, tropomyosin, myosin) before the contraction steps make sense; the histology lecture gave the bands, this gives the molecules.</p>
<p><b>Whole muscle → fascicle → muscle cell (fibre) → myofibril → sarcomere → myofilaments</b> (thick and thin).</p>
<p><b>The muscle fibre:</b> <b>sarcolemma</b> (cell membrane), <span class="k">transverse (T) tubules</span> dipping in from it, <span class="k">sarcoplasmic reticulum (SR)</span> wrapped round each myofibril with <b>lateral sacs</b> beside the T-tubules, and mitochondria.</p>
<div class="cmp"><div><h5>Thin myofilament</h5><ul><li>Twisted double strand of <span class="k">G-actin</span> beads, each with a <b>myosin-binding site</b>.</li><li><span class="k">Tropomyosin</span> strands lie along the actin.</li><li><span class="k">Troponin</span> complexes sit on tropomyosin.</li><li>Anchored at the Z line.</li></ul></div>
<div><h5>Thick myofilament</h5><ul><li>Made of many <b>myosin</b> molecules.</li><li>Each myosin = 2 long polypeptide chains, each forming part of the <b>tail</b> and one <b>head</b>.</li><li>Each head has an <span class="k">actin-binding site</span> and an <span class="k">ATP-binding site (ATPase)</span>; the head pivots in the <b>powerstroke</b>.</li></ul></div></div>
<p><b>Titin</b> runs from the Z line through the thick filaments.</p>
`},
{t:"Sliding filament theory", lo:[3], y:"H", h:`
<p class="why">Contraction is filaments sliding past each other, not shrinking; this is the core idea the module builds toward.</p>
<ul><li>A <span class="k">sarcomere runs Z line to Z line</span>: thin filaments anchored at the Z lines, thick filaments centred on the <b>M line</b>, titin connecting them.</li>
<li>Myosin heads bind actin and pull the thin filaments <span class="k">toward the centre (M line)</span>. The thin filaments slide over the thick ones, so the <b>sarcomere shortens</b> while <b>each filament keeps its length</b>.</li>
<li>Sarcomeres sit end to end along a myofibril; a muscle cell from the biceps may contain up to <span class="k">100,000 sarcomeres</span>, so tiny shortenings add up to a large movement.</li></ul>
`},
{t:"Excitation-contraction coupling, step by step", lo:[4], y:"H", h:`
<p class="why">This ten-step sequence links the nerve signal to the sarcomere; every step is a place where disease or a drug can interfere.</p>
<ol class="steps"><li><b>Neurotransmitter release</b> at the axon terminal (NMJ).</li>
<li><b>Action potential</b> spreads along the <span class="k">sarcolemma and down the T-tubule</span>.</li>
<li>A <span class="k">voltage sensor</span> in the T-tubule membrane detects it.</li>
<li>The linked <span class="k">Ca²⁺ channel on the SR opens</span>.</li>
<li><span class="k">Ca²⁺ is released and binds troponin</span>, which moves tropomyosin off the myosin-binding sites.</li>
<li><b>Myosin heads bind actin and pull</b> (powerstroke).</li>
<li>The thin filaments and <b>Z lines are pulled inward</b>: contraction.</li>
<li><span class="k">Ca²⁺-ATPase pumps Ca²⁺ back into the SR</span>.</li>
<li>Ca²⁺ leaves troponin; binding sites are covered again.</li>
<li>Myosin heads detach and the filaments slide back: relaxation.</li></ol>
<p>Relaxation needs energy too: the Ca²⁺-ATPase spends ATP to clear Ca²⁺.</p>
<p class="small">The module lists "how can muscle contractions be graded?" as an outcome, but none of the slides in the PDF covers grading; expect it in the small group session.</p>
`}
],

rr:["Weakness/fatigue causes on the slide: stroke, spinal cord injury, ALS, MS, Guillain-Barré, myasthenia gravis, poisoning, muscular dystrophy.","Muscle → fascicle → fibre → myofibril → sarcomere → thick and thin myofilaments.","Fibre: sarcolemma, T-tubules, SR with lateral sacs, mitochondria.","Thin filament: G-actin (myosin-binding sites), tropomyosin, troponin.","Myosin: 2 polypeptide chains → tail + 2 heads; each head has actin-binding and ATPase sites.","Sliding filament: heads pull thin filaments toward the M line; sarcomere shortens, filaments don't.","Up to 100,000 sarcomeres in one biceps cell.","E-C coupling: ACh → AP along sarcolemma and T-tubule → voltage sensor → SR Ca²⁺ channel → Ca²⁺ on troponin → crossbridges pull.","Relaxation: Ca²⁺-ATPase pumps Ca²⁺ into SR → Ca²⁺ leaves troponin → heads detach."],
cards:[["Name the eight causes of weakness and fatigue on the opening slide.","ALS, MS, Guillain-Barré syndrome, muscular dystrophy, poisoning, myasthenia gravis, stroke, spinal cord injury."],["Which slide condition acts at the neuromuscular junction?","Myasthenia gravis."],["Order from whole muscle to myofilament?","Muscle → fascicle → fibre → myofibril → sarcomere → myofilaments."],["What are the lateral sacs?","The parts of the SR next to the T-tubules."],["Three proteins of the thin filament?","G-actin, tropomyosin, troponin."],["What sits on G-actin that myosin needs?","Myosin-binding sites."],["Structure of a myosin molecule?","Two long polypeptide chains forming a tail and two heads."],["Two binding sites on each myosin head?","Actin-binding site and ATP-binding site (ATPase)."],["What is the powerstroke?","The pivot of the myosin head that pulls the thin filament."],["Which way are thin filaments pulled?","Toward the centre of the sarcomere (M line)."],["During contraction, do filaments shorten?","No; they slide, and the sarcomere shortens."],["How many sarcomeres in one biceps muscle cell?","Up to 100,000."],["Where does the muscle action potential travel after the NMJ?","Along the sarcolemma and down the T-tubules."],["What links the T-tubule to the SR in E-C coupling?","A voltage sensor in the T-tubule linked to a Ca²⁺ channel on the SR."],["What does Ca²⁺ bind to start contraction?","Troponin."],["What ends contraction?","Ca²⁺-ATPase pumps Ca²⁺ back into the SR; Ca²⁺ leaves troponin; myosin detaches."],["Does relaxation use ATP?","Yes: the SR Ca²⁺-ATPase pumps Ca²⁺."],["Which protein connects the Z line to the thick filaments?","Titin."]]}
]},
{name:"4 · Anatomy, body systems and imaging", lectures:[
{id:"w2-anat", title:"Foundations in Anatomy", who:"Dr. Charys M. Martin", y:3, mins:10,
big:"Every anatomical description assumes the anatomical position; from there, three planes, paired terms of relationship and laterality, named movements and a handful of surface landmarks let you say exactly where something is and how it moves.",
los:["Apply concepts of human anatomy and body systems physiology and integrate into an approach to patient examination","Demonstrate the anatomical position, anatomical planes (median, sagittal, coronal, transverse), terms of direction, relationship and comparison (e.g. superior, dorsal, proximal), terms of laterality (e.g. bilateral, contralateral) and terms of movement (e.g. dorsiflexion, circumduction, pronation)","Using proper anatomical terminology, demonstrate the location of common anatomical surface landmarks used during physical examination"],
secs:[
{t:"Anatomical position, supine and prone", lo:[2], y:"H", h:`
<p class="why">All other terms are defined from this one posture, whatever position the patient is actually in.</p>
<p><span class="k">Anatomical position</span>: standing upright, facing forward, <b>arms at the sides with palms facing forward</b>, feet together.</p>
<div class="cmp"><div><h5>Supine</h5><p>Lying <span class="k">face up</span> (on the back).</p></div><div><h5>Prone</h5><p>Lying <span class="k">face down</span>.</p></div></div>
<p class="small">The objective's "superior, dorm, proximal" is a typo for "dorsal".</p>
`},
{t:"Anatomical planes and how scans are viewed", lo:[2], y:"H", h:`
<p class="why">Every CT and MRI is a slice in one of these planes, and the axial viewing convention flips left and right on the screen.</p>
<table class="tbl"><tr><th>Plane</th><th>Divides</th><th>Notes</th></tr>
<tr><td><span class="k">Coronal</span></td><td>Front from back</td><td>Vertical, side to side (a full-body coronal MRI looks at the patient face on)</td></tr>
<tr><td><span class="k">Sagittal</span></td><td>Right from left</td><td>Vertical, front to back. The <b>median (midsagittal) plane</b> runs down the midline; parallel ones off the midline are parasagittal. The foot has its own median sagittal plane.</td></tr>
<tr><td><span class="k">Transverse (axial)</span></td><td>Upper from lower</td><td>Horizontal; most CT slices</td></tr></table>
<p><b>Axial convention:</b> <span class="k">read axial scans as if standing at the foot of the bed looking toward the patient's head</span>. So the <span class="k">patient's right is on the viewer's left</span>, and anterior is at the top.</p>
`},
{t:"Terms of relationship and laterality", lo:[2], y:"H", h:`
<p class="why">The slide's matching exercises are exactly how these terms get tested: pick the right word for a pair of structures.</p>
<table class="tbl"><tr><th>Pair</th><th>Meaning</th></tr>
<tr><td>Superior / inferior</td><td>Toward the head / toward the feet</td></tr>
<tr><td>Anterior (ventral) / posterior (dorsal)</td><td>Front / back</td></tr>
<tr><td>Medial / lateral</td><td>Toward / away from the midline</td></tr>
<tr><td>Proximal / distal</td><td>Nearer / farther from the limb's attachment (along a limb)</td></tr>
<tr><td>Superficial / deep</td><td>Nearer / farther from the surface</td></tr></table>
<p><b>Answers to the slide's exercise:</b> the heart is <i>superior</i> to the diaphragm; muscles are <i>deep</i> to the skin; the shoulder is <i>proximal</i> to the elbow; the thumb is <i>lateral</i> to the index finger (palms forward); the pelvis is <i>inferior</i> to the skull; the ankle is <i>distal</i> to the knee; the spinal cord is <i>posterior</i> to the belly button.</p>
<table class="tbl"><tr><th>Laterality</th><th>Meaning</th><th>Slide example</th></tr>
<tr><td><span class="k">Unilateral</span></td><td>Occurs on one side</td><td>Heart, spleen</td></tr>
<tr><td><span class="k">Bilateral</span></td><td>Paired right and left structures</td><td>Lungs, femurs</td></tr>
<tr><td><span class="k">Ipsilateral</span></td><td>Same side of the body</td><td>Liver and right kidney</td></tr>
<tr><td><span class="k">Contralateral</span></td><td>Opposite side</td><td>Liver (right) and spleen (left)</td></tr></table>
`},
{t:"Terms of movement", lo:[2], y:"H", h:`
<p class="why">Movement terms come in opposite pairs; describe the joint's position by naming which half of the pair it is in.</p>
<table class="tbl"><tr><th>Pair</th><th>What happens</th></tr>
<tr><td><span class="k">Flexion / extension</span></td><td>Arm swings forward and up / back (bending vs straightening a joint)</td></tr>
<tr><td><span class="k">Abduction / adduction</span></td><td>Limb moves <b>away from</b> / <b>toward</b> the body's midline</td></tr>
<tr><td><span class="k">Circumduction</span></td><td>Limb end traces a circle (combines the above)</td></tr>
<tr><td>Protraction / retraction</td><td>Shoulders move forward / back</td></tr>
<tr><td>Elevation / depression</td><td>Shoulder shrugs up / drops down</td></tr>
<tr><td><span class="k">Dorsiflexion / plantarflexion</span></td><td>Foot pulled up toward the shin / pointed down (from neutral)</td></tr>
<tr><td><span class="k">Supination / pronation</span></td><td>Forearm turns palm up (forward) / palm down (back)</td></tr></table>
`},
{t:"Surface landmarks: neck and thorax", lo:[3], y:"H", h:`
<p class="why">These are the landmarks you will put your hands on in every chest and neck exam.</p>
<p><b>Neck:</b></p>
<ul><li><b>Sternocleidomastoid</b>: runs obliquely from behind the ear down to the sternum and clavicle.</li>
<li><span class="k">Thyroid cartilage</span> (Adam's apple), with the <b>cricoid cartilage</b> just below it; the <b>thyroid gland</b> wraps the trachea below that.</li>
<li><span class="k">Jugular notch</span>: the V at the top of the sternum.</li>
<li><span class="k">C7 spinous process</span>: the prominent bump at the back of the base of the neck.</li></ul>
<p><b>Thorax:</b></p>
<ul><li><b>Jugular notch</b> at the top of the <b>sternum</b>; the <span class="k">sternal angle</span> a little below it.</li>
<li><b>Anterior median line</b>: vertical line down the middle of the sternum. <span class="k">Midclavicular line</span>: vertical line through the middle of the clavicle.</li>
<li><span class="k">Costal margin</span>: the curved lower edge of the rib cage.</li>
<li><b>Axilla</b> (armpit), bounded by the <b>anterior and posterior axillary folds</b>; on the side of the chest the <b>anterior axillary, midaxillary and posterior axillary lines</b>.</li></ul>
`},
{t:"Surface landmarks: abdomen and limbs", lo:[3], y:"M", h:`
<p class="why">The abdominal landmarks set up the quadrants and regions in the next lecture; the limb names correct everyday words ("leg" means below the knee).</p>
<p><b>Abdomen:</b> diaphragm (dome), costal margin, <span class="k">umbilicus</span>, <span class="k">anterior superior iliac spine (ASIS)</span> at the front of the iliac crest, and the <span class="k">inguinal ligament</span> running from the ASIS toward the pubis.</p>
<table class="tbl"><tr><th>Region</th><th>Correct term</th></tr>
<tr><td>Hip to knee</td><td>Thigh</td></tr>
<tr><td>Knee to ankle</td><td><span class="k">Leg</span></td></tr>
<tr><td>Hollow behind the knee</td><td>Popliteal fossa</td></tr>
<tr><td>Buttock</td><td>Gluteal region</td></tr>
<tr><td>Shoulder to elbow</td><td><span class="k">Arm (brachium)</span></td></tr>
<tr><td>Elbow to wrist</td><td>Forearm (antebrachium)</td></tr>
<tr><td>Hollow in front of the elbow</td><td>Cubital fossa</td></tr>
<tr><td>Armpit</td><td>Axilla</td></tr></table>
`}
],

rr:["Anatomical position: upright, facing forward, arms at sides, palms forward, feet together.","Supine = face up; prone = face down.","Coronal = front/back; sagittal = right/left (median = midline); transverse (axial) = top/bottom.","Axial scans are viewed from the patient's feet: patient's right on the viewer's left.","Superior/inferior, anterior (ventral)/posterior (dorsal), medial/lateral, proximal/distal, superficial/deep.","Unilateral (spleen), bilateral (femurs), ipsilateral (liver + right kidney), contralateral (liver + spleen).","Abduction = away from midline; adduction = toward. Dorsiflexion = foot up; plantarflexion = down. Supination = palm up; pronation = palm down.","Neck: SCM, thyroid and cricoid cartilages, jugular notch, C7 spinous process.","Thorax: sternal angle, anterior median and midclavicular lines, costal margin, axillary folds and lines.","Arm = shoulder to elbow; forearm; thigh; leg = knee to ankle; cubital and popliteal fossae; ASIS and inguinal ligament."],
cards:[["Describe the anatomical position.","Upright, facing forward, arms at the sides with palms forward, feet together."],["Supine vs prone?","Supine = lying face up; prone = lying face down."],["Which plane separates front from back?","Coronal."],["Which plane separates right from left?","Sagittal (median sagittal through the midline)."],["Another name for the transverse plane?","Axial."],["How are axial CT/MRI images viewed?","As if standing at the foot of the bed looking toward the head: patient's right on the viewer's left."],["The thumb is ___ to the index finger.","Lateral (in anatomical position)."],["The shoulder is ___ to the elbow.","Proximal."],["The spinal cord is ___ to the umbilicus.","Posterior."],["Muscles are ___ to the skin.","Deep."],["Define ipsilateral.","On the same side of the body."],["Define contralateral.","On the opposite side of the body."],["The femurs are ___ structures.","Bilateral."],["The spleen is a ___ structure.","Unilateral."],["Abduction vs adduction?","Abduction moves away from the midline; adduction toward it."],["What is circumduction?","Moving the limb so its end traces a circle."],["Dorsiflexion vs plantarflexion?","Dorsiflexion pulls the foot up; plantarflexion points it down."],["Supination vs pronation?","Supination turns the palm up/forward; pronation turns it down/back."],["Protraction vs retraction?","Moving the shoulders forward vs back."],["Where is the jugular notch?","The V-shaped notch at the top of the sternum."],["Which cartilage lies just below the thyroid cartilage?","Cricoid cartilage."],["Which spinous process is the prominent one at the base of the neck?","C7."],["What is the costal margin?","The curved lower edge of the rib cage."],["Name the three lateral chest lines.","Anterior axillary, midaxillary and posterior axillary lines."],["Anatomical meaning of 'leg'?","Knee to ankle."],["Arm vs forearm?","Arm (brachium) = shoulder to elbow; forearm (antebrachium) = elbow to wrist."],["Hollow in front of the elbow? Behind the knee?","Cubital fossa; popliteal fossa."],["What does ASIS stand for?","Anterior superior iliac spine."]]}
,
{id:"w2-systems", title:"Introduction to the Body Systems", who:"Dr. Charys M. Martin", y:2, mins:12,
big:"The body can be mapped two ways, by region (head, thorax, abdomen, pelvis and perineum, limbs) and by system (nine systems, each with a job, major organs and associated structures); surface landmarks divide the abdomen into 4 quadrants or 9 regions so you can say where each organ lies.",
los:["Describe the overall regional and systemic organization and compartmentalization of the body","Using surface anatomical landmarks, locate the regions and quadrants used to compartmentalize the body","Outline which systems are found within each region and quadrant","Use proper anatomical terminology and surface landmarks to describe the location of each major organ and associated structures found within each region and quadrant","For each body system, describe the overall function of the system and list the organs and associated structures that function within the system"],
secs:[
{t:"Regional and systemic organization", lo:[1,3], y:"H", h:`
<p class="why">Clinicians think in regions when examining and in systems when reasoning; this map links the two.</p>
<table class="tbl"><tr><th>Region</th><th>Contents → system</th></tr>
<tr><td><b>Cranial</b></td><td>Viscerocranium → respiratory; neurocranium → special senses</td></tr>
<tr><td><b>Thoracic cavity</b></td><td>Lungs → respiratory; heart → cardiovascular</td></tr>
<tr><td><b>Abdominal cavity</b></td><td>Abdominal organs → digestive, urinary</td></tr>
<tr><td><b>Pelvis and perineum</b></td><td>Pelvic organs → reproductive, digestive, urinary; perineal structures → reproductive, urinary</td></tr>
<tr><td><b>Extremities</b></td><td>Upper and lower limbs → musculoskeletal</td></tr></table>
<p><b>Nine systems:</b> cardiovascular, respiratory, lymphatic, digestive, urinary, reproductive, endocrine, musculoskeletal, nervous.</p>
`},
{t:"Abdominal quadrants, regions and the peritoneum", lo:[2,3,4], y:"H", h:`
<p class="why">Abdominal pain is described by quadrant or region, so you need to know which organs sit under each.</p>
<p><span class="k">Four quadrants</span>: a vertical median line and a horizontal line through the <b>umbilicus</b> give RUQ, LUQ, RLQ, LLQ (named for the patient's side).</p>
<p><b>Slide drag-and-drop:</b> <span class="k">liver and gallbladder → RUQ</span>; <span class="k">stomach and spleen → LUQ</span>; <span class="k">appendix → RLQ</span>.</p>
<p><span class="k">Nine regions</span>: two vertical <b>midclavicular planes</b> and two horizontal planes, the <b>subcostal</b> (upper) and <b>transtubercular</b> (lower), give a 3 × 3 grid:</p>
<table class="tbl"><tr><td>Right hypochondriac</td><td><b>Epigastric</b></td><td>Left hypochondriac</td></tr>
<tr><td>Right lateral (lumbar)</td><td><b>Umbilical</b></td><td>Left lateral (lumbar)</td></tr>
<tr><td>Right inguinal</td><td><b>Pubic</b></td><td>Left inguinal</td></tr></table>
<p><b>Peritoneum</b> ("peri" = around, "ton" = stretched) lines the abdomen and wraps organs such as the liver, stomach and intestine; the space inside it is the <span class="k">peritoneal cavity</span>. <span class="k">Retroperitoneal</span> ("retro" = behind) structures lie behind it: <b>kidneys, aorta, IVC</b>.</p>
`},
{t:"Cardiovascular and respiratory systems", lo:[4,5], y:"H", h:`
<p class="why">Heart and lungs share the thorax and one job: getting O₂ in and CO₂ out of every cell.</p>
<div class="cmp"><div><h5>Cardiovascular</h5><ul><li><b>Function:</b> <span class="k">transport nutrients, O₂ and hormones to cells; remove wastes</span>.</li><li><b>Heart</b> = the pump, generating and conducting electrical impulses for contraction; pulmonary and systemic circulations.</li><li><b>Arteries</b> carry blood <span class="k">away from</span> the heart, <b>veins</b> toward it, <b>capillaries</b> connect them and are where O₂, nutrients and wastes exchange.</li><li><span class="k">Apex</span>: left side, between the 5th and 6th ribs (knowledge check answer c).</li></ul></div>
<div><h5>Respiratory</h5><ul><li><b>Function:</b> <span class="k">supply O₂ and dispose of CO₂</span>.</li><li><b>Major organ:</b> lungs.</li><li><b>Airway</b> (nasal cavity, paranasal sinuses, pharynx, larynx, trachea, bronchi): passageway that <b>moistens and warms</b> air.</li><li><span class="k">Alveoli</span> = main site of gas exchange.</li><li><b>Diaphragm and intercostal muscles</b> contract for inspiration.</li></ul></div></div>
<p><b>Major arteries</b> (slide labels, head to leg): common carotid, vertebral, subclavian → axillary, thoracic aorta → abdominal aorta → common iliac → internal and external iliac → femoral.</p>
`},
{t:"The lymphatic system", lo:[5], y:"H", h:`
<p class="why">Lymphatics return the fluid that leaks from capillaries and host immune cells; the primary vs secondary organ split is a knowledge-check favourite.</p>
<p><b>Function:</b> <span class="k">picks up fluid leaked from blood vessels and returns it to blood</span>, disposes of debris in the lymph, and houses lymphocytes for immunity.</p>
<div class="cmp"><div><h5>Primary lymphoid organs: produce lymphocytes</h5><p><span class="k">Thymus, red bone marrow</span></p></div>
<div><h5>Secondary lymphoid organs: store lymphocytes</h5><p>Tonsils, spleen, aggregated lymphoid nodules, appendix</p></div></div>
<p>Associated structures: <b>lymphocytes</b> (WBCs that fight infection), <b>lymph nodes</b> (cleanse lymph of pathogens), <b>lymphatic vessels</b> (transport).</p>
<p><b>Knowledge check:</b> lymph comes from <span class="k">excess interstitial fluid from capillaries</span>; lymphocytes are produced in <span class="k">red bone marrow</span>.</p>
`},
{t:"Digestive and urinary systems", lo:[4,5], y:"H", h:`
<p class="why">These two fill most of the abdomen and pelvis, so their organ lists anchor abdominal anatomy.</p>
<p><b>Digestive function:</b> <span class="k">break food into absorbable units</span> that enter the blood; indigestible food leaves as feces.</p>
<div class="cmp"><div><h5>GI tract (muscular tube, mouth to anus)</h5><p>Oral cavity → pharynx → esophagus → stomach → small intestine → large intestine → anus</p></div>
<div><h5>Accessory digestive organs</h5><p>Teeth, tongue, salivary glands, <span class="k">liver, gallbladder, pancreas</span></p></div></div>
<p><b>Urinary function:</b> <span class="k">eliminates waste, regulates blood volume and pressure, controls electrolytes and metabolites, regulates blood pH</span>.</p>
<table class="tbl"><tr><th>Organ</th><th>Job</th></tr>
<tr><td>Kidneys</td><td><span class="k">Filter blood</span> (retroperitoneal, under the lower ribs)</td></tr>
<tr><td>Ureters</td><td>Transport urine</td></tr>
<tr><td>Bladder</td><td>Stores and expels urine</td></tr>
<tr><td>Urethra</td><td>Drains urine from the bladder</td></tr></table>
`},
{t:"Reproductive and endocrine systems", lo:[5], y:"H", h:`
<p class="why">Know each organ's one-line job; the endocrine list splits into "pure" glands and organs that also belong to another system.</p>
<p><b>Reproductive function:</b> produce gametes; intercourse; in females, support the developing embryo/fetus.</p>
<div class="cmp"><div><h5>Female</h5><ul><li><b>Ovary</b>: gametes and hormones</li><li><b>Uterine tube</b>: receives and transports the egg/embryo</li><li><b>Uterus</b>: houses and nourishes embryo/fetus</li><li><b>Cervix</b>: opening to the uterus</li><li><b>Vagina</b>: receives the penis; passage for childbirth and menstrual flow</li></ul></div>
<div><h5>Male</h5><ul><li><b>Testis</b>: sperm and hormones</li><li><b>Epididymis</b>: sperm storage and maturation</li><li><b>Ductus deferens</b>: transports sperm</li><li><b>Seminal vesicles</b>: seminal fluid; <b>prostate</b>: prostatic fluid</li><li><b>Urethra</b>: urine and ejaculate out; <b>penis</b>: copulatory organ</li></ul></div></div>
<p><b>Endocrine function:</b> <span class="k">maintains homeostasis through circulating hormones</span>.</p>
<table class="tbl"><tr><th>Pure endocrine organ</th><th>Role</th></tr>
<tr><td>Pituitary</td><td>Acts on non-endocrine tissues; modulates other endocrine glands</td></tr>
<tr><td>Pineal</td><td>Circadian rhythms</td></tr>
<tr><td>Thyroid</td><td>Basal metabolic rate; blood Ca²⁺</td></tr>
<tr><td>Parathyroids</td><td>Blood Ca²⁺</td></tr>
<tr><td>Adrenals</td><td>Metabolism, immunity, blood pressure, stress response</td></tr></table>
<p><b>Other endocrine organs</b> (shared with another system): <span class="k">pancreas</span> (blood sugar; digestive), <span class="k">thymus</span> (immunity; lymphatic), <span class="k">gonads</span> (reproductive organs and secondary sex characteristics), <span class="k">hypothalamus</span> (controls the pituitary; nervous).</p>
`},
{t:"Musculoskeletal and nervous systems", lo:[5], y:"H", h:`
<p class="why">The nervous system's divisions (CNS/PNS, sensory/motor, somatic/autonomic) are the frame for every neuro exam and the slide's classification exercise.</p>
<p><b>Musculoskeletal function:</b> <span class="k">support the body, allow motion, protect vital organs</span> (the summary adds posture and heat production). Knowledge check: <b>cartilage</b> = smooth articulating surfaces; <b>ligaments</b> attach <span class="k">bone to bone</span>; <b>tendons</b> attach <span class="k">muscle to bone</span>; <b>bones</b> = structure and protection; <b>muscles</b> produce movement at joints; <b>joints</b> enable movement between bones.</p>
<p><b>Nervous function:</b> 1. <b>sensory input</b> (monitor stimuli through receptors), 2. <b>integration</b> (process and decide a response), 3. <b>motor output</b> (activate effectors).</p>
<ul class="tree"><li><b>CNS</b>: brain, spinal cord (integration and control)</li>
<li><b>PNS</b>: <span class="k">12 cranial and 31 spinal nerve pairs</span> (communication lines)<ul>
<li><b>Sensory (afferent)</b>: somatic and visceral sensory fibres, receptors → CNS</li>
<li><b>Motor (efferent)</b>: CNS → effectors<ul>
<li><b>Somatic</b> (voluntary) → skeletal muscle</li>
<li><b>Autonomic (ANS)</b> (involuntary) → cardiac muscle, smooth muscle, glands<ul>
<li><b>Sympathetic</b>: mobilizes during activity</li>
<li><b>Parasympathetic</b>: conserves energy, housekeeping at rest</li></ul></li></ul></li></ul></li></ul>
<p>A spinal nerve supplies a strip of skin (<span class="k">dermatome</span>) and a group of muscles (<span class="k">myotome</span>).</p>
<p><b>Classification exercise:</b> pain from skin = somatic sensory; efferent to a gland = autonomic motor; efferent to gluteus maximus = somatic motor; stomachache = visceral sensory.</p>
`}
],

rr:["Regions: cranial, thoracic cavity, abdominal cavity, pelvis and perineum, extremities.","Four quadrants via the umbilicus; liver/gallbladder RUQ, stomach/spleen LUQ, appendix RLQ.","Nine regions via midclavicular, subcostal and transtubercular planes: hypochondriac, epigastric, lumbar, umbilical, inguinal, pubic.","Retroperitoneal: kidneys, aorta, IVC.","CVS transports O₂, nutrients, hormones, removes wastes; arteries away, veins toward, capillaries exchange; apex left 5th–6th rib.","Respiratory: airway warms and moistens; alveoli exchange gas; diaphragm and intercostals for inspiration.","Lymphatic: returns leaked fluid; primary (thymus, red marrow) produce, secondary (tonsils, spleen, nodules, appendix) store lymphocytes.","Urinary: kidneys filter; ureters carry; bladder stores; urethra drains; also BP, electrolytes, pH.","Pure endocrine: pituitary, pineal, thyroid, parathyroids, adrenals. Others: pancreas, thymus, gonads, hypothalamus.","Ligament = bone to bone; tendon = muscle to bone. PNS = 12 cranial + 31 spinal pairs; somatic vs autonomic (sympathetic/parasympathetic) motor."],
cards:[["Five body regions?","Cranial, thoracic cavity, abdominal cavity, pelvis and perineum, extremities."],["Which systems live in the abdominal cavity?","Digestive and urinary."],["How are the four abdominal quadrants drawn?","A vertical median line and a horizontal line through the umbilicus."],["Quadrant of the liver and gallbladder?","Right upper quadrant."],["Quadrant of the stomach and spleen?","Left upper quadrant."],["Quadrant of the appendix?","Right lower quadrant."],["Which planes make the nine abdominal regions?","Two midclavicular (vertical); subcostal and transtubercular (horizontal)."],["Name the middle column of the nine regions, top to bottom.","Epigastric, umbilical, pubic."],["What does retroperitoneal mean? Examples?","Behind the peritoneum: kidneys, aorta, IVC."],["Function of the cardiovascular system?","Transport nutrients, O₂ and hormones to cells and remove wastes."],["Arteries vs veins?","Arteries carry blood away from the heart; veins toward it."],["Where does exchange happen in the circulation?","Capillaries."],["Where is the apex of the heart?","Left side, between the 5th and 6th ribs."],["Main site of gas exchange?","Alveoli."],["Muscles of inspiration on the slide?","Diaphragm and intercostal muscles."],["Where does lymph come from?","Excess interstitial fluid from capillaries."],["Primary lymphoid organs?","Thymus and red bone marrow (produce lymphocytes)."],["Secondary lymphoid organs?","Tonsils, spleen, aggregated lymphoid nodules, appendix (store lymphocytes)."],["Accessory digestive organs?","Teeth, tongue, salivary glands, liver, gallbladder, pancreas."],["Four functions of the urinary system?","Eliminate waste; regulate blood volume and pressure; control electrolytes and metabolites; regulate blood pH."],["Job of the epididymis?","Sperm storage and maturation."],["Job of the uterine tube?","Receive and transport the egg/developing embryo."],["Pure endocrine organs?","Pituitary, pineal, thyroid, parathyroids, adrenals."],["Which glands regulate blood calcium?","Thyroid and parathyroids."],["Which gland regulates circadian rhythm?","Pineal."],["What controls the pituitary?","The hypothalamus."],["Ligament vs tendon?","Ligament: bone to bone. Tendon: muscle to bone."],["Number of cranial and spinal nerve pairs?","12 cranial, 31 spinal."],["Somatic vs autonomic motor targets?","Somatic: skeletal muscle. Autonomic: cardiac muscle, smooth muscle, glands."],["Sympathetic vs parasympathetic?","Sympathetic mobilizes for activity; parasympathetic conserves energy and does housekeeping at rest."],["Classify a stomachache.","Visceral sensory."],["Classify efferent supply to a gland.","Autonomic motor."],["Dermatome vs myotome?","Dermatome: skin area supplied by one spinal nerve. Myotome: muscle group supplied by it."]]}
,
{id:"w2-imaging", title:"Introduction to Reading Radiologic Images and Ultrasound", who:"Leigh Gass (lesson notes)", y:3, mins:11,
big:"X-ray and CT show how much each tissue blocks ionizing X-rays (air black, bone and metal white), MRI shows radio signals from tissue in a magnet (T1, T2 or PD weighting decides what is bright), and ultrasound shows sound echoes (fluid black); each trades detail against cost, time and risk, and each has fixed reading conventions.",
los:["Demonstrate a basic awareness of conventional radiography (plain films), CT, MRI and ultrasound: their advantages, risks and the principles they are based on","Compare the general differences between plain film, CT, MRI and ultrasound","Recognize and distinguish bone, air, fluid and soft tissues as they appear on plain film, CT, MRI and ultrasound","Describe the conventions for reading conventional radiographs, ultrasound, and axial CT and MR images"],
secs:[
{t:"Conventional radiography: shadows of density", lo:[1,3], y:"H", h:`
<p class="why">Plain films are the first image ordered for most problems, and reading them means knowing why each tissue is a particular shade of grey.</p>
<p>The patient sits between an X-ray source and a detector. Tissue that blocks (absorbs) X-rays casts a "shadow"; the <b>differential absorption</b> recorded on the detector is the image.</p>
<table class="tbl"><tr><th>Opacity</th><th>Appears</th></tr>
<tr><td><span class="k">Air</span> (least dense, absorbs least)</td><td><b>Black</b></td></tr>
<tr><td>Fat, soft tissue, liquid</td><td>Shades of grey (darker)</td></tr>
<tr><td><span class="k">Bone</span> (dense)</td><td>Light grey to white</td></tr>
<tr><td>Metal (absorbs all)</td><td><b>White</b></td></tr></table>
<p><b>Thickness matters too</b>: a thicker piece of the same tissue looks whiter, because the beam passes through more of it.</p>
<ul><li><span class="k">Silhouetting</span>: a structure is seen only where it borders a different opacity (the heart's soft-tissue outline shows against the air-filled lungs). Neighbours of the same tissue blur together, so <b>muscles and tendons can't be told apart</b> and the <b>brain and internal joint structures aren't seen</b>.</li>
<li><span class="k">Summation (superimposition)</span>: 3-D anatomy is flattened to 2-D, so structures overlap and can mimic disease. Hence <span class="k">at least two views at right angles</span>.</li>
<li><b>Risk:</b> X-rays are <span class="k">ionizing</span> (they knock electrons off atoms), which can break DNA and cause cell death or mutation; dose-dependent, and low risk at diagnostic doses.</li></ul>
<p class="small">The notes' opacity chart draws soft tissue/liquid darker than fat. Fat is actually less dense than soft tissue and looks darker on a radiograph (the CT key in the same notes groups them together); the text simply says both are shades of grey.</p>
`},
{t:"Computed tomography", lo:[1,2,3], y:"H", h:`
<p class="why">CT is X-ray in slices: same physics, but no overlap and far better contrast, at the cost of a much bigger dose.</p>
<ul><li>The patient passes through a ring (<b>bore</b>) where an X-ray source and detector array <b>rotate continuously</b>, firing a fan-shaped beam. The data are thin, gap-free slices, usually <span class="k">axial</span>, that can be rebuilt in <b>any plane or in 3-D</b>.</li>
<li>Each slice is a matrix of <span class="k">voxels</span> (3-D pixels); the computer gives each voxel a grey value from its average X-ray attenuation, and can adjust contrast afterwards.</li>
<li>Appearance: <span class="k">bone white, soft tissues shades of grey, air black</span>. Different soft tissues attenuate similarly, so they can be hard to separate; bone is shown very well.</li>
<li>Advantages: <span class="k">no superimposition</span>, small lesions and fractures missed on plain film (e.g. vertebral) are seen, the brain is visible, and the heart can be captured in a single beat. Still <b>can't show internal joint structures</b>.</li>
<li>Costs and risks: more expensive than plain film; <span class="k">much larger dose of ionizing radiation</span>; not recommended in pregnancy.</li></ul>
`},
{t:"Magnetic resonance imaging", lo:[1,2,3], y:"H", h:`
<p class="why">MRI gives the most anatomical detail with no ionizing radiation; which tissue is bright depends on the weighting, a common exam question.</p>
<p>A powerful <b>magnet</b> plus pulses of <b>radio waves</b>; after each pulse the tissues give off signals that a receiver coil records. High signal = white ("bright"), intermediate = grey ("iso-intense"), low = black ("dark"). Slices are made of voxels and can be reformatted in any plane.</p>
<table class="tbl"><tr><th>Weighting</th><th>TE / TR</th><th>Shows best</th><th>Appearance</th></tr>
<tr><td><span class="k">T1</span></td><td>Short / short</td><td>Fat (often fat-suppressed to avoid artifact)</td><td>Fat-saturated T1: soft tissue grey; fluid, air and fat dark</td></tr>
<tr><td><span class="k">T2</span></td><td>Long / long</td><td><span class="k">Fluid</span>, so damaged or pathologic tissue</td><td>Fluid white; soft tissue grey; fat bright unless fat-saturated</td></tr>
<tr><td><span class="k">Proton density</span></td><td>Short TE / long TR</td><td>Dense tissue: <b>cartilage, tendon</b>, joint pain</td><td></td></tr></table>
<p><b>TE</b> (echo time) = when the signal is measured after the pulse; <b>TR</b> (repetition time) = interval between repeated pulses.</p>
<ul><li>Costs and risks: <span class="k">most expensive and slowest</span> (30–60 minutes lying still). The magnet can damage implanted electronics (<span class="k">pacemakers, cochlear implants</span>) and move <span class="k">ferromagnetic metal implants</span>, injuring surrounding tissue.</li></ul>
<p class="small">The notes' line "on a T1-weighted image ... fluid, air and fat appear as black" describes the fat-saturated T1 image shown; on a plain T1 image fat is bright, which is why it is suppressed.</p>
`},
{t:"Ultrasound", lo:[1,3,4], y:"H", h:`
<p class="why">Ultrasound is the cheapest and safest modality and the one you will hold yourself, so its greyscale and orientation rules matter early.</p>
<ul><li>A <b>transducer</b> with <span class="k">piezoelectric crystals</span> turns electricity into high-frequency sound pressure waves and, in reverse, turns returning echoes into electrical signals that a computer converts to points of light.</li>
<li>Uses: <b>anatomical</b> (structures) and <b>functional</b> (movement or speed of blood and tissue, softness or hardness of tissue); also therapy.</li>
<li>Appearance: <span class="k">high-density tissue reflects echoes = bright white</span>; <span class="k">fluid gives few or no echoes = black</span>; medium echoes = grey.</li>
<li>Costs and risks: <span class="k">no X-rays, very low risk, lowest cost</span>; risk rises with prolonged exposure or an untrained operator.</li></ul>
`},
{t:"Comparing the four modalities", lo:[2,3], y:"H", h:`
<p class="why">"Which test, and what will the tissue look like?" is the practical question; this table answers both at once.</p>
<table class="tbl"><tr><th></th><th>Plain film</th><th>CT</th><th>MRI</th><th>Ultrasound</th></tr>
<tr><td>Energy</td><td>X-rays</td><td>X-rays</td><td>Magnet + radio waves</td><td>Sound waves</td></tr>
<tr><td>Ionizing?</td><td>Yes (low)</td><td><span class="k">Yes (much higher)</span></td><td>No</td><td>No</td></tr>
<tr><td>Cost</td><td>Low</td><td>Higher</td><td><span class="k">Highest</span></td><td><span class="k">Lowest</span></td></tr>
<tr><td>Image</td><td>2-D projection (summation)</td><td>Axial slices, any plane</td><td>Slices, any plane</td><td>2-D plane under the probe</td></tr>
<tr><td>Air</td><td>Black</td><td>Black</td><td>Dark</td><td>Not described</td></tr>
<tr><td>Fluid</td><td>Grey</td><td>Grey</td><td>Dark on T1, <b>bright on T2</b></td><td><span class="k">Black</span></td></tr>
<tr><td>Bone</td><td>White</td><td><span class="k">White, best shown</span></td><td>Dark</td><td>Bright</td></tr>
<tr><td>Weak spot</td><td>Same-tissue neighbours, brain, joint interiors</td><td>Soft tissue vs soft tissue; joint interiors; dose</td><td>Time, cost, implants</td><td>Operator-dependent</td></tr></table>
<p class="small">The notes don't describe air or bone on MRI or air on ultrasound directly; the MRI keys show air dark, and bone (dense, little signal) dark is the standard appearance.</p>
`},
{t:"Reading conventions", lo:[4], y:"H", h:`
<p class="why">Left and right flip depending on the convention, and getting them wrong is how wrong-side errors start.</p>
<ul><li><b>Radiographs:</b> common views are <span class="k">AP, PA, lateral, oblique</span>. AP films are read <span class="k">as if facing the patient in anatomical position</span> (patient's right on your left). Views not in anatomical position are labelled by the <b>direction the beam passed</b> and the patient's position.</li>
<li><b>Axial CT and MRI:</b> read <span class="k">as if standing at the supine patient's feet looking toward the head</span>: anterior at the top, patient's right on the viewer's left. Slices can be shown in sagittal and coronal planes too.</li>
<li><b>Ultrasound</b> (a 2-D plane): 1) <span class="k">top of the screen = closest to the probe</span>, bottom = deeper; 2) <span class="k">left of the screen = the side of the probe with the indicator mark</span>.</li></ul>
<p>Across all of them: <b>you need anatomy</b> to recognise structures, and familiarity comes with practice.</p>
`}
],

rr:["Radiograph = differential absorption: air black, fat/soft tissue/fluid grey, bone light, metal white; thicker = whiter.","Silhouetting: an edge shows only against a different opacity. Summation: overlap in 2-D → need 2 views at right angles.","X-rays ionize: DNA damage, dose-dependent; low risk at diagnostic doses.","CT: rotating fan beam, voxels, axial slices reconstructable; bone white, air black; no superimposition; much higher dose, avoid in pregnancy.","MRI: magnet + radio waves, no ionizing radiation; most detail, most expensive, 30–60 min.","T1 (short TE/TR) shows fat; T2 (long TE/TR) shows fluid and pathology; PD (short TE, long TR) shows cartilage and tendon.","MRI contraindications: pacemakers, cochlear implants, ferromagnetic metal.","Ultrasound: piezoelectric transducer, echoes; dense = white, fluid = black; cheapest, safest.","AP films read as facing the patient; axial CT/MRI from the feet; US top = near probe, left = indicator side."],
cards:[["How is a radiograph formed?","X-rays pass through the patient; tissues absorb different amounts; the detector records what gets through (differential absorption)."],["Colour of air and metal on a radiograph?","Air black; metal white."],["Why does a thicker structure look whiter?","The beam passes through more tissue, so more radiation is absorbed."],["What is silhouetting?","A structure is visible only where it borders a different opacity (heart against lung air)."],["What can't plain films show?","Muscle vs tendon, the brain, internal joint structures."],["What is summation?","Overlap of structures in a 2-D projection that can mimic abnormality."],["Minimum number of radiographic views?","Two, at right angles."],["Why are X-rays a risk?","They are ionizing: they can break DNA, causing cell death or mutation (dose-dependent)."],["What is a voxel?","A small 3-D volume element; CT and MRI images are matrices of voxels."],["Main advantage of CT over plain film?","No superimposition, better contrast; detects small lesions and subtle fractures."],["CT appearance of bone, soft tissue, air?","Bone white, soft tissue grey, air black."],["Why avoid CT in pregnancy?","Much larger dose of ionizing radiation."],["Does MRI use ionizing radiation?","No: a magnet and radio waves."],["T1-weighted TE and TR?","Short TE, short TR; shows fat best."],["T2-weighted TE and TR?","Long TE, long TR; fluid bright, shows pathology."],["Proton density weighting?","Short TE, long TR; shows dense tissue (cartilage, tendon)."],["Why is T2 good for injury?","Fluid builds up around damaged tissue and is bright on T2."],["Three MRI safety concerns?","Pacemakers, cochlear implants, ferromagnetic metal implants."],["Most expensive and slowest modality?","MRI (30–60 minutes)."],["How does an ultrasound transducer work?","Piezoelectric crystals emit sound pressure waves and convert returning echoes to electrical signals."],["Fluid on ultrasound?","Black (few or no echoes)."],["Cheapest modality with no ionizing radiation?","Ultrasound."],["How are AP radiographs viewed?","As if facing the patient in anatomical position."],["How are axial CT/MRI images viewed?","From the supine patient's feet looking toward the head; patient's right on viewer's left."],["Ultrasound orientation rules?","Top of screen = nearest the probe; screen left = probe's indicator side."]]}
]},
{name:"5 · Evidence-based medicine", lectures:[
{id:"w2-ebm", title:"Introduction to Evidence-Based Medicine", who:"Katie Holmes, Maren Goodman (Western Libraries) and Ashley McKeown", y:3, mins:12,
big:"EBM integrates research evidence, clinical expertise and patient values through five steps (Ask, Acquire, Appraise, Apply, Assess); you ask with PICO, acquire with databases and Boolean search strings, and appraise for validity and bias, remembering that the evidence pyramid itself leaves out some people and some ways of knowing.",
los:["Define evidence-based medicine (EBM)","Identify the standard steps to develop a question and define evidence using an EBM model","Recognize levels of evidence and study designs within academic research","Recognize the biases and limitations in an evidence-based approach","Consider how epistemic injustice impacts medicine and the implications for your future professional practice","Identify relevant databases for medical research available through Western Libraries","Use and refine your search strategy using the PICO method, Boolean operators, inclusive keywords and terminology, and diverse forms of knowledge","Identify common sources of study bias in academic research","Explore traditional and anti-racist approaches to critical appraisal"],
secs:[
{t:"What EBM is: three circles and five A's", lo:[1,2], y:"H", h:`
<p class="why">The definition (three overlapping circles) and the five steps are the backbone of the module and of the in-class safe infant sleep case.</p>
<p><b>Evidence-based medicine</b> is an approach to clinical decision-making that sits at the overlap of three circles:</p>
<ul><li><span class="k">Research evidence</span></li><li><span class="k">Clinical expertise</span></li><li><span class="k">Patient values and preferences</span></li></ul>
<p>It is tied to <b>empiricism</b> (understanding reality through direct observation, measurement or experience), which is <i>one</i> way of knowing. The term was first used in 1991 by the Canadian physician Gordon Guyatt; weighing evidence was not new, but EBM made it a formal, rigorous process.</p>
<table class="tbl"><tr><th>Step</th><th>What you do</th></tr>
<tr><td><span class="k">Ask</span></td><td>Turn the need for information into an answerable question</td></tr>
<tr><td><span class="k">Acquire</span></td><td>Find the evidence</td></tr>
<tr><td><span class="k">Appraise</span></td><td>Judge its validity, impact and applicability</td></tr>
<tr><td><span class="k">Apply</span></td><td>Integrate it with clinical expertise and the patient's values and preferences</td></tr>
<tr><td><span class="k">Assess</span></td><td>Evaluate how well you did the first four steps</td></tr></table>
<p>The online module covers Ask, Acquire and Appraise; Apply and Assess are done in class with the safe infant sleep resources (a scholarly article, Canadian public health guidelines and DynaMed recommendations).</p>
`},
{t:"Asking: question types and PICO", lo:[2,7], y:"H", h:`
<p class="why">A focused (foreground) question finds relevant evidence; PICO structures the question and then becomes your search terms.</p>
<table class="tbl"><tr><th>Question type</th><th>Asks about</th></tr>
<tr><td><b>Therapy</b> (most frequent)</td><td>Whether an intervention (drug, surgery, exercise, lifestyle counselling) improves outcomes in sick patients</td></tr>
<tr><td><b>Prevention</b></td><td>Whether an intervention or exposure prevents morbidity and mortality; weigh harms as well as benefits</td></tr>
<tr><td><b>Diagnosis</b></td><td>How well a test separates people with and without a condition</td></tr>
<tr><td><b>Prognosis</b></td><td>The likelihood that a patient will develop an illness (likely course)</td></tr>
<tr><td><b>Etiology</b> (causation)</td><td>Whether an intervention or exposure causes harm</td></tr></table>
<p><span class="k">PICO</span> = <b>P</b>opulation/patient/problem, <b>I</b>ntervention, <b>C</b>omparison/control, <b>O</b>utcome.</p>
<div class="case"><b>Worked example:</b> "Does exercise in comparison with diet reduce the incidence of people with heart disease from experiencing a heart attack?"<br>P = people with heart disease (had a cardiac event); I = moderate exercise; C = dietary changes/medications; O = fewer heart attacks and lower heart disease mortality. Type: <span class="k">prevention</span>.</div>
<p class="small">The module's definitions of prognosis ("the probable cause of a patient's disease or the likelihood that they will develop an illness") and etiology overlap; read prognosis as likely course or outcome and etiology as cause or harm.</p>
`},
{t:"The evidence pyramid and the best design per question", lo:[3], y:"H", h:`
<p class="why">Knowing where a study sits on the pyramid, and which design fits which question, is the "levels of evidence" objective.</p>
<p>Rigour rises toward the top; the <span class="k">quantity of evidence falls</span> toward the top.</p>
<table class="tbl"><tr><th>Level (top to bottom)</th><th>What it is</th></tr>
<tr><td><b>Clinical practice guidelines</b></td><td>Recommendations informed by a systematic review of evidence</td></tr>
<tr><td><b>Systematic review / meta-analysis</b> (secondary, pre-appraised, filtered)</td><td>Reviews all relevant studies on a question; a meta-analysis <span class="k">combines their data into one conclusion</span></td></tr>
<tr><td><b>Randomized controlled trial</b></td><td>Participants randomly put in experimental or control groups; prospective, tests treatment</td></tr>
<tr><td><b>Cohort study</b> (observational)</td><td>Follows an exposed group over time for the outcome (prospective)</td></tr>
<tr><td><b>Case-control study</b> (observational)</td><td>Compares people with the outcome (cases) and without (controls), <span class="k">looking back</span> for risk factors; no intervention</td></tr>
<tr><td><b>Case report/series, narrative reviews, expert opinion, editorials</b></td><td>No design; single patients told as a story</td></tr>
<tr><td><b>Animal and laboratory studies</b></td><td>No humans involved</td></tr></table>
<p>If no systematic review exists, move down the pyramid to the next best form.</p>
<table class="tbl"><tr><th>Question</th><th>Optimal design (as taught)</th></tr>
<tr><td>Therapy</td><td><span class="k">RCT</span></td></tr>
<tr><td>Prevention</td><td>RCT optimal; cohort appropriate</td></tr>
<tr><td>Diagnosis</td><td>RCT</td></tr>
<tr><td>Prognosis</td><td><span class="k">Cohort study</span></td></tr>
<tr><td>Etiology</td><td>RCT, cohort or case-control</td></tr></table>
<p class="small">The module's table gives RCT as optimal for diagnosis; diagnostic accuracy questions are more usually answered by cross-sectional studies comparing a test against a reference standard. The pyramid image places guidelines above systematic reviews.</p>
`},
{t:"Bias in the evidence base: epistemic injustice", lo:[4,5], y:"H", h:`
<p class="why">The pyramid ranks methods, not whose questions get studied; this section is the module's argument for why "best evidence" can still underserve patients.</p>
<p><span class="k">Epistemic injustice</span> = injustice related to knowledge: when people "undermine, undercut, devalue, curtail, exclude, outright dismiss, or ... gaslight" someone in their capacity as a knower (Dunne 2020). Forms:</p>
<ul><li>Denying that someone's opinions are valid or reliable because of their social identity (who counts as a credible witness).</li>
<li>Erasing or destroying language, cultural practices and ways of knowing (cultural genocide of Indigenous peoples).</li>
<li>Keeping people isolated from others with similar experiences ("Me Too").</li>
<li>Not understanding needs because such people have been kept out of mainstream society (ableism).</li></ul>
<p><span class="k">Positionality</span> = the values, views and location in time and space that shape how one sees the world; tied to power and privilege. Researchers don't mirror the population: tenured faculty in Canada are <b>83% white</b> (population 67%) and <b>78% English first language</b> (58%).</p>
<p><b>Consequences:</b></p>
<ul><li><span class="k">Evidence gaps</span>: African Americans are underrepresented in family and twin studies of mood and anxiety disorders despite being 20% more likely to report serious psychological distress (Murphy 2016); women's health (e.g. endometriosis), especially racialized women's, is under-researched.</li>
<li><span class="k">Epistemicide</span>: theft or destruction of Indigenous knowledge (e.g. "Maslow's" hierarchy drawn from Blackfoot teaching); unethical research on Indigenous peoples, including <b>nutritional experiments on children in residential schools</b> in the 1940s–50s and genetic material used without consent.</li>
<li>Algorithms and search engines can suppress content from marginalized communities.</li></ul>
`},
{t:"Acquiring: databases and search strategy", lo:[6,7], y:"H", h:`
<p class="why">Knowing which tool answers which kind of question, and how to build a search string, is the practical skill you will use every week.</p>
<table class="tbl"><tr><th>Tool</th><th>Use</th></tr>
<tr><td><span class="k">DynaMed</span></td><td>Point-of-care clinical summaries by physicians; drug information, calculators; updated daily</td></tr>
<tr><td>AccessMedicine</td><td>60+ medical texts, images, self-assessment, case files</td></tr>
<tr><td><span class="k">Cochrane Library</span></td><td>Cochrane Reviews: systematic reviews and meta-analyses</td></tr>
<tr><td><span class="k">PubMed</span></td><td>National Library of Medicine; 4500+ biomedical journals</td></tr>
<tr><td>Scopus</td><td>Multidisciplinary: medicine, life, health and social sciences</td></tr></table>
<p><b>Building a search:</b> use PICO to brainstorm <b>keywords</b> and synonyms (heart attack, myocardial infarction), then combine with <span class="k">Boolean operators</span>: <b>OR</b> widens (synonyms), <b>AND</b> narrows (concepts), <b>NOT</b> excludes. Add <b>"quotation marks"</b> for phrases, <b>(brackets)</b> to group, and <b>truncation*</b> for word endings.</p>
<div class="case">("heart attack" OR "myocardial infarction") AND exercise AND diet*</div>
<p><b>Inclusive search:</b> ask what the community calls itself, what terms databases, your field and governments use, and which past terms are harmful or out of date ("red flags"). Look beyond academic literature: <b>practice guidelines, NGOs (Canadian Red Cross), IGOs (WHO, UN Refugee Agency), news and Indigenous news sources, government (Statistics Canada, PHAC, Rainbow Health Ontario), advocacy groups</b>, and people with lived experience.</p>
`},
{t:"Appraising: validity and study bias", lo:[8], y:"H", h:`
<p class="why">Before trusting a result, ask whether the study measured what it claimed (internal validity), whether it applies to your patient (external validity) and what bias could explain it.</p>
<p><span class="k">Critical appraisal</span> = "carefully and systematically examining research to judge its trustworthiness, and its value and relevance in a particular context" (Burls 2014).</p>
<div class="cmp"><div><h5>Internal validity</h5><p>Did the researchers study what they said they would, or can the result be explained by other factors?</p></div><div><h5>External validity</h5><p>= <span class="k">generalizability</span> to other situations, people, settings and measures.</p></div></div>
<table class="tbl"><tr><th>Bias</th><th>What goes wrong</th></tr>
<tr><td><span class="k">Selection</span></td><td>Participants differ systematically from the population of interest</td></tr>
<tr><td>Allocation</td><td>Systematic difference in how participants were put into intervention or control groups</td></tr>
<tr><td>Observation</td><td>Participants change behaviour because they know they are watched</td></tr>
<tr><td>Confirmation</td><td>Researchers favour information that supports their prior beliefs</td></tr>
<tr><td><span class="k">Confounding</span></td><td>Factors other than the intervention influence results</td></tr>
<tr><td><span class="k">Recall/reporting</span></td><td>Participants' recollections are inaccurate or incomplete</td></tr>
<tr><td><span class="k">Attrition</span></td><td>Participants are lost, leaving systematic differences between groups</td></tr></table>
`},
{t:"Critical appraisal tools, traditional and anti-racist", lo:[9], y:"M", h:`
<p class="why">Checklists make appraisal systematic, but the standard ones never ask who was left out; the module adds tools and approaches that do.</p>
<div class="cmp"><div><h5>Primary studies: key questions</h5><ul><li>Relevant? Adds anything new?</li><li>Clear question (population, type, outcomes)? Appropriate design?</li><li>Bias addressed? Followed the protocol?</li><li>Testable hypothesis? Correct statistics?</li><li>Do the data justify the conclusions (no firm claims from non-significant results, small samples, or association read as causation)?</li><li><span class="k">Conflicts of interest</span> and funding?</li></ul></div>
<div><h5>Reviews (CASP-style)</h5><ul><li>Focused question? Right study designs sought?</li><li>All important studies found (databases, reference lists)?</li><li>Quality of included studies assessed? Reasonable to combine?</li><li>Overall result and its <span class="k">precision (confidence intervals)</span>?</li><li>Applies to the local population? All important outcomes? Benefits worth harms and costs?</li></ul></div></div>
<p><b>Anti-racist appraisal:</b> representation is missing from standard checklists, yet underrepresentation skews results just as bad statistics do. <span class="k">Naicker's Critical Appraisal for Antiracism Tool</span> is used <b>alongside</b> standard tools to identify racial bias.</p>
<p>No appraisal tool yet covers the absence of Indigenous and other epistemologies. <span class="k">Etuaptmumk, "Two-Eyed Seeing"</span>, gifted by <b>Mi'kmaw Elder Albert Marshall</b>, means viewing the world through Indigenous ways of knowing and Western knowledge at the same time.</p>
`}
],

rr:["EBM = research evidence + clinical expertise + patient values and preferences; term coined 1991 by Gordon Guyatt (Canadian).","Five A's: Ask, Acquire, Appraise, Apply, Assess.","Question types: therapy (most common), prevention, diagnosis, prognosis, etiology.","PICO: population, intervention, comparison, outcome.","Pyramid (top down): guidelines, SR/meta-analysis, RCT, cohort, case-control, case reports/opinion, animal/lab. Rigour up, quantity down.","Best design: therapy RCT; prognosis cohort; etiology RCT, cohort or case-control.","Epistemic injustice = injustice related to knowledge; positionality shapes research; evidence gaps and epistemicide.","DynaMed (point of care), Cochrane (systematic reviews), PubMed (4500+ journals), Scopus, AccessMedicine.","Boolean: OR widens, AND narrows, NOT excludes; quotes, brackets, truncation*.","Internal vs external validity (generalizability); biases: selection, allocation, observation, confirmation, confounding, recall, attrition. Naicker's antiracism tool; Two-Eyed Seeing."],
cards:[["Three components of EBM?","Research evidence, clinical expertise, patient values and preferences."],["Who coined 'evidence-based medicine', and when?","Gordon Guyatt, a Canadian physician, in 1991."],["Philosophy EBM is tied to?","Empiricism: knowledge through observation, measurement, experience."],["The five A's of EBM?","Ask, Acquire, Appraise, Apply, Assess."],["What does the Apply step integrate?","The appraised evidence with clinical expertise and the patient's values and preferences."],["Most frequently asked question type?","Therapy (treatment)."],["What must prevention questions weigh?","Harms as well as benefits."],["What does PICO stand for?","Population/patient/problem, Intervention, Comparison/control, Outcome."],["Exercise vs diet to prevent heart attacks in heart disease: question type?","Prevention."],["Top of the evidence pyramid (as shown)?","Clinical practice guidelines, then systematic reviews/meta-analyses."],["What happens to quantity of evidence higher in the pyramid?","It decreases."],["Systematic review vs meta-analysis?","SR comprehensively reviews all relevant studies; a meta-analysis is a subset that combines their data into one conclusion."],["Cohort vs case-control?","Cohort follows an exposed group forward for the outcome; case-control compares those with and without the outcome, looking back for risk factors."],["Optimal design for a therapy question?","RCT."],["Optimal design for a prognosis question?","Cohort study."],["Define epistemic injustice.","Injustice related to knowledge: devaluing or dismissing people in their capacity as knowers."],["What is positionality?","The values, views and location in time and space that shape how one understands the world."],["Example of epistemicide by researchers on the module?","Nutritional experiments on residential school children; 'Maslow's' hierarchy taken from Blackfoot teaching."],["Database of Cochrane Reviews contains?","Systematic reviews and meta-analyses."],["Point-of-care clinical summary tool?","DynaMed."],["Define critical appraisal.","Carefully and systematically examining research to judge its trustworthiness, value and relevance in a particular context."],["Boolean OR vs AND?","OR widens (synonyms); AND narrows (combines concepts)."],["What does truncation (*) do?","Finds all word endings (diet* → diet, diets, dietary)."],["Define external validity.","Generalizability to other people, settings and measures."],["Define internal validity.","Whether the study measured what it set out to, without other explanations."],["Attrition bias?","Loss of participants leaving systematic differences between groups."],["Confounding bias?","Factors other than the intervention influence the results."],["Observation bias?","Participants change behaviour because they know they are observed."],["What does Naicker's tool add?","Questions to identify racial bias, used alongside standard appraisal tools."],["What is Two-Eyed Seeing (Etuaptmumk)?","Seeing with Indigenous and Western ways of knowing together; gifted by Mi'kmaw Elder Albert Marshall."]]}
]}
]});

// Week 3 · Genes, Growth & Nutrition (Sep 14–18, 2026)
BK.weeks.push({n:3, title:"Genes, Growth & Nutrition", blurb:"How to tell whether a child is developing and growing normally, how genetic disease is inherited, screened for and tested, and how infants should be fed and what happens when nutrients run short.", groups:[
{name:"1 · Is this child developing normally?", lectures:[
{id:"w3-nurture", title:"Nurturing Futures: A Physician's Guide to Childhood Development", who:"Dr. Farah Abdulsatar", y:2, mins:8,
big:"Development comes from nature and nurture together; the physician watches it over time (surveillance), checks higher-risk children with parent-completed tools (screening), corrects for prematurity, and refers to early intervention as soon as a delay is suspected, without waiting for a diagnosis.",
los:["Assess growth and development for age from the history and physical exam: current milestones, biopsychosocial risk factors for delay, family and medical history, and plotting growth parameters","Identify the components of the Rourke Baby Record","Demonstrate use of standardized tools for developmental assessment","List the different attachment styles between an infant and their primary caregiver","Describe the role of attachment on the infant's social development","Describe key stages in language development","Identify abnormal findings, create a problem list and choose preliminary investigations (hearing, vision, medical, genetic, social, allied health)","Analyze the history and physical findings to propose a management plan","Determine whether early intervention services are needed: anticipatory guidance, therapeutic referrals, social support, follow-up","Explain the rationale for early intervention in developmental disorders"],
secs:[
{t:"Arun: the case that ties it together", lo:[1,7], y:"M", h:`
<p class="why">The module is built around one child. Pulling the risk factors out of his story is exactly the problem-list skill the objectives ask for.</p>
<div class="case"><b>Arun, 4 years old.</b> Mother 18 years old, overwhelmed, started prenatal care only in the second trimester. Fetus measured small; ultrasounds otherwise fine; maternal serology negative. Cannabis use in pregnancy. Spontaneous preterm labour at <b>32 weeks</b>, breech vaginal delivery, APGAR 8 and 9. Birth weight <b>1.4 kg</b>, small for gestational age; 3 weeks in NICU for growth and feeding problems. Followed in Growth and Neurodevelopmental clinics and by the family doctor. Now mother is worried he is <b>behind with his speech</b>.</div>
<table class="tbl"><tr><th>Domain</th><th>Risk factors in Arun's story</th></tr>
<tr><td>Biological</td><td>Prematurity (32 weeks), small for gestational age, NICU stay, prenatal cannabis exposure</td></tr>
<tr><td>Psychological / family</td><td>Young, overwhelmed mother; possible stress affecting bonding and stimulation</td></tr>
<tr><td>Social</td><td>Late prenatal care (access, support); needs ongoing follow-up</td></tr></table>
<p><b>APGAR</b> (at 1 and 5 minutes): <b>A</b>ppearance (colour), <b>P</b>ulse, <b>G</b>rimace (reflex irritability), <b>A</b>ctivity (tone), <b>R</b>espiration. Each 0–2, total out of 10. <span class="k">7–10 normal, 4–6 may need intervention, 0–3 needs immediate resuscitation</span>. It guides initial care but does <b>not</b> predict long-term outcome.</p>
`},
{t:"Delay, global delay and the biopsychosocial model", lo:[1], y:"H", h:`
<p class="why">These definitions recur in every development question: one domain behind is a specific delay, two or more is global developmental delay.</p>
<ul><li>Development is an interplay of <b>nature</b> (genetics, inherited traits) and <b>nurture</b> (environment, upbringing, experiences).</li>
<li><b>Developmental delay</b> = failure to reach age-appropriate milestones within the expected time. It is not always permanent (some children catch up) and has many causes (genetic, medical, environmental).</li>
<li><b>Global developmental delay (GDD)</b> = <span class="k">significant delay in two or more domains</span>: gross motor, fine motor, speech/language, cognition, social/personal (and activities of daily living). Delay in one domain is a <b>specific</b> developmental delay; delay in height only is growth delay.</li></ul>
<p><b>Biopsychosocial model:</b> biological (genetics, brain development, overall health), psychological (thoughts, emotions, behaviour, temperament) and social (environment, family, culture, relationships) factors are interconnected; no single factor acts alone.</p>
<ul><li>About <span class="k">a quarter of brain development happens before birth</span>.</li>
<li><span class="k">Sensitive periods</span>: "use it or lose it". Stimulation strengthens neural circuits; without it they are eliminated.</li>
<li>The <span class="k">first three years</span> are the foundational period for brain development.</li></ul>
<p class="small">The study notes list five GDD domains; the knowledge-check feedback and the Developmental Milestones module add activities of daily living as a sixth.</p>
`},
{t:"Bonding and attachment", lo:[4,5], y:"M", h:`
<p class="why">Attachment in the first year is a strong predictor of later social-emotional development, and stranger and separation anxiety are milestones in their own right.</p>
<div class="cmp"><div><h5>Bonding</h5><p>The <b>parent's</b> intense love and emotional connection to the infant and child.</p></div><div><h5>Attachment</h5><p>A <b>lasting relationship and psychological connection</b> between parent and child, most strongly shaped in the <span class="k">first year of life</span>.</p></div></div>
<table class="tbl"><tr><th>Stage</th><th>Age</th><th>What the baby does</th></tr>
<tr><td>Asocial</td><td>Birth–6 weeks</td><td>Does not discriminate between people, but prefers humans to objects</td></tr>
<tr><td>Indiscriminate</td><td>6 weeks–6 months</td><td>More sociable, tells people apart, stronger attachment to familiar adults; <b>no fear of strangers yet</b></td></tr>
<tr><td>Specific attachment</td><td>About <span class="k">7 months</span></td><td><span class="k">Separation anxiety</span> when the primary caregiver leaves, and <span class="k">fear of strangers</span></td></tr>
<tr><td>Multiple attachment</td><td>About <span class="k">10–11 months</span></td><td>Forms extra attachments to other familiar adults (family, close friends)</td></tr></table>
<p class="small">The objective asks for attachment "styles", but the notes teach these four developmental <b>stages</b>; no attachment styles are described in the module materials.</p>
`},
{t:"Surveillance vs screening: Rourke, NDDS and ASQ-3", lo:[2,3], y:"H", h:`
<p class="why">Know which tool is which, who fills it in, the age range, and the rule for a positive result. None of them diagnoses anything.</p>
<div class="cmp"><div><h5>Developmental surveillance</h5><p>Ongoing, flexible process of observing the child and eliciting parental concerns at every visit.</p><p>Tool: <span class="k">Rourke Baby Record (RBR)</span>, the Canadian guide for routine well-child visits.</p></div><div><h5>Developmental screening</h5><p>Formal, structured assessment with a standardized tool to find children <b>at risk</b> of delay.</p><p>Tools: <span class="k">NDDS (Looksee) and ASQ-3</span>, both parent-completed.</p></div></div>
<table class="tbl"><tr><th>Tool</th><th>Ages</th><th>How it reads</th></tr>
<tr><td>Nipissing District Developmental Screen (NDDS, Looksee Checklist)</td><td>1 month–6 years</td><td>Criterion-based yes/no checklist; referral if <span class="k">two or more "No"</span> answers (these notes)</td></tr>
<tr><td>Ages & Stages Questionnaires, 3rd ed. (ASQ-3)</td><td>1 month–5.5 years</td><td>Scored; places each area in one of <span class="k">three zones</span>: on schedule, monitoring zone, or further assessment</td></tr></table>
<p>Both are for <b>screening only</b>: they allow early identification and referral, but clinical judgment is always used alongside the result. They are not just for children under 2.</p>
<p class="small">Conflict between modules: these notes say NDDS referral is recommended with two or more "No" answers; the Developmental Milestones slides say a single "no" is a positive screen.</p>
`},
{t:"Growth charts and corrected age", lo:[1], y:"H", h:`
<p class="why">Prematurity questions are easy marks if you remember two rules: correct the age for growth (and development) until 2 years, but never for vaccines.</p>
<ul><li>Canada uses the <span class="k">WHO Growth Charts</span>: based on healthy, breastfed infants from diverse ethnic backgrounds.</li>
<li>For an infant born before 37 weeks, plot growth at the <b>corrected age</b>, because standard charts are built on term infants.</li></ul>
<p class="flow"><b>Corrected age</b> = chronological age − weeks premature (40 − gestational age at birth), used <span class="k">until 24 months</span> chronological age</p>
<div class="case"><b>Arun at his 6-month visit:</b> born at 32 weeks, so 40 − 32 = 8 weeks premature. 6 months ≈ 24 weeks; 24 − 8 = 16 weeks ≈ <b>4 months corrected</b>. Plot him at 4 months.</div>
<p class="warn"><b>Immunizations follow chronological age</b> (the routine term schedule), as long as the infant is clinically stable. Do not delay vaccines for prematurity.</p>
<p class="small">After 2 years most preterm infants have caught up, so chronological age is used.</p>
`},
{t:"Work-up and early intervention", lo:[6,7,8,9,10], y:"H", h:`
<p class="why">The management plan for a suspected delay has two parallel tracks: find the cause, and start intervention now.</p>
<ul><li>Developmental disorders are among the <b>most common chronic conditions</b> of childhood, and early recognition can change a child's whole trajectory.</li>
<li>A comprehensive <span class="k">history and physical examination</span> remains the best tool; it finds the cause in about <span class="k">one third</span> of cases.</li>
<li>First-tier investigation: <span class="k">chromosomal microarray</span> for every child with GDD, intellectual disability or autism spectrum disorder.</li>
<li><b>Hearing and vision</b> are checked in any child with developmental (especially speech) concerns, since a sensory deficit can look like a delay.</li>
<li>Full diagnostic evaluation by a <b>developmental paediatrician</b> or <b>paediatric neurologist</b>, often with an interdisciplinary early-childhood team.</li></ul>
<p class="box"><b>Early intervention</b> (therapies, social work, family training) can start <span class="k">before a formal diagnosis</span>. If you suspect a delay, refer to early intervention services <b>STAT</b>.</p>
<p>The plan covers anticipatory guidance, therapeutic referrals (e.g. speech-language for Arun), social supports and follow-up.</p>
<p class="small">The objective on stages of language development is not covered in these notes; the language column of the milestone table in Developmental Milestones gives the stages.</p>
`}
],
rr:["Developmental delay = milestones not reached in the expected time; GDD = significant delay in ≥2 domains.","Domains: gross motor, fine motor, speech/language, cognition, social/personal (± activities of daily living).","About a quarter of brain development is before birth; first 3 years are foundational; sensitive periods = use it or lose it.","Bonding = parent's love for the infant; attachment = lasting two-way connection, shaped most in year 1.","Attachment stages: asocial (0–6 wk), indiscriminate (6 wk–6 mo), specific with stranger/separation anxiety (~7 mo), multiple (~10–11 mo).","Surveillance = Rourke Baby Record at every visit; screening = NDDS (1 mo–6 y) or ASQ-3 (1 mo–5.5 y), parent-completed, never diagnostic.","WHO growth charts; corrected age = chronological age − weeks premature, until 24 months; vaccines by chronological age.","APGAR at 1 and 5 min, 0–2 each: 7–10 normal, 4–6 some help, 0–3 resuscitate; doesn't predict long-term outcome.","H&P finds the cause in ~1/3; microarray is first-tier for GDD, ID or ASD; always check hearing and vision.","Refer to early intervention as soon as delay is suspected, before any diagnosis."],
cards:[["Define developmental delay.","Failure to reach age-appropriate milestones within the expected timeframe."],["Define global developmental delay.","Significant delay in two or more developmental domains."],["What is a delay in only one domain called?","A specific developmental delay."],["What does nature vs nurture mean in development?","Nature = inherited genetic traits; nurture = environment, upbringing and experiences."],["The three parts of the biopsychosocial model?","Biological (genes, brain, health), psychological (thoughts, emotions, behaviour, temperament), social (family, culture, environment, relationships)."],["How much brain development happens before birth?","About a quarter."],["What is the 'use it or lose it' principle?","In sensitive periods, stimulation strengthens neural circuits and lack of it leads to their elimination."],["Bonding vs attachment?","Bonding = parent's intense love for the infant; attachment = lasting psychological connection between parent and child, shaped mostly in year 1."],["At what age do separation anxiety and fear of strangers appear?","About 7 months (specific attachment stage)."],["At what age does the baby form multiple attachments?","About 10–11 months."],["Surveillance vs screening?","Surveillance: ongoing observation and eliciting parental concerns (Rourke Baby Record). Screening: formal standardized tool to find children at risk (NDDS, ASQ-3)."],["What is the Rourke Baby Record?","The Canadian surveillance guide used at routine well-child visits."],["NDDS age range and referral rule in the Nurturing Futures notes?","1 month to 6 years; referral if two or more 'No' answers."],["ASQ-3 age range and result zones?","1 month to 5.5 years; on schedule, monitoring zone, or further assessment."],["Why does Canada use the WHO growth charts?","They are based on healthy, breastfed infants from diverse ethnic backgrounds."],["How do you calculate corrected age, and until when?","Chronological age minus weeks premature; used until 24 months."],["Arun, born at 32 weeks, is 6 months old. Corrected age?","About 4 months (24 − 8 weeks = 16 weeks)."],["Do you correct for prematurity when giving vaccines?","No: immunizations follow chronological age if the infant is stable."],["Five components of the APGAR score?","Appearance, pulse, grimace, activity (tone), respiration."],["What APGAR total needs immediate resuscitation?","0–3."],["What fraction of developmental delays get a cause from clinical evaluation?","About one third."],["First-tier genetic test for GDD, ID or autism?","Chromosomal microarray."],["Which specialists do the full diagnostic evaluation?","Developmental paediatrician or paediatric neurologist, often with an interdisciplinary team."],["When should early intervention start?","As soon as a delay is suspected, even before a formal diagnosis."]]}
,
{id:"w3-milestones", title:"Developmental Milestones", who:"Dr. Michelle Danby", y:3, mins:12,
big:"Learn the big milestones and the age by which they must appear (red flags), watch the trajectory rather than single points, and turn observations into a developmental age and a DQ (DA ÷ CA, or ÷ corrected age if preterm), where below 0.7 is worrying.",
los:["Assess growth and development for age by eliciting and interpreting clinical findings related to the developmental trajectory, including current milestones","Learn the difference between developmental surveillance, developmental screening, and developmental disorders","Learn how to use standardized tools for developmental surveillance and developmental screening","Identify developmental age and calculate the developmental quotient","Identify abnormal findings, create a problem list, list and interpret investigations, and propose interventions and follow-up"],
secs:[
{t:"Milestones, trajectory and quality", lo:[1], y:"M", h:`
<p class="why">Sources disagree on exact ages, so the lecture tells you what actually matters: the big milestones, their upper limits, and the red flags.</p>
<ul><li>Milestones measure the progression of development and the underlying <b>brain maturity</b>; they are easily observed and compared with age norms.</li>
<li>The <span class="k">developmental trajectory</span> (sequence of milestones over time) matters more than any single milestone.</li>
<li><b>Quality</b> matters too: changes in <span class="k">tone or asymmetry</span> need careful assessment and follow-up.</li>
<li>Focus on the key milestones and the <b>upper limit of normal</b>; in practice you will have standardized tools to check details.</li></ul>
`},
{t:"Surveillance, screening, disorder", lo:[2,3], y:"H", h:`
<p class="why">Three different steps with three different tools: who gets which, and what a positive result does and doesn't mean.</p>
<table class="tbl"><tr><th>Step</th><th>For whom</th><th>Tool and how it works</th></tr>
<tr><td><b>Surveillance</b></td><td>Healthy, low-risk infants</td><td>Flexible, continuous skilled observation during routine care: elicit parental concerns, take a developmental history, observe, share concerns with other professionals. <span class="k">Rourke Baby Record</span>, 1 week–5 years.</td></tr>
<tr><td><b>Screening</b></td><td>Children at <b>higher risk</b></td><td>Specific assessments to detect problems while intervention can still change the trajectory. <span class="k">Nipissing (LookSee)</span>: parent yes/no list, 1 month–6 years, <span class="k">a single "no" = positive screen</span>. <span class="k">ASQ-3</span>: 1 month–5½ years, five areas (communication, gross motor, fine motor, problem solving, personal-social).</td></tr>
<tr><td><b>Disorder</b></td><td>Children with a positive screen</td><td>Further assessment may lead to a diagnosis. <b>Not every positive screen is a disorder.</b></td></tr></table>
<p><b>ASQ-3 scoring:</b> <span class="k">Yes = 10, Sometimes = 5, Not yet = 0</span>; six items per area, so each area totals 0–60. Plotted against cut-offs: white (above cut-off, on schedule), grey (close to cut-off: give learning activities and monitor), black (below cut-off: further professional assessment may be needed).</p>
<p>There is a wide range of typical development. <b>Longitudinal assessment</b> decides whether a delay is significant: children who are often unwell or in hospital may have <b>transient delays</b> until they recover. Children with genetic conditions often have both complex medical needs and developmental impairment.</p>
<p class="small">The Nurturing Futures notes give the NDDS referral rule as two or more "No" answers; this lecture says a single "no" is a positive screen.</p>
`},
{t:"Key milestones by age", lo:[1], y:"H", h:`
<p class="why">These are the milestones the lecturer underlined as the ones to remember; most exam questions are built from this table.</p>
<table class="tbl"><tr><th>Age</th><th>Gross motor</th><th>Fine motor</th><th>Language</th><th>Social / adaptive</th></tr>
<tr><td>Birth–1 mo</td><td>Primitive reflexes (step, Moro, Babinski)</td><td>Grasp reflex, hands fisted</td><td>Cries for needs, alert to sound</td><td>Focuses on faces</td></tr>
<tr><td>2 mo</td><td><span class="k">Lifts head</span> on tummy</td><td>Hands open half the time</td><td><span class="k">Cooing</span></td><td><span class="k">Social smile</span>, <span class="k">tracks a toy</span></td></tr>
<tr><td>4 mo</td><td>Head control sitting, rolls front to back</td><td>Hands mostly open, grasps</td><td>Vocalizes reciprocally</td><td>Turn-taking "conversations"</td></tr>
<tr><td>6 mo</td><td>Sits with support, rolls both ways</td><td><span class="k">Transfers objects</span></td><td>Tuneful vowels, turns to voice</td><td>Laughs, mouths everything, early stranger anxiety</td></tr>
<tr><td>9 mo</td><td><span class="k">Sits independently</span>, crawls</td><td><span class="k">Pincer grasp</span></td><td><span class="k">Consonant babble</span> (bababa), gestures, responds to "no"</td><td><span class="k">Object permanence</span> (peek-a-boo), separation anxiety, finger foods</td></tr>
<tr><td>12 mo</td><td><span class="k">Walks a few steps</span></td><td>Releases on request</td><td><span class="k">1 word with meaning</span>, <span class="k">responds to name</span>, 1-step command</td><td><span class="k">Follows a point</span>, cause and effect</td></tr>
<tr><td>15 mo</td><td>Walks well, <span class="k">squats</span></td><td>Tower of 2, blocks in and out of bucket</td><td><span class="k">3–5 words</span></td><td>Points at objects</td></tr>
<tr><td>18 mo</td><td>Bends to pick up without falling</td><td>Tower of 4, scribbles</td><td><span class="k">15–20 words</span>, points to body parts</td><td><span class="k">Points just to show interest</span>, brings toys to share, parallel play</td></tr>
<tr><td>2 y</td><td>Runs, climbs stairs, jumps</td><td><span class="k">Handedness established</span>, tower of 6, vertical line</td><td>50+ words, <span class="k">2-word phrases</span>, <span class="k">50% intelligible</span>, <span class="k">2-step command</span></td><td><span class="k">Simple pretend play</span>, spoon feeds, tantrums</td></tr>
<tr><td>3 y</td><td>One foot, stairs alternating up, tricycle</td><td>Circle and cross</td><td><span class="k">3–4 word phrases</span>, <span class="k">75% intelligible</span>, <span class="k">3-step commands</span>, stutter common</td><td>Cooperative and role play, counts to 3</td></tr>
<tr><td>4 y</td><td>Hops, stairs alternating down</td><td>Square, scissors</td><td><span class="k">100% intelligible</span>, tells a story</td><td>Preferred friends, elaborate fantasy</td></tr>
<tr><td>5 y</td><td>Skips, may ride a bike</td><td>Draws a person, prints name</td><td>5000 words, jokes and puns</td><td>Group of friends, follows rules</td></tr></table>
<div class="mn"><b>Intelligibility to strangers:</b> 2 years = 2/4 (50%), 3 years = 3/4 (75%), 4 years = 4/4 (100%).</div>
`},
{t:"Red flags", lo:[1,5], y:"H", h:`
<p class="why">Red flags are the upper limits: missing one is a reason to screen or refer, not to wait.</p>
<table class="tbl"><tr><th>Age</th><th>Red flag</th></tr>
<tr><td>Any age</td><td>Persistent primitive reflexes; no response to sound; <span class="k">loss of previously acquired skills</span></td></tr>
<tr><td>2 mo</td><td>No social smile or responsive vocalization</td></tr>
<tr><td>4 mo</td><td>Hands still fisted</td></tr>
<tr><td>9 mo</td><td><span class="k">Not sitting</span></td></tr>
<tr><td>15 mo</td><td><span class="k">Not pointing</span> to objects of interest or desire; <span class="k">not standing</span></td></tr>
<tr><td>18 mo</td><td><span class="k">Not walking</span>; <span class="k">no single words</span>; excessive drooling and still mouthing</td></tr>
<tr><td>&lt;2 y</td><td><span class="k">Hand preference</span> (handedness should not appear before 2)</td></tr>
<tr><td>2 y</td><td>Not putting <span class="k">2 words together</span>; lack of eye contact and engagement with other children</td></tr>
<tr><td>3 y</td><td>Not standing briefly on one foot; speech not intelligible to familiar adults</td></tr>
<tr><td>4 y</td><td>Can't hop; can't stack 10 blocks and draw a circle; can't pick the shorter or longer of two lines</td></tr></table>
<p class="small">Early hand preference suggests weakness of the other side (e.g. hemiplegia); loss of skills at any age warrants evaluation and may signal autism.</p>
`},
{t:"Developmental age, corrected age and DQ", lo:[4], y:"H", h:`
<p class="why">The DQ turns a set of observations into one number you can compare with a threshold, and the calculation (with prematurity correction) is a favourite question.</p>
<ul><li><b>Developmental age (DA)</b>: the age at which the observed milestones are typically seen.</li>
<li><b>Chronological age (CA)</b>: time since birth.</li>
<li><b>Corrected gestational age (CGA)</b> for premature infants until 2 years: <span class="k">CGA = CA − weeks or months preterm</span>.</li></ul>
<p class="flow"><b>DQ = DA ÷ CA</b> (or DA ÷ CGA if preterm) · typically developing child: <span class="k">DQ &gt; 0.7</span></p>
<p>The DQ is only an estimate; confirm with a valid screening tool.</p>
<table class="tbl"><tr><th>Case</th><th>Working</th><th>Conclusion</th></tr>
<tr><td>6-month-old born at 32 weeks</td><td>8 weeks (2 months) early, so CGA = 6 − 2 = <b>4 months</b></td><td>Meets 4-month milestones and some 6-month ones: on track for CGA, starting to catch up. Not worrying.</td></tr>
<tr><td>George, 16 months, term</td><td>DA about 9 months (8–10 acceptable): pulls to stand, cruises, sits, pincer grasp, object permanence, consonant babble. DQ = 9 ÷ 16 = <b>0.56</b></td><td><span class="k">DQ &lt; 0.7</span>: significant delay</td></tr></table>
<p class="small">Practice videos: a 3-month-old with head control, tracking, cooing and hands mostly open has a DA of 2–3 months; a 1-month-old who is fisted, not yet lifting the head, with a grasp reflex and an emerging social smile (usually closer to 6 weeks) has a DA of about 1 month.</p>
`},
{t:"Reading the cases: Rourke, Nipissing and ASQ-3", lo:[3,5], y:"H", h:`
<p class="why">The three cases show the decision you'll make in clinic: routine surveillance, reassurance after correcting for prematurity, or referral for global delay.</p>
<div class="case"><b>Case 1, 9 months.</b> Rourke and Nipissing: not seen to respond differently to people, play social games, understand short instructions, pass objects hand to hand, bang two objects or reach to be picked up. <b>Plan:</b> ask the parent about items not observed; he meets his milestones, so <b>ongoing routine surveillance</b>, no extra screening.</div>
<div class="case"><b>Case 2, 6 months, born at 32 weeks.</b> Meets most 4-month Nipissing items, only some 6-month items (struggles to push up on hands, not sitting with support). CGA = 4 months, so he is <b>on track</b> and starting to catch up.</div>
<div class="case"><b>Case 3, George, 16 months, term</b> (mild neonatal hypoglycemia, RSV admission at 3 months). Bear-walks instead of crawling, pulls to stand and cruises but doesn't stand alone.</div>
<table class="tbl"><tr><th>ASQ-3 area</th><th>Cut-off</th><th>George</th><th>Zone</th></tr>
<tr><td>Communication</td><td>16.81</td><td>15</td><td>Black</td></tr>
<tr><td>Gross motor</td><td>37.91</td><td>15</td><td>Black</td></tr>
<tr><td>Fine motor</td><td>31.98</td><td>30</td><td>Black</td></tr>
<tr><td>Problem solving</td><td>30.51</td><td>25</td><td>Black</td></tr>
<tr><td>Personal-social</td><td>26.43</td><td>35</td><td>Grey (close)</td></tr></table>
<p><b>Conclusion:</b> <span class="k">global developmental delay</span> (four areas below cut-off, one borderline), DQ 0.56, atypical bear-walk. <b>Red flags:</b> not pointing reliably at 15 months ("sometimes") and not standing independently by 15 months. Needs referral and work-up.</p>
`},
{t:"Common developmental disorders", lo:[5], y:"M", h:`
<p class="why">A positive screen leads to one of these diagnoses; each has a defining feature worth knowing.</p>
<table class="tbl"><tr><th>Disorder</th><th>Key points</th></tr>
<tr><td>Intellectual disability</td><td>Cognitive performance <span class="k">2 SD below the mean (&lt;3rd percentile)</span> plus deficits in adaptive behaviour. Mild to profound. Causes: genetic, teratogens, perinatal, acquired, social; <b>unknown in 1/3</b>. Usually evident in preschool years.</td></tr>
<tr><td>Global developmental delay</td><td>Significant delay in ≥2 domains; used for <span class="k">younger children (&lt;5 years)</span>; ID is used for older children when IQ testing is valid. Causes include Down, fragile X, Rett syndromes.</td></tr>
<tr><td>Speech and language disorders</td><td>Persistent receptive and/or expressive deficits, preschool onset, later reading and writing problems. Language <i>delay</i> is common and non-specific (normal variation, hearing loss, ID, autism, neglect).</td></tr>
<tr><td>Hearing impairment</td><td>Threshold <span class="k">&gt;20 dB</span>. Conductive is the commonest in children, usually transient. Bilateral permanent loss ≥45 dB affects language. <span class="k">Identified before 6 months do best</span>. Causes: middle-ear disease, congenital rubella or CMV, meningitis, asphyxia, kernicterus, aminoglycosides. <b>Test hearing in any child with speech, language or behaviour concerns.</b></td></tr>
<tr><td>Cerebral palsy</td><td>Motor syndromes from a <b>non-progressive</b> CNS lesion; deficits of movement and posture; presents with delayed motor milestones.</td></tr>
<tr><td>Autism spectrum disorder</td><td>Impaired verbal and non-verbal communication and social interaction, restricted repetitive behaviour. Early signs: poor eye contact, rituals, little symbolic play; echolalia can make language seem better than it is. <span class="k">Loss of language or social skills</span> needs evaluation.</td></tr>
<tr><td>Neglect</td><td>Failure to meet basic needs; delayed milestones and behaviour problems; long-term deficits without intervention.</td></tr>
<tr><td>Fetal alcohol spectrum disorder</td><td>Confirmed prenatal alcohol exposure (history or characteristic face) plus deficits in <span class="k">three or more</span> neurodevelopmental domains.</td></tr></table>
`}
],
rr:["Focus on key milestones, their upper limits and red flags; trajectory and quality (tone, asymmetry) matter most.","Surveillance (Rourke, 1 wk–5 y) for low-risk; screening (Nipissing 1 mo–6 y, ASQ-3 1 mo–5½ y) for higher-risk; screen ≠ diagnosis.","This lecture: one 'no' on the Nipissing is a positive screen. ASQ-3: Yes 10, Sometimes 5, Not yet 0; black = refer, grey = monitor.","2 mo smile and coo; 6 mo transfers; 9 mo sits, pincer, babble, object permanence; 12 mo walks, 1 word; 18 mo 15–20 words; 2 y 2-word phrases.","Intelligibility: 50% at 2, 75% at 3, 100% at 4 years.","Red flags: not sitting 9 mo; not pointing or standing 15 mo; not walking or no words 18 mo; handedness <2 y; no 2-word phrases at 2; any regression.","DQ = DA ÷ CA (÷ CGA if preterm, until 2 y); normal >0.7.","George: DA ~9 mo at 16 mo, DQ 0.56, four ASQ areas black = global developmental delay.","ID = 2 SD below mean + adaptive deficits; GDD term under 5 years; hearing loss >20 dB, test hearing in every speech delay."],
cards:[["Which matters more: individual milestones or the trajectory?","The trajectory (sequence of milestones over time)."],["Two qualitative findings that need follow-up even if milestones are met?","Changes in tone and asymmetry."],["Who gets surveillance and who gets screening?","Low-risk infants: surveillance. Higher-risk children: screening."],["Age range of the Rourke Baby Record?","1 week to 5 years."],["What counts as a positive Nipissing screen in this lecture?","A single 'no'."],["ASQ-3 scoring?","Yes 10, Sometimes 5, Not yet 0 per item; six items per area."],["ASQ-3 grey zone means? Black zone?","Grey: close to cut-off, give activities and monitor. Black: below cut-off, further professional assessment may be needed."],["Five ASQ-3 areas?","Communication, gross motor, fine motor, problem solving, personal-social."],["Why might a frequently hospitalized child seem delayed?","Transient delay from illness and a non-stimulating environment; follow longitudinally."],["Key 2-month milestones?","Lifts head on tummy, cooing, social smile, tracks a toy."],["Key 9-month milestones?","Sits independently, pincer grasp, consonant babble, object permanence."],["Key 12-month milestones?","Walks a few steps, one word with meaning, responds to name, follows a point."],["How many words at 18 months?","15–20 words with meaning."],["Speech intelligibility at 2, 3 and 4 years?","50%, 75%, 100%."],["When is handedness established, and when is it a red flag?","At 2 years; hand preference before 2 is a red flag."],["Red flag for sitting?","Not sitting by 9 months."],["Red flags at 18 months?","Not walking, no single words, excessive drooling and mouthing."],["Red flag at any age?","Loss of previously acquired skills."],["Formula for DQ?","DQ = developmental age ÷ chronological age (or corrected age if preterm)."],["DQ threshold for typical development?","Greater than 0.7."],["A 6-month-old born at 32 weeks: corrected age?","4 months (8 weeks early)."],["George is 16 months with a DA of 9 months. DQ?","0.56 (below 0.7)."],["George's ASQ-3: what do you conclude?","Global developmental delay: four areas below cut-off, personal-social borderline."],["Definition of intellectual disability?","Cognitive performance 2 SD below the mean (<3rd percentile) plus deficits in adaptive functioning."],["GDD vs intellectual disability: when is each term used?","GDD for younger children (usually <5 years); ID for older children when IQ testing is reliable."],["Hearing impairment threshold, and when do children do best?","Above 20 dB; those identified before 6 months do best."],["Most common type of hearing loss in children?","Conductive, usually transient."],["Defining feature of cerebral palsy?","Motor deficits from a non-progressive CNS lesion."],["FASD diagnosis requires?","Confirmed prenatal alcohol exposure plus deficits in three or more neurodevelopmental domains."]]}
]},
{name:"2 · Genes and inheritance", lectures:[
{id:"w3-genetics", title:"Introduction to Medical Genetics", who:"Dr. Maha Saleh", y:2, mins:7,
big:"Genetic disease can be chromosomal, single-gene, multifactorial or non-mendelian; suspect it from delay, dysmorphism, malformations, family history, recurrent losses or consanguinity, and expect the same gene to give different pictures (allelic heterogeneity, expressivity, penetrance) and different genes to give the same picture (locus heterogeneity).",
los:["Explain the basic principles of medical genetics, use appropriate terminology and apply them to patient care","Differentiate between chromosomal and single gene disorders and allelic vs locus heterogeneity","Define basic genetic principles such as penetrance, imprinting, anticipation and expressivity"],
secs:[
{t:"What medical genetics covers", lo:[1], y:"L", h:`
<p class="why">Sets the scale: genetic disease is behind a large share of pregnancy loss and paediatric admissions.</p>
<ul><li>Laboratory fields: <b>cytogenetics</b> (chromosomes), <b>molecular genetics</b> (DNA), <b>metabolic genetics</b> (inborn errors, diet-based treatment).</li>
<li>Clinical genetics (FCCMG or FRCPC) covers diagnosis, genetic counselling and care, prenatal diagnosis, cancer genetics, newborn screening, metabolic genetics, and population screening. Geneticists work with <b>MSc-trained genetic counsellors</b>.</li></ul>
<table class="tbl"><tr><th>Where genetic disease shows up</th><th>Frequency</th></tr>
<tr><td>Miscarriages (half of these have a chromosome abnormality)</td><td>15%</td></tr>
<tr><td>Congenital anomaly at birth</td><td><span class="k">3%</span></td></tr>
<tr><td>Chromosome anomaly at birth</td><td>0.6%</td></tr>
<tr><td>Paediatric admissions</td><td>10%</td></tr></table>
`},
{t:"Inheritance patterns, genotype and phenotype", lo:[1,2], y:"H", h:`
<p class="why">Every later lecture this week sorts disease into these bins, so the vocabulary has to be automatic.</p>
<table class="tbl"><tr><th>Category</th><th>Includes</th></tr>
<tr><td><b>Single gene (mendelian)</b></td><td>Autosomal dominant, autosomal recessive, X-linked</td></tr>
<tr><td><b>Chromosomal</b></td><td>Whole or part chromosomes gained, lost or rearranged (e.g. trisomy 21)</td></tr>
<tr><td><b>Multifactorial</b></td><td>Several genes plus environment</td></tr>
<tr><td><b>Non-mendelian</b></td><td>Mitochondrial, triplet repeat disorders, digenic, uniparental disomy, epigenetic (e.g. imprinting)</td></tr></table>
<ul><li><b>Genotype</b> = a person's genetic makeup. <b>Phenotype</b> = the physical manifestation of a trait or disease.</li>
<li>Scale: <span class="k">46 chromosomes → ~20,000 genes → unlimited proteins</span>. A chromosome is one long continuous DNA molecule; a gene is a segment of DNA encoding a protein.</li>
<li>Patient analogy: the genome is a <b>library of cookbooks</b>; each chromosome is a book, each gene a recipe, each protein the finished dish.</li>
<li><b>Nature vs nurture</b>: anyone who smokes can get emphysema, but smokers with <span class="k">alpha-1 antitrypsin deficiency</span> get it much more often and younger. Genes and environment act together.</li></ul>
<p class="small">Chromosomal disorders change the dose of many genes at once (often multiple anomalies and delay); single-gene disorders come from a variant in one gene and follow mendelian patterns in pedigrees.</p>
`},
{t:"When to suspect a genetic disorder", lo:[1], y:"H", h:`
<p class="why">These clues are the trigger for a family history, a referral or a genetic test.</p>
<table class="tbl"><tr><th>Clue</th><th>What it suggests</th></tr>
<tr><td>Developmental delay, <b>dysmorphic features</b>, congenital malformations</td><td>Chromosomal or syndromic cause</td></tr>
<tr><td>Positive family history (e.g. Marfan syndrome in three generations)</td><td>Pattern points to the mode of inheritance (here autosomal dominant)</td></tr>
<tr><td><span class="k">Recurrent miscarriages or stillbirths</span></td><td>A parental <span class="k">chromosomal translocation</span></td></tr>
<tr><td><span class="k">Consanguinity</span></td><td>An <span class="k">autosomal recessive</span> condition</td></tr>
<tr><td>Ancestry with founder effect</td><td>See table below</td></tr></table>
<table class="tbl"><tr><th>Population</th><th>More common disorders</th></tr>
<tr><td>Ashkenazi Jewish</td><td>Tay-Sachs, BRCA1</td></tr>
<tr><td>Mediterranean</td><td>β-thalassemia</td></tr>
<tr><td>Southeast Asian</td><td>α-thalassemia</td></tr>
<tr><td>African</td><td>Sickle cell anemia</td></tr>
<tr><td>Caucasian</td><td>Cystic fibrosis</td></tr>
<tr><td>Amish/Mennonite, Arab</td><td>Various rare disorders</td></tr></table>
<p>The X-linked pedigree on the slides (affected grandfather, unaffected daughters, affected grandson) asks the two counselling questions: <b>what are the chances it will happen again, and who is at risk?</b> Every daughter of an affected man is a carrier.</p>
`},
{t:"Allelic vs locus heterogeneity", lo:[2], y:"H", h:`
<p class="why">A classic pair of definitions that are easy to swap: allelic = same gene, locus = different genes.</p>
<div class="cmp"><div><h5>Allelic heterogeneity</h5><p>Different variants in the <b>same gene</b> → can give <b>different phenotypes</b>.</p><p><b>FGFR3</b>: G380R → <span class="k">achondroplasia</span>; K650E → <span class="k">thanatophoric dysplasia</span> (lethal).</p></div>
<div><h5>Locus heterogeneity</h5><p>Variants in <b>different genes</b> at different loci → the <b>same phenotype</b>.</p><p><span class="k">Retinitis pigmentosa</span>: over 70 genes (AD, AR and X-linked). <span class="k">Osteogenesis imperfecta</span>: COL1A1 (chromosome 17, α1 chains) or COL1A2 (chromosome 7, α2 chains), both building type I procollagen.</p></div></div>
<p>Differences in presentation between patients can come from allelic or locus heterogeneity. <b>Within one family</b> (everyone has the same variant), differences come from <b>modifying genes or the environment</b>.</p>
`},
{t:"Penetrance, expressivity, anticipation and imprinting", lo:[3], y:"H", h:`
<p class="why">These explain why a dominant condition can skip a generation, look different in relatives, or get worse down the family.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th><th>Slide example</th></tr>
<tr><td><b>Penetrance</b></td><td><span class="k">Fraction of people carrying a variant who show the phenotype</span>. Complete or incomplete (some carriers are unaffected, so it can seem to skip a generation)</td><td>Retinoblastoma</td></tr>
<tr><td><b>Expressivity</b></td><td>Variable expressivity: people with the same variant are affected to <b>different degrees</b></td><td>Neurofibromatosis type 1: a few café-au-lait macules in one person, many neurofibromas in another</td></tr>
<tr><td><b>Anticipation</b></td><td>Symptoms appear at an <span class="k">earlier age with each generation</span></td><td><span class="k">Triplet repeat disorders</span>: fragile X syndrome, Huntington disease</td></tr>
<tr><td><b>Imprinting</b></td><td>An epigenetic effect: a gene's expression depends on <span class="k">which parent</span> it came from</td><td>Listed under non-mendelian inheritance</td></tr></table>
<div class="mn">Penetrance is yes/no (affected at all?); expressivity is how much (how severe?).</div>
<p class="small">The slides list imprinting but do not define it or give an example; the definition above is a one-line clarification.</p>
`}
],
rr:["Inheritance: single gene (AD, AR, X-linked), chromosomal, multifactorial, non-mendelian (mitochondrial, triplet repeat, digenic, UPD, imprinting).","Chromosome abnormality in half of miscarriages; congenital anomaly in 3% of births; genetic cause in 10% of paediatric admissions.","46 chromosomes, ~20,000 genes, unlimited proteins.","Suspect genetic disease: delay + dysmorphism + malformations, family history, recurrent miscarriage (translocation), consanguinity (AR).","Founder effects: AJ Tay-Sachs/BRCA1; Mediterranean β-thal; SE Asian α-thal; African sickle cell; Caucasian CF.","Allelic heterogeneity: same gene, different phenotypes (FGFR3: achondroplasia vs thanatophoric dysplasia).","Locus heterogeneity: different genes, same phenotype (RP >70 genes; OI from COL1A1 or COL1A2).","Penetrance = fraction of carriers affected (retinoblastoma); expressivity = degree (NF1).","Anticipation = earlier onset each generation, triplet repeats (fragile X, Huntington)."],
cards:[["Three laboratory fields of medical genetics?","Cytogenetics, molecular genetics, metabolic genetics."],["What fraction of miscarriages have a chromosome abnormality?","About half."],["How common is a congenital anomaly at birth?","About 3%."],["Four broad categories of inheritance?","Single gene (mendelian), chromosomal, multifactorial, non-mendelian."],["Examples of non-mendelian inheritance?","Mitochondrial, triplet repeat, digenic, uniparental disomy, epigenetic (imprinting)."],["Genotype vs phenotype?","Genotype = genetic makeup; phenotype = physical manifestation of a trait or disease."],["How many chromosomes and genes?","46 chromosomes, about 20,000 genes."],["Gene-environment example on the slides?","Smokers with alpha-1 antitrypsin deficiency get emphysema more often and younger."],["Recurrent miscarriages suggest?","A parental chromosomal translocation."],["Consanguinity suggests?","An autosomal recessive condition."],["Founder disorders in Ashkenazi Jews?","Tay-Sachs disease and BRCA1."],["Thalassemia type by ancestry?","Mediterranean: β-thalassemia; Southeast Asian: α-thalassemia."],["Define allelic heterogeneity.","Different variants in the same gene, which can cause different phenotypes."],["FGFR3 example of allelic heterogeneity?","G380R causes achondroplasia; K650E causes lethal thanatophoric dysplasia."],["Define locus heterogeneity.","Variants in different genes causing the same phenotype."],["Two examples of locus heterogeneity?","Retinitis pigmentosa (over 70 genes); osteogenesis imperfecta (COL1A1 on 17 or COL1A2 on 7)."],["Why do affected members of one family differ when they share a variant?","Modifying genes or environment."],["Define penetrance.","The fraction of people carrying a variant who show the phenotype."],["Slide example of incomplete penetrance?","Retinoblastoma."],["Define variable expressivity, with the slide example.","Same variant, different severity between people; NF1."],["Define anticipation.","Onset at an earlier age (often more severe) with each generation."],["Which disorders show anticipation?","Triplet repeat disorders: fragile X syndrome, Huntington disease."],["What is imprinting?","Epigenetic effect where gene expression depends on the parent of origin."]]}
,
{id:"w3-pedigree", title:"Family History and Drawing a Pedigree", who:"", y:3, mins:7,
big:"A three-generation pedigree drawn with standard symbols turns a family history into a picture of inheritance: affected people in every generation with male-to-male transmission means autosomal dominant, one affected sibship (often with consanguinity) means autosomal recessive, and affected males linked through unaffected females means X-linked.",
los:["Outline the components of a medical pedigree and recognize patterns of inheritance associated with genetic disease","Define standard pedigree symbols","Apply standard symbols to draw a 3-generation pedigree","Interpret the possible mode(s) of inheritance of a given trait in the family"],
secs:[
{t:"What to ask: the family history", lo:[1], y:"H", h:`
<p class="why">The checklist is short and every item is a red flag for a genetic cause; the cancer criteria come up again in cancer genetics.</p>
<table class="tbl"><tr><th>Include</th><th>Red flag version</th></tr>
<tr><td><span class="k">3 generations</span>, ethnic background on both sides</td><td>Ancestry with known founder disorders</td></tr>
<tr><td>Consanguinity, neonatal deaths</td><td>Consanguinity and neonatal deaths</td></tr>
<tr><td>Presenting illness, developmental delay, autism</td><td>Developmental delay, autism</td></tr>
<tr><td>Birth defects, congenital anomalies</td><td>Same</td></tr>
<tr><td>Miscarriages, infertility</td><td><span class="k">3 or more miscarriages</span> / recurrent pregnancy loss, infertility</td></tr>
<tr><td>Cancer type and age of onset</td><td>Several relatives, <span class="k">early onset (&lt;50 years)</span>, multiple primaries in one person, cancer in the less commonly affected sex (e.g. <span class="k">male breast cancer</span>)</td></tr>
<tr><td>Early heart disease</td><td>Early heart disease, <span class="k">sudden deaths</span></td></tr></table>
`},
{t:"Pedigree symbols", lo:[2], y:"H", h:`
<p class="why">You must be able to read and draw these without a key; consultand vs proband is the classic trap.</p>
<table class="tbl"><tr><th>Symbol</th><th>Meaning and rules</th></tr>
<tr><td>Square / circle / diamond</td><td>Male / female / gender not specified. Age goes <b>below</b> the symbol, never inside.</td></tr>
<tr><td>Filled symbol</td><td>Affected (define the fill in a key). Partition the symbol if ≥2 conditions.</td></tr>
<tr><td>Number inside (e.g. 5) or "n"</td><td>Several siblings, number known or unknown. <b>Affected individuals are not grouped.</b></td></tr>
<tr><td>Diagonal slash</td><td>Deceased (note cause and age, e.g. d. 35). <b>Do not use a cross (†)</b>, which can be confused with a positive test.</td></tr>
<tr><td>Arrow</td><td><span class="k">Consultand</span>: the person seeking counselling or testing (may be unaffected).</td></tr>
<tr><td>Arrow + "P" on a filled symbol</td><td><span class="k">Proband</span>: the <b>affected</b> family member who first came to medical attention.</td></tr>
<tr><td>Symbol with slash + "SB"</td><td>Stillbirth (with gestational age and karyotype if known)</td></tr>
<tr><td>"P" inside a symbol</td><td>Current pregnancy (gestational age, karyotype below)</td></tr>
<tr><td>Small triangle</td><td>Spontaneous abortion (filled if affected); triangle with a slash = termination; "ECT" = ectopic</td></tr></table>
`},
{t:"Lines, relationships and twins", lo:[2,3], y:"M", h:`
<p class="why">The lines carry as much information as the symbols: a double line or a broken line changes the genetic story.</p>
<ul><li><b>Relationship line</b> (horizontal) joins partners; male partner on the <b>left</b> if possible. A <b>break (//)</b> means the relationship has ended.</li>
<li><span class="k">Double relationship line = consanguinity</span>; if the degree isn't obvious, write it above the line (e.g. third cousins).</li>
<li><b>Line of descent</b> drops to the <b>sibship line</b>, from which each <b>individual's line</b> hangs. Siblings go left to right in <b>birth order</b> (oldest first).</li>
<li><b>Twins</b> branch from one point: a horizontal bar between their lines = <b>monozygotic</b>; no bar = dizygotic; "?" = unknown.</li></ul>
`},
{t:"Drawing a 3-generation pedigree", lo:[3], y:"M", h:`
<p class="why">You will be asked to draw one from a history; the order of steps keeps it tidy and complete.</p>
<ol class="steps"><li>Start with the <b>proband or consultand</b> in the middle of the page; mark with an arrow.</li>
<li>Add siblings in birth order, then parents with the relationship line.</li>
<li>Add each parent's siblings and parents (grandparents) to reach <b>three generations</b>; number generations with Roman numerals.</li>
<li>Record pregnancy losses, deaths (with age and cause), consanguinity and ethnic background on each side.</li>
<li>Shade affected people and add a <b>key</b>; title it with the family name, who drew it and the date.</li></ol>
<div class="case"><b>Kruger family example:</b> Dutch on both sides. The proband (diamond, sex unspecified) has Hurler syndrome; the parents are consanguineous (double line). The father has a 4-year-old son from an earlier, ended relationship (broken line); his sister has had three miscarriages and a son. A recessive condition plus consanguinity fits.</div>
`},
{t:"Recognizing patterns of inheritance", lo:[1,4], y:"H", h:`
<p class="why">Pedigree interpretation is the testable skill of this module: three patterns, a few rules each.</p>
<table class="tbl"><tr><th>Pattern</th><th>Clues in the pedigree</th></tr>
<tr><td><b>Autosomal dominant</b></td><td>Affected people in <span class="k">every generation</span> (vertical); males and females about equal; <span class="k">all forms of transmission, including male to male</span>. A single affected person with unaffected parents can be a new dominant variant.</td></tr>
<tr><td><b>Autosomal recessive</b></td><td>Males and females about equal; affected people usually in <span class="k">one sibship in one generation</span> (horizontal); <span class="k">consanguinity</span> increases the number affected. Parents are unaffected carriers.</td></tr>
<tr><td><b>X-linked</b></td><td><span class="k">Males almost exclusively</span>; passed from carrier females to sons; <span class="k">no male-to-male transmission</span>; carrier females may be mildly or fully affected because of <b>skewed X-inactivation</b>.</td></tr></table>
<div class="mn">Male-to-male transmission rules out X-linked inheritance.</div>
`}
],
rr:["Take 3 generations: consanguinity, delays/autism, birth defects, ≥3 miscarriages, infertility, cancers and ages, early heart disease, neonatal and sudden deaths, ancestry.","Cancer red flags: several relatives, onset <50, multiple primaries, unusual sex (male breast cancer).","Square male, circle female, diamond unspecified; filled = affected; slash = deceased (never a cross).","Consultand = person seeking counselling (arrow); proband = affected person who came to attention (arrow + P).","Triangle = spontaneous abortion; slashed triangle = termination; SB = stillbirth; P = pregnancy.","Double line = consanguinity; broken line = relationship ended; siblings oldest to youngest left to right; bar = monozygotic twins.","AD: every generation, both sexes, male-to-male transmission.","AR: one sibship, both sexes, consanguinity.","X-linked: males, through carrier females, never male to male; skewed X-inactivation affects some females."],
cards:[["How many generations should a family history cover?","Three."],["Pregnancy-loss red flag?","Three or more miscarriages (recurrent pregnancy loss)."],["Four cancer red flags in a family history?","Several affected members, early onset (<50), multiple primaries in one person, cancer in the less commonly affected sex (male breast cancer)."],["Symbol for gender not specified?","Diamond."],["How is death shown, and what must you avoid?","A diagonal slash through the symbol; avoid a cross (†), which can be confused with a positive test."],["Consultand vs proband?","Consultand: person seeking counselling or testing (arrow). Proband: affected person who first came to medical attention (arrow with P)."],["How is a spontaneous abortion drawn? A termination?","Small triangle; triangle with a slash."],["What does a double relationship line mean?","Consanguinity."],["What does a break in the relationship line mean?","The relationship no longer exists."],["Order of siblings in a pedigree?","Birth order, oldest on the left."],["How are monozygotic twins shown?","Two lines from one point joined by a horizontal bar."],["Can affected siblings be grouped in one numbered symbol?","No; only unaffected individuals are grouped."],["Where does age go?","Below the symbol, not inside it."],["Three features of autosomal dominant inheritance?","Every generation affected, males and females equally, all forms of transmission including male to male."],["Three features of autosomal recessive inheritance?","Both sexes equally, affected in one sibship in one generation, more affected with consanguinity."],["Features of X-linked inheritance?","Almost only males, passed from carrier females to sons, no male-to-male transmission."],["Why can a female carrier of an X-linked condition be affected?","Skewed X-inactivation."],["Which single pedigree finding rules out X-linked inheritance?","Male-to-male transmission."],["The Kruger proband has Hurler syndrome and consanguineous parents. Likely mode?","Autosomal recessive."]]}
]},
{name:"3 · Screening and testing", lectures:[
{id:"w3-screening", title:"Genetic Screening (Newborn, Carrier and Prenatal)", who:"Dr. Maha Saleh", y:3, mins:14,
big:"Screening finds people at risk, not people with disease: Ontario screens every newborn for treatable conditions, offers carrier screening by ancestry, and offers every pregnancy non-invasive screening (eFTS, anatomy scan, NIPT for higher risk), with CVS or amniocentesis giving the definitive diagnosis.",
los:["Describe the components of the Ontario Newborn Screening Program","State the principles of population-based screening programs","Cite the components of a comprehensive family history that are relevant in the context of prenatal care","Identify risk factors present in a pregnancy that could impact on mother or child health and well-being","State the routine prenatal screening options for a low risk pregnancy"],
secs:[
{t:"Clinical diagnosis: history, exam and biochemistry", lo:[1], y:"H", h:`
<p class="why">Screening and testing come after the bedside: a good history alone can make a metabolic diagnosis, and some conditions are diagnosed by criteria with no DNA test.</p>
<p>Three ways to diagnose genetic disease: <b>clinical diagnosis</b>, <b>screening tests</b>, <b>diagnostic testing</b>.</p>
<div class="case"><b>Take a good history.</b> A young hockey player had headaches for weeks, then confusion, nausea and vomiting, and died during training season. Ammonia was markedly high: a <span class="k">urea cycle disorder</span>, unmasked by the <b>protein supplements</b> he was taking.</div>
<table class="tbl"><tr><th>Clue to a metabolic disorder</th><th>Think of</th></tr>
<tr><td>Unusual odour of breath, urine or body</td><td>PKU, maple syrup urine disease</td></tr>
<tr><td>Nausea and vomiting; avoids meat and dairy</td><td>Urea cycle defects</td></tr>
<tr><td>Hypotonia, weakness, lethargy</td><td>Mitochondrial disorder</td></tr>
<tr><td>Severe response to illness or fasting</td><td>Fatty acid oxidation disorders</td></tr></table>
<p><b>Diagnostic criteria:</b> <span class="k">NF1 is diagnosed when 2 or more criteria are met</span>: ≥6 café-au-lait macules, ≥2 neurofibromas, axillary freckling, ≥2 Lisch nodules, optic glioma, pseudoarthrosis (bony lesion), first-degree relative with NF1. No DNA test is needed, and the diagnosis guides management.</p>
<p><b>Biochemical testing</b> measures the pathway: in PKU, substrate (phenylalanine) rises, product (tyrosine) falls, and alternative products appear.</p>
`},
{t:"Screening principles: Wilson and Jungner", lo:[2], y:"H", h:`
<p class="why">The criteria explain why a condition is or isn't on a screening panel; the limitations explain why every positive screen needs a diagnostic test.</p>
<table class="tbl"><tr><th>Wilson–Jungner</th><th>Requirement</th></tr>
<tr><td>The disease</td><td><span class="k">Serious</span>, natural history understood, has an <span class="k">asymptomatic stage</span></td></tr>
<tr><td>The test</td><td>Acceptable, economical, reliable</td></tr>
<tr><td>The management</td><td><span class="k">Treatable</span>, and treatment available</td></tr></table>
<p><b>Limitations of screening tests:</b></p>
<ul><li>Generally <span class="k">not diagnostic</span>.</li>
<li><b>False positives</b>: anxiety and unnecessary investigations. <b>False negatives</b>: loss of trust in the medical system, blame.</li>
<li>Availability differs across the country; people need education about why they're screened and what results mean.</li></ul>
<p>Genetic screening comes in three forms: <b>newborn</b>, <b>specific population (carrier)</b> and <b>prenatal</b>.</p>
`},
{t:"PKU and Ontario Newborn Screening", lo:[1], y:"H", h:`
<p class="why">PKU is the model disease for newborn screening and the classic blocked-pathway question.</p>
<p><b>Phenylketonuria (PKU):</b> <span class="k">phenylalanine hydroxylase (PAH)</span> is blocked, so <span class="k">phenylalanine builds up</span> and <b>tyrosine</b> (precursor of melanin and dopa) falls. PAH needs the cofactor <b>BH4</b>, which is made from GTP and recycled by DHPR. Untreated: intellectual disability; treated early (diet): normal development. <span class="k">PKU started newborn screening</span> (Guthrie's bacterial test, 1965).</p>
<table class="tbl"><tr><th>Year</th><th>Ontario newborn screening added</th></tr>
<tr><td>1965</td><td>Guthrie test for PKU</td></tr><tr><td>1978</td><td>Congenital hypothyroidism</td></tr><tr><td>2002</td><td>Hearing screen</td></tr><tr><td>2006</td><td>18 metabolic conditions (fatty acid oxidation, amino acid, organic acid disorders) and hemoglobinopathies</td></tr></table>
<p><b>Newborn Screening Ontario</b> tests babies shortly after birth (heel-prick blood spot) for <b>treatable</b> diseases that usually show <b>no symptoms in the newborn period</b>. It identifies babies <span class="k">at risk; it is not diagnostic</span>. Screens for <span class="k">28+ metabolic disorders, mostly autosomal recessive</span>.</p>
<table class="tbl"><tr><th>Seven groups screened</th></tr>
<tr><td>1. Metabolic diseases · 2. Endocrine diseases · 3. Sickle cell disease · 4. Cystic fibrosis · 5. Severe combined immune deficiency (SCID) · 6. <span class="k">Critical congenital heart disease</span> · 7. <span class="k">Congenital hearing loss</span></td></tr></table>
<p>Panels vary by province and country and change over time.</p>
`},
{t:"Carrier screening by ancestry", lo:[2,3], y:"H", h:`
<p class="why">Ancestry decides which carrier tests to offer a couple; the pairings below are the testable ones.</p>
<table class="tbl"><tr><th>Who</th><th>Offer carrier screening for</th><th>How</th></tr>
<tr><td>European couples; personal or family history or features of CF</td><td><span class="k">Cystic fibrosis</span></td><td>Recurrent mutation analysis</td></tr>
<tr><td>Ancestry with high carrier rates; <span class="k">MCV &lt;80 fL</span>; abnormal hemoglobin on electrophoresis</td><td><span class="k">Thalassemia and hemoglobinopathies</span></td><td><b>CBC and hemoglobin electrophoresis</b></td></tr>
<tr><td>Ashkenazi Jewish couples</td><td><span class="k">Tay-Sachs</span> (1/30), <span class="k">Canavan</span> (1/37), <span class="k">familial dysautonomia</span> (1/32); SickKids panel adds Bloom, Fanconi C, mucolipidosis IV, Niemann-Pick A/B</td><td>Targeted variant panel (~95–99% detection)</td></tr>
<tr><td><span class="k">French-Canadian</span> families from Bas-St-Laurent, Gaspésie, New Brunswick</td><td><span class="k">Tay-Sachs</span> (carrier rate 1/14)</td><td></td></tr>
<tr><td>Anabaptist (Amish, Old Order Mennonite) couples</td><td>Community-specific panels at LHSC (e.g. CF, galactosemia, MSUD, MCAD deficiency)</td><td>Targeted DNA variants</td></tr></table>
<p class="small">Carrier frequencies differ between slides: the AJ slide gives Canavan 1/37 and familial dysautonomia 1/32, while the SickKids table on the next slide gives about 1/57 and 1/30 (Tay-Sachs 1/30 vs 1/29).</p>
`},
{t:"Preconception care and pregnancy risk factors", lo:[3,4], y:"H", h:`
<p class="why">Prenatal genetics starts before conception; the family history and risk factors decide who needs referral for genetic counselling.</p>
<div class="cmp"><div><h5>Primary prevention</h5><ul><li>Review personal and family history; refer early if a genetic condition is present (time to complete testing)</li><li><span class="k">Folic acid 0.8–1 mg/day</span>, from <b>3 months before</b> pregnancy through the first trimester, to reduce neural tube defects</li><li>Avoid smoking (low birth weight), alcohol (FAS), teratogenic drugs, saunas and heat</li></ul></div><div><h5>Secondary prevention</h5><ul><li>Discuss prenatal screening and diagnosis options</li></ul></div></div>
<table class="tbl"><tr><th>Risk factors to ask about</th></tr>
<tr><td>Maternal age; teratogens: alcohol, medications, <span class="k">diabetes</span>; cardiac disease, epilepsy</td></tr>
<tr><td>Reproductive history: <span class="k">recurrent miscarriages (balanced translocation carrier)</span>, stillbirth</td></tr>
<tr><td>Ethnic background: Ashkenazi (Tay-Sachs), Mediterranean/Asian (thalassemia), African (sickle cell)</td></tr>
<tr><td>Parental <span class="k">consanguinity</span> (autosomal recessive risk)</td></tr>
<tr><td>Family history of chromosomal or single-gene disorders, developmental delay, congenital anomalies</td></tr></table>
<table class="tbl"><tr><th>Maternal age</th><th>Trisomy 21 risk</th><th>Any chromosome abnormality</th></tr>
<tr><td>20</td><td>1:1650</td><td>1:525</td></tr><tr><td>30</td><td>1:900</td><td>1:385</td></tr><tr><td><b>35</b></td><td><span class="k">1:350</span></td><td>1:210</td></tr><tr><td>38</td><td>1:175</td><td>1:100</td></tr><tr><td><b>40</b></td><td><span class="k">1:100</span></td><td>1:65</td></tr></table>
`},
{t:"Prenatal screening options", lo:[5], y:"H", h:`
<p class="why">Know the order of tests, the gestational window of each, and what a positive result leads to.</p>
<p><b>Why offer it:</b> reassurance (<span class="k">&gt;97% of pregnancies have a normal outcome</span>) and options if there's a problem (anticipatory guidance, delivery planning, further diagnosis, fetal surgery, termination before 24 weeks). <b>Downsides:</b> anxiety, uncertain results, limits of screening, less enjoyment of pregnancy.</p>
<table class="tbl"><tr><th>Test</th><th>When</th><th>T21 detection</th><th>False positive</th><th>Also screens for</th></tr>
<tr><td>Nuchal translucency (NT) ultrasound alone</td><td>11–13+6 wk</td><td>69–75%</td><td>5–8.1%</td><td>T13, T18, Turner</td></tr>
<tr><td><span class="k">Enhanced first trimester screen (eFTS)</span>: NT + PAPP-A, hCG, PlGF, AFP</td><td>11–13+6 wk</td><td><span class="k">85–90%</span></td><td>3–6%</td><td>T18 (<b>not T13</b>)</td></tr>
<tr><td>Fetal anatomy scan</td><td>18–20 wk</td><td></td><td></td><td>Neural tube, abdominal wall, major heart defects, skeletal dysplasia</td></tr>
<tr><td><span class="k">NIPT</span> (cell-free fetal DNA)</td><td><span class="k">&gt;9 wk</span></td><td><span class="k">&gt;99%</span></td><td>1%</td><td>T13, T18, X, Y</td></tr></table>
<ul><li><b>NT &gt;3.5 mm</b>: higher risk of aneuploidy (T21, T13, T18, 45,X), congenital heart defect, skeletal dysplasia, <b>Noonan syndrome</b>.</li>
<li>eFTS cut-off: <span class="k">risk greater than 1 in 350 = screen positive</span>; then NIPT or invasive testing depending on gestation and wishes.</li>
<li>NIPT measures cell-free DNA in maternal blood, <b>mostly from the placenta</b>; no miscarriage risk. <b>Publicly funded</b> for: previous trisomy, maternal age ≥40, NT &gt;3.5 mm, positive eFTS, twin pregnancy. Low-risk women can pay privately.</li></ul>
<p class="flow"><b>Ontario:</b> offer every woman prenatal screening → if high risk, offer NIPT → if positive, offer diagnostic testing. NIPT is <b>not</b> a first-line screen for low-risk women (much more expensive).</p>
<p><b>Turner syndrome</b> (45,X or mosaics, isochromosome Xq) may show up as a raised NT: short stature, webbed neck, streak ovaries, infertility, visual-perceptual difficulties.</p>
`},
{t:"Invasive diagnosis: CVS and amniocentesis", lo:[5], y:"H", h:`
<p class="why">Screening gives a risk; only fetal tissue gives a diagnosis. The two procedures differ in timing, loss risk and mosaicism.</p>
<p>Invasive testing is for <b>definitive diagnosis</b>: aneuploidy and other imbalances (karyotype or microarray) or DNA for single-gene testing.</p>
<table class="tbl"><tr><th></th><th>Chorionic villus sampling</th><th>Amniocentesis</th></tr>
<tr><td>Gestation</td><td><span class="k">11–13 weeks</span></td><td><span class="k">15–20 weeks</span> or later</td></tr>
<tr><td>Sample</td><td>Chorionic villi (placenta), usually through the cervix under ultrasound</td><td>Amniotic fluid by needle through the abdomen</td></tr>
<tr><td>Miscarriage risk</td><td><span class="k">1/400 (0.25%)</span></td><td><span class="k">1/800 (0.125%)</span></td></tr>
<tr><td>Confined placental mosaicism</td><td><b>Yes</b> (placenta may differ from fetus)</td><td>No</td></tr>
<tr><td>Results</td><td>QF-PCR 2 days; final 2–3 weeks</td><td>QF-PCR 2 days; final 3–4 weeks</td></tr></table>
<p class="box">Every pregnancy should be offered screening with a full discussion of risks and benefits. Every couple has a <span class="k">2–3% chance of a baby with a congenital anomaly</span>, whatever the screening shows.</p>
`}
],
rr:["Wilson–Jungner: serious disease with known natural history and asymptomatic stage; acceptable, cheap, reliable test; available treatment.","Screening finds people at risk; it is not diagnostic (false positives cause anxiety, false negatives erode trust).","PKU: PAH blocked (cofactor BH4), phenylalanine up, tyrosine down; started newborn screening (Guthrie 1965).","Ontario NBS: 28+ metabolic (mostly AR), endocrine, sickle cell, CF, SCID, critical congenital heart disease, hearing loss.","Carrier screening: European → CF; MCV <80 or high-risk ancestry → CBC + Hb electrophoresis; AJ → Tay-Sachs, Canavan, FD; French-Canadian → Tay-Sachs (1/14).","Folic acid 0.8–1 mg/day from 3 months before conception through the first trimester.","Maternal age 35: T21 1:350; 40: 1:100.","eFTS (11–13+6 wk): NT + PAPP-A, hCG, PlGF, AFP; 85–90% T21 detection; positive if risk >1:350; screens T18, not T13.","NIPT >9 wk: >99% detection, 1% false positive; funded for high risk (prior trisomy, age ≥40, NT >3.5, positive eFTS, twins); not first line in Ontario.","CVS 11–13 wk, loss 1/400, placental mosaicism; amnio 15–20 wk, loss 1/800; baseline anomaly risk 2–3%."],
cards:[["Three ways to diagnose a genetic disease?","Clinical diagnosis, screening tests, diagnostic testing."],["A teenager on protein supplements develops vomiting, confusion and high ammonia. Diagnosis?","Urea cycle disorder."],["Unusual body or urine odour suggests?","PKU or maple syrup urine disease."],["Severe decompensation with fasting or illness suggests?","A fatty acid oxidation disorder."],["How is NF1 diagnosed?","Clinically, with 2 or more diagnostic criteria; no DNA test needed."],["Wilson–Jungner criteria for the disease?","Serious, natural history understood, has an asymptomatic stage."],["Wilson–Jungner criteria for the test and treatment?","Test acceptable, economical, reliable; disease treatable with treatment available."],["Harms of false-positive and false-negative screens?","False positive: anxiety, unnecessary tests. False negative: lost trust, blame."],["Which enzyme is blocked in PKU and what accumulates?","Phenylalanine hydroxylase; phenylalanine accumulates and tyrosine falls."],["Cofactor for phenylalanine hydroxylase?","BH4 (tetrahydrobiopterin)."],["Which disease started newborn screening?","PKU (Guthrie test, 1965)."],["Seven groups on Ontario newborn screening?","Metabolic, endocrine, sickle cell disease, CF, SCID, critical congenital heart disease, congenital hearing loss."],["Most newborn-screened metabolic disorders are inherited how?","Autosomal recessive."],["Is a positive newborn screen a diagnosis?","No: it means the baby is at risk and needs diagnostic testing."],["Who should be offered CF carrier screening?","European couples, and anyone with a personal or family history or features of CF."],["Indications and tests for hemoglobinopathy carrier screening?","High-risk ancestry, MCV <80 fL or abnormal Hb type; CBC and hemoglobin electrophoresis."],["Three diseases screened in Ashkenazi Jewish couples?","Tay-Sachs, Canavan disease, familial dysautonomia."],["Which disease is screened in French-Canadians from eastern Quebec and New Brunswick?","Tay-Sachs (carrier rate 1/14)."],["Folic acid dose and timing before pregnancy?","0.8–1 mg/day from 3 months before conception through the first trimester."],["What does recurrent miscarriage suggest in a couple?","A balanced translocation carrier."],["T21 risk at maternal age 35 and 40?","1:350 at 35; 1:100 at 40."],["What fraction of pregnancies have a normal outcome?","More than 97%."],["Components of eFTS and its timing?","NT ultrasound plus PAPP-A, hCG, PlGF, AFP; 11 to 13+6 weeks."],["eFTS detection rate for T21 and what it misses?","85–90%; screens T18 but not T13."],["What eFTS result is screen positive?","Risk greater than 1 in 350."],["NT above what value is abnormal, and what does it suggest?","NT >3.5 mm: aneuploidy, heart defect, skeletal dysplasia, Noonan syndrome."],["What does NIPT measure, and from when?","Cell-free fetal DNA (mostly placental) in maternal blood, after 9 weeks."],["NIPT detection and false-positive rate for T21?","Over 99%; about 1% false positive."],["Five indications for funded NIPT in Ontario?","Previous trisomy, maternal age ≥40, NT >3.5 mm, positive eFTS, twin pregnancy."],["Is NIPT first-line screening for low-risk women in Ontario?","No; eFTS is offered first, NIPT if high risk."],["What does the fetal anatomy scan detect, and when?","Neural tube, abdominal wall, major heart defects, skeletal dysplasia; 18–20 weeks."],["CVS: timing and miscarriage risk?","11–13 weeks; 1/400 (0.25%)."],["Amniocentesis: timing and miscarriage risk?","15–20 weeks or later; 1/800 (0.125%)."],["Which invasive test can show confined placental mosaicism?","CVS."],["Baseline risk of a congenital anomaly in any pregnancy?","2–3%."]]}
,
{id:"w3-testing", title:"Approach to Genetic Testing", who:"Dr. Maha Saleh", y:3, mins:16,
big:"Pick the test by the size of change you're looking for: karyotype sees whole chromosomes and big rearrangements (>5 Mb), FISH checks one region you already suspect, microarray finds hidden deletions and duplications (first test in developmental delay), QF-PCR gives a fast aneuploidy answer, and sequencing finds single-base changes in one gene, a panel or the exome.",
los:["Compare and contrast numerical and structural chromosomal anomalies","Understand the difference between Robertsonian and reciprocal translocation","Describe common cytogenetic diagnostic studies and how they are applied and interpreted; distinguish between karyotype, FISH and chromosomal microarray and the uses of each","Describe common molecular studies and discuss how they are applied to genetic disorders and how to interpret the results"],
secs:[
{t:"Chromosomes and how anomalies arise", lo:[1], y:"H", h:`
<p class="why">Whether an error is numerical or structural, and in meiosis or mitosis, decides both the karyotype and the recurrence risk.</p>
<ul><li>Library analogy: nucleus (library) → chromosome (bookshelf/book) = <b>cytogenetic</b> tests; DNA and gene (page and letters) = <b>molecular</b> tests.</li>
<li>Each chromosome has a short <b>p arm</b>, a <b>centromere</b>, a long <b>q arm</b> and telomeres at the ends. A normal set (46) is <b>euploid</b>.</li>
<li><span class="k">Acrocentric chromosomes: 13, 14, 15, 21, 22</span>. Their p arms hold only repetitive ribosomal DNA, with no unique genes, so <b>losing a p arm has no clinical effect</b>.</li></ul>
<table class="tbl"><tr><th>Type</th><th>Mechanism</th><th>Result</th></tr>
<tr><td><b>Numerical</b></td><td>Error of <b>meiosis</b> (I or II): nondisjunction</td><td><span class="k">Aneuploidy</span> (trisomy or monosomy) or triploidy</td></tr>
<tr><td></td><td>Error of <b>mitosis</b> after fertilization</td><td><span class="k">Somatic mosaicism</span></td></tr>
<tr><td><b>Structural</b></td><td>Error of <b>recombination</b></td><td>Deletions, duplications, translocations</td></tr></table>
<p><b>Nondisjunction:</b> homologous chromosomes (meiosis I) or sister chromatids (meiosis II) fail to separate, so a gamete carries two copies; fertilized by a normal gamete it gives a trisomy. <span class="k">Meiosis I nondisjunction is the most common cause of trisomy 21</span>.</p>
`},
{t:"Three causes of trisomy 21", lo:[1,2], y:"H", h:`
<p class="why">The three types look the same clinically, but the recurrence risk is completely different, which is why a karyotype always follows a rapid test.</p>
<table class="tbl"><tr><th>Type</th><th>%</th><th>Karyotype</th><th>Recurrence and notes</th></tr>
<tr><td><b>Nondisjunction</b></td><td><span class="k">93%</span></td><td>47,XY,+21 (three free 21s)</td><td>No need to test parents. Recurrence <span class="k">at least 1% for any aneuploidy</span>, higher after maternal age 40</td></tr>
<tr><td><b>Robertsonian translocation</b></td><td><span class="k">5%</span></td><td>46,XY,der(14;21)(q10;q10),+21: extra 21 attached to a 14</td><td>Same features. <span class="k">Check parents</span>: if one is a carrier, recurrence is <span class="k">high</span></td></tr>
<tr><td><b>Mosaic</b></td><td><span class="k">2%</span></td><td>46,XY[20]/47,XY,+21[10]: 20 normal cells, 10 trisomic</td><td>Mitotic error after conception; <b>may be milder</b> and diagnosed later</td></tr></table>
<p>A <span class="k">Robertsonian translocation</span> joins two <b>acrocentric</b> chromosomes (13, 14, 15, 21, 22) at their centromeres; the p arms are lost harmlessly, so a carrier with 45 chromosomes is <b>balanced</b> and healthy. At meiosis a carrier can make six kinds of gamete: normal, balanced carrier, or unbalanced (trisomy or monosomy 14 or 21). Only the normal, balanced carrier and trisomy 21 outcomes are usually seen in live births.</p>
<p class="small">The objective asks you to contrast Robertsonian with <b>reciprocal</b> translocations, but the slides don't cover reciprocal ones. In brief: a reciprocal translocation swaps segments between any two chromosomes (not just acrocentrics), with no loss of material in the balanced carrier.</p>
`},
{t:"Chromosome disorders you should know", lo:[1], y:"H", h:`
<p class="why">Each has a short signature list; match the photo or vignette to the karyotype.</p>
<table class="tbl"><tr><th>Disorder</th><th>Karyotype</th><th>Key features</th></tr>
<tr><td><b>Trisomy 13 (Patau)</b></td><td>47,+13</td><td><span class="k">Midline defects</span> (holoprosencephaly, omphalocele, heart), cleft lip/palate, <b>polydactyly</b>, <b>cutis aplasia</b> (scalp defect), severe delay; 80–90% die in year 1</td></tr>
<tr><td><b>Trisomy 18 (Edwards)</b></td><td>47,+18</td><td>Frequent <b>cardiac defects</b>, <span class="k">overlapping (clenched) fingers</span>, <span class="k">rocker-bottom feet</span>, small jaw and mouth, low-set ears, small (&lt;5 lb), marked delay; 80–90% die in year 1</td></tr>
<tr><td><b>Turner</b></td><td><span class="k">45,X</span> (commonest); 45,X/46,XX; 46,X,i(Xq); 45,X/46,XY (watch for <b>gonadoblastoma</b>)</td><td>Puffy hands and feet at birth, <b>webbed neck</b>, <span class="k">coarctation of the aorta</span>, short stature, primary amenorrhea and infertility (<b>streak ovaries</b>), <b>normal intelligence</b></td></tr>
<tr><td><b>Klinefelter</b></td><td><span class="k">47,XXY</span></td><td>Tall, gynecomastia, <b>small testes</b>, infertility, may have learning disability, often normal appearance</td></tr>
<tr><td><b>22q11.2 deletion (DiGeorge)</b></td><td>Microdeletion (normal karyotype)</td><td><span class="k">Cleft palate, congenital heart defect, hypocalcemia, immunodeficiency</span></td></tr></table>
<p><b>How microdeletions and duplications arise:</b> unequal crossing over between <b>two</b> misaligned homologous chromosomes (at repeated sequences) gives one chromosome an <b>interstitial duplication</b> and the other a matching <b>interstitial deletion</b>.</p>
`},
{t:"Karyotype (G-banding)", lo:[3], y:"H", h:`
<p class="why">The oldest test and still the one that shows chromosome structure, which is why it confirms a rapid aneuploidy result.</p>
<p><b>Karyotype</b> = an image of a person's chromosomes arranged in pairs by standard classification. <b>G-banding</b> stains condensed chromosomes (trypsin + Giemsa) to give each a band pattern.</p>
<ol class="steps"><li>Blood in <b>sodium heparin</b>; culture with <b>PHA</b> to stimulate T lymphocytes (usually 72 h).</li>
<li><b>Colchicine</b> arrests cells in metaphase.</li>
<li>Hypotonic solution and fixative; drop on slides; stain with trypsin and Giemsa.</li>
<li>Microscope analysis; digital capture and karyotyping.</li></ol>
<p>Nomenclature: <span class="k">46,XY</span> = total number, comma, sex chromosomes. Groups by size: A (1–3), B (4–5), C (6–12, X), D (13–15), E (16–18), F (19–20), G (21–22, Y).</p>
<p><b>When to order chromosome studies:</b> congenital anomalies; stillbirth or neonatal death of unknown cause; disorders of sex development (e.g. 46,XY baby girl with testes); infertility or amenorrhea (Klinefelter, Turner). Resolution: only large changes (about <span class="k">&gt;5 Mb</span>).</p>
<p class="small">The ISCN group slide lists group D as 13–15, 21–22; standard grouping puts 21–22 (and Y) in group G.</p>
`},
{t:"FISH", lo:[3], y:"H", h:`
<p class="why">FISH is precise but blind: it answers only the question you ask it.</p>
<p><b>Fluorescence in situ hybridization</b>: DNA is heated to separate the strands, then a fluorescent <b>probe</b> binds (hybridizes) only where the sequence is complementary.</p>
<table class="tbl"><tr><th>Probe type</th><th>Shows</th></tr>
<tr><td>Locus-specific</td><td>A single region (two dots in a normal cell)</td></tr>
<tr><td>Centromeric (alphoid repeat)</td><td>Copy number of a whole chromosome; works in non-dividing (interphase) cells</td></tr>
<tr><td>Whole-chromosome paint</td><td>The whole chromosome lit up (rearrangements)</td></tr></table>
<div class="case"><b>22q11.2 example:</b> normal G-banded karyotype. FISH with a green control probe and a red probe for the HIRA gene region: one chromosome 22 shows both signals, the other <b>only green</b> = deletion. Written <b>46,XY.ish del(22)(q11.2q11.2)(HIRA-)</b>: DiGeorge syndrome.</div>
<p class="warn"><b>"You have to know what you are FISHing for":</b> FISH detects deletions or duplications <span class="k">only in the region probed</span>.</p>
`},
{t:"Chromosomal microarray", lo:[3], y:"H", h:`
<p class="why">Microarray is the first genetic test for a child with developmental delay, and reading its result line is a likely exam task.</p>
<ul><li>Patient DNA is amplified, labelled and hybridized to an array of probes (e.g. a <b>SNP array</b>); the signal at each probe shows normal copy number, a <b>deletion</b> or a <b>duplication</b> genome-wide.</li>
<li>Results are interpreted against databases (DGV, DECIPHER, OMIM, PubMed and others).</li>
<li><span class="k">Order for moderate to severe developmental delay and multiple congenital anomalies</span>. For a child with developmental delay the best test is <span class="k">microarray</span> (not MRI, a gene panel or a karyotype).</li></ul>
<p><b>Normal result:</b> <span class="k">arr(1-22)x2,(XY)x1</span> = two copies of chromosomes 1–22, one X and one Y.</p>
<div class="case"><b>Noah, 4 years:</b> GDD (functioning at 2 years), dysmorphic features, congenital heart defect, unremarkable family history. Result <b>17p11.2(16,590,716–20,441,358)x3</b>: band 17p11.2, bases 16.6 to 20.4 million, <b>three copies</b> = a <span class="k">3.8 Mb duplication</span>: <b>Potocki-Lupski syndrome</b>.</div>
<p><b>Reporting (ACMG, 5 classes):</b> pathogenic, likely pathogenic, <span class="k">variant of uncertain significance (VUS)</span>, likely benign, benign.</p>
<p><b>A VUS</b> (e.g. a 305 kb deletion at 6q22.1 containing one brain-expressed gene not yet linked to disease, in an adult with autism): ask (1) are there OMIM disease genes in the region? (2) deletion or duplication (duplications less likely significant unless large)? (3) <b>was it inherited</b>? (4) how distinctive is the phenotype (delay is not specific)? <span class="k">Parental samples</span> are needed.</p>
<p class="small">The slide defines a DNA microarray as measuring "expression levels of large numbers of genes"; that describes an expression array. The clinical chromosomal microarray (the SNP array in the slide's figure) measures DNA copy number.</p>
`},
{t:"QF-PCR for rapid aneuploidy", lo:[4], y:"H", h:`
<p class="why">When a quick answer matters (a prenatal sample, a sick newborn, ambiguous genitalia), QF-PCR answers in about 2 days, but it can't replace the karyotype.</p>
<ul><li><b>Quantitative fluorescence PCR</b> amplifies polymorphic markers on <span class="k">chromosomes 13, 18, 21 and the sex chromosomes</span> and compares peak sizes.</li>
<li>Normal (disomic): two peaks 1:1. Trisomic: <b>three peaks 1:1:1</b> or <b>two peaks 2:1</b>. One peak = uninformative.</li>
<li>Results in <span class="k">48 hours</span> (amniotic fluid to diagnosis within a working day).</li>
<li>Uses: amniotic fluid samples, suspected trisomy 13, 18 or 21, ambiguous genitalia (XX or XY?).</li></ul>
<p><b>Limitations:</b> no information on structure, so a follow-up <b>karyotype</b> is needed to confirm nondisjunction and rule out a <b>translocation</b> (for recurrence risk); <b>tissue culture</b> is needed to rule out mosaicism.</p>
<p class="flow"><b>Case:</b> suspected trisomy 21 → <b>QF-PCR</b> for a rapid answer → confirmed → <b>G-band karyotype</b> to find the type</p>
`},
{t:"Molecular tests: sequencing, panels and exome", lo:[4], y:"H", h:`
<p class="why">Single-gene disorders are invisible to chromosome tests; the resolution scale tells you which test can see which size of change.</p>
<table class="tbl"><tr><th>Test</th><th>Smallest change it sees</th></tr>
<tr><td>Karyotype</td><td>&gt;5 Mb</td></tr><tr><td>Microarray</td><td>Down to about 10 kb</td></tr><tr><td>Single-gene tests: PCR, Southern blot, MLPA, sequencing</td><td><span class="k">Down to 1 base pair</span></td></tr></table>
<table class="tbl"><tr><th>Variant type</th><th>Effect (example from AUG GCC TGC...)</th></tr>
<tr><td>Silent</td><td>Codon changes, same amino acid</td></tr>
<tr><td>Missense</td><td>One amino acid changed</td></tr>
<tr><td>Nonsense</td><td>Codon becomes a <b>stop</b>: protein truncated</td></tr>
<tr><td>Frameshift</td><td>Insertion or deletion of a base shifts the reading frame; every amino acid after it changes</td></tr></table>
<ul><li><b>DNA (Sanger) sequencing</b> reads one gene base by base. Variants are classified with the <b>ACMG five-tier</b> system (pathogenic to benign).</li>
<li><b>Gene panels</b>: many genes for one phenotype at once (labs include LHSC, SickKids, GeneDx).</li>
<li><b>Exome sequencing</b>: all exons (the protein-coding <span class="k">~1% of the genome</span>; whole genome sequencing covers the rest). "Where's Waldo": single gene easy to search, panel harder, exome a huge crowded picture.</li></ul>
<p><b>Limitations:</b> cost and turnaround time; a <span class="k">negative result doesn't rule out the condition</span> (tests are &lt;100% sensitive, another undiscovered gene may cause it, or the variant may lie in an untested part of the gene).</p>
`}
],
rr:["Acrocentric chromosomes: 13, 14, 15, 21, 22 (p arms only rDNA; losing them is harmless).","Numerical = meiotic nondisjunction (aneuploidy) or mitotic error (mosaicism); structural = recombination errors.","T21: nondisjunction 93% (meiosis I most common; recurrence ≥1%), Robertsonian 5% (test parents; high recurrence if carrier), mosaic 2% (milder).","Robertsonian = fusion of two acrocentrics, e.g. 46,XY,der(14;21)(q10;q10),+21.","T13: midline defects, cleft, polydactyly, cutis aplasia. T18: heart defects, overlapping fingers, rocker-bottom feet. Both 80–90% die in year 1.","Turner 45,X: webbed neck, coarctation, short, streak ovaries, normal IQ. Klinefelter 47,XXY: tall, gynecomastia, small testes.","22q11.2 deletion: cleft palate, heart defect, hypocalcemia, immunodeficiency; found by FISH or microarray, not karyotype.","Karyotype >5 Mb; FISH only the probed region; microarray first test for DD/MCA; sequencing down to 1 bp.","Microarray: arr(1-22)x2,(XY)x1 normal; x3 = duplication, x1 = deletion; VUS needs parental samples.","QF-PCR: 13, 18, 21, X, Y in 48 h; follow with karyotype (translocation) and culture (mosaicism).","ACMG: pathogenic, likely pathogenic, VUS, likely benign, benign; a negative gene test doesn't exclude disease."],
cards:[["Which chromosomes are acrocentric?","13, 14, 15, 21 and 22."],["Why does losing the p arm of an acrocentric chromosome cause no disease?","It holds only repetitive ribosomal DNA, no unique genes."],["Numerical vs structural chromosome anomalies: mechanism?","Numerical: nondisjunction in meiosis (aneuploidy) or mitosis (mosaicism). Structural: recombination errors."],["Most common cause of trisomy 21?","Meiosis I nondisjunction."],["Three causes of trisomy 21 and their frequencies?","Nondisjunction 93%, Robertsonian translocation 5%, mosaicism 2%."],["Recurrence risk after nondisjunction trisomy 21?","At least 1% for any aneuploidy (higher after maternal age 40); parents need not be tested."],["What is a Robertsonian translocation?","Fusion of two acrocentric chromosomes (13, 14, 15, 21, 22) at the centromere."],["Karyotype of translocation trisomy 21 on the slide?","46,XY,der(14;21)(q10;q10),+21."],["Why karyotype the parents in translocation Down syndrome?","If one is a balanced carrier, recurrence risk is high."],["Read 46,XY[20]/47,XY,+21[10].","Mosaic trisomy 21: 20 normal cells and 10 trisomic cells."],["Hallmark of trisomy 13?","Midline defects (holoprosencephaly, omphalocele, heart), plus cleft lip/palate, polydactyly, cutis aplasia."],["Hand and foot signs of trisomy 18?","Overlapping (clenched) fingers and rocker-bottom feet."],["Turner syndrome: commonest karyotype and four features?","45,X; webbed neck, coarctation of the aorta, short stature, streak ovaries with infertility (normal intelligence)."],["Which Turner karyotype needs monitoring for gonadoblastoma?","45,X/46,XY mosaicism."],["Klinefelter karyotype and features?","47,XXY; tall, gynecomastia, small testes, infertility, possible learning disability."],["Four features of 22q11.2 deletion?","Cleft palate, congenital heart defect, hypocalcemia, immunodeficiency."],["How do interstitial deletions and duplications arise?","Unequal crossing over between two misaligned homologous chromosomes."],["Steps of a karyotype?","Heparin blood, PHA culture ~72 h, colchicine (metaphase), hypotonic and fixative, trypsin-Giemsa stain, microscopy."],["Four indications for chromosome studies?","Congenital anomalies, unexplained stillbirth or neonatal death, disorders of sex development, infertility or amenorrhea."],["Resolution of a karyotype?","About >5 Mb."],["Main limitation of FISH?","It detects changes only in the region the probe targets."],["Read 46,XY.ish del(22)(q11.2q11.2)(HIRA-).","Normal karyotype, but FISH shows a 22q11.2 deletion (DiGeorge)."],["Best genetic test for a child with developmental delay?","Chromosomal microarray."],["Read arr(1-22)x2,(XY)x1.","Normal male microarray: two copies of 1–22, one X, one Y."],["Read 17p11.2(16,590,716–20,441,358)x3.","3.8 Mb duplication of 17p11.2 (Potocki-Lupski syndrome)."],["Five ACMG classes?","Pathogenic, likely pathogenic, variant of uncertain significance, likely benign, benign."],["Four questions for a microarray VUS?","OMIM disease genes in the region? Deletion or duplication? Inherited? How distinctive is the phenotype?"],["What does QF-PCR test, and how fast?","Copy number of chromosomes 13, 18, 21, X and Y; about 48 hours."],["Next step after QF-PCR confirms trisomy 21?","G-band karyotype (to rule out a translocation and give recurrence risk)."],["What is a nonsense variant?","A codon changes to a stop codon, truncating the protein."],["What is a frameshift?","An insertion or deletion not in multiples of three that changes every amino acid downstream."],["What is the exome?","All exons, the protein-coding ~1% of the genome."],["Why doesn't a negative gene test rule out a disease?","Imperfect detection, another undiscovered gene, or a variant in an untested part of the gene."]]}
]},
{name:"4 · Feeding and nutrition", lectures:[
{id:"w3-nutrition", title:"Introduction to Nutrition", who:"", y:2, mins:6,
big:"Macronutrients (carbohydrate, protein, fat) give energy at 4, 4 and 9 kcal/g; micronutrients (16 minerals, 13 vitamins) give none but run the chemistry; population needs are set as DRIs (EAR for half the population, RDA = EAR + 2 SD for 97.5%), and Canada's 2019 Food Guide gives principles rather than servings.",
los:["Understand general concepts in nutrition, including macronutrients and micronutrients","Know the basic metabolism and functions of macronutrients and micronutrients","Understand key nutrition recommendations in Canada's Food Guide","Consider the complexities of healthy food choices and current dietary trends"],
secs:[
{t:"Macronutrients and micronutrients", lo:[1,2], y:"H", h:`
<p class="why">Dietary risks are among the top three risk factors for death and disability in Canada; the energy values and vitamin classes are the testable core.</p>
<p><b>Nutrients</b> are substances the body needs for its basic functions, mostly obtained from the diet. Each has one or more of three functions: <b>provide energy</b>, <b>build body structure</b>, <b>regulate chemical processes</b>.</p>
<div class="cmp"><div><h5>Macronutrients (large amounts)</h5><ul><li>Carbon-based; broken down to make ATP. Energy measured in kilocalories (food-label "calories")</li><li><span class="k">Carbohydrate 4 kcal/g · protein 4 kcal/g · fat (lipid) 9 kcal/g</span></li><li><b>Alcohol 7 kcal/g</b>, but not a nutrient (no essential function; must be detoxified)</li><li>Water is sometimes counted as a macronutrient but has no carbon and no energy</li></ul></div>
<div><h5>Micronutrients (small amounts)</h5><ul><li><span class="k">No energy</span>; act as cofactors or parts of enzymes (coenzymes)</li><li><span class="k">16 essential minerals, 13 essential vitamins</span></li><li><b>Trace minerals</b> (mg or less): molybdenum, selenium, zinc, iron, iodine</li><li><b>Macrominerals</b> (hundreds of mg): calcium, magnesium, potassium, sodium, phosphorus</li></ul></div></div>
<table class="tbl"><tr><th>Vitamins</th><th>Members</th></tr>
<tr><td><b>Water-soluble</b> (9)</td><td><span class="k">Vitamin C and the B vitamins</span>: thiamine, riboflavin, niacin, pantothenic acid, pyridoxine, biotin, folate, cobalamin</td></tr>
<tr><td><b>Fat-soluble</b> (4)</td><td><span class="k">A, D, E, K</span></td></tr></table>
<table class="tbl"><tr><th>Deficiency</th><th>Disease</th></tr>
<tr><td>Niacin</td><td><span class="k">Pellagra</span></td></tr><tr><td>Vitamin C</td><td><span class="k">Scurvy</span></td></tr><tr><td>Vitamin A</td><td><span class="k">Night blindness</span></td></tr><tr><td>Vitamin D</td><td><span class="k">Rickets</span></td></tr></table>
<p class="small">The module says the body "does not synthesize or produce nutrients"; some are made in the body, e.g. vitamin D3 in sunlit skin (Common Nutritional Deficiencies).</p>
`},
{t:"Dietary Reference Intakes", lo:[1,3], y:"H", h:`
<p class="why">The difference between EAR, RDA, AI and UL, and the formula linking EAR to RDA, is a straightforward exam item.</p>
<p>Health Canada and the US set <b>Dietary Reference Intakes (DRIs)</b> together since 1995: <b>quantitative</b> advice for professionals (Dietary Guidelines give <b>qualitative</b> advice to the public).</p>
<table class="tbl"><tr><th>DRI</th><th>Definition</th></tr>
<tr><td><b>EAR</b> (Estimated Average Requirement)</td><td>Meets the needs of <span class="k">50%</span> of the population; needs research evidence; must be set <b>first</b></td></tr>
<tr><td><b>RDA</b> (Recommended Dietary Allowance)</td><td><span class="k">EAR + 2 SD</span>: meets the needs of <span class="k">97.5%</span>; used to assess diet quality. Only 2.5% need more</td></tr>
<tr><td><b>AI</b> (Adequate Intake)</td><td>Used when there isn't enough evidence for an EAR: a level that appears adequate in a defined group</td></tr>
<tr><td><b>UL</b> (Tolerable Upper Intake Level)</td><td>Highest daily intake unlikely to harm almost anyone</td></tr></table>
`},
{t:"Canada's Food Guide and Dietary Guidelines", lo:[3], y:"M", h:`
<p class="why">The 2019 guide changed the advice you give patients: no food groups or serving counts, just principles.</p>
<p>The <b>2019 Food Guide</b> removed the <b>four food groups</b> and the <b>number of daily servings</b>.</p>
<ul><li>Eat plenty of <b>vegetables and fruits, whole grains and protein foods</b>; choose <span class="k">plant-based protein more often</span>.</li>
<li>Choose foods with healthy (unsaturated) fats instead of saturated fat.</li>
<li><b>Limit highly processed foods</b> (excess sodium, free sugars, saturated fat).</li>
<li><span class="k">Make water your drink of choice</span>; replace sugary drinks.</li>
<li>Use food labels; be aware that marketing influences choices.</li></ul>
<table class="tbl"><tr><th>Canada's Dietary Guidelines (for ages 2 and up; for professionals and policy makers)</th></tr>
<tr><td><b>1.</b> Nutritious foods (fresh, frozen, canned or dried) are the foundation of healthy eating; plant protein more often; unsaturated over saturated fat; water to drink</td></tr>
<tr><td><b>2.</b> Processed or prepared foods and drinks high in sodium, free sugars or saturated fat undermine healthy eating and shouldn't be consumed regularly</td></tr>
<tr><td><b>3.</b> Food skills (cooking, reading labels) are needed to navigate the food environment</td></tr></table>
<p>Considerations: cultural food traditions, individual energy needs (activity), environmental impact. People with specific needs may need a dietitian.</p>
`},
{t:"Barriers and dietary trends", lo:[4], y:"L", h:`
<p class="why">Advice only works if the patient can follow it; ask about these barriers before prescribing a diet.</p>
<p><b>Barriers to healthy food choices:</b> cost and financial uncertainty, lack of time, rationing food within the family, distance to healthy food and lack of transport, lack of nutrition knowledge and skills.</p>
<p>Healthy eating depends on social and physical environments (income, food skills, government policy); every sector (agriculture, education, housing, transport, food industry, social services) has a role.</p>
<p><b>Trends:</b> food abundance brought obesity and diabetes, and with them fad diets. Evidence-based approaches favour whole foods and activity. Trends to review: intermittent fasting, gluten-free, DASH, ketogenic, Mediterranean and paleo diets.</p>
`}
],
rr:["Nutrients provide energy, structure or regulation.","Carbohydrate 4, protein 4, fat 9, alcohol 7 kcal/g; alcohol isn't a nutrient; water has no energy.","Micronutrients: no energy, act as cofactors; 16 minerals, 13 vitamins.","Trace minerals: Mo, Se, Zn, Fe, I. Macrominerals: Ca, Mg, K, Na, P.","Water-soluble: C + B vitamins; fat-soluble: A, D, E, K.","Niacin → pellagra; C → scurvy; A → night blindness; D → rickets.","EAR = 50% of people; RDA = EAR + 2 SD = 97.5%; AI if no EAR; UL = safe upper limit.","2019 Food Guide: no food groups or servings; plants, whole grains, plant protein, water, limit processed food, read labels.","Barriers: cost, time, rationing, access/transport, knowledge."],
cards:[["Three functions of nutrients?","Provide energy, contribute to body structure, regulate chemical processes."],["Energy per gram: carbohydrate, protein, fat, alcohol?","4, 4, 9 and 7 kcal/g."],["Why isn't alcohol a nutrient?","It serves no essential function and must be broken down and excreted to avoid toxicity."],["Do micronutrients provide energy?","No; they act as cofactors or coenzymes."],["How many essential minerals and vitamins?","16 minerals and 13 vitamins."],["Name three trace minerals.","Any of molybdenum, selenium, zinc, iron, iodine."],["Name three macrominerals.","Any of calcium, magnesium, potassium, sodium, phosphorus."],["Fat-soluble vitamins?","A, D, E, K."],["Water-soluble vitamins?","Vitamin C and the B vitamins (thiamine, riboflavin, niacin, pantothenic acid, pyridoxine, biotin, folate, cobalamin)."],["Niacin deficiency causes?","Pellagra."],["Define EAR.","Intake meeting the needs of 50% of the population."],["How is the RDA calculated, and what share does it cover?","EAR + 2 SD; covers 97.5% of the population."],["Which must be set first, EAR or RDA?","The EAR."],["When is an AI used?","When evidence is insufficient to set an EAR."],["Define UL.","Highest daily intake unlikely to cause adverse effects in almost everyone."],["Two things the 2019 Food Guide removed?","The four food groups and the number of daily servings."],["Drink of choice in Canada's Food Guide?","Water."],["Three Canadian Dietary Guidelines?","Nutritious foods as the foundation; limit foods high in sodium, free sugars, saturated fat; food skills."],["Five barriers to healthy food choices?","Cost, time, rationing within the family, access/transport, knowledge and skills."]]}
,
{id:"w3-feeding", title:"Fundamentals of Infant Feeding", who:"", y:3, mins:12,
big:"Breastfeed exclusively to 6 months and continue to 2 years (but fed is best), give every breastfed baby vitamin D and add iron-rich foods at 6 months, mix formula exactly, plot growth on WHO charts (corrected age if preterm) and judge the trend, and start solids when the baby shows readiness at about 6 months.",
los:["Describe infant feeding recommendations for term and preterm infants for both energy and micronutrients","Explore different feeding practices and their appropriateness","Assess dietary intake for an infant of a given age and size and determine whether it is adequate for normal growth","Explain and assess growth parameters and goals for infants","Recognize infants and practices at nutritional risk"],
secs:[
{t:"Breastfeeding: recommendations and support", lo:[1,2], y:"H", h:`
<p class="why">The core recommendation and the five things a physician can do to support it come up in every infant-feeding question.</p>
<ul><li>Newborns can be breastfed (at the breast or expressed breast milk, EBM, in a bottle), formula fed, or both.</li>
<li><span class="k">CPS and WHO: exclusive breastfeeding to 6 months, and breastfeeding for up to 2 years</span>.</li>
<li><span class="k">Fed is best</span>: not every caregiver can breastfeed; formula can replace or top up breastfeeding if growth isn't supported.</li>
<li>Breast milk adds <b>microbiota and antibodies</b> to its macronutrients.</li></ul>
<p><b>How physicians raise breastfeeding rates and duration:</b></p>
<ol class="steps"><li><span class="k">Skin-to-skin contact</span> at birth.</li>
<li><span class="k">Early initiation</span> within a couple of hours of birth.</li>
<li>Lactation support: educate, <b>observe a feed</b> and give feedback.</li>
<li>Hospital policies promoting the above (WHO <b>Ten Steps to Successful Breastfeeding</b>).</li>
<li>Routine <b>follow-up after discharge</b>.</li></ol>
<p>Physicians, nurses and lactation consultants all share this role. <b>Is breastfeeding going well?</b> Plot weight on a growth chart (trajectory), and check the baby is active when awake and voiding and stooling regularly.</p>
`},
{t:"What breast milk lacks: vitamin D and iron", lo:[1,5], y:"H", h:`
<p class="why">Two supplements, two different rules; both deficiencies return in the next module's case.</p>
<table class="tbl"><tr><th>Nutrient</th><th>Rule</th><th>Why</th></tr>
<tr><td><span class="k">Vitamin D</span></td><td><span class="k">All breastfed infants</span> need a vitamin D supplement</td><td>Prevents vitamin D deficiency and <b>rickets</b></td></tr>
<tr><td><span class="k">Iron</span> (term)</td><td>From <span class="k">6 months</span>, iron-rich solid foods</td><td>Iron stores from the mother last about 6 months</td></tr>
<tr><td><span class="k">Iron</span> (preterm)</td><td>Iron <b>supplement</b> once on full feeds</td><td>Lower stores at birth, faster growth</td></tr></table>
<p class="warn"><b>No honey before 12 months</b>: risk of <span class="k">infant botulism</span>.</p>
`},
{t:"Infant formula: types and mixing", lo:[2,5], y:"H", h:`
<p class="why">Wrong mixing is a common, fixable cause of poor growth, and the first thing to check in a formula-fed baby who isn't gaining.</p>
<table class="tbl"><tr><th>Form</th><th>Preparation</th><th>Notes</th></tr>
<tr><td>Ready to feed</td><td>None</td><td>Most expensive</td></tr>
<tr><td>Concentrate</td><td>Mix with <b>equal parts</b> sterile water</td><td>Water: rolling boil 2 minutes, cool to room temperature</td></tr>
<tr><td>Powder</td><td>Mix with sterile water, measured carefully</td><td><b>Powder is not sterile</b></td></tr></table>
<p class="box">Incorrect mixing → <span class="k">growth faltering, electrolyte imbalance or dehydration</span>. The <span class="k">first step</span> for a formula-fed infant with poor weight gain is <b>reviewing how the formula is prepared</b>. Formula-dispensing machines are never recommended (over- or under-concentration).</p>
<p>Standard formulas in Canada: Similac Advance, Enfamil A+, store brands. <b>Most infants don't need special formulas</b>, and switching formula hasn't been shown to help colic.</p>
<table class="tbl"><tr><th>Special formula</th><th>Used for</th></tr>
<tr><td>Hydrolyzed whey (100% whey)</td><td>Lower osmolality, may improve gastric emptying</td></tr>
<tr><td>Soy</td><td>Vegetarian families, lactase deficiency, <span class="k">galactosemia</span></td></tr>
<tr><td>Lactose-free / lower lactose</td><td>Cow's milk-based, lactose removed</td></tr>
<tr><td>Protein hydrolysate (Nutramigen, Alimentum, Pregestimil)</td><td><span class="k">Cow's milk protein allergy</span>, intact-protein sensitivity, fat malabsorption</td></tr>
<tr><td>Free amino acid (Puramino, Neocate)</td><td>Severe allergy, FPIES, malabsorption, bowel resection, intestinal failure</td></tr></table>
<p class="small">Hydrolysate and amino acid formulas cost more; some are covered by the Ontario Drug Benefit.</p>
`},
{t:"Growth charts and normal growth", lo:[3,4], y:"H", h:`
<p class="why">Judging growth means plotting correctly and knowing the normal rates; one point means little, the trend means a lot.</p>
<ul><li><span class="k">WHO Growth Charts for Canada</span>: a standard of <b>optimal</b> growth from children in Brazil, Ghana, India, Norway, Oman and the USA, with the <span class="k">breastfed child as the norm</span> (0–24 months data: exclusively/predominantly breastfed ≥4 months, breastfed ≥12 months, solids started at 4–6 months).</li>
<li>Preterm infants: plot at <span class="k">corrected gestational age until 2 years</span> (born at 36 weeks, now 2 months old → plot at 1 month).</li>
<li>Under 2: <b>supine length</b> on an infant stadiometer; over 2: standing height.</li>
<li>Look at the <span class="k">trend, not one data point</span>.</li>
<li>Specialized charts: <b>Fenton</b> (preterm, to 50 weeks), Turner, Prader-Willi, cerebral palsy. Children with <b>trisomy 21 are plotted on the WHO chart</b>.</li></ul>
<table class="tbl"><tr><th>Parameter</th><th>Normal</th></tr>
<tr><td>Newborn weight</td><td>Loses <span class="k">5–10%</span> on days 1–3; back to birth weight by <span class="k">10–14 days</span></td></tr>
<tr><td>Infant weight</td><td>Track velocity (g/day); <span class="k">doubles birth weight by 4–5 months, triples by 1 year</span></td></tr>
<tr><td>Child weight</td><td>2–3 kg/year from age 2 to puberty</td></tr>
<tr><td>Length/height</td><td>Birth <b>50 cm</b>; 4 years <b>100 cm</b>; then 5–8 cm/year to puberty</td></tr>
<tr><td>Head circumference</td><td>Birth <b>35 cm</b>; grows <span class="k">2 cm/month for the first 3 months</span></td></tr></table>
<div class="case"><b>Lexie</b>, born at 32 weeks, now 15 months: weight 9.2 kg, length 75 cm, HC 43.8 cm. Corrected age = 15 − 2 = <b>13 months</b>. Plotted at 13 months: length 50th, weight 50th, HC 10th percentile.</div>
`},
{t:"Diet history and readiness for solids", lo:[3,5], y:"H", h:`
<p class="why">The diet history finds most feeding problems; the readiness signs tell parents when to start solids.</p>
<table class="tbl"><tr><th>Infant diet history</th></tr>
<tr><td>1. Food record or 24-hour recall of feeds</td></tr><tr><td>2. Breast or formula: which brand and <b>how it's prepared</b></td></tr><tr><td>3. When solids started and what has been introduced</td></tr><tr><td>4. <b>Iron and vitamin D supplements</b></td></tr><tr><td>5. Other fluids</td></tr><tr><td>6. Feeding milestones</td></tr></table>
<div class="cmp"><div><h5>Family factors</h5><ul><li>Access to food (money, transport)</li><li>Caregivers involved, role of meals, family stressors</li><li>Food knowledge, culture, food safety</li></ul></div><div><h5>Child factors</h5><ul><li>Temperament, picky eating, appetite</li><li>Chewing/swallowing, texture progression, developmental level</li><li>Allergies, GI symptoms, reflux</li></ul></div></div>
<p><b>Readiness for solids</b> (usually by <span class="k">about 6 months</span>): sits with little support, <b>good head control</b>, opens mouth, leans forward for food, brings toys to mouth, interested in family eating.</p>
<p>Eating is a social opportunity: feeding should be <b>pleasurable and never forced</b>.</p>
`},
{t:"The picky eater", lo:[2,5], y:"M", h:`
<p class="why">A very common parental worry; the answer is usually reassurance plus a clear division of responsibility.</p>
<ul><li><span class="k">25–35%</span> of toddlers and preschoolers are called picky; most have an appetite appropriate for their growth.</li>
<li>Growth slows after year 1 (year 1: about 7 kg and 21 cm; year 2: 2.3 kg and 12 cm; ages 2–5: 1–2 kg and 6–8 cm a year), so <b>appetite falls normally</b>. Parents may mistake the 50th percentile for "normal".</li>
<li>Toddlers are <b>neophobic</b> but accept new foods with repeated neutral exposure. Excess milk or juice, sweets and grazing kill appetite; pressure, bribes and punishment backfire.</li>
<li>Evaluate: detailed history, 3–7 day dietary record, full exam with weight, height and BMI against earlier values. <b>If the child looks well and grows normally, it's physiological.</b> Organic causes start abruptly and affect all foods.</li></ul>
<p class="box"><b>Division of responsibility:</b> <span class="k">parents decide what food is offered; the child decides how much</span>. Small portions (about 1 tablespoon per food per year of age), snacks midway between meals with no juice, no grazing, about 20 minutes at the table, no distractions, family meals, no coercion. Appetite stimulants are not indicated; toddler formulas are no substitute for food.</p>
`}
],
rr:["Exclusive breastfeeding to 6 months, continue up to 2 years (CPS, WHO); fed is best.","Promote breastfeeding: skin-to-skin, early initiation, lactation support (observe a feed), supportive hospital policy, follow-up after discharge.","All breastfed infants get vitamin D; term infants need iron-rich foods from 6 months; preterm infants get iron once on full feeds.","No honey before 12 months (botulism).","Formula: ready-to-feed, concentrate 1:1 with sterile water, powder (not sterile); poor gain → first check preparation.","Soy for galactosemia; hydrolysate for cow's milk protein allergy; amino acid for severe allergy or intestinal failure.","WHO charts, breastfed child as the norm; correct for prematurity until 2; trend over single points.","Lose 5–10% by day 3, regain by 10–14 days; double by 4–5 mo, triple by 1 y; HC 35 cm at birth, +2 cm/month for 3 months.","Solids at ~6 months when sitting with support, head control, leans forward, interested.","Picky eater: parents decide what, child decides how much; reassure if growing well."],
cards:[["CPS/WHO breastfeeding recommendation?","Exclusive breastfeeding to 6 months, continuing up to 2 years."],["What does 'fed is best' mean?","If breastfeeding doesn't support growth, formula is appropriate; feeding the baby matters most."],["Five ways physicians can increase breastfeeding?","Skin-to-skin at birth, early initiation, lactation support with observed feeds, supportive hospital policies, follow-up after discharge."],["Two signs breastfeeding is going well?","Good weight trajectory on the growth chart; active when awake, voiding and stooling regularly."],["Which supplement does every breastfed infant need?","Vitamin D."],["When does a term infant need an iron source, and why?","From 6 months, when maternal iron stores run out; give iron-rich solids."],["Iron for preterm infants?","Iron supplement once on full feeds."],["Why no honey before 12 months?","Risk of infant botulism."],["How is concentrated formula mixed?","With equal parts sterile water."],["Is powdered formula sterile?","No."],["Three consequences of incorrectly mixed formula?","Growth faltering, electrolyte imbalance, dehydration."],["First step for a formula-fed infant with poor weight gain?","Review how the formula is prepared."],["Does switching formula help colic?","No."],["Which formula is used in galactosemia?","Soy formula."],["Formula for cow's milk protein allergy?","Protein hydrolysate (e.g. Nutramigen, Alimentum)."],["What is the normative model in the WHO Growth Charts for Canada?","The breastfed child."],["Until what age is corrected age used for plotting?","2 years."],["How is length measured under 2 years?","Supine on an infant stadiometer."],["Normal newborn weight loss and recovery?","5–10% in days 1–3; back to birth weight by 10–14 days."],["When does an infant double and triple birth weight?","Double by 4–5 months, triple by 1 year."],["Average length at birth and at 4 years?","50 cm and 100 cm."],["Head circumference at birth and early growth?","35 cm; grows about 2 cm/month for the first 3 months."],["Which chart do children with trisomy 21 use?","The WHO growth chart."],["Lexie, born at 32 weeks, is 15 months. Plotting age?","13 months corrected."],["Six signs of readiness for solids?","Sits with little support, good head control, opens mouth, leans forward for food, brings objects to mouth, interested in family eating."],["What share of toddlers are called picky eaters?","25–35%."],["Division of responsibility in feeding?","Parents decide what food is offered; the child decides how much to eat."],["Picky eater who looks well and grows normally: management?","Reassure (physiological fall in appetite) and counsel on meal structure."]]}
,
{id:"w3-deficiency", title:"Common Nutritional Deficiencies", who:"Dr. Melanie Schmidt", y:3, mins:14,
big:"Most infants who don't grow aren't getting enough in, but the history sorts the rest into higher needs, losses or malabsorption, and altered growth potential; measure properly, read weight-for-length and velocity, remember wasting is reversible and stunting isn't, and look for the usual hidden culprits: iron and vitamin D.",
los:["Assess growth using a standardized tool and propose appropriate anticipatory guidance","Identify abnormal findings, create a problem list, propose and interpret investigations, interventions and follow-up","Identify the most common nutritional deficiencies associated with undernutrition in an infant with growth failure, and develop a diagnostic pathway for evaluating them","Describe the symptoms of common nutritional deficiencies and when and in whom they are likely to occur"],
secs:[
{t:"Defining undernutrition", lo:[3], y:"H", h:`
<p class="why">Wasting, stunting and underweight are different measurements with different meanings; mixing them up is a classic error.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Malnutrition</td><td>Deficiency, excess or imbalance of energy or nutrients: includes undernutrition, micronutrient lack, overweight and obesity</td></tr>
<tr><td>Undernutrition</td><td>Imbalanced nutrition or abnormal use of nutrients causing harm to tissue function or body size/composition (from low intake, inflammation, malabsorption, losses, altered metabolism)</td></tr>
<tr><td><span class="k">Wasting</span></td><td><b>Low weight-for-height</b>: usually recent, severe weight loss (acute starvation or disease)</td></tr>
<tr><td><span class="k">Stunting</span></td><td><b>Low height-for-age</b>: failure to reach linear growth potential (chronic)</td></tr>
<tr><td>Underweight</td><td>Low weight-for-age: a composite of stunting and/or wasting, hard to interpret alone</td></tr>
<tr><td>Failure to thrive</td><td><span class="k">Children not growing as expected</span></td></tr>
<tr><td>Faltering growth</td><td>Fall in z-score (e.g. <span class="k">&gt;1 SD</span>) of a measurement</td></tr>
<tr><td>Cachexia</td><td>Ongoing loss of muscle mass, only partly reversible with nutrition</td></tr></table>
`},
{t:"Why infants fail to grow: four causes", lo:[2,3], y:"H", h:`
<p class="why">Most causes of infant growth failure come out of the history if you walk through these four groups.</p>
<table class="tbl"><tr><th>Group</th><th>Examples and clues</th></tr>
<tr><td><b>Inadequate intake</b> (<span class="k">most common</span>)</td><td>Psychosocial (maternal depression, food insecurity, literacy, unusual beliefs); <b>incorrect formula preparation</b>; poor suck/chew/swallow (latch, milk supply, choking, uncoordinated suck-swallow); reflux</td></tr>
<tr><td><b>Increased needs</b></td><td>Heart or lung disease (tires with feeds, breaks off to breathe); kidney disease; hyperthyroidism (maternal Graves, irritability, tachycardia, sweating); immunodeficiency; IBD</td></tr>
<tr><td><b>Losses / malabsorption</b></td><td>Pancreatic insufficiency, e.g. <b>cystic fibrosis</b> (oily, foul stools); <b>cow's milk protein enteropathy</b> (diarrhea or constipation, blood, perianal fissures, eczema; can present as poor growth alone); celiac disease (only after gluten exposure); inborn errors of metabolism</td></tr>
<tr><td><b>Altered growth potential</b></td><td>Genetic syndromes (trisomy 21, Turner, Noonan); ex-preterm, IUGR</td></tr></table>
<p class="small">The slides write "Tanner Sd" in this list and "Tanner" among the specialty growth charts; Turner syndrome is meant (it has its own growth chart, as in Infant Feeding).</p>
`},
{t:"Measuring and interpreting growth", lo:[1], y:"H", h:`
<p class="why">Bad measurements create false alarms; the right chart and the right ratio prevent unnecessary work-ups.</p>
<p><b>Parameters:</b> weight, length/height, head circumference (to 3 years), weight-for-length (WFL) or BMI, and <span class="k">growth velocity (the most important)</span>. Extras: mid-upper arm circumference, segmental lengths (knee-heel, tibia) when length can't be measured, skinfolds.</p>
<ul><li>Weigh <b>naked</b> on the <b>same calibrated scale</b> (clothes or a wet diaper falsely improve growth).</li>
<li>Under 2: <b>supine length</b> on a firm surface with an infantometer, one person holding the head and one stretching the legs. Over 2: standing height against a wall.</li>
<li>Head circumference: non-stretch tape at the widest part (forehead above the brows, just above the ears); repeat.</li></ul>
<table class="tbl"><tr><th>Age</th><th>Chart</th></tr>
<tr><td>Preterm</td><td><b>Fenton</b>; corrected age until 2 years</td></tr>
<tr><td>0–2 years</td><td>WHO length, weight, HC and WFL</td></tr>
<tr><td>&gt;2–3 years</td><td>WHO or CDC height, weight, BMI</td></tr>
<tr><td>Conditions</td><td>Specific charts (e.g. achondroplasia, Turner); arm circumference charts and z-score tapes</td></tr></table>
<p><b>Reading WFL/BMI:</b> a <b>proportionately small</b> child (BMI near 50th) growing at normal velocity is probably just genetically small; a child <span class="k">underweight for height (WFL or BMI &lt;3rd centile)</span> is more likely truly malnourished. In chronic malnutrition length falls too, so BMI can look deceptively proportionate.</p>
<p><b>Labs:</b> low protein makes plasma micronutrient levels falsely low; RBC levels reflect chronic intake, plasma levels acute intake; paediatric ranges are often extrapolated from adults. Symptoms appear only after stores are depleted; iron and zinc intakes reach only 70–80% of the DRI at the population level.</p>
`},
{t:"Protein-energy malnutrition", lo:[3,4], y:"H", h:`
<p class="why">The wasting-before-stunting sequence tells you how long a child has been undernourished, and whether the damage can be undone.</p>
<p class="flow">Mild protein-calorie malnutrition → <b>low weight first (wasting)</b> → if chronic, <b>length falls too (stunting)</b> · with treatment <span class="k">wasting is reversible, stunting is not</span></p>
<p>Undernutrition affects muscle and organs, with physical, metabolic and neurodevelopmental effects. Severe protein-energy malnutrition is rare in Canada (highest in sub-Saharan Africa).</p>
<div class="cmp"><div><h5>Marasmus</h5><p>Inadequate <b>calories of all kinds</b>, including protein. Muscle is broken down for energy; viscera spared. <span class="k">"Skin and bones"</span>.</p></div><div><h5>Kwashiorkor</h5><p>Mainly inadequate <b>protein</b> with adequate energy (e.g. after weaning). Visceral protein lost; <span class="k">diffuse edema</span> from low plasma protein.</p></div></div>
`},
{t:"Samuel: from enteropathy to iron and vitamin D deficiency", lo:[1,2,3], y:"H", h:`
<p class="why">The case walks through the whole objective list: assess growth, build a differential, investigate, treat and follow up.</p>
<div class="case"><b>Samuel, 3 months.</b> Term, birth weight 3.4 kg, exclusively breastfed 7–8 times a day, yellow seedy stools, mild eczema from 2 months; well-off, experienced parents; mother has peanut allergy, father had childhood asthma. Weight 4.85 kg (<span class="k">&lt;3rd centile</span>), WFL &lt;3rd, length 60 cm and HC 40 cm preserved → <b>mild or acute malnutrition</b>.</div>
<p>He feeds well, can suck and swallow, diet is right for age, but has <b>loose mucousy stools and perianal fissures</b>: likely <b>malabsorption</b>. Differential: cow's milk protein enteropathy, early Crohn disease, pancreatic insufficiency (CF, usually found on newborn screen). Most likely: <span class="k">milk protein-induced enteropathy</span> (mucus, fissures, adequate intake, atopy).</p>
<ul><li>Immune reaction to cow's milk protein → gut inflammation → malabsorption. The proteins pass into <b>breast milk</b>.</li>
<li><b>Not lactose intolerance</b> (carbohydrate malabsorption, no immune mechanism).</li>
<li><span class="k">Not a reason to stop breastfeeding</span>: mother removes all dairy protein and takes a <b>calcium supplement</b>.</li></ul>
<p>At 4 and 6 months: catch-up growth. At <b>9 months</b> (still breastfed, mother dairy-free, a few vegetables, "natural" unprocessed diet): weight back to the 3rd centile, velocity low, length and HC preserved, <b>soft chipped nails</b>.</p>
<table class="tbl"><tr><th>First bloodwork for growth concern</th></tr>
<tr><td>CBC, <b>ferritin</b>, albumin, pre-albumin, zinc, <b>25-OH vitamin D</b> (best initial screen), TSH, bilirubin, ALT</td></tr></table>
<p>Result: <span class="k">iron deficiency anemia and vitamin D deficiency</span>. Anemia raises heart rate and burns calories; low vitamin D impairs calcium absorption, causing bone resorption, poor growth and bone problems.</p>
<p><b>Why:</b> fetal iron stores used up (term stores last 4–6 months; preterm and low birth weight run out sooner), low iron in breast milk, rapid growth, mostly non-heme iron; breastfed in Canada with little sun.</p>
<p><b>Treatment:</b> <span class="k">vitamin D 400–5000 IU/day</span> (higher in malabsorption) and <span class="k">elemental iron 3–6 mg/kg/day</span>. Doses are in elemental iron: ferrous sulfate is ~20% elemental iron, dried (exsiccated) ferrous sulfate ~30%.</p>
<p class="small">The case says Samuel is exclusively breastfed yet mentions spit-ups "after larger bottles of formula"; treat this as an inconsistency in the case text.</p>
`},
{t:"Minerals: iron, calcium and zinc", lo:[4], y:"H", h:`
<p class="why">For each nutrient know who is at risk, what deficiency looks like, and the treatment dose.</p>
<table class="tbl"><tr><th></th><th>Iron</th><th>Calcium</th><th>Zinc</th></tr>
<tr><td>Role</td><td>Hemoglobin, myoglobin, enzymes</td><td>Bone health</td><td>Protein and nucleic acid metabolism, membranes, enzyme cofactor; vital in rapid growth and wound healing</td></tr>
<tr><td>Sources</td><td>Heme (meat, well absorbed); non-heme (salts, poorly absorbed; infants eat mostly non-heme). <b>Calcium binds iron</b> and lowers absorption</td><td>Dairy; leafy greens (less bioavailable)</td><td>Animal products, milk, whole grains, legumes; <b>phytic acid</b> (seeds, nuts) lowers absorption</td></tr>
<tr><td>At risk</td><td>Preterm/low birth weight, iron-deficient mother, malabsorption, blood loss, adolescent girls</td><td><span class="k">Older children and adolescents</span></td><td>Preterm/LBW, chronic infection, malabsorption, rapid growth, diarrhea, eczema</td></tr>
<tr><td>Deficiency</td><td><span class="k">Microcytic anemia</span>, poor growth, cognitive impairment, low energy</td><td>Poor bone health</td><td>Poor growth, low appetite, weak immunity; severe: <span class="k">rash, diarrhea, hair loss</span>, vision loss</td></tr>
<tr><td>Assess / treat</td><td>Oral iron <span class="k">3–6 mg/kg/day</span> in three doses for <b>at least 3 months</b></td><td>By <b>dietary intake</b>: blood calcium is tightly regulated and doesn't reflect stores</td><td>Oral zinc <span class="k">1 mg/kg/day</span>; also shortens acute diarrhea; cuts pneumonia and diarrhea deaths in developing countries</td></tr></table>
`},
{t:"Vitamins: D, A, C, folate and B12", lo:[4], y:"H", h:`
<p class="why">Each vitamin has a signature deficiency picture; these are the matches examiners use.</p>
<table class="tbl"><tr><th>Vitamin</th><th>Key facts</th><th>Deficiency</th><th>Treatment</th></tr>
<tr><td><b>D</b> (fat-soluble)</td><td>D3 made in skin by UV; D2 from plants. Liver → 25-OH D; kidney → 1,25-(OH)₂ D. Raises gut calcium absorption; works with PTH. At risk: <span class="k">breastfed infants and adolescents in northern climates</span>, dark skin, malnutrition, malabsorption</td><td><span class="k">Rickets</span>: craniotabes (thin skull), <b>rachitic rosary</b>, delayed fontanelle closure, bowed legs; poor growth, osteopenia, fractures</td><td>400–5000 IU/day</td></tr>
<tr><td><b>A</b> (fat-soluble)</td><td>Retinol forms <b>rhodopsin</b>; epithelial growth, immunity. Leading cause of blindness worldwide</td><td><span class="k">Night blindness</span>, xerophthalmia, keratomalacia, more infections</td><td>5000–10,000 IU/day; overdose possible</td></tr>
<tr><td><b>C</b></td><td>Hydroxylation, e.g. <b>collagen</b>. Fruits and vegetables</td><td><span class="k">Scurvy</span>: irritability, bone tenderness, bleeding, hyperkeratotic rash, poor wound healing</td><td>250–500 mg/day (deficiency very rare)</td></tr>
<tr><td><b>Folate</b></td><td>Nucleic acid and amino acid metabolism; high needs in pregnancy and infancy. Leafy greens, oranges, fortified grains</td><td><span class="k">Macrocytic anemia</span>, glossitis; spina bifida risk in pregnancy</td><td>Folic acid 1 mg/day</td></tr>
<tr><td><b>B12</b></td><td>Folate and homocysteine metabolism, succinyl-CoA, <b>myelin</b>, neurotransmitters. Animal foods only. At risk: pernicious anemia, &gt;60 years, <span class="k">vegans</span>, PPI or metformin, ileal resection, alcohol</td><td><span class="k">Megaloblastic anemia and neurological disorders</span></td><td>Oral (1% absorbed) or IM (10% absorbed)</td></tr></table>
`},
{t:"Which deficiency fits the scenario", lo:[4], y:"M", h:`
<p class="why">Questions often give the clinical setting rather than the nutrient; this table is the lookup (brackets = less consistent).</p>
<table class="tbl"><tr><th>Scenario</th><th>Deficiency</th></tr>
<tr><td>Vegetarian/vegan diet</td><td>B12</td></tr>
<tr><td>Obesity</td><td>Vitamin D (iron)</td></tr>
<tr><td><span class="k">Cystic fibrosis</span></td><td>Vitamins <span class="k">A, D, E, K</span>, B12</td></tr>
<tr><td>IBD, short gut; celiac disease</td><td>Folate, B12, fat-soluble vitamins (iron; zinc in celiac)</td></tr>
<tr><td>Prolonged diarrhea</td><td>(Zinc)</td></tr>
<tr><td>Antacids; seizure medications; corticosteroids</td><td>Vitamin D (iron with antacids)</td></tr>
<tr><td>Methotrexate, sulfasalazine, trimethoprim</td><td>Folate</td></tr>
<tr><td>Breastfed toddler with little complementary food</td><td>(Iron, zinc)</td></tr>
<tr><td>Breastfed toddler <span class="k">refusing to walk, growth plateau</span></td><td>Vitamin D</td></tr>
<tr><td><span class="k">Exclusively breastfed newborn, bleeding or altered mental status</span></td><td>Vitamin K</td></tr>
<tr><td>Unfortified <span class="k">goat milk</span></td><td>Folate</td></tr>
<tr><td>Highly restrictive diet (autism, delay, allergies)</td><td>Depends on diet: vitamin A, vitamin C</td></tr>
<tr><td>Restrictive diet <span class="k">and refusal to walk</span></td><td>Vitamin C</td></tr>
<tr><td>Measles</td><td>Vitamin A</td></tr>
<tr><td>Severe protein-energy malnutrition</td><td>A, D (zinc, iron)</td></tr></table>
`}
],
rr:["Wasting = low weight-for-height (acute); stunting = low height-for-age (chronic); underweight = low weight-for-age (composite).","Faltering growth = z-score drop >1 SD; growth velocity is the most important parameter.","Causes: inadequate intake (most common), increased needs, losses/malabsorption, altered growth potential.","Weigh naked on the same scale; supine length under 2; HC to 3 years; Fenton for preterm, WHO 0–2.","WFL or BMI <3rd centile = likely truly malnourished; small but proportionate with normal velocity = likely genetic.","Wasting is reversible, stunting is not. Marasmus = all calories, skin and bones; kwashiorkor = protein, edema.","Cow's milk protein enteropathy: mucus, fissures, eczema; mother goes dairy-free + calcium and keeps breastfeeding.","Growth screen: CBC, ferritin, albumin, pre-albumin, zinc, 25-OH vit D, TSH, bilirubin, ALT.","Iron 3–6 mg/kg/day elemental (≥3 months); vitamin D 400–5000 IU/day; zinc 1 mg/kg/day; folic acid 1 mg/day.","Rickets: craniotabes, rosary, late fontanelle, bowed legs. Vit A: night blindness. Vit C: scurvy, refusal to walk. Vit K: bleeding in breastfed newborn. Goat milk: folate. CF: A, D, E, K."],
cards:[["Wasting vs stunting?","Wasting = low weight-for-height (recent, acute); stunting = low height-for-age (chronic)."],["What is underweight?","Low weight-for-age; a composite that can reflect stunting, wasting or both."],["Definition of faltering growth on the slide?","A fall in z-score of more than 1 SD."],["Most important growth parameter?","Growth velocity."],["Most common cause of growth failure in infants?","Inadequate nutritional intake."],["Four groups of causes of infant growth failure?","Inadequate intake, increased needs, increased losses/malabsorption, altered growth potential."],["Clue suggesting increased needs from heart or lung disease?","Tiring with feeds, breaking off the bottle to catch their breath."],["Can cow's milk protein allergy present as poor growth alone?","Yes."],["Why weigh infants naked on the same scale?","Clothes or a wet diaper falsely improve growth; scale differences add error."],["How is length measured under 2?","Supine on a firm surface with an infantometer, two people."],["Until what age is head circumference measured?","3 years."],["Growth chart for preterm infants?","Fenton (corrected age until 2 years)."],["Which WFL/BMI result suggests true malnutrition?","Below the 3rd centile (underweight for height)."],["Which is reversible, wasting or stunting?","Wasting; stunting is not."],["Marasmus vs kwashiorkor?","Marasmus: all calories lacking, skin and bones. Kwashiorkor: mainly protein lacking, diffuse edema."],["Samuel's most likely diagnosis at 3 months?","Cow's milk protein-induced enteropathy."],["Milk protein enteropathy vs lactose intolerance?","Enteropathy is an immune reaction to milk protein; lactose intolerance is carbohydrate malabsorption with no immune mechanism."],["Must a mother stop breastfeeding for milk protein enteropathy?","No: she removes dairy from her diet and takes calcium."],["Minimum first bloodwork for growth concerns?","CBC, ferritin, albumin, pre-albumin, zinc, 25-OH vitamin D, TSH, bilirubin, ALT."],["Two deficiencies Samuel had at 9 months?","Iron deficiency anemia and vitamin D deficiency."],["How does anemia impair growth?","Higher heart rate to deliver oxygen burns more calories."],["Iron treatment dose and duration?","3–6 mg/kg/day elemental iron in three doses for at least 3 months."],["Elemental iron in ferrous sulfate vs dried ferrous sulfate?","About 20% vs about 30%."],["Why is calcium status assessed by diet rather than blood level?","Blood calcium is tightly regulated and doesn't reflect bone stores."],["Signs of severe zinc deficiency?","Skin rash, diarrhea, hair loss, vision loss."],["Zinc treatment dose?","1 mg/kg/day orally."],["Four signs of rickets?","Craniotabes, rachitic rosary, delayed fontanelle closure, bowed legs."],["Vitamin D treatment dose?","400–5000 IU/day (higher in malabsorption)."],["Vitamin A deficiency signs?","Night blindness, xerophthalmia, keratomalacia, more infections."],["Vitamin C deficiency signs?","Scurvy: irritability, bone tenderness, bleeding, hyperkeratotic rash, poor wound healing."],["Folate deficiency causes?","Macrocytic anemia and glossitis (spina bifida risk in pregnancy)."],["Who is at risk of B12 deficiency?","Pernicious anemia, over 60, vegans, PPI or metformin, ileal resection, alcohol misuse."],["Exclusively breastfed newborn with bleeding: which vitamin?","Vitamin K."],["Infant fed unfortified goat milk: which deficiency?","Folate."],["Deficiencies in cystic fibrosis?","Vitamins A, D, E, K and B12."]]}
]}
]});

// Week 4 · Children, Teens & Immunity (Sep 21–25, 2026)
BK.weeks.push({n:4, title:"Children, Teens & Immunity", blurb:"How school-age children think and learn, how to tell a disorder (ADHD, autism, intellectual disability) from normal variation by its effect on function, how to run well-child and teen visits with the social context in view, and then how the immune system works and how vaccines and immunoglobulin use it.", groups:[
{name:"1 · The school-age child: thinking, learning and attention", lectures:[
{id:"w4-school", title:"School Age Development", who:"", y:2, mins:7,
big:"Between 6 and 12 years children move from Piaget's preoperational to concrete operational thinking, turn toward peers and rule-based play, and meet steadily harder school demands; the physician's jobs are to explain illness in terms they can grasp, to spot neurodevelopmental problems as demands outgrow skills, and to judge readiness for school so failure can be prevented.",
los:["Outline examples illustrating how cognitive stages affect behaviour in school age children","Describe factors which must be considered when determining school readiness","Describe interventions which will assist children who are not ready for school"],
secs:[
{t:"Sam and Mark: Piaget's stages", lo:[1], y:"H", h:`
<p class="why">The module's anchor case: two brothers behave differently because they think differently. Knowing the stage tells you what a child can understand.</p>
<p>"School age" means roughly <span class="k">6 to 12 years</span>. The emotional dysregulation of the preschool years has usually settled and adolescent oppositionality hasn't begun; mastery and competence matter most.</p>
<table class="tbl"><tr><th>Stage (Piaget)</th><th>Can do</th><th>Develops</th></tr>
<tr><td><b>Sensorimotor</b> (birth–2 y)</td><td>Learns through activity, exploration, handling things</td><td>Self vs world, ideas about events, <b>object permanence</b></td></tr>
<tr><td><b>Preoperational</b> (2–7 y)</td><td>Symbolic representation of the world</td><td>Symbolic play, language and drawing; egocentrism starts to decline</td></tr>
<tr><td><b>Concrete operations</b> (7–11 y)</td><td><span class="k">Limited logical thought</span> about concrete things</td><td><span class="k">Conservation, reversibility</span>, multiple viewpoints, classification, sequences</td></tr>
<tr><td><b>Formal operations</b> (12 y+)</td><td>Logical and <span class="k">abstract</span> reasoning</td><td>Analogies, metaphors, self-reflection, manipulating variables</td></tr></table>
<div class="cmp"><div><h5>Sam, 4 (preoperational)</h5><ul><li>Plays games by his own rules</li><li>Wants mother to walk him to school</li><li>Upset that his team "isn't the best"</li><li><b>Chooses 5 pennies over a loonie</b></li></ul><p>Still <b>egocentric</b>; emotionally still individuating from his parents.</p></div>
<div><h5>Mark, 11 (concrete operations)</h5><ul><li>Lets Sam win at cards, competes hard at soccer</li><li>Walks to school with peers</li><li>Debates World Cup soccer with his aunt</li><li><b>Chooses the loonie</b></li></ul><p>Understands <b>other points of view</b>; oriented to his <b>peer group</b>.</p></div></div>
<p class="mn">Pennies over a loonie: a preoperational child judges by one quality at a time (more coins), not by value. Classifying by more than one quality (number, value, weight) comes with concrete operations.</p>
`},
{t:"Logic, misconceptions and explaining illness", lo:[1], y:"H", h:`
<p class="why">Young children invent causes for bad events and often blame themselves; anticipating that changes how you explain a family member's illness.</p>
<ul><li><b>Conservation</b>: amount doesn't change when shape does (liquid poured from a tall glass into a short one).</li>
<li><b>Reversibility</b>: seeing something from one perspective and also the opposite one.</li>
<li>Preschoolers use <b>semi-logical thinking</b>, which produces misconceptions: <i>"My parents divorced because I was bad." "My brother got leukemia because I hit him."</i></li></ul>
<div class="box">Explaining a relative's illness to Sam (4) and Mark (11): the key step is to <span class="k">reassure them that it is not their fault</span>, and give them a way to help ("It's not your fault Billy got sick, but you can help by...").</div>
<p><b>Developmental tasks of middle childhood</b>:</p>
<ul><li>Differentiating from parents; <span class="k">peers become increasingly important</span>; interest in <b>rule-based games</b>; longer attention span.</li>
<li>Understanding that people can think one way and act another, and judging others by <b>intent</b> ("He bumped into me" rather than "He hit me").</li>
<li>Overcoming new fears: school failure, bodily injury.</li>
<li>All of this still unfolds within the child's genes, environment and experiences; logical thinking keeps developing through adolescence.</li></ul>
`},
{t:"Middle childhood: school tasks, friends and temperament", lo:[1], y:"M", h:`
<p class="why">Problems surface when the curriculum's demands step up; knowing the timetable tells you when each kind of difficulty tends to appear.</p>
<table class="tbl"><tr><th>Grade</th><th>Main task</th></tr>
<tr><td>JK/SK</td><td>Early letter and number recognition; working in groups</td></tr>
<tr><td>1–2</td><td>Fundamentals of reading, writing, math ("learning to read")</td></tr>
<tr><td>3–4</td><td>Using the fundamentals to learn new ideas: <span class="k">"reading to learn"</span></td></tr>
<tr><td>5–6</td><td>Start of abstract concepts; "projects"</td></tr></table>
<ul><li>A <b>learning disability in reading</b> (previously dyslexia) may not present until <span class="k">grade 3 or 4</span>, when the child must use reading to learn.</li>
<li>Diagnosis needs a <b>significant academic deficit</b> (about <span class="k">two grades below expectations</span>), so testing too early may miss it; it is often deliberately delayed.</li>
<li>Not every school difficulty is a disorder: with an 8-year-old a teacher suspects has ADHD, the best next step is <span class="k">gathering information from parents and teachers about development, learning and behaviour</span> before any label or treatment.</li></ul>
<p><b>Attachment</b>: securely attached children keep using attachment figures as a secure base while they explore school and the wider social world. <b>Friendships</b>: peers drive social and emotional development and a smooth transition to school; the wish to be accepted is paramount; intimacy builds identity and self-esteem.</p>
<p><b>Temperament</b> types: <b>flexible (easy)</b>, <b>cautious (fearful)</b>, <b>difficult (feisty)</b>, <b>mixed</b>. Children must learn coping strategies for settings that don't suit their style.</p>
<div class="case"><b>Emily.</b> At 5½, shy and slow to warm up, she hangs back in kindergarten but joins happily once encouraged: <b>explained by her temperament</b>. At 10 she is withdrawing from activities, less enthusiastic about schoolwork and friends, with a sister and aunt with mood disorders: a <span class="k">change in behaviour and function</span> that temperament can't explain; possible anxiety disorder needing assessment.</div>
`},
{t:"When demands outgrow skills: DCD and other disorders", lo:[1], y:"H", h:`
<p class="why">Intellectual disability, learning disabilities, developmental coordination disorder and behaviour disorders often show up only in school, as expectations rise; teachers are often first to notice.</p>
<div class="case"><b>Alice, 10, grade 4.</b> Fidgety and distracted during written work, avoids gym, answers better aloud than on paper, messy handwriting, can't organize thoughts on paper. Best next step: <span class="k">occupational therapy (fine motor) and physiotherapy (gross motor) evaluation</span>, not stimulants. She coped in early grades but not now that narratives, time limits and gym demand more.</div>
<p><b>Developmental coordination disorder (DCD)</b>: a <b>neurodevelopmental disorder</b> of learning and executing motor skills, not explained by intellectual disability, visual impairment or neurological conditions such as cerebral palsy. Affects <span class="k">5–6% of school-aged children</span>. Not a sign of underlying medical disease, but it hurts academics, daily activities, social participation and mental health.</p>
<p><b>DSM-5: all four criteria</b></p>
<ol class="steps"><li>Motor skill acquisition <b>substantially below</b> expected for age</li><li>Motor difficulties <b>significantly interfere</b> with daily living or school</li><li><b>Onset</b> in the early developmental period</li><li><b>Not better explained</b> by intellectual disability, visual impairment or a neurological condition</li></ol>
<ul><li>Usually walk on time, but struggle with complex gross motor skills (bike without training wheels, skating) and fine motor tasks (shoelaces, utensils, small objects); handwriting messy or illegible.</li>
<li>PT or OT can run standardized tests such as the <b>MABC-2</b>, but <span class="k">the formal diagnosis is made by a physician</span>, whose role is to rule out mimics: cerebral palsy, ASD, muscular dystrophy, visual impairment.</li>
<li><b>Management</b>: no cure; <b>OT and PT</b> recommend strategies, equipment and environmental changes. <b>School accommodations</b>: typing instead of handwriting, a scribe, extra time, modified gym. <b>Parent education</b>: encourage regular activity; individual sports (running, swimming) are easier than team sports.</li></ul>
`},
{t:"School readiness: what to assess", lo:[2], y:"H", h:`
<p class="why">Starting school is a big, potentially stressful transition; assessing readiness lets you prevent failure instead of reacting to it.</p>
<p><b>Goals</b>: optimize performance, <span class="k">prevent school failure</span>, anticipate the need for remediation or special supports, advocate for the child, and prevent loss of self-esteem, poor motivation and behaviour problems.</p>
<table class="tbl"><tr><th>Readiness</th><th>What it needs</th></tr>
<tr><td><b>Physical health</b></td><td>Optimize <span class="k">hearing and vision</span>; for chronic conditions, avoid doses in school hours, explain the illness's effect to educators, coordinate the health team and community services</td></tr>
<tr><td><b>Attitude and motivation</b></td><td>Knows school matters and is hard work; can <span class="k">delay gratification</span> somewhat</td></tr>
<tr><td><b>Attentional</b></td><td>Sit and attend; know when to interrupt (ask for help); listen without eye contact; take in verbal information while doing a task</td></tr>
<tr><td><b>Emotional</b></td><td>Tolerate <span class="k">separation</span> from a parent; accept correction; make friends</td></tr>
<tr><td><b>Cognitive</b></td><td>Previous milestones achieved</td></tr>
<tr><td><b>Cultural</b></td><td>Success is higher when the family values school and family and school are congruent</td></tr>
<tr><td><b>Academic</b></td><td>Reading: ability to <span class="k">rhyme and isolate single phonemes</span> ("trail" without the t = "rail") predicts reading readiness. Writing: fine motor dexterity. Arithmetic: symbolic thinking, number concepts</td></tr></table>
<p class="small">The module's milestone table for 4–5-year-olds (PedsCases chart) did not load in the transcript; see Developmental Milestones in week 3.</p>
`},
{t:"When a child isn't ready", lo:[2,3], y:"H", h:`
<p class="why">The interventions are simple, but they only work if the deficit is found early and the school is brought in.</p>
<div class="cmp"><div><h5>Mira, 3½</h5><p>Delayed language, can't sit to finish a puzzle, sent home early from Sunday school because she can't join the group. Likely <b>not yet attentionally and cognitively ready</b> for junior kindergarten.</p></div>
<div><h5>George, 6</h5><p>"Expelled" from kindergarten, then from a preschool program after one week; did well in a specialized classroom for children with developmental disabilities. Needed <b>earlier identification of deficits</b> so school planning and supports were in place.</p></div></div>
<p><b>Strategies</b>:</p>
<ul><li>Learning in <b>smaller groups</b> (preschool)</li><li><b>Remediation</b> of identified deficits: language, graphomotor, number and pre-reading skills</li><li><b>Delaying school entry</b></li><li><b>Specialized programming</b></li></ul>
<p>Communication with the school is key: many families can't keep a child home once they are chronologically ready, so the school must help the child become ready while attending.</p>
<div class="case"><b>5-year-old in foster care with a progressive neuromuscular disorder</b>, learning normally, invited to an educational planning meeting. Best approach: <span class="k">obtain caregiver permission, then discuss his history and diagnosis and their effect on his school performance</span>. The physician's main role is explaining how the condition will affect his ability to meet expectations.</div>
`}
],
rr:["School age = 6–12 y: mastery and competence; preschool dysregulation over, adolescent oppositionality not yet started.","Piaget: sensorimotor 0–2 (object permanence) → preoperational 2–7 (symbolic, egocentric) → concrete operations 7–11 (conservation, reversibility) → formal operations 12+ (abstract).","Preschoolers' semi-logical thinking breeds self-blame: when explaining illness, say it is not their fault.","Grade 3–4: from learning to read to reading to learn; reading disability often appears then; SLD needs ~2 grades below expectation.","Temperament: flexible, cautious, difficult, mixed; a change in function is not temperament.","DCD: 5–6%, all 4 DSM-5 criteria, MABC-2 by PT/OT but diagnosed by a physician after ruling out CP, ASD, vision problems.","DCD management: OT/PT, school accommodations (typing, scribe, extra time), individual sports.","Readiness domains: physical (hearing/vision), attitude, attentional, emotional (separation), cognitive, cultural, academic (rhyme, phonemes).","Not ready: smaller groups, remediation, delayed entry, specialized programming; talk to the school."],
cards:[["What age range is 'school age'?","About 6 to 12 years."],["Piaget's four stages with ages?","Sensorimotor 0–2, preoperational 2–7, concrete operations 7–11, formal operations 12+."],["Key achievement of the sensorimotor stage?","Object permanence."],["Which stage brings conservation and reversibility?","Concrete operations (7–11 years)."],["Define conservation.","Understanding that an amount doesn't change when its shape does (e.g. liquid poured into a different glass)."],["Why does 4-year-old Sam choose 5 pennies over a loonie?","Preoperational thinking: he judges by one quality (number of coins), not by value."],["What does formal operations add?","Abstract reasoning: analogies, metaphors, self-reflection, manipulating variables."],["What misconception must you anticipate when explaining a relative's illness to a young child?","That it is their fault; reassure them it is not."],["How do school-age children judge others' actions differently from preschoolers?","They take intent into account ('he bumped into me' vs 'he hit me')."],["When does a reading learning disability often present, and why?","Grade 3–4, when children shift from learning to read to reading to learn."],["Rough academic threshold for diagnosing a specific learning disability?","A significant deficit, about two grades below expectations."],["Four temperament types?","Flexible (easy), cautious (fearful), difficult (feisty), mixed."],["Shy 10-year-old now withdrawing from friends and schoolwork, family history of mood disorder: temperament?","No: a change in behaviour and function suggests a possible anxiety disorder needing assessment."],["Prevalence of developmental coordination disorder?","5–6% of school-aged children."],["Four DSM-5 criteria for DCD?","Motor skills well below age; interfere with daily life or school; early onset; not better explained by ID, vision or neurological disease."],["Who makes the formal diagnosis of DCD?","A physician (PT/OT can do the MABC-2 assessment)."],["School accommodations for DCD?","Typing instead of handwriting, a scribe, extra time, modified physical education."],["Which sports suit children with DCD better?","Individual activities like running or swimming rather than team sports."],["Best next step for Alice, 10, with messy writing, avoiding gym and better verbal than written work?","OT and PT evaluation of fine and gross motor skills."],["Which hearing/vision step belongs to school readiness?","Optimize hearing and vision (part of physical readiness)."],["Attentional readiness skills?","Sit and attend, know when to ask for help, listen without eye contact, take in verbal information while doing a task."],["Best predictor of reading readiness on the slides?","Ability to rhyme and identify single phonemes."],["Four strategies for a child not ready for school?","Smaller groups (preschool), remediation of deficits, delaying entry, specialized programming."],["Physician's main role at a school planning meeting for a child with a progressive neuromuscular disorder?","With caregiver permission, explain the diagnosis and how it will affect his school performance."]]}
,
{id:"w4-adhd", title:"The ABCs of ADHD", who:"Dr. Jonathan Gregory", y:3, mins:8,
big:"ADHD is a neurodevelopmental syndrome of inattention and/or hyperactivity-impulsivity beyond what fits the child's developmental level, starting before 12, present in more than one setting and, above all, impairing function; it is diagnosed by history from several sources after excluding look-alikes, and treating it matters because the impairment follows people through life.",
los:["Define ADHD and review how ADHD is diagnosed","Discuss the role of functional impairment in the diagnosis of ADHD","Summarize ADHD outcomes and the importance of diagnosis and treatment from a neurodevelopmental perspective"],
secs:[
{t:"What ADHD is", lo:[1], y:"H", h:`
<p class="why">ADHD is the course's first example of "abnormal" set against normal development; the definition already contains every criterion you'll use.</p>
<p><b>ADHD</b> (DSM-5): <span class="k">a neurodevelopmental disorder defined by a persistent pattern of inattention and/or hyperactivity-impulsivity that interferes with functioning or development</span>.</p>
<p>A <b>mental disorder</b> (DSM) is a syndrome of clinically significant disturbance in cognition, emotion regulation or behaviour reflecting a dysfunction in underlying psychological, biological or developmental processes, usually with <b>significant distress or disability</b>. An expectable or culturally approved response to a stressor or loss (such as grief) is not a mental disorder.</p>
<p>A <b>syndrome</b> is a collection of symptoms and findings not necessarily tied to a single cause.</p>
<div class="case"><b>Illustrative case, 8-year-old boy</b>, referred at the teacher's suggestion. School: constantly fidgeting and out of his seat, blurts out answers, <b>work rarely completed</b>, forgets instructions. Home: very active, can't play quietly, doesn't finish chores, <b>aggressive</b>, seems not to listen, loses things. Parent: "He is just an active boy." Is this typical for age? Would it be if he were 5?</div>
`},
{t:"The DSM-5 criteria", lo:[1,2], y:"H", h:`
<p class="why">The lecturer wants the form of the criteria, not the symptom list memorized: each criterion is a separate test the child must pass.</p>
<table class="tbl"><tr><th>Criterion</th><th>Content</th><th>Tests</th></tr>
<tr><td>A</td><td><span class="k">&gt;6 months</span> of <span class="k">6+ inattentive and/or 6+ hyperactive-impulsive symptoms</span>, inconsistent with developmental level, directly harming social and academic/occupational activities</td><td>Duration, symptom count, developmental level</td></tr>
<tr><td>B</td><td>Some symptoms present <span class="k">before age 12</span></td><td>Age</td></tr>
<tr><td>C</td><td>Symptoms in <span class="k">two or more settings</span></td><td>Setting</td></tr>
<tr><td>D</td><td>Clear evidence symptoms interfere with or reduce the quality of social, academic or occupational <b>functioning</b></td><td><span class="k">Impairment</span></td></tr>
<tr><td>E</td><td>Not better explained by another mental disorder</td><td>Exclusion</td></tr></table>
<div class="cmp"><div><h5>Inattention (each "often")</h5><ul><li>Easily distracted</li><li>Careless mistakes</li><li>Doesn't follow through or finish tasks</li><li>Avoids sustained mental effort</li><li>Difficulty organizing</li><li>Difficulty sustaining attention</li><li>Doesn't seem to listen</li><li>Loses things</li><li>Forgetful</li></ul></div>
<div><h5>Hyperactivity-impulsivity (each "often")</h5><ul><li>Fidgets, taps, squirms</li><li>Leaves seat</li><li>Runs or climbs inappropriately</li><li>Can't play quietly</li><li>"On the go", "driven by a motor"</li><li><b>Impulsivity</b>: talks excessively, blurts out answers, can't wait turn, interrupts or intrudes</li></ul></div></div>
<p><b>Presentations</b>: predominantly inattentive, predominantly hyperactive/impulsive, or <b>combined</b>. "Diagnosis of exclusion" (E): other explanations must be considered first.</p>
<p class="small">Symptoms typically vary with context even within one setting; criterion C asks only that they appear in more than one.</p>
`},
{t:"Without impairment, there is no diagnosis", lo:[2], y:"H", h:`
<p class="why">The lecture's central point: the line between a trait and a disorder is function, not the presence of symptoms.</p>
<ul><li>Not every inattentive or disruptive child has ADHD, and ADHD is more than "trouble focusing".</li>
<li>The question is not "sick vs not sick" but <span class="k">"functioning vs not functioning"</span>; severity runs on a continuum from mild to severe.</li>
<li>This is what separates traits or temperament from something that merits diagnosis and intervention.</li></ul>
<div class="case">Back to the 8-year-old: the highlighted words are <b>"work rarely completed"</b> (academic impairment) and <b>"aggressive"</b> (social/family impairment). Those, plus symptoms at school and at home, move him from "active boy" toward a diagnosis.</div>
`},
{t:"Taking the history and the differential", lo:[1], y:"H", h:`
<p class="why">ADHD has no test; the diagnosis rests on a well-taken history from several sources and on excluding conditions that look the same.</p>
<ul><li><b>Clinical interview</b> is the basis: parent interview (developmental, family, medical, psychosocial history), child interview and <b>mental status exam</b>, review of <b>multiple settings</b>.</li>
<li><b>Multiple sources</b>: teachers and others; rating scales such as the <span class="k">SNAP-IV</span> (parent and teacher versions; each item scored not at all, just a little, quite a bit, very much); psychological tests.</li>
<li><b>Ask about situations, not checklists.</b> "What is it like when your child does homework in the evening?" or "What is it like to take your child shopping?" beats yes/no symptom questions, which look objective but rest on the parent's own sense of normal. Descriptions let you judge severity and impairment against what is normal for age and stage.</li>
<li><b>Approach</b>: identify the chief concern (focus of the HPI) → review of systems, minding transdiagnostic symptoms → differential → look for confirming or refuting data in past medical, developmental, family and social history and the mental status exam.</li></ul>
<table class="tbl"><tr><th>Differential group</th><th>Examples</th></tr>
<tr><td>Normal variation</td><td>Behaviour that fits age and stage</td></tr>
<tr><td>Medical</td><td><span class="k">Obstructive sleep apnea</span>; neurological (absence seizures, concussion); thyroid dysfunction, severe anemia; <span class="k">hearing or vision impairment</span>; medication effects (cognitive dulling from anticonvulsants, activation from β-agonists)</td></tr>
<tr><td>Trauma, neglect, abuse</td><td>In <b>PTSD</b>, hyperarousal mimics hyperactivity-impulsivity and dissociation mimics inattention</td></tr>
<tr><td>Other psychiatric</td><td>Anxiety, OCD-related; neurodevelopmental (<b>ASD, intellectual disability, specific learning disorder</b>); depressive or adjustment disorder (e.g. after bullying)</td></tr></table>
`},
{t:"Jack, Jill and Jamie", lo:[1,2], y:"H", h:`
<p class="why">Three short cases test the setting criterion and the differential; expect exactly this kind of vignette.</p>
<table class="tbl"><tr><th>Case</th><th>Picture</th><th>Verdict and why</th></tr>
<tr><td><b>Jack</b>, 10</td><td>Every inattentive symptom at school (unfinished work, careless, distractible, disorganized, forgetful, loses things); fine socially, no concerns at home or from his baseball coaches</td><td><span class="k">Not ADHD as it stands</span>: one setting only. Think school environment (bullying), being away from home (anxiety), or a <b>specific learning disorder</b> hitting school function</td></tr>
<tr><td><b>Jill</b>, 9</td><td>Mother endorses all 9 hyperactive-impulsive symptoms at home; teacher's SNAP-IV and report cards show none at school</td><td><span class="k">Insufficient</span>: one setting (but explore others: activities, other caregivers' homes). Think home stressors (chaos, safety), lack of structure, parent-child relationship (temperament mismatch, unrealistic expectations, reinforced behaviours)</td></tr>
<tr><td><b>Jamie</b>, 13</td><td>Severe hyperactivity since the start of kindergarten; &gt;6 inattentive and &gt;6 hyperactive-impulsive symptoms for 2 years; parents' and teacher's SNAP-IVs agree; medical history and ROS normal</td><td><span class="k">ADHD, combined presentation</span></td></tr></table>
<p class="small">The Jack case gives his age as 8 on the first slide and 10 on the next three; the point is unchanged.</p>
`},
{t:"Why it matters: cause, course and treatment", lo:[3], y:"H", h:`
<p class="why">ADHD is common, damaging over a lifetime and treatable: the argument for diagnosing it well and early.</p>
<ul><li><span class="k">Most common neurobehavioural disorder in children: 5–9%</span> (Ontario Child Health Study 1989: 9% of boys, 3.3% of girls; worldwide 5.3%). Accounts for <b>30–50% of child mental health referrals</b>.</li>
<li>Symptoms start before 12 but often persist for life; hyperactivity and impulsivity tend to lessen (restlessness instead of hyperactivity in adults).</li></ul>
<table class="tbl"><tr><th>Childhood</th><th>Adolescence</th><th>Adulthood</th></tr>
<tr><td>Behavioural disturbance, academic and social difficulties, poor self-esteem</td><td>Academic failure or dropout, social difficulties, poor self-esteem, injuries, legal issues, substance abuse, risky sex</td><td>Occupational and relationship difficulties, poor self-esteem, injuries, MVCs and traffic violations, criminality, substance use disorders, risky sex, obesity, T2DM</td></tr></table>
<p>Adults with ADHD are <b>2×</b> more likely to have been arrested or divorced, <b>3×</b> more likely to be unemployed, <b>4×</b> more likely to have had an STI.</p>
<p><b>Cause</b>: no single cause.</p>
<ul><li><span class="k">Highly heritable</span>: genetics explains about <b>76%</b> of the variance, but it is polygenic. 40–60% of parents with ADHD have a child with ADHD; 25% of children with ADHD have a parent with it.</li>
<li>Gene-environment interaction: prenatal tobacco or alcohol, prematurity, CNS insults, psychosocial adversity.</li>
<li>Brain differences: e.g. <b>cortical maturation delayed about 3 years</b>.</li>
<li><span class="k">Parenting is not a cause</span>, but it can influence outcome.</li></ul>
<p><b>Treatment is multimodal</b>:</p>
<div class="cmp"><div><h5>Non-pharmacological</h5><ul><li><b>Psychoeducation</b> (emphasized)</li><li>Parent training / behavioural management</li><li>School accommodation</li></ul></div>
<div><h5>Medication</h5><ul><li><b>Stimulants</b>: about 70% respond to any one stimulant; <span class="k">90% respond to either amphetamine or methylphenidate</span> (25% respond better to amphetamine, 20% to methylphenidate)</li><li>Non-stimulants</li></ul></div></div>
`}
],
rr:["ADHD = persistent inattention and/or hyperactivity-impulsivity that interferes with functioning or development (DSM-5).","Criteria: A >6 mo, ≥6 symptoms in a domain, beyond developmental level; B onset <12; C ≥2 settings; D impairment; E not better explained.","Presentations: inattentive, hyperactive/impulsive, combined. Impulsivity = talks excessively, blurts, can't wait, interrupts.","No impairment, no diagnosis: functioning vs not functioning, not sick vs not sick.","History-based: parent and child interviews, MSE, multiple settings, teacher reports, SNAP-IV; ask about situations (homework, shopping).","Mimics: OSA, absence seizures, thyroid, anemia, hearing/vision loss, drugs, trauma (PTSD), anxiety, ASD, ID, SLD, depression.","Jack (school only) and Jill (home only) fail the setting criterion; Jamie = combined presentation.","Prevalence 5–9% (boys 9%, girls 3.3%); 30–50% of child MH referrals; heritability ~76%, polygenic; parenting not a cause.","Treat multimodally: psychoeducation, parent training, school accommodation, stimulants (90% respond to amphetamine or methylphenidate)."],
cards:[["DSM-5 definition of ADHD?","A neurodevelopmental disorder: persistent inattention and/or hyperactivity-impulsivity that interferes with functioning or development."],["Duration and symptom count in criterion A?","More than 6 months; 6 or more inattentive and/or 6 or more hyperactive-impulsive symptoms."],["What does 'inconsistent with developmental level' guard against?","Labelling behaviour that is normal for the child's age and stage."],["Age criterion for ADHD?","Some symptoms present before age 12."],["Setting criterion?","Symptoms in two or more settings."],["Which criterion is the impairment criterion?","D: clear evidence symptoms interfere with or reduce social, academic or occupational functioning."],["Why is ADHD called a diagnosis of exclusion?","Criterion E: symptoms must not be better explained by another disorder."],["Which hyperactive-impulsive symptoms are the impulsivity ones?","Talks excessively, blurts out answers, difficulty waiting turn, interrupts or intrudes."],["Three ADHD presentations?","Predominantly inattentive, predominantly hyperactive/impulsive, combined."],["Key phrase on 'without impairment'?","Without impairment, there is no diagnosis: functioning vs not functioning."],["Name the rating scale on the slides.","SNAP-IV (teacher and parent versions)."],["Why ask 'What is homework like?' rather than 'Is your child easily distracted?'","Descriptions of typical situations show severity and impairment; yes/no answers rest on the parent's own norms."],["Medical mimics of ADHD?","Obstructive sleep apnea, absence seizures, concussion, thyroid dysfunction, severe anemia, hearing or vision impairment, medication effects."],["How can PTSD mimic ADHD?","Hyperarousal mimics hyperactivity-impulsivity; dissociation mimics inattention."],["Jack has inattentive symptoms only at school. ADHD?","Not as it stands (one setting); consider bullying, anxiety, or a specific learning disorder."],["Jill has hyperactive symptoms only at home. What could explain it?","Home stressors, lack of structure, parent-child relationship issues (mismatch, unrealistic expectations, reinforced behaviours)."],["Jamie: severe hyperactivity since kindergarten, >6 symptoms in both domains, multiple raters agree. Diagnosis?","ADHD, combined presentation."],["Prevalence of ADHD in children?","5–9% (9% boys, 3.3% girls in the 1989 Ontario study; 5.3% worldwide)."],["Share of child mental health referrals due to ADHD?","30–50%."],["Heritability of ADHD?","About 76% of variance, polygenic."],["Is parenting a cause of ADHD?","No, but it can influence outcome."],["Brain finding on the slide?","Delayed cortical maturation by about 3 years."],["Adult outcomes: how much more likely to be unemployed? To have had an STI?","3 times; 4 times."],["Stimulant response rates?","About 70% respond to any one stimulant; 90% to either amphetamine or methylphenidate."],["Three non-drug treatments?","Psychoeducation, parent training/behavioural management, school accommodation."]]}
]},
{name:"2 · The child in context: social determinants and well visits", lectures:[
{id:"w4-socped", title:"Social Pediatrics and the Social Determinants of Health", who:"Dr. Mariano Macias", y:2, mins:8,
big:"Health Canada's 12 social determinants of health shape children's health through concrete mechanisms; they are associations, not destinies, so the clinician looks at each problem through medical, lifestyle and living-conditions lenses, remembers that early adversity acts across the life course, and thinks upstream to the drivers of a family's situation.",
los:["Recognize the twelve social determinants of health (SDH) and explain how the SDH impact populations differently","Apply medical, lifestyle and social determinants models to a clinical case","Reflect on how the social determinants affect child health and development in a Canadian context"],
secs:[
{t:"Abby: a speech delay with a social story", lo:[2,3], y:"M", h:`
<p class="why">The module follows one child from age 3 to grade 3; every concept is applied back to her.</p>
<div class="case"><b>Abby, 3, St. Thomas, brought by her grandmother: "not talking like her older sister did."</b> First word at 20 months; now single words even family struggles to understand; points when not understood; sister Mackenzie (4) "talks for" her; shy with other children. Born at <b>36 weeks</b>, 2.9 kg; mother stressed, unplanned pregnancy discovered at 16 weeks, a little alcohol. <b>Acute otitis media 3 times in 3 years</b>; pneumonia at 14 months. Passed newborn hearing screen, <b>never rechecked</b>; never seen an eye doctor. Other milestones fine. Mother died in a car accident 18 months ago; father Jay works full-time; cared for by her grandmother, who speaks Spanish to her and reads little English; daycare unaffordable.</div>
<p>What to present to the physician: born at 36 weeks; AOM ×3; single-parent home; grandmother not fluent in English; single, hard-to-understand words; <b>hearing and vision not yet checked</b>; no other developmental concerns. She has also had <b>less language exposure</b> and a <b>traumatic loss</b>.</p>
<ul><li>Most typically developing children master the <span class="k">basics of their language by 4 years</span>.</li>
<li><span class="k">5–8% of children</span> have a speech and language delay or disorder in the preschool years, which may be linked to later learning, socioemotional or behaviour problems.</li></ul>
<p>Her family structure and living conditions aren't immediate causes of a speech delay, but they are part of the <b>conditions under which people live and work</b>: the social determinants of health.</p>
`},
{t:"What the SDH are, and how to think about them", lo:[1], y:"H", h:`
<p class="why">The definition and the list are the recall questions; the caveats (not good or bad, associations not guarantees) are the reasoning questions.</p>
<p><b>SDH</b>: "the economic and social conditions that shape the health of individuals, communities and jurisdictions as a whole", determining whether a person has the physical, social and personal resources to achieve aspirations, satisfy needs and cope with the environment. <b>WHO</b>: <span class="k">"the conditions in which people are born, grow, work and age"</span> and the fundamental drivers of these conditions. They affect physical health, mental health, emotional well-being, <b>epigenetics</b> and health behaviours.</p>
<p><b>Health Canada's 12 SDH</b> (linked to, but separate from, biological determinants like cholesterol, weight and blood pressure):</p>
<ol class="steps"><li>Income and social status</li><li>Employment and working conditions</li><li>Education and literacy</li><li>Childhood experiences</li><li>Physical environments</li><li>Social supports and coping skills</li><li>Healthy behaviours</li><li>Access to health services</li><li>Biology and genetic endowment</li><li>Gender</li><li>Culture</li><li>Race and racism</li></ol>
<ul><li><span class="k">Not inherently good or bad</span>: the same determinant acts differently depending on the others. Person A lives remotely because of low income and no affordable housing; Person B chooses a big country home on a high income. Distance from care hurts A far more.</li>
<li>Research shows <span class="k">associations, not guaranteed outcomes</span>; exposure to a negative determinant doesn't guarantee poor health. Watch your own <b>biases</b>: the "33-year-old from East London who took the bus" turns out to live in a new subdivision and lent his car to his daughter.</li>
<li><b>Language</b> matters: "housing" and "home" carry different meanings.</li>
<li><b>Effects are not uniform</b>: they vary with age, gender, race, BMI, marital status, activity, and between countries. In <b>Canada</b>, age, marital status, income, physical activity and unmet health care needs weigh more; in the <b>US</b>, gender, race, education, BMI and smoking. Determinants combine to reinforce or protect against each other.</li></ul>
`},
{t:"How each determinant acts on health", lo:[1,3], y:"H", h:`
<p class="why">"By what mechanism?" is how SDH are examined; each determinant has three named pathways.</p>
<table class="tbl"><tr><th>Determinant</th><th>Mechanisms</th><th>Canadian fact</th></tr>
<tr><td>Income and social status</td><td>Low income (food, safe housing, unhealthy behaviours, chronic illness); <b>income inequality</b> (larger disparities); <b>social exclusion</b> (marginalized groups lose access)</td><td>Montreal: life expectancy <span class="k">10.6 years higher</span> in rich than poor neighbourhoods</td></tr>
<tr><td>Employment and working conditions</td><td>Safety at work (injury, hypertension, CVD, stroke); <b>stress</b> from high demand with low control; social environment</td><td>30% of workers feel work puts their health at risk</td></tr>
<tr><td>Education and literacy</td><td>Job opportunities; sense of control; healthier lifestyle and access</td><td>Children of post-secondary-educated parents do better on exams</td></tr>
<tr><td>Childhood experiences</td><td><span class="k">Toxic stress alters brain development</span>; negative coping skills; ACE effects across the lifespan (latent, cumulative, pathway)</td><td></td></tr>
<tr><td>Physical environments</td><td>Walkability; <b>housing</b> (cost, crowding spreads infection, mould and damp cause respiratory illness); density (sprawl limits mobility; dense areas bring noise, light, poor sleep)</td><td><b>Housing insecure</b>: &gt;30% of income on housing, crowded or substandard</td></tr>
<tr><td>Social supports and coping</td><td>System supports (<b>social safety net</b>); personal coping style; buffering of adverse life events</td><td></td></tr>
<tr><td>Healthy behaviours</td><td>Shaped by all the other SDH; stress and violence raise smoking and substance use; low income and multiple jobs worsen diet</td><td></td></tr>
<tr><td>Access to health services</td><td>Proximity and transport; privilege (some can advocate for themselves); competing pressures</td><td>Bottom 33% of earners: 50% less likely to see a specialist, 40% more likely to wait &gt;5 days</td></tr>
<tr><td>Biology and genetic endowment</td><td><b>Epigenetics</b> (DNA methylation; nurturing environments turn on genes that improve the stress response); gene-environment (serotonin transporter; chronic stress speeds telomere loss, alters the HPA axis); predisposition</td><td></td></tr>
<tr><td>Gender</td><td>Discrimination (women, transgender and non-binary people at highest risk); pay gap; childcare responsibilities</td><td></td></tr>
<tr><td>Culture</td><td>Religious beliefs; cultural views of illness; access to cultural healing practices</td><td></td></tr>
<tr><td>Race and racism</td><td>Vulnerable populations; <b>marginalization</b> accumulates over life; discrimination → exclusion and low income</td><td>Canada 8th on the UN Human Development Index; Indigenous population <span class="k">33rd</span></td></tr></table>
<p><b>Adverse childhood experiences (ACEs)</b>: all types of abuse, neglect and other potentially traumatic experiences before age 18 (emotional or physical abuse, exposure to violence or substance abuse, neglect).</p>
`},
{t:"Three models: medical, lifestyle and living conditions", lo:[2], y:"H", h:`
<p class="why">"Apply the models to a case" is an objective: sort each explanation into the right lens, then use all three together.</p>
<table class="tbl"><tr><th>Model</th><th>Health is...</th><th>Obesity is due to...</th></tr>
<tr><td><b>Medical</b></td><td>Cells functioning or not</td><td>Genetic factors</td></tr>
<tr><td><b>Lifestyle</b></td><td>The result of individual choices (diet, exercise, smoking, alcohol)</td><td>Lack of exercise and poor food choices</td></tr>
<tr><td><b>Social / living conditions</b></td><td>Rooted in income, housing, food security, employment</td><td>Access to healthy food, a safe space to be active, a walkable neighbourhood</td></tr></table>
<p>The models are <span class="k">nested, not separate</span>: medical and lifestyle explanations sit inside living conditions, and all three together describe a person's health.</p>
<div class="case"><b>Abby in grade 3.</b> Her teacher says she reads below her peers, wanders during quiet reading, seems tired and often has no snack. Two years ago Jay lost his job, found another, and the family moved across town, far from their doctor; new school. Jay is drinking more ("just a couple beers"), raising two girls alone and supporting his mother, whose health is declining.</div>
<table class="tbl"><tr><th>Medical</th><th>Lifestyle</th><th>Living / social conditions</th></tr>
<tr><td>Vision problem; learning disability; sleep problem; poor nutrition (iron deficiency)</td><td>Chooses not to read; shy, avoids other children; lets her sister read for her; Jay drinks to cope</td><td>Grandmother can't read English to help; just moved schools; Jay's longer shifts leave less time to read together; rushed mornings, expensive healthy snacks</td></tr></table>
`},
{t:"Latency, accumulation and pathways", lo:[3], y:"H", h:`
<p class="why">Explains why a child's early exposures still matter years later, and why the timing of help matters.</p>
<ul><li>Three life-course mechanisms: <b>latency</b>, <b>accumulation</b>, <b>pathways</b>.</li>
<li><b>Latency</b>: an exposure at one point has an effect <span class="k">years to decades later</span>, despite intervening experiences. Example: tobacco in pregnancy → low birth weight → more adverse health conditions.</li>
<li><b>Accumulation</b>: social and material disadvantage <span class="k">adds up over the lifetime</span>.</li>
<li><b>Pathways</b>: one exposure <span class="k">sets a child on a trajectory</span> that leads to later ones.</li></ul>
<p>Children are especially susceptible because their brains are developing and they depend on adults for basic needs. They <b>start life at different levels of risk</b> depending on factors before birth. Why do some people with the same adversities do better? Partly biology, partly the <b>interventions, relationships and supports</b> they meet along the way: <span class="k">appropriately timed interventions are crucial</span> for changing the effects of ACEs.</p>
<p class="small">Only the latency tab was visible in the module; accumulation and pathways are described here from the notes' wording ("effects that are latent, cumulative or pathway", "disadvantage... will accumulate over the lifetime").</p>
`},
{t:"Upstream thinking", lo:[2,3], y:"H", h:`
<p class="why">Explains why sensible referrals fail: they treat the effects while the drivers keep working.</p>
<div class="case">Six months after a reading tutor, school screening for a learning disability and a single-parent support group were suggested, Abby still can't read well and is now <b>missing school</b>; Jay hasn't talked to the school. The interventions didn't reach far enough <b>upstream</b>.</div>
<table class="tbl"><tr><th></th><th>Upstream</th><th>Midstream</th><th>Downstream</th></tr>
<tr><td>Aim</td><td>Reform the social and economic structures that distribute wealth, power, opportunity, decision-making</td><td>Reduce exposure to hazards (better working and living conditions) or reduce risk (healthy behaviours)</td><td>Increase equitable access to health and social services for individuals and families</td></tr>
<tr><td>Level</td><td>Macro policy: national, transnational</td><td>Micro policy: regional, local, community, organizational</td><td>Service, or access to service</td></tr>
<tr><td>About</td><td><span class="k">The causes of the causes</span></td><td>The causes</td><td>The effects of the causes</td></tr></table>
<p><b>Abby's upstream drivers</b>: lack of childcare for single-parent families; inconsistent school resources to screen for learning and early literacy delays; few affordable resources for families coping with loss; no senior assistance for her grandmother (more burden on Jay); social assistance or employment insurance between jobs; stigma of single parenthood.</p>
<p>Medicine tends to individualize health (genes, lifestyle, choices); the upstream approach adds the <b>drivers of these conditions</b>. Knowing the SDH is the first step; look for factors that build <b>resilience</b> as well as those that add risk.</p>
`}
],
rr:["SDH (WHO) = conditions in which people are born, grow, work and age, and the drivers of those conditions.","Health Canada's 12: income/status, employment, education/literacy, childhood experiences, physical environment, social supports/coping, healthy behaviours, access to services, biology/genetics, gender, culture, race/racism.","SDH are not inherently good or bad, and show associations not guarantees: check your biases.","Montreal: rich neighbourhoods live 10.6 years longer; Canada 8th on HDI, Indigenous population 33rd.","Housing insecure = >30% of income on housing, crowded or substandard.","ACEs = abuse, neglect and other potentially traumatic experiences before 18; toxic stress alters brain architecture.","Models: medical (cells), lifestyle (choices), living conditions (income, housing, food): nested, use all three.","Life-course mechanisms: latency, accumulation, pathways; timely intervention changes ACE effects.","Upstream = causes of the causes (macro policy); midstream = causes; downstream = effects (access to services).","5–8% of preschoolers have a speech/language delay; check hearing and vision first."],
cards:[["WHO definition of the social determinants of health?","The conditions in which people are born, grow, work and age, and the fundamental drivers of these conditions."],["How many SDH does Health Canada list?","12."],["List Health Canada's 12 SDH.","Income and social status; employment and working conditions; education and literacy; childhood experiences; physical environments; social supports and coping skills; healthy behaviours; access to health services; biology and genetic endowment; gender; culture; race and racism."],["Are the SDH inherently good or bad?","Neither: each affects health differently depending on the person's other circumstances."],["What kind of relationship does SDH research show?","Associations, not guaranteed outcomes."],["Life expectancy gap between rich and poor Montreal neighbourhoods?","10.6 years."],["Three mechanisms by which income and social status act?","Low income, income inequality, social exclusion."],["What causes work stress in the SDH notes?","A mismatch between job demands and the worker's control over the job."],["Define housing insecure.","Paying more than 30% of income on housing, or living in crowded or substandard housing."],["Define adverse childhood experiences.","All types of abuse, neglect and other potentially traumatic experiences before age 18."],["How does toxic stress affect children?","Chronic activation of the stress response alters brain architecture and weakens neuronal pathway development."],["Canada's HDI rank vs its Indigenous population?","Canada 8th; Indigenous population 33rd."],["Access gap for the bottom third of earners?","50% less likely to see a specialist; 40% more likely to wait more than 5 days."],["Three models of health and disease?","Medical, lifestyle, social/living conditions."],["Obesity under each model?","Medical: genetics. Lifestyle: exercise and food choices. Living conditions: access to healthy food, safe space to be active, walkable neighbourhood."],["How do the three models relate?","They are nested and work together; medical and lifestyle factors are rooted in living conditions."],["Three life-course mechanisms?","Latency, accumulation, pathways."],["Define latency, with the slide's example.","An exposure has effects years to decades later: tobacco in pregnancy → low birth weight → later adverse health."],["Upstream interventions target what?","The causes of the causes: social and economic structures, at the macro policy level."],["Downstream interventions target what?","The effects of the causes: equitable access to health and social services."],["Why did Abby's tutor and support group fail?","They didn't address upstream drivers (her father's stressors, limited school screening resources, childcare, supports for loss and for her grandmother)."],["By what age do most children master the basics of their language?","4 years."],["Proportion of preschoolers with a speech or language delay or disorder?","5–8%."],["Two checks missing from Abby's history at age 3?","Hearing (not rechecked since newborn screen) and vision (never assessed)."]]}
,
{id:"w4-periodic", title:"Periodic Health Encounter: The Well Child and Adolescent", who:"Dr. Darren Van Dam", y:2, mins:8,
big:"A well-child visit follows the Rourke Baby Record: growth on WHO charts, concerns, nutrition, injury-prevention and family advice, developmental checks set after the usual age, a targeted exam and the Ontario immunization schedule; the well-adolescent visit adds confidentiality and a proactive sexual-health history.",
los:["Outline the steps of a systematic well child or adolescent exam and recognize concerning findings","Identify the signs of healthy and normal function in a child","Compare and contrast normal versus abnormal presentations in a child at an introductory level"],
secs:[
{t:"Goals and the Rourke Baby Record", lo:[1], y:"H", h:`
<p class="why">The six goals are the skeleton of every well-child visit, and the Rourke form is how they're done in Ontario.</p>
<ol class="steps"><li>Assess <b>growth</b></li><li>Address parent/caregiver <b>concerns</b></li><li>Assess and advise on <b>nutrition</b></li><li>Evidence-based <b>safety and injury prevention</b> advice</li><li>Assess <b>developmental milestones</b></li><li>Assess normal <b>physical development</b></li></ol>
<p>The lecture's caveat: <span class="k">you can't know what is abnormal until you know what is normal</span>.</p>
<p>The <b>Rourke Baby Record</b> (evidence-based infant/child health maintenance) has one page per visit (2, 3, 4, 5 years shown) with the same blocks: growth (WHO charts) → parent concerns → nutrition → education and advice → development → physical exam → problems, plans and referrals → investigations, screening and immunization. Evidence-based items are flagged in bold.</p>
<p><b>Nutrition at 2–5 years</b>: skim, 1% or 2% milk about <span class="k">500 mL/day</span>; <span class="k">avoid juice</span> and high-sugar or salty food; Canada's Food Guide; ask about vegetarian diets. At 2–3 years also breastfeeding/vitamin D 400 IU and a gradual move to a lower-fat diet.</p>
<table class="tbl"><tr><th>Advice area</th><th>Items</th></tr>
<tr><td>Injury prevention</td><td>Car seat/booster, bike helmets, poisons and poison control number, firearm safety, water safety, smoke and CO detectors, burns, falls (stairs, furniture/TV, trampolines); no pacifiers at 2 y</td></tr>
<tr><td>Behaviour</td><td>Parent-child interaction, discipline and parenting programs, high-risk children, parental fatigue and depression, family conflict, siblings</td></tr>
<tr><td>Family</td><td>Sleep habits, active living and screen time, <span class="k">difficulty making ends meet or food insecurity</span>, encourage reading, child care and school readiness, socializing</td></tr>
<tr><td>Environment</td><td>Second-hand smoke, e-cigarettes, cannabis; pesticides; sun, sunscreen, insect repellent</td></tr>
<tr><td>Other</td><td>Dental cleaning, fluoride, dentist; complementary medicine; <span class="k">no OTC cough/cold medicine</span>; toilet learning</td></tr></table>
`},
{t:"Development checks at 2 to 5 years", lo:[2,3], y:"M", h:`
<p class="why">Rourke items are set after the usual age of acquisition, so a missing item is a reason to assess further, not a normal variant.</p>
<table class="tbl"><tr><th>Visit</th><th>Rourke development items</th></tr>
<tr><td>2 y</td><td>Combines 2+ words; understands 1- and 2-step directions; walks backward 2 steps; tries to run; puts objects in a small container; pretend play with toys</td></tr>
<tr><td>3 y</td><td>2- and 3-step directions; sentences of 5+ words; stairs with handrail; twists lids, turns knobs; shares some of the time; make-believe with actions and words; turns pages singly; listens to stories 5–10 min</td></tr>
<tr><td>4 y</td><td>3-part directions; asks and answers lots of questions; stairs alternating feet; undoes buttons and zippers; tries to comfort someone upset</td></tr>
<tr><td>5 y</td><td>Counts to answer "how many?"; clear adult-like sentences; throws and catches a ball; hops on 1 foot several times; dresses with little help; cooperates; retells a story in sequence; separates easily from parent</td></tr></table>
<p>Every page ends with <b>"no parent/caregiver concerns"</b> as an item in its own right. Correct for prematurity if born at &lt;37 weeks.</p>
`},
{t:"Growth charts and the exam", lo:[1,2,3], y:"H", h:`
<p class="why">Growth is the first goal of every visit and the exam items are where screening happens.</p>
<ul><li>Use the <span class="k">WHO Growth Charts for Canada</span>: birth–24 months (length, weight, head circumference, weight-for-length) and 2–19 years (height, weight, <b>BMI</b>). Percentile lines: 3rd, 15th, 50th, 85th, 97th (99.9th on BMI and weight-for-length).</li>
<li>Correct age until <span class="k">24–36 months</span> if born at &lt;37 weeks. Head circumference after age 2 only if previously abnormal.</li>
<li><span class="k">After age 10, BMI is the best measure</span> (puberty timing varies); tracking weight alone is not advised. BMI = weight (kg) ÷ height (cm) ÷ height (cm) × 10,000.</li>
<li>What matters is the trend: a child following their own percentile is reassuring; crossing lines needs explanation.</li></ul>
<table class="tbl"><tr><th>Exam item (2–5 y)</th><th>Looking for</th></tr>
<tr><td>Eyes: <b>red reflex</b>, visual acuity</td><td>Vision problems</td></tr>
<tr><td><b>Corneal light reflex, cover-uncover test</b></td><td>Strabismus</td></tr>
<tr><td>Hearing inquiry</td><td>Hearing loss</td></tr>
<tr><td>Teeth</td><td>Caries risk</td></tr>
<tr><td><b>Tonsil size</b></td><td>Sleep-disordered breathing</td></tr>
<tr><td>Heart, lungs, abdomen</td><td>General exam</td></tr>
<tr><td>Blood pressure (from 3 y)</td><td>If at risk</td></tr></table>
<p><b>Investigations</b>: anemia screening and blood lead <b>if at risk</b>. Discuss immunization benefits and pain-reduction strategies at every visit.</p>
`},
{t:"The Ontario immunization schedule", lo:[1], y:"H", h:`
<p class="why">Knowing which vaccines fall at which visit is a routine well-child task and connects to the immunology and vaccine lectures at the end of the week.</p>
<table class="tbl"><tr><th>Age</th><th>Publicly funded vaccines (Ontario, January 2021 schedule)</th></tr>
<tr><td>2, 4 mo</td><td>DTaP-IPV-Hib, Pneu-C-13, Rot-5 (oral)</td></tr>
<tr><td>6 mo</td><td>DTaP-IPV-Hib, Rot-5</td></tr>
<tr><td>1 y</td><td>Pneu-C-13, <span class="k">Men-C-C, MMR</span> (no earlier than the 1st birthday)</td></tr>
<tr><td>15 mo</td><td>Varicella</td></tr>
<tr><td>18 mo</td><td>DTaP-IPV-Hib</td></tr>
<tr><td>4 y</td><td><span class="k">MMRV, Tdap-IPV</span></td></tr>
<tr><td>Grade 7 (school)</td><td><span class="k">Hep B</span> (2 doses), <span class="k">Men-C-ACYW</span>, <span class="k">HPV-9</span> (2 doses)</td></tr>
<tr><td>14 y</td><td>Tdap</td></tr>
<tr><td>Adult</td><td>Tdap once at 24 y, then Td every 10 years; at 65: herpes zoster (2 doses), Pneu-P-23</td></tr>
<tr><td>Yearly</td><td>Influenza every fall (children 6 mo–8 y getting it for the first time need 2 doses ≥4 weeks apart)</td></tr></table>
<p class="small">This is the 2021 schedule shown in the lecture. The immunology lecture notes Ontario's June 2024 change: <b>Pneu-C-15</b> replaced Pneu-C-13 for routine infant doses, and <b>Pneu-C-20</b> replaced Pneu-P-23 at 65 and for high-risk people.</p>
`},
{t:"The well adolescent visit", lo:[1,3], y:"H", h:`
<p class="why">The teen visit adds new goals: a sexual-health history, risk behaviours, and a relationship built on explained confidentiality.</p>
<ol class="steps"><li>Assess growth (height, weight, BMI percentile)</li><li>Address the <b>patient's</b> concerns</li><li>Sexual health assessment</li><li>Physical, social, mental and emotional health, including risk-taking (recreational drugs, smoking/vaping)</li><li>Build a <span class="k">therapeutic relationship</span>, explaining <span class="k">confidentiality and its limits</span></li></ol>
<p>Vaccines to check: grade 7 Hep B, Men-C-ACYW, HPV-9; Tdap at 14.</p>
<ul><li>Sexual activity and experimentation are <b>normative</b> parts of adolescence but carry risks: STIs, unplanned pregnancy, teen dating violence. Primary care can use existing relationships to make these talks easier.</li>
<li>When to raise it: at any appropriate time (watch for red flags), and <span class="k">proactively by grade 9 (age 14–15)</span>.</li>
<li>Survey data shown: about 28% of 15–17-year-olds and 80% of 20–24-year-olds have had intercourse; in grade 9, about two-thirds report deep kissing and 30% oral sex, rising to about 80% and 53% by grade 11.</li></ul>
`},
{t:"Sexual health: the 7 P's and consent", lo:[1,3], y:"H", h:`
<p class="why">The 7 P's give the sexual history a structure; the consent table is the legal frame you'll need when a teen discloses.</p>
<table class="tbl"><tr><th>P</th><th>Ask about</th></tr>
<tr><td>Partners</td><td>Single or multiple</td></tr>
<tr><td>Practices</td><td>Intercourse and other behaviours, risk-taking, unsafe practices (e.g. sharing toys)</td></tr>
<tr><td>Protection from STIs</td><td>Not only for intercourse; <span class="k">test with any concern regardless of symptoms</span> (STIs are often asymptomatic); explain mandatory reporting of positives to Public Health; recommend condoms to all sexually active youth</td></tr>
<tr><td>Past history of STIs</td><td>An <b>independent risk factor</b> for future STIs</td></tr>
<tr><td>Prevention of pregnancy</td><td>Consistent condoms; hormonal (pill, patch, ring, injectable progestin); <b>LARCs</b> (IUCs, subdermal implant, new in Canada 2020)</td></tr>
<tr><td>Permission</td><td>Consent</td></tr>
<tr><td>Personal identity</td><td>Gender identity</td></tr></table>
<table class="tbl"><tr><th>Age</th><th>Can consent to sexual activity?</th></tr>
<tr><td>Under 12</td><td><span class="k">No, to any sexual activity</span></td></tr>
<tr><td>12–13</td><td>Non-exploitative sex if the age difference is <span class="k">≤2 years</span></td></tr>
<tr><td>14–15</td><td>Non-exploitative sex if the age difference is <span class="k">≤5 years</span></td></tr>
<tr><td>16+</td><td>Non-exploitative sex</td></tr>
<tr><td>Under 18</td><td><span class="k">Never to exploitative sex</span>: pornography, prostitution, sex with a person in a position of trust or authority</td></tr></table>
`}
],
rr:["Well-child goals: growth, concerns, nutrition, safety advice, development, physical development.","Rourke Baby Record: growth → concerns → nutrition → advice → development → exam → plans → screening and immunization.","2–5 y nutrition: lower-fat milk ~500 mL/day, avoid juice and sugary/salty food, Canada's Food Guide.","Rourke development items are set after typical acquisition: a missing item means assess further.","WHO Growth Charts for Canada; correct for prematurity to 24–36 months; BMI best after age 10.","Exam: red reflex/acuity, corneal light reflex and cover-uncover, hearing, teeth, tonsils/sleep-disordered breathing, BP from 3 if at risk.","Ontario 2021: 2-4-6 mo DTaP-IPV-Hib; 1 y MMR, Men-C-C, Pneu-C-13; 15 mo varicella; 4 y MMRV + Tdap-IPV; grade 7 Hep B, Men-C-ACYW, HPV-9; 14 y Tdap.","Teens: confidentiality and its limits; raise sexual health proactively by grade 9.","7 P's: partners, practices, protection, past STIs, pregnancy prevention, permission, personal identity.","Consent: <12 never; 12–13 within 2 y; 14–15 within 5 y; 16+ yes; <18 never to exploitative sex."],
cards:[["Six goals of the well-child assessment?","Assess growth, address concerns, nutrition, safety/injury advice, developmental milestones, normal physical development."],["Lecture's caveat about normal and abnormal?","You can't know what is abnormal until you know what is normal."],["Milk advice at 2–5 years?","Skim, 1% or 2% milk, about 500 mL per day."],["Medicine the Rourke form says to avoid in young children?","OTC cough and cold medicine."],["Social question built into the Rourke 'Family' section?","Difficulty making ends meet or food insecurity."],["What does a missing Rourke development item mean?","Consider further developmental assessment (items are set after typical acquisition)."],["Two Rourke items at 4 years?","Any of: 3-part directions, asks and answers many questions, stairs alternating feet, undoes buttons/zippers, comforts someone upset."],["Two Rourke items at 5 years?","Any of: counts to answer 'how many', clear sentences, throws and catches, hops on one foot, dresses with little help, retells a story, separates easily."],["Which growth charts are used in Canada?","WHO Growth Charts for Canada."],["Until when do you correct for prematurity on growth charts?","24–36 months, if born before 37 weeks."],["Best growth measure after age 10?","BMI (puberty timing varies; weight alone is not advised)."],["BMI formula on the chart?","Weight (kg) ÷ height (cm) ÷ height (cm) × 10,000."],["Two eye tests for strabismus at the 2–5 year visits?","Corneal light reflex and cover-uncover test."],["Why examine tonsil size?","Sleep-disordered breathing."],["Investigations done only if at risk at 2–5 years?","Anemia screening and blood lead."],["Ontario vaccines at 1 year?","MMR, Men-C-C, Pneu-C-13."],["Ontario vaccines at 4 years?","MMRV and Tdap-IPV."],["School-based grade 7 vaccines?","Hep B (2 doses), Men-C-ACYW, HPV-9 (2 doses)."],["Adolescent pertussis booster age?","14 years (Tdap)."],["Which oral vaccine is given at 2, 4 and 6 months?","Rotavirus (Rot-5)."],["Children 6 months–8 years getting influenza vaccine for the first time need?","2 doses at least 4 weeks apart."],["Five goals of the well-adolescent assessment?","Growth; patient concerns; sexual health; physical, social, mental and emotional health incl. risk behaviours; therapeutic relationship with confidentiality and its limits."],["When should sexual health be raised proactively?","By grade 9 (age 14–15), and any time it is appropriate."],["The 7 P's?","Partners, practices, protection from STIs, past STIs, prevention of pregnancy, permission (consent), personal (gender) identity."],["Why test for STIs without symptoms?","STIs are often asymptomatic."],["Can a 13-year-old consent to sex with a 16-year-old?","No: at 12–13 the age difference must not exceed 2 years."],["Age gap allowed for consent at 14–15?","Up to 5 years (non-exploitative)."],["What can no one under 18 consent to?","Exploitative sex: pornography, prostitution, sex with a person in a position of trust or authority."]]}
]},
{name:"3 · Behaviour, disability and adolescence", lectures:[
{id:"w4-behav", title:"Common Childhood Behaviours", who:"Dr. Farah Abdulsatar", y:3, mins:6,
big:"The key question for any childhood behaviour is whether it is typical for the child's developmental age: if so, reassure and give anticipatory guidance; if not, assess further (OPQRSTAAA history, development, social and family history, full exam) and build a plan the family is ready and able to follow.",
los:["Elicit the effect of behaviours on the function of a child and family","Describe the role of functional impairment in the diagnosis of neurodevelopmental disorders such as ADHD","Identify risk factors for developmental disability or mental health problems in the family, medical and social histories","Propose a management plan: anticipatory guidance, therapeutic and parenting referrals, community resources and follow-up"],
secs:[
{t:"Typical or atypical? The assessment", lo:[1,2,3], y:"H", h:`
<p class="why">Every behaviour question starts here: the same behaviour can be expected at one developmental age and a warning sign at another.</p>
<ul><li>Typical and expected for the child's <b>developmental age</b> → <span class="k">reassure and give anticipatory guidance</span>.</li>
<li>Atypical → <b>further assessment</b> for an underlying disorder that makes the behaviour atypical.</li></ul>
<p><b>History of the chief complaint: OPQRSTAAA</b></p>
<table class="tbl"><tr><th>Letter</th><th>Ask about</th></tr>
<tr><td>O</td><td>Onset: when it started</td></tr>
<tr><td>P</td><td>Precipitating factors</td></tr>
<tr><td>Q</td><td>Quality or nature of the behaviour</td></tr>
<tr><td>R</td><td>Related symptoms that appeared with it</td></tr>
<tr><td>S</td><td><span class="k">Severity: whether and how it impairs the child's or family's function</span></td></tr>
<tr><td>T</td><td>Timeline since onset</td></tr>
<tr><td>A A A</td><td>Aggravating factors, Alleviating factors, Attempted interventions</td></tr></table>
<ul><li>A detailed <b>developmental history</b>, possibly with an assessment tool.</li>
<li>A thorough <b>social and family history</b>: risk factors for the behaviour and <span class="k">barriers</span> to the family taking part in your plan.</li>
<li>A <b>full physical exam</b> for an underlying condition: <span class="k">discomfort or pain can present as anger or irritability</span>, especially in young children with limited communication; <b>dysmorphic features</b> may point to a syndrome associated with anger or self-injury.</li></ul>
<p>Severity is where functional impairment enters: in neurodevelopmental disorders such as ADHD, impairment of the child's or family's function is what separates a disorder from a behaviour.</p>
`},
{t:"The management plan", lo:[4], y:"H", h:`
<p class="why">The objectives list the parts of a plan; the handout adds that the family has to be ready and able to follow it.</p>
<ul><li>Typical behaviour → <b>anticipatory guidance</b>.</li>
<li>Atypical → further assessment and a specific plan that considers:
<ul><li>The child's and family's <span class="k">readiness to participate</span></li>
<li>Anticipated <span class="k">barriers</span> to taking part</li></ul></li>
<li>Parent behaviour-management programs offered through community services: <span class="k">Triple P</span>, <span class="k">Incredible Years</span>.</li>
<li>For non-compliance and explosive behaviour: <b>Dr. Ross Greene's Collaborative Problem Solving</b> (Think:Kids) and <i>The Explosive Child</i>.</li>
<li>Parent reading recommended: "Positive discipline for young children" (Caring for Kids) and the CPS statement on supporting positive parenting.</li></ul>
<p>The well-baby visit is the natural place for this: it is a chance to give anticipatory guidance on expected behaviours, and to notice when a behaviour exceeds what is expected and raises concern for a neurodevelopmental or mental-health disorder.</p>
`},
{t:"Infancy: colic, headbanging and self-stimulation", lo:[1,4], y:"H", h:`
<p class="why">These are frequent, distressing reasons for parents to call; each has a short, specific answer.</p>
<p><b>Infant colic</b></p>
<ul><li>Affects <span class="k">up to 20%</span> of infants; a clinical diagnosis by <b>Rome IV</b>, all of:
<ol><li>Symptoms start and stop in an infant <span class="k">under 5 months</span></li>
<li>Recurrent, prolonged crying, fussing or irritability, without obvious cause, that caregivers can't prevent or resolve</li>
<li>No failure to thrive, fever or illness</li></ol></li>
<li>Also called the <b>period of PURPLE crying</b> (linked to shaken-baby prevention); thought to be a normal variant of infant brain development.</li>
<li>Management: education, reassurance, and making sure parents have <span class="k">support and can take breaks</span>. <span class="k">No evidence</span> that probiotics or over-the-counter colic treatments work.</li></ul>
<p><b>Headbanging</b>: some children in the first 2 years; usually for <b>attention</b>, to <b>avoid a request</b>, or for <b>self-soothing</b>; more common with neurodevelopmental disabilities. Management: <span class="k">"connect then redirect"</span>.</p>
<p><b>Infant masturbation</b>: infrequent but very distressing to parents; can be <span class="k">mistaken for seizures or movement disorders</span> because of the repetitive movements. Children quickly learn to keep it "private" as they get older. Management: caregiver education, connect then redirect.</p>
`},
{t:"Tantrums and Jose", lo:[1,3,4], y:"H", h:`
<p class="why">Tantrums are the classic "is this normal?" question, and the case tests whether a frightening family history is relevant.</p>
<ul><li>Very common, especially at <span class="k">18 months to 3 years</span>: screaming, stomping, hitting, headbanging, falling down.</li>
<li>Typically brief (<span class="k">under 5 minutes</span>) and improve with age.</li>
<li>Occasionally with <b>breath-holding spells</b>. Clinical pearl: breath-holding spells can be associated with <span class="k">iron deficiency anemia</span>.</li>
<li>For significant tantrums, rule out: <b>sensory impairment</b> (a child who can't see or hear well gets upset), <b>communication disorders</b> (a child struggling to communicate will tantrum), and <b>adverse childhood experiences</b> (abuse, neglect, witnessing violence).</li>
<li>Parent strategies through community programs: Triple P, Incredible Years.</li></ul>
<div class="case"><b>Jose, 3, healthy, at his 3-year well-child visit.</b> When he doesn't get what he wants he cries, screams and bangs his head against the wall until his parents give in; worried about his head, they immediately give him what he wants. Family history: his maternal uncle had a <b>severe traumatic brain injury at age 5</b> (fell from a horse) and now, as an adult, has a global developmental disability and is fully dependent on others.</div>
<p>Points the lecture's material supports: tantrums with headbanging are common at 3 and typically used for attention or to avoid a request; giving in immediately rewards them; the uncle's disability was <span class="k">acquired from trauma, not inherited</span>, so it is not a family risk factor. Plan: anticipatory guidance, connect then redirect, a parenting program (Triple P, Incredible Years), check that he can see, hear and communicate.</p>
<p class="small">The module's two case questions ("Is his behaviour typical?" and "What suggestions do you have?") were click-to-reveal and their answers were not captured; the points above are drawn from the handout.</p>
`},
{t:"Non-compliance and school avoidance", lo:[1,3,4], y:"H", h:`
<p class="why">Both look like defiance; the lecture's point is to look for a mismatch between demand and ability, or an anxiety driver.</p>
<p><b>Non-compliance</b>: not following caregivers' or teachers' requests. First ask:</p>
<ol class="steps"><li>Are the expectations <span class="k">appropriate for age and developmental stage</span>?</li><li>If yes, is there a <span class="k">skill deficit</span> keeping the child from meeting the request?</li></ol>
<p>Repeatedly pressing an expectation the child can't meet often leads to dysregulated behaviour and aggression. Resource: Ross Greene's Collaborative Problem Solving.</p>
<p><b>School avoidance</b>: affects <span class="k">5%</span> of school children.</p>
<ul><li>Often with a shy temperament or <b>separation anxiety</b>.</li>
<li>Consider past <b>trauma or bullying</b> as a precipitating or perpetuating factor.</li>
<li>Assess for an underlying disorder that makes school harder: <b>learning disability, language disorder</b>.</li>
<li>Management: caregivers and school administration collaborate on an <span class="k">early return to school</span> (the goal); manage anxiety if it is a main contributor; coach and support the child at school and caregivers at drop-off.</li></ul>
`}
],
rr:["Typical for developmental age → reassure and give anticipatory guidance; atypical → assess further.","OPQRSTAAA: onset, precipitants, quality, related symptoms, severity (impact on function), timeline, aggravating, alleviating, attempted interventions.","Social and family history finds risk factors and barriers; exam: pain shows as irritability, dysmorphic features suggest a syndrome.","Plan considers family readiness and barriers; parenting programs Triple P and Incredible Years; Ross Greene's Collaborative Problem Solving.","Colic: up to 20%; Rome IV (all 3) with onset and end before 5 months; reassurance, support, breaks; no evidence for probiotics or OTC products.","Headbanging: first 2 years; attention, avoidance or self-soothing; more common in neurodevelopmental disabilities; connect then redirect.","Infant masturbation can be mistaken for seizures or movement disorders.","Tantrums: 18 months–3 years, under 5 minutes; breath-holding linked to iron deficiency anemia; rule out sensory, communication, ACEs.","Non-compliance: is the request age-appropriate, and does the child have the skill?","School avoidance 5%: anxiety, bullying/trauma, learning or language disorder; goal is early return."],
cards:[["First question when assessing a childhood behaviour?","Is it typical for the child's developmental age?"],["Response to a typical behaviour?","Reassure parents and give anticipatory guidance."],["What does OPQRSTAAA stand for?","Onset, Precipitating factors, Quality, Related symptoms, Severity, Timeline, Aggravating, Alleviating, Attempted interventions."],["Which OPQRSTAAA item captures functional impairment?","Severity: whether and how it impairs the child's or family's function."],["Two things the social and family history should identify?","Risk factors for the behaviour and barriers to the family joining the plan."],["How may pain present in a young child?","Anger or irritability."],["Why look for dysmorphic features?","They may reveal a syndrome associated with anger or self-injurious behaviour."],["Two things the management plan must consider?","The family's readiness to participate and anticipated barriers."],["Two parent behaviour-management programs named?","Triple P and Incredible Years."],["Resource for non-compliance and explosive behaviour?","Ross Greene's Collaborative Problem Solving (The Explosive Child)."],["Prevalence of infant colic?","Up to 20% of infants."],["Rome IV criteria for colic?","All of: starts and stops before 5 months; recurrent prolonged crying/fussing without obvious cause that caregivers can't prevent or resolve; no failure to thrive, fever or illness."],["Other name for infant colic?","The period of PURPLE crying."],["Evidence for probiotics or OTC colic treatments?","None."],["Colic management?","Education, reassurance, and making sure parents have support and can take breaks."],["Three reasons toddlers headbang?","Seeking attention, avoiding a request, self-soothing."],["Headbanging management?","Connect then redirect."],["Infant masturbation can be mistaken for what?","Seizures or movement disorders."],["Typical age and duration of tantrums?","18 months to 3 years; under 5 minutes."],["Clinical pearl about breath-holding spells?","They can be associated with iron deficiency anemia."],["Three causes to rule out in significant tantrums?","Sensory impairment, communication disorders, adverse childhood experiences."],["Is Jose's uncle's disability a hereditary risk?","No: it was acquired from a traumatic brain injury."],["Two questions to ask about non-compliance?","Is the request appropriate for age and stage? If so, is there a skill deficit?"],["What can repeated unmet demands lead to?","Dysregulated behaviour and aggression."],["Prevalence of school avoidance?","5% of school children."],["Underlying disorders to assess in school avoidance?","Learning disability and language disorder (also bullying, trauma, separation anxiety)."],["Goal of school-avoidance management?","Early return to school, with caregiver–school collaboration."]]}
,
{id:"w4-disab", title:"The Child with a (Dis)Ability", who:"Dr. Michelle Danby", y:2, mins:10,
big:"Delay in more than one domain in a young child is early developmental impairment (formerly global developmental delay); hearing, vision and genetic testing come first, early referral to speech, a children's treatment centre and peer settings shouldn't wait for a label, and only a psychoeducational assessment around age 8 can diagnose intellectual or learning disability; families need direct, compassionate news and lifelong support.",
los:["Review different terms that refer to categories of disabilities","Review developmental milestones and red flags","Identify when there may be a developmental disability","State the developmental age of the patient","Propose investigations","Identify local resources for the family","See how the diagnostic label can change over time as the child grows older","Review the concept of a Children's Treatment Centre","Review attitudes toward disability","Review the approach to families and patients with disabilities, and how best to support them"],
secs:[
{t:"Terms: from delay to disability", lo:[1,7], y:"H", h:`
<p class="why">The label depends on age and on testing, so the terms come with a timeline.</p>
<ul><li>Delays in <span class="k">more than one area</span> = <b>Global Developmental Delay (GDD)</b>; the <span class="k">newer term is Early Developmental Impairment (EDI)</span>.</li>
<li>Not every child with GDD/EDI becomes an adult with a developmental disability: some <b>catch up</b> with early therapy or treatment of an underlying cause.</li>
<li>When challenges persist and standardized testing becomes possible, a <b>neurodevelopmental disability</b> diagnosis can be made.</li></ul>
<table class="tbl"><tr><th>Neurodevelopmental disabilities</th><th>Note</th></tr>
<tr><td>GDD / EDI</td><td>In childhood</td></tr>
<tr><td><b>Intellectual disability</b></td><td><span class="k">IQ under 70 and impaired adaptive functioning</span></td></tr>
<tr><td>Autism spectrum disorder</td><td></td></tr>
<tr><td>Specific learning disorder</td><td></td></tr>
<tr><td>Communication / language disorder</td><td></td></tr>
<tr><td>ADHD</td><td></td></tr>
<tr><td>Motor disorder; tic disorder</td><td></td></tr></table>
<p><b>Intellectual and Developmental Disabilities (IDD)</b> is a synonymous term: life-long limits in intellectual functioning and conceptual, social or practical skills that emerge <span class="k">before age 18</span>.</p>
`},
{t:"Milestones and red flags: what this lecture adds", lo:[2,3], y:"H", h:`
<p class="why">Week 3 built the milestone ladder; this lecture adds the language and social-communication detail used to spot disability and autism.</p>
<ul><li><b>Fine motor</b>: 4 mo grasps object placed in hand; 6 mo reaches, grabs, transfers; <span class="k">9 mo pincer grasp</span>; 12 mo releases; 15 mo blocks in and out of a bucket; 18 mo tower of 2, scribbles.</li>
<li><span class="k">Language is the single best indicator of intellectual ability</span>. It has expressive and receptive parts, and can be non-vocal (gestures, signs, pictures). Ask "<b>How does your child communicate with you?</b>", how they show displeasure or happiness, and how they request a want or need, not just how many words.</li>
<li>Intelligibility to strangers: <span class="k">50% by 2 y, 75% at 3 y, 100% by 4 y</span>. Environmental exposure to language is essential.</li>
<li><b>Joint attention</b>, the "quintessential" social milestone near the end of the first year: turns to name at 10 mo; <b>proto-imperative</b> pointing (to request) 12–14 mo; <b>proto-declarative</b> pointing (to show interest) by 16 mo; brings objects to show at 18 mo; simple pretend play 18 mo; parallel play 2 y; complex pretend play 30 mo; cooperative play 3 y.</li>
<li>Crawling is not a prerequisite for walking; pulling to stand is.</li></ul>
<table class="tbl"><tr><th>Domain</th><th>Red flags</th></tr>
<tr><td>Motor</td><td>Persistent primitive reflexes; poor head control sitting at 4 mo; hands fisted at 4 mo; can't sit at 9 mo; not standing by 15 mo; not walking at 18 mo; <b>frog legs (hypotonia)</b> or <b>scissoring (spasticity)</b>; <span class="k">hand preference under 2 y (hemiplegia)</span></td></tr>
<tr><td>Language</td><td>No turning to sound by 6 mo; no consonant babble by 9 mo; no single words by 18 mo; no 2-word phrases by 2 y; no 3-word sentences or unintelligible by 3 y</td></tr>
<tr><td>Social-emotional</td><td>No smiles by 6 mo; no reciprocal vocalizing or expressions by 9 mo; no response to name or reciprocal gestures by 12 mo; no pointing by 15 mo; no simple pretend play by 18 mo; <span class="k">regression at any age</span></td></tr></table>
`},
{t:"Olivia at 18 months", lo:[3,4,5,6,8], y:"H", h:`
<p class="why">The case walks through the core steps: developmental age, label, investigations and resources.</p>
<div class="case"><b>Olivia, 18 months</b>, term, healthy, no family history. Rourke: only 3 words (expected 15–20), not pointing to body parts, not walking alone. Nipissing: failed 5 items. Strengths: very social, good eye contact, starting to point and gesture, stacking blocks and putting them in and out of a container; attentive family.</div>
<table class="tbl"><tr><th>Question</th><th>Answer</th></tr>
<tr><td>Developmental age?</td><td><span class="k">12–15 months</span></td></tr>
<tr><td>Most likely diagnosis?</td><td><span class="k">Early Developmental Impairment</span> (delays in more than one domain; GDD is the older term; "expressive language delay" and "gross motor delay" are true but incomplete)</td></tr>
<tr><td>Investigations?</td><td><span class="k">All of the above</span>: hearing test by an audiologist (rule out hearing loss in any speech delay); vision by an optometrist (vision affects all development); genetic testing (more than one domain affected)</td></tr></table>
<p>Hearing and vision were normal, genetics pending. <b>Next steps</b>:</p>
<ul><li>Refer to speech-language pathology (<b>tykeTALK</b> in London).</li>
<li>Refer to the nearest <span class="k">Children's Treatment Centre</span> (Thames Valley Children's Centre in London; John McGivney Children's Centre in Windsor): <b>OHIP-covered therapy</b> such as PT for gross motor delay and OT for fine motor and adaptive skills.</li>
<li>Encourage time with same-age peers: high-quality daycare, EarlyON centres, library programs.</li></ul>
`},
{t:"Olivia at 4 and at 8: how the label changes", lo:[4,7], y:"H", h:`
<p class="why">Shows why a toddler's label is provisional and what finally confirms intellectual disability.</p>
<div class="case"><b>Age 4</b>, starting school: progress with speech therapy and PT but still behind: 2–3-word sentences, 50% intelligible, runs awkwardly, can't alternate feet on stairs, starting imaginative play, scribbles and draws a straight line. <b>Developmental age: 2 years.</b></div>
<p>Transition to school: meet with the school about supports; therapies move from the treatment centre to the school; extracurriculars for friends and confidence; focus on <b>ability</b> and participation.</p>
<div class="case"><b>Age 8, grade 3</b>, still behind and struggling. Keep therapies going and advocate for a <b>psychoeducational assessment</b>.</div>
<ul><li>Done through the school, usually <span class="k">grade 3 / age 8 at the earliest</span>, by a <b>psychologist</b> (private testing is possible but very expensive).</li>
<li>The <span class="k">only way to officially diagnose intellectual disability or learning disability</span>.</li>
<li>Olivia: low scores in all areas, total IQ under 70, struggles with <b>adaptive functioning</b> (how well a person handles common demands of life and how independent they are compared with others of similar age and background) → <b>Intellectual Disability</b>.</li></ul>
`},
{t:"Causes and lifelong supports", lo:[6,8,10], y:"M", h:`
<p class="why">Families will ask why it happened and what help exists; often no cause is found.</p>
<p>A specific cause is found in <span class="k">under 50% of mild</span> and <span class="k">over 75% of severe</span> disability.</p>
<table class="tbl"><tr><th>Category</th><th>Examples</th></tr>
<tr><td>Chromosomal / genetic</td><td>Trisomies, deletions; Fragile X, Rett syndrome; nonsyndromal autosomal mutations</td></tr>
<tr><td>Brain malformation</td><td>Lissencephaly, hydrocephalus</td></tr>
<tr><td>Metabolic</td><td>Metabolic disorders</td></tr>
<tr><td>Congenital infection</td><td>CMV, HIV, toxoplasmosis, syphilis, HSV</td></tr>
<tr><td>Perinatal</td><td>HIE, IVH, prematurity, IUGR, drug/alcohol exposure, cerebral palsy</td></tr>
<tr><td>Postnatal</td><td>Trauma, abuse, meningitis, hypothyroidism, neglect</td></tr></table>
<p>Olivia's genetic testing was negative and no cause was found. Adjusting hopes and expectations is a <b>grieving process</b> that can happen before birth, at birth or much later; supporting it is part of the physician's job.</p>
<p><b>Supports as she grows</b>: therapy and school supports; Learning Disability Association; Special Education; extra funding (provincial, federal, charities); <b>respite</b>; camps and sports; primary care (growth, eating, sleep, sexuality); watching for family stress; advocacy; forms; and the <span class="k">transition to adult care</span> through <b>Developmental Services Ontario (DSO)</b> and long-term care planning.</p>
`},
{t:"Cole: autism red flags and screening", lo:[2,3,5,6], y:"H", h:`
<p class="why">The case pairs the autism red flags with the screening tool and the "refer early" message.</p>
<div class="case"><b>Cole, 18-month well-baby visit</b>: doesn't respond to his name, no eye contact, very upset with the exam, keeps trying to run out. Strengths: good gross and fine motor skills (climbs on and off the table, builds and knocks down towers); parents say he lets them know what he wants by <b>taking their hand and bringing them to it</b>.</div>
<ul><li><span class="k">M-CHAT</span> (Modified Checklist for Autism in Toddlers): a <b>Level II, autism-specific</b> screener. Cole's answers: no following a point, no pretend play, no pointing to ask or to show, no interest in other children, no response to name, no smiling back, no eye contact, no imitation; finger movements near the eyes, upset by everyday noises.</li>
<li><b>ASD red flags</b>: <span class="k">joint attention is key</span> (proto-imperative pointing 12–14 mo, proto-declarative 14–16 mo); regression; "in his own world"; no showing or sharing interest or enjoyment; <span class="k">using the caregiver's hand as a tool</span>; repetitive movements with objects or body; poor gaze; no response to name.</li>
<li>Most important next step: <span class="k">all of the above</span>: pediatrics (community pediatrics or ASD diagnostic hub), speech therapy (tykeTALK), OT at the treatment centre (sensory issues, toileting, sleep, fine motor), and <b>audiology</b> to rule out hearing loss.</li>
<li><span class="k">Refer for early intervention while waiting</span> for the diagnosis; support the family; daycare, EarlyON, library programs.</li></ul>
`},
{t:"Autism: the DSM-5 criteria", lo:[1,3], y:"M", h:`
<p class="why">The two-part structure (all of A, two of B) is easy to test.</p>
<table class="tbl"><tr><th>Criterion</th><th>Requirement</th><th>Items</th></tr>
<tr><td><b>A</b>: social communication and interaction, across contexts</td><td><span class="k">All 3</span></td><td>1. Social-emotional reciprocity; 2. Nonverbal communicative behaviours (eye contact, gestures, facial expression); 3. Developing, maintaining and understanding relationships</td></tr>
<tr><td><b>B</b>: restricted, repetitive behaviour, interests, activities</td><td><span class="k">At least 2 of 4</span></td><td>1. Stereotyped or repetitive movements, object use or speech (hand flapping, lining up toys, echolalia); 2. Insistence on sameness, routines, rituals; 3. Highly restricted, fixated interests; 4. Hyper- or hyporeactivity to sensory input</td></tr></table>
`},
{t:"Giving the news and approaches to care", lo:[9,10], y:"H", h:`
<p class="why">How news is given and how visits are run shape trust for years.</p>
<p><b>Giving the news</b>: parents may expect it, be caught off guard or not accept it; meet them where they are, focused on what is best for the child.</p>
<ol class="steps"><li>Be direct, sit down, give a <span class="k">warning phrase</span>, get to the point quickly.</li><li>Give time to absorb; <span class="k">be comfortable with silence</span> and stay present.</li><li>Allow ample questions and <span class="k">book a follow-up</span> for the questions that come later.</li></ol>
<table class="tbl"><tr><th>Approach</th><th>In practice</th></tr>
<tr><td>Person-centred care</td><td>Enough appointment time; adapt the environment (lights, sounds, seating, time of day, comfort objects)</td></tr>
<tr><td>Decision-making capacity</td><td>Assess as children grow; varies with the decision and the person; <span class="k">don't assume a patient can't decide</span></td></tr>
<tr><td>Caregivers</td><td>High mental, physical and economic stress: screen for their needs, connect to respite and funding</td></tr>
<tr><td>Communication</td><td><span class="k">Address the patient directly</span>; involve caregivers without letting them take over decisions inappropriately; some time alone with older children for safety concerns; build trust; compassion and empathy</td></tr></table>
<p>More than <span class="k">850,000 children in Canada</span> live with a brain-based developmental disability, with poorer health, lower educational achievement, fewer economic opportunities and more poverty. Emerging issues: continuity of care, home-care standards, respite, residential housing, and training primary care to care for them as adults.</p>
`}
],
rr:["GDD (older term) = Early Developmental Impairment (newer): delays in more than one domain; some children catch up.","Intellectual disability = IQ under 70 plus impaired adaptive functioning; IDD begins before 18.","Language is the single best indicator of intellectual ability; ask how the child communicates.","Intelligibility 50% at 2 y, 75% at 3 y, 100% at 4 y; pincer grasp 9 mo.","Proto-imperative pointing 12–14 mo; proto-declarative 14–16 mo; regression at any age is a red flag; hand preference under 2 suggests hemiplegia.","Olivia at 18 mo: developmental age 12–15 mo, EDI; investigate hearing, vision, genetics.","Refer early: tykeTALK, Children's Treatment Centre (OHIP-covered PT/OT), daycare, EarlyON, library.","Psychoeducational assessment (school, psychologist, grade 3/age 8 at earliest) is the only official way to diagnose ID or LD.","Cause found in under 50% of mild and over 75% of severe disability.","Cole: M-CHAT is a Level II autism-specific screener; refer to pediatrics, speech, OT and audiology, and start intervention before diagnosis.","DSM-5 ASD: all 3 of A (social communication) + at least 2 of 4 of B (restricted, repetitive).","Giving news: warning phrase, silence, follow-up; address the patient directly; don't assume incapacity."],
cards:[["Newer term for Global Developmental Delay?","Early Developmental Impairment."],["Define GDD/EDI.","Developmental delay in more than one area in a young child."],["Does every child with GDD become an adult with a developmental disability?","No: some catch up with early therapy or treatment of an underlying cause."],["Two requirements for intellectual disability?","IQ under 70 and impairment in adaptive functioning."],["Before what age do IDD emerge?","18 years."],["Single best indicator of intellectual ability?","Language skills."],["Better question than 'how many words?'","How does your child communicate with you?"],["Intelligibility to strangers at 2, 3 and 4 years?","50%, 75%, 100%."],["Age of pincer grasp?","9 months."],["Proto-imperative vs proto-declarative pointing?","Pointing to request (12–14 months) vs pointing to show interest (by 14–16 months)."],["Age of complex pretend play?","30 months."],["What does hand preference before age 2 suggest?","Hemiplegia."],["Frog legs and scissoring indicate?","Hypotonia and spasticity, respectively."],["Red flag at any age?","Regression: loss of previously acquired babbling, speech or social skills."],["Is crawling required before walking?","No, but pulling to stand is."],["Olivia's developmental age at 18 months?","12–15 months."],["Why is EDI, not expressive language delay, Olivia's diagnosis?","She is delayed in more than one domain."],["Why order hearing, vision and genetic tests in a child with EDI?","Hearing loss causes speech delay; vision problems affect all development; multi-domain delay may have a genetic cause."],["Local preschool speech program in London?","tykeTALK."],["What does a Children's Treatment Centre provide?","OHIP-covered therapy such as physiotherapy and occupational therapy (and more) for children with disabilities."],["Olivia's developmental age at 4?","2 years."],["Who does a psychoeducational assessment, and when?","A psychologist, through the school, usually grade 3/age 8 at the earliest."],["Only way to officially diagnose ID or a learning disability?","Psychoeducational assessment."],["Define adaptive functioning.","How well a person handles common demands in life and how independent they are compared with others of similar age and background."],["How often is a cause found in mild vs severe disability?","Under 50% of mild; over 75% of severe."],["Name three congenital infections that cause developmental disability.","Any of CMV, HIV, toxoplasmosis, syphilis, HSV."],["Ontario agency for the transition to adult developmental services?","Developmental Services Ontario (DSO)."],["What kind of screener is the M-CHAT?","A Level II, autism-specific screening tool."],["Key ASD red flag domain?","Joint attention (pointing to request and to show, sharing interest)."],["What does using a parent's hand to get things suggest?","'Hand as tool', an ASD red flag."],["Most important next step for Cole?","All of: pediatrics, speech therapy, occupational therapy and audiology."],["Wait for an ASD diagnosis before therapy?","No: refer for early intervention while waiting."],["DSM-5 ASD criterion A requirement?","All 3 social-communication deficits."],["DSM-5 ASD criterion B requirement?","At least 2 of 4 restricted, repetitive patterns."],["Three steps in giving difficult news?","Warning phrase and get to the point; be comfortable with silence; allow questions and book follow-up."],["Who do you speak to in the visit?","The patient directly, involving caregivers without letting them take over decisions."],["How many Canadian children live with a brain-based developmental disability?","More than 850,000."]]}
,
{id:"w4-adol", title:"Adolescent Health (SSHADESS) Assessment", who:"Dr. Lisette Yorke", y:2, mins:9,
big:"The well adolescent exam adds a psychosocial history to the usual history and growth check: adolescents move from concrete to abstract thinking through early, middle and late stages (cognitive development completes around 25), and SSHADESS (strengths, school, home, activities, drugs, emotions and eating, sexuality, safety) asked in private, with confidentiality limits stated, finds risk early while building a relationship.",
los:["Describe a well adolescent exam (normal and abnormal)","Highlight adolescent development and growth (cognitive, social, emotional, physical changes)","Outline tips for interviewing teens and the importance of a SSHADESS history","Describe special considerations for teens, including high-risk behaviours and early intervention, particularly for mental health"],
secs:[
{t:"The well adolescent exam", lo:[1], y:"H", h:`
<p class="why">The framework makes sure growth, vaccines and the psychosocial history happen at every teen visit.</p>
<table class="tbl"><tr><th>Part</th><th>Content</th></tr>
<tr><td>Medical history</td><td>Birth history, past medical history, review of systems</td></tr>
<tr><td>Family history</td><td>Genetic disease, consanguinity, developmental or growth conditions</td></tr>
<tr><td>Social history</td><td><span class="k">SSHADESS</span> (or HEADDSSS): a functional and developmental assessment</td></tr>
<tr><td>Allergies, medications, vaccines</td><td>Check <span class="k">Men C or ACYW-135, Hep B, HPV, varicella, dTap at 14–16</span>, yearly flu, COVID</td></tr>
<tr><td>Exam</td><td>Weight, height, BMI, <b>BMI percentile</b>, blood pressure, compared with earlier growth</td></tr></table>
<p>Tools: <b>Greig Record</b> for teens and Sexual Maturity Rating scales; screens <b>CRAFFT, PHQ-9, GAD-7, C-SSRS, SCOFF</b>. Summary advice: weight, height and SSHADESS at <span class="k">every visit</span>, because things change quickly.</p>
`},
{t:"Stages of adolescent development", lo:[2], y:"H", h:`
<p class="why">Where a teen sits developmentally changes how they reason about risk and how you talk with them.</p>
<p>Milestones: cognitive development, movement toward independence, body image, peer group, identity development.</p>
<table class="tbl"><tr><th>Stage</th><th>Features</th></tr>
<tr><td><b>Early</b> (11–14)</td><td><span class="k">Concrete, black-and-white thinking</span>; egocentric, self-conscious; more need for privacy</td></tr>
<tr><td><b>Middle</b> (14–17)</td><td>Abstract thinking, sees the big picture, <span class="k">but may not apply it in the moment</span>; romantic and sexual interest</td></tr>
<tr><td><b>Late</b> (18+)</td><td>More impulse control; better gauge of risks and rewards; values; more stable relationships</td></tr></table>
<p>Cognitive development is typically complete by <span class="k">25 years</span>.</p>
<p><b>Adolescent medicine</b>: a <b>pediatric subspecialty</b> for complex health issues in the context of the major <b>biopsychosocial</b> events of the transition to adulthood. Biology (physical health, genetic vulnerabilities, drug effects), psychology (coping and social skills, self-esteem, mental health) and social context (peers, family circumstances and relationships) overlap.</p>
`},
{t:"From HEADSS to SSHADESS", lo:[3], y:"H", h:`
<p class="why">SSHADESS is the interview structure the module teaches, and the reasons for its order are testable.</p>
<p>The <b>HEADSS</b> interview (Home, Education/employment, Activities, Drugs, Sexuality; Dr. Harvey Berman) was modified by <b>Dr. Kenneth Ginsburg</b> into the strength-based <span class="k">SSHADESS</span>:</p>
<table class="tbl"><tr><th>Letter</th><th>Topic</th></tr>
<tr><td>S</td><td>Strengths or interests</td></tr><tr><td>S</td><td>School</td></tr><tr><td>H</td><td>Home</td></tr><tr><td>A</td><td>Activities</td></tr><tr><td>D</td><td>Drugs / substance use</td></tr><tr><td>E</td><td>Emotions / depression (and eating)</td></tr><tr><td>S</td><td>Sexuality</td></tr><tr><td>S</td><td>Safety</td></tr></table>
<ul><li><span class="k">Begins with strengths</span>: youth aren't seen only through risk, and risk is set in the context of their whole life, reducing shame.</li>
<li><span class="k">School before home</span>: home is intimate and can raise sensitive issues too early; school is safer and a marker of stress, since crisis usually impairs schoolwork.</li>
<li><b>A wider range of emotions</b>: many who deny sadness or nervousness readily endorse stress.</li>
<li>Abuse is asked under <b>safety</b>, not sexuality.</li></ul>
`},
{t:"Setting the stage and confidentiality", lo:[3,4], y:"H", h:`
<p class="why">Without privacy and a clear statement of confidentiality, the rest of the interview yields little.</p>
<ul><li><b>Private setting</b>; direct questions to the teen; ask the caregiver to leave if possible.</li>
<li>Not every topic suits every teen: some 12-year-olds are sexually active or using substances, others are still in late childhood.</li>
<li><span class="k">Disclosure is not the goal</span>; you can come back later.</li>
<li>Signpost: "I ask everyone a standard set of questions."</li>
<li>Remind about confidentiality and its limits, <b>usually with the parent present</b>.</li></ul>
<p><b>Confidentiality</b> is a legal obligation not to disclose information obtained in confidence without consent. Tell teens their right and its limits:</p>
<ul><li><span class="k">Suspected abuse in a youth under 16</span> (including the patient)</li>
<li><span class="k">Serious concern for the health of the patient or another person</span> (suicidal or homicidal intent)</li>
<li>Optional but advisable: driving under the influence</li></ul>
`},
{t:"Strengths, school, home and activities", lo:[3], y:"M", h:`
<p class="why">These opening letters build trust and give a picture of function and supports.</p>
<table class="tbl"><tr><th>Topic</th><th>Sample questions and aims</th></tr>
<tr><td>Strengths</td><td>What do you like doing? What is something amazing about you? How would your friends describe you? Ask the <b>parent</b> to say something great about the teen before they leave; ask the <b>teen's own goals</b> for the visit</td></tr>
<tr><td>School</td><td>School, grade, average; most and least enjoyed; days missed, late or left early; safe getting there and at school; <b>what would you like to do when you're older?</b></td></tr>
<tr><td>Home</td><td>Who do you live with, one home or more? Family changes (divorce, death, illness)? Who would you talk to if stressed? How is the family supported financially (employment, ODSP, Ontario Works, EI)? <b>Do you feel safe at home?</b></td></tr>
<tr><td>Activities</td><td>Close friends? A trusted adult outside the family? Still doing last year's activities? What do you do for fun? Seeing friends as much as before?</td></tr></table>
`},
{t:"Drugs and CRAFFT", lo:[3,4], y:"H", h:`
<p class="why">Substance use is asked at every visit, and CRAFFT is the named screen.</p>
<ul><li>2023 Ontario Student Drug Use and Health Survey (grades 7–12): most-used substance is <span class="k">alcohol (35%)</span>; cannabis 17.6%, vaping 13.4%; the slide lists prescription opioids at 21%.</li>
<li>Ask about friends first, then the teen; drinks per week (expect an underestimate); "what does it do for you?"</li>
<li><b>Motivational interviewing</b>: what do you like about it, what don't you like, what are your goals, any interest in cutting down?</li></ul>
<table class="tbl"><tr><th></th><th>CRAFFT question</th></tr>
<tr><td>C</td><td>Ridden in a <b>car</b> driven by someone (including yourself) who was high or using?</td></tr>
<tr><td>R</td><td>Use to <b>relax</b>, feel better about yourself or fit in?</td></tr>
<tr><td>A</td><td>Use while <b>alone</b>?</td></tr>
<tr><td>F</td><td><b>Forget</b> things you did while using?</td></tr>
<tr><td>F</td><td>Family or <b>friends</b> tell you to cut down?</td></tr>
<tr><td>T</td><td>Gotten into <b>trouble</b> while using?</td></tr></table>
<p class="small">The 21% figure for prescription opioids is reproduced from the slide; it sits oddly above cannabis and vaping, so check the source before quoting it.</p>
`},
{t:"Emotions and eating", lo:[3,4], y:"H", h:`
<p class="why">Mental health is where the module stresses early intervention, and eating disorders hide behind a "well" teen.</p>
<ul><li>Ask about stress, irritability or boredom, worry, sleep, low mood, thoughts of hurting self or others, past attempts, thoughts that life would be easier if dead, and plans.</li>
<li>Screens: <span class="k">PHQ-9</span> (mood), <span class="k">GAD-7</span> (anxiety), <span class="k">C-SSRS</span> (suicide risk).</li>
<li>Why screen at every visit: youth in crisis may present with a <b>hidden agenda</b>; <span class="k">50% of youth who died by suicide had seen primary care in the preceding month</span>.</li>
<li><b>Eating</b>: ask about diet and relationship with food, trying to gain or lose weight, feelings about body. Use <span class="k">weight-neutral, body-positive language</span>: youth can be healthy at many weights; focus on holistic health (vitals, bloodwork, activity); say "carry more weight" or "live in a larger body" rather than "obese"; avoid "fat" or "chubby" and comments on your own body.</li>
<li><b>SCOFF</b> (<span class="k">2 or more = possible eating disorder</span>): made yourself <b>S</b>ick; lost <b>C</b>ontrol over eating; lost or gained more than <b>O</b>ne stone in 3 months; believe yourself <b>F</b>at when others say thin; <b>F</b>ood dominates life.</li>
<li>The growth chart example: a girl tracking height and weight near the 75th percentile whose weight <span class="k">drops across percentile lines</span> at about 14 years 10 months, and whose periods stopped.</li></ul>
`},
{t:"Gender, sexual health and safety", lo:[3,4], y:"H", h:`
<p class="why">These letters carry concrete actions (testing, contraception) and the safety questions that uncover abuse.</p>
<ul><li>Ask preferred name and pronouns, and whether their gender inside matches the outside. The <b>Gender Unicorn</b> separates gender identity, gender expression, sex assigned at birth, and physical and emotional attraction.</li>
<li>Who are you attracted to? Any sexual contact? Any pregnancy risk (sperm- or egg-producing partner)? How do you protect yourself and your partner?</li>
<li><span class="k">STI screening every year and with each new partner</span> once sexual contact involving genitals has begun.</li>
<li>For egg-producing, post-menarche teens, the first recommendation is an <span class="k">IUD or contraceptive implant</span>.</li></ul>
<div class="case">A 14-year-old assigned female at birth who identifies as male (he/him) reports sexual contact with a 15-year-old sperm-producing partner, no contraception. Answer: <b>STI screening now, counsel on IUD, and a pregnancy test</b> (A, B and C). Disclosure to parents is not required.</div>
<p><b>Safety</b>: bullying, weapons (including guns at home), what makes you mad enough to fight; unwanted or non-consensual sexual contact (remind them they don't have to answer); "Does your partner get jealous?" <span class="k">Jealousy is an early sign of a controlling, potentially abusive relationship</span>.</p>
<p>Not every question is risk-free for teens: remember the risk of exposure or "outing" (substances, sexual history, gender identity) and of re-traumatization.</p>
`},
{t:"Interview tips and the brief screen", lo:[3,4], y:"H", h:`
<p class="why">Technique decides whether a teen opens up, and the brief screen fits into any visit.</p>
<ul><li>Move from <b>general, less intimate</b> topics to more personal ones.</li>
<li>Within a sensitive topic, ask <b>impersonally first</b> ("Are many teens at your school doing drugs?" before "Are you?").</li>
<li>Show <span class="k">no shock, dismay or judgment</span>; early praise is judgment too, so <b>praise the process</b> of communicating, not the content.</li>
<li>Avoid <b>yes-or-no</b> questions: they limit depth and invite a lie that is hard to take back later.</li>
<li><span class="k">Rapid, full disclosure doesn't mean low risk</span>: vulnerable or isolated teens may over-disclose to bond.</li>
<li>Afterwards, <b>ask permission</b> before giving advice.</li>
<li>Aim for the most <b>therapeutic</b> history, not the most thorough; the real goal is a relationship.</li></ul>
<p><b>Brief 3-part psychosocial screen</b> for short visits:</p>
<ol class="steps"><li>"How is school going?" (a proxy for well-being)</li><li>"Would you describe yourself as pretty happy or stressed?"</li><li>"When you're not happy, how do you handle it and who do you talk with?"</li></ol>
<p>A teen who is unhappy or stressed and has no one to talk to may be at risk and needs a fuller evaluation.</p>
`}
],
rr:["Well adolescent exam: medical, family, social (SSHADESS), allergies/meds/vaccines, growth with BMI percentile and BP.","Teen vaccines to check: Men C/ACYW-135, Hep B, HPV, varicella, dTap 14–16, flu, COVID.","Early 11–14 concrete; middle 14–17 abstract but may not apply it in the moment; late 18+ impulse control; cognitive development complete ~25.","SSHADESS = Strengths, School, Home, Activities, Drugs, Emotions/eating, Sexuality, Safety (Ginsburg's strength-based HEADSS).","Strengths first; school before home; wider range of emotions (stress); abuse asked under safety.","Confidentiality limits: suspected abuse under 16; serious risk to patient or others; optionally driving under the influence.","Alcohol is the most-used substance (35%); CRAFFT; motivational interviewing.","PHQ-9, GAD-7, C-SSRS; 50% of youth who died by suicide saw primary care in the prior month.","SCOFF ≥2; weight-neutral language; weight falling across percentiles is a red flag.","STI screen yearly and with each new partner; IUD or implant first-line; jealousy is an early sign of abuse.","Disclosure is not the goal; praise the process; avoid yes/no; brief 3-part screen."],
cards:[["Five parts of the well adolescent exam framework?","Medical history; family history; social history (SSHADESS); allergies, medications, vaccines; physical exam with growth and BP."],["Vaccines to check in a teen?","Men C or ACYW-135, Hep B, HPV, varicella, dTap at 14–16, yearly flu, COVID."],["Growth measures in the teen exam?","Weight, height, BMI, BMI percentile, compared with earlier growth; plus blood pressure."],["Thinking style in early adolescence (11–14)?","Concrete, black-and-white; egocentric and self-conscious."],["Middle adolescence (14–17) caveat?","Can think abstractly but may lack the ability to apply it in the moment."],["Features of late adolescence?","More impulse control, better gauge of risks and rewards, values, stable relationships."],["By what age is cognitive development typically complete?","25 years."],["Define adolescent medicine.","A pediatric subspecialty managing complex health issues in the context of the biopsychosocial events of the transition to adulthood."],["SSHADESS stands for?","Strengths, School, Home, Activities, Drugs, Emotions/depression (and eating), Sexuality, Safety."],["Who created SSHADESS, and from what?","Kenneth Ginsburg, modifying the HEADSS interview."],["Why start with strengths?","Youth aren't viewed only through risk, and risk is set in a broader context, reducing shame."],["Why ask about school before home?","Home is intimate and may raise sensitive issues too early; school is safer and a marker of stress."],["Why screen a wider range of emotions?","Many teens who deny sadness or nervousness readily endorse stress."],["Under which SSHADESS letter is abuse asked?","Safety, not sexuality."],["Limits of teen confidentiality?","Suspected abuse in a youth under 16; serious concern for the health of the patient or another person; optionally driving under the influence."],["When are confidentiality limits usually explained?","At the start, with the parent present."],["Is disclosure the goal of SSHADESS?","No: you can come back later; the goal is a therapeutic relationship."],["Most-used substance in the 2023 Ontario student survey?","Alcohol (35%)."],["CRAFFT letters?","Car, Relax, Alone, Forget, Friends/family, Trouble."],["Counselling approach for substance use?","Motivational interviewing."],["Screens for mood, anxiety and suicide risk?","PHQ-9, GAD-7, C-SSRS."],["Why screen every teen visit for emotional health?","Youth in crisis may have a hidden agenda; 50% of youth who died by suicide saw primary care in the preceding month."],["SCOFF items and threshold?","Sick, Control, One stone in 3 months, Fat, Food dominates life; 2 or more suggests a possible eating disorder."],["Preferred language about weight?","Weight-neutral, body-positive (e.g. 'lives in a larger body'), focused on holistic health."],["Growth-chart red flag in the eating example?","Weight dropping across percentile lines (with periods stopping)."],["STI screening interval for sexually active teens?","Every year and with each new sexual partner."],["First contraception recommendation for egg-producing post-menarche teens?","IUD or contraceptive implant."],["14-year-old with unprotected sex with a 15-year-old: what to do?","STI screening, counsel on IUD, pregnancy test; no required disclosure to parents."],["Early sign of a controlling relationship?","Partner jealousy."],["Why praise the process, not the content?","Early praise is judgment and pushes teens toward prosocial answers."],["Why avoid yes/no questions?","They limit depth and invite a lie that is hard to take back."],["Does rapid full disclosure mean low risk?","No: isolated or vulnerable teens may over-disclose to bond."],["Three questions of the brief psychosocial screen?","How is school going? Pretty happy or stressed? When not happy, how do you handle it and who do you talk with?"]]}
]},
{name:"4 · Immunity and vaccines", lectures:[
{id:"w4-immuno", title:"Introduction to Immunology", who:"Dr. Ashley Geerlinks", y:3, mins:10,
big:"Innate immunity (barriers, phagocytes, complement, NK cells) acts within hours, the same way every time; adaptive immunity (T and B lymphocytes) takes days but is specific, diverse and remembers. T cells mature in the thymus and need antigen presented on MHC; B cells make antibodies, and help from CD4 T cells turns a weak IgM response into high-affinity IgG with memory, which is why conjugate vaccines beat polysaccharide ones.",
los:["Describe the differences between innate and adaptive immune responses","Describe T cell production and responses","Describe antibody production and response"],
secs:[
{t:"Innate versus adaptive immunity", lo:[1], y:"H", h:`
<p class="why">Every later idea in immunology and vaccination hangs on this split.</p>
<p>The <b>immune response</b> is the coordinated response to anything perceived as foreign. Roles: defence against <b>infection</b> (deficiency → infections, e.g. AIDS; vaccination boosts defence) and <b>tumours</b>; control of tissue repair and scarring; but also <b>pathologic inflammation</b> (allergy, autoimmunity) and rejection of grafts and gene therapy.</p>
<div class="cmp"><div><h5>Innate</h5><ul><li>Epithelial barriers, phagocytes, dendritic cells, complement, NK cells</li><li><span class="k">Always present</span>, acts in hours</li><li>Antigen-independent; relies on <b>patterns</b> (<span class="k">pattern-recognition receptors</span>, e.g. Toll-like receptors)</li><li><span class="k">No memory</span>: same response each time</li><li>About 1000 molecular patterns; under 100 types of germline-encoded receptors; identical receptors on a whole lineage</li></ul></div>
<div><h5>Adaptive</h5><ul><li>B and T lymphocytes</li><li><span class="k">Lag of days</span> to peak response</li><li>Antigen-dependent: <b>specificity, diversity, clonal expansion, memory, contraction, non-reactivity to self</b></li><li>Over 10<sup>7</sup> antigens; <span class="k">only 2 receptor types</span> (Ig and TCR), with millions of variants made by somatic recombination; clonal</li><li>Basis of immunization</li></ul></div></div>
<p>Innate immunity uses cytokines to mobilize other defences and to <b>stimulate the adaptive response</b>; it has control mechanisms to limit damage.</p>
`},
{t:"Innate defences: barriers, cells and complement", lo:[1], y:"H", h:`
<p class="why">Neutrophils and complement are the innate parts with the most clinical consequences.</p>
<table class="tbl"><tr><th>Barrier</th><th>Mechanism</th></tr>
<tr><td>Skin</td><td>Mechanical barrier; acidic pH 3–5</td></tr>
<tr><td>Mucous membranes</td><td>Normal flora compete; mucus traps; cilia propel out</td></tr>
<tr><td>Physiologic</td><td>Fever; stomach acid; lysozyme, interferon, complement</td></tr>
<tr><td>Phagocytic</td><td>Monocytes, neutrophils, macrophages engulf and kill</td></tr>
<tr><td>Inflammatory</td><td>Vascular leak of antibacterial proteins and influx of phagocytes</td></tr></table>
<table class="tbl"><tr><th>Cell</th><th>% of WBC</th><th>Role</th><th>Lifetime</th></tr>
<tr><td><b>Neutrophil</b></td><td><span class="k">40–75%</span></td><td>Phagocytosis, degranulation; bacteria, fungi</td><td>6 hours to a few days</td></tr>
<tr><td>Eosinophil</td><td>1–6%</td><td>Degranulation; parasites, allergy</td><td>8–12 days</td></tr>
<tr><td>Basophil</td><td>&lt;1%</td><td>Histamine release; allergy</td><td>Hours to days</td></tr>
<tr><td>Monocyte</td><td>2–6%</td><td>Become macrophages and dendritic cells</td><td>Hours to days</td></tr>
<tr><td>Macrophage / mast cell</td><td>Tissue</td><td>Phagocytosis and antigen presentation / histamine</td><td>Months to years</td></tr>
<tr><td>NK cell</td><td>~15% of lymphocytes</td><td>Kills virus-infected and tumour cells (perforin, granzymes)</td><td>7–10 days</td></tr></table>
<p><b>Neutrophils</b>: made in marrow, the <span class="k">first WBC to a site of infection</span>; recruited from blood by <b>rolling</b> (selectins) → <b>integrin activation</b> by chemokines → <b>stable adhesion</b> → <b>migration</b> through endothelium.</p>
<p><b>Complement</b>: proteins activated by the <b>classical</b> (antibody), <b>alternative</b> (microbe) or <b>lectin</b> (mannose-binding lectin) pathway. C3 → C3a + <span class="k">C3b (opsonization)</span>; C3a and C5a → inflammation and phagocyte recruitment; C5b–C9 → <span class="k">membrane attack complex</span> (lysis). Host regulators (factor I, factor H, CD59) limit activation.</p>
<div class="case"><b>Case 1</b>: a 6-month-old with neutropenia (<b>ANC 0.3</b>; normal 1.5–9 ×10<sup>9</sup>/L) is told to go to the ED for every fever. Why not the family doctor's office? With too few neutrophils, the first-line defence against bacteria and fungi is missing, so infection can spread fast: <b>febrile neutropenia</b> needs urgent assessment and treatment.</div>
`},
{t:"T cells: production in the thymus", lo:[2], y:"H", h:`
<p class="why">Thymic selection explains self-tolerance, and TCR rearrangement explains the newborn SCID screen.</p>
<ul><li>Lymphocytes are <span class="k">20–40% of WBC</span> in adults; counts are higher in young children and fall with age. B and T cells arise in bone marrow; T cells mature in the <b>thymus</b>, then recirculate through lymph nodes, spleen and mucosal tissue.</li>
<li><b>T cells</b>: cell-mediated immunity against <b>intracellular</b> organisms; recognize <span class="k">only protein antigens</span>. <b>CD4+ helper</b> cells activate macrophages and B cells and drive inflammation; <b>CD8+ cytotoxic</b> cells kill infected cells.</li>
<li><b>Thymic selection</b>: <span class="k">positive selection</span> = TCR binds self-peptide-MHC weakly (low avidity) → survives; <span class="k">negative selection</span> = binds strongly (high avidity) → apoptosis; no recognition → death by neglect.</li>
<li>The thymus <b>involutes with age</b>: naive T cells fall and memory T cells rise, crossing around age 30.</li>
<li>Each T cell has one <b>TCR</b>; diversity comes from <b>V-D-J recombination</b>, which cuts out DNA as <span class="k">T-cell receptor excision circles (TRECs)</span>. The <b>newborn screen for SCID</b> measures TRECs.</li></ul>
`},
{t:"Antigen presentation and T cell activation", lo:[2], y:"H", h:`
<p class="why">MHC class decides which T cell responds, and the multi-signal activation explains vaccine design and immune disorders.</p>
<ul><li>T cells need <b>antigen-presenting cells</b> (dendritic cells, macrophages, B cells, epithelial cells).</li>
<li>Antigen is shown on <b>MHC</b> (= <span class="k">HLA</span> in humans; on all nucleated cells; key in transplantation). <span class="k">Class II → CD4 helper</span> (extracellular antigen taken up); <span class="k">class I → CD8 cytotoxic</span> (antigen made inside the cell, e.g. virus).</li>
<li><b>Activation needs several signals</b>: TCR binding peptide-MHC; co-stimulation (<b>CD28–B7</b>); adhesion (<b>LFA-1–ICAM-1</b>); cytokines (<b>IL-2</b>). Inhibitory receptors (CTLA-4, PD-1) dampen it.</li>
<li>Then <b>clonal expansion</b>; after antigen is gone the response <b>contracts</b>, leaving memory cells. Failure to contract can cause <b>hemophagocytic lymphohistiocytosis (HLH)</b>.</li></ul>
<table class="tbl"><tr><th>CD4 subset</th><th>Cytokines</th><th>Targets</th><th>Defends against</th><th>Disease role</th></tr>
<tr><td>Th1</td><td>IFN-γ</td><td>Macrophages</td><td>Intracellular pathogens</td><td>Autoimmunity, chronic inflammation</td></tr>
<tr><td>Th2</td><td>IL-4, IL-5, IL-13</td><td>Eosinophils, mast cells</td><td>Helminths</td><td>Allergy</td></tr>
<tr><td>Th17</td><td>IL-17, IL-22</td><td>Neutrophils</td><td>Extracellular bacteria, fungi</td><td>Autoimmunity, inflammation</td></tr>
<tr><td>Tfh</td><td>IL-21</td><td>B cells</td><td>Extracellular pathogens (antibody)</td><td>Autoantibodies</td></tr></table>
<p><b>T-cell development disorders</b>: severe combined immunodeficiency (<b>SCID</b>), combined immunodeficiency (CID), <b>athymia</b> (FOXN1, 22q11.2 deletion), immune regulatory disorders.</p>
`},
{t:"B cells and antibodies", lo:[3], y:"H", h:`
<p class="why">The five isotypes and their jobs are high-yield recall.</p>
<ul><li>B cells: made in bone marrow; recognize antigen <span class="k">directly</span> through surface antibody (one type per cell); can recognize proteins, polysaccharides, lipids and nucleic acids.</li>
<li>Antibody = 2 identical heavy + 2 identical light chains; the <b>V domains</b> form the antigen-binding site (Fab); the Fc region binds Fc receptors and complement. Diversity comes from random <b>V(D)J recombination</b> (RAG1, Artemis, DNA ligase 4).</li>
<li>Secreted antibody: <b>neutralizes</b>, enhances phagocytosis (opsonization), activates <b>complement</b>.</li></ul>
<table class="tbl"><tr><th>Isotype</th><th>Plasma mg/mL</th><th>Half-life (days)</th><th>Form</th><th>Function</th></tr>
<tr><td>IgA</td><td>3.5</td><td>6</td><td>Mainly dimer</td><td><span class="k">Mucosal immunity</span></td></tr>
<tr><td>IgD</td><td>Trace</td><td>3</td><td>Monomer</td><td>B cell antigen receptor</td></tr>
<tr><td>IgE</td><td>0.05</td><td>2</td><td>Monomer</td><td><span class="k">Helminths, immediate hypersensitivity</span></td></tr>
<tr><td>IgG</td><td>13.5</td><td>23</td><td>Monomer</td><td>Opsonization, complement, ADCC, <span class="k">neonatal immunity</span>; most abundant</td></tr>
<tr><td>IgM</td><td>1.5</td><td>5</td><td><span class="k">Pentamer</span></td><td>Naive B cell receptor (monomer), complement activation</td></tr></table>
<p><b>IgG</b>: main antibody of the secondary response; the <span class="k">only antibody that crosses the placenta</span>; neutralizes toxins and viruses, opsonizes, fixes complement. <b>Passive immunity</b> transfers antibody, e.g. immunoglobulin replacement (<b>IVIG, SCIG</b>).</p>
`},
{t:"Primary and secondary responses, and T cell help", lo:[3], y:"H", h:`
<p class="why">This is the immunology behind boosters, serology and conjugate vaccines.</p>
<table class="tbl"><tr><th></th><th>Primary response</th><th>Secondary response</th></tr>
<tr><td>Magnitude</td><td>Smaller</td><td>Larger</td></tr>
<tr><td>Isotype</td><td><span class="k">IgM &gt; IgG</span></td><td>More IgG (sometimes IgA or IgE)</td></tr>
<tr><td>Affinity</td><td>Lower, variable</td><td>Higher (<b>affinity maturation</b>)</td></tr>
<tr><td>Induced by</td><td>All immunogens</td><td><span class="k">Only protein antigens</span></td></tr></table>
<p><span class="k">IgM is the first antibody</span> after a new exposure; memory cells wait for re-exposure. Uses: serology testing, vaccines.</p>
<p><b>T-dependent responses</b>: B cell responses to <b>protein</b> antigen need CD4 helper T cells (CD40L–CD40 plus cytokines), giving <span class="k">isotype switching, affinity maturation, plasma cells and memory cells</span>.</p>
<div class="case"><b>Case 2</b>: a 30-year-old man with <b>asplenia</b> had pneumococcal polysaccharide Pneu-P-23 three years ago; now Pneu-C-20 is recommended. Why? Polysaccharide alone cross-links B cell receptors and gives a <b>T-cell-independent</b> IgM response with <span class="k">no memory</span> (and doesn't work under age 2). Linking the polysaccharide to a <b>protein carrier</b> (conjugate) brings in T cell help: <b>T-dependent</b> IgG and <span class="k">memory B cells</span>.</div>
<table class="tbl"><tr><th>Ontario program (June 2024 transition)</th><th>Previous</th><th>Current</th></tr>
<tr><td>Routine, 6 weeks to 4 years</td><td>Pneu-C-13</td><td>Pneu-C-15</td></tr>
<tr><td>Routine, 65 and older</td><td>Pneu-P-23</td><td><span class="k">Pneu-C-20</span></td></tr>
<tr><td>High risk, 6 weeks and older</td><td>Pneu-P-23 and Pneu-C-13</td><td>Pneu-C-20</td></tr></table>
`},
{t:"When immunity goes wrong", lo:[1,2,3], y:"M", h:`
<p class="why">Gives the map of immune disease the later blocks fill in.</p>
<ul><li><b>Immunopathologies</b> (primary or secondary): overactive (hypersensitivity), against self (<b>autoimmunity</b>), ineffective (<b>immunodeficiency</b>).</li>
<li><b>Inborn errors of immunity (IEI)</b>: damaging germline variants in single genes, <span class="k">over 500</span> known; cause infections, autoimmunity, autoinflammation, allergy, marrow failure and/or malignancy.</li></ul>
<table class="tbl"><tr><th>IEI category</th><th>Example</th></tr>
<tr><td>1. Combined cellular and humoral</td><td>SCID, CID; syndromic: 22q11.2 deletion, CHARGE</td></tr>
<tr><td>2. Predominantly antibody deficiency</td><td>CVID, <b>XLA</b> (block at pre-B stage), hyper-IgM, IgA deficiency</td></tr>
<tr><td>3. Immune dysregulation</td><td>Familial HLH, IPEX</td></tr>
<tr><td>4. Phagocyte number or function</td><td>Severe congenital neutropenia</td></tr>
<tr><td>5. Intrinsic and innate immunity</td><td>Mendelian susceptibility to mycobacterial disease</td></tr>
<tr><td>6. Autoinflammatory</td><td>ADA2 deficiency, SAVI</td></tr>
<tr><td>7. Complement deficiencies</td><td></td></tr></table>
<p><b>Check yourself</b> (the lecture's questions): newborn SCID screen measures <b>TRECs</b>; most abundant phagocyte is the <b>neutrophil</b>; "multiple (more than 2) types of receptors" is <b>not</b> a feature of adaptive immunity; first antibody after a new exposure is <b>IgM</b>.</p>
`}
],
rr:["Innate: always present, pattern-based, no memory, acts in hours. Adaptive: specific, diverse, clonal expansion, memory, contraction, self-tolerance; lag of days.","Adaptive has only 2 receptor types (Ig and TCR) with millions of variants; innate ~1000 patterns, <100 receptor types.","Neutrophils: 40–75% of WBC, first to infection; recruitment = rolling → integrin activation → adhesion → migration. Neutropenia with fever = emergency.","Complement: classical, alternative, lectin → C3b opsonizes, C3a/C5a inflame, C5b–9 MAC lyses; regulated by factor I, H, CD59.","Thymus: positive selection (weak binding survives), negative selection (strong binding dies); involutes with age.","V(D)J recombination leaves TRECs, measured by the newborn SCID screen.","MHC (HLA): class II → CD4 helper; class I → CD8 cytotoxic. Activation needs TCR-pMHC, CD28–B7, adhesion, IL-2.","Th1 IFN-γ (intracellular), Th2 IL-4/5/13 (helminths, allergy), Th17 IL-17 (extracellular bacteria, fungi), Tfh IL-21 (B cells).","IgG most abundant, half-life 23 days, only one to cross the placenta; IgM pentamer, first antibody; IgA mucosal dimer; IgE helminths and allergy.","T-dependent help gives class switching, affinity maturation, plasma cells, memory; polysaccharide alone is T-independent IgM without memory → conjugate vaccines (Pneu-C-15 for infants, Pneu-C-20 for 65+ and high risk)."],
cards:[["Three features of innate immunity?","Always present, antigen-independent (pattern recognition), no memory."],["Key features of adaptive immunity?","Specificity, diversity, clonal expansion, memory, contraction, non-reactivity to self; antigen-dependent with a lag."],["Example of a pattern-recognition receptor?","Toll-like receptor."],["How many receptor types does adaptive immunity use?","Two: immunoglobulin and the T-cell receptor."],["Most abundant phagocyte?","Neutrophil (40–75% of WBC in adults)."],["First white cell to a site of infection?","Neutrophil."],["Four steps of neutrophil recruitment?","Rolling, integrin activation by chemokines, stable adhesion, migration through endothelium."],["Main targets of neutrophils?","Bacteria and fungi."],["Why must a neutropenic infant with fever go to the ED?","Without neutrophils, bacterial and fungal infection can spread rapidly (febrile neutropenia)."],["Normal ANC range?","1.5–9 ×10^9/L."],["Three complement activation pathways?","Classical (antibody), alternative (microbe), lectin (mannose-binding lectin)."],["Function of C3b?","Opsonization for phagocytosis."],["Functions of C3a and C5a?","Inflammation and phagocyte recruitment."],["What forms the membrane attack complex?","C5b with C6, C7, C8 and poly-C9."],["Name host regulators of complement.","Factor I, factor H, CD59."],["Lymphocytes as % of adult WBC?","20–40%."],["What antigens do T cells recognize?","Only protein (peptide) antigens presented on MHC."],["Positive vs negative thymic selection?","Weak (low-avidity) binding to self-peptide-MHC survives; strong (high-avidity) binding undergoes apoptosis."],["What happens to the thymus with age?","It involutes; naive T cells fall and memory T cells rise (crossing ~age 30)."],["What does the newborn SCID screen measure?","T-cell receptor excision circles (TRECs)."],["What is HLA?","The human major histocompatibility complex (MHC)."],["MHC class II presents to which T cell?","CD4+ helper T cells."],["MHC class I presents to which T cell?","CD8+ cytotoxic T cells."],["Signals needed for T cell activation?","TCR binding peptide-MHC, co-stimulation (CD28–B7), adhesion (LFA-1–ICAM-1), cytokines (IL-2)."],["Failure of immune contraction can cause?","Hemophagocytic lymphohistiocytosis (HLH)."],["Th2 cytokines and role?","IL-4, IL-5, IL-13; helminths, allergy."],["Th17 cytokines and role?","IL-17, IL-22; neutrophil recruitment against extracellular bacteria and fungi."],["Tfh role?","IL-21; helps B cells make antibody."],["Name T-cell development disorders.","SCID, CID, athymia (FOXN1, 22q11.2 deletion), immune regulatory disorders."],["Antibody structure?","Two identical heavy and two identical light chains; V domains form the antigen-binding site."],["Most abundant antibody?","IgG."],["Only antibody that crosses the placenta?","IgG."],["Half-life of IgG?","About 23 days."],["Which antibody is a pentamer?","IgM."],["Main mucosal antibody and its form?","IgA, mainly a dimer."],["Antibody for helminths and immediate hypersensitivity?","IgE."],["First antibody after a new exposure?","IgM."],["Primary vs secondary response?","Secondary is larger, more IgG, higher affinity, and only induced by protein antigens."],["Four results of T-dependent B cell help?","Isotype switching, affinity maturation, plasma cells, memory cells."],["Why does a polysaccharide vaccine give no memory?","It activates B cells without T cell help (T-independent): mostly IgM, no memory, poor under age 2."],["Why give Pneu-C-20 after Pneu-P-23 in asplenia?","The conjugate's protein carrier recruits T cell help, giving IgG and memory B cells."],["Current Ontario pneumococcal vaccine for infants, and for 65+/high risk?","Pneu-C-15; Pneu-C-20."],["What are inborn errors of immunity?","Single-gene germline defects (over 500 known) causing infection, autoimmunity, autoinflammation, allergy, marrow failure or malignancy."],["Name four humoral immunodeficiencies.","XLA, hyper-IgM syndrome, CVID, IgA deficiency."],["Is 'multiple (>2) receptor types' a feature of adaptive immunity?","No: it uses only two receptor types."]]}
,
{id:"w4-vpd", title:"Vaccine-Preventable Diseases in Canada", who:"Dr. Michelle Barton", y:2, mins:8,
big:"Vaccines eradicated or nearly eliminated polio, diphtheria, measles and Hib in Canada, but refusal, incomplete immunization, travel, waning immunity and a growing immunocompromised population keep varicella, measles, mumps, pertussis, influenza, RSV and the encapsulated bacteria in circulation; measles' 2025 outbreak cost Canada its elimination status.",
los:["List vaccine-preventable diseases in Canada","Describe how vaccines have changed disease epidemiology (eradicated and reduced diseases)","List vaccines available in Canada and which are routine","Review selected vaccine-preventable diseases still seen in Canada"],
secs:[
{t:"Have vaccines made a difference?", lo:[2], y:"H", h:`
<p class="why">The before-and-after numbers are the case for vaccination, and a favourite source of recall questions.</p>
<ul><li><b>Polio</b> (1988–2015): wild polio fell from hundreds of thousands of cases to a few countries (Afghanistan, Pakistan); last case in the Americas 1991.</li>
<li>Vaccines averted an estimated <span class="k">23.3 million deaths</span> in low-income countries in 2011–2020, most from <b>measles</b> vaccine (first dose 10.3 million).</li></ul>
<table class="tbl"><tr><th>Canada</th><th>Pre-vaccine (per year)</th><th>Post-vaccine (per year)</th></tr>
<tr><td>Polio</td><td>2000 cases</td><td><span class="k">0</span></td></tr>
<tr><td>Diphtheria</td><td>12,000 (1000 deaths)</td><td>0–5 (0 deaths)</td></tr>
<tr><td>Tetanus</td><td>60–75 (40–50 deaths)</td><td>0–2</td></tr>
<tr><td>Pertussis</td><td>30–50,000 (50–100 deaths)</td><td>3000 (1–5 deaths)</td></tr>
<tr><td>Measles</td><td>300,000 (300 deaths)</td><td>&lt;50 (0 deaths), before the pandemic</td></tr>
<tr><td>Mumps</td><td>30,000</td><td>95</td></tr>
<tr><td>Rubella</td><td>250,000 (200 congenital)</td><td>25 (0–3 congenital)</td></tr>
<tr><td>Hib</td><td>3000 invasive</td><td>30</td></tr>
<tr><td>Pneumococcus</td><td>3000 invasive</td><td>250</td></tr></table>
<p>US 20th-century vs 2017: smallpox, diphtheria and paralytic polio down 100%; measles and rubella over 99%; <b>pertussis only 91%</b> (18,975 cases in 2017).</p>
<p class="warn">Since the pandemic, coverage fell and measles outbreaks rose worldwide: <span class="k">Canada had its largest outbreak and lost measles elimination status</span>.</p>
`},
{t:"Vaccines in Canada: licensed, funded and routine", lo:[1,3], y:"H", h:`
<p class="why">"Which of these is not routine?" is the lecture's own quiz.</p>
<p><b>Licensed</b> vaccines cover: diphtheria, tetanus, pertussis, polio (oral and injectable), yellow fever, Hib, rotavirus, pneumococcus (conjugate and polysaccharide), shingles, salmonella (typhoid), varicella, hepatitis B, influenza, COVID-19, RSV (licensed 2024 for older adults and pregnancy), Japanese encephalitis, HPV, measles-mumps-rubella, hepatitis A, meningococcus (quadrivalent, MenC, MenB), tuberculosis (BCG).</p>
<div class="cmp"><div><h5>Routine and freely available</h5><p>Diphtheria, tetanus, acellular pertussis, injectable polio, Hib, rotavirus, pneumococcal conjugate, varicella, hepatitis B, influenza, COVID-19, HPV, meningococcal C, quadrivalent meningococcal, MMR</p></div>
<div><h5>Not routine or not free to all healthy Canadians</h5><p><span class="k">Oral polio</span>, yellow fever, salmonella, Japanese encephalitis, hepatitis A, <span class="k">meningococcal B</span>, pneumococcal polysaccharide, <span class="k">BCG</span>, shingles (selected groups), RSV (selected populations)</p></div></div>
`},
{t:"Why vaccine-preventable diseases persist", lo:[4], y:"H", h:`
<p class="why">The same short list of reasons explains every outbreak in this lecture.</p>
<p><b>Still seen in Canada</b>: varicella/shingles, <span class="k">measles (currently in outbreak)</span>, mumps, influenza, COVID-19, RSV, invasive pneumococcal disease, meningococcal disease, Hib, pertussis.</p>
<ul><li>Vaccine refusal or delay; hesitancy</li>
<li>Incomplete immunization</li>
<li>Travel to endemic areas or outbreak cities</li>
<li>A growing <b>immunocompromised</b> population who can't be immunized</li>
<li>Communities of under-vaccinated people</li>
<li>Political and policy changes</li>
<li><b>Waning immunity</b>: pertussis in vaccinated adults without a booster, or teens before their 14–16-year Tdap; mumps vaccine effectiveness is <span class="k">88% after 2 doses</span>, with mismatch to circulating strains and crowding (US mumps spikes 2006 and 2016–2017).</li></ul>
`},
{t:"Varicella and shingles", lo:[4], y:"H", h:`
<p class="why">VZV shows latency, reactivation and the indirect benefits of vaccination.</p>
<ul><li><b>Varicella-zoster virus</b>; humans are the only host. Spread: <span class="k">airborne</span>, transplacental, contact. Prevention: <b>2-dose varicella vaccine</b>.</li>
<li>Lesions at <b>different stages</b> at once (papule, blister, ulcer). Higher risk: immunodeficient, neonates, teens, pregnant, elderly.</li>
<li><span class="k">7% of newborns die</span> if the mother is infected in pregnancy; <span class="k">1 in 3000 infected adults die</span>; severe group A strep and <i>S. aureus</i> lung and skin/soft-tissue infections.</li>
<li><b>Shingles</b>: VZV lies latent in nerve ganglia and reactivates years later. Spread by <span class="k">direct contact, not airborne unless multiple dermatomes</span>. Life-threatening if immunocompromised. Two vaccines for people <b>over 50</b>; NACI now also recommends vaccination for <b>immunocompromised people over 50</b>.</li>
<li>Still seen because of community circulation (reactivation, high infectiousness), insufficient herd immunity, and people who can't be immunized.</li>
<li>Varicella vaccination has reduced <b>invasive GAS</b> (including necrotizing fasciitis) and <b>acute cerebellar ataxia</b>.</li></ul>
`},
{t:"Measles and mumps", lo:[2,4], y:"H", h:`
<p class="why">Measles is the most contagious disease in the course and Canada's current outbreak.</p>
<p><b>Measles</b>: <span class="k">airborne</span>; one person infects up to <span class="k">18</span>; virus lives on surfaces for <b>2 hours</b>.</p>
<ul><li>Prevention: <span class="k">2 doses, at 12–15 months and at 4 years</span>. Of 100 vaccinated people exposed, only 2–3 get measles; of 10 unvaccinated babies (too young for MMR before age 1) exposed, 9 get it.</li>
<li>Course: 7–14 days after exposure, high fever, cough, runny nose, conjunctivitis; 2–3 days later <b>Koplik spots</b>; 3–5 days later rash starts on the face and spreads down.</li>
<li>Complications in <b>3 of 10</b> (pneumonia, diarrhea, hearing loss); <b>1 in 4</b> hospitalized; <b>2 per 1000</b> die.</li></ul>
<table class="tbl"><tr><th>Canada's outbreak</th><th>Figure</th></tr>
<tr><td>2025 cases</td><td>5,462</td></tr>
<tr><td>2026 cases (to Aug 22)</td><td>1,118</td></tr>
<tr><td>Total in the outbreak</td><td>over 5,550</td></tr>
<tr><td>Admitted to hospital</td><td>7%</td></tr>
<tr><td>Children</td><td>60–75%</td></tr>
<tr><td>Deaths</td><td>2</td></tr>
<tr><td>Result</td><td><span class="k">Loss of elimination status</span></td></tr></table>
<p><b>Mumps</b>: up to <span class="k">40% asymptomatic</span>; droplet spread; headache, myalgia, fatigue, anorexia, <b>salivary (parotid) gland swelling</b> for about 10 days. Complications: meningitis, deafness, pancreatitis, orchitis, oophoritis, mastitis, miscarriage. Prevention: <b>2 doses of MMR</b>.</p>
<p class="small">The slide lists "deafness" twice among mumps complications.</p>
`},
{t:"Pertussis, RSV and influenza", lo:[4], y:"H", h:`
<p class="why">These three are why pregnancy, newborn and yearly immunization strategies exist.</p>
<p><b>Pertussis</b> (whooping cough): vaccine immunity <b>wanes</b>, and protection takes several doses. Infants <span class="k">under 3 months</span> have had only one dose and get sickest: <span class="k">92% hospitalized, 28% ICU</span>. Prevention: routine doses at 2, 4, 6, 12–23 months and 4–6 years; adolescent booster at <b>14–16</b>; adult booster; and <span class="k">every pregnancy, best at 27–32 weeks</span> (antibody passes to the baby).</p>
<p><b>RSV</b>: common respiratory virus hitting the extremes of age, with hospitalization, ICU and deaths.</p>
<ul><li>RSV <b>pre-F vaccine</b> approved July 2024 for <b>pregnant people and older adults</b>.</li>
<li>Young infants, two strategies: <b>maternal</b> pre-F subunit vaccine (passive transplacental immunity; given <span class="k">at least 14 days before delivery</span>), or <b>monoclonal antibody</b> to the infant: <span class="k">nirsevimab</span> (2023), clesrovimab (newest); Synagis no longer used.</li>
<li>Who: all newborns plus those at risk of severe RSV, including Indigenous children and those far from ICU care.</li></ul>
<p><b>Influenza vaccine challenges</b>: a constantly changing virus; variable yearly burden; cumbersome strain selection and manufacturing; suboptimal, variable effectiveness; <b>short-lived</b> immunity; supply and distribution problems.</p>
`},
{t:"Encapsulated bacteria and conjugate vaccines", lo:[2,4], y:"H", h:`
<p class="why">The three meningitis bacteria share a capsule, and that shared feature is why conjugate vaccines work.</p>
<table class="tbl"><tr><th></th><th><i>S. pneumoniae</i></th><th><i>N. meningitidis</i></th><th><i>H. influenzae</i> b</th></tr>
<tr><td>Nasopharynx</td><td>Normal flora</td><td>Asymptomatic carrier</td><td>Asymptomatic carrier</td></tr>
<tr><td>At risk</td><td>Adults and children</td><td>Adults and children</td><td><span class="k">Children under 5</span></td></tr>
<tr><td>Syndromes</td><td>LRTI, otitis media, bacteremia</td><td>Bacteremia</td><td>LRTI, otitis media, bacteremia</td></tr>
<tr><td>Gram stain</td><td>Gram-positive cocci in pairs and chains</td><td>Gram-negative diplococci</td><td>Gram-negative coccobacilli</td></tr>
<tr><td>Capsule</td><td>Polysaccharide; &gt;90 serotypes</td><td>Polysaccharide; serogroups A, B, C, Y, W135</td><td>Polysaccharide; Hib (others a, c, e, f)</td></tr></table>
<p>All spread by droplets; all <span class="k">encapsulated</span>; all prevented with <span class="k">conjugate vaccines (polysaccharide plus protein)</span>.</p>
<p><b>Conjugate vaccines for higher-risk people</b>: barrier defects (<b>cochlear implant</b>), <span class="k">asplenia</span>, <b>early complement deficiencies</b>, HIV, drugs that block late complement (e.g. eculizumab).</p>
<div class="case"><b>A missed opportunity</b>: parents of a healthy 5-month-old, already 2 sets of vaccines behind, chose to wait until age 2, knowing the first year is the highest-risk time for meningitis. A month later: fever, seizures, shock, PICU; <b>Hib meningitis</b> with purpura fulminans (foot amputation), hydrocephalus needing a shunt, and deafness.</div>
<ul><li>Hib disease fell with Hib vaccine, but <b>non-Hib disease, especially Hia</b>, is emerging; a Hia vaccine is in trial in Canada.</li>
<li>Pneumococcal: the 13-valent conjugate cut disease but non-vaccine serotypes remain; NACI now recommends <span class="k">15- and 20-valent conjugates</span> to replace 13-valent for children.</li></ul>
<p class="small">The slide spells the complement-blocking drug "ecluzimab"; the drug is eculizumab.</p>
`},
{t:"Why vaccinate at all?", lo:[1,2], y:"M", h:`
<p class="why">The lecture closes with the reasoning a hesitant parent will ask you for.</p>
<ul><li>Natural infection does give immunity, but <span class="k">not at the same cost</span>: VPDs are high-stakes diseases, so prevention is justified even when treatment exists.</li>
<li>Some have <span class="k">no treatment</span> (polio, mumps, measles): prevention is the only way to avoid the outcome.</li>
<li>Some don't induce immunity at all: <span class="k">tetanus</span> infection leaves no protection, hence repeated boosters.</li>
<li><b>Herd immunity</b>: when enough people are immune, those who can't be vaccinated are protected (immunocompromised, extremes of age; neonates when household contacts are protected against pertussis; cancer patients when household contacts get varicella vaccine). The coverage needed varies by disease, and measles needs very high coverage.</li>
<li>Vaccines reduce deaths, illness and hospitalization. <b>Immunization is a privilege</b>; hesitancy fuels outbreaks; everyone must actively promote it.</li></ul>
`}
],
rr:["Vaccines averted 23.3 million deaths in low-income countries (2011–2020), most from measles vaccine.","Canada pre/post: polio 2000 → 0; measles 300,000 → under 50 before the pandemic; Hib 3000 → 30 invasive cases.","Not routine/not free: oral polio, yellow fever, salmonella, Japanese encephalitis, hepatitis A, MenB, Pneu-P, BCG, shingles and RSV (selected).","Outbreak drivers: refusal or delay, incomplete immunization, travel, immunocompromised hosts, under-vaccinated communities, policy changes, waning immunity.","Varicella: airborne, 2 doses; 7% of newborns die after maternal infection; vaccine reduced invasive GAS and cerebellar ataxia. Shingles: contact spread unless multidermatomal; vaccines over 50.","Measles: airborne, R ~18, 2 hours on surfaces; 2 doses at 12–15 months and 4 years; 9 of 10 exposed babies infected; 3/10 complications, 1/4 hospitalized, 2/1000 die.","Canada 2025: 5,462 measles cases, 2 deaths, elimination status lost.","Mumps: 40% asymptomatic; 2 MMR doses 88% effective.","Pertussis: infants under 3 months 92% hospitalized, 28% ICU; Tdap in every pregnancy at 27–32 weeks.","RSV: pre-F vaccine (pregnancy ≥14 days before delivery, older adults); nirsevimab for infants.","Pneumococcus, meningococcus, Hib are encapsulated → conjugate vaccines; extra for asplenia, complement deficiency, HIV, cochlear implant, eculizumab."],
cards:[["Deaths averted by vaccines in low-income countries, 2011–2020?","About 23.3 million."],["Polio cases per year in Canada before and after vaccine?","2000 before; 0 after."],["Measles cases per year in Canada before the vaccine?","About 300,000 (300 deaths)."],["Which disease fell least in the US table (91%)?","Pertussis."],["Name four vaccines not routine or not free to healthy Canadians.","Any of: oral polio, yellow fever, salmonella, Japanese encephalitis, hepatitis A, meningococcal B, pneumococcal polysaccharide, BCG, shingles (selected), RSV (selected)."],["Six reasons VPD outbreaks still happen?","Refusal/delay, incomplete immunization, travel, more immunocompromised people, under-vaccinated communities, political/policy changes."],["Why is pertussis seen in vaccinated people?","Immunity wanes, especially in adults without a booster and teens before their 14–16 Tdap."],["How is varicella spread?","Airborne, transplacental and by contact."],["Newborn death rate if mother gets varicella in pregnancy?","7%."],["Adult death rate from varicella?","1 in 3000."],["When is shingles airborne?","When it involves multiple dermatomes; otherwise direct contact."],["Two conditions reduced by varicella vaccination (besides chickenpox)?","Invasive group A strep (including necrotizing fasciitis) and acute cerebellar ataxia."],["How many people can one measles case infect?","Up to 18."],["How long does measles virus survive on surfaces?","2 hours."],["Measles vaccine schedule?","Two doses: 12–15 months and 4 years."],["Of 10 unvaccinated babies exposed to measles, how many get it?","9."],["Measles prodrome sequence?","Fever, cough, coryza, conjunctivitis at 7–14 days; Koplik spots 2–3 days later; rash from face downward 3–5 days later."],["Measles complication, hospitalization and death rates?","3 in 10 complications; 1 in 4 hospitalized; 2 per 1000 die."],["Canada's 2025 measles cases?","5,462 (outbreak total over 5,550, 2 deaths)."],["Consequence of Canada's measles outbreak?","Loss of measles elimination status."],["Proportion of mumps infections that are asymptomatic?","Up to 40%."],["Effectiveness of 2 doses of mumps vaccine?","88%."],["Mumps complications?","Meningitis, deafness, pancreatitis, orchitis, oophoritis, mastitis, miscarriage."],["Pertussis outcomes in infants under 3 months?","92% hospitalized, 28% ICU."],["When is pertussis vaccine given in pregnancy?","Every pregnancy, best at 27–32 weeks."],["RSV vaccine approved in Canada in July 2024, and for whom?","RSV pre-F vaccine, for pregnant people and older adults."],["How long before delivery must the maternal RSV vaccine be given?","At least 14 days."],["Monoclonal antibodies for infant RSV prevention?","Nirsevimab (2023) and clesrovimab; palivizumab (Synagis) no longer used."],["Gram stain of each meningitis bacterium?","Pneumococcus: GPC in pairs/chains; meningococcus: GN diplococci; Hib: GN coccobacilli."],["Hib mainly threatens which age group?","Children under 5."],["What is a conjugate vaccine?","Polysaccharide plus protein."],["Who gets extra conjugate vaccines?","Cochlear implant, asplenia, early complement deficiency, HIV, eculizumab."],["Emerging non-b Haemophilus type?","Hia."],["Why can't natural infection replace vaccination?","VPDs are high-stakes, some have no treatment (polio, measles, mumps), and some (tetanus) don't induce immunity."]]}
,
{id:"w4-vacc", title:"Introduction to Vaccines", who:"Dr. Michelle Barton", y:3, mins:12,
big:"Vaccines give active, long-lasting adaptive immunity; immunoglobulin gives immediate but short passive protection. Coverage needed for herd immunity rises with R0 (measles needs at least 95%). Live vaccines are the most immunogenic but are contraindicated in immunocompromised, pregnant and neonatal hosts; conjugating a polysaccharide to protein brings in T cell help so infants respond and memory forms. Before and after exposures, choose vaccine or immunoglobulin by host, age and the time window.",
los:["Summarize the basics of vaccination and vaccine immunology","Describe basic functions of innate and vaccine immunology","Describe the different types of vaccines (live, subunit, mRNA)","List vaccine-preventable diseases in Canada","Describe and give examples of pre- and post-exposure prophylaxis"],
secs:[
{t:"How vaccines protect: active and passive immunity", lo:[1,2], y:"H", h:`
<p class="why">Every prophylaxis decision later in the lecture is a choice between these two forms of antibody protection.</p>
<ul><li>Antibodies <b>neutralize</b> antigens, <b>opsonize</b> them for phagocytosis, <b>facilitate</b> pathogen recognition and <b>activate</b> complement.</li>
<li><b>Adaptive</b> protection takes time, has <span class="k">immunologic memory</span> (possibly lifelong) that needs both T and B cells, and is reinforced by repeated exposure.</li>
<li>Immunization protects through humoral immunity: <b>active</b> development of antibodies (vaccines) or <b>passive</b> acquisition (immunoglobulin, IG). <span class="k">Active immunity is more robust and long-lasting.</span></li></ul>
<div class="cmp"><div><h5>Ideal vaccine (active)</h5><ul><li>Safe</li><li>Effective against disease for life</li><li>Inexpensive</li><li>Stable</li><li>Easy to give</li></ul></div>
<div><h5>Immunoglobulin (passive)</h5><ul><li>Used for <b>pre-exposure</b> and <b>post-exposure</b> prophylaxis (e.g. immunocompromised people after measles or chickenpox exposure)</li><li>Downsides: <span class="k">short duration</span>; full protection not guaranteed</li></ul></div></div>
<p>RSV monoclonal antibodies for newborns and high-risk infants during RSV season are passive <b>pre-exposure</b> protection, but they are <span class="k">not considered vaccines</span>.</p>
`},
{t:"Herd immunity and R0", lo:[1,4], y:"H", h:`
<p class="why">R0 explains why measles needs near-universal coverage and why outbreaks follow small drops in uptake.</p>
<ul><li><b>Vaccine efficacy</b> = <span class="k">protection in controlled studies</span>; <b>effectiveness</b> = <span class="k">real-world protection</span>.</li>
<li><b>Herd immunity</b>: a population's immunity to a disease, depending on the percentage immune and the chance an unprotected person is exposed. National programs give <b>indirect protection</b> to vulnerable people.</li>
<li><span class="k">Transmissibility (R0) is the most important factor</span> in how much of the population must be immune. The threshold curve rises steeply then flattens (flu A ~50–75%; measles over 90%).</li>
<li><b>Coverage</b> = the proportion of the population (overall or a risk group) immunized.</li>
<li>Measles R0 ~12–18, so coverage must be <span class="k">at least 95%</span> to prevent outbreaks.</li></ul>
<table class="tbl"><tr><th>Disease</th><th>Median R0</th></tr>
<tr><td>Measles</td><td>12–18</td></tr><tr><td>Chickenpox</td><td>10–12</td></tr><tr><td>Polio</td><td>10–12</td></tr><tr><td>HIV/AIDS</td><td>2–5</td></tr><tr><td>Common cold</td><td>2–3</td></tr><tr><td>Ebola</td><td>1.56–1.9</td></tr><tr><td>SARS</td><td>0.19–1.08</td></tr><tr><td>MERS</td><td>0.3–0.8</td></tr></table>
<p><b>Quiz</b>: polio and chickenpox need <b>similar</b> coverage (similar R0) → true. An HIV vaccine would need the <b>highest</b> coverage → false (higher R0 needs higher coverage). Ebola can be prevented with much lower coverage than 95% → true.</p>
`},
{t:"Live versus non-live vaccines", lo:[3], y:"H", h:`
<p class="why">Live or non-live predicts both how well a vaccine works and who must not get it.</p>
<div class="cmp"><div><h5>Live attenuated</h5><ul><li>Response <span class="k">like natural infection</span>; longer-lasting, broader immunity; most recipients respond</li><li>Can cause <b>vaccine-strain disease</b>, especially if immunocompromised (BCG adenitis, vaccine-associated polio)</li><li>Circulating antibody can <b>interfere</b> with the response</li><li>Unstable: careful storage and handling</li></ul></div>
<div><h5>Non-live</h5><ul><li><span class="k">Safe</span>: can't cause the disease</li><li>More stable; circulating antibody doesn't affect them</li><li>Weaker, mostly humoral, less sustained responses</li><li>May need <b>adjuvants</b> and a <b>primary series</b> plus boosters</li></ul></div></div>
<p><b>Do not give live vaccines to</b>: <span class="k">immunocompromised people</span> (exception: people with HIV and adequate CD4 counts may get MMR and varicella), <span class="k">pregnant people</span>, <span class="k">neonates</span>. <b>Oral polio vaccine</b> should be avoided in <b>household contacts of transplant recipients</b>.</p>
<div class="case">A 1-year-old, 6 months after a bone marrow transplant, is visited by a healthy, fully immunized 19-month-old cousin from Jamaica who had her 18-month vaccines (2 injections and an <b>oral</b> vaccine) 2 weeks earlier. The concern is the oral (live) vaccine. Six days later he has fever, meningism and <b>asymmetric acute flaccid paralysis</b> with viral meningitis on LP: <span class="k">vaccine-associated poliomyelitis</span>.</div>
<p>The trade-off: live vaccines are highly immunogenic with safety flags in the immunocompromised; non-live vaccines are extremely safe but need repeat doses.</p>
`},
{t:"Classifying vaccines", lo:[3], y:"H", h:`
<p class="why">"What type is this vaccine?" is the lecture's own drill.</p>
<p>The critical component is the <b>antigen</b>. Vaccines are <b>live attenuated</b> or <b>non-live</b> (inactivated whole cell, inactivated toxin/toxoid, subunit/purified).</p>
<table class="tbl"><tr><th>Type</th><th>Examples</th></tr>
<tr><td>Live viral</td><td><span class="k">Measles (MMR, MMRV)</span>, rotavirus, varicella, nasal influenza (LAIV); oral polio and yellow fever not routine in Canada</td></tr>
<tr><td>Live bacterial</td><td><span class="k">BCG</span>, oral cholera; oral typhoid</td></tr>
<tr><td>Inactivated whole cell</td><td>IPV, hepatitis A; whole-cell pertussis</td></tr>
<tr><td>Toxoid</td><td><span class="k">Tetanus, diphtheria</span></td></tr>
<tr><td>Subunit: polysaccharide</td><td>Pneumococcal 23, typhoid Vi (IM)</td></tr>
<tr><td>Subunit: protein</td><td>Hepatitis B, HPV, RSV pre-F, Shingrix (recombinant); <span class="k">acellular pertussis</span>, meningococcal B</td></tr>
<tr><td>Subunit: conjugate (PS + protein)</td><td><span class="k">Hib</span>, pneumococcal, meningococcal ACYW and C</td></tr></table>
<p class="small">The slide spells Shingrix as "Shringrix" in one place.</p>
`},
{t:"Polysaccharide versus conjugate vaccines", lo:[2,3], y:"H", h:`
<p class="why">This is why infants are protected from meningitis bacteria today.</p>
<ul><li><b>Pure polysaccharide</b> vaccines use the capsule of encapsulated bacteria; <span class="k">not immunogenic under age 2</span>, and the antibodies have limited function. Examples: pneumococcal 23, typhoid. Pneumococcal 23 is being phased out where the 20-valent conjugate is used.</li>
<li><b>Mechanism</b>: polysaccharide cross-links B-cell receptors → plasma cells making <b>IgM and IgG2</b>, <span class="k">no new memory B cells</span> and a depleted memory pool, so later responses are weaker (hyporesponsiveness).</li>
<li><b>Conjugate</b> (polysaccharide + protein carrier): the B cell processes the carrier and presents its peptides on MHC class II to T cells, giving <span class="k">T-cell help for plasma cells and memory B cells</span>; infants under 2 respond. Examples: Hib, pneumococcal 15- and 20-valent, meningococcal C or quadrivalent.</li></ul>
<table class="tbl"><tr><th>Property</th><th>Polysaccharide</th><th>Conjugate</th></tr>
<tr><td>T-cell-dependent</td><td>No</td><td>Yes</td></tr>
<tr><td>Immune memory</td><td>No</td><td>Yes</td></tr>
<tr><td>Hyporesponsiveness</td><td>Yes</td><td>No</td></tr>
<tr><td>Booster effect</td><td>No</td><td>Yes</td></tr>
<tr><td>Persistent protection</td><td>No</td><td>Yes</td></tr>
<tr><td>Herd immunity</td><td>No</td><td>Yes</td></tr>
<tr><td>Reduces carriage</td><td>No</td><td>Yes</td></tr></table>
<p>Conjugates also act at the mucosa, reducing <b>nasopharyngeal carriage</b> of vaccine serotypes, so fewer carriers transmit: hence herd immunity. They have cut meningitis, pneumonia and otitis media in young children with no loss of safety.</p>
<p><b>Quiz</b>: the incorrect statement is "<b>Measles vaccine is a typical conjugate vaccine</b>": measles vaccine is live attenuated.</p>
`},
{t:"Maternal immunization and new platforms", lo:[3], y:"M", h:`
<p class="why">Newer additions to the lecture: protecting babies through their mothers, and the technologies behind recent vaccines.</p>
<ul><li><b>Maternal immunization</b> transfers antibodies to the baby. Conventional: <span class="k">acellular pertussis</span>, subunit <span class="k">RSV pre-F</span>. Newer platform: COVID-19 mRNA.</li>
<li><b>Next-generation platforms</b> allow rapid response to emerging threats and escape variants and large-scale, cheaper manufacturing.</li>
<li><b>Vectored</b>: bacterial vectors (no licensed vaccine yet); viral vectors (Janssen SARS-CoV-2, Ebola; e.g. adeno-associated virus, modified vesicular stomatitis virus).</li>
<li><b>mRNA</b>: COVID-19 (Comirnaty, Spikevax) and RSV (<b>mRESVIA</b>, <span class="k">not approved in pregnancy</span>); all intramuscular with lipid nanoparticles.</li>
<li><b>DNA</b> vaccines.</li></ul>
`},
{t:"Pre-exposure prophylaxis", lo:[5], y:"H", h:`
<p class="why">PrEP is planning ahead: the choice between vaccine and immunoglobulin depends on time and host.</p>
<p><b>PrEP</b>: preventive strategies in vulnerable people <b>before</b> an anticipated high-risk exposure.</p>
<ul><li><b>Chemoprophylaxis</b>: HIV PrEP (daily anti-HIV drugs, e.g. Truvada, for HIV-negative people with high-risk exposures), malaria. <b>HIV PEP</b> must start <span class="k">within 72 hours and continue 28 days</span> (needlestick, sexual assault, unprotected sex with an HIV-positive partner, perinatal).</li></ul>
<div class="cmp"><div><h5>IG PrEP (passive)</h5><ul><li>When exposure is likely (travel, newborn in RSV season)</li><li>For people who can't get vaccine (young infants, pregnancy, immunocompromised) or healthy travellers leaving in under 2 weeks</li><li>+ Immediate, needs no immune response</li><li>− Short-lived; may interfere with vaccine responses</li></ul></div>
<div><h5>Vaccine PrEP (active)</h5><ul><li>Unvaccinated or non-immune people before travel, outbreaks, risky jobs or hobbies</li><li>+ <span class="k">Long-lasting: preferred</span></li><li>− Needs a working immune system; not for some infants, pregnancy, immunocompromised</li><li>− Needs planning, ideally <span class="k">2–4 weeks</span> ahead</li></ul></div></div>
<p><b>Who gets PrEP</b>: newborns and high-risk infants born in RSV season; <b>health-care workers</b> (vaccinated for hepatitis B, varicella, measles, with immunity checks); vets, biologists, spelunkers, hunters and trappers; travellers to low-coverage, high-incidence areas (check MMR, varicella, hepatitis B; boost tetanus, diphtheria, polio; consider hepatitis A, rabies, cholera, typhoid, yellow fever, meningococcal).</p>
<div class="case"><b>The Brown family</b> leave for Mexico in 2.5 weeks with an 8-month-old and a 2-year-old. Hepatitis A vaccine is usually given from 1 year but can be given from <b>6 months</b> for travel (IG if under 6 months). At least 2 weeks is needed to respond, so 2.5 weeks is enough: <span class="k">the whole family gets hepatitis A vaccine</span>.</div>
`},
{t:"Post-exposure prophylaxis: measles", lo:[5], y:"H", h:`
<p class="why">Measles PEP is the most detailed decision tree in the lecture and is tested with cases.</p>
<p><b>PEP</b>: prevention <b>after</b> a high-risk exposure but before disease, for highly contagious infections like measles or chickenpox (airborne) or hepatitis A (contact). <b>IG PEP</b> for immunosuppressed hosts, those who can't safely be vaccinated, and infants under 1; <b>vaccine PEP</b> for unvaccinated or non-immune immunocompetent people.</p>
<p><b>Measles PEP</b> applies to people without immunity who shared airspace (room, ward, class, home) with a case.</p>
<table class="tbl"><tr><th>Who</th><th>What</th><th>When</th></tr>
<tr><td>Unvaccinated immunocompetent, over 6 months</td><td><span class="k">MMR vaccine</span></td><td><span class="k">Within 72 hours</span></td></tr>
<tr><td>Immunosuppressed; children under 1 who are immunosuppressed; healthy infants under 6 months; pregnant</td><td><span class="k">Immunoglobulin</span></td><td><span class="k">Within 6 days</span></td></tr>
<tr><td>Healthy infants 6–11 months</td><td>Vaccine if under 3 days; IG at 4–6 days</td><td></td></tr>
<tr><td>Confirmed immune (e.g. 2 MMR doses)</td><td>Nothing</td><td></td></tr></table>
<p>NACI doses: IMIg 0.5 mL/kg (infants 0–6 months; 6–12 months after 72 hours; pregnant or immunocompromised); IVIg 400 mg/kg is an option for pregnant and immunocompromised people.</p>
<p><b>Measles PrEP</b> is vaccine only: unvaccinated immunocompetent people over 6 months travelling to endemic areas, and previously vaccinated non-pregnant people without lab evidence of immunity. One MMR dose: 93% effective against measles, 78% mumps, 97% rubella.</p>
<div class="case"><b>IPAC case</b>: a child seen in the ER 2 days ago has measles. Staff: test immunity, give MMR if not immune; pregnant or immunosuppressed staff → IG. Patients: 5 unvaccinated infants → IG only if under 12 months and immunocompromised or healthy and under 6 months, vaccine if healthy and 6–12 months; 10 children aged 1–4 → another dose; 2 cancer patients → IG; 15 healthy children with 2 doses → nothing; 6 parents unsure of history → check immunity, vaccinate if needed.</div>
`},
{t:"Post-exposure prophylaxis: varicella, hepatitis A and rabies", lo:[5], y:"H", h:`
<p class="why">Each disease has its own windows and IG groups; the cases test exactly these.</p>
<table class="tbl"><tr><th>Disease</th><th>Vaccine PEP</th><th>IG PEP</th></tr>
<tr><td><b>Varicella</b> (shared airspace, multidermatomal shingles, or contact with lesions)</td><td>Immunocompetent over 1 year, <span class="k">within 3–5 days</span></td><td><span class="k">Within 96 hours</span>: immunosuppressed; neonates (except those born to mothers immune after 28 weeks); pregnant</td></tr>
<tr><td><b>Hepatitis A</b></td><td>Immunocompetent ≥6 months, <span class="k">within 2 weeks</span></td><td>Within 2 weeks: infants under 6 months; immunosuppressed or chronic liver disease over 1 year; over 40</td></tr>
<tr><td><b>Rabies</b> (high-risk bite, scratch or bat exposure)</td><td>Unvaccinated: <span class="k">4-dose series</span> (5th if immunosuppressed); previously vaccinated: 2 boosters</td><td>Rabies IG for <span class="k">unvaccinated</span> people only</td></tr></table>
<ul><li><b>PrEP</b>: varicella and measles are vaccine only; hepatitis A vaccine for people ≥6 months travelling more than 2–4 weeks away, IG for infants under 6 months, chronic liver disease, over 40, imminent travel without immunity, or immunocompromised; rabies vaccine (no IG) for travellers to high-risk countries for over 30 days, wildlife workers, spelunkers and hunters.</li></ul>
<div class="case"><b>Cases</b>: a 5-year-old bone marrow transplant recipient whose classmate has chickenpox has been exposed (shared airspace, no contact needed) → <span class="k">varicella IG</span> and mom should contact his doctor. His healthy, vaccinated twin is not immune → <span class="k">vaccine</span>. A 10-year-old on steroids and a JAK inhibitor exposed to varicella → <b>IG within 96 hours</b>. An unvaccinated healthy 14-month-old in the ER with a measles case → <b>vaccine</b>.</div>
<p class="small">The after-class slide asks about PEP "for this teacher" although the patient described is a 10-year-old student.</p>
`}
],
rr:["Antibodies neutralize, opsonize, aid recognition, activate complement.","Active (vaccine) immunity is robust and lasting; passive (IG) is immediate but short and incomplete.","RSV monoclonal antibodies are passive PrEP, not vaccines.","Herd immunity threshold rises with R0; measles R0 12–18 → coverage ≥95%.","Live vaccines: strongest, but not for immunocompromised (HIV with adequate CD4 may get MMR/varicella), pregnant, neonates; no OPV for transplant household contacts.","Live: MMR, MMRV, varicella, rotavirus, LAIV, BCG, oral polio. Toxoid: tetanus, diphtheria. Conjugate: Hib, pneumococcal, meningococcal.","Polysaccharide: T-independent IgM/IgG2, no memory, not immunogenic under 2. Conjugate: T-dependent, memory, boosters, herd immunity, reduces carriage.","Maternal vaccines: acellular pertussis, RSV pre-F, COVID mRNA; mRESVIA not for pregnancy.","HIV PEP within 72 hours for 28 days; vaccine PrEP needs 2–4 weeks; IG PrEP for those who can't be vaccinated or leave within 2 weeks.","Measles PEP: MMR within 72 h (immunocompetent >6 mo); IG within 6 days (immunosuppressed, healthy <6 mo, immunosuppressed <1 y, pregnant).","Varicella PEP: vaccine within 3–5 days (>1 y); VarIG within 96 h (immunosuppressed, neonates, pregnant).","Hepatitis A PEP within 2 weeks: vaccine ≥6 mo; IG <6 mo, >40, liver disease, immunosuppressed. Rabies: 4 doses (+5th if immunosuppressed) + RIG if unvaccinated; 2 boosters if vaccinated."],
cards:[["Four ways antibodies protect?","Neutralize, opsonize, facilitate recognition, activate complement."],["Which cells are needed for immunologic memory?","Both T and B cells."],["Active vs passive immunization?","Active: the body makes antibody after a vaccine (robust, lasting). Passive: antibody is given (IG; immediate, short-lived)."],["Five features of an ideal vaccine?","Safe, effective for life, inexpensive, stable, easy to give."],["Two downsides of immunoglobulin?","Short duration; protection not guaranteed."],["Are RSV monoclonal antibodies vaccines?","No: they are passive pre-exposure protection."],["Vaccine efficacy vs effectiveness?","Efficacy: protection in controlled studies. Effectiveness: real-world protection."],["Most important factor setting the herd immunity threshold?","Transmissibility (R0)."],["Measles R0 and coverage needed?","12–18; at least 95%."],["R0 of chickenpox and polio?","10–12 each."],["Would an HIV vaccine need the highest coverage?","No: HIV's R0 (2–5) is lower than measles'."],["Can Ebola be controlled with coverage under 95%?","Yes: its R0 is about 1.56–1.9."],["Three advantages of live vaccines?","Response like natural infection; longer, broader immunity; most recipients respond."],["Disadvantages of live vaccines?","Vaccine-strain disease in immunocompromised; antibody interference; instability."],["Who must not get live vaccines?","Immunocompromised people, pregnant people, neonates."],["Exception to the live-vaccine rule in HIV?","People with HIV and adequate CD4 counts may receive MMR and varicella."],["Which vaccine should household contacts of transplant recipients avoid?","Oral polio vaccine."],["Diagnosis in the BMT child after his cousin's oral vaccine?","Vaccine-associated poliomyelitis."],["Disadvantages of non-live vaccines?","Weaker, mostly humoral, less sustained responses; need adjuvants and a primary series."],["Classify MMR and MMRV.","Live attenuated viral."],["Classify acellular pertussis.","Non-live protein subunit."],["Classify diphtheria and tetanus vaccines.","Toxoids (inactivated toxin)."],["Classify Hib and meningococcal vaccines.","Conjugate (polysaccharide + protein)."],["Classify IPV and hepatitis A vaccines.","Inactivated whole-cell viral."],["Live bacterial vaccine still used?","BCG (also oral cholera)."],["Why don't polysaccharide vaccines work under age 2?","They need a T-independent response that infants can't mount well; no memory forms."],["Antibodies made by polysaccharide vaccines?","IgM and IgG2."],["How does conjugation create memory?","The B cell presents carrier-protein peptides on MHC II to T cells, which help make plasma cells and memory B cells."],["Three population benefits of conjugate vaccines?","Persistence of protection, herd immunity, reduced nasopharyngeal carriage."],["Is measles vaccine a conjugate vaccine?","No: it is live attenuated."],["Vaccines given in pregnancy to protect the baby?","Acellular pertussis, RSV pre-F, COVID-19 mRNA."],["Which RSV mRNA vaccine is not approved in pregnancy?","mRESVIA."],["HIV PEP timing and duration?","Start within 72 hours; continue 28 days."],["Advantages and disadvantages of IG PrEP?","Immediate and needs no immune response; short-lived and may interfere with vaccine responses."],["How far ahead should vaccine PrEP be planned?","Ideally 2–4 weeks (at least 2 weeks to respond)."],["Hepatitis A PrEP for an 8-month-old travelling in 2.5 weeks?","Hepatitis A vaccine (allowed from 6 months for travel)."],["Measles PEP vaccine window?","Within 72 hours."],["Measles PEP IG window and recipients?","Within 6 days: immunosuppressed, immunosuppressed children under 1, healthy infants under 6 months, pregnant people."],["Healthy 6–11-month-old exposed to measles 4–6 days ago?","Immunoglobulin (too late for vaccine)."],["NACI IMIg dose for measles PEP?","0.5 mL/kg."],["Varicella vaccine PEP window?","Within 3–5 days, for immunocompetent people over 1 year."],["Varicella IG window and recipients?","Within 96 hours: immunosuppressed, neonates (unless mother immune after 28 weeks), pregnant people."],["Is shared classroom airspace a varicella exposure without contact?","Yes: varicella is airborne."],["Hepatitis A PEP window?","Within 2 weeks."],["Who gets hepatitis A IG for PEP?","Infants under 6 months, immunosuppressed or chronic liver disease over 1 year, people over 40."],["Rabies PEP in an unvaccinated person?","4-dose vaccine series (5th if immunosuppressed) plus rabies IG."],["Rabies PEP in a previously vaccinated person?","2 booster doses, no IG."],["Is IG part of rabies PrEP?","No: vaccine only."],["Healthy vaccinated twin who tests non-immune after varicella exposure?","Give varicella vaccine."],["Unvaccinated healthy 14-month-old exposed to measles in the ER?","Start vaccination (MMR)."]]}
]}
]});

// Week 1 · exam calibration (built from each lecture's objectives, take-home and practice-question slides; there is no QBank or past paper for this week)
Object.assign(BK.cal,{
"w1-mcc":{exam:{ask:"Likely as a short stem asking you to classify a presentation: symptom vs sign vs test vs diagnosis, its immediacy, or which of the five types it is (the slides' own practice questions are in this format).",know:["Symptom = patient perceives; sign = clinician finds on exam; test abnormality; diagnosis = a cause","Diarrhea and weight loss are symptoms; abnormal X-ray is a test; abuse and allergic reaction are diagnoses","Life threatening (may cause death, hours–days) vs acute (severe, sudden, hours–days) vs chronic (persistent, months)","Unstable vitals, confusion or fainting turn an acute complaint into a life-threatening one: ABCs first","Five types: undifferentiated, single typical, multisystem, life threatening, preventive care/health promotion","Four things to know per presentation: differential, history and exam, investigations, initial management"],recog:["MCC 'other topics' (periodic health encounter, population health, ethics, legal)","MCC blueprint weightings (assessment 45%, management 35%)","Week 1 key presentation: fatigue"],skip:"The Foundations mapping table week by week."}},
"w1-pccm":{exam:{ask:"Likely as a case: put history items in the right section, apply VITAMIN C&D, identify a FIFE element, or sort a factor into proximal vs distal context.",know:["Six tasks of a physician, ending in 'patient-centred and socially responsible'","ABCs and the diagnostic pathway order (stable → history → exam → investigations)","Ten parts of the history in order","VITAMIN C&D categories","Illness vs disease; FIFE (feelings, ideas, function, expectations)","Proximal (modifiable, direct) vs distal (non-modifiable, indirect) context with examples"],recog:["Six components of the PCCM (finding common ground at the centre)","Mr. JS's DKA case and how cost of medication drove it","WHO definition of health"],skip:"Drug names in Mr. JS's medication list."}},
"w1-dx":{exam:{ask:"Likely as a vignette asking for the best next test (Choosing Wisely), the least invasive sample, a differential category from clues, or a definition (pre-test probability, PPV).",know:["Differential = possible causes; weigh age/gender, common vs zebra, urgency, treatable","Clue patterns: fever → infection; no fever + lesion → tumour; few clues → infection, neoplasm, metabolic","Choosing Wisely: least invasive first; only tests that change management; up to 30% unnecessary","Healthy patient, low-risk surgery → no pre-op tests","Pre-test probability and PPV definitions; low pre-test probability → low PPV","ABCDE of ordering; imaging request = consultation; send creatinine","Biopsy types: FNAB first for a neck mass; punch for skin only; excisional = diagnosis and/or treatment"],recog:["Lab sections and what each tests","Diagnostic radiology vs nuclear medicine modalities","Interventional radiology procedures","Reasons unnecessary tests happen; the 6 things to question"],skip:"Lab volume and cost statistics; radiology fellowship list."}},
"w1-bps":{exam:{ask:"Likely as a case (like Ms. AB or the week's fatigue case) asking you to place a factor in the 4P × biopsychosocial grid, or to pick which activity is an ADL vs IADL.",know:["Biopsychosocial model; Engel","Biological and psychological factor lists","4P definitions and their questions: why me, why now, why does it continue, what can I rely on","Classic examples of each P","Basic ADLs (ambulating, feeding, dressing, hygiene, continence, toileting) vs IADLs (transport, finances, shopping/meals, housework, communication, medications)","Why ADLs matter: safety, rehab, home help, long-term care"],recog:["This module's list of social determinants","Ms. AB's completed grid"],skip:"The history of the model (ancient Asia and Greece)."}},
"w1-mgmt":{exam:{ask:"Likely as recall: order the WHO 6 steps, name the parts of a management plan, rank the evidence pyramid, or define iatrogenic.",know:["Therapy = treatment to relieve or heal a disorder","Primum non nocere and iatrogenic harm (bloodletting, puerperal fever, lobotomy)","Five things needed to balance benefit and risk","WHO 6 steps (problem, objective, choice + suitability, start, inform, monitor)","Management plan: problem, goals, methods, timeline and follow-up for success and safety","Evidence pyramid order; trials under-represent children, elderly and women"],recog:["Non-prescription vs prescription; who can prescribe","Examples of non-drug therapies"],skip:"Drug-use pie chart percentages."}},
"w1-pophealth":{exam:{ask:"Likely as classification (which level of prevention, which Rose strategy, risk factor vs risk condition) or interpretation of the BP-shift table or the transition stages.",know:["Epidemiological transition definition and 4 stages","Primordial, primary, secondary, tertiary prevention","High-risk (truncate the tail) vs population (shift the curve) strategy, pros and cons","Prevention paradox","Risk, risk factor, risk condition, multimorbidity vs comorbidity","Smoking = leading preventable cause of premature death; hypertension >1 in 5; metabolic syndrome 3+ conditions","SDH definition; what makes Canadians sick (50% your life); health equity vs inequity; WHO's 3 recommendations"],recog:["Canada's leading causes of death 1921 vs 2012","BMI classes","DALY shares by risk factor","Indigenous determinants (proximal, intermediate, distal)","Dahlgren–Whitehead rainbow"],skip:"Survey trend values year by year and cost figures."}},
"w1-culture":{exam:{ask:"Likely as definitions (culture, competence, safety, humility, implicit bias), placing a behaviour on the competence continuum, or refugee categories and health issues.",know:["Four definitions: culture, cultural competence, cultural safety, cultural humility","Continuum stages; 'treat everyone the same' = cultural blindness","Implicit bias definition; IAT; the structural critique","Why competence matters (disparities, misdiagnosis, non-adherence, consent)","Equality vs equity vs justice","Convention refugee definition (five grounds); GAR vs PSR vs claimant; IFHP","Refugee health problems and care principles (interpreters, safety, trauma-informed)"],recog:["Cultural iceberg","Ramsden and the origin of cultural safety","KFF SDH domains","2024 refugee numbers"],skip:"Exact global displacement figures."}},
"w1-ethics":{exam:{ask:"Likely as a short case or statement asking which theory, principle or physician-patient model it reflects, or which step of the framework comes next.",know:["Fact vs value; Hume's is-ought gap","Morals (personal, intuitive) vs ethics (rational, deliberative)","Utilitarianism (maximize utility) vs deontology (duty, categorical imperative)","Principlism: autonomy, beneficence, non-maleficence, justice","Casuistry, virtue, feminist, pragmatism, narrative in one line each","Four models (informative/expert, interpretive/counsellor, deliberative/teacher, paternalistic/guardian)","Six-step framework in order"],recog:["Intuitionism vs deliberation; heuristics","Sources of values (personal, professional, organizational, patient, community)","Antitheory"],skip:"Learner support contacts and the assigned readings."}},
"w1-history":{exam:{ask:"Likely as recall: match a humour to its temperament, name the biomedical model's parts, or attribute an idea to Hippocrates, Galen or Osler.",know:["Time and place matter (The Doctor's three uses)","Humoral theory and the four humours/temperaments","Hippocrates' significance (natural causes, diagnostician-therapist)","Galen: humoral theory + anatomy/physiology; temperaments; bloodletting","Germ theory: Pasteur, Lister, Koch; disproved spontaneous generation","Biomedical model: specific cause, objective diagnosis, specific treatment","Osler: bedside manner, the individual patient, equanimity"],recog:["Timeline: miasma, contagion 1546, germ theory 1860s–70s","Medieval urine flask; Avicenna; Salerno","Galen's successes and failures"],skip:"Western's history of medicine program details."}}
});

// Week 2 · exam calibration (built from each lecture's objectives, summary, quiz and comprehension-question slides; there is no QBank or past paper for this week)
Object.assign(BK.cal,{
"w2-biochem":{exam:{ask:"Likely as a definition or classification item (which unit builds which macromolecule, DNA vs RNA, nucleoside vs nucleotide) or a short case linking a DNA variant to a broken protein, as in the THMD2 infant.",know:["Micromolecules: nucleotides, amino acids, monosaccharides, fatty acids, glycerol (plus vitamins, cofactors, minerals, water)","Four macromolecule classes and their units","Carbohydrates: simple sugars = energy; polysaccharides = storage and structure","Lipids: energy storage, membranes, signalling (steroids from cholesterol)","DNA (deoxyribose, T, double helix) vs RNA (ribose, U, single strand); nucleoside = base + sugar, nucleotide = + phosphate","Codons; a one-base duplication causes a frameshift and early stop","Enzymes lower activation energy; rate saturates at Vmax as [S] rises"],recog:["THMD2, SLC19A3 (thiamine transporter 2), treated with biotin and thiamine","Rapid genome sequencing in 16.5 hours","Four levels of protein structure","Examples of protein functions (actin, trypsin, insulin, immunoglobulins, Na⁺/K⁺ ATPase)"],skip:"Exact hour-by-hour NEJM timeline and the variant nomenclature details."}},
"w2-homeo":{exam:{ask:"Likely as a mechanism question: which molecules cross the bilayer freely, which transporter type moves glucose or Na⁺, what changes the diffusion rate, or which way water moves.",know:["Homeostasis = dynamic maintenance of the internal environment","Internal (blood, interstitial fluid, cells) vs external (gut lumen, airways, urinary tract)","Non-polar molecules cross the bilayer; ions and glucose need proteins","Diffusion rate: gradient, lipid solubility, surface area up; size down","Carrier features: saturation, competition, slower","Uniport (GLUT), symport (SGLT), antiport (Na⁺/K⁺-ATPase); secondary active uses the Na⁺ gradient","Osmosis toward higher solute; ECF about 290 mOsM; Na⁺ outside, K⁺ inside"],recog:["Levels of organization","Membrane protein roles and gate types","Emphysema as lost surface area"],skip:"Kidney tubule transporter detail beyond SGLT/GLUT/Na⁺-K⁺ ATPase."}},
"w2-epith":{exam:{ask:"Likely as a micrograph or junction item: name the epithelium from shape and layers, order the junctions apical to basal, or match a junction to its protein and job.",know:["H&E: hematoxylin blue nuclei, eosin pink cytoplasm","Tight (claudins/occludin, barrier and fence), adherens (cadherins + actin), desmosome (cadherins + intermediate filaments), gap (connexins); hemidesmosome to basement membrane","Epithelia: avascular, polarized, selective barrier, on a basal lamina","Name = layers + top-cell shape","Six epithelial types and where they are","Microvilli (actin) vs cilia (9+2 microtubules)"],recog:["Liver EM as a protein factory","Organelle roles","Light vs electron microscopy uses"],skip:"Microscope resolution numbers."}},
"w2-ct":{exam:{ask:"Likely as a micrograph identification (loose, dense irregular, dense regular, reticular, white vs brown fat) or a disease mechanism item (scurvy, Ehlers-Danlos, Marfan).",know:["CT = cells + ECM (fibres + ground substance)","Collagen synthesis steps; vitamin C for hydroxylation; lysyl oxidase cross-links","Elastic fibres = elastin + fibrillin","CT proper types and a location for each","Ehlers-Danlos = collagen processing; Marfan = FBN1 fibrillin; scleroderma = excess collagen","White (unilocular, storage) vs brown (multilocular, mitochondria, heat) fat"],recog:["Ground substance components","Ligament tears heal poorly (ACL)","Embryonic and specialized CT categories"],skip:"Number of collagen types beyond 'many'."}},
"w2-bone":{exam:{ask:"Likely as an identification or matching item: which cartilage, which bone cell does what, compact vs spongy bone, or the order of the remodeling cycle.",know:["Cartilage is avascular; perichondrium; appositional vs interstitial growth","Hyaline (type II), elastic (II + elastin), fibrocartilage (I + II)","Osteon, Haversian and Volkmann's canals; spongy bone = trabeculae","Osteoblasts (osteoid, alkaline phosphatase), osteocytes (canaliculi, mechanosensing), osteoclasts (multinucleated, Howship's lacunae)","Remodeling: resorption then formation","Intramembranous vs endochondral ossification"],recog:["Articular cartilage lacks perichondrium (osteoarthritis)","Achondroplasia affects endochondral growth"],skip:"Fine detail of cartilage water and collagen percentages."}},
"w2-muscle":{exam:{ask:"Likely as a micrograph ('which muscle type?') or a structure item: which bands shorten, what forms a triad, what is in an intercalated disc, visceral vs multiunit smooth muscle.",know:["Three types compared: striations, nuclei, branching, control, gap junctions","Epimysium, perimysium, endomysium","Sarcomere Z to Z; I band and H zone shorten, A band doesn't","Tropomyosin and troponin T, I, C","Triad (skeletal, A–I junction) vs cardiac T-tubules at the Z line and diads","Intercalated disc: adherens, desmosomes, gap junctions","Smooth muscle: dense bodies, caveolae, no T-tubules"],recog:["Red vs white fibres","Satellite cells","The hamstring case"],skip:"Fibre dimension numbers."}},
"w2-nerve":{exam:{ask:"Likely as a matching or true/false item in the style of the slide quizzes: Schwann cell vs oligodendrocyte, which glial cell does what, nerve wrappings, or the order of peripheral nerve repair.",know:["Epineurium, perineurium, endoneurium","Motor = multipolar, efferent; sensory = pseudo-unipolar/bipolar, afferent; interneurons 99%","Nissl bodies and Golgi in the soma, not the axon; neurons don't divide","Vesicles travel on microtubules; cleft 20–30 nm","Schwann cell: one axon segment when myelinating, many axons when not; oligodendrocyte: 40–50 segments on many axons","Nodes of Ranvier = saltatory conduction; MS = CNS demyelination","Astrocytes (BBB, K⁺ buffering), microglia (phagocytes), ependyma (CSF)","PNS repair steps; no CNS repair"],recog:["Schmidt-Lantermann clefts and Cx32 (Charcot-Marie-Tooth)","Sciatic nerve compression case","Chromatolysis and Wallerian degeneration"],skip:"Neuron counts and image sources."}},
"w2-cc1":{exam:{ask:"Likely folded into a physiology stem: why an action potential travels one way, what myelin changes, or what symptoms myelin loss would cause.",know:["Local current: positive charge attracted toward the negative inside ahead","Refractory membrane behind (Na⁺ channels inactivated, extra K⁺ channels open) makes conduction one-way","Saltatory conduction at nodes of Ranvier is faster","Myelin loss slows or blocks conduction: weakness, altered sensation"],recog:["Afferent vs efferent neurons for body-to-brain and brain-to-body","Myelination continues for up to two years after birth"],skip:"The images themselves (yoga, whale, infants)."}},
"w2-cc2":{exam:{ask:"Likely as a sequence or mechanism item: order the steps of excitation-contraction coupling, what Ca²⁺ binds, what the myosin head binds, or where along the chain a cause of weakness acts.",know:["Thin filament: G-actin, tropomyosin, troponin; thick filament: myosin (2 chains, tail, 2 heads with actin and ATPase sites)","Sliding filament: heads pull thin filaments toward the M line; sarcomere shortens, filaments don't","E-C coupling: transmitter → sarcolemma and T-tubule AP → voltage sensor → SR Ca²⁺ channel → Ca²⁺ binds troponin → crossbridge cycling","Relaxation: SR Ca²⁺-ATPase reuptake, Ca²⁺ off troponin","Myasthenia gravis acts at the NMJ"],recog:["The eight causes of weakness and fatigue on the opening slide","Up to 100,000 sarcomeres per biceps cell","Titin"],skip:"Grading of contraction (listed as an outcome but not covered in the slides)."}},
"w2-anat":{exam:{ask:"Very likely as quick terminology items or labelled images: pick the plane of a scan, the correct relationship or laterality term, the movement shown, or a surface landmark (the slides' comprehension questions are the model).",know:["Anatomical position (palms forward); supine vs prone","Coronal, sagittal (median), transverse/axial planes","Axial images viewed from the feet: patient's right on viewer's left","All paired terms of relationship, incl. superficial/deep","Unilateral, bilateral, ipsilateral, contralateral","Movement pairs: flexion/extension, abduction/adduction, circumduction, protraction/retraction, elevation/depression, dorsiflexion/plantarflexion, supination/pronation","Neck and thoracic landmarks: SCM, thyroid and cricoid cartilages, jugular notch, C7, sternal angle, midclavicular line, costal margin, axillary lines"],recog:["Abdominal and limb landmarks: ASIS, inguinal ligament, cubital and popliteal fossae","Arm vs forearm, thigh vs leg"],skip:"Nothing major: this is all core vocabulary."}},
"w2-systems":{exam:{ask:"Likely as a 'which organ/system/quadrant' item: place an organ in a quadrant or region, name a system's function, sort lymphoid organs, or classify a nerve fibre (somatic/visceral, sensory/motor).",know:["Five regions and the systems in each","Four quadrants (via the umbilicus) and the nine regions with their planes","Organ quadrants: liver/gallbladder RUQ, stomach/spleen LUQ, appendix RLQ","Each system's function and major organs (summary slide)","Primary (thymus, red marrow) vs secondary lymphoid organs; lymph from excess interstitial fluid","Pure vs other endocrine organs and their roles","Ligament vs tendon; CNS/PNS, 12 cranial and 31 spinal pairs; somatic vs autonomic; sympathetic vs parasympathetic"],recog:["Retroperitoneal organs","Apex of the heart at the left 5th–6th rib","Major arteries list","Dermatome vs myotome"],skip:"Labelling every artery on the arterial tree."}},
"w2-imaging":{exam:{ask:"Likely as 'which modality' or 'what colour is this tissue' items, plus a reading-convention question (which side is the patient's right, what the top of an ultrasound screen shows).",know:["Radiograph opacities: air black → metal white; thicker = whiter","Silhouetting, summation, two views at right angles","CT: rotating X-ray, voxels, axial slices, no superimposition, much higher dose, avoid in pregnancy","MRI: magnet + radio waves, no ionizing radiation; T1 fat, T2 fluid/pathology, PD cartilage/tendon","MRI risks: pacemakers, cochlear implants, ferromagnetic metal; most expensive and slowest","Ultrasound: piezoelectric transducer; dense = white, fluid = black; cheapest, safest","Conventions: AP read facing the patient; axial from the feet; US top = near probe, left = indicator"],recog:["TE and TR definitions","Anatomical vs functional ultrasound","CT can image the heart in one beat"],skip:"Physics beyond the notes (no Hounsfield units or relaxation equations)."}},
"w2-ebm":{exam:{ask:"Likely as a short scenario: build a PICO, name the question type, choose the best study design or database, spot a bias, or order the evidence pyramid; possibly a reflective item on epistemic injustice.",know:["EBM = research evidence + clinical expertise + patient values; Guyatt 1991","Five A's: Ask, Acquire, Appraise, Apply, Assess","Question types and PICO","Evidence pyramid order and that quantity falls as rigour rises","Optimal designs: therapy RCT, prognosis cohort","Boolean operators, quotes, brackets, truncation","Internal vs external validity; selection, allocation, observation, confirmation, confounding, recall, attrition bias","Epistemic injustice and positionality; Naicker's antiracism tool; Two-Eyed Seeing"],recog:["DynaMed, Cochrane, PubMed, Scopus, AccessMedicine","Faculty demographics vs general population","Diverse knowledge sources (NGOs, IGOs, government, advocacy groups)","Safe infant sleep class activity"],skip:"Instructor biographies and the full critical appraisal checklists word for word."}}
});

// Week 3 · exam calibration (no QBank or past papers for this week: built from each module's learning objectives, summary slides, knowledge-check feedback and worked cases)
Object.assign(BK.cal,{
"w3-nurture":{exam:{ask:"Likely as a short case of a young child with a risk-laden history: pick out risk factors, choose surveillance vs screening tool, correct the age for prematurity, or decide the next step (early intervention referral, hearing and vision, microarray).",know:["Developmental delay vs global developmental delay (≥2 domains) vs specific delay","Surveillance (Rourke Baby Record) vs screening (NDDS/Looksee, ASQ-3); screening tools are not diagnostic","Corrected age = chronological age − weeks premature, until 24 months; immunizations by chronological age","Attachment stages: stranger and separation anxiety at about 7 months, multiple attachments at 10–11 months","H&P finds the cause in about 1/3; chromosomal microarray first-tier for GDD, ID, ASD","Refer to early intervention as soon as delay is suspected, before diagnosis"],recog:["APGAR components and score bands","Biopsychosocial model; about a quarter of brain development before birth","WHO growth charts based on healthy breastfed infants"],skip:"The CCMG position statement linked from the module (not lecture content)."}},
"w3-milestones":{exam:{ask:"Likely as a description or video-style vignette: assign a developmental age, calculate a DQ (with corrected age), score or interpret an ASQ-3, or spot the red flag.",know:["Key underlined milestones at 2, 6, 9, 12, 15, 18 months and 2, 3, 4 years","Red flags: not sitting 9 mo; not pointing or standing 15 mo; not walking or no words 18 mo; hand preference <2 y; no 2-word phrases at 2 y; regression at any age","DQ = DA ÷ CA (÷ CGA if preterm); >0.7 typical","ASQ-3: Yes 10, Sometimes 5, Not yet 0; black = refer, grey = monitor","Intelligibility 50% at 2, 75% at 3, 100% at 4 years","George: DQ 0.56 and four black areas = global developmental delay"],recog:["Nipissing: single 'no' = positive screen (this lecture)","Definitions of ID (2 SD below mean), CP (non-progressive), ASD, FASD (≥3 domains)","Hearing impairment >20 dB; conductive commonest"],skip:"Exact ASQ-3 cut-off decimals and every individual Nipissing item."}},
"w3-genetics":{exam:{ask:"Likely as definition matching or a one-line scenario: name the principle (allelic vs locus heterogeneity, penetrance, expressivity, anticipation) or the clue that suggests a genetic cause.",know:["Allelic heterogeneity = same gene, different phenotypes (FGFR3 achondroplasia vs thanatophoric dysplasia)","Locus heterogeneity = different genes, same phenotype (retinitis pigmentosa, osteogenesis imperfecta COL1A1/COL1A2)","Penetrance (retinoblastoma) vs variable expressivity (NF1)","Anticipation in triplet repeat disorders (fragile X, Huntington)","Recurrent miscarriage → translocation; consanguinity → autosomal recessive","Founder effects: AJ Tay-Sachs, Mediterranean β-thal, SE Asian α-thal, African sickle cell, Caucasian CF"],recog:["Inheritance categories including non-mendelian (mitochondrial, UPD, imprinting)","Burden figures: half of miscarriages chromosomal, 3% congenital anomalies","46 chromosomes, ~20,000 genes"],skip:"Specialty training details and the resource websites."}},
"w3-pedigree":{exam:{ask:"Likely as a pedigree picture: name the symbols (consultand vs proband, consanguinity), or choose the most likely mode of inheritance.",know:["Standard symbols: square, circle, diamond; filled = affected; slash = deceased; triangle = miscarriage","Consultand (arrow) vs proband (arrow + P, affected)","Double line = consanguinity; broken line = ended relationship; siblings in birth order","AD: every generation, male-to-male transmission","AR: one sibship, consanguinity","X-linked: males through carrier females, no male-to-male transmission; skewed X-inactivation"],recog:["Family history red flags including cancer criteria (<50, multiple primaries, male breast cancer)","Twin symbols (monozygotic bar)","Termination, ectopic and stillbirth symbols"],skip:"Rare symbol details (pregnancy LMP notation, partitioned multi-condition symbols)."}},
"w3-screening":{exam:{ask:"Likely as a pregnancy or newborn scenario: which screen to offer by ancestry or risk, what a positive eFTS leads to, when NIPT is funded, or CVS vs amniocentesis.",know:["Wilson–Jungner criteria; screening identifies risk, not diagnosis","PKU: PAH block, phenylalanine up, tyrosine down; started newborn screening","Ontario NBS groups: metabolic, endocrine, sickle cell, CF, SCID, CCHD, hearing","Carrier screening: European CF; MCV <80 → CBC + Hb electrophoresis; AJ Tay-Sachs/Canavan/FD; French-Canadian Tay-Sachs","eFTS 11–13+6 wk (NT + PAPP-A, hCG, PlGF, AFP), 85–90%, positive >1:350, no T13; NIPT >9 wk, >99%, funded for high risk","CVS 11–13 wk 1/400, mosaicism; amnio 15–20 wk 1/800"],recog:["Metabolic clues (odour, vomiting, fasting intolerance) and the urea cycle case","Folic acid 0.8–1 mg/day from 3 months preconception","Maternal age risk table (35 = 1:350, 40 = 1:100); 2–3% baseline anomaly risk","NT >3.5 mm associations including Noonan"],skip:"The full Anabaptist and SickKids AJ panel contents."}},
"w3-testing":{exam:{ask:"Likely as 'which test would you order' for a scenario, or reading a karyotype, FISH or microarray result line, or the type and recurrence of trisomy 21.",know:["Acrocentrics 13, 14, 15, 21, 22; Robertsonian = fusion of two acrocentrics","T21: nondisjunction 93% (meiosis I), translocation 5% (test parents), mosaic 2% (milder)","Karyotype >5 Mb; FISH only the probed region; microarray first test for DD/MCA; sequencing to 1 bp","Read 47,XY,+21; 46,XY,der(14;21)(q10;q10),+21; arr(1-22)x2,(XY)x1; x3 = duplication","QF-PCR for 13, 18, 21, sex chromosomes in 48 h, then karyotype","T13, T18, Turner, Klinefelter, 22q11.2 deletion features"],recog:["Karyotype procedure (PHA, colchicine, Giemsa)","ACMG five classes and the VUS questions","Mutation types (silent, missense, nonsense, frameshift)","Panel vs exome; negative test doesn't exclude disease"],skip:"Reciprocal translocations (named in the objective but not taught on the slides) and probe chemistry."}},
"w3-nutrition":{exam:{ask:"Likely as straight recall: energy per gram, vitamin classes, deficiency diseases, or the EAR/RDA relationship.",know:["Carbohydrate 4, protein 4, fat 9, alcohol 7 kcal/g","Micronutrients give no energy: 16 minerals, 13 vitamins","Fat-soluble A, D, E, K; water-soluble C and B","RDA = EAR + 2 SD (97.5%); EAR = 50%; AI when no EAR; UL upper limit","2019 Food Guide: no food groups or servings; water, plant protein, limit processed foods"],recog:["Trace vs macrominerals","Pellagra, scurvy, night blindness, rickets","Barriers to healthy eating"],skip:"Individual diet trends (keto, paleo etc.) and DRI table numbers."}},
"w3-feeding":{exam:{ask:"Likely as an infant feeding or growth vignette: what to supplement, what to check first when a formula-fed baby isn't gaining, whether growth is normal, or when to start solids.",know:["Exclusive breastfeeding to 6 months, up to 2 years; fed is best","Vitamin D for all breastfed infants; iron-rich food from 6 months (term), iron supplement for preterm","First step in poor gain on formula: check preparation; mixing errors cause growth faltering, electrolyte problems, dehydration","WHO charts; corrected age until 2; trend over points","Regain birth weight by 10–14 days; double by 4–5 months, triple by 1 year; HC +2 cm/month for 3 months","Readiness for solids at about 6 months; no honey before 12 months"],recog:["Formula types and special formulas (soy for galactosemia, hydrolysate for CMPA)","Ways to promote breastfeeding","Picky eater: parents decide what, child decides how much"],skip:"Brand names of formulas."}},
"w3-deficiency":{exam:{ask:"Likely as an infant or child growth vignette: interpret the growth pattern, name the likely cause, choose initial bloodwork, or match a scenario to a micronutrient deficiency and its treatment.",know:["Wasting (low weight-for-height, reversible) vs stunting (low height-for-age, not reversible)","Four causes of growth failure; inadequate intake most common","Growth velocity most important; WFL/BMI <3rd centile = true malnutrition","Iron deficiency: microcytic anemia; 3–6 mg/kg/day elemental iron","Vitamin D deficiency: rickets signs; 400–5000 IU/day; breastfed infants in Canada at risk","Scenario matches: vit K bleeding in breastfed newborn, goat milk folate, CF A/D/E/K, refusal to walk vit C or D"],recog:["Marasmus vs kwashiorkor","Cow's milk protein enteropathy vs lactose intolerance","Zinc, vitamin A, C, folate, B12 deficiency signs and doses","Initial growth bloodwork list"],skip:"The definitions of cachexia and sarcopenia."}}
});

// Week 4 · exam calibration (built from each lecture's objectives and summary slides, not from past papers)
Object.assign(BK.cal,{
"w4-school":{exam:{ask:"Likely as a short vignette of a school-age child: name the Piagetian stage from how the child reasons, decide whether a struggling child fits developmental coordination disorder or a learning problem, or pick the readiness domain that explains a child not coping at school.",know:["Piaget: sensorimotor, preoperational (symbolic, egocentric), concrete operations (conservation, reversibility), formal operations","Preschool semi-logical thinking breeds self-blame: tell a child an illness is not their fault","Grade 3–4 shift from learning to read to reading to learn; specific learning disorder needs ~2 grades below expectation","DCD: 5–6%, all four DSM-5 criteria, diagnosed by a physician after ruling out CP, ASD and vision problems; OT/PT and school accommodations","School-readiness domains (physical, attitude, attention, emotional, cognitive, cultural, academic) and options when a child isn't ready"],recog:["Temperament types and that a change in function is not temperament","MABC-2 is done by PT/OT"],skip:"Exact wording of the interactive scenarios."}},
"w4-adhd":{exam:{ask:"Likely as a vignette of an inattentive or hyperactive child: decide whether DSM-5 criteria are met (symptom count, duration, onset, settings, impairment), name the presentation, list mimics to rule out, or choose management.",know:["DSM-5 A–E: ≥6 symptoms in a domain for >6 months beyond developmental level; onset before 12; ≥2 settings; impairment; not better explained","Presentations: predominantly inattentive, predominantly hyperactive-impulsive, combined","No impairment, no diagnosis","Diagnosis is by history from several sources (parents, child, teachers, SNAP-IV) across settings","Mimics: OSA, absence seizures, thyroid, anemia, hearing/vision loss, drugs, trauma, anxiety, ASD, ID, SLD, depression","Multimodal treatment; about 90% respond to a stimulant"],recog:["Prevalence 5–9% (boys more than girls); heritability ~76%; parenting is not a cause","Jack, Jill and Jamie case outcomes"],skip:"Specific drug doses."}},
"w4-socped":{exam:{ask:"Likely as a pediatric case with social details: identify which social determinants are acting and by what mechanism, sort explanations into medical, lifestyle or living-conditions models, or classify an intervention as upstream, midstream or downstream.",know:["WHO definition and Health Canada's 12 SDH","SDH are not inherently good or bad, and show associations not guarantees","Mechanisms for each determinant (e.g. low income, inequality, exclusion; housing insecurity >30% of income)","Three models of health and that they are nested","ACEs and toxic stress; latency, accumulation, pathways","Upstream (causes of the causes), midstream (causes), downstream (effects)"],recog:["Montreal 10.6-year life-expectancy gap; Canada 8th vs Indigenous 33rd on HDI","Preschool speech-language delay 5–8%"],skip:"Individual references behind each statistic."}},
"w4-periodic":{exam:{ask:"Likely as a well-child or teen visit: what to check or advise at a given age, which vaccines are due, how to read a growth chart, or what consent law allows.",know:["Six goals of the well-child visit and the Rourke Baby Record structure","2–5-year nutrition (milk ~500 mL, avoid juice), injury prevention, no OTC cough/cold medicine","WHO growth charts, correcting for prematurity to 24–36 months, BMI best after 10","Exam: red reflex, corneal light reflex and cover-uncover, tonsils, BP from 3 if at risk","Ontario schedule highlights (1 y MMR, Men-C-C, Pneu-C; 4 y MMRV, Tdap-IPV; grade 7 Hep B, Men-C-ACYW, HPV-9; 14 y Tdap)","The 7 P's and age of consent rules"],recog:["Rourke development items for 2–5 years","Teen sexual-activity survey figures"],skip:"Line-by-line Rourke form wording."}},
"w4-behav":{exam:{ask:"Likely as a parent's concern about an infant or toddler behaviour: decide whether it is typical, what to rule out, and what to advise or refer to.",know:["Typical for developmental age → reassure and anticipatory guidance; atypical → assess further","OPQRSTAAA history, with severity as functional impairment","Colic: up to 20%, Rome IV (under 5 months), reassurance and caregiver breaks, no probiotics","Tantrums 18 months–3 years, under 5 minutes; breath-holding and iron deficiency anemia; rule out sensory, communication, ACEs","Non-compliance: age-appropriate request? skill deficit?","School avoidance 5%; early return to school"],recog:["Headbanging functions and connect-then-redirect","Infant masturbation mistaken for seizures","Triple P, Incredible Years, Collaborative Problem Solving"],skip:"Website links to parenting resources."}},
"w4-disab":{exam:{ask:"Likely as a toddler or school-age case: state the developmental age, name the label (EDI/GDD vs ID vs ASD), choose investigations, or pick the next referral.",know:["GDD (older) = EDI (newer): delay in more than one domain; ID = IQ <70 + adaptive deficits; IDD before 18","Language is the best indicator of intellect; intelligibility 50/75/100% at 2/3/4 years","Social-emotional and motor red flags; regression at any age","Investigations: hearing, vision, genetic testing","Refer early (speech, children's treatment centre) before diagnosis","Psychoeducational assessment ~age 8 is the only way to diagnose ID or LD","M-CHAT is a Level II autism-specific screen; DSM-5 ASD = all 3 of A + 2 of 4 of B"],recog:["Causes found in <50% mild, >75% severe","Giving news: warning phrase, silence, follow-up"],skip:"Local agency names beyond the main ones."}},
"w4-adol":{exam:{ask:"Likely as a teen interview scenario: what to ask next in SSHADESS, when confidentiality can be broken, which screening tool fits, or what to do after a disclosure about sex, substances or mood.",know:["SSHADESS letters and why strengths come first and school before home","Confidentiality limits: abuse under 16, serious risk to self or others","Early, middle and late adolescence; cognitive development to ~25","CRAFFT, PHQ-9, GAD-7, C-SSRS, SCOFF (≥2)","STI screening yearly and each new partner; IUD or implant first-line","Interview technique: impersonal before personal, no judgment, avoid yes/no, disclosure is not the goal"],recog:["Teen vaccine check list","Alcohol as the most-used substance (35%)","Jealousy as an early sign of abuse"],skip:"The video list from the Ginsburg chapter."}},
"w4-immuno":{exam:{ask:"Likely as conceptual MCQs (innate vs adaptive, which cell or antibody does what) and short clinical applications (febrile neutropenia, SCID screen, polysaccharide vs conjugate vaccine).",know:["Innate vs adaptive features (memory, specificity, receptors)","Neutrophils: most abundant phagocyte, first to infection, recruitment steps","Complement pathways and effectors (C3b, C3a/C5a, MAC)","Thymic positive and negative selection; TRECs and the newborn SCID screen","MHC class II → CD4, class I → CD8; activation signals","Antibody isotypes, IgG crosses placenta, IgM first","T-dependent help: class switching, affinity maturation, memory"],recog:["Th1/Th2/Th17/Tfh cytokines","IEI categories and examples (SCID, XLA, CVID)","Ontario pneumococcal transition"],skip:"Gene names in the development-block diagrams."}},
"w4-vpd":{exam:{ask:"Likely as recall about specific vaccine-preventable diseases (transmission, schedule, complications) and why they still occur, or a case of an under-vaccinated child.",know:["Which diseases are still seen in Canada and why outbreaks happen","Measles: airborne, 2 doses (12–15 months, 4 years), complication rates, Canada's 2025 outbreak and loss of elimination","Varicella: transmission, maternal-fetal risk; shingles not airborne unless multidermatomal","Pertussis: infants under 3 months most at risk; Tdap every pregnancy at 27–32 weeks","RSV: pre-F vaccine in pregnancy (≥14 days before delivery) and older adults; nirsevimab","Encapsulated bacteria prevented by conjugate vaccines; high-risk groups"],recog:["Pre- vs post-vaccine Canadian numbers","Vaccines not routine or not free"],skip:"Year-by-year US mumps counts."}},
"w4-vacc":{exam:{ask:"Likely as classification MCQs (live vs non-live, conjugate vs polysaccharide), R0/herd immunity reasoning, and PrEP/PEP cases choosing vaccine vs immunoglobulin within a time window.",know:["Active vs passive immunization; IG pros and cons","Herd immunity threshold rises with R0; measles ≥95%","Live vaccine advantages, risks and contraindications (immunocompromised, pregnant, neonates; OPV and transplant contacts)","Vaccine classification examples","Polysaccharide vs conjugate mechanism and properties","Measles PEP: vaccine ≤72 h, IG ≤6 days and who gets it","Varicella PEP: vaccine 3–5 days, VarIG ≤96 h; hepatitis A within 2 weeks; rabies 4 doses ± RIG"],recog:["New platforms (vectored, mRNA, DNA)","HIV PrEP and PEP (72 hours, 28 days)","NACI IG doses"],skip:"Manufacturer details of mRNA vaccines."}}
});

// Week 1 · plain-English primers
Object.assign(BK.story,{
"w1-mcc":`<p>The Medical Council of Canada keeps a list of the problems every new doctor in Canada must be able to handle. Each one is called a clinical presentation, and your four years are organised around them.</p>
<p>A presentation can be something the patient feels (a symptom, like diarrhea), something you find when you examine them (a sign, like a heart murmur), an abnormal test (like a low hemoglobin), or a diagnosis that is already obvious (like a burn or an allergic reaction).</p>
<p>The first question is how fast you need to move. Life-threatening problems can kill within hours, so you check the airway, breathing and circulation before anything else. Acute problems are sudden and severe but not about to kill; chronic ones build over months.</p>
<p>The second question is what kind of problem it is. Fatigue could come from any organ system (undifferentiated). A red eye belongs to one system (single typical). Fever, cough and breathlessness together span several systems. And some visits aren't about a complaint at all: screening and prevention.</p>
<p>For every presentation you will learn the same four things: what causes it, what to ask and examine, which tests to order, and what to do first.</p>`,
"w1-pccm":`<p>A doctor's job looks like a checklist: take a history, examine, order tests, make a list of possible causes, and plan treatment. The last item on the list is what makes it medicine: do it all with the patient at the centre.</p>
<p>First you deal with the disease. Is the patient stable? Is the airway open, are they breathing, is the blood moving? Then you take a history in a set order, from who the patient is and why they came, through their past illnesses, medicines, family and social life, to a head-to-toe review of systems.</p>
<p>To list possible causes, you run through VITAMIN C&amp;D so you don't skip a whole category (blood vessels, infection, trauma, autoimmune, metabolic, caused by treatment, cancer, congenital, degenerative).</p>
<p>But the patient has an illness, not just a disease: their own experience of being sick. Ask about their feelings, their ideas about what's wrong, how it affects their life, and what they hope you'll do (FIFE).</p>
<p>And they live in a context. Family, job and money are close to them and can change; culture, community and society are further out and mostly can't. Mr. JS's diabetes was diagnosed correctly, but because he couldn't afford insulin, his story ended in amputations. That is why context is part of the job.</p>`,
"w1-dx":`<p>Tests should answer a question, and the question comes from your list of possible causes. So you build the differential first, using clues from the history and exam: a fever and sore throat point to infection; a strange skin lesion without fever points to a tumour.</p>
<p>Your toolkit has two halves. The lab (biochemistry, microbiology, hematology and pathology) studies fluids, cells and tissue. Imaging (X-ray, ultrasound, CT, MRI, nuclear medicine) looks inside the body. Each costs money and some carry risk.</p>
<p>Choosing Wisely Canada estimates that up to 30% of tests and treatments in Canada are unnecessary. The rules for students: start with the least invasive option, and only order a test if the result would change what you do. A healthy 21-year-old having a small operation needs no pre-op tests.</p>
<p>Why not test "just in case"? Because if a disease is very unlikely to begin with, most positive results will be false alarms, which lead to worry and more tests. Before you order, ask how likely the disease is and how the result would change your plan.</p>
<p>When you do order, be organised: pick the right sample, the right container and labels, talk to the lab, read the result and say if it's urgent. For a lump, a thin needle (fine needle aspiration) is usually the first step before cutting anything out.</p>`,
"w1-bps":`<p>People get sick for biological reasons (genes, infection, injury), psychological reasons (personality, how they cope with stress) and social reasons (money, housing, work, support). The biopsychosocial model says you need all three to understand a patient.</p>
<p>To organise a complicated story, use the 4Ps. Predisposing factors made the person vulnerable in the first place (why me?). Precipitating factors triggered this episode (why now?). Perpetuating factors keep it going (why won't it get better?). Protective factors are the strengths you can build on.</p>
<p>Cross the 4Ps with biological, psychological and social and you get a 12-box grid. Ms. AB's family history of depression is predisposing and biological; her break-up is precipitating and social; her poor response to medication is perpetuating; her insight and supportive grandparents are protective.</p>
<p>Finally, ask what the illness does to daily life. Basic activities of daily living are looking after your own body: walking, eating, dressing, washing, toileting. Instrumental ones let you live on your own: shopping, cooking, money, transport, medications. Losing them tells you whether someone can safely go home.</p>`,
"w1-mgmt":`<p>"First do no harm" is old advice, and medicine needed it: bloodletting and lobotomy were once standard treatments. Real treatment isn't harm-free, so the modern habit is to weigh the likely benefit against the likely harm for this particular patient.</p>
<p>To do that you need the right diagnosis, an idea of what would happen without treatment, a good understanding of the patient, knowledge of the options, and honest communication. Treatment doesn't always mean a drug: talking, psychotherapy, physiotherapy and surgery are therapies too.</p>
<p>The WHO gives six steps for prescribing: define the problem, decide what you're trying to achieve (cure, relieve symptoms or prevent), pick a standard treatment and check it suits this patient, start it, explain it, and monitor whether to continue, change or stop.</p>
<p>A management plan has the same shape: the problem, the goal, how you'll get there, and when you'll check back, both to see if it's working and to catch side effects.</p>
<p>Evidence helps you choose, and systematic reviews sit at the top of the pyramid. But many trials leave out children, older people and women, so ask whether your patient looks like the people studied. And remember the most important person in the room is the patient.</p>`,
"w1-pophealth":`<p>A century ago Canadians died of pneumonia, tuberculosis and infant illness. Today they die mostly of cancer and heart disease. This shift, from infections in the young to chronic disease in the old, happens to every country as it develops, and it's called the epidemiological transition.</p>
<p>Chronic diseases share causes: smoking, alcohol, poor diet and inactivity lead to high blood pressure, high cholesterol, obesity and pre-diabetes, which lead to heart disease, stroke, diabetes and cancer. You can step in at any point: stop risk factors forming (primordial), treat them before disease starts (primary), catch disease early (secondary), or limit damage once it's established (tertiary).</p>
<p>Geoffrey Rose pointed out two ways to prevent disease. You can find the few people at highest risk and treat them, or you can nudge the whole population's risk down a little. The second prevents far more disease overall, but each person gains very little, which is the prevention paradox. A 5 mmHg drop in everyone's blood pressure cuts stroke deaths by about 14%.</p>
<p>Behind all of this sit the social determinants of health: the conditions where people are born, grow, live, work and age. About half of what makes Canadians sick comes from income, education, housing, food and exclusion, not from biology or health care.</p>
<p>Health equity means removing differences between groups that are avoidable and unfair. For Indigenous peoples the deepest roots are colonialism, racism and loss of self-determination. Doctors are expected to understand this and to advocate for patients and for better policy.</p>`,
"w1-culture":`<p>Culture is the shared knowledge, beliefs and values of a group. Like an iceberg, the visible parts (food, dress, holidays) are small; the values and beliefs underneath shape how people experience illness and what they expect from you.</p>
<p>Cultural competence is the skill of working well with people from other cultures. Cultural safety goes further: creating a space that is spiritually, socially and physically safe, where identity is respected and power differences are acknowledged. Cultural humility is the lifelong habit of questioning your own assumptions, knowing you'll never fully master someone else's culture.</p>
<p>Everyone has implicit biases: quick, unconscious associations about groups. You can uncover yours through reflection and tests like the IAT. But bias isn't only individual; structures and policies also disadvantage people, and some discrimination is deliberate.</p>
<p>Why does this matter clinically? Without it you risk miscommunication, wrong diagnoses, patients not taking medicine, poor consent and lost trust. Equity means giving people what they need, not the same thing for everyone.</p>
<p>Refugees are people who fled persecution. In Canada some are chosen abroad and supported by government or private sponsors; others claim protection after arriving. They are often healthy but may carry infections, untreated chronic disease and trauma. Use professional interpreters, make care feel safe, and know your local resources.</p>`,
"w1-ethics":`<p>Ethics is careful, reasoned thinking about what we ought to do. It's different from morals, which are personal gut feelings. It also separates facts (what is) from values (what should be): knowing opt-out donation works doesn't by itself prove every country should adopt it.</p>
<p>Most of our decisions are quick and intuitive, and that's fine for routine choices. Hard cases need slow, deliberate reasoning, and medicine builds protocols so common decisions are made consistently.</p>
<p>Different theories give different lenses. Utilitarianism asks what produces the most good. Deontology asks what our duty is, whatever the outcome (no lying). Principlism balances four principles: respect autonomy, do good, avoid harm, be fair. Casuistry reasons from similar past cases; virtue ethics asks what a good doctor would do; feminist ethics reminds us people live in relationships; narrative ethics learns from stories.</p>
<p>Doctors also relate to patients in different ways: as a technical expert who just gives facts, a counsellor who helps patients work out what they value, a teacher who argues for the better choice, or a guardian who decides for them.</p>
<p>When a real dilemma comes up, a six-step framework helps: gather the facts and values, define the conflict, explain why it exists, weigh the options, decide, then act and review.</p>`,
"w1-history":`<p>What doctors believe depends on when and where they live. The famous painting The Doctor (1891) was praised as the ideal doctor, then used in 1949 to fight public health care in the US, then used in 1998 to celebrate Britain's NHS. Same picture, three meanings.</p>
<p>For about 2000 years, Western doctors explained disease with the four humours: blood, yellow bile, black bile and phlegm. Health was balance; sickness was imbalance. Hippocrates made medicine about natural causes and careful observation rather than gods and magic, and set the model of the doctor who diagnoses and treats.</p>
<p>Galen built on him with anatomy and physiology, got many things right (urine is made in the kidneys, arteries carry blood) and some badly wrong (routine bloodletting). In the Middle Ages, Arabic scholars like Avicenna kept this knowledge alive, universities began, and the urine flask became the symbol of the physician.</p>
<p>In the 1860s and 1870s, Pasteur, Lister and Koch showed that germs cause disease. That created the biomedical model: find the specific cause, prove it with a lab test, kill it with a specific treatment.</p>
<p>William Osler reminded doctors to care for the patient, not just the disease, and to keep calm under pressure, an idea he called equanimity. It's the same message as this week's patient-centred method.</p>`
});

// Week 2 · plain-English primers
Object.assign(BK.story,{
"w2-biochem":`<p>A five-week-old baby arrives screaming and seizing, and a CT of his brain shows large damaged areas. Hundreds of genetic diseases can look exactly like this, but many have their own simple treatment, so the team needs the exact cause fast.</p>
<p>They sequence his whole genome overnight. By the next morning they find one extra letter in a gene that builds a thiamine transporter, a protein that carries vitamin B1 into brain cells. That single extra letter shifts how the rest of the gene is read, so the protein is cut short and useless. He gets high-dose biotin and thiamine, and his seizures stop the same day.</p>
<p>To follow that story you need the building blocks. Cells are made of small molecules (amino acids, sugars, fatty acids, glycerol, nucleotides) that link into four big families: proteins, carbohydrates, lipids and nucleic acids.</p>
<p>Sugars are quick fuel, and long chains of them store fuel or give structure. Fats store energy, build membranes and act as signals. DNA and RNA store and carry the recipe, three letters at a time, for every protein.</p>
<p>Proteins do almost everything else: they hold cells in shape, carry things across membranes, act as hormones and antibodies, and, as enzymes, speed up reactions by lowering the energy barrier. Add more substrate and an enzyme works faster, until every enzyme is busy.</p>`,
"w2-homeo":`<p>Your body keeps its inside steady while the outside changes: temperature, salt, water and sugar stay within tight limits. That steady state is homeostasis, and it works like a thermostat that keeps adjusting.</p>
<p>"Inside" means blood, the fluid between cells and the cells themselves. Surprisingly, the inside of your gut, airways and bladder counts as "outside", because each is open to the world.</p>
<p>The cell membrane is the gatekeeper. Fat-soluble things like oxygen, carbon dioxide and steroids slip straight through. Charged or bulky things like sodium, potassium and glucose need protein channels or carriers.</p>
<p>Some movement is free, going downhill from high to low concentration (diffusion). It is faster when the difference is big, the molecule small and fat-soluble, and the surface wide; emphysema slows it by destroying surface area. Other movement costs energy: the sodium-potassium pump spends ATP, and other carriers borrow the sodium gradient it makes to pull glucose in.</p>
<p>Water follows solute (osmosis). Outside cells is salty with sodium and chloride; inside is rich in potassium. When these balances break, disease follows.</p>`,
"w2-epith":`<p>Every cell is shaped for its job. A liver cell is packed with protein-making machinery; a gut cell has a fuzzy brush of microvilli to absorb food; an airway cell has beating cilia to sweep mucus.</p>
<p>To see this, tissue is sliced and stained: hematoxylin turns nuclei blue and eosin turns the rest pink. That H&amp;E slide is what you will look at all year.</p>
<p>Epithelium is the body's lining: skin, gut, ducts, vessels. Its cells sit on a thin basement layer, have no blood vessels of their own, and have a top and a bottom side. They are stitched together by four junctions, top to bottom: tight junctions seal the gap, adherens junctions and desmosomes hold cells together, and gap junctions let them talk.</p>
<p>Epithelia are named by two things: how many layers (simple or stratified) and the shape of the top cells (flat, cube or column). Flat single layers let things pass (lung air sacs, vessels); thick layered sheets protect (skin).</p>`,
"w2-ct":`<p>Connective tissue is the body's glue and packing material. It is mostly stuff outside cells: tough collagen fibres, stretchy elastic fibres and a watery gel, all made by fibroblasts.</p>
<p>Collagen is built in steps, and one step needs vitamin C. Without it collagen is weak, which is why scurvy makes gums bleed and wounds fail to heal. Faulty collagen processing gives stretchy skin and loose joints (Ehlers-Danlos), and faulty fibrillin in elastic fibres gives Marfan syndrome.</p>
<p>How the fibres are arranged decides what the tissue does. Loose tissue under linings carries vessels and nerves. Dense tissue with fibres in all directions (the dermis) resists pulls from any side. Dense tissue with fibres all lined up (tendons, ligaments) is very strong in one direction but has few cells, so a torn ligament heals poorly.</p>
<p>Fat is connective tissue too. White fat stores energy in one big droplet per cell. Brown fat, mostly in babies, has many small droplets and lots of mitochondria and burns fuel to make heat.</p>`,
"w2-bone":`<p>Cartilage is firm, rubbery tissue with no blood supply. Its cells sit in little holes in the matrix and get nutrients by slow seepage, so damaged joint cartilage barely repairs itself.</p>
<p>There are three kinds: smooth hyaline cartilage in joints, ribs and growth plates; bendy elastic cartilage in the ear and epiglottis; and tough fibrocartilage in the discs between vertebrae.</p>
<p>Bone is matrix hardened with mineral. Solid outer bone is built from cylinders called osteons, each around a central canal carrying vessels. Inside, spongy bone is a lattice of struts with marrow between them.</p>
<p>Three cells run bone. Osteoblasts lay down new matrix. Some get trapped and become osteocytes, which sense load and talk to each other through tiny channels. Osteoclasts are giant cells that dissolve bone. Bone is constantly torn down and rebuilt, and health depends on keeping those two in balance.</p>`,
"w2-muscle":`<p>A hockey player tears his hamstring. To understand what tore, you need the three kinds of muscle.</p>
<p>Skeletal muscle moves your bones on command. Its cells are huge, with many nuclei at the edge, and they look striped under the microscope. Heart muscle is also striped, but its cells branch, have one central nucleus, and are joined end to end by special junctions so the whole heart beats together. Smooth muscle, in gut and vessel walls, has no stripes and works without your control.</p>
<p>The stripes come from overlapping filaments: thick myosin and thin actin, lined up in repeating units called sarcomeres. When a muscle contracts, the filaments slide past each other, so the light bands narrow while the dark bands keep their length.</p>
<p>The signal to contract must reach deep inside each fibre at once. Tubes from the surface (T-tubules) carry it inward to calcium stores. In the heart, gap junctions in the intercalated discs pass the signal cell to cell; smooth muscle uses little pits called caveolae instead of T-tubules.</p>`,
"w2-nerve":`<p>Another hit into the boards: this time a teenage hockey player has pain shooting down the back of his leg, a tingling foot and a weak leg. Nothing is broken; his sciatic nerve is probably being squeezed. Why pain, tingling and weakness together? Because that nerve carries both sensory and motor fibres.</p>
<p>A nerve is a cable of many fibres, wrapped in layers like muscle. Each fibre is the long axon of a neuron. The cell body makes everything the axon needs, using stacks of rough ER called Nissl bodies, and ships it down the axon on microtubules. Neurons never divide.</p>
<p>Fast axons are insulated with myelin, made by wrapping a support cell's membrane round and round the axon. In nerves outside the brain, each Schwann cell wraps a short stretch of one axon. In the brain and spinal cord, one oligodendrocyte wraps stretches of dozens of axons. The bare gaps between wraps, the nodes of Ranvier, let the signal leap ahead. Lose central myelin and you get multiple sclerosis.</p>
<p>The brain has other helpers: astrocytes support neurons and keep the blood-brain barrier, microglia eat debris after injury, and ependymal cells line the fluid spaces and move cerebrospinal fluid.</p>
<p>If a peripheral nerve is cut, the far end dies back, Schwann cells multiply and clear the old myelin, and they form a guiding tube that a new sprout follows back to the muscle. The brain and spinal cord can't do this, which is why central damage is usually permanent.</p>`,
"w2-cc1":`<p>Every movement and feeling relies on messages travelling along nerve cells: from brain to body to move, and from body to brain to sense. These are different neurons, and each sends its signal only one way.</p>
<p>The signal is an action potential, a brief flip of the charge across the membrane. Once one patch of axon flips positive inside, that positive charge spreads to the negative patch just ahead and flips it too. The wave moves on.</p>
<p>Why doesn't it run backwards? The patch it just left is temporarily locked: its sodium channels are switched off and extra potassium channels are open, so it can't fire again straight away.</p>
<p>Myelin makes this faster. Under the insulating wraps, the charge spreads quickly, and the signal only has to be rebuilt at the bare gaps, so it jumps from gap to gap. Babies are still building myelin until about age two, and people who lose myelin get weak or numb because the signal slows or fails.</p>`,
"w2-cc2":`<p>"I feel weak and tired" can come from a stroke, a spinal cord injury, a disease of motor neurons, damaged myelin, a problem where nerve meets muscle (myasthenia gravis), poisoning, or the muscle itself (muscular dystrophy). This module follows the very end of that chain: how a nerve signal makes a muscle cell shorten.</p>
<p>A muscle cell is packed with myofibrils, and each myofibril is a chain of sarcomeres. Inside, thin filaments of actin are guarded by tropomyosin and troponin, and thick filaments of myosin have heads that can grab actin and burn ATP.</p>
<p>When the nerve releases its transmitter, an electrical signal runs over the muscle cell and down the T-tubules into the cell. A sensor there opens calcium channels in the sarcoplasmic reticulum, calcium floods out and binds troponin, and the guarded sites on actin are uncovered.</p>
<p>Myosin heads grab, pivot and pull the thin filaments toward the middle. The filaments don't shrink; they slide, and with up to 100,000 sarcomeres in a row the whole muscle shortens.</p>
<p>To relax, a pump pulls calcium back into storage, troponin lets go, and the heads release. Every one of these steps is a place where disease or a drug can interfere.</p>`,
"w2-anat":`<p>Anatomy has its own precise language so that everyone describes the body the same way, whatever position the patient is in.</p>
<p>Everything is described from the anatomical position: standing, facing you, arms by the sides, palms forward. Lying face up is supine; face down is prone.</p>
<p>Three planes cut the body: coronal (front from back), sagittal (left from right, with the median plane right down the middle) and transverse or axial (top from bottom). CT and MRI slices are usually axial, and you view them as if standing at the patient's feet, so the patient's right is on your left.</p>
<p>Relationship words come in pairs: superior and inferior, anterior and posterior, medial and lateral, proximal and distal, superficial and deep. Laterality words say which side: one side, both sides, the same side or the opposite side. Movements come in pairs too, such as flexion and extension, abduction and adduction, or supination (palm up) and pronation (palm down).</p>
<p>Finally, surface landmarks let you find things by touch: the jugular notch and sternal angle on the chest, the costal margin under the ribs, the umbilicus and the hip bone's front point (ASIS). Note that "arm" means shoulder to elbow and "leg" means knee to ankle.</p>`,
"w2-systems":`<p>There are two ways to map the body. By region: head, chest, abdomen, pelvis and limbs. By system: nine teams of organs that each do one big job.</p>
<p>The heart and vessels deliver oxygen, nutrients and hormones and collect waste. The lungs bring oxygen in and push carbon dioxide out. The lymphatic system collects fluid that leaks from capillaries, filters it through lymph nodes and returns it to the blood, and it is where immune cells are made and kept.</p>
<p>The digestive system breaks food into pieces small enough to absorb. The urinary system filters the blood, and also controls blood pressure, salts and acidity. The reproductive system makes eggs and sperm and, in females, supports a pregnancy. The endocrine system controls the others by hormones.</p>
<p>Muscles and bones hold you up, move you and protect your organs. The nervous system senses, decides and acts: the brain and spinal cord in the middle, and nerves running out to skin, muscles and organs, with voluntary and automatic (autonomic) branches.</p>
<p>To say where something is in the abdomen, doctors split it into four quadrants through the belly button, or nine regions with two vertical and two horizontal lines. The liver and gallbladder sit upper right, the stomach and spleen upper left, the appendix lower right.</p>`,
"w2-imaging":`<p>Four tools let us look inside the body, and each makes its picture differently.</p>
<p>An X-ray is a shadow picture. X-rays pass through air easily (black), are partly stopped by soft tissue (grey) and blocked by bone and metal (white). It is a flat picture of a 3-D body, so things overlap, and you need two views at right angles. X-rays are ionizing radiation, a small but real risk.</p>
<p>CT spins an X-ray beam around the patient and a computer builds thin slices, so nothing overlaps and small fractures and lesions show up. The price is a much bigger radiation dose, so it is avoided in pregnancy.</p>
<p>MRI uses a strong magnet and radio waves, with no radiation. It gives the most detail, and the settings can make fat or fluid bright: T2 images light up fluid, and so injured tissue. But it is the most expensive, takes 30 to 60 minutes, and can be dangerous with pacemakers or metal implants.</p>
<p>Ultrasound bounces sound off tissues: dense tissue echoes back bright, fluid stays black. It is cheap, safe and portable. Each tool has a viewing rule: X-rays and CT are viewed as if facing the patient or looking up from the feet, and on ultrasound the top of the screen is nearest the probe.</p>`,
"w2-ebm":`<p>Evidence-based medicine means making decisions by combining three things: the best research, your own clinical experience, and what the patient wants and values. The term was coined in 1991 by a Canadian physician, Gordon Guyatt.</p>
<p>It follows five steps. Ask a clear question, Acquire the evidence, Appraise how trustworthy it is, Apply it to this patient, and Assess how well you did. To ask well, break the question into PICO: who the patient is, what you might do, what you compare it with, and what outcome you care about.</p>
<p>Not all evidence is equal. A pyramid ranks it: guidelines and systematic reviews at the top, then randomized trials, then studies that just observe people, then single case reports and opinions, with animal and lab studies at the bottom. Higher means more rigorous but also scarcer.</p>
<p>To find it, use tools like DynaMed at the bedside, Cochrane for reviews and PubMed for articles, and build searches with AND, OR and NOT. To judge it, ask whether the study really measured what it claimed, whether it applies to your patient, and whether bias (who was chosen, who dropped out, what else changed) could explain the result.</p>
<p>The module also asks whose knowledge counts. Research has been done mostly by and about some groups, leaving gaps (for example in women's and Black patients' health) and dismissing Indigenous knowledge. Tools like an antiracism appraisal checklist and the idea of Two-Eyed Seeing, holding Indigenous and Western knowledge together, help fill those gaps.</p>`
});

// Week 3 · plain-English primers
Object.assign(BK.story,{
"w3-nurture":`<p>A child's development is built from two ingredients: what they inherit (nature) and what they experience (nurture). About a quarter of brain development has already happened at birth, and the first three years are the busiest building period. Circuits that get used grow stronger; circuits that don't get used are pruned away.</p>
<p>When a child is slower than expected to reach a milestone, that is a developmental delay. If the slowness is in two or more areas at once (movement, hands, language, thinking, social skills), it is called global developmental delay.</p>
<p>Babies also develop socially. Parents bond with their baby; the baby gradually attaches to them. Around 7 months a baby starts to fear strangers and cry when the parent leaves, which is a healthy sign of attachment. A few months later the baby attaches to other familiar people too.</p>
<p>Family doctors watch development at every well-baby visit using the Rourke Baby Record; this ongoing watching is called surveillance. When a child is at higher risk, the parent fills in a checklist such as the Nipissing (Looksee) or the ASQ-3; this is screening. Neither tool makes a diagnosis; they decide who needs a closer look.</p>
<p>Babies born early are measured against their due date, not their birthday: subtract the weeks they were early, until age 2. Vaccines, however, are given by the real birthday.</p>
<p>If you suspect a delay, two things happen at once: work out the cause (history, exam, hearing and vision, a genetic microarray) and start early intervention right away, without waiting for a diagnosis.</p>`,
"w3-milestones":`<p>Milestones are the skills children pick up in a predictable order: smiling, sitting, crawling, walking, talking. There are many lists with slightly different ages, so the trick is to learn the big ones and the latest age by which each should appear.</p>
<p>What matters most is the path over time. A child who keeps gaining skills, even a bit slowly, is very different from one who stalls or loses skills. How a child moves matters too: stiffness, floppiness or using one side more than the other needs a closer look.</p>
<p>Red flags are the "by now, definitely" points: sitting by 9 months, standing and pointing by 15 months, walking and first words by 18 months, two-word phrases by 2 years. Losing a skill at any age is always a red flag, and so is choosing one hand before age 2.</p>
<p>To put a number on development, you estimate the developmental age (the age that matches what the child can do) and divide by the real age. This developmental quotient should be above 0.7. A premature baby is divided by the corrected age instead.</p>
<p>The ASQ-3 is a parent questionnaire scored 10, 5 or 0 per item. Low scores in an area land in the black zone (refer), borderline scores in the grey zone (give activities and watch). George, at 16 months, scored like a 9-month-old with four black areas: that is global developmental delay, and he needs referral.</p>
<p>A positive screen leads on to a diagnosis such as intellectual disability, a speech-language disorder, hearing loss, cerebral palsy, autism, neglect or fetal alcohol spectrum disorder. Any child with a speech delay gets a hearing test.</p>`,
"w3-genetics":`<p>Genetic disease is common: about half of miscarriages have a chromosome problem, and 3% of babies are born with a congenital anomaly. Medical geneticists and genetic counsellors work together to diagnose these conditions and explain them to families.</p>
<p>There are a few ways genes cause disease. A whole chromosome can be extra or missing (as in Down syndrome). One gene can carry a harmful change and be passed down in dominant, recessive or X-linked patterns. Many genes plus environment can add up (multifactorial). And some patterns break the usual rules, such as mitochondrial or triplet-repeat disorders.</p>
<p>You should think of a genetic cause when a child has developmental delay with unusual features or birth defects, when a condition runs in the family, when a couple has repeated miscarriages (one parent may carry a rearranged chromosome), or when the parents are related (recessive conditions become more likely). Some groups carry certain conditions more often because of a founder effect.</p>
<p>Genes don't map neatly onto diseases. Different changes in the same gene can cause quite different diseases (allelic heterogeneity), and changes in different genes can cause the same disease (locus heterogeneity).</p>
<p>Even people with the very same change can differ. Some never show the condition at all (incomplete penetrance); others show it mildly or severely (variable expressivity). In triplet-repeat disorders the repeat can grow from parent to child, so the disease starts earlier in each generation (anticipation).</p>`,
"w3-pedigree":`<p>A family history is the cheapest genetic test there is. You ask about three generations: miscarriages, birth defects, developmental problems, early cancers, early heart disease or sudden deaths, babies who died, whether the parents are related, and where each side of the family comes from.</p>
<p>A pedigree turns that history into a diagram with standard symbols. Squares are males, circles are females, diamonds are unknown sex. Shaded means affected; a slash means deceased; a small triangle is a miscarriage. A double line between partners means they are related by blood.</p>
<p>Two arrows look similar but mean different things. The consultand is whoever came asking for advice, who may be perfectly well. The proband is the affected person who brought the family to medical attention.</p>
<p>Once drawn, the pedigree often shows how the condition is passed on. If it appears in every generation and a father can pass it to a son, it is likely autosomal dominant. If it suddenly appears in several brothers and sisters of unaffected (often related) parents, it is likely autosomal recessive. If almost only males are affected and they are linked through healthy women, think X-linked.</p>`,
"w3-screening":`<p>Screening is not diagnosis. A screening test looks at many healthy-seeming people to find the few at higher risk, who then get a proper diagnostic test. A good screening target is serious, has a silent early phase, and can be treated; the test must be cheap, acceptable and reliable.</p>
<p>Newborn screening started with PKU, where a blocked enzyme lets phenylalanine build up and damage the brain. Caught at birth, a special diet prevents the damage. Today every Ontario baby gets a heel-prick blood spot for over 28 metabolic disorders plus endocrine disease, sickle cell disease, cystic fibrosis and severe immune deficiency, along with checks for heart disease and hearing.</p>
<p>Carrier screening is offered according to ancestry: cystic fibrosis for people of European descent, thalassemia and sickle cell for those with small red cells or high-risk ancestry, and Tay-Sachs for Ashkenazi Jewish and some French-Canadian families.</p>
<p>Before pregnancy, folic acid prevents neural tube defects, and the family history decides who needs genetic counselling. In pregnancy, everyone is offered screening. The first-trimester screen combines a neck-fold ultrasound with blood markers. The second-trimester anatomy scan looks for structural problems. NIPT reads placental DNA in the mother's blood and is very accurate, but in Ontario it is funded only for higher-risk pregnancies.</p>
<p>A screening result is a probability. To know for sure you need fetal cells: chorionic villus sampling at 11 to 13 weeks or amniocentesis from 15 weeks. Both carry a small miscarriage risk. And whatever the tests show, every pregnancy has a 2 to 3% baseline chance of a congenital anomaly.</p>`,
"w3-testing":`<p>Think of the genome as a library. Cytogenetic tests look at the bookshelves and books (whole chromosomes); molecular tests read the pages and letters (the DNA itself). Choosing a test means choosing how closely you need to look.</p>
<p>Chromosome problems come in two kinds. Numerical problems, like an extra chromosome 21, come from chromosomes failing to separate when eggs or sperm are made. Structural problems are pieces lost, gained or swapped. Down syndrome has three causes: a free extra 21 (most cases), an extra 21 stuck onto another chromosome (a Robertsonian translocation, which may be inherited from a healthy carrier parent), or a mix of normal and trisomic cells (mosaicism).</p>
<p>A karyotype photographs all the chromosomes and shows big changes and rearrangements. FISH lights up one specific spot with a fluorescent probe, so it only finds what you already suspect, such as the 22q11.2 deletion. A microarray scans the whole genome for small missing or extra pieces and is the first test for a child with developmental delay.</p>
<p>When speed matters, QF-PCR counts chromosomes 13, 18, 21, X and Y in about two days. It can't show structure, so a karyotype follows to check for a translocation.</p>
<p>For a single-gene disease, sequencing reads the DNA letter by letter in one gene, a panel of genes, or all coding regions (the exome). Results are reported on a five-step scale from pathogenic to benign, and a variant of uncertain significance often needs the parents tested. A negative result doesn't always rule a condition out.</p>`,
"w3-nutrition":`<p>Nutrients do three jobs: give energy, build the body, and run its chemistry. The big three (carbohydrate, protein and fat) supply energy: 4, 4 and 9 kilocalories per gram. Alcohol has 7 but isn't a nutrient.</p>
<p>Vitamins and minerals are needed in tiny amounts and give no energy; they are the helpers that make enzymes work. Vitamins split into water-soluble (C and the B group) and fat-soluble (A, D, E and K). Missing one causes a classic disease: no vitamin C gives scurvy, no vitamin D gives rickets.</p>
<p>How much is enough? Experts first find the amount that covers half of healthy people (the EAR), then add a safety margin of two standard deviations to cover almost everyone (the RDA). If the data are thin they set an adequate intake instead, and an upper limit marks where too much becomes harmful.</p>
<p>Canada's 2019 Food Guide dropped food groups and serving counts. It simply says: lots of vegetables, fruit, whole grains and protein (more often from plants), water to drink, fewer processed foods, read labels. Cost, time, access and know-how can all stand in the way, so ask about them.</p>`,
"w3-feeding":`<p>Breast milk is the standard: exclusively for the first 6 months and alongside food up to 2 years. But fed is best; if breastfeeding isn't enough, formula is fine. Doctors help most by encouraging skin-to-skin contact and early feeding at birth, watching a feed, and following up after discharge.</p>
<p>Breast milk is short on two things. Every breastfed baby needs a vitamin D supplement to prevent rickets. And babies use up the iron they got from their mother by about 6 months, so iron-rich foods must start then; premature babies need iron drops sooner. Honey is off the menu until 12 months because of botulism.</p>
<p>Formula comes ready-to-feed, as a concentrate or as powder. Mixing it wrong can starve, dehydrate or unbalance a baby's salts, so the first question for a formula-fed baby who isn't gaining is "show me how you make it." Most babies don't need special formulas.</p>
<p>Growth is judged on WHO charts, which use breastfed babies as the norm. Plot premature babies at their corrected age until 2, and look at the trend, not one dot. Babies lose a little weight after birth, regain it by two weeks, double their weight by 4 to 5 months and triple it by a year.</p>
<p>Solids start around 6 months, once the baby sits with support, holds the head well and shows interest. Toddlers often seem picky because their growth slows; if they are growing well, reassure the parents: parents choose what is offered, the child chooses how much.</p>`,
"w3-deficiency":`<p>When an infant isn't growing, the commonest reason is simply not getting enough in. The history sorts the other causes: the body needs more (heart, lung or thyroid problems), loses or can't absorb nutrients (cystic fibrosis, milk protein allergy), or is built to be smaller (genetic syndromes, prematurity).</p>
<p>Measuring well is half the job: naked on the same scale, lying length under 2, and the right chart. A child who is thin for their length is more worrying than one who is small all over but growing steadily. Weight drops first (wasting, reversible); if poor nutrition lasts, height falls too (stunting, permanent).</p>
<p>Samuel, a breastfed baby, gained poorly with mucousy stools and anal fissures. His likely problem was an allergy to cow's milk protein passing through breast milk. His mother cut out dairy (with a calcium supplement) and kept breastfeeding, and he caught up.</p>
<p>At 9 months he slipped again. His iron stores from birth had run out, breast milk has little iron, he was growing fast, and he got little sunlight-made vitamin D. Bloodwork showed iron deficiency anemia and vitamin D deficiency. Iron drops and vitamin D fixed both.</p>
<p>Each micronutrient has a recognizable picture: iron gives small pale red cells, vitamin D gives rickets with soft skull and bowed legs, vitamin A gives night blindness, vitamin C gives scurvy, folate and B12 give large red cells (and B12 also nerve damage). The setting often names the culprit: goat milk lacks folate, a breastfed newborn who bleeds lacks vitamin K, and cystic fibrosis loses the fat-soluble vitamins.</p>`
});

// Week 4 · plain-English primers
Object.assign(BK.story,{
"w4-school":`<p>Between about 6 and 12 years, children are in the "school-age" stretch: the tantrums of the preschool years are mostly over and the push-back of adolescence hasn't started. Their main job is to become competent: at school, with friends and at following rules.</p>
<p>How children think changes a lot in this period. Piaget described stages. A preschooler thinks in pictures and from their own point of view, and is easily fooled by how things look (a tall glass seems to hold more than a wide one). Around age 7 children start to reason logically about real, concrete things: they understand that pouring water into a different glass doesn't change the amount. Abstract thinking comes later, near adolescence.</p>
<p>This matters when you explain illness. A young child may believe they got sick because they were bad, so it helps to say plainly that it isn't their fault.</p>
<p>School gets harder each year. Around grades 3 and 4 children stop learning to read and start reading to learn, which is when reading problems often show. Some children are clumsy enough that it affects everyday life (developmental coordination disorder), and therapists and school accommodations can help.</p>
<p>Before school starts, doctors and families think about readiness: can the child hear and see, sit and attend, separate from parents, get along with others and handle early learning? If not, there are options, from smaller groups to extra support.</p>`,
"w4-adhd":`<p>ADHD (attention-deficit/hyperactivity disorder) is a brain-development condition. Children with it have much more trouble paying attention, or sitting still and waiting their turn, than other children their age.</p>
<p>Lots of children are distractible or busy, so a diagnosis needs more than that. The problems must have lasted over six months, started before age 12, show up in at least two places (like home and school) and, above all, get in the way of the child's life: learning, friendships, family.</p>
<p>There is no blood test or scan. Doctors take a careful history from parents, the child and teachers, and use rating scales. They also check for things that can look like ADHD, such as poor sleep, hearing or vision problems, anxiety, learning disorders or trauma.</p>
<p>ADHD is common (about 5 to 9% of children) and strongly inherited; it is not caused by bad parenting. Treatment combines education for the family, parenting strategies, help at school and, often, medication, which works for most children.</p>`,
"w4-socped":`<p>Health is shaped by much more than genes and doctor visits. The social determinants of health are the conditions people are born into and live in: income, housing, education, work, support, culture, racism and access to care.</p>
<p>Health Canada lists twelve of them. None is simply good or bad: living far from a city is a choice for one family and a barrier for another. And they show patterns, not certainties, so a child from a poor neighbourhood is not doomed to poor health.</p>
<p>The module follows Abby, a girl whose speech is slow to develop. Her story shows how a medical cause (ear infections, hearing), lifestyle factors and living conditions (a grieving family, a grandmother who speaks another language, no affordable daycare) all fit together.</p>
<p>Hard experiences in childhood, such as abuse, neglect or chronic stress, can affect health for decades. Support at the right time can change that path.</p>
<p>Doctors are encouraged to think "upstream": not only treating the problem in front of them, but noticing what causes it and what causes those causes, like lack of childcare or school resources.</p>`,
"w4-periodic":`<p>A well-child visit is a check-up when nothing is wrong. Its goals are to track growth, answer the parents' worries, talk about food and safety, check development and do a physical exam.</p>
<p>In Ontario these visits follow the Rourke Baby Record, a form with one page per age. It reminds the doctor what to ask and advise, such as about 500 mL of milk a day for a preschooler, car seats and helmets, and avoiding cough and cold medicines.</p>
<p>Growth is plotted on WHO growth charts. What matters most is whether a child follows their own curve; crossing lines needs an explanation. After age 10, BMI is the best measure.</p>
<p>Vaccines are given on a set schedule: babies at 2, 4 and 6 months, then at 1 year, 15 and 18 months, 4 years, and in grade 7 at school.</p>
<p>Teen visits add new topics: seeing the teen alone, explaining what stays private, and asking about sex, drugs and mood. Canadian law sets ages at which teens can consent to sexual activity, which doctors need to know.</p>`,
"w4-behav":`<p>Parents often worry about their child's behaviour: endless crying, tantrums, head-banging, refusing to go to school. The first question is always whether the behaviour is normal for the child's stage of development.</p>
<p>If it is normal, the doctor reassures the parents and explains what to expect and how to respond. If it isn't, the doctor looks for a cause by asking detailed questions, checking development, asking about the family and its stresses, and examining the child, because pain can show up as irritability.</p>
<p>Some common examples: colic (long bouts of crying in a healthy baby under 5 months) affects up to 1 in 5 babies and passes; parents mainly need support and breaks. Tantrums are normal between 18 months and 3 years and usually last under five minutes. Breath-holding spells can be linked to low iron.</p>
<p>For older children, refusing to do what is asked may mean the request is too hard for them, and refusing school is often driven by anxiety, bullying or an unrecognized learning problem.</p>
<p>A good plan fits what the family can actually do, and may include parenting programs, therapy referrals, community supports and a follow-up visit.</p>`,
"w4-disab":`<p>Some children develop more slowly than others in several areas at once. In young children this is called early developmental impairment (the older term is global developmental delay). It describes the present, not a fixed future: some children catch up with therapy.</p>
<p>Doctors watch milestones closely. Language is the best early clue to a child's thinking ability, so they ask how a child communicates, not just how many words they say. Losing skills a child already had is always a warning sign.</p>
<p>When a delay is found, the first tests are hearing, vision and often genetic testing. Therapy should start right away, without waiting for a diagnosis: speech therapy, physiotherapy and occupational therapy, often through a children's treatment centre.</p>
<p>A firm diagnosis of intellectual disability or a learning disability usually comes around age 8, from testing by a psychologist. For autism, a toddler screening questionnaire (the M-CHAT) helps decide who needs assessment.</p>
<p>Families need clear, kind news, time to absorb it, follow-up and support across the child's life, including the move to adult care. Doctors should speak to the child directly and not assume they can't make decisions.</p>`,
"w4-adol":`<p>Adolescence is a time of big change in the body, the brain and relationships. Young teens tend to think in black and white; older teens can reason abstractly but may not apply it in the moment; the thinking parts of the brain keep maturing until about 25.</p>
<p>A teen check-up includes the usual history, growth and vaccines, plus a conversation about their life. Doctors use SSHADESS: Strengths, School, Home, Activities, Drugs, Emotions and eating, Sexuality and Safety.</p>
<p>The order is deliberate. Starting with strengths shows the teen they are more than their risks; school comes before home because it is an easier topic.</p>
<p>Doctors explain confidentiality first: what the teen says stays private unless someone under 16 is being abused or someone is at serious risk of harm. They see the teen alone for part of the visit.</p>
<p>Short questionnaires help with specific risks: CRAFFT for substances, PHQ-9 and GAD-7 for mood and anxiety, and SCOFF for eating disorders.</p>
<p>The goal is not to get every secret in one visit but to build trust, so the teen comes back when they need help.</p>`,
"w4-immuno":`<p>The immune system has two arms. The innate arm is always ready: skin, mucus, cells that eat germs (like neutrophils) and blood proteins called complement. It acts within hours but responds the same way every time.</p>
<p>The adaptive arm is made of lymphocytes: T cells and B cells. It takes days to get going but is precise, can respond to millions of different targets, and remembers them, so the next encounter is faster and stronger.</p>
<p>T cells learn in the thymus to ignore the body's own tissues. They recognise germ fragments shown to them on molecules called MHC (HLA). Helper T cells coordinate the response; killer T cells destroy infected cells.</p>
<p>B cells make antibodies. IgM comes first; with help from T cells, B cells switch to IgG, which binds more tightly and leaves memory cells behind. IgG is also the antibody that passes from mother to baby.</p>
<p>This explains why some vaccines work better than others: sugar-coat (polysaccharide) vaccines get little T-cell help and leave no memory, while conjugate vaccines join the sugar to a protein so T cells help and memory forms.</p>`,
"w4-vpd":`<p>Vaccines have changed the world. Polio is nearly gone, diphtheria has almost disappeared from Canada, and measles cases fell from hundreds of thousands a year to a handful.</p>
<p>But some vaccine-preventable diseases are still seen, because some people refuse or delay vaccines, others miss doses, people travel, immunity from some vaccines fades, and more people have weak immune systems and can't be vaccinated.</p>
<p>Measles is the clearest example. It spreads through the air to as many as 18 people from one case. In 2025 Canada had over 5,000 cases and lost its status as a country that had eliminated measles.</p>
<p>Whooping cough is most dangerous for babies under 3 months, so pregnant people are vaccinated every pregnancy to pass antibodies to the baby. RSV can now be prevented in babies by vaccinating the mother or giving the baby antibodies.</p>
<p>Three bacteria that cause meningitis (pneumococcus, meningococcus and Hib) all have a sugar coat, and conjugate vaccines protect against them.</p>`,
"w4-vacc":`<p>A vaccine teaches the immune system to recognise a germ so it can fight it off later. This is active immunity: it takes a couple of weeks to build but lasts. Giving ready-made antibodies (immunoglobulin) is passive immunity: it works at once but fades quickly.</p>
<p>When enough people are immune, a disease can't spread, which protects those who can't be vaccinated. This is herd immunity. The more contagious the disease, the more people must be immune; measles needs at least 95%.</p>
<p>Some vaccines are live but weakened (like MMR and chickenpox). They give strong, long immunity but can cause illness in people with weak immune systems, pregnant people or newborns. Others are not live (like tetanus or hepatitis B): very safe, but they need several doses.</p>
<p>Before a planned risk, like travel, people can be protected ahead of time (pre-exposure prophylaxis). After an exposure, quick action can still prevent disease (post-exposure prophylaxis).</p>
<p>The choice between vaccine and antibodies depends on the person and the timing. For measles, vaccine works if given within 3 days; antibodies are used within 6 days for people who can't have the vaccine, such as young babies, pregnant people and those with weak immune systems.</p>`
});

// Week 1 · glossary
BK.gloss.push(...[
["MCC clinical presentation","A problem listed by the Medical Council of Canada that a new physician must be able to assess and manage: a symptom/sign, test abnormality or diagnosis.",["MCC presentation","clinical presentation"]],
["Medical Council of Canada","Body that sets the clinical presentations and runs the national licensing exams (MCC Part 1 at the end of year 4).",["MCC","MCC Part 1"]],
["Symptom","What the patient perceives as not normal for them (e.g. diarrhea, weight loss).",["symptoms"]],
["Sign","A finding the clinician identifies on physical examination (e.g. a heart murmur).",["signs","clinical sign"]],
["Life-threatening presentation","One that may cause death; serious, over hours to days; act first with the ABCs.",["life threatening"]],
["Acute presentation","Severe, sudden onset, over hours to days (e.g. asthma attack, fracture).",["acute"]],
["Chronic presentation","Persistent and long lasting, developing over months (e.g. diabetes, arthritis).",["chronic"]],
["Undifferentiated presentation","A symptom not specific to one body system, e.g. fatigue or malaise.",["undifferentiated"]],
["Single typical presentation","A symptom specific to one body system, e.g. knee swelling or red eye.",["single typical"]],
["Multisystem presentation","Several symptoms across body systems, from one or more causes.",["multiple problems"]],
["Periodic health encounter","A visit for health advice and screening rather than a complaint; an MCC topic.",["periodic health exam"]],
["ABCs","Airway, Breathing, Circulation: the first checks in an unstable patient.",["airway breathing circulation"]],
["Vital signs","Basic measurements of stability: blood pressure, heart rate, oxygen saturation, temperature (and respiratory rate).",["vitals"]],
["Diagnostic pathway","Stable/vitals → history → physical exam → differential → investigations.",[]],
["Tasks of a physician","History, physical, investigations, differential, treatment plan and follow-up, all done in a patient-centred and socially responsible way.",[]],
["Patient-centred clinical method","Stewart's six-component method: disease and illness, the whole person, common ground, prevention, the relationship, being realistic.",["PCCM","patient-centered clinical method"]],
["Disease","The biomedical abnormality the doctor diagnoses and treats.",[]],
["Illness","The patient's own experience of ill health, often based on self-reported symptoms.",[]],
["FIFE","Feelings, Ideas, Function, Expectations: prompts for exploring the illness experience.",[]],
["Proximal context","Generally modifiable factors that directly shape a patient's illness: family, education, employment, social supports, finances.",[]],
["Distal context","Generally non-modifiable factors that indirectly shape illness: culture, community, faith, ecosystem, society.",[]],
["Finding common ground","Central PCCM component: doctor and patient agree on problems, goals and roles to reach mutual decisions.",["common ground"]],
["Chief complaint","The patient's main concern, in their words.",["CC","chief concern"]],
["History of presenting illness","Detailed account of the current problem: onset, course and associated symptoms.",["HPI"]],
["Past medical history","The patient's previous and ongoing medical conditions.",["PMHx","PMH"]],
["Review of systems","Head-to-toe screening questions by body system.",["RoS","ROS"]],
["Social history","Work, living situation, relationships, smoking, alcohol and drugs.",["SHx"]],
["NKDA","No known drug allergies.",[]],
["Differential diagnosis","The list of possible causes of the patient's symptom(s) or presenting issue.",["DDx","differential"]],
["VITAMIN C&D","Differential template: Vascular, Infection/inflammation, Traumatic/toxic, Autoimmune/allergic, Metabolic/mental, Iatrogenic, Neoplastic, Congenital, Degenerative.",["VITAMIN C and D","VITAMINCD"]],
["Iatrogenic","Caused by a physician or by medical examination or treatment (iatros = physician).",["iatrogenesis"]],
["Zebra","A rare diagnosis; weighed against common causes when ranking a differential.",[]],
["Diagnostic toolkit","The two halves of investigation: lab medicine and pathology, and medical imaging.",[]],
["Biochemistry","Lab section testing organ function, metabolites (sugar, salts), inflammation and tumour markers.",[]],
["Microbiology","Lab section that works up infection: bacteria, viruses, yeast, parasites.",[]],
["Hematology","Lab section for blood cells and clotting.",[]],
["Pathology","Interpretation of cells and tissue to say normal or not and give a diagnosis.",["pathologist"]],
["Surgical pathology","Pathology of tissue specimens.",[]],
["Cytopathology","Pathology of cells (e.g. FNA, Pap test).",["cytology"]],
["Autopsy","Pathological examination of the entire body after death.",["post-mortem"]],
["Diagnostic radiology","Imaging with radiographs, CT, ultrasound, MRI and interventional procedures.",["radiology"]],
["Nuclear medicine","Imaging with radioactive tracers: PET (positron emission) and gamma-ray scans such as bone or thyroid scans.",[]],
["Modality","A specific method or type of imaging used to see the body's structure and function.",["imaging modality"]],
["Interventional radiology","Minimally invasive procedures done under image guidance (biopsy, drains, lines, embolization, thrombectomy).",["IR"]],
["Choosing Wisely Canada","National campaign to reduce unnecessary tests, treatments and procedures.",["Choosing Wisely","CWC"]],
["STARS","Students and Trainees Advocating for Resource Stewardship, the Choosing Wisely student campaign.",[]],
["Pre-test probability","How likely the patient is to have the disease before the test is done.",["pretest probability"]],
["Positive predictive value","Probability that a patient with a positive result actually has the disease.",["PPV"]],
["False positive","A positive test in someone without the disease.",["false positives"]],
["False negative","A negative test in someone who has the disease.",["false negatives"]],
["Fine needle aspiration biopsy","Sampling cells with a fine needle; least invasive first test for many masses.",["FNAB","FNA"]],
["Needle core biopsy","Sampling a core of tissue with a large-bore needle, for deeper lesions.",["core biopsy"]],
["Punch biopsy","Circular tissue sample of a skin lesion; for skin only.",[]],
["Incisional biopsy","Removing part of a lesion for diagnosis.",[]],
["Excisional biopsy","Removing the whole lesion, for diagnosis and/or treatment.",[]],
["Fixative","Chemical that preserves a tissue specimen; the right type must be used.",[]],
["Biopsychosocial model","Understanding health as the combined effect of biological, psychological and social factors (Engel).",["BPS model","biopsychosocial approach"]],
["4P model","Formulation grid of predisposing, precipitating, perpetuating and protective factors, crossed with biological, psychological and social.",["4Ps","four P"]],
["Predisposing factor","A feature that makes a person vulnerable to a problem (why me?).",["predisposing"]],
["Precipitating factor","The event or trigger that started the current problem (why now?).",["precipitating"]],
["Perpetuating factor","A current factor that keeps the problem going or blocks recovery (why does it continue?).",["perpetuating"]],
["Protective factor","A strength that reduces severity and helps prevent recurrence (what can I rely on?).",["protective"]],
["Activities of daily living","Basic self-care skills: ambulating, feeding, dressing, hygiene, continence, toileting.",["ADL","ADLs","basic ADLs"]],
["Instrumental activities of daily living","Complex tasks for living independently: transport, finances, shopping/meals, housework, communication, medications.",["IADL","IADLs"]],
["Therapy","Treatment intended to relieve or heal a disorder (Greek therapeia, healing).",["treatment"]],
["Primum non nocere","'First do no harm'; attributed to Hippocrates, modern usage from Sydenham.",["first do no harm"]],
["Natural history","How a disease would progress without treatment.",[]],
["Prescription drug","A medicine that needs an order from a licensed prescriber.",["prescription"]],
["Non-prescription drug","A medicine bought without a learned intermediary (over the counter).",["OTC","over the counter"]],
["WHO 6-step rational prescribing","Problem, therapeutic objective, treatment choice (standard + suitability), start, inform, monitor.",["rational prescribing"]],
["Therapeutic objective","What treatment aims to do: curative, symptomatic or preventive.",[]],
["Contraindication","A reason a treatment should not be used in a particular patient.",["contraindications"]],
["Evidence pyramid","Ranking of study designs from systematic reviews (top) down to expert opinion.",["hierarchy of evidence"]],
["Systematic review","A study that collects and appraises all studies on a question; top of the evidence pyramid.",[]],
["Randomized controlled trial","A trial in which participants are randomly assigned to treatment or control.",["RCT","RCTs"]],
["Observational study","A study that observes exposures and outcomes without assigning treatment.",[]],
["Epidemiological transition","Shift from infectious to chronic degenerative disease, and from younger to older deaths, as countries develop (Omran 1971).",["epidemiologic transition"]],
["Life expectancy","Average number of years a person is expected to live.",[]],
["Primordial prevention","Preventing risk factors from developing in the first place.",["health promotion"]],
["Primary prevention","Managing risk factors to prevent the onset of disease.",[]],
["Secondary prevention","Early diagnosis and prompt treatment of asymptomatic disease (e.g. screening).",[]],
["Tertiary prevention","Reducing complications and disability once disease is symptomatic.",[]],
["Screening","Testing people without symptoms to find disease early.",[]],
["Incidence","The number of new cases of a disease in a population over a period.",[]],
["Prevalence","The proportion of a population that has a condition at a given time.",[]],
["High-risk strategy","Rose's clinical approach: identify and treat high-risk individuals, truncating the tail of the risk distribution.",[]],
["Population strategy","Rose's public health approach: shift the whole distribution of a risk factor by acting on its determinants.",[]],
["Prevention paradox","A measure that brings large benefits to the community offers little to each participating individual.",[]],
["Chronic disease","Prolonged illness that doesn't resolve on its own and is rarely cured.",["chronic diseases"]],
["Chronic disease continuum","Social determinants → behaviours → chronic conditions → chronic disease → disability and death.",[]],
["Risk","The probability that an action or exposure gives rise to a negative health outcome.",[]],
["Risk factor","An individual characteristic or behaviour that raises the likelihood of a negative health outcome.",["risk factors"]],
["Risk condition","A chronic condition that adds to the risk of disease, disability or death (e.g. obesity, pre-diabetes).",["risk conditions"]],
["Multimorbidity","Two or more chronic conditions in one person, none necessarily central.",[]],
["Comorbidity","Other conditions present alongside an index disease that takes priority.",["comorbidities"]],
["Body mass index","Weight (kg) divided by height (m) squared; ≥30 is obesity in adults.",["BMI"]],
["Hypertension","Persistently high blood pressure; a risk condition for CVD, stroke and kidney disease.",["high blood pressure","HTN"]],
["Metabolic syndrome","Three or more of obesity, high cholesterol, high glucose and high BP; 2–6× risk of heart attack or stroke.",[]],
["Disability-adjusted life year","A measure of disease burden combining years lost to early death and years lived with disability.",["DALY","DALYs"]],
["Social determinants of health","The conditions in which people are born, grow, work, live and age, and the forces and systems shaping them.",["SDH","SDOH"]],
["Health equity","The absence of avoidable or remediable differences in health among groups of people (WHO).",["equity"]],
["Health inequity","An unfair, avoidable health difference linked to social, economic, political or environmental disadvantage.",["health inequities"]],
["Indigenous determinants of health","Reading and Wien's layered model: proximal, intermediate and distal (colonialism, racism, self-determination) determinants.",[]],
["Health in all policies","Approach that considers health effects in policy across all sectors, not just health care.",[]],
["Advocate","The physician's role in speaking up for patients and communities, including on social determinants.",["advocacy"]],
["Culture","The knowledge, beliefs and values shared by members of a society.",[]],
["Cultural competence","The ability to understand and interact effectively with people of other cultures.",["cultural competency"]],
["Cultural safety","Fostering an environment that is spiritually, socially and physically safe, respecting identity and power differences.",[]],
["Cultural humility","Lifelong self-reflection and self-critique, acknowledging bias and that one can't master another's culture.",[]],
["Cultural blindness","Continuum stage where differences are ignored and everyone is 'treated the same'.",[]],
["Cultural proficiency","Highest continuum stage: implementing changes to improve services based on cultural needs.",[]],
["Implicit bias","Associations outside conscious awareness that lead to negative assumptions about a person based on irrelevant characteristics.",["unconscious bias"]],
["Implicit Association Test","A test used to reveal one's implicit biases.",["IAT"]],
["Intersectionality","How race, class, gender, sexuality and other identities combine to shape experience and disadvantage.",[]],
["Convention refugee","Person outside their country with a well-founded fear of persecution for race, religion, nationality, social group or political opinion (1951 Geneva Convention).",["refugee"]],
["Government-assisted refugee","Refugee selected abroad who arrives as a permanent resident with federal resettlement support.",["GAR","GARs"]],
["Privately sponsored refugee","Refugee selected abroad who arrives as a permanent resident, sponsored by private groups or individuals.",["PSR","PSRs"]],
["Refugee claimant","Temporary resident who asks for refugee protection on or after arrival in Canada.",["asylum claimant"]],
["Protected person","A refugee claimant whose claim has been accepted.",[]],
["Asylum seeker","A forced migrant seeking protection who may not yet have made a refugee claim.",[]],
["Interim Federal Health Program","Federal health coverage for refugees and refugee claimants in Canada.",["IFHP"]],
["Trauma-informed care","Care that recognizes the effects of trauma and prioritizes safety and trust.",[]],
["Professional interpreter","A trained language interpreter; preferred over family members for clinical care.",["interpreter"]],
["Ethics","Rational, deliberative framework for deciding what ought to be done.",["bioethics"]],
["Morals","Personal, intuitive beliefs about right and wrong.",[]],
["Is-ought gap","Hume's point that value ('ought') statements can't be derived from factual ('is') statements.",["Hume's law"]],
["Heuristic","A fast, automatic mental shortcut; efficient but error-prone.",["heuristics"]],
["Utilitarianism","Ethical theory: act to maximize utility (happiness/flourishing); the ends justify the means.",[]],
["Deontology","Ethical theory based on duty and the categorical imperative; consequences don't decide.",[]],
["Categorical imperative","Kant's rule: act only on maxims you could will as universal law, and never treat people merely as means.",[]],
["Principlism","Pluralistic approach balancing autonomy, beneficence, non-maleficence and justice.",["four principles"]],
["Autonomy","A patient's right to make informed decisions about their own care.",["respect for autonomy"]],
["Beneficence","The duty to act for the patient's good.",[]],
["Non-maleficence","The duty to avoid causing harm.",["nonmaleficence"]],
["Justice","Fairness in distributing benefits, risks and resources.",[]],
["Casuistry","Case-based ethical reasoning from analogous past cases, like case law.",[]],
["Virtue ethics","Ethics focused on character: what would a good physician do? Key virtue: practical wisdom.",["virtue"]],
["Narrative ethics","Ethics through stories and personal identity; contextual and intentionally subjective.",[]],
["Equipoise","Genuine uncertainty about which treatment is better; needed to justify a randomized trial.",["clinical equipoise"]],
["Informed consent","A patient's voluntary agreement after being told the nature, risks, benefits and alternatives.",["consent"]],
["Advance directive","Instructions made in advance about care if a person becomes incapable.",["advance directives"]],
["Paternalistic model","Physician as guardian, promoting well-being regardless of the patient's current preferences.",["paternalism"]],
["Informative model","Physician as technical expert who gives facts and carries out the patient's choice.",[]],
["Interpretive model","Physician as counsellor who helps the patient clarify their values.",[]],
["Deliberative model","Physician as friend or teacher who persuades toward the most admirable values.",[]],
["Humoral theory","Ancient theory that health is a balance of four humours (blood, yellow bile, black bile, phlegm).",["humours","humors"]],
["Miasma","Theory that disease comes from 'bad air' from rotting matter.",["miasma theory"]],
["Contagion theory","Idea (1546) that disease passes between people.",["contagion"]],
["Germ theory","Theory (1860s–70s) that micro-organisms cause disease; disproved spontaneous generation.",[]],
["Spontaneous generation","Disproved idea that living organisms arise from non-living matter.",[]],
["Biomedical model","Specific causality, objective laboratory diagnosis and specific treatment for each disease.",[]],
["Bloodletting","Historical removal of blood as therapy; routine under Galen and harmful.",[]],
["Aequanimitas","Osler's 1889 address urging imperturbability (equanimity) in physicians.",["equanimity","imperturbability"]],
["Wheel of urines","Medieval chart linking urine colours to diagnosis and prognosis.",["urine wheel"]]
]);

// Week 2 · glossary
BK.gloss.push(...[
["Micromolecule","A small molecule that combines with others to form a macromolecule: nucleotides, amino acids, monosaccharides, fatty acids, glycerol (also vitamins, cofactors, minerals, water).",["micromolecules"]],
["Macromolecule","A large molecule built from micromolecules: protein, carbohydrate, lipid or nucleic acid.",["macromolecules"]],
["Monosaccharide","A simple sugar (3, 5 or 6 carbons), e.g. glucose; the unit of carbohydrates.",["simple sugar","monosaccharides"]],
["Polysaccharide","A chain of hundreds to thousands of sugars that stores sugar or gives structure (glycogen, starch, cellulose).",["polysaccharides"]],
["Triacylglycerol","Glycerol plus three fatty acids: the storage form of fat.",["triglyceride","triacylglycerols"]],
["Phospholipid","Membrane lipid with a hydrophilic head and two hydrophobic tails; forms the bilayer.",["phospholipids"]],
["Nucleoside","A nitrogenous base joined to a sugar (ribose or deoxyribose).",["nucleosides"]],
["Nucleotide","A nucleoside plus phosphate; the unit of DNA and RNA.",["nucleotides"]],
["Codon","A three-base word in mRNA that codes one amino acid or a stop.",["codons"]],
["Activation energy","The energy barrier a reaction must cross; enzymes lower it.",[]],
["Vmax","The maximum reaction rate when all enzyme is saturated with substrate.",["Vm"]],
["THMD2","Thiamine metabolism dysfunction syndrome 2: autosomal recessive SLC19A3 (thiamine transporter 2) defect causing infantile encephalopathy, treated with biotin and thiamine.",["thiamine metabolism dysfunction syndrome 2","SLC19A3"]],
["Homeostasis","Dynamic maintenance of a stable internal environment despite external change.",[]],
["Extracellular fluid","All fluid outside cells (plasma + interstitial fluid); about 290 mOsM, rich in Na⁺ and Cl⁻.",["ECF"]],
["Primary active transport","Moving a substance uphill using ATP directly, e.g. the Na⁺/K⁺-ATPase.",[]],
["Secondary active transport","Moving a substance uphill using the energy of another ion's gradient (usually Na⁺), e.g. SGLT.",[]],
["Symport","A carrier moving two substances the same way (SGLT: Na⁺ + glucose).",["symporter","cotransport"]],
["Na⁺/K⁺-ATPase","Pump using ATP to move 3 Na⁺ out and 2 K⁺ in, creating the gradients cells rely on.",["sodium-potassium pump","Na/K ATPase"]],
["SGLT","Sodium-glucose cotransporter: symport of Na⁺ and glucose into cells (secondary active).",[]],
["Osmosis","Movement of water across a membrane toward the side with more solute.",[]],
["H&E stain","Hematoxylin (basic, stains acidic DNA blue) plus eosin (acidic, stains basic proteins pink).",["hematoxylin and eosin","H and E"]],
["Microvilli","Finger-like apical projections with an actin core (villin, fimbrin) that increase absorptive surface: the brush border.",["microvillus","brush border"]],
["Cilia","Motile apical projections with a 9+2 microtubule axoneme driven by dynein, anchored by a basal body.",["cilium"]],
["Tight junction","Most apical junction (claudins, occludin) that seals the paracellular space and fences membrane domains.",["zonula occludens"]],
["Adherens junction","Cadherin-based junction linked to actin; anchors cells together.",["zonula adherens"]],
["Desmosome","Spot junction of cadherins linked to intermediate filaments; resists mechanical stress.",["macula adherens","desmosomes"]],
["Gap junction","Channel of connexins that lets ions and small molecules pass between cells.",["gap junctions","connexon"]],
["Pseudostratified epithelium","One layer of cells of different heights, so nuclei look layered; e.g. airway.",["pseudostratified columnar"]],
["Transitional epithelium","Stratified epithelium of the urinary tract that stretches (urothelium).",["urothelium"]],
["Extracellular matrix","Fibres plus ground substance surrounding connective tissue cells.",["ECM"]],
["Fibroblast","Main connective tissue cell; makes collagen, elastic fibres and ground substance.",["fibroblasts"]],
["Ground substance","Gel of glycoproteins (fibronectin, laminin) and proteoglycans on hyaluronan.",[]],
["Collagen","Main structural protein (25–30% of body protein); triple helix needing vitamin C for hydroxylation.",[]],
["Fibrillin","Microfibril protein that scaffolds elastin; mutated (FBN1) in Marfan syndrome.",["FBN1"]],
["Elastic fibre","Elastin core with fibrillin microfibrils; stretches and recoils (aorta, vocal cords).",["elastic fibers","elastin"]],
["Ehlers-Danlos syndrome","Inherited faults in collagen processing giving hyperextensible skin and lax joints.",["EDS"]],
["Marfan syndrome","FBN1 (fibrillin) mutation weakening elastic fibres.",[]],
["Dense regular connective tissue","Parallel collagen bundles with fibroblasts in rows: tendons, ligaments.",[]],
["White adipose tissue","Unilocular fat cells for energy storage and insulation; 20–25% of body weight.",["white fat"]],
["Brown adipose tissue","Multilocular, mitochondria-rich fat for heat production; 2–5% of newborn weight.",["brown fat"]],
["Perichondrium","Fibrous and chondrogenic layers covering most cartilage.",[]],
["Chondrocyte","Cartilage cell living in a lacuna.",["chondrocytes"]],
["Hyaline cartilage","Glassy cartilage of type II collagen: joints, ribs, trachea, growth plates.",[]],
["Elastic cartilage","Type II collagen plus elastic fibres: ear, epiglottis, larynx.",[]],
["Fibrocartilage","Types I and II collagen with chondrocytes in rows: intervertebral discs, tendon insertions.",[]],
["Osteon","Cylinder of concentric lamellae around a Haversian canal: unit of compact bone.",["Haversian system","osteons"]],
["Spongy bone","Lattice of trabeculae continuous with the marrow cavity; lamellar but not Haversian.",["trabecular bone","cancellous bone"]],
["Osteoblast","Bone-forming cell; secretes osteoid and alkaline phosphatase.",["osteoblasts"]],
["Osteocyte","Former osteoblast in bone matrix; connected by canaliculi with gap junctions; mechanosensor.",["osteocytes"]],
["Osteoclast","Multinucleated bone-resorbing cell from fused monocytes; sits in Howship's lacunae.",["osteoclasts"]],
["Endochondral ossification","Bone formation on a cartilage template; lengthens long bones.",[]],
["Intramembranous ossification","Bone formed directly in mesenchyme without a cartilage template (skull, clavicle).",[]],
["Satellite cell","Muscle stem cell at the edge of a skeletal fibre that repairs it (also, a support cell around a ganglion neuron's body).",["satellite cells"]],
["Sarcomere","Segment of myofibril from Z line to Z line; the contractile unit.",["sarcomeres"]],
["Z line","Disc anchoring thin filaments at each end of a sarcomere.",["Z disc","Z-line"]],
["Tropomyosin","Thin filament protein that covers myosin-binding sites on actin at rest.",[]],
["Troponin","Complex on tropomyosin: T binds tropomyosin, I inhibits, C binds Ca²⁺.",["troponin C"]],
["Titin","Giant elastic protein linking thick filaments to the Z line.",[]],
["T-tubule","Transverse invagination of the sarcolemma carrying the action potential into the fibre.",["transverse tubule","T tubules"]],
["Sarcoplasmic reticulum","The muscle cell's Ca²⁺ store, wrapped around myofibrils.",["SR"]],
["Triad","One T-tubule flanked by two terminal cisternae of SR (skeletal muscle, A–I junction).",[]],
["Intercalated disc","Stepped junction joining cardiomyocytes: adherens junctions and desmosomes (transverse) and gap junctions (longitudinal).",["intercalated discs"]],
["Dense body","α-actinin anchor for actin in smooth muscle (Z line equivalent).",["dense bodies"]],
["Caveolae","Flask-shaped membrane pits in smooth muscle that act in place of T-tubules.",[]],
["Visceral smooth muscle","Single-unit smooth muscle coupled by gap junctions; contracts spontaneously (gut, uterus).",["single-unit smooth muscle"]],
["Nissl body","Stack of rough ER in the neuron cell body; absent from the axon.",["Nissl bodies","Nissl substance"]],
["Axon hillock","Region where the axon leaves the cell body; lacks Nissl substance.",[]],
["Pseudo-unipolar neuron","Sensory neuron with one T-shaped process; cell body in a ganglion.",["pseudounipolar"]],
["Motor end plate","Site where a motor axon branch contacts a skeletal muscle fibre (neuromuscular junction).",["neuromuscular junction","NMJ"]],
["Schwann cell","PNS glial cell; myelinates one segment of one axon, or ensheathes many unmyelinated axons.",["Schwann cells"]],
["Oligodendrocyte","CNS glial cell that myelinates 40–50 segments of many axons.",["oligodendrocytes"]],
["Myelin","Many wraps of glial membrane with myelin basic protein that insulate an axon.",["myelin sheath"]],
["Node of Ranvier","Unmyelinated gap between adjacent myelin segments where the action potential regenerates.",["nodes of Ranvier"]],
["Schmidt-Lantermann cleft","Channel of Schwann cell cytoplasm crossing compact myelin; contains Cx32.",["Schmidt-Lantermann clefts"]],
["Charcot-Marie-Tooth disease","Peripheral neuropathy taught here as due to Cx32 mutations at Schmidt-Lantermann clefts.",["CMT"]],
["Astrocyte","Star-shaped CNS glia: scaffold, K⁺ buffering, maintains the blood-brain barrier.",["astrocytes"]],
["Microglia","CNS defence cells that become phagocytic after injury.",["microglial cell"]],
["Ependymal cell","Ciliated cell lining the ventricles and spinal canal; moves CSF.",["ependyma"]],
["Blood-brain barrier","Barrier formed by tight junctions of brain capillary endothelium, maintained by astrocytes.",["BBB"]],
["Wallerian degeneration","Anterograde degeneration of the axon distal to an injury.",[]],
["Chromatolysis","Breakdown of Nissl bodies and swelling of the soma after axon injury.",[]],
["Saltatory conduction","Action potential jumping node to node along a myelinated axon.",[]],
["Refractory membrane","Membrane that cannot fire again yet because Na⁺ channels are inactivated (and extra K⁺ channels are open).",["refractory period"]],
["Inactivation gate","Part of the voltage-gated Na⁺ channel that closes it after opening; makes conduction one-way.",[]],
["Myosin","Motor protein of the thick filament: two chains forming a tail and two heads with actin-binding and ATPase sites.",[]],
["Powerstroke","Pivot of the myosin head that pulls the thin filament.",["power stroke"]],
["Sliding filament theory","Contraction occurs as thin filaments slide over thick ones toward the M line; filament lengths don't change.",[]],
["Excitation-contraction coupling","Sequence linking the muscle action potential to Ca²⁺ release and crossbridge cycling.",["E-C coupling"]],
["Ca²⁺-ATPase","SR pump that returns Ca²⁺ to the SR, ending contraction.",["SERCA","calcium pump"]],
["Afferent and efferent","Afferent fibres carry impulses toward the CNS (sensory); efferent fibres carry them from the CNS to effectors (motor).",["afferent","efferent"]],
["Abduction and adduction","Abduction moves a limb away from the midline; adduction moves it toward the midline.",["abduction","adduction"]],
["Dorsiflexion and plantarflexion","Dorsiflexion pulls the foot up toward the shin; plantarflexion points it down.",["dorsiflexion","plantarflexion"]],
["Supination and pronation","Supination turns the palm up/forward; pronation turns it down/back.",["supination","pronation"]],
["Sarcolemma","The muscle cell's plasma membrane; continuous with the T-tubules.",[]],
["Anatomical position","Upright, facing forward, arms at sides, palms forward, feet together.",[]],
["Coronal plane","Vertical plane dividing front from back.",["frontal plane"]],
["Sagittal plane","Vertical plane dividing right from left; the median sagittal plane is in the midline.",["median plane","midsagittal plane","parasagittal"]],
["Transverse plane","Horizontal plane dividing upper from lower; axial.",["axial plane","axial"]],
["Ipsilateral","On the same side of the body.",[]],
["Contralateral","On the opposite side of the body.",[]],
["Jugular notch","The notch at the top of the sternum.",["suprasternal notch"]],
["Sternal angle","Palpable ridge on the sternum a little below the jugular notch.",[]],
["Midclavicular line","Vertical line through the middle of the clavicle.",[]],
["Costal margin","Curved lower edge of the rib cage.",[]],
["ASIS","Anterior superior iliac spine: front point of the iliac crest; the inguinal ligament runs from it toward the pubis.",["anterior superior iliac spine"]],
["Abdominal quadrants","RUQ, LUQ, RLQ, LLQ made by vertical and horizontal lines through the umbilicus.",["RUQ","LUQ","RLQ","LLQ"]],
["Peritoneum","Membrane lining the abdominal cavity and covering many abdominal organs.",["peritoneal cavity"]],
["Retroperitoneal","Lying behind the peritoneum (kidneys, aorta, IVC).",["retroperitoneum"]],
["Primary lymphoid organ","Organ that produces lymphocytes: thymus, red bone marrow.",[]],
["Secondary lymphoid organ","Organ that stores lymphocytes: tonsils, spleen, lymphoid nodules, appendix.",[]],
["Pure endocrine organ","Gland whose main job is hormone secretion: pituitary, pineal, thyroid, parathyroids, adrenals.",[]],
["Autonomic nervous system","Involuntary motor division to cardiac muscle, smooth muscle and glands; sympathetic and parasympathetic.",["ANS"]],
["Dermatome","Skin area supplied by one spinal nerve.",[]],
["Radiograph","Image made by X-rays passing through the patient onto a detector.",["plain film","X-ray"]],
["Opacity","How white a tissue appears on a radiograph, from air (black) to metal (white).",["radiopacity"]],
["Silhouetting","Seeing a structure's outline only where it borders a different opacity.",["silhouette sign"]],
["Summation","Overlap of structures on a 2-D radiograph that can mimic abnormality.",["superimposition"]],
["Ionizing radiation","Radiation able to knock electrons from atoms, which can damage DNA (X-rays, CT).",[]],
["Computed tomography","X-ray imaging in rotating thin slices reconstructed by computer.",["CT"]],
["Voxel","A small 3-D volume element of a CT or MR image.",["voxels"]],
["Magnetic resonance imaging","Imaging with a magnet and radio-frequency pulses; no ionizing radiation.",["MRI","MR"]],
["T1-weighted image","Short TE and TR; shows fat best (often fat-suppressed).",["T1"]],
["T2-weighted image","Long TE and TR; fluid bright, shows pathology.",["T2"]],
["Proton density image","Short TE, long TR; shows cartilage and tendon.",["PD-weighted"]],
["Ultrasound","Imaging with high-frequency sound echoes; no ionizing radiation.",["sonography"]],
["Transducer","Ultrasound probe with piezoelectric crystals that send and receive sound waves.",["probe"]],
["Evidence-based medicine","Integrating research evidence, clinical expertise and patient values in decisions.",["EBM"]],
["Five A's","Ask, Acquire, Appraise, Apply, Assess: the steps of EBM.",[]],
["PICO","Population/patient/problem, Intervention, Comparison/control, Outcome.",[]],
["Meta-analysis","A systematic review that combines data from several studies into one result.",[]],
["Clinical practice guideline","Recommendations informed by a systematic review of evidence.",["guideline"]],
["Boolean operators","AND (narrow), OR (widen), NOT (exclude) used to combine search terms.",["Boolean"]],
["Critical appraisal","Systematically examining research to judge its trustworthiness, value and relevance.",[]],
["Internal validity","Whether a study measured what it set out to, without other explanations.",[]],
["External validity","Generalizability of findings to other people and settings.",["generalizability"]],
["Confounding","A factor other than the intervention that influences the result.",["confounding bias"]],
["Attrition bias","Loss of participants leaving systematic differences between groups.",[]],
["Epistemic injustice","Injustice related to knowledge: devaluing people in their capacity as knowers.",[]],
["Positionality","The values, views and location in time and space that shape how one understands the world.",[]],
["Epistemicide","Destruction or erasure of a people's knowledge systems.",[]],
["Two-Eyed Seeing","Etuaptmumk: viewing through Indigenous and Western ways of knowing together (Mi'kmaw Elder Albert Marshall).",["Etuaptmumk"]],
["Cochrane Library","Collection of databases centred on Cochrane systematic reviews and meta-analyses.",["Cochrane"]]
]);

// Week 3 · glossary
BK.gloss.push(...[
["Developmental delay","Failure to reach age-appropriate milestones within the expected timeframe; not always permanent.",["delay"]],
["Global developmental delay","Significant delay in two or more developmental domains; term used mainly under age 5.",["GDD"]],
["Specific developmental delay","Delay confined to one developmental domain.",[]],
["Developmental domains","Gross motor, fine motor, speech/language, cognition, social/personal (and activities of daily living).",["domain","domains"]],
["Biopsychosocial model","Framework in which biological, psychological and social factors interact to shape health and development.",["biopsychosocial"]],
["Sensitive period","Window when the developing brain is most shaped by stimulation; unused circuits are pruned ('use it or lose it').",["sensitive periods","critical period"]],
["Bonding","The parent's intense love and emotional connection to the infant.",[]],
["Attachment","Lasting psychological connection between child and caregiver, shaped most in the first year.",["attachment stages"]],
["Stranger anxiety","Fear of unfamiliar people, appearing around 6–7 months.",["fear of strangers"]],
["Separation anxiety","Distress when the primary caregiver leaves; appears around 7–9 months.",[]],
["Developmental surveillance","Ongoing, flexible observation of development and parental concerns at routine visits.",["surveillance"]],
["Developmental screening","Formal, structured assessment with a standardized tool to identify children at risk of delay.",["screening tool"]],
["Rourke Baby Record","Canadian evidence-based guide for well-child visits from 1 week to 5 years, including a development section.",["RBR","Rourke"]],
["Nipissing District Developmental Screen","Parent-completed yes/no developmental checklist for 1 month to 6 years; free in Ontario.",["NDDS","Looksee","LookSee Checklist","Nipissing"]],
["Ages and Stages Questionnaire","Parent-completed scored screen for 1 month to 5.5 years across five areas; zones on schedule, monitor, refer.",["ASQ-3","ASQ"]],
["Corrected age","Chronological age minus weeks of prematurity; used for growth and development until 2 years.",["corrected gestational age","CGA","adjusted age"]],
["Chronological age","Time since birth.",["CA"]],
["Developmental age","The age at which a child's observed skills are typically seen.",["DA"]],
["Developmental quotient","Developmental age divided by chronological (or corrected) age; typical is above 0.7.",["DQ"]],
["APGAR score","Newborn score at 1 and 5 minutes: appearance, pulse, grimace, activity, respiration, each 0–2.",["Apgar"]],
["Small for gestational age","Birth weight lower than expected for gestational age.",["SGA"]],
["Primitive reflexes","Newborn reflexes (Moro, grasp, stepping, Babinski) that should fade; persistence is a red flag.",["primitive reflex","Moro reflex"]],
["Pincer grasp","Picking up small objects between thumb and index finger; expected by about 9 months.",[]],
["Object permanence","Understanding that an object still exists when hidden (peek-a-boo); about 9 months.",[]],
["Red flag","Milestone not reached by its upper age limit, or loss of skills, prompting further assessment.",["red flags"]],
["Early intervention","Therapies, social work and family training for young children with delays, started before a formal diagnosis.",[]],
["Intellectual disability","Cognitive function 2 SD below the mean with deficits in adaptive behaviour; usually evident in preschool years.",["ID"]],
["Cerebral palsy","Group of motor syndromes from a non-progressive brain lesion, affecting movement and posture.",["CP"]],
["Autism spectrum disorder","Impaired social communication and interaction with restricted, repetitive behaviours.",["ASD","autism"]],
["Echolalia","Involuntary repetition of words or phrases spoken by others; can make language seem better than it is.",[]],
["Fetal alcohol spectrum disorder","Effects of prenatal alcohol exposure; diagnosis needs exposure plus deficits in three or more neurodevelopmental domains.",["FASD"]],
["Conductive hearing loss","Hearing loss from the outer or middle ear; the most common type in children and usually transient.",[]],
["Genotype","A person's genetic makeup.",[]],
["Phenotype","The observable physical or clinical expression of a trait or disease.",[]],
["Mendelian inheritance","Single-gene inheritance patterns: autosomal dominant, autosomal recessive, X-linked.",["single gene disorder","mendelian"]],
["Multifactorial inheritance","Disease from several genes acting with environmental factors.",["multifactorial"]],
["Autosomal dominant","One altered copy of an autosomal gene causes disease; seen in every generation with male-to-male transmission.",["AD"]],
["Autosomal recessive","Two altered copies needed; affected sibs of unaffected carrier parents, more common with consanguinity.",["AR"]],
["X-linked inheritance","Gene on the X chromosome; affects mainly males through carrier females, never male-to-male.",["X-linked","X-linked recessive"]],
["Carrier","Person with one altered copy of a recessive or X-linked gene, usually unaffected.",["carriers"]],
["Skewed X-inactivation","Unequal silencing of the two X chromosomes so a female carrier expresses mostly the altered X and can be affected.",["skewed lyonization"]],
["Consanguinity","Parents related by blood (e.g. cousins); raises the risk of autosomal recessive conditions.",["consanguineous"]],
["Founder effect","High frequency of a variant in a population descended from a small group of ancestors.",[]],
["Allelic heterogeneity","Different variants in the same gene, which can cause different phenotypes (e.g. FGFR3).",[]],
["Locus heterogeneity","Variants in different genes causing the same phenotype (e.g. retinitis pigmentosa, osteogenesis imperfecta).",[]],
["Penetrance","Proportion of people carrying a variant who show the phenotype; complete or incomplete.",["incomplete penetrance","reduced penetrance"]],
["Expressivity","Degree to which a genotype is expressed; variable expressivity means different severity in carriers (e.g. NF1).",["variable expressivity"]],
["Anticipation","Earlier onset (often more severe) in each successive generation, seen in triplet repeat disorders.",[]],
["Imprinting","Epigenetic marking so a gene's expression depends on which parent it came from.",["genomic imprinting"]],
["Uniparental disomy","Inheriting both copies of a chromosome (or part) from one parent.",["UPD"]],
["Triplet repeat disorder","Disease caused by expansion of a three-base repeat (e.g. fragile X, Huntington disease).",["trinucleotide repeat","triplet repeat"]],
["Pedigree","Diagram of a family's relationships and medical history using standard symbols.",["family tree"]],
["Proband","Affected family member who first brings the family to medical attention (arrow with P).",[]],
["Consultand","Person seeking genetic counselling or testing, affected or not (arrow).",[]],
["Sibship","A set of brothers and sisters shown on one sibship line.",[]],
["Monozygotic twins","Identical twins from one fertilized egg; shown with a bar between their lines on a pedigree.",["identical twins","MZ twins"]],
["Genetic counsellor","MSc-trained health professional who explains genetic risk, testing and results.",["genetic counselor"]],
["Screening test","Test applied to an apparently healthy population to identify people at higher risk; not diagnostic.",["screening"]],
["Wilson and Jungner criteria","Principles for population screening: serious disease with an asymptomatic stage, acceptable reliable test, available treatment.",["Wilson-Jungner"]],
["Newborn screening","Blood-spot and bedside tests soon after birth for treatable conditions silent in the newborn period.",["NBS","Newborn Screening Ontario"]],
["Phenylketonuria","Autosomal recessive phenylalanine hydroxylase deficiency; phenylalanine builds up, causing intellectual disability unless treated by diet.",["PKU"]],
["Phenylalanine hydroxylase","Liver enzyme converting phenylalanine to tyrosine, using BH4 as cofactor.",["PAH"]],
["Tetrahydrobiopterin","Cofactor (BH4) needed by phenylalanine hydroxylase; recycled by DHPR.",["BH4"]],
["Guthrie test","Original bacterial inhibition blood-spot test for PKU (1965), the start of newborn screening.",[]],
["Urea cycle disorder","Inherited defect in ammonia disposal; high ammonia with vomiting and confusion, often after protein load.",["urea cycle defect"]],
["Maple syrup urine disease","Inherited disorder of branched-chain amino acids with a sweet urine odour.",["MSUD"]],
["Neurofibromatosis type 1","Autosomal dominant disorder diagnosed clinically by 2 or more criteria (café-au-lait macules, neurofibromas, freckling, Lisch nodules, optic glioma).",["NF1","neurofibromatosis"]],
["Café-au-lait macule","Flat light-brown skin patch; six or more suggests NF1.",["cafe au lait spots","café-au-lait spots"]],
["Carrier screening","Testing couples for carrier status of recessive conditions common in their ancestry.",[]],
["Tay-Sachs disease","Autosomal recessive neurodegenerative disease (HEXA); carrier screening for Ashkenazi Jewish and some French-Canadian families.",["Tay Sachs"]],
["Hemoglobin electrophoresis","Test separating hemoglobin types; used with the CBC to screen for thalassemia and hemoglobinopathy carriers.",["Hb electrophoresis"]],
["Preconception counselling","Information and support for a couple planning pregnancy to promote health and reduce risk.",["preconception care"]],
["Neural tube defect","Failure of neural tube closure (e.g. spina bifida); reduced by folic acid before conception.",["NTD","spina bifida"]],
["Aneuploidy","Abnormal number of chromosomes (trisomy or monosomy).",["aneuploid"]],
["Euploid","Having the normal chromosome number (46 in humans).",[]],
["Trisomy 21","Down syndrome: three copies of chromosome 21 from nondisjunction, translocation or mosaicism.",["Down syndrome","T21"]],
["Trisomy 18","Edwards syndrome: heart defects, overlapping fingers, rocker-bottom feet; most die in year 1.",["Edwards syndrome","T18"]],
["Trisomy 13","Patau syndrome: midline defects, cleft lip/palate, polydactyly, cutis aplasia; most die in year 1.",["Patau syndrome","T13"]],
["Turner syndrome","45,X or variants: webbed neck, coarctation, short stature, streak ovaries, normal intelligence.",["45,X","Turner"]],
["Klinefelter syndrome","47,XXY: tall stature, gynecomastia, small testes, infertility.",["47,XXY","Klinefelter"]],
["22q11.2 deletion syndrome","Microdeletion (DiGeorge): cleft palate, congenital heart defect, hypocalcemia, immunodeficiency.",["DiGeorge syndrome","22q11 deletion"]],
["Noonan syndrome","Genetic syndrome associated with increased nuchal translucency; can alter growth potential.",["Noonan"]],
["Nuchal translucency","Fluid space at the back of the fetal neck on ultrasound at 11–13+6 weeks; >3.5 mm raises the risk of aneuploidy and heart defects.",["NT"]],
["Enhanced first trimester screen","Nuchal translucency plus PAPP-A, hCG, PlGF and AFP at 11–13+6 weeks; screens for trisomy 21 and 18.",["eFTS"]],
["PAPP-A","Pregnancy-associated plasma protein A; a serum marker in first trimester screening.",[]],
["Non-invasive prenatal testing","Analysis of cell-free (mostly placental) DNA in maternal blood after 9 weeks for trisomies 13, 18, 21 and sex chromosomes.",["NIPT","cell-free DNA","cfDNA"]],
["Fetal anatomy scan","Ultrasound at 18–20 weeks detecting structural anomalies (neural tube, abdominal wall, heart, skeleton).",["anatomy scan"]],
["Chorionic villus sampling","Sampling placental villi at 11–13 weeks for genetic diagnosis; miscarriage risk about 1/400.",["CVS"]],
["Amniocentesis","Sampling amniotic fluid at 15–20 weeks or later for genetic diagnosis; miscarriage risk about 1/800.",["amnio"]],
["Confined placental mosaicism","Chromosome difference present in the placenta but not the fetus; a pitfall of CVS.",[]],
["Acrocentric chromosome","Chromosome with a very short p arm containing only ribosomal DNA: 13, 14, 15, 21, 22.",["acrocentric"]],
["Centromere","Constricted region joining the p (short) and q (long) arms of a chromosome.",[]],
["Nondisjunction","Failure of chromosomes or chromatids to separate at cell division, giving aneuploid cells.",[]],
["Mosaicism","Two or more cell lines with different chromosome makeups in one person, from a mitotic error.",["mosaic"]],
["Robertsonian translocation","Fusion of two acrocentric chromosomes at the centromere; carriers are balanced but at risk of unbalanced offspring.",["Robertsonian"]],
["Reciprocal translocation","Exchange of segments between two chromosomes; balanced carriers usually healthy.",[]],
["Balanced carrier","Person with a rearrangement but no net gain or loss of genetic material, usually healthy.",[]],
["Microdeletion","Deletion too small to see on a karyotype, detected by FISH or microarray.",["microdeletion syndrome"]],
["Karyotype","Image of a person's chromosomes arranged in pairs; detects numerical and large structural changes (>5 Mb).",["G-banding","chromosome analysis"]],
["G-banding","Giemsa staining after trypsin that gives each chromosome a characteristic band pattern.",["Giemsa banding"]],
["FISH","Fluorescence in situ hybridization: a fluorescent probe binds a specific DNA region to detect its deletion or duplication.",["fluorescence in situ hybridization"]],
["Chromosomal microarray","Genome-wide test for copy number changes (deletions and duplications); first-line for developmental delay.",["CMA","microarray","SNP array"]],
["Copy number variant","Deletion or duplication of a DNA segment compared with the reference.",["CNV"]],
["Variant of uncertain significance","Genetic change without enough evidence to call it pathogenic or benign.",["VUS"]],
["ACMG classification","Five-tier variant classification: pathogenic, likely pathogenic, uncertain significance, likely benign, benign.",[]],
["Potocki-Lupski syndrome","Syndrome from a 17p11.2 duplication; the slide example of a microarray result.",[]],
["QF-PCR","Quantitative fluorescence PCR: rapid (48 h) test for aneuploidy of chromosomes 13, 18, 21, X and Y.",["quantitative fluorescence PCR"]],
["Sanger sequencing","Reading a gene's DNA base by base.",["DNA sequencing"]],
["Gene panel","Test sequencing a set of genes linked to one phenotype at the same time.",["panel"]],
["Exome sequencing","Sequencing all protein-coding exons, about 1% of the genome.",["exome","WES"]],
["Missense variant","Base change that substitutes one amino acid for another.",["missense"]],
["Nonsense variant","Base change that creates a premature stop codon.",["nonsense"]],
["Frameshift variant","Insertion or deletion that shifts the reading frame and changes all downstream amino acids.",["frameshift"]],
["MLPA","Multiplex ligation-dependent probe amplification: detects deletions or duplications of exons in a gene.",[]],
["Macronutrients","Nutrients needed in large amounts that provide energy: carbohydrates, proteins, lipids.",["macronutrient"]],
["Micronutrients","Vitamins and minerals needed in small amounts; no energy, act as cofactors.",["micronutrient"]],
["Kilocalorie","Unit of food energy; the 'calorie' on food labels.",["kcal","calorie"]],
["Trace minerals","Minerals needed in milligrams or less: molybdenum, selenium, zinc, iron, iodine.",["trace elements"]],
["Macrominerals","Minerals needed in hundreds of milligrams: calcium, magnesium, potassium, sodium, phosphorus.",[]],
["Fat-soluble vitamins","Vitamins A, D, E and K.",[]],
["Water-soluble vitamins","Vitamin C and the B vitamins.",[]],
["Pellagra","Disease of niacin deficiency.",[]],
["Dietary Reference Intakes","Set of nutrient reference values (EAR, RDA, AI, UL) from Health Canada and the US.",["DRI","DRIs"]],
["Estimated Average Requirement","Intake meeting the needs of half the population.",["EAR"]],
["Recommended Dietary Allowance","EAR + 2 SD; meets the needs of 97.5% of the population.",["RDA"]],
["Adequate Intake","Intake assumed adequate when evidence is insufficient to set an EAR.",["AI"]],
["Tolerable Upper Intake Level","Highest daily intake unlikely to cause adverse effects.",["UL"]],
["Canada's Food Guide","Health Canada's 2019 public guide: principles rather than food groups or servings.",["food guide"]],
["Expressed breast milk","Breast milk pumped and given by bottle.",["EBM"]],
["Exclusive breastfeeding","Breast milk only (no other foods or formula), recommended to 6 months.",[]],
["Infant formula","Breast-milk substitute available ready-to-feed, as concentrate or as powder.",["formula"]],
["Protein hydrolysate formula","Formula with broken-down protein for cow's milk protein allergy or malabsorption.",["extensively hydrolyzed formula"]],
["Galactosemia","Inherited inability to metabolize galactose; infants use soy formula.",[]],
["Infant botulism","Toxin illness from Clostridium botulinum spores (e.g. in honey) in infants under 12 months.",["botulism"]],
["WHO Growth Charts for Canada","Recommended charts based on optimally growing, breastfed children from six countries.",["WHO growth chart","growth chart"]],
["Fenton growth chart","Growth chart for preterm infants up to 50 weeks' gestational age.",["Fenton"]],
["Stadiometer","Device for measuring height; an infant stadiometer (infantometer) measures supine length.",["infantometer"]],
["Growth velocity","Rate of change in a growth measurement over time; the most important growth parameter.",["growth trend"]],
["Weight-for-length","Weight relative to length; below the 3rd centile suggests true malnutrition.",["WFL"]],
["Head circumference","Measurement around the widest part of the head; 35 cm at birth.",["HC","occipitofrontal circumference"]],
["Picky eater","Toddler or preschooler perceived as eating too little or too selectively; usually normal appetite for growth.",["picky eating"]],
["Neophobia","Dislike of new foods, normal in young children.",["food neophobia"]],
["Malnutrition","Deficiencies, excesses or imbalances in energy or nutrient intake, including undernutrition and obesity.",[]],
["Undernutrition","Imbalanced nutrition or abnormal nutrient use causing harm to tissue function or body size.",[]],
["Wasting","Low weight-for-height; usually recent, acute weight loss; reversible.",["thinness"]],
["Stunting","Low height-for-age; failure to reach linear growth potential; not reversible.",["stunted"]],
["Underweight","Low weight-for-age; a composite of stunting and wasting.",[]],
["Failure to thrive","Child not growing as expected.",["FTT"]],
["Faltering growth","Decline in a growth z-score (more than 1 SD).",["growth faltering"]],
["Protein-energy malnutrition","Group of disorders from inadequate protein and calories: marasmus, kwashiorkor and mixed states.",["PEM","protein-calorie malnutrition"]],
["Marasmus","Severe deficiency of all calories; muscle wasting, 'skin and bones'.",[]],
["Kwashiorkor","Severe protein deficiency with adequate energy; edema from low plasma protein.",[]],
["Cow's milk protein allergy","Immune reaction to cow's milk protein causing enteropathy (mucus, blood, fissures, poor growth).",["CMPA","milk protein enteropathy","milk protein intolerance"]],
["Lactose intolerance","Carbohydrate malabsorption from lactase deficiency, with no immune mechanism.",[]],
["Elemental iron","Actual iron content of an iron salt; doses are given as elemental iron.",[]],
["Ferritin","Iron storage protein; serum level reflects iron stores.",[]],
["25-hydroxyvitamin D","Circulating form of vitamin D made in the liver; best initial screen for deficiency.",["25-OH vitamin D","25(OH)D"]],
["Rickets","Bone disease of vitamin D deficiency in children: craniotabes, rachitic rosary, delayed fontanelle closure, bowed legs.",[]],
["Craniotabes","Softening and thinning of the skull, a sign of rickets.",[]],
["Rachitic rosary","Bead-like thickening of the costochondral junctions in rickets.",[]],
["Xerophthalmia","Dryness of the cornea and conjunctiva from vitamin A deficiency.",[]],
["Keratomalacia","Softening and ulceration of the cornea from severe vitamin A deficiency.",[]],
["Scurvy","Vitamin C deficiency: bone tenderness, bleeding, hyperkeratotic rash, poor wound healing.",[]],
["Phytic acid","Compound in seeds and nuts that reduces zinc absorption.",["phytate"]],
["Heme iron","Iron from meat; better absorbed than non-heme iron.",["non-heme iron"]]
]);

// Week 4 · glossary
BK.gloss.push(...[
["Sensorimotor stage","Piaget's first stage (0–2 years): learning through senses and movement; object permanence develops.",["sensorimotor"]],
["Preoperational stage","Piaget's stage from about 2 to 7 years: symbolic, egocentric, semi-logical thinking; fooled by appearances.",["preoperational"]],
["Concrete operational stage","Piaget's stage from about 7 to 11 years: logical reasoning about concrete things, including conservation and reversibility.",["concrete operations","concrete operational"]],
["Formal operational stage","Piaget's final stage (about 12 years on): abstract and hypothetical reasoning.",["formal operations","formal operational"]],
["Conservation","Understanding that quantity stays the same when its shape or arrangement changes.",[]],
["Egocentrism","Difficulty seeing a situation from anyone else's point of view, typical of preschool thinking.",["egocentric"]],
["Reversibility","Understanding that an action can be mentally undone to return to the starting state.",[]],
["Temperament","A child's inborn style of reacting (e.g. flexible, cautious, difficult); a change in function is not temperament.",[]],
["Specific learning disorder","Persistent difficulty in reading, writing or math well below what is expected for age and schooling, not explained by other causes.",["SLD","learning disability","LD"]],
["Developmental coordination disorder","Motor coordination well below age expectations that interferes with daily life and school, starting early and not explained by another condition.",["DCD"]],
["School readiness","A child's preparedness for school across physical, attentional, emotional, social, cognitive, cultural and early academic domains.",[]],
["ADHD","Attention-deficit/hyperactivity disorder: persistent inattention and/or hyperactivity-impulsivity beyond developmental level that impairs function.",["attention-deficit/hyperactivity disorder"]],
["Inattention","Difficulty sustaining focus, organizing, following through and remembering, out of keeping with developmental level.",[]],
["Hyperactivity-impulsivity","Excess motor activity and difficulty waiting, interrupting or acting without thinking.",["impulsivity","hyperactivity"]],
["Combined presentation","ADHD presentation meeting both inattentive and hyperactive-impulsive criteria.",[]],
["Functional impairment","Clear interference with social, school or work functioning; required for neurodevelopmental diagnoses such as ADHD.",["impairment"]],
["SNAP-IV","A parent and teacher rating scale for ADHD symptoms.",[]],
["Stimulant","Medication class (amphetamine or methylphenidate) used first-line for ADHD.",["stimulants"]],
["Health Canada's 12 SDH","Income and social status; employment and working conditions; education and literacy; childhood experiences; physical environments; social supports and coping; healthy behaviours; access to health services; biology and genetic endowment; gender; culture; race and racism.",[]],
["Housing insecurity","Paying more than 30% of income on housing, or living in crowded or substandard housing.",["housing insecure"]],
["Social safety net","Programs, systems and supports that help people through stressful life transitions.",[]],
["Adverse childhood experiences","Abuse, neglect and other potentially traumatic experiences before age 18.",["ACEs","ACE"]],
["Toxic stress","Prolonged activation of the stress response without buffering support, which alters developing brain architecture.",[]],
["Epigenetics","Changes in gene activity (e.g. DNA methylation) caused by environment without changing the DNA sequence.",[]],
["Medical model","View of health as cells and organs working or not; explains disease by biology and genetics.",[]],
["Lifestyle model","View of health as the result of individual choices such as diet, exercise and smoking.",[]],
["Living conditions model","View of health as rooted in income, housing, food security and employment.",["social model"]],
["Latency","Life-course mechanism in which an early exposure affects health years to decades later.",[]],
["Accumulation","Life-course mechanism in which disadvantage adds up over a lifetime.",[]],
["Pathways","Life-course mechanism in which one exposure sets a trajectory toward later exposures.",[]],
["Upstream intervention","Action on the causes of the causes: social and economic structures, at the level of macro policy.",["upstream"]],
["Midstream intervention","Action on the causes: reducing exposure to hazards or reducing risk, at the local or organizational level.",["midstream"]],
["Downstream intervention","Action on the effects of the causes: equitable access to health and social services.",["downstream"]],
["Well-child visit","A routine check-up to monitor growth, development, nutrition and safety and to give vaccines.",["well child visit","well-baby visit"]],
["Greig Health Record","Structured preventive-care record for adolescent visits, the teen counterpart to the Rourke Baby Record.",["Greig record"]],
["Red reflex","Orange-red reflection from the retina seen with an ophthalmoscope; absence or asymmetry needs referral.",[]],
["Corneal light reflex","Test for strabismus: a light should reflect from the same spot on both corneas.",["Hirschberg test"]],
["Cover-uncover test","Test for strabismus: covering one eye and watching the other for a corrective movement.",[]],
["Sleep-disordered breathing","Abnormal breathing in sleep, from snoring to obstructive sleep apnea, often from large tonsils in children.",["SDB"]],
["BMI percentile","A child's BMI ranked against same-age, same-sex children on growth charts; the best growth measure after age 10.",[]],
["7 P's","Sexual history framework: partners, practices, protection from STIs, past STIs, prevention of pregnancy, permission (consent), personal identity.",["7 Ps"]],
["Age of consent","Ages at which Canadian law allows consent to sexual activity: none under 12; within 2 years at 12–13; within 5 years at 14–15; 16 and over.",[]],
["LARC","Long-acting reversible contraception: intrauterine devices and the contraceptive implant.",["long-acting reversible contraception"]],
["OPQRSTAAA","Behaviour history mnemonic: onset, precipitants, quality, related symptoms, severity, timeline, aggravating, alleviating, attempted interventions.",[]],
["Anticipatory guidance","Advice to families about what to expect next in development and how to respond.",[]],
["Infant colic","Recurrent, prolonged crying in a healthy infant under 5 months that caregivers can't prevent or settle (Rome IV).",["colic"]],
["Rome IV criteria","Diagnostic criteria for functional conditions; for infant colic all three must be met.",["Rome IV"]],
["PURPLE crying","Education program describing normal early infant crying, used to prevent shaken baby syndrome.",["period of PURPLE crying"]],
["Breath-holding spell","Brief stop in breathing after crying or a minor hurt in young children; associated with iron deficiency anemia.",["breath-holding"]],
["Temper tantrum","Out-of-control outburst typical at 18 months to 3 years, usually under 5 minutes.",["tantrum","tantrums"]],
["Connect then redirect","Strategy of calming and connecting with a child before steering them to another behaviour.",[]],
["Triple P","Positive Parenting Program: evidence-based parenting support offered through community services.",["Positive Parenting Program"]],
["Incredible Years","Evidence-based parenting and child behaviour program.",[]],
["Collaborative Problem Solving","Ross Greene's approach to explosive and non-compliant behaviour that solves problems with the child.",[]],
["Non-compliance","A child not following caregivers' or teachers' requests; check that the request fits age and skills.",[]],
["School avoidance","Refusal to attend school, often from separation anxiety, bullying or an unrecognized learning or language disorder.",["school refusal"]],
["Early developmental impairment","Newer term for global developmental delay: delay in more than one developmental domain in a young child.",["EDI"]],
["Intellectual and developmental disabilities","Life-long limitations in intellectual functioning and conceptual, social or practical skills that emerge before 18.",["IDD"]],
["Adaptive functioning","How well a person handles everyday demands and how independent they are compared with peers of similar age and background.",["adaptive skills"]],
["Neurodevelopmental disability","A disorder of brain development such as ID, ASD, ADHD, learning, communication, motor or tic disorder.",["neurodevelopmental disorder"]],
["Joint attention","Sharing attention to an object or event with another person and knowing it is shared.",[]],
["Proto-imperative pointing","Pointing to request something, expected at 12–14 months.",[]],
["Proto-declarative pointing","Pointing to share interest, expected by about 16 months.",[]],
["Parallel play","Playing beside another child but not with them, typical at about 2 years.",[]],
["Cooperative play","Playing together with one or two peers, typical by about 3 years.",[]],
["Intelligibility","How much of a child's speech a stranger understands: about 50% at 2, 75% at 3 and 100% at 4 years.",[]],
["Hypotonia","Low muscle tone; may show as frog-leg posture.",["frog legs"]],
["Spasticity","Velocity-dependent increased muscle tone; may show as scissoring of the legs.",["scissoring"]],
["Regression","Loss of previously acquired skills; a red flag at any age.",[]],
["Children's Treatment Centre","Centre providing OHIP-covered rehabilitation (PT, OT, speech and more) for children with disabilities.",["children's treatment centre","TVCC"]],
["tykeTALK","Preschool speech and language program in the London, Ontario area.",[]],
["EarlyON","Ontario's free drop-in programs for young children and caregivers.",["EarlyON centres"]],
["Psychoeducational assessment","Standardized cognitive and academic testing by a psychologist, usually from about age 8; the only way to diagnose ID or a learning disability.",[]],
["Developmental Services Ontario","Access point for adult developmental services in Ontario.",["DSO"]],
["Respite care","Short-term care that gives family caregivers a break.",["respite"]],
["M-CHAT","Modified Checklist for Autism in Toddlers: a Level II, autism-specific screening questionnaire.",[]],
["Hand as tool","Using a caregiver's hand to get something instead of pointing or asking; an autism red flag.",[]],
["SSHADESS","Strength-based adolescent psychosocial interview: Strengths, School, Home, Activities, Drugs, Emotions/eating, Sexuality, Safety.",[]],
["HEADSS","Earlier adolescent psychosocial interview (Home, Education/employment, Activities, Drugs, Sexuality and related topics) that Ginsburg modified into SSHADESS.",["HEADDSSS"]],
["Confidentiality","The legal obligation not to disclose information obtained in confidence without consent, with stated limits.",[]],
["CRAFFT","Adolescent substance-use screen: Car, Relax, Alone, Forget, Friends/family, Trouble.",[]],
["Motivational interviewing","Counselling style that explores ambivalence and the person's own goals for change.",[]],
["PHQ-9","Nine-item depression screening questionnaire.",[]],
["GAD-7","Seven-item anxiety screening questionnaire.",[]],
["C-SSRS","Columbia Suicide Severity Rating Scale, used to assess suicide risk.",["Columbia Suicide Severity Rating Scale"]],
["SCOFF","Five-question eating-disorder screen (Sick, Control, One stone, Fat, Food); 2 or more is positive.",[]],
["Weight-neutral language","Talking about health without weight labels or judgment (e.g. 'lives in a larger body').",[]],
["Gender Unicorn","Teaching graphic separating gender identity, gender expression, sex assigned at birth and attraction.",[]],
["Innate immunity","Always-present, pattern-based defences (barriers, phagocytes, complement, NK cells) without memory.",["innate"]],
["Adaptive immunity","Lymphocyte-based immunity with specificity, diversity, clonal expansion and memory.",["adaptive"]],
["Pattern recognition receptor","Germline-encoded receptor (e.g. Toll-like receptor) that recognizes molecular patterns shared by microbes.",["PRR","Toll-like receptor"]],
["Neutrophil","Most abundant phagocyte (40–75% of WBC); first white cell to sites of infection; kills bacteria and fungi.",["neutrophils"]],
["Absolute neutrophil count","Number of neutrophils per volume of blood; normal about 1.5–9 ×10⁹/L.",["ANC"]],
["Febrile neutropenia","Fever with a low neutrophil count; an emergency because infection can spread rapidly.",[]],
["NK cell","Natural killer cell: innate lymphocyte that kills virus-infected and tumour cells with perforin and granzymes.",["natural killer cell"]],
["Complement","Blood proteins activated by classical, alternative or lectin pathways that opsonize, inflame and lyse microbes.",[]],
["Opsonization","Coating a microbe (e.g. with C3b or IgG) so phagocytes ingest it more easily.",["opsonize"]],
["Membrane attack complex","C5b–C9 pore that lyses microbes.",["MAC"]],
["Thymus","Primary lymphoid organ where T cells mature; involutes with age.",[]],
["Positive selection","Survival of developing T cells whose receptors bind self-peptide-MHC weakly.",[]],
["Negative selection","Deletion by apoptosis of developing T cells whose receptors bind self-peptide-MHC strongly.",[]],
["T-cell receptor","Unique antigen receptor on each T cell, recognizing peptide bound to MHC.",["TCR"]],
["V(D)J recombination","Random rearrangement of receptor gene segments that creates T- and B-cell receptor diversity.",["VDJ recombination"]],
["TREC","T-cell receptor excision circle: DNA cut out during TCR rearrangement; measured in the newborn SCID screen.",["TRECs","T-cell receptor excision circles"]],
["SCID","Severe combined immunodeficiency: severe T-cell deficiency, detected by newborn TREC screening.",["severe combined immunodeficiency"]],
["Antigen-presenting cell","Cell (dendritic cell, macrophage, B cell) that shows antigen on MHC to T cells.",["APC"]],
["MHC","Major histocompatibility complex (HLA in humans): class I presents to CD8 T cells, class II to CD4 T cells.",["HLA","major histocompatibility complex","human leukocyte antigen"]],
["CD4 helper T cell","T cell that activates macrophages and B cells and drives inflammation.",["CD4","helper T cell"]],
["CD8 cytotoxic T cell","T cell that kills infected host cells.",["CD8","cytotoxic T cell"]],
["Co-stimulation","Second signal needed for T-cell activation, e.g. CD28 binding B7.",[]],
["Clonal expansion","Proliferation of lymphocytes specific for an antigen after activation.",[]],
["Hemophagocytic lymphohistiocytosis","Life-threatening hyperinflammation when an immune response fails to contract.",["HLH"]],
["Immunoglobulin","Antibody: two heavy and two light chains; isotypes IgM, IgD, IgG, IgA, IgE.",["antibody","antibodies","Ig"]],
["Isotype switching","Change of a B cell from making IgM to IgG, IgA or IgE, driven by T-cell help.",["class switching"]],
["Affinity maturation","Increase in antibody binding strength during a T-dependent response.",[]],
["Memory cell","Long-lived lymphocyte that gives a faster, stronger response on re-exposure.",["memory B cell","memory T cell"]],
["T-dependent response","Antibody response to protein antigen that uses CD4 T-cell help, giving switching, affinity maturation and memory.",[]],
["T-independent response","Antibody response to polysaccharide that cross-links B-cell receptors without T-cell help: mainly IgM, no memory.",[]],
["IVIG","Intravenous immunoglobulin: pooled IgG given as passive immunity or replacement.",["IVIg","SCIG"]],
["Inborn errors of immunity","Single-gene germline defects of the immune system (over 500 known).",["IEI"]],
["X-linked agammaglobulinemia","Block in B-cell development at the pre-B stage, with absent antibodies.",["XLA"]],
["Common variable immunodeficiency","Antibody deficiency with low immunoglobulins and poor vaccine responses.",["CVID"]],
["Active immunization","Protection from antibodies the body makes after a vaccine; slower but lasting.",["active immunity"]],
["Passive immunization","Protection from antibodies given ready-made (immunoglobulin, monoclonal antibody); immediate but short.",["passive immunity"]],
["Vaccine efficacy","Protection measured in controlled studies.",[]],
["Vaccine effectiveness","Real-world protection from a vaccine.",[]],
["Herd immunity","Population protection when enough people are immune that a disease can't spread, protecting those who can't be vaccinated.",[]],
["Basic reproduction number","Average number of people one case infects in a fully susceptible population.",["R0"]],
["Immunization coverage","Proportion of a population (or risk group) that has been immunized.",["vaccine coverage"]],
["Live attenuated vaccine","Weakened live organism vaccine (e.g. MMR, varicella, rotavirus, BCG): strong, lasting immunity but contraindicated in immunocompromised, pregnant and neonatal hosts.",["live vaccine","live vaccines"]],
["Toxoid","Inactivated toxin used as a vaccine (tetanus, diphtheria).",[]],
["Subunit vaccine","Vaccine of purified antigen: protein, polysaccharide or conjugate.",[]],
["Conjugate vaccine","Polysaccharide linked to a carrier protein so T cells help: works in infants, gives memory and reduces carriage.",["conjugate"]],
["Polysaccharide vaccine","Pure capsule polysaccharide vaccine (e.g. Pneu-P-23): T-independent, no memory, not immunogenic under 2.",["Pneu-P-23"]],
["mRNA vaccine","Vaccine delivering messenger RNA (in lipid nanoparticles) that cells translate into the antigen.",[]],
["Viral vector vaccine","Vaccine using a harmless virus to deliver the antigen gene (e.g. some SARS-CoV-2 and Ebola vaccines).",[]],
["Vaccine-associated paralytic polio","Paralytic polio caused by the live oral polio vaccine strain, a risk to immunocompromised contacts.",["vaccine-associated polio"]],
["Pre-exposure prophylaxis","Protection given before an anticipated high-risk exposure, by drug, immunoglobulin or vaccine.",["PrEP"]],
["Post-exposure prophylaxis","Protection given after an exposure but before disease, by drug, immunoglobulin or vaccine.",["PEP"]],
["Varicella zoster immunoglobulin","Immunoglobulin given within 96 hours of varicella exposure to high-risk susceptible people.",["VarIG","VZIG"]],
["Rabies immunoglobulin","Immunoglobulin given with vaccine after a high-risk exposure in people never vaccinated against rabies.",["RIG"]],
["Nirsevimab","Long-acting monoclonal antibody against RSV given to infants; passive protection, not a vaccine.",[]],
["RSV pre-F vaccine","Protein subunit RSV vaccine for older adults and pregnancy (at least 14 days before delivery).",[]],
["Shingles","Reactivation of latent varicella-zoster virus in a dermatome; contact spread unless multidermatomal.",["herpes zoster","zoster"]],
["Koplik spots","Tiny white spots inside the mouth that precede the measles rash.",[]],
["Pertussis","Whooping cough, caused by Bordetella pertussis; most dangerous in infants under 3 months.",["whooping cough"]],
["Encapsulated bacteria","Bacteria with a polysaccharide capsule (pneumococcus, meningococcus, Hib), prevented by conjugate vaccines.",[]],
["Asplenia","Absent or non-functioning spleen, raising the risk of encapsulated-bacteria infection.",[]],
["Purpura fulminans","Rapidly spreading skin hemorrhage and necrosis with sepsis, sometimes requiring amputation.",[]]
]);

// Week 1 · study sheet (organised by idea, not by lecture)
BK.sheets[1]={center:"The physician's tasks",sub:"What kind of problem is it, what could cause it, which tests are worth doing, who is this person, how do we treat, and what larger forces (populations, equity, ethics, history) shape the answer?",
branches:[
{t:"Sorting the presentation",q:"What kind of problem is in front of you, and how fast must you act?",img:"img/w1-mcc-01_p16.jpg",cap:"Life threatening, acute, chronic",n:[
["Form","Symptom (patient perceives), <span class='k'>sign (clinician finds on exam)</span>, test abnormality, or diagnosis (a cause). Diarrhea is a symptom, not a diagnosis."],
["Immediacy","<span class='k'>Life threatening</span>: may cause death, hours–days. Acute: severe, sudden. Chronic: persistent, months. Unstable vitals or confusion → life threatening → <span class='k'>ABCs first</span>."],
["Five types","Undifferentiated (fatigue), single typical (red eye), multisystem, life threatening, preventive care/health promotion (screening, vaccine counselling)."],
["For every presentation","Differential (VITAMIN C&amp;D), history and exam (diagnostic pathway), investigations (toolkit), initial management (Choosing Wisely)."]],
x:"MCC Part 1 at the end of year 4 weights assessment/diagnosis 45%, management 35%."},
{t:"Disease, illness and the person",q:"How does the patient-centred method fit around the diagnostic pathway?",img:"img/w1-pccm-02_p42.jpg",cap:"Stewart's six-component PCCM",n:[
["Tasks","History, physical, investigations, differential, plan with follow-up, all <span class='k'>patient-centred and socially responsible</span>. We treat people, not just disease or illness."],
["Pathway","Stable? (ABCs, vitals) → history (PtID, CC, HPI, PMHx, PSHx, meds, allergies, FHx, SHx, RoS) → physical → differential → investigations."],
["Illness","The patient's own experience: <span class='k'>FIFE</span> = feelings, ideas, function, expectations."],
["Context","<span class='k'>Proximal</span> (modifiable, direct): family, education, work, supports, money. <span class='k'>Distal</span> (non-modifiable, indirect): culture, community, faith, ecosystem, society."],
["Common ground","Agree on problems, goals and roles → mutual decisions. Mr. JS: DKA because he couldn't afford insulin."]]},
{t:"Testing wisely",q:"Which test, if any, will change what you do?",img:"img/w1-dx-03_p41.jpg",cap:"Overlap makes false positives and negatives",n:[
["Differential","Possible causes; VITAMIN C&amp;D plus clues; weigh age, common vs zebra, urgency, treatable. Few clues: <span class='k'>infection/inflammation, neoplasm, metabolic</span>."],
["Toolkit","Lab: biochem, micro, hematology, pathology (autopsy, surgical, cyto). Imaging: X-ray, US, CT, MRI, interventional; nuclear: PET, gamma scans."],
["Choosing Wisely","<span class='k'>Up to 30% unnecessary</span>. Least invasive first; <span class='k'>only tests that change management</span>; healthy + low-risk surgery = no pre-op tests."],
["Probability","Pre-test probability = likelihood before testing. PPV = chance a positive is real. <span class='k'>Low pre-test probability → low PPV</span>."],
["Ordering","ABCDE: acquire, be aware (container, fixative, labels), communicate, diagnose, expedite. Imaging request = consultation; send <span class='k'>creatinine</span>."],
["Tissue","<span class='k'>FNAB first</span> for a mass; core for deeper; punch for skin only; incisional (diagnosis); excisional (diagnosis and/or treatment)."]]},
{t:"The whole patient and the plan",q:"Why this person, why now, what can they still do, and how do we treat them safely?",img:"img/w1-mgmt-05_p21.jpg",cap:"WHO 6 steps of rational prescribing",n:[
["4P grid","Predisposing (<span class='k'>why me?</span>), precipitating (<span class='k'>why now?</span>), perpetuating (why does it continue?), protective (what can I rely on?) × biological, psychological, social."],
["Function","Basic ADLs: ambulating, feeding, dressing, hygiene, continence, toileting. <span class='k'>IADLs</span>: transport, finances, shopping/meals, housework, communication, medications."],
["Benefit vs risk","Primum non nocere; iatrogenic harm (bloodletting, lobotomy). Need diagnosis, natural history, the patient, the options, communication."],
["WHO 6 steps","Problem → objective (curative, symptomatic, preventive) → choice + suitability → start → inform → <span class='k'>monitor (continue, adjust, stop)</span>."],
["Plan","Problem, goals, methods, timeline; follow up for <span class='k'>success and safety</span>. Evidence: systematic reviews top, expert opinion bottom; trials often exclude children, elderly, women."]]},
{t:"Prevention in populations",q:"Where on the disease timeline do you act, and on whom: the few at high risk or everyone?",img:"img/w1-pophealth-06_p14.jpg",cap:"Levels of prevention",n:[
["Transition","Development shifts deaths from infection in the young to <span class='k'>chronic disease in the old</span>. Canada 2012: cancer 30%, heart disease 20%."],
["Levels","<span class='k'>Primordial</span> (no risk factors) · <span class='k'>primary</span> (manage risk factors) · <span class='k'>secondary</span> (early diagnosis) · <span class='k'>tertiary</span> (reduce complications)."],
["Rose","High-risk strategy truncates the tail; population strategy <span class='k'>shifts the whole curve</span>. Prevention paradox: big community gain, little per person. 5 mmHg → stroke deaths −14%."],
["Risk terms","Risk factor (smoking), <span class='k'>risk condition</span> (obesity, pre-diabetes), multimorbidity (2+, none central) vs comorbidity (index disease)."],
["Canadian numbers","Smoking: leading preventable cause of premature death. Hypertension &gt;1 in 5, top reason for drugs. Metabolic syndrome: 3+ → 2–6× MI/stroke."]]},
{t:"Equity, culture, ethics and history",q:"What forces outside the clinic, and inside your own head, shape good care?",img:"img/w1-culture-08_p16.jpg",cap:"Reality, equality, equity, justice",n:[
["SDH","Where people are born, grow, work, live and age: <span class='k'>'your life' = 50%</span> of what makes Canadians sick. Indigenous distal determinants: colonialism, racism, self-determination."],
["Equity","Absence of avoidable, remediable differences between groups. Equality = same; equity = what each needs; justice = barrier removed."],
["Culture","Competence (skill), <span class='k'>safety</span> (spiritually, socially, physically safe), humility (lifelong self-critique), implicit bias (IAT). Refugees: Convention definition, GAR/PSR/claimant, IFHP, interpreters, trauma-informed care."],
["Ethics","Facts vs values; morals vs ethics. Utilitarianism, deontology, <span class='k'>principlism</span> (autonomy, beneficence, non-maleficence, justice). Models: expert, counsellor, teacher, guardian."],
["History","Time and place matter. Humours → germs (Pasteur, Lister, Koch) → biomedical model. Hippocrates: natural causes; <span class='k'>Osler: the individual patient, equanimity</span>."]],
x:"Six-step ethics framework: recognition, designation, evaluation, clarification, determination, implementation."}
]};

// Week 2 · study sheet (organised by idea, not by lecture)
BK.sheets[2]={center:"Building blocks of the body",sub:"Molecules make cells, cells make four tissues, nerve signals drive muscle, anatomy gives the map and imaging the view, and evidence-based medicine decides how we use what we know.",
branches:[
{t:"Molecules and the membrane",q:"What is a cell built from, and how does anything get in or out?",img:"img/w2-homeo-11_p26.jpg",cap:"SGLT symport, Na⁺/K⁺ ATPase, GLUT",n:[
["Building blocks","Micromolecules (<span class='k'>amino acids, monosaccharides, fatty acids + glycerol, nucleotides</span>) → proteins, carbohydrates, lipids, nucleic acids."],
["DNA vs RNA","DNA: deoxyribose, <span class='k'>T</span>, double helix. RNA: ribose, <span class='k'>U</span>, single strand. Nucleoside = base + sugar; nucleotide = + phosphate. One extra base → frameshift (THMD2 case)."],
["Enzymes","Lower activation energy; rate rises with [S] to <span class='k'>Vmax</span> (saturation)."],
["Homeostasis","Steady internal environment (<span class='k'>blood, interstitial fluid, cells</span>); gut lumen and airways count as external."],
["Crossing","Non-polar (O₂, CO₂, steroids) cross the bilayer; ions and glucose need proteins. Diffusion faster with bigger gradient, lipid solubility, surface area; slower with size."],
["Carriers","Uniport (GLUT), symport (SGLT, <span class='k'>secondary active</span>), antiport (<span class='k'>Na⁺/K⁺-ATPase</span>, primary active). Saturation, competition."]],
x:"Water follows solute (osmosis); ECF about 290 mOsM, Na⁺ outside, K⁺ inside."},
{t:"Linings and support tissues",q:"How are epithelium, connective tissue, cartilage and bone built, and what breaks?",img:"img/w2-epith-12_p17.jpg",cap:"Tight, adherens, desmosome, gap",n:[
["Junctions","Apical to basal: <span class='k'>tight</span> (claudins, seal), <span class='k'>adherens</span> (cadherin + actin), <span class='k'>desmosome</span> (cadherin + intermediate filaments), <span class='k'>gap</span> (connexins). Hemidesmosome to basement membrane."],
["Epithelium","Avascular, polarized, on a basal lamina. Name = layers + top-cell shape; six types."],
["Connective tissue","Cells + ECM. Collagen needs <span class='k'>vitamin C</span>; EDS (processing), Marfan (<span class='k'>FBN1</span> fibrillin). Dense regular = tendons; white vs brown fat."],
["Cartilage","Avascular. <span class='k'>Hyaline</span> (II), <span class='k'>elastic</span> (II + elastin), <span class='k'>fibrocartilage</span> (I + II). Appositional vs interstitial growth."],
["Bone","Osteons, Haversian and Volkmann's canals; spongy trabeculae. <span class='k'>Osteoblasts</span> build, <span class='k'>osteocytes</span> sense, <span class='k'>osteoclasts</span> resorb (Howship's lacunae)."]]},
{t:"Muscle: from band to contraction",q:"Which muscle is it, and how does a nerve signal make it shorten?",img:"img/w2-cc2-18_p20.jpg",cap:"E-C coupling steps 1 to 10",n:[
["Three types","Skeletal: striated, many <span class='k'>peripheral</span> nuclei, no gap junctions. Cardiac: striated, branched, one central nucleus, <span class='k'>intercalated discs</span>. Smooth: no striations, dense bodies, caveolae."],
["Sarcomere","Z to Z. <span class='k'>I band and H zone shorten</span>, A band doesn't. Thin: actin, tropomyosin, troponin. Thick: myosin (2 chains, heads with actin and ATPase sites)."],
["Conduction","T-tubules carry the AP inward; triad = T-tubule + 2 terminal cisternae (A–I junction). Cardiac: T-tubules at Z line, diads."],
["E-C coupling","ACh → AP on sarcolemma and T-tubule → <span class='k'>voltage sensor</span> → SR Ca²⁺ channel → <span class='k'>Ca²⁺ binds troponin</span> → heads pull thin filaments to the M line."],
["Relaxation","<span class='k'>Ca²⁺-ATPase</span> pumps Ca²⁺ back into SR; Ca²⁺ leaves troponin; heads detach."]],
x:"Weakness and fatigue can arise anywhere: stroke, cord injury, ALS, MS, Guillain-Barré, myasthenia gravis (NMJ), poisoning, muscular dystrophy."},
{t:"Nerves and their signals",q:"How is a neuron insulated and supported, how does its signal travel, and can it heal?",img:"img/w2-nerve-16_p28.jpg",cap:"Peripheral nerve regeneration",n:[
["Neuron","Nissl bodies and Golgi in the soma, <span class='k'>not the axon</span>; axon hillock; vesicles on microtubules; <span class='k'>neurons don't divide</span>. Motor multipolar, sensory pseudo-unipolar/bipolar."],
["Myelin","<span class='k'>Schwann cell</span>: one segment of one axon (PNS). <span class='k'>Oligodendrocyte</span>: 40–50 segments, many axons (CNS). MS = CNS demyelination; Cx32 clefts → CMT."],
["Glia","Astrocytes: scaffold, K⁺ buffering, <span class='k'>maintain BBB</span> (endothelial tight junctions form it). Microglia: phagocytes. Ependyma: ciliated, moves CSF."],
["Propagation","Local current depolarizes the next patch; behind it Na⁺ channels are <span class='k'>inactivated</span> so it is one-way. Myelin → <span class='k'>saltatory</span> node-to-node."],
["Repair","Schwann cells proliferate, clear myelin with macrophages, guide sprouts; Wallerian degeneration; chromatolysis; shorter internodes. <span class='k'>No CNS repair</span>."]]},
{t:"Describing and seeing the body",q:"How do you name where something is, which system it belongs to, and which scan will show it?",img:"img/w2-systems-20_p26.jpg",cap:"Nine abdominal regions",n:[
["Position and planes","Anatomical position (palms forward). Coronal, sagittal (median), transverse/axial. <span class='k'>Axial scans viewed from the feet</span>: patient's right on your left."],
["Terms","Superior/inferior, anterior/posterior, medial/lateral, proximal/distal, superficial/deep; uni-, bi-, ipsi-, contralateral; movement pairs (abduction, dorsiflexion, supination...)."],
["Abdomen","4 quadrants via umbilicus; 9 regions via midclavicular, subcostal, transtubercular planes. Liver/gallbladder <span class='k'>RUQ</span>, stomach/spleen <span class='k'>LUQ</span>, appendix <span class='k'>RLQ</span>."],
["Systems","Nine systems, each a function + organs. Primary lymphoid = thymus, red marrow. Pure endocrine = pituitary, pineal, thyroid, parathyroids, adrenals."],
["Imaging","X-ray: air black, metal white, 2 views. CT: slices, bone best, <span class='k'>high dose</span>. MRI: no radiation, T2 fluid bright, implants risk. US: fluid black, cheapest, top = near probe."]]},
{t:"Using evidence well",q:"How do you ask, find and judge evidence, and whose knowledge is missing?",img:"img/w2-ebm-22_p2.jpg",cap:"The evidence pyramid as taught",n:[
["EBM","<span class='k'>Research evidence + clinical expertise + patient values</span>; Guyatt 1991."],
["Five A's","Ask (PICO), Acquire, Appraise, Apply, Assess."],
["Pyramid","Guidelines, SR/meta-analysis, RCT, cohort, case-control, case reports/opinion, animal/lab. Best design: therapy <span class='k'>RCT</span>, prognosis <span class='k'>cohort</span>."],
["Search","DynaMed (point of care), Cochrane (reviews), PubMed, Scopus. <span class='k'>OR widens, AND narrows</span>, NOT excludes; quotes, brackets, truncation*."],
["Appraise","Internal vs external validity; selection, allocation, observation, confirmation, confounding, recall, attrition bias."],
["Equity","Epistemic injustice, positionality, evidence gaps; Naicker's antiracism tool; <span class='k'>Two-Eyed Seeing</span>."]]}
]};

// Week 3 · study sheet (organised by idea, not by lecture)
BK.sheets[3]={center:"Genes, growth & nutrition",sub:"Is this child on track, could the cause be genetic, which screen or test answers the question, and is the child getting (and absorbing) what it needs to grow?",
branches:[
{t:"Is development on track?",q:"Which milestones matter, by when must they appear, and how do you turn observations into a number?",img:"img/w3-milestones-28_p8.jpg",cap:"Key milestones, birth to 15 months",n:[
["Nature + nurture","About a quarter of brain development is before birth; first 3 years are foundational; sensitive periods: <span class='k'>use it or lose it</span>. Trajectory and quality (tone, asymmetry) matter more than one milestone."],
["Big milestones","2 mo <span class='k'>social smile</span>, coo · 6 mo transfers · 9 mo <span class='k'>sits, pincer, babble, object permanence</span> · 12 mo walks, <span class='k'>1 word</span> · 18 mo 15–20 words · 2 y <span class='k'>2-word phrases</span>. Intelligible 50% at 2, 75% at 3, 100% at 4 years."],
["Red flags","Any age: <span class='k'>loss of skills</span>, persistent primitive reflexes, no response to sound. Fisted 4 mo · not sitting 9 mo · not pointing or standing 15 mo · <span class='k'>not walking, no words 18 mo</span> · handedness &lt;2 y · no 2-word phrases at 2."],
["Attachment","Asocial (0–6 wk) → indiscriminate (6 wk–6 mo) → <span class='k'>specific (~7 mo): stranger and separation anxiety</span> → multiple (~10–11 mo). Bonding = parent's love; attachment = two-way, shaped in year 1."],
["Corrected age and DQ","Corrected age = chronological age − weeks premature, <span class='k'>until 24 months</span> (vaccines by chronological age). <span class='k'>DQ = DA ÷ CA</span> (÷ corrected age if preterm); <span class='k'>&lt;0.7 = significant delay</span>. George: 9 ÷ 16 = 0.56."]],
x:"The slides disagree on ages; learn the upper limits."},
{t:"Watching, screening and acting",q:"Who gets surveillance, who gets screening, and what happens after a positive screen?",img:"img/w3-milestones-28_p37.jpg",cap:"George's ASQ-3: four areas in the black zone",n:[
["Surveillance","Every child, every visit: <span class='k'>Rourke Baby Record</span> (1 wk–5 y). Parental concerns, history, observation."],
["Screening","Higher-risk children, parent-completed: <span class='k'>Nipissing/Looksee</span> (1 mo–6 y, yes/no) and <span class='k'>ASQ-3</span> (1 mo–5½ y; Yes 10, Sometimes 5, Not yet 0; black = refer, grey = monitor). Neither diagnoses."],
["Delay","Delay in one domain = specific delay; <span class='k'>≥2 domains = global developmental delay</span> (term used under 5 years). ID = 2 SD below the mean + adaptive deficits."],
["Work-up","H&amp;P finds the cause in ~1/3. <span class='k'>Hearing and vision</span> in every speech concern; <span class='k'>microarray first-tier</span> for GDD, ID or ASD; developmental paediatrician or neurologist."],
["Act now","<span class='k'>Refer to early intervention as soon as delay is suspected</span>, before any diagnosis: therapies, social supports, follow-up."]],
x:"Nipissing rule conflicts: one 'no' is positive (Milestones) vs two or more (Nurturing Futures notes)."},
{t:"Reading the family tree",q:"What does a pedigree tell you about how a disease is inherited, and why do relatives look different?",img:"img/w3-pedigree-25_p5.jpg",cap:"Standard pedigree symbols",n:[
["Categories","Single gene (AD, AR, X-linked) · chromosomal · multifactorial · non-mendelian (mitochondrial, triplet repeat, imprinting, UPD). Chromosome anomaly in <span class='k'>half of miscarriages</span>."],
["Suspect it","Delay + dysmorphism + malformations · family history · <span class='k'>recurrent miscarriage → translocation</span> · <span class='k'>consanguinity → AR</span> · founder ancestry (AJ Tay-Sachs, Mediterranean β-thal, SE Asian α-thal, African sickle cell)."],
["Symbols","Square, circle, diamond; filled = affected; slash = deceased (never †). <span class='k'>Consultand</span> = seeks counselling (arrow); <span class='k'>proband</span> = affected person who came to attention (arrow + P). Double line = consanguinity."],
["Patterns","<span class='k'>AD</span>: every generation, male-to-male transmission. <span class='k'>AR</span>: one sibship, consanguinity. <span class='k'>X-linked</span>: males, through carrier females, <span class='k'>never male to male</span>."],
["Why relatives differ","Penetrance = affected at all (retinoblastoma). Expressivity = how much (NF1). Anticipation = earlier each generation (triplet repeats). <span class='k'>Allelic</span>: same gene, different disease (FGFR3). <span class='k'>Locus</span>: different genes, same disease (OI, RP)."]],
x:"Draw 3 generations, Roman numerals, key, family name and date."},
{t:"Screening for genetic disease",q:"Whom do we screen, with what, and when does a screen become a diagnosis?",img:"img/w3-screening-26_p40.jpg",cap:"Prenatal options: non-invasive then invasive",n:[
["Principles","Wilson–Jungner: serious disease with an <span class='k'>asymptomatic stage</span>, acceptable reliable test, <span class='k'>available treatment</span>. Screens find risk, not disease."],
["Newborn","Heel prick shortly after birth. PKU (PAH blocked, BH4 cofactor; Guthrie 1965) started it. Ontario: 28+ metabolic (mostly AR), endocrine, sickle cell, CF, <span class='k'>SCID</span>, critical heart disease, hearing."],
["Carrier","European → CF · <span class='k'>MCV &lt;80</span> or high-risk ancestry → CBC + Hb electrophoresis · AJ → Tay-Sachs, Canavan, FD · French-Canadian → Tay-Sachs (1/14) · Anabaptist → community panels."],
["Before and during pregnancy","<span class='k'>Folic acid 0.8–1 mg/day</span> from 3 months before to end of trimester 1. eFTS 11–13+6 wk: <span class='k'>positive if risk &gt;1:350</span>, screens T18 not T13. Anatomy scan 18–20 wk. NIPT &gt;9 wk, &gt;99% for T21, funded for high risk only."],
["Diagnosis","<span class='k'>CVS 11–13 wk</span> (loss 1/400, placental mosaicism) · <span class='k'>amnio 15–20 wk</span> (loss 1/800). Baseline anomaly risk 2–3% in every pregnancy."]],
x:"Maternal age 35: T21 1:350; age 40: 1:100."},
{t:"Choosing the genetic test",q:"How big is the change you are looking for, and which test can see it?",img:"img/w3-testing-27_p81.jpg",cap:"Test resolution by size of abnormality",n:[
["Karyotype","G-banding, cultured T cells, metaphase. Sees whole chromosomes and changes <span class='k'>&gt;5 Mb</span>; the only routine test that shows structure (translocations)."],
["FISH","Probe for one region: <span class='k'>you must know what you're FISHing for</span>. 22q11.2 deletion (DiGeorge) has a normal karyotype."],
["Microarray","Genome-wide copy number down to ~10 kb; <span class='k'>first test in developmental delay</span> and multiple anomalies. x1 deletion, x3 duplication; VUS needs parental samples."],
["QF-PCR","13, 18, 21, X, Y in <span class='k'>48 h</span>; trisomy = 3 peaks 1:1:1 or 2 peaks 2:1. Follow with a karyotype (translocation) and culture (mosaicism)."],
["Sequencing","Single gene, panel or exome (~1% of genome) to <span class='k'>1 bp</span>. Missense, nonsense (stop), frameshift. A negative result doesn't exclude disease."],
["Trisomy 21","<span class='k'>Nondisjunction 93%</span> (meiosis I, recurrence ≥1%) · <span class='k'>Robertsonian 5%</span> (test parents) · mosaic 2% (milder). Acrocentrics: 13, 14, 15, 21, 22."]],
x:"Turner 45,X: webbed neck, coarctation, streak ovaries. Klinefelter 47,XXY: tall, small testes."},
{t:"Feeding, growth and deficiency",q:"Is the child getting enough of the right things, growing as expected, and if not, why?",img:"img/w3-nutrition-29_l3.jpg",cap:"EAR at the median, RDA at +2 SD",n:[
["Nutrients","Carbohydrate 4, protein 4, <span class='k'>fat 9</span>, alcohol 7 kcal/g. Fat-soluble: A, D, E, K. <span class='k'>RDA = EAR + 2 SD</span> (97.5% of people); AI when no EAR; UL = safe ceiling."],
["Infant feeding","<span class='k'>Exclusive breastfeeding to 6 months</span>, continue to 2 years; fed is best. <span class='k'>Vitamin D for every breastfed baby</span>; iron-rich foods from 6 months. Poor gain on formula: check preparation first. No honey &lt;12 months."],
["Normal growth","Lose 5–10%, regain by 10–14 days; <span class='k'>double by 4–5 mo, triple by 1 y</span>. Length 50 cm → 100 cm at 4 y. WHO charts, Fenton for preterm, correct age to 2 y; <span class='k'>trend over single points</span>."],
["Faltering growth","Intake (<span class='k'>most common</span>), increased needs, losses/malabsorption, altered potential. <span class='k'>Wasting</span> = low weight-for-height, reversible; <span class='k'>stunting</span> = low height-for-age, not. Marasmus = skin and bones; kwashiorkor = edema."],
["Deficiencies","Screen: CBC, ferritin, 25-OH vit D, zinc, albumin, TSH. Iron 3–6 mg/kg/day elemental; vit D 400–5000 IU; zinc 1 mg/kg. <span class='k'>Rickets</span> (D), night blindness (A), scurvy (C), vit K bleeding in breastfed newborn, goat milk → folate."]],
x:"Cow's milk protein enteropathy: mother goes dairy-free + calcium and keeps breastfeeding."}
]};

// Week 4 · study sheet (organised by idea, not by lecture)
BK.sheets[4]={center:"Children, teens & immunity",sub:"Is this child's thinking, behaviour and development on track for their age and setting, what in their world is shaping it, how do you talk with a teen, and how do immunity and vaccines protect them?",
branches:[
{t:"How school-age children think and learn",q:"What can a child of this age understand, and what does school demand of them?",n:[
["Piaget","Sensorimotor 0–2 → <span class='k'>preoperational 2–7</span> (symbolic, egocentric, fooled by looks) → <span class='k'>concrete operations 7–11</span> (conservation, reversibility) → formal operations 12+ (abstract)."],
["Explaining illness","Preschool semi-logical thinking breeds self-blame: say plainly that <span class='k'>it is not their fault</span>."],
["School demands","Grade 3–4: from learning to read to <span class='k'>reading to learn</span>; specific learning disorder ≈ 2 grades below expectation."],
["DCD","5–6%; all 4 DSM-5 criteria; MABC-2 by PT/OT but <span class='k'>diagnosed by a physician</span> after excluding CP, ASD, vision problems; OT/PT, typing, scribe, extra time."],
["Readiness","Physical (hearing, vision), attitude, attention, emotional (separation), cognitive, cultural, academic. Not ready → smaller groups, remediation, delayed entry, talk to the school."]]},
{t:"Behaviour, attention and function",q:"Is the behaviour typical for the developmental age, and is it impairing function?",img:"img/w4-adhd-33_p7.jpg",cap:"ADHD criterion A, with B to E below",n:[
["The first question","Typical → <span class='k'>reassure + anticipatory guidance</span>; atypical → OPQRSTAAA (S = severity = impairment), development, family/social risks and barriers, exam (pain → irritability, dysmorphic features)."],
["ADHD","&gt;6 months, <span class='k'>≥6 symptoms</span> in a domain beyond developmental level; onset <span class='k'>&lt;12</span>; <span class='k'>≥2 settings</span>; impairment; not better explained. No impairment, no diagnosis. Mimics: OSA, absence seizures, thyroid, anemia, hearing/vision, anxiety, trauma, LD."],
["Infants","Colic: up to 20%, Rome IV (all 3, <span class='k'>&lt;5 months</span>), reassure, caregiver breaks, no probiotics. Headbanging (first 2 y): attention, avoidance, self-soothing → connect then redirect. Self-stimulation can mimic seizures."],
["Toddlers and school-age","Tantrums 18 mo–3 y, <span class='k'>&lt;5 min</span>; breath-holding ↔ <span class='k'>iron deficiency anemia</span>; rule out sensory, communication, ACEs. Non-compliance: age-appropriate? skill deficit? School avoidance 5%: anxiety, bullying, LD → early return."],
["Plan","Readiness and barriers; <span class='k'>Triple P, Incredible Years</span>, Collaborative Problem Solving; community resources; follow-up. ADHD: multimodal, ~90% respond to a stimulant."]]},
{t:"Delay, disability and autism",q:"Which domains are delayed, what is the developmental age, what do you test, and who do you refer to now?",img:"img/w4-disab-37_p39.jpg",cap:"DSM-5 autism criteria",n:[
["Labels change","<span class='k'>GDD = EDI</span> (newer): &gt;1 domain delayed, some catch up. ID = <span class='k'>IQ &lt;70 + adaptive deficits</span>, confirmed only by psychoeducational assessment (~age 8). IDD start before 18."],
["Clues","Language is the <span class='k'>best indicator of intellect</span>: ask how the child communicates. Intelligible 50/75/100% at 2/3/4 y. Pointing to request 12–14 mo, to share ~16 mo. <span class='k'>Regression at any age</span>."],
["Work-up","Hearing, vision, genetic testing; cause found in &lt;50% mild, &gt;75% severe."],
["Refer early","Speech (tykeTALK), <span class='k'>Children's Treatment Centre</span> (OHIP PT/OT), daycare, EarlyON, library: <span class='k'>don't wait for a diagnosis</span>."],
["Autism","M-CHAT = Level II autism-specific screen. Red flags: joint attention, hand as tool, no response to name. DSM-5: <span class='k'>all 3 of A + ≥2 of 4 of B</span>."],
["Families","Warning phrase, silence, follow-up; address the child directly; don't assume incapacity; respite, funding, DSO for adult transition."]]},
{t:"The child in context",q:"What in this family's living conditions is shaping the problem, and where upstream could you act?",img:"img/w4-socped-34_p10b.jpg",cap:"Upstream, midstream and downstream interventions",n:[
["SDH","WHO: conditions in which people are born, grow, work and age. Health Canada's <span class='k'>12</span>. Not good or bad in themselves; <span class='k'>associations, not guarantees</span>."],
["Numbers","Montreal rich vs poor: <span class='k'>10.6 y</span> life expectancy; housing insecure = &gt;30% of income; Canada 8th vs Indigenous 33rd on HDI."],
["Models","Medical (cells), lifestyle (choices), living conditions (income, housing, food): <span class='k'>nested</span>."],
["Life course","ACEs before 18, toxic stress; latency, accumulation, pathways; timely support changes outcomes."],
["Upstream","Causes of the causes (macro policy) → midstream causes → downstream effects (access to services)."]]},
{t:"The well visit and the teen interview",q:"What do you check at this age, and how do you get a teenager to talk?",img:"img/w4-adol-38_p25.jpg",cap:"SCOFF and a growth chart with weight falling across percentiles",n:[
["Well child","Growth, concerns, nutrition (milk ~500 mL, no juice), injury prevention, development, exam (red reflex, corneal light/cover-uncover, tonsils, BP from 3 if at risk). WHO charts; correct to 24–36 mo; <span class='k'>BMI best after 10</span>."],
["Schedule","2-4-6 mo DTaP-IPV-Hib; 1 y MMR, Men-C-C, Pneu-C; 15 mo varicella; 4 y MMRV + Tdap-IPV; grade 7 Hep B, Men-C-ACYW, HPV-9; 14 y Tdap."],
["Teen stages","Early 11–14 concrete; middle 14–17 abstract but not applied in the moment; late 18+; brain matures ~<span class='k'>25</span>."],
["SSHADESS","Strengths, School, Home, Activities, Drugs, Emotions/eating, Sexuality, Safety. <span class='k'>Strengths first, school before home</span>; abuse asked under safety."],
["Confidentiality","Explain first, see the teen alone. Limits: <span class='k'>abuse under 16</span>, serious risk to self or others (± impaired driving)."],
["Screens","CRAFFT, PHQ-9, GAD-7, C-SSRS, <span class='k'>SCOFF ≥2</span>. Half of youth who died by suicide saw primary care in the prior month."],
["Sexual health","7 P's; STI screen yearly and each new partner; <span class='k'>IUD or implant first</span>. Consent: &lt;12 never; 12–13 within 2 y; 14–15 within 5 y; 16+; never exploitative &lt;18."]]},
{t:"From immunity to vaccines",q:"Which arm of immunity is involved, and which vaccine or immunoglobulin protects this person in this time window?",img:"img/w4-vacc-41_p35.jpg",cap:"Polysaccharide versus conjugate vaccine responses",n:[
["Two arms","Innate: always there, patterns, no memory (neutrophils, complement, NK). Adaptive: specific, diverse, <span class='k'>memory</span>; only 2 receptor types (Ig, TCR)."],
["T and B cells","Thymic positive/negative selection; <span class='k'>TRECs</span> = newborn SCID screen. MHC II → CD4, MHC I → CD8. IgM first; <span class='k'>IgG crosses placenta</span>; T help → switching, affinity, memory."],
["Herd immunity","Threshold rises with R0; measles R0 12–18 → <span class='k'>≥95%</span> coverage."],
["Vaccine types","Live (MMR, varicella, rotavirus, BCG, OPV): <span class='k'>not for immunocompromised, pregnant, neonates</span>. Toxoid: tetanus, diphtheria. Conjugate (Hib, pneumococcal, meningococcal) = PS + protein: works &lt;2 y, memory, herd effect."],
["Diseases still seen","Measles (Canada 2025: 5,462 cases, elimination lost), varicella, mumps, pertussis (infants &lt;3 mo; Tdap every pregnancy 27–32 wk), RSV (maternal pre-F, nirsevimab), influenza, encapsulated bacteria."],
["PEP windows","Measles: MMR <span class='k'>≤72 h</span>, IG ≤6 d. Varicella: vaccine 3–5 d, VarIG <span class='k'>≤96 h</span>. Hep A: ≤2 wk. Rabies: 4 doses ± RIG if unvaccinated."]]}
]};

/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"approach",title:"A patient walks in with a problem",q:"How urgent is it, what kind of problem is it, and what's the plan?",
sum:["<b>Stable first:</b> <span class='k'>unstable vitals or confusion = life threatening → ABCs before anything else</span>.",
"<b>Name it:</b> symptom (patient perceives), sign (you find), test abnormality or diagnosis. Diarrhea is a symptom, not a diagnosis.",
"<b>For every presentation:</b> differential (VITAMIN C&amp;D) → history and exam (diagnostic pathway) → investigations (toolkit) → initial management (Choosing Wisely).",
"<b>Patient-centred throughout:</b> disease and illness, the whole person, <span class='k'>common ground</span> on problems, goals and roles."],
br:[
{n:"Life threatening",tell:"Unstable vitals, confusion, collapse: may cause death in hours to days",l:["w1-mcc","w1-pccm"],r:[
["tell","Sudden loss of consciousness, vomiting blood, allergic reaction"],
["do","<span class='k'>ABCs: Airway patent? Breathing exchanging air? Circulation intact?</span> Then vitals, then history"],
["watch","Bloody diarrhea and vomiting alone is acute; add BP 70, HR 140 and confusion and it is <span class='k'>life threatening</span>"],
["trap","Starting the full patient-centred interview before the ABCs"]]},
{n:"Build the differential",tell:"Stable patient with a complaint",l:["w1-mcc","w1-pccm","w1-dx"],r:[
["tell","<span class='k'>Undifferentiated</span> (fatigue, weight loss) → wide net; <span class='k'>single typical</span> (red eye, knee swelling) → one system; multisystem → one cause or several"],
["do","History in order: PtID, CC, HPI, PMHx, PSHx, meds, allergies, FHx, SHx, RoS"],
["do","<span class='k'>VITAMIN C&amp;D</span>: vascular, infection/inflammation, trauma/toxic, autoimmune, metabolic, iatrogenic, neoplastic, congenital, degenerative"],
["tell","Weigh age and gender, common vs zebra, urgency, treatable. Fever + neck nodes → infection; skin lesion + nodes, no fever → tumour"]]},
{n:"Choose the tests",tell:"You have a differential and a favoured diagnosis",l:["w1-dx","w2-imaging"],r:[
["test","<span class='k'>Only tests that change management; least invasive first</span>. Up to 30% of tests and treatments are unnecessary"],
["tell","<span class='k'>Low pre-test probability → low PPV</span>: most positives come from the healthy majority"],
["do","ABCDE: acquire, be aware (container, fixative, labels), communicate, diagnose, expedite. Imaging request = consultation; send <span class='k'>creatinine</span> for contrast"],
["test","Imaging: X-ray (2 views), CT (bone best, <span class='k'>high dose</span>), MRI (no radiation, implant risk), US (cheapest, fluid black)"],
["test","A mass: <span class='k'>FNAB first</span>; core for deeper; punch for skin; excisional = diagnosis and/or treatment"],
["trap","Testing to reassure a low-risk patient: more tests don't reduce anxiety or change outcomes"]]},
{n:"Understand the person",tell:"Why this person, why now, and why might the plan fail?",l:["w1-pccm","w1-bps","w1-culture"],r:[
["do","Illness: <span class='k'>FIFE</span> = feelings, ideas, function, expectations"],
["tell","Context: <span class='k'>proximal</span> (family, work, money, supports: modifiable) and <span class='k'>distal</span> (culture, community, faith, society)"],
["do","<span class='k'>4P grid</span>: predisposing (why me?), precipitating (why now?), perpetuating (why does it continue?), protective × bio, psych, social"],
["test","Function: basic ADLs (DEATH) and IADLs (SHAFT) decide whether home is safe"],
["watch","Mr. JS: DKA because he <span class='k'>couldn't afford insulin</span>. Culture gaps risk misdiagnosis, non-adherence and inadequate consent"]]},
{n:"Make the plan",tell:"Diagnosis in hand: choose, start and follow a treatment",l:["w1-mgmt","w2-ebm","w1-pccm"],r:[
["tell","Benefit vs risk needs an accurate diagnosis, its natural history, the patient, the options and clear communication"],
["do","<span class='k'>WHO 6 steps</span>: problem → objective (curative, symptomatic, preventive) → choice + suitability → start → inform → monitor"],
["do","Plan = problem, goals, methods, timeline; <span class='k'>follow up for success and for safety</span>"],
["tell","<span class='k'>EBM = evidence + clinical expertise + patient values</span>; ask (PICO), acquire, appraise, apply, assess. Therapy → RCT; prognosis → cohort"],
["watch","Trials often exclude children, the elderly and women: check your patient resembles the study"]]},
{n:"No complaint: prevention",tell:"Screening, vaccine counselling, a well visit",l:["w1-mcc","w1-pophealth"],r:[
["tell","<span class='k'>Preventive care/health promotion</span> is its own presentation type: Pap test, fecal blood, lipids, vaccine counselling"],
["tell","Levels: primordial (no risk factors) · primary (manage risk factors) · secondary (early diagnosis) · tertiary (limit complications)"],
["tell","Rose: high-risk strategy treats the tail; population strategy <span class='k'>shifts the whole curve</span>. Prevention paradox: big community gain, little per person"]]}
],foot:"MCC Part 1 at the end of year 4 weights assessment/diagnosis 45% and management 35%: the same steps, every presentation."},

{id:"wellchild",title:"A well-child or adolescent visit",q:"What do you check at this age, and which finding makes you act?",
sum:["<b>Six goals:</b> growth, caregiver concerns, nutrition, safety and injury prevention, milestones, physical development. <span class='k'>Rourke Baby Record</span> to 5 years.",
"<b>Growth:</b> WHO charts; <span class='k'>correct for prematurity until 24 months, never for vaccines</span>; the trend beats any single point; BMI after age 10.",
"<b>Vaccines on the Ontario schedule:</b> 2, 4, 6, 12, 15, 18 months, 4 years, Grade 7, 14 years.",
"<b>Ask every family</b> about difficulty making ends meet or food insecurity (it's on the Rourke)."],
br:[
{n:"Infant",tell:"Birth to 12 months: feeding, weight gain, first milestones",l:["w3-feeding","w3-milestones","w4-periodic","w3-nurture"],r:[
["do","<span class='k'>Exclusive breastfeeding to 6 months</span>; <span class='k'>vitamin D for every breastfed baby</span>; iron-rich foods from 6 months; no honey before 12 months"],
["tell","Lose 5–10%, back to birth weight by 10–14 days; <span class='k'>double by 4–5 months, triple by 1 year</span>"],
["tell","2 mo social smile · 9 mo sits, pincer, babbles · 12 mo walks, 1 word"],
["watch","Fisted at 4 months, not sitting at 9, <span class='k'>any loss of skills</span>"],
["test","Poor gain on formula: <span class='k'>check how it's prepared first</span>"],
["do","DTaP-IPV-Hib at 2, 4, 6 months; Pneu-C at 2 and 4 months; rotavirus by mouth at 2, 4, 6 months"]]},
{n:"Toddler and preschool",tell:"1 to 5 years: Rourke at 18 months (enhanced), 2, 3, 4, 5 years",l:["w4-periodic","w4-behav","w3-milestones","w3-feeding"],r:[
["tell","Rourke items are set <span class='k'>after</span> typical acquisition: <span class='k'>any missing item → assess further</span>. 2 y combines 2 words · 3 y 5-word sentences · 4 y 3-part directions · 5 y hops on 1 foot"],
["do","About 500 mL of milk a day; avoid juice and sugary drinks; Canada's Food Guide; dentist and fluoride; no OTC cough and cold medicine"],
["test","Exam: red reflex and visual acuity, <span class='k'>corneal light reflex and cover-uncover</span>, tonsils and sleep-disordered breathing; BP, anemia and lead if at risk"],
["tell","Tantrums are common at 18 months–3 years, usually &lt;5 minutes; 25–35% of toddlers are called picky, and most grow normally"],
["watch","Breath-holding spells can go with iron deficiency anemia"],
["do","1 year MMR, Men-C-C, Pneu-C; 15 months varicella; 18 months DTaP-IPV-Hib; <span class='k'>4 years MMRV + Tdap-IPV</span>"]]},
{n:"School age",tell:"6 to 12 years: school, friends, concrete thinking",l:["w4-school","w4-adhd","w4-behav","w4-disab"],r:[
["tell","Piaget's <span class='k'>concrete operations (7–11)</span>: conservation, reversibility, other viewpoints. Preschoolers may think an illness is their fault"],
["watch","Problems surface as demands rise: a reading disability may not show until grade 3–4, <span class='k'>from 'learning to read' to 'reading to learn'</span>"],
["test","Learning disability or ID: psychoeducational assessment through the school, <span class='k'>grade 3 / age 8 at the earliest</span>"],
["do","School avoidance (5%): look for anxiety, bullying, learning or language disorder; <span class='k'>early return to school is the goal</span>"]]},
{n:"Adolescent",tell:"Growth, confidentiality and a psychosocial screen at every visit",l:["w4-adol","w4-periodic"],r:[
["do","State <span class='k'>confidentiality and its limits</span> with the parent present, then see the teen alone"],
["do","<span class='k'>SSHADESS</span>: strengths, school, home, activities, drugs, emotions/eating/depression, sexuality, safety. School before home"],
["test","Follow-up tools: PHQ-9, GAD-7, C-SSRS (suicide), <span class='k'>CRAFFT</span> (substances), <span class='k'>SCOFF ≥2</span> (eating disorder)"],
["do","Sexual health (7 P's); STI screen yearly and with each new partner; <span class='k'>IUD or implant first</span> for contraception"],
["do","Grade 7: Hep B, Men-C-ACYW, HPV-9; Tdap at 14"],
["watch","<span class='k'>Half of youth who died by suicide saw primary care in the month before</span>; vague headache, fatigue or abdominal pain can be the hidden agenda"]]},
{n:"Social risk",tell:"Low income, housing or food insecurity, adverse childhood experiences",l:["w4-socped","w3-nurture","w1-pophealth"],r:[
["tell","Health Canada's <span class='k'>12 social determinants</span>: income, employment, education, childhood experiences, environments, supports, behaviours, access, biology, gender, culture, race/racism"],
["watch","<span class='k'>ACEs: toxic stress alters brain architecture</span>; effects can be latent, cumulative or pathway"],
["tell","Housing insecure = &gt;30% of income on housing, crowding or substandard conditions"],
["do","Add social determinants resources to the plan, alongside medical referrals"],
["trap","SDH are associations, not destiny: assuming a poor outcome is bias"]]}
],foot:"A missed milestone moves you to 'Development seems off'; an exposure or a hesitant parent to 'A vaccine or exposure question'."},

{id:"delay",title:"Development seems off",q:"Is it normal variation, a specific delay or more, and what do you do before you know?",
sum:["<b>Surveillance for every child</b> (Rourke); <b>screening</b> for higher risk (Nipissing/Looksee, ASQ-3; M-CHAT for autism). <span class='k'>Screens don't diagnose</span>.",
"<b>Count the domains:</b> <span class='k'>one = specific delay; ≥2 = global developmental delay</span> (newer term: early developmental impairment).",
"<b>DQ = developmental age ÷ chronological age</b> (corrected age if preterm); <span class='k'>&lt;0.7 = significant delay</span>.",
"<b>Refer to early intervention as soon as delay is suspected</b>, before any diagnosis."],
br:[
{n:"Preterm, catching up",tell:"Born early, behind for chronological age",l:["w3-milestones","w3-nurture"],r:[
["test","<span class='k'>Corrected age = chronological age − weeks premature</span>, until 24 months"],
["tell","6 months old, born at 32 weeks: corrected 4 months, meets 4-month items → on track"],
["do","Routine surveillance; plot growth at corrected age"],
["trap","<span class='k'>Delaying vaccines for prematurity</span>: they follow chronological age"]]},
{n:"Speech or language",tell:"Few words, not combining, hard to understand",l:["w3-milestones","w4-disab","w3-nurture"],r:[
["watch","No babbling at 9 months · <span class='k'>no words at 18 months · no 2-word phrases at 2</span> · not intelligible at 3"],
["tell","Intelligible to strangers 50% at 2, 75% at 3, 100% at 4. Ask 'How does your child communicate with you?'"],
["test","<span class='k'>Hearing test in every speech concern</span>, and vision"],
["do","Speech-language pathology (tykeTALK in London)"]]},
{n:"Two or more domains",tell:"Olivia, 18 months: 3 words, not walking, failed 5 Nipissing items",l:["w4-disab","w3-milestones","w3-testing","w3-nurture"],r:[
["tell","Developmental age 12–15 months → <span class='k'>early developmental impairment</span> (global developmental delay)"],
["test","<span class='k'>Hearing + vision + genetic testing</span>: microarray is first-tier for GDD, ID or autism"],
["do","SLP, Children's Treatment Centre (OHIP-covered PT, OT), high-quality daycare, EarlyON, library programs"],
["watch","Not every child with GDD has ID later. Cause found in <span class='k'>&lt;50% of mild, &gt;75% of severe</span> disability"],
["tell","<span class='k'>ID = IQ &lt;70 + adaptive deficits</span>, diagnosed by psychoeducational assessment"]]},
{n:"Social communication",tell:"Cole, 18 months: no response to name, no eye contact, uses your hand as a tool",l:["w4-disab","w3-milestones"],r:[
["watch","<span class='k'>Joint attention is key</span>: pointing to request (12–14 mo) and to show (14–16 mo); no response to name by 12 mo; no pretend play by 18 mo; regression"],
["test","<span class='k'>M-CHAT</span>: an autism-specific screener"],
["do","<span class='k'>All at once</span>: paediatrics or ASD hub, SLP, OT, audiology; early intervention while waiting"],
["tell","DSM-5: all 3 social-communication deficits + ≥2 restricted, repetitive behaviours"]]},
{n:"Attention or behaviour",tell:"Teacher reports fidgeting, distraction, unfinished work",l:["w4-adhd","w4-behav","w4-school"],r:[
["tell","Typical for developmental age? Reassure and give anticipatory guidance. Atypical? Assess for an underlying disorder"],
["test","ADHD: <span class='k'>&gt;6 months, 6+ symptoms, some before 12, ≥2 settings, functional impairment</span>, not better explained"],
["test","Parent, child and teacher, rating scales (SNAP-IV); ask 'What is homework like?' rather than yes/no checklists"],
["watch","Mimics: sleep apnea, absence seizures, hearing or vision loss, thyroid, anemia, drugs, trauma, anxiety, learning disorder"],
["do","Multimodal: psychoeducation, parent training, school accommodation; <span class='k'>90% respond to amphetamine or methylphenidate</span>"],
["trap","<span class='k'>Without impairment, there is no diagnosis</span>"]]},
{n:"Motor coordination",tell:"Clumsy, messy handwriting, avoids gym",l:["w4-school","w4-disab"],r:[
["tell","<span class='k'>Developmental coordination disorder</span>: 5–6% of school-age children; all 4 DSM-5 criteria"],
["do","OT and PT assessment (MABC-2); scribe, typing, extra time, modified gym"],
["watch","Your job is to rule out cerebral palsy, muscular dystrophy and vision loss. <span class='k'>Hand preference before 2 = hemiplegia</span>; frog legs or scissoring"]]}
],foot:"Loss of skills at any age is a red flag: never wait and see. Giving the news: sit down, give a warning phrase, get to the point, and meet the family where they are."},

{id:"genetic",title:"Could this be genetic?",q:"What points to a genetic cause, and which screen or test answers the question?",
sum:["<b>Suspect it:</b> <span class='k'>delay + dysmorphism + malformations</span>, family history, recurrent miscarriage, consanguinity, founder ancestry.",
"<b>Draw 3 generations first:</b> the pattern points to the mechanism.",
"<b>Screen vs diagnose:</b> <span class='k'>screens find risk, not disease</span>; a positive screen needs a diagnostic test.",
"<b>Match the test to the size of the change:</b> <span class='k'>karyotype &gt;5 Mb · microarray ~10 kb · sequencing 1 bp</span>."],
br:[
{n:"Read the pedigree",tell:"The same condition in several relatives",l:["w3-pedigree","w3-genetics"],r:[
["tell","<span class='k'>AD</span>: every generation, male-to-male. <span class='k'>AR</span>: one sibship, consanguinity. <span class='k'>X-linked</span>: males, through carrier females, never male to male"],
["watch","Skips a generation → incomplete penetrance (retinoblastoma). Severity varies → expressivity (NF1). Earlier each generation → anticipation (fragile X, Huntington)"],
["trap","<span class='k'>Consultand</span> seeks counselling (arrow); <span class='k'>proband</span> is the affected person who came to attention (arrow + P). Deceased = slash, never †"]]},
{n:"Delay or anomalies",tell:"GDD, ID, autism or multiple congenital anomalies",l:["w3-testing","w3-nurture","w4-disab","w4-immuno"],r:[
["test","<span class='k'>Chromosomal microarray first</span> (not MRI, a panel or a karyotype). x1 = deletion, x3 = duplication; a VUS needs parental samples"],
["test","FISH only when <span class='k'>you know what you're FISHing for</span>: 22q11.2 deletion has a normal karyotype"],
["watch","22q11.2 deletion is also a syndromic combined immune deficiency"],
["trap","A negative result doesn't exclude disease: Olivia's cause was never found"]]},
{n:"Suspected trisomy",tell:"Newborn features or a prenatal finding",l:["w3-testing","w3-screening"],r:[
["test","<span class='k'>QF-PCR in 48 h</span> (13, 18, 21, X, Y): trisomy = 3 peaks 1:1:1 or 2 peaks 2:1"],
["test","Then a karyotype: <span class='k'>nondisjunction 93% · Robertsonian 5% (test the parents) · mosaic 2%</span>"],
["tell","T13 midline defects, polydactyly · T18 clenched fingers, rocker-bottom feet · Turner webbed neck, coarctation"]]},
{n:"Newborn screen",tell:"Heel prick shortly after birth",l:["w3-screening","w4-immuno"],r:[
["tell","Wilson–Jungner: <span class='k'>serious, asymptomatic stage, reliable test, available treatment</span>"],
["tell","Ontario: 28+ metabolic, endocrine, sickle cell, CF, <span class='k'>SCID</span>, critical heart disease, hearing. PKU started it (Guthrie, 1965)"],
["test","SCID is screened with <span class='k'>TRECs</span>, the DNA circles cut out as the T-cell receptor rearranges"],
["trap","Treating a positive screen as a diagnosis"]]},
{n:"Planning a pregnancy",tell:"Ancestry, family history, risk factors",l:["w3-screening","w3-genetics"],r:[
["test","Carriers by ancestry: European → CF · <span class='k'>MCV &lt;80</span> → CBC + Hb electrophoresis · Ashkenazi → Tay-Sachs, Canavan, FD · French-Canadian → Tay-Sachs"],
["do","<span class='k'>Folic acid 0.8–1 mg/day</span> from 3 months before conception to the end of trimester 1"],
["watch","<span class='k'>Recurrent miscarriage → balanced translocation</span>; consanguinity → AR"]]},
{n:"Pregnant",tell:"Screening first, diagnosis if positive",l:["w3-screening","w3-testing"],r:[
["test","eFTS 11–13+6 weeks: <span class='k'>positive if risk &gt;1:350</span>; screens T18 not T13. NIPT &gt;9 weeks, &gt;99% for T21. Anatomy scan 18–20 weeks"],
["test","<span class='k'>CVS 11–13 weeks</span> (loss 1/400, placental mosaicism) · <span class='k'>amnio 15–20 weeks</span> (loss 1/800)"],
["tell","Baseline anomaly risk 2–3% in every pregnancy; &gt;97% have a normal outcome"]]}
],foot:"Clinical genetics works with genetic counsellors: a result changes care for the whole family, not just the patient."},

{id:"tissue",title:"A tissue under the microscope",q:"Which of the four basic tissues is it, and which subtype?",
sum:["<b>H&amp;E:</b> <span class='k'>hematoxylin stains acids (nuclei) blue; eosin stains proteins pink</span>.",
"<b>Four basic tissues:</b> epithelium lines, connective tissue supports, muscle contracts, nerve signals.",
"<b>Read it in order:</b> are the cells packed or scattered in matrix? Striations? Where is the nucleus, and what shape? Are fibres parallel?"],
br:[
{n:"Epithelium",tell:"Cells packed edge to edge on a basal lamina, free surface",l:["w2-epith"],r:[
["tell","Avascular and polarized; the capillaries are in the lamina propria below"],
["test","<span class='k'>Name = layers + shape of the top cells</span> (judge by nucleus: flat, round, tall)"],
["tell","Simple squamous: diffusion (alveoli, endothelium) · cuboidal: kidney tubules · columnar: gut · stratified squamous: skin · pseudostratified: airways · transitional: bladder"],
["tell","Junctions, apical to basal: <span class='k'>tight · adherens · desmosome · gap</span>; hemidesmosome to the basement membrane"],
["trap","Skin's basal cells are cuboidal but it is <span class='k'>stratified squamous</span>: name by the top layer"]]},
{n:"Connective tissue proper",tell:"Scattered cells in fibres and ground substance",l:["w2-ct"],r:[
["test","How many cells, how much fibre, are fibres parallel?"],
["tell","Loose (under epithelia) · dense irregular (dermis, capsules) · <span class='k'>dense regular (tendons, ligaments)</span> · reticular (marrow, nodes, spleen)"],
["tell","White fat unilocular (storage); <span class='k'>brown fat multilocular, mitochondria-rich (newborn heat)</span>"],
["watch","Torn ACL: dense regular, few cells, no stem cells → doesn't heal; graft"],
["watch","Collagen needs <span class='k'>vitamin C</span>; Ehlers-Danlos (processing), Marfan (FBN1), scleroderma (excess collagen)"]]},
{n:"Cartilage",tell:"Cells in lacunae, smooth matrix, no vessels",l:["w2-bone"],r:[
["tell","<span class='k'>Hyaline</span> (type II): trachea, articular ends, growth plates · <span class='k'>elastic</span> (II + elastin): epiglottis, ear · <span class='k'>fibrocartilage</span> (I + II, cells in rows): discs, tendon insertions"],
["watch","Avascular, so joint cartilage heals poorly"]]},
{n:"Bone",tell:"Mineralized lamellae with osteocytes in lacunae",l:["w2-bone"],r:[
["tell","Compact: <span class='k'>osteons</span> (Haversian canal, concentric lamellae, Volkmann's canals). Spongy: trabeculae with marrow between"],
["tell","<span class='k'>Osteoblasts build, osteocytes sense, osteoclasts resorb</span> (Howship's lacunae)"],
["tell","Intramembranous (skull, clavicle) vs endochondral (long-bone length): achondroplasia shortens only the endochondral bones"],
["do","Fracture repair comes from osteoprogenitors in periosteum and endosteum"]]},
{n:"Muscle",tell:"Long contractile cells: look for striations and nuclei",l:["w2-muscle","w2-cc2"],r:[
["test","<span class='k'>Skeletal: striated, many peripheral nuclei · cardiac: striated, branched, one central nucleus, intercalated discs · smooth: no striations, spindle, central nucleus</span>"],
["tell","Sarcomere = Z to Z; <span class='k'>I band and H zone shorten, A band doesn't</span>"],
["tell","Triads at the A–I junction (skeletal), diads at the Z line (cardiac), caveolae (smooth)"],
["tell","<span class='k'>Ca²⁺ binds troponin</span> → myosin heads pull thin filaments; Ca²⁺-ATPase pumps it back to relax"]]},
{n:"Nerve",tell:"Neurons with Nissl bodies, axons, glia and myelin",l:["w2-nerve","w2-cc1"],r:[
["tell","Nissl bodies and Golgi in the soma, <span class='k'>not the axon</span>; neurons don't divide"],
["tell","<span class='k'>Schwann cell: one segment of one axon (PNS). Oligodendrocyte: many axons (CNS)</span>. Nodes → saltatory conduction"],
["tell","Astrocytes maintain the BBB and buffer K⁺; microglia phagocytose; ependyma moves CSF"],
["watch","<span class='k'>PNS can regrow</span> (Wallerian degeneration, Schwann cells guide sprouts); <span class='k'>CNS can't</span>. MS = CNS demyelination"]]}
],foot:"Fibroblasts, chondroblasts, osteoblasts, fat and muscle cells all come from one mesenchymal cell: cartilage and bone are specialized connective tissue."},

{id:"ethics",title:"A hard decision with a patient or family",q:"Is it a question of fact or value, whose values count, and how do you reach a decision you can defend?",
sum:["<b>Facts aren't values:</b> <span class='k'>'ought' can't be derived from 'is'</span> (Hume). Morals are personal and intuitive; ethics is deliberate reasoning.",
"<b>Slow down for complex decisions:</b> intuition is fast and error-prone; deliberation is slow and reliable.",
"<b>Six steps:</b> <span class='k'>recognition → designation → evaluation</span> (identify the problem) → <span class='k'>clarification → determination → implementation</span> (resolve it)."],
br:[
{n:"Which theory?",tell:"You need a principle to justify the choice",l:["w1-ethics"],r:[
["tell","<span class='k'>Utilitarianism</span>: maximize good, ends justify the means → policy, public health, drug funding"],
["tell","<span class='k'>Deontology</span>: duty, never merely a means, no lying → informed consent, disclosure of error, research equipoise"],
["tell","<span class='k'>Principlism</span>: autonomy, beneficence, non-maleficence, justice; the most practical in clinical ethics"],
["tell","Others: casuistry (case law), feminist (relationships), pragmatism (advance directives), virtue (practical wisdom), narrative"]]},
{n:"Which relationship?",tell:"How much do you inform, interpret, persuade or decide?",l:["w1-ethics","w1-pccm"],r:[
["tell","<span class='k'>Informative = expert · interpretive = counsellor · deliberative = teacher or friend · paternalistic = guardian</span>"],
["do","Find common ground: agree on problems, goals and roles → mutual decisions"],
["watch","Exams describe a doctor's behaviour and ask which model it is"]]},
{n:"A teen wants privacy",tell:"Adolescent visit, sensitive history",l:["w4-adol","w4-periodic","w1-ethics"],r:[
["do","Explain confidentiality with the parent present, then interview the teen alone"],
["watch","<span class='k'>Limits: suspected abuse under 16; serious risk of suicide or homicide</span>; driving under the influence is an optional one"],
["tell","Consent to sex: none under 12; 12–13 within 2 years of age; 14–15 within 5 years; 16+; never exploitative under 18"],
["do","14-year-old, no contraception: <span class='k'>STI screen, pregnancy test, IUD counselling</span>; no need to tell the parents"]]},
{n:"Parents delay vaccines",tell:"Hesitancy at a well visit",l:["w4-vpd","w4-vacc","w1-pophealth","w1-mcc"],r:[
["tell","Vaccine counselling is an MCC presentation: <span class='k'>preventive care/health promotion</span>"],
["tell","Population strategy: herd immunity protects those who can't be immunized, but the benefit to each child is small (<span class='k'>prevention paradox</span>)"],
["watch","5-month-old whose parents chose to wait: Hib meningitis, purpura fulminans, amputation, hydrocephalus, deafness"],
["watch","Refusal and under-vaccinated communities drove Canada's measles outbreak: <span class='k'>elimination status lost</span>"]]},
{n:"Culture, language, refugee",tell:"Different beliefs, an interpreter, a power gap",l:["w1-culture","w4-socped"],r:[
["tell","<span class='k'>Competence</span> (skill), <span class='k'>safety</span> (spiritually, socially, physically safe), <span class='k'>humility</span> (lifelong self-critique); check implicit bias (IAT)"],
["trap","'Treat everyone the same' = <span class='k'>cultural blindness</span>, low on the continuum"],
["watch","Gaps cause miscommunication, misdiagnosis, non-adherence, <span class='k'>inadequate informed consent</span>, patient-family conflict"],
["do","Refugees: know the category (GAR, PSR, claimant) and IFHP coverage; interpreters; trauma-informed care"]]},
{n:"A test or treatment that won't help",tell:"Requested, habitual or defensive care",l:["w1-dx","w1-mgmt"],r:[
["tell","<span class='k'>Primum non nocere</span>; iatrogenic harm: bloodletting, puerperal fever, lobotomy"],
["do","Balance benefit and risk; order only what changes management (Choosing Wisely)"],
["watch","Unnecessary care comes from fear of lawsuits, habit, patient requests and no time for shared decisions"]]}
],foot:"Medicine builds heuristics into tools (triage, ACLS, donation protocols, Choosing Wisely) so common decisions are consistent; deliberate ethics is for the ones that aren't."},

{id:"vaccine",title:"A vaccine or exposure question",q:"Which arm of immunity is at work, is the vaccine live, and does this person need a vaccine, immunoglobulin or nothing?",
sum:["<b>Innate:</b> always ready, pattern receptors, no memory. <b>Adaptive:</b> lag, specificity, <span class='k'>memory</span>: the basis of every vaccine.",
"<b>Active vs passive:</b> <span class='k'>vaccine = robust and long-lasting; immunoglobulin (IG) = immediate but short-lived</span>.",
"<b>Live or non-live decides safety:</b> <span class='k'>no live vaccines in the immunocompromised, pregnancy or neonates</span>.",
"<b>Herd immunity threshold rises with R0:</b> <span class='k'>measles R0 12–18 → ≥95% coverage</span>."],
br:[
{n:"How immunity protects",tell:"The science under every vaccine",l:["w4-immuno","w4-vacc"],r:[
["tell","Innate: barriers, <span class='k'>neutrophils first</span>, complement, NK cells; same response every time"],
["tell","<span class='k'>CD4 T cells help, CD8 T cells kill infected cells</span>; T cells see only protein antigen on MHC. B cells make antibody"],
["tell","Primary response IgM → IgG; <span class='k'>secondary is larger, IgG, higher affinity</span>, for protein antigens only"],
["tell","Antibodies neutralize, opsonize and activate complement. <span class='k'>Only IgG crosses the placenta</span>"],
["watch","Neutropenic baby (ANC 0.3) with fever → emergency department for febrile neutropenia"]]},
{n:"Live attenuated",tell:"MMR, varicella, rotavirus, oral polio, BCG, nasal flu, yellow fever",l:["w4-vacc","w4-periodic"],r:[
["tell","Like natural infection: <span class='k'>broader, longer-lasting immunity</span>; unstable, and circulating antibody blunts it"],
["trap","<span class='k'>Contraindicated: immunocompromised, pregnant, neonates</span> (HIV with adequate CD4 may get MMR and varicella)"],
["watch","Oral polio in a household contact of a transplant recipient → <span class='k'>vaccine-associated polio</span>"],
["do","Ontario: rotavirus by mouth 2–4–6 months; MMR at 1 year; varicella 15 months; MMRV at 4 years"]]},
{n:"Non-live",tell:"Inactivated, toxoid, subunit, conjugate, mRNA",l:["w4-vacc","w4-immuno","w4-vpd"],r:[
["tell","Safe and stable, but weaker, mostly humoral, need a primary series ± adjuvant"],
["tell","Inactivated: IPV, Hep A · toxoid: tetanus, diphtheria · protein subunit: Hep B, HPV, Shingrix, acellular pertussis · new: mRNA (COVID-19, RSV), viral vector"],
["tell","<span class='k'>Polysaccharide (Pneu-P-23): T-independent, no memory, not immunogenic under 2</span>"],
["tell","<span class='k'>Conjugate (Hib, Pneu-C, MenC, MenACYW): T-cell help → memory, boosters, less carriage → herd immunity</span>"],
["test","Asplenia after Pneu-P-23 → give Pneu-C-20 for memory. Conjugates also for cochlear implant, complement deficiency, HIV"]]},
{n:"Before exposure (PrEP)",tell:"Travel, a risky job or hobby, a newborn in RSV season",l:["w4-vacc","w4-vpd"],r:[
["do","<span class='k'>Vaccine preferred</span>: long-lasting, but needs ≥2 weeks (ideally 2–4) and a working immune system"],
["do","IG when a vaccine can't be given (young infants, pregnancy, immunocompromised) or travel is too soon"],
["do","Hep A trip: <span class='k'>≥6 months → vaccine; &lt;6 months → IG</span>. Rabies PrEP: vaccine only"],
["do","RSV: <span class='k'>monoclonal antibody (nirsevimab) for newborns</span>, passive, not a vaccine; or RSVpreF to the mother ≥14 days before delivery"],
["test","Health care workers: check immunity to measles, varicella, Hep B; re-dose if not immune"]]},
{n:"After exposure (PEP)",tell:"Same airspace as measles or chickenpox, a bite, Hep A contact",l:["w4-vacc","w4-vpd"],r:[
["do","Measles: <span class='k'>MMR within 72 h</span> (immunocompetent, &gt;6 months); <span class='k'>IG within 6 days</span> for immunocompromised, healthy &lt;6 months, pregnant"],
["do","Varicella: vaccine within 3–5 days; <span class='k'>varicella IG within 96 h</span> for immunocompromised, pregnant, most neonates"],
["do","Hep A: vaccine within 2 weeks (≥6 months); IG for &lt;6 months, immunosuppressed, liver disease, &gt;40"],
["do","Rabies: unvaccinated → 4 vaccine doses (5 if immunosuppressed) + IG; previously vaccinated → 2 boosters, no IG"],
["trap","<span class='k'>No touching isn't no exposure</span>: measles and chickenpox are airborne (shingles only if multi-dermatomal)"]]},
{n:"Why outbreaks still happen",tell:"Measles, mumps, pertussis, varicella still seen in Canada",l:["w4-vpd","w1-pophealth","w3-deficiency"],r:[
["tell","Refusal or delay, incomplete schedules, travel, more immunocompromised people, under-vaccinated communities, policy changes"],
["watch","Measles: &gt;5,500 Canadian cases 2025–26, 2 deaths, <span class='k'>elimination status lost</span>; measles goes with vitamin A deficiency"],
["bug","<span class='k'>Encapsulated: <i>S. pneumoniae</i>, <i>N. meningitidis</i>, Hib</span> → meningitis, bacteremia; prevented by conjugate vaccines"],
["tell","Pertussis returns as immunity wanes (Tdap due at 14–16); mumps: 2 doses about 88% effective"]]}
],foot:"IG can blunt a vaccine response, and IG can't be given at the same time as MMR: choose the right tool for the host and the clock."}
];

/* Lecture-slide figures (generated by figs_extract.py) */
BK.figs={
"w1-mcc": {
"Why they matter: the MCC exam blueprint": [
{
"f": "img/w1-mcc-01_p9.jpg",
"c": "MCC exam blueprint: physician activities (assessment/diagnosis 45%, management 35%, communication 10%, professional behaviours 10%) crossed with dimensions of care (prevention 20%, acute 35%, chronic 30%, psychosocial 15%)",
"s": "Module 1: Introduction to MCC Clinical Presentations, slide 9"
}
],
"Immediacy: life threatening, acute, chronic": [
{
"f": "img/w1-mcc-01_p16.jpg",
"c": "Immediacy of clinical presentations: life threatening, acute and chronic, with their time courses and examples",
"s": "Module 1: Introduction to MCC Clinical Presentations, slide 16"
}
]
},
"w1-pccm": {
"Disease first: urgency, ABCs and the diagnostic pathway": [
{
"f": "img/w1-pccm-02_p15.jpg",
"c": "The diagnostic pathway: stable and vitals, then history, physical exam and investigations (lab fluids, imaging, pathology)",
"s": "Module 2: Tasks of a Physician 1 Patient Centered Approach, slide 15"
}
],
"The six components of the PCCM": [
{
"f": "img/w1-pccm-02_p42.jpg",
"c": "Stewart's patient-centred clinical method: exploring disease and illness, understanding the whole person, finding common ground at the centre, prevention, the relationship and being realistic",
"s": "Module 2: Tasks of a Physician 1 Patient Centered Approach, slide 42"
}
]
},
"w1-dx": {
"Diagnostic pathway and differential diagnosis": [
{
"f": "img/w1-dx-03_p10.jpg",
"c": "Diagnostic pathway with the differential placed before investigations: use clues from history and exam, and limit tests accordingly",
"s": "Module 3: Tasks of a Physician 2 Approach to Diagnostics, slide 10"
}
],
"Pre-test probability and predictive value": [
{
"f": "img/w1-dx-03_p41.jpg",
"c": "Overlapping results in people without disease (green) and with disease (red): the cut-off creates false negatives and false positives where the curves overlap",
"s": "Module 3: Tasks of a Physician 2 Approach to Diagnostics, slide 41"
}
],
"Getting tissue: biopsy types": [
{
"f": "img/w1-dx-03_p58.jpg",
"c": "Punch biopsy (skin lesions only), incisional biopsy (part of the lesion, for diagnosis) and excisional biopsy (whole lesion, for diagnosis and/or treatment)",
"s": "Module 3: Tasks of a Physician 2 Approach to Diagnostics, slide 58"
}
]
},
"w1-bps": {
"Worked case: Ms. AB": [
{
"f": "img/w1-bps-04_p23.jpg",
"c": "Completed 4P biopsychosocial matrix for Ms. AB: predisposing, precipitating, perpetuating and protective factors in each domain",
"s": "Module 4: Tasks of a Physician 3 Psychological and Socioeconomic Factors, slide 23"
}
]
},
"w1-mgmt": {
"WHO 6-step rational prescribing": [
{
"f": "img/w1-mgmt-05_p21.jpg",
"c": "WHO 6 steps of rational prescribing, from the patient's problem to monitoring (continue, adjust or stop)",
"s": "Module 5: Tasks of a Physician 4 Rational Effective and Evidence-based Management Planning, slide 21"
}
],
"Using evidence": [
{
"f": "img/w1-mgmt-05_p25.jpg",
"c": "Evidence pyramid: systematic reviews at the top, expert opinion at the base",
"s": "Module 5: Tasks of a Physician 4 Rational Effective and Evidence-based Management Planning, slide 25"
}
]
},
"w1-pophealth": {
"Levels of prevention": [
{
"f": "img/w1-pophealth-06_p14.jpg",
"c": "Levels of prevention on the disease timeline: primordial before risk factors, primary before onset, secondary between onset and clinical diagnosis, tertiary in the clinical course",
"s": "Module 6: Intro to Population Health and Social Determinants of Health, slide 14"
}
],
"High-risk vs population strategy": [
{
"f": "img/w1-pophealth-06_p25.jpg",
"c": "Shifting the whole systolic BP distribution left: a 2, 3 or 5 mmHg fall cuts stroke, CHD and total mortality",
"s": "Module 6: Intro to Population Health and Social Determinants of Health, slide 25"
}
],
"What determines health: social determinants": [
{
"f": "img/w1-pophealth-06_p37.jpg",
"c": "Dahlgren–Whitehead rainbow: age, sex and heredity at the centre, then lifestyle, social networks, living and working conditions, and broad socio-economic, cultural and environmental conditions",
"s": "Module 6: Intro to Population Health and Social Determinants of Health, slide 37"
}
]
},
"w1-ethics": {
"Four models of the physician-patient relationship": [
{
"f": "img/w1-ethics-07_p27.jpg",
"c": "Four models of the physician-patient relationship: informative, interpretive, deliberative and paternalistic, compared on values, obligations, autonomy and role",
"s": "Module 7: Intro to Ethics, slide 27"
}
],
"A six-step ethical decision-making framework": [
{
"f": "img/w1-ethics-07_p28.jpg",
"c": "Ethical decision-making framework: recognition, designation and evaluation identify the problem; clarification, determination and implementation resolve it",
"s": "Module 7: Intro to Ethics, slide 28"
}
]
},
"w1-culture": {
"Equity and the social determinants": [
{
"f": "img/w1-culture-08_p16.jpg",
"c": "Reality, equality, equity and justice: from unequal supports, to equal supports, to needs-based supports, to removing the barrier itself",
"s": "Module 8: Intro to Cultural Competence, slide 16"
},
{
"f": "img/w1-culture-08_p17.jpg",
"c": "KFF framework: six domains of social determinants (economic stability, neighbourhood, education, food, community, health care system) driving health outcomes",
"s": "Module 8: Intro to Cultural Competence, slide 17"
}
],
"Refugee health and care": [
{
"f": "img/w1-culture-08_p26.jpg",
"c": "The refugee experience: common challenges before, during and after migration",
"s": "Module 8: Intro to Cultural Competence, slide 26"
}
]
},
"w1-history": {
"Theories of disease: from humours to germs": [
{
"f": "img/w1-history-09_p18.jpg",
"c": "The four humours and four elements: yellow bile (fire, hot and dry), blood (air, hot and moist), phlegm (water, cold and moist), black bile (earth, cold and dry)",
"s": "Module 9: Physicians and the Practice of Medicine Challenges and Changes in History, slide 18"
},
{
"f": "img/w1-history-09_p31.jpg",
"c": "Shifts in disease concepts: miasma (500–420 BC), contagion (1546), germ theory (1860s–1870s), then genetic, nutritional and immunological concepts (20th century)",
"s": "Module 9: Physicians and the Practice of Medicine Challenges and Changes in History, slide 31"
}
]
},
"w2-biochem": {
"Micromolecules build macromolecules": [
{
"f": "img/w2-biochem-10_p14.jpg",
"c": "Micromolecules (amino acids, fatty acids, sugars, glycerol, nucleobases) feed into the four macromolecule classes",
"s": "Module 10: Biochemistry Introduction to micro and macromolecules, slide 14"
}
],
"Enzymes: catalysis and kinetics": [
{
"f": "img/w2-biochem-10_p31.jpg",
"c": "Enzyme kinetics: rate rises with substrate concentration until the enzymes are saturated at Vm",
"s": "Module 10: Biochemistry Introduction to micro and macromolecules, slide 31"
}
]
},
"w2-homeo": {
"Passive transport: diffusion and what sets its rate": [
{
"f": "img/w2-homeo-11_p19.jpg",
"c": "Factors that set the rate of diffusion: gradient, lipid solubility, molecular size, surface area, lipid composition",
"s": "Module 11: Homeostasis, slide 19"
}
],
"Active transport and the carriers": [
{
"f": "img/w2-homeo-11_p26.jpg",
"c": "Proximal tubule cell: SGLT symport takes in Na⁺ and glucose, the Na⁺/K⁺ ATPase keeps the Na⁺ gradient, GLUT releases glucose to blood",
"s": "Module 11: Homeostasis, slide 26"
}
]
},
"w2-epith": {
"Seeing tissue: H&E and microscopy": [
{
"f": "img/w2-epith-12_p6.jpg",
"c": "H&E of thin skin: hematoxylin stains nuclei blue, eosin stains cytoplasm and keratin pink",
"s": "Module 12: Histology of Cells and Epithelia, slide 6"
}
],
"The four junctions (plus the hemidesmosome)": [
{
"f": "img/w2-epith-12_p17.jpg",
"c": "EM of the junctional complex, apical to basal: tight junction, adherens junction, desmosome, gap junction",
"s": "Module 12: Histology of Cells and Epithelia, slide 17"
}
],
"What makes an epithelium, and how it's named": [
{
"f": "img/w2-epith-12_p28.jpg",
"c": "Epithelia are named by cell shape (squamous, cuboidal, columnar) and number of layers (simple, stratified)",
"s": "Module 12: Histology of Cells and Epithelia, slide 28"
}
]
},
"w2-ct": {
"Making collagen and elastin": [
{
"f": "img/w2-ct-13_p14.jpg",
"c": "Collagen synthesis: vitamin C-dependent hydroxylation of proline and lysine, procollagen secretion, peptidase cleavage, lysyl oxidase cross-linking into fibrils",
"s": "Module 13: Histology of Connective Tissue, slide 14"
}
],
"Types of CT proper under the microscope": [
{
"f": "img/w2-ct-13_p26.jpg",
"c": "Dense regular CT (tendon): parallel type I collagen bundles with fibroblasts in rows",
"s": "Module 13: Histology of Connective Tissue, slide 26"
}
],
"White vs brown fat": [
{
"f": "img/w2-ct-13_p29.jpg",
"c": "Brown fat: multilocular adipocytes packed with mitochondria for heat (2–5% of newborn weight)",
"s": "Module 13: Histology of Connective Tissue, slide 29"
}
]
},
"w2-bone": {
"Three types of cartilage": [
{
"f": "img/w2-bone-14_p10.jpg",
"c": "Hyaline (type II), elastic (type II + elastin) and fibrocartilage (types I and II, cells in rows)",
"s": "Module 14: Histology of Cartilage and Bone, slide 10"
}
],
"Bone organization: compact and spongy": [
{
"f": "img/w2-bone-14_p20.jpg",
"c": "Compact bone in osteons around Haversian canals, linked by Volkmann's canals; spongy bone trabeculae open to the marrow cavity",
"s": "Module 14: Histology of Cartilage and Bone, slide 20"
}
],
"Bone remodeling": [
{
"f": "img/w2-bone-14_p27.jpg",
"c": "Remodeling: osteoblasts line one surface while a multinucleated osteoclast sits in a resorption bay (Howship's lacuna)",
"s": "Module 14: Histology of Cartilage and Bone, slide 27"
}
]
},
"w2-muscle": {
"Skeletal muscle: from whole muscle to myofibril": [
{
"f": "img/w2-muscle-15_p11.jpg",
"c": "Skeletal muscle fibres: striated, multinucleated with peripheral nuclei; a satellite cell sits at the fibre edge",
"s": "Module 15: Histology of Muscle Tissue, slide 11"
}
],
"Cardiac muscle and the intercalated disc": [
{
"f": "img/w2-muscle-15_p21.jpg",
"c": "EM of an intercalated disc: gap junctions on the longitudinal part, adherens junctions and desmosomes on the transverse part",
"s": "Module 15: Histology of Muscle Tissue, slide 21"
}
]
},
"w2-nerve": {
"Inside a neuron": [
{
"f": "img/w2-nerve-16_p11.jpg",
"c": "Neuron cell body: Nissl bodies (rough ER), Golgi and mitochondria; the pale axon hillock lacks Nissl substance",
"s": "Module 16: Histology of Nerves and Supporting Cells, slide 11"
}
],
"Myelination in the PNS: Schwann cells": [
{
"f": "img/w2-nerve-16_p17.jpg",
"c": "A Schwann cell wraps its membrane round one axon more than 150 times, squeezing out its cytoplasm to form compact myelin",
"s": "Module 16: Histology of Nerves and Supporting Cells, slide 17"
}
],
"Peripheral nerve repair": [
{
"f": "img/w2-nerve-16_p28.jpg",
"c": "Peripheral nerve regeneration: Wallerian degeneration, chromatolysis, Schwann cells guide one sprout back to the muscle, shorter internodes",
"s": "Module 16: Histology of Nerves and Supporting Cells, slide 28"
}
]
},
"w2-cc1": {
"How an action potential moves forward": [
{
"f": "img/w2-cc1-17_p7.jpg",
"c": "Depolarized, repolarizing and resting zones move down the axon; the repolarizing membrane behind cannot fire again",
"s": "Module 17: Cellular Communication 1, slide 7"
}
],
"Myelin and saltatory conduction": [
{
"f": "img/w2-cc1-17_p10.jpg",
"c": "Saltatory conduction: Na⁺ enters at a node and the voltage pulse regenerates at the next node under the myelin",
"s": "Module 17: Cellular Communication 1, slide 10"
}
]
},
"w2-cc2": {
"From muscle to myofilament": [
{
"f": "img/w2-cc2-18_p12.jpg",
"c": "Myosin: two chains form a tail and two heads, each head with an actin-binding site and an ATPase site; the head pivots in the powerstroke",
"s": "Module 18: Cellular Communication 2, slide 12"
}
],
"Sliding filament theory": [
{
"f": "img/w2-cc2-18_p15.jpg",
"c": "Sarcomere from Z line to Z line: thin filaments anchored at the Z lines, thick filaments on the M line, titin linking them",
"s": "Module 18: Cellular Communication 2, slide 15"
}
],
"Excitation-contraction coupling, step by step": [
{
"f": "img/w2-cc2-18_p20.jpg",
"c": "The ten numbered steps: transmitter release, T-tubule action potential, voltage sensor, SR Ca²⁺ channel, Ca²⁺ on troponin, powerstroke, then Ca²⁺-ATPase reuptake and relaxation",
"s": "Module 18: Cellular Communication 2, slide 20"
}
]
},
"w2-anat": {
"Anatomical planes and how scans are viewed": [
{
"f": "img/w2-anat-19_p8.jpg",
"c": "Median sagittal plane of the body and of the foot, with matching MRI slices",
"s": "Module 19: Foundations in Anatomy, slide 8"
}
],
"Terms of movement": [
{
"f": "img/w2-anat-19_p18.jpg",
"c": "Protraction/retraction, elevation/depression, dorsiflexion/plantarflexion, supination/pronation",
"s": "Module 19: Foundations in Anatomy, slide 18"
}
],
"Surface landmarks: neck and thorax": [
{
"f": "img/w2-anat-19_p21.jpg",
"c": "Thoracic landmarks: jugular notch, sternal angle, anterior median and midclavicular lines, costal margin, axillary folds and lines",
"s": "Module 19: Foundations in Anatomy, slide 21"
}
]
},
"w2-systems": {
"Abdominal quadrants, regions and the peritoneum": [
{
"f": "img/w2-systems-20_p26.jpg",
"c": "Nine abdominal regions made by the midclavicular, subcostal and transtubercular planes",
"s": "Module 20: Introduction to the Body Systems, slide 26"
}
],
"Reproductive and endocrine systems": [
{
"f": "img/w2-systems-20_p40.jpg",
"c": "Pure endocrine organs (pituitary, pineal, thyroid, parathyroids, adrenals) and other endocrine organs (pancreas, thymus, gonads, hypothalamus)",
"s": "Module 20: Introduction to the Body Systems, slide 40"
}
],
"Musculoskeletal and nervous systems": [
{
"f": "img/w2-systems-20_p48.jpg",
"c": "Organization of the nervous system: CNS and PNS; sensory vs motor; somatic vs autonomic; sympathetic vs parasympathetic",
"s": "Module 20: Introduction to the Body Systems, slide 48"
}
]
},
"w2-imaging": {
"Computed tomography": [
{
"f": "img/w2-imaging-21_p3.jpg",
"c": "Axial abdominal CT with contrast: bone (vertebra) white, air in the intestine black, kidney and fat in shades of grey",
"s": "Module 21: Introduction to Reading Radiologic Images and Ultrasound, slide 3"
}
],
"Magnetic resonance imaging": [
{
"f": "img/w2-imaging-21_p6.jpg",
"c": "T2-weighted MRI: fluid bright; with fat saturation the fat goes dark, without it subcutaneous fat is light",
"s": "Module 21: Introduction to Reading Radiologic Images and Ultrasound, slide 6"
}
]
},
"w2-ebm": {
"The evidence pyramid and the best design per question": [
{
"f": "img/w2-ebm-22_p2.jpg",
"c": "Evidence pyramid as shown in the module: guidelines and systematic reviews at the top, then RCTs, cohort and case-control studies, case reports and opinion, animal and lab studies",
"s": "Module 22: Introduction to Evidence Based Medicine, slide 2"
}
]
},
"w3-milestones": {
"Key milestones by age": [
{
"f": "img/w3-milestones-28_p8.jpg",
"c": "Developmental summary, birth to 15 months, by domain: gross motor, fine motor, speech and language, social and adaptive (underlined = key milestones to remember)",
"s": "Module 28: Developmental Milestones, slide 8"
}
],
"Reading the cases: Rourke, Nipissing and ASQ-3": [
{
"f": "img/w3-milestones-28_p37.jpg",
"c": "George's 16-month ASQ-3 summary: communication 15, gross motor 15, fine motor 30 and problem solving 25 fall in the black zone below cut-off; personal-social 35 is in the grey zone",
"s": "Module 28: Developmental Milestones, slide 37"
}
]
},
"w3-genetics": {
"When to suspect a genetic disorder": [
{
"f": "img/w3-genetics-24_p16.jpg",
"c": "Recurrent miscarriages and a stillbirth in the family of Lisa, a 1-year-old with developmental delay and congenital anomalies: suggestive of a parental chromosomal translocation",
"s": "Module 24: Introduction to Medical Genetics, slide 16"
},
{
"f": "img/w3-genetics-24_p19.jpg",
"c": "Affected grandfather, unaffected daughters, affected grandson through a daughter: an X-linked recessive pattern that raises the questions of recurrence and who is at risk",
"s": "Module 24: Introduction to Medical Genetics, slide 19"
}
],
"Allelic vs locus heterogeneity": [
{
"f": "img/w3-genetics-24_p27.jpg",
"c": "Locus heterogeneity in osteogenesis imperfecta: variants in the chromosome 17 gene (alpha-1 chains) or the chromosome 7 gene (alpha-2 chains) both disrupt type I procollagen",
"s": "Module 24: Introduction to Medical Genetics, slide 27"
}
]
},
"w3-pedigree": {
"Pedigree symbols": [
{
"f": "img/w3-pedigree-25_p5.jpg",
"c": "Standard pedigree symbols (NSGC): individuals, affected, multiple siblings, deceased, consultand, proband, stillbirth, pregnancy, and pregnancies not carried to term (SAB, TOP, ectopic)",
"s": "Module 25: Family History, slide 5"
}
],
"Lines, relationships and twins": [
{
"f": "img/w3-pedigree-25_p6.jpg",
"c": "Relationship, sibship, descent and individual lines; a break for an ended relationship, a double line for consanguinity, and twin symbols (monozygotic with a bar, dizygotic, unknown, trizygotic)",
"s": "Module 25: Family History, slide 6"
}
],
"Drawing a 3-generation pedigree": [
{
"f": "img/w3-pedigree-25_p7.jpg",
"c": "The Kruger family pedigree: Dutch on both sides, consanguineous parents (double line) and a proband of unspecified sex with Hurler syndrome, with a key, family name and author line",
"s": "Module 25: Family History, slide 7"
}
]
},
"w3-screening": {
"PKU and Ontario Newborn Screening": [
{
"f": "img/w3-screening-26_p13.jpg",
"c": "PKU: phenylalanine hydroxylase (PAH) is blocked, so phenylalanine rises and tyrosine (precursor of melanin and dopa) falls; PAH needs BH4, made from GTP and recycled by DHPR",
"s": "Module 26: Genetic Screening, slide 13"
}
],
"Prenatal screening options": [
{
"f": "img/w3-screening-26_p40.jpg",
"c": "Prenatal options: non-invasive (enhanced first trimester screen, fetal anatomy scan, then NIPT) and invasive (CVS in the first trimester, amniocentesis in the second)",
"s": "Module 26: Genetic Screening, slide 40"
},
{
"f": "img/w3-screening-26_p52.jpg",
"c": "NIPT measures cell-free fetal DNA in maternal blood, mostly derived from the placenta; done any time after 9 weeks' gestation",
"s": "Module 26: Genetic Screening, slide 52"
}
]
},
"w3-testing": {
"Three causes of trisomy 21": [
{
"f": "img/w3-testing-27_p19.jpg",
"c": "Meiosis in a 14;21 Robertsonian translocation carrier: six possible gametes giving normal, balanced carrier, trisomy or monosomy 14, and monosomy or trisomy 21 zygotes",
"s": "Module 27: Approach to Genetic Testing, slide 19"
}
],
"Chromosomal microarray": [
{
"f": "img/w3-testing-27_p61.jpg",
"c": "Reading a microarray result: 17p11.2(16,590,716-20,441,358)x3 = chromosome band, the segment's base numbers, and 3 copies, i.e. a 3.8 Mb duplication",
"s": "Module 27: Approach to Genetic Testing, slide 61"
}
],
"Molecular tests: sequencing, panels and exome": [
{
"f": "img/w3-testing-27_p81.jpg",
"c": "Test resolution by size of abnormality: karyotype above 5 Mb, microarray down to about 10 kb, single-gene tests (PCR, Southern blot, MLPA, sequencing) down to 1 bp",
"s": "Module 27: Approach to Genetic Testing, slide 81"
}
]
},
"w3-nutrition": {
"Dietary Reference Intakes": [
{
"f": "img/w3-nutrition-29_l3.jpg",
"c": "Distribution of nutrient requirements: the EAR sits at the median (meets 50% of people) and the RDA at +2 SD (meets 97.5%)",
"s": "Module 29: Introduction to Nutrition"
}
]
},
"w3-deficiency": {
"Which deficiency fits the scenario": [
{
"f": "img/w3-deficiency-31_p6.jpg",
"c": "Micronutrient deficiencies linked to clinical scenarios: diets, diseases, medications and feeding patterns (brackets = less consistent association)",
"s": "Module 31: Common Nutritional Deficiencies, slide 6"
}
]
},
"w4-adhd": {
"The DSM-5 criteria": [
{
"f": "img/w4-adhd-33_p7.jpg",
"c": "ADHD criterion A annotated for its duration (>6 months), symptom (6 or more) and developmental parts, with criteria B to E (onset before 12, two settings, impairment, not better explained) below",
"s": "Module 33: ADHD Primer, slide 7"
}
],
"Why it matters: cause, course and treatment": [
{
"f": "img/w4-adhd-33_p17.jpg",
"c": "Impairment across the lifespan: from behaviour and school problems in childhood to dropout, injuries and substance use in adolescence and work, relationship and health problems in adulthood",
"s": "Module 33: ADHD Primer, slide 17"
}
]
},
"w4-socped": {
"What the SDH are, and how to think about them": [
{
"f": "img/w4-socped-34_p2.jpg",
"c": "Health Canada's 12 social determinants of health",
"s": "Module 34: Social Pediatrics, slide 2"
}
],
"Three models: medical, lifestyle and living conditions": [
{
"f": "img/w4-socped-34_p10.jpg",
"c": "The three models are nested: medical inside lifestyle inside social and living conditions",
"s": "Module 34: Social Pediatrics, slide 10"
}
],
"Upstream thinking": [
{
"f": "img/w4-socped-34_p10b.jpg",
"c": "Upstream, midstream and downstream interventions: causes of the causes, the causes, and the effects of the causes",
"s": "Module 34: Social Pediatrics, slide 10"
}
]
},
"w4-periodic": {
"Growth charts and the exam": [
{
"f": "img/w4-periodic-35_p20.jpg",
"c": "WHO Growth Charts for Canada, 2 to 19 years: height, weight and BMI-for-age percentiles (3rd, 15th, 50th, 85th, 97th; dashed 99.9th on BMI)",
"s": "Module 35: Periodic Health Encounter Approach to the Well Child and Adolescent, slide 20"
}
],
"The well adolescent visit": [
{
"f": "img/w4-periodic-35_p24.jpg",
"c": "Sexual behaviours other than intercourse by grade: deep kissing, touching and oral sex all rise from grade 9 to grade 11",
"s": "Module 35: Periodic Health Encounter Approach to the Well Child and Adolescent, slide 24"
}
]
},
"w4-disab": {
"Milestones and red flags: what this lecture adds": [
{
"f": "img/w4-disab-37_p6.jpg",
"c": "Progression of grasp from raking at 7 months to inferior and then fine pincer grasp by 12 months",
"s": "Module 37: The Child with a Dis Ability, slide 6"
}
],
"Cole: autism red flags and screening": [
{
"f": "img/w4-disab-37_p34.jpg",
"c": "Cole's M-CHAT: answers circled for pointing, pretend play, interest in other children, response to name, eye contact and imitation",
"s": "Module 37: The Child with a Dis Ability, slide 34"
}
],
"Autism: the DSM-5 criteria": [
{
"f": "img/w4-disab-37_p39.jpg",
"c": "DSM-5 autism criteria: all 3 social-communication deficits (A) and at least 2 of 4 restricted, repetitive patterns (B)",
"s": "Module 37: The Child with a Dis Ability, slide 39"
}
]
},
"w4-adol": {
"Stages of adolescent development": [
{
"f": "img/w4-adol-38_p7.jpg",
"c": "Early (11–14), middle (14–17) and late (18+) adolescence: from concrete thinking to abstract thinking to impulse control and stable relationships",
"s": "Module 38: Adolescent Development, slide 7"
}
],
"From HEADSS to SSHADESS": [
{
"f": "img/w4-adol-38_p11.jpg",
"c": "Biopsychosocial Venn diagram beside the SSHADESS strength-based screening tool",
"s": "Module 38: Adolescent Development, slide 11"
}
],
"Emotions and eating": [
{
"f": "img/w4-adol-38_p25.jpg",
"c": "SCOFF questions beside a girl's growth chart: weight falls across percentile lines around 14 years 10 months as her periods stop",
"s": "Module 38: Adolescent Development, slide 25"
}
]
},
"w4-immuno": {
"Innate defences: barriers, cells and complement": [
{
"f": "img/w4-immuno-39_p10.jpg",
"c": "Complement: classical, alternative and lectin pathways converge on C3; C3b opsonizes, C3a and C5a inflame, C5b–C9 forms the membrane attack complex",
"s": "Module 39: Introduction to Immunology, slide 10"
}
],
"T cells: production in the thymus": [
{
"f": "img/w4-immuno-39_p18.jpg",
"c": "Thymic selection: double-negative to double-positive to single-positive T cells, with death by neglect, positive and negative selection; naive T cells fall with age",
"s": "Module 39: Introduction to Immunology, slide 18"
}
],
"Antigen presentation and T cell activation": [
{
"f": "img/w4-immuno-39_p20.jpg",
"c": "MHC class II presents extracellular antigen to CD4 helper T cells; MHC class I presents intracellular antigen to CD8 cytotoxic T cells",
"s": "Module 39: Introduction to Immunology, slide 20"
}
],
"Primary and secondary responses, and T cell help": [
{
"f": "img/w4-immuno-39_p36.jpg",
"c": "Polysaccharide vaccine gives T-independent IgM without memory; conjugate vaccine brings T-cell help, IgG and memory B cells",
"s": "Module 39: Introduction to Immunology, slide 36"
}
]
},
"w4-vpd": {
"Varicella and shingles": [
{
"f": "img/w4-vpd-40_p16.jpg",
"c": "Varicella-zoster virus lies latent in a dorsal root ganglion and reactivates years later as dermatomal shingles",
"s": "Module 40: Vaccine Preventable Disease in Canada, slide 16"
}
],
"Measles and mumps": [
{
"f": "img/w4-vpd-40_p18.jpg",
"c": "Measles at a glance: airborne spread to up to 18 people, two-dose vaccine, symptom timeline and complication rates",
"s": "Module 40: Vaccine Preventable Disease in Canada, slide 18"
}
],
"Pertussis, RSV and influenza": [
{
"f": "img/w4-vpd-40_p35.jpg",
"c": "Pertussis infographic: immunity wanes, infants under 3 months are sickest (92% hospitalized, 28% ICU), and the four vaccination opportunities",
"s": "Module 40: Vaccine Preventable Disease in Canada, slide 35"
}
],
"Encapsulated bacteria and conjugate vaccines": [
{
"f": "img/w4-vpd-40_p26.jpg",
"c": "Pneumococcus, meningococcus and Hib compared: carriage, who is at risk, Gram stain and polysaccharide capsule",
"s": "Module 40: Vaccine Preventable Disease in Canada, slide 26"
}
]
},
"w4-vacc": {
"Herd immunity and R0": [
{
"f": "img/w4-vacc-41_p14.jpg",
"c": "Herd immunity threshold rises steeply with R0: influenza A needs about 50–75%, measles over 90%",
"s": "Module 41: Introduction to Vaccines, slide 14"
}
],
"Classifying vaccines": [
{
"f": "img/w4-vacc-41_p32.jpg",
"c": "Vaccine classification tree: live attenuated (viral, bacterial) and non-live (inactivated whole cell, toxoid, polysaccharide, protein, conjugate) with examples",
"s": "Module 41: Introduction to Vaccines, slide 32"
}
],
"Polysaccharide versus conjugate vaccines": [
{
"f": "img/w4-vacc-41_p35.jpg",
"c": "Polysaccharide cross-links B-cell receptors (IgM and IgG2, memory pool depleted); conjugate carrier protein is presented to T cells, which help make plasma cells and memory B cells",
"s": "Module 41: Introduction to Vaccines, slide 35"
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


/* ================= WEEK 1 VISUALS: the physician's tasks ================= */
Object.assign(VTXT,{
w1pretest:['Same test, different patient: pre-test probability and PPV','Pick a patient (or drag the pre-test slider), then move the cut-off. The curves show test results in people without (green) and with (red) the disease; the bar shows who is behind the positive results.','When few patients have the disease, most positive results come from the large healthy group, so a positive test is often a false positive: low pre-test probability means low PPV. Ask "how will this change my management?" before ordering.'],
w1rose:['Truncate the tail or shift the curve: Rose\'s two strategies','Pick a strategy. Grey is the population before; the coloured curve is after. The tiles show who has to change and what the slide says the community gains.','The high-risk strategy finds and treats the tail (above about 140 mmHg). The population strategy moves everyone a little: a 5 mmHg fall in average systolic BP cuts stroke deaths by 14%, yet each person gains little (the prevention paradox).'],
w1fourp:['Build Ms. AB\'s 4P matrix','Tap a fact from the case, then tap the cell where it belongs. Some facts fit more than one cell. "Show slide answer" fills in the grid from the slide.','Predisposing = why me (past vulnerability), precipitating = why now (the trigger), perpetuating = why it continues (keeps it going), protective = what can I rely on (strengths), each split into biological, psychological and social.'],
w1models:['Four models of the physician-patient relationship','Tap a model to see how it treats the patient\'s values, the doctor\'s duty, autonomy and the doctor\'s role. Then try "Which model?" below.','Informative = technical expert, interpretive = counsellor, deliberative = friend or teacher, paternalistic = guardian. Only in the paternalistic model does the doctor decide regardless of the patient\'s current preferences.'],
w1delib:['From intuition to deliberation: the six-step framework','Compare the two routes from a moral dilemma to a judgment. On the deliberative route, step through the six stages with Back and Next.','Intuition jumps to a judgment and finds reasons afterwards (fast but error prone). Deliberation works through recognition, designation and evaluation (identify the problem), then clarification, determination and implementation (resolve the dilemma).']
});
SIDE.add('w1models');SIDE.add('w1delib');

/* ---- shared: normal curve helpers ---- */
const W1N={
 pdf:(x,m,s)=>Math.exp(-((x-m)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI)),
 cdf:(x,m,s)=>{const z=(x-m)/(s*Math.SQRT2),t=1/(1+0.3275911*Math.abs(z));
  const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-z*z);
  return 0.5*(1+(z<0?-y:y));}
};

/* ---- Pre-test probability and PPV ---- */
V.w1pretest=el=>{
 const b=frame(el,{t:'Same test, different patient: pre-test probability and PPV'});
 const MH=0.36,MD=0.64,SD=0.11;
 const PRE=[['Very low risk',2],['Some clues',20],['High suspicion',60]];
 let p=2,cut=0.5;
 b.innerHTML=pills(PRE.map(x=>x[0]),0)+`<svg viewBox="0 0 480 250" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Pre-test probability: <b class="pv"></b>%</label><input type="range" min="1" max="90" step="1" value="${p}" class="rng2 rp" aria-label="Pre-test probability"><label class="small" style="display:block">Cut-off: <b class="cv"></b> (results above it are called positive)</label><input type="range" min="0.2" max="0.8" step="0.01" value="${cut}" class="rng2 rc" aria-label="Cut-off"></div>
 <div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>30+v*430,Y0=150;
 const area=(m,w,sc,a,z,fill,op)=>{ // filled region under a weighted curve between a and z
  let d=`M${X(a)} ${Y0}`;for(let v=a;v<=z+1e-9;v+=0.005)d+=` L${X(v).toFixed(1)} ${(Y0-w*W1N.pdf(v,m,SD)*sc).toFixed(1)}`;
  return `<path d="${d} L${X(z)} ${Y0} Z" fill="${fill}" opacity="${op}" class="tr"/>`;};
 const line=(m,w,sc,col)=>{let d='';for(let v=0;v<=1.0001;v+=0.005)d+=(d?' L':'M')+X(v).toFixed(1)+' '+(Y0-w*W1N.pdf(v,m,SD)*sc).toFixed(1);return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2"/>`;};
 const draw=()=>{
  const q=p/100,pk=W1N.pdf(0,0,SD),sc=118/(Math.max(q,1-q)*pk);
  const tp=1000*q*(1-W1N.cdf(cut,MD,SD)),fn=1000*q-tp,fp=1000*(1-q)*(1-W1N.cdf(cut,MH,SD)),tn=1000*(1-q)-fp;
  const ppv=tp+fp>0?tp/(tp+fp):0;
  b.querySelector('.pv').textContent=p;b.querySelector('.cv').textContent=cut.toFixed(2);
  setPills(b.querySelector('.pills'),PRE.findIndex(x=>x[1]===p));
  let g='';
  g+=area(MH,1-q,sc,0,cut,'var(--ok)',.28)+area(MH,1-q,sc,cut,1,'var(--saf)',.75);
  g+=area(MD,q,sc,cut,1,'var(--bad)',.55)+area(MD,q,sc,0,cut,'var(--vio)',.75);
  g+=line(MH,1-q,sc,'var(--ok)')+line(MD,q,sc,'var(--bad)');
  g+=`<line x1="30" x2="460" y1="${Y0}" y2="${Y0}" stroke="var(--line)" stroke-width="2"/>`;
  [0,0.5,1].forEach(v=>{g+=T(X(v),Y0+14,v.toFixed(1),{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=T(245,Y0+28,'test result',{a:'middle',s:11,c:'var(--mute)'});
  g+=`<line x1="${X(cut)}" x2="${X(cut)}" y1="14" y2="${Y0}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/>`+T(X(cut),10,'cut-off',{a:'middle',s:11,w:700});
  g+=T(X(cut)-6,28,'← negative',{a:'end',s:11,c:'var(--mute)'})+T(X(cut)+6,28,'positive →',{s:11,c:'var(--mute)'});
  g+=T(X(MH),Y0-(1-q)*pk*sc-6,`no disease (${1000-Math.round(q*1000)})`,{a:'middle',s:11,w:700,c:'var(--ok)',h:1});
  g+=T(X(MD),Math.min(Y0-q*pk*sc-6,Y0-14),`disease (${Math.round(q*1000)})`,{a:'middle',s:11,w:700,c:'var(--bad)',h:1});
  // positives bar
  const pos=tp+fp,bx=30,bw=430,by=200;
  g+=T(30,by-8,`Of 1000 patients, ${Math.round(pos)} test positive:`,{s:12,w:700});
  g+=`<rect x="${bx}" y="${by}" width="${bw}" height="22" rx="6" fill="var(--panel)" stroke="var(--line)"/>`;
  if(pos>0){const wt=bw*tp/pos;
   g+=`<rect x="${bx}" y="${by}" width="${wt}" height="22" fill="var(--bad)" class="tr"/><rect x="${bx+wt}" y="${by}" width="${bw-wt}" height="22" fill="var(--saf)" class="tr"/>`;
   if(wt>70)g+=T(bx+wt/2,by+15,`${Math.round(tp)} true +`,{a:'middle',s:11,w:800,c:'#fff'});
   if(bw-wt>70)g+=T(bx+wt+(bw-wt)/2,by+15,`${Math.round(fp)} false +`,{a:'middle',s:11,w:800,c:'#fff'});}
  g+=T(460,by+40,`PPV ${Math.round(ppv*100)}%`,{a:'end',s:13,w:800,c:ppv<0.5?'var(--bad)':'var(--ok)'});
  g+=T(30,by+40,'Illustrative numbers',{s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const verdict=ppv<0.3?'Most positives are <b>false positives</b>: the result would worry the patient and lead to more tests rather than answer the question.':ppv<0.7?'A positive result is a coin toss or a little better.':'A positive result is now usually right.';
  info.innerHTML=`<b>Pre-test probability ${p}%: PPV ${Math.round(ppv*100)}%.</b> Of ${Math.round(tp+fp)} positive results, ${Math.round(tp)} are true and ${Math.round(fp)} are false. ${verdict}<div class="rx">Missed (false negatives): ${Math.round(fn)} of ${Math.round(q*1000)} with disease. Lower the cut-off to miss fewer, and watch the false positives grow.</div>`;
 };
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{p=PRE[+x.dataset.i][1];b.querySelector('.rp').value=p;draw();});
 b.querySelector('.rp').oninput=e=>{p=+e.target.value;draw();};
 b.querySelector('.rc').oninput=e=>{cut=+e.target.value;draw();};
 draw();
};

/* ---- Rose: high-risk vs population strategy ---- */
V.w1rose=el=>{
 const b=frame(el,{t:'Truncate the tail or shift the curve: Rose\'s two strategies'});
 const M0=132,S=17,CUT=140;
 const MODES=[
  {n:'Before',d:0},{n:'High-risk strategy',d:0,hr:1},{n:'Population: −2 mmHg',d:2,m:['−6%','−4%','−3%']},{n:'−3 mmHg',d:3,m:['−8%','−5%','−4%']},{n:'−5 mmHg',d:5,m:['−14%','−9%','−7%']}];
 let k=1;
 b.innerHTML=pills(MODES.map(x=>x.n),k)+`<svg viewBox="0 0 480 230" class="vz"></svg><div class="tiles" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),tiles=b.querySelector('.tiles'),info=b.querySelector('.vinfo');
 const X=v=>30+(v-80)/120*430,Y0=170,SC=120/W1N.pdf(0,0,S);
 const curve=(m,a,z)=>{let d='';for(let v=a;v<=z+1e-9;v+=1)d+=(d?' L':'M')+X(v).toFixed(1)+' '+(Y0-W1N.pdf(v,m,S)*SC).toFixed(1);return d;};
 const draw=()=>{
  const md=MODES[k],m1=M0-md.d;let g='';
  setPills(b.querySelector('.pills'),k);
  // before (grey)
  g+=`<path d="${curve(M0,80,200)} L${X(200)} ${Y0} L${X(80)} ${Y0} Z" fill="var(--sla-bg)" opacity=".7"/><path d="${curve(M0,80,200)}" fill="none" stroke="var(--sla)" stroke-width="2"/>`;
  if(md.hr){
   g+=`<path d="${curve(M0,CUT,200)} L${X(200)} ${Y0} L${X(CUT)} ${Y0} Z" fill="var(--bad)" opacity=".55" class="tr"/>`;
   g+=`<path d="${curve(M0,80,CUT)}" fill="none" stroke="var(--vio)" stroke-width="3"/>`;
   g+=T(X(165),Y0-46,'high-risk individuals',{a:'middle',s:11.5,w:800,c:'var(--bad)',h:1})+T(X(165),Y0-32,'identified and treated',{a:'middle',s:11,c:'var(--bad)',h:1});
  }else if(md.d){
   g+=`<path d="${curve(m1,80,200)}" fill="none" stroke="var(--vio)" stroke-width="3" class="tr"/>`;
   g+=`<path d="${curve(m1,CUT,200)} L${X(200)} ${Y0} L${X(CUT)} ${Y0} Z" fill="var(--vio)" opacity=".3"/>`;
   g+=`<path d="M${X(M0)} 40 H${X(m1)-2}" stroke="var(--vio)" stroke-width="2.5"/><path d="M${X(m1)-2} 40 l7 -5 v10 z" fill="var(--vio)"/>`+T(X(M0)+6,36,`shift the distribution ${md.d} mmHg`,{s:11.5,w:800,c:'var(--vio)'});
  }
  g+=`<line x1="${X(CUT)}" x2="${X(CUT)}" y1="52" y2="${Y0}" stroke="var(--bad)" stroke-width="2" stroke-dasharray="${md.hr?'':'5 4'}"/>`+T(X(CUT)+4,64,'140',{s:11,w:700,c:'var(--bad)'});
  g+=`<line x1="30" x2="460" y1="${Y0}" y2="${Y0}" stroke="var(--line)" stroke-width="2"/>`;
  [80,100,120,140,160,180,200].forEach(v=>{g+=T(X(v),Y0+15,v,{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=T(245,Y0+30,'systolic BP (mmHg)',{a:'middle',s:11,c:'var(--mute)'});
  g+=T(30,Y0+50,'Illustrative population; mortality figures are the slide\'s (Hypertension 2006)',{s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const above0=1-W1N.cdf(CUT,M0,S),above1=md.hr?0:1-W1N.cdf(CUT,m1,S);
  const tile=(h,v,c)=>`<div style="background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:8px 10px"><div class="small" style="color:var(--mute)">${h}</div><div style="font:800 15px 'Inter Tight';color:${c||'var(--ink)'}">${v}</div></div>`;
  const who=k===0?'nobody':md.hr?`~${Math.round(above0*100)}% (the tail)`:'everyone';
  tiles.innerHTML=tile('Who has to change',who,md.hr?'var(--bad)':md.d?'var(--vio)':'')+tile('Above 140 mmHg',`${Math.round(above1*100)}%`+(k?` (was ${Math.round(above0*100)}%)`:''))+tile('Stroke / CHD / total deaths',md.m?md.m.join(' / '):md.hr?'not given on slide':'baseline',md.m?'var(--ok)':'');
  info.innerHTML=k===0?'<b>Before:</b> the whole population has its own spread of systolic BP. Rose\'s point: London civil servants and Kenyan nomads differ because the <b>whole curve</b> sits in a different place, not just the tail.'
   :md.hr?'<b>High-risk strategy</b> (the traditional medical approach): find the susceptible individuals and protect them, <b>truncating</b> the tail. It suits the individual, motivates patient and doctor, and is cost-effective, but it is palliative and temporary, medicalises prevention and leaves incidence in everyone else untouched.<div class="rx">Limited potential for the population: incidence in everyone below the line is untouched.</div>'
   :`<b>Population strategy</b> (the public health approach): control the causes of incidence so the <b>whole distribution shifts</b> ${md.d} mmHg. Nobody notices much, yet stroke deaths fall ${md.m[0].slice(1)}.<div class="rx">Prevention paradox: many must change, only a few benefit, and you can't predict who, yet the community gains a lot.</div>`;
 };
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{k=+x.dataset.i;draw();});
 draw();
};

/* ---- 4P matrix for Ms. AB ---- */
V.w1fourp=el=>{
 const b=frame(el,{t:'Build Ms. AB\'s 4P matrix'});
 const R=[['Predisposing','Why me?'],['Precipitating','Why now?'],['Perpetuating','Why does it continue?'],['Protective','What can I rely on?']];
 const C=['Biological','Psychological','Social'];
 const ANS=[ // the slide's answer grid
  ['Genetic vulnerability, antenatal exposure, birth complications, traumatic brain injury','Attachment style, personality, isolation, insecurities, fear of abandonment','Domestic violence, poverty, unstable home life, divorce'],
  ['Poor sleep, substance use','Recent loss, stress, re-experienced abandonment fears','Loss of home, loss of relationship, financial stress'],
  ['Poor response to medication, chronic illness (pain)','Personality traits, coping, sense of self, others and the world','Poor finances, ongoing transition, grief'],
  ['Diet, sleep, genes, resilience','Insightful','Community, family and faith support']];
 const F=[
  ['Family history of anxiety and depression',[[0,0]],'Genetic vulnerability: inherited, present long before the illness.'],
  ['Mother used substances in pregnancy',[[0,0]],'Antenatal exposure: a biological vulnerability from before birth.'],
  ['NICU stay for a few weeks',[[0,0]],'Birth complications: biological and predisposing.'],
  ['Multiple hockey concussions',[[0,0]],'Traumatic brain injury: a past biological vulnerability.'],
  ['Parents separated at 3; raised by a single mother',[[0,2]],'Divorce and an unstable home life: a predisposing social factor.'],
  ['Bullied in elementary school',[[0,1],[0,2]],'An adverse childhood event, long before this episode, so predisposing (the slide lists adverse childhood events as predisposing; its grid does not place bullying in a column).'],
  ['Relationship break-up 5 months ago',[[1,1],[1,2]],'The trigger: recent loss (psychological) and loss of the relationship (social).'],
  ['Alcohol use up in the last month',[[1,0]],'Substance use as a trigger: precipitating, biological.'],
  ['Quit university; financial stress',[[1,2],[2,2]],'Financial stress triggered this episode; ongoing poor finances and transition keep it going.'],
  ['Poor response to 6 months of antidepressants',[[2,0]],'Poor response to medication keeps the illness going: perpetuating, biological.'],
  ['Chronic back pain since a car accident at 15',[[2,0]],'Chronic illness (pain) is a current factor that keeps her unwell: perpetuating, biological.'],
  ['Very insightful',[[3,1]],'Insight is her psychological strength: protective.'],
  ['Supportive grandparents',[[3,2]],'Family support: protective, social.'],
  ['Supportive GP',[[3,2]],'Support from her community and care team: protective, social.']];
 let sel=null,placed={},reveal=false,msg='Tap a fact, then a cell.';
 b.innerHTML=`<div class="facts" style="display:flex;flex-wrap:wrap;gap:5px"></div><div class="grid" style="margin-top:8px;overflow-x:auto"></div><div class="vctl"><button class="pill rv">Show slide answer</button><button class="pill rs">Reset</button></div><div class="vinfo"></div>`;
 const fx=b.querySelector('.facts'),gr=b.querySelector('.grid'),info=b.querySelector('.vinfo');
 const draw=()=>{
  fx.innerHTML=F.map((f,i)=>placed[i]!=null?'':`<button class="pill ${sel===i?'on':''}" data-i="${i}" style="border-radius:10px;font-size:12.5px;padding:5px 10px;min-height:32px">${f[0]}</button>`).join('')||'<span class="small">All facts placed.</span>';
  fx.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{sel=+x.dataset.i;msg=`<b>${F[sel][0]}</b>: where does it go?`;draw();});
  let h=`<table class="tbl" style="font-size:12.5px;margin:0"><tr><th></th>${C.map(c=>`<th>${c}</th>`).join('')}</tr>`;
  R.forEach((r,ri)=>{h+=`<tr><td><b>${r[0]}</b><br><span class="small">${r[1]}</span></td>`;
   C.forEach((c,ci)=>{const here=Object.keys(placed).filter(i=>placed[i][0]===ri&&placed[i][1]===ci).map(i=>`<div style="background:var(--ok-bg);border-radius:6px;padding:2px 6px;margin:2px 0">${F[i][0]}</div>`).join('');
    h+=`<td class="cell" data-r="${ri}" data-c="${ci}" style="cursor:${sel!=null?'pointer':'default'};vertical-align:top;min-width:96px;${sel!=null?'outline:1px dashed var(--vio);outline-offset:-3px':''}">${here}${reveal?`<div class="small" style="color:var(--mute)">${ANS[ri][ci]}</div>`:''}</td>`;});
   h+='</tr>';});
  gr.innerHTML=h+'</table>';
  gr.querySelectorAll('.cell').forEach(td=>td.onclick=()=>{if(sel==null)return;const r=+td.dataset.r,c=+td.dataset.c,f=F[sel];
   if(f[1].some(([a,z])=>a===r&&z===c)){placed[sel]=[r,c];msg=`<b>Yes: ${R[r][0].toLowerCase()}, ${C[c].toLowerCase()}.</b> ${f[2]}`;sel=null;}
   else msg=`<b>Not ${R[r][0].toLowerCase()} / ${C[c].toLowerCase()}.</b> Ask: ${f[1][0][0]===0?'is it from her past, making her vulnerable (why me)?':f[1][0][0]===1?'did it set off this episode (why now)?':f[1][0][0]===2?'is it keeping the illness going (why does it continue)?':'is it a strength she can rely on?'}`;
   draw();});
  const n=Object.keys(placed).length;
  info.innerHTML=`${msg}<div class="rx">${n} of ${F.length} facts placed.</div>`;
 };
 b.querySelector('.rv').onclick=e=>{reveal=!reveal;e.target.classList.toggle('on',reveal);e.target.textContent=reveal?'Hide slide answer':'Show slide answer';draw();};
 b.querySelector('.rs').onclick=()=>{placed={};sel=null;msg='Tap a fact, then a cell.';draw();};
 draw();
};

/* ---- Four models of the physician-patient relationship ---- */
V.w1models=el=>{
 const b=frame(el,{t:'Four models of the physician-patient relationship'});
 const M=[
  {n:'Informative',r:'Competent technical expert',v:'Defined, fixed and known to the patient',o:'Provide the relevant facts; implement the intervention the patient selects',a:'Choice of, and control over, medical care',c:'var(--sky)'},
  {n:'Interpretive',r:'Counsellor or advisor',v:'Inchoate and conflicting, needing elucidation',o:'Elucidate and interpret the patient\'s values; inform; implement the patient\'s choice',a:'Self-understanding relevant to medical care',c:'var(--ok)'},
  {n:'Deliberative',r:'Friend or teacher',v:'Open to development and revision through moral discussion',o:'Articulate and persuade toward the most admirable values; inform; implement the patient\'s choice',a:'Moral self-development relevant to medical care',c:'var(--saf)'},
  {n:'Paternalistic',r:'Guardian',v:'Objective and shared by physician and patient',o:'Promote the patient\'s well-being regardless of current preferences',a:'Assenting to objective values',c:'var(--bad)'}];
 const Q=[
  ['The doctor lays out the facts on each option, offers no view, and does whichever the patient picks.',0],
  ['The patient is torn between what they value. The doctor helps them work out what matters most, then carries out their choice.',1],
  ['The doctor argues that one option reflects the more admirable values and tries to persuade, but carries out the patient\'s own decision.',2],
  ['The doctor decides what is best for the patient, whatever the patient currently prefers.',3],
  ['The doctor acts like a teacher, inviting moral discussion so the patient\'s values can develop.',2],
  ['The doctor treats the right values as objective and shared, and expects the patient to assent.',3],
  ['The doctor\'s aim is the patient\'s self-understanding; the doctor acts as a counsellor.',1],
  ['Autonomy here means choice and control: the doctor is a competent technical expert.',0]];
 let m=0,qi=0,ans=null;
 b.innerHTML=pills(M.map(x=>x.n),m)+`<svg viewBox="0 0 480 120" class="vz"></svg><div class="quiz" style="background:var(--soft);border-radius:12px;padding:10px 12px;margin-top:6px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),qz=b.querySelector('.quiz'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const drawQ=()=>{const q=Q[qi];
  qz.innerHTML=`<b style="font:800 13px 'Inter Tight'">Which model? (${qi+1}/${Q.length})</b><p style="margin:4px 0 6px">${q[0]}</p><div style="display:flex;flex-wrap:wrap;gap:5px">${M.map((x,i)=>`<button class="pill ${ans===i?'on':''}" data-i="${i}" style="font-size:12.5px;min-height:32px;padding:4px 11px">${x.n}</button>`).join('')}<button class="pill nx" style="font-size:12.5px;min-height:32px;padding:4px 11px">Next ›</button></div>${ans!=null?`<p class="small" style="margin:6px 0 0;color:${ans===q[1]?'var(--ok)':'var(--bad)'};font-weight:700">${ans===q[1]?'Correct: ':'No, it is '}${M[q[1]].n} (${M[q[1]].r.toLowerCase()}).</p>`:''}`;
  qz.querySelectorAll('.pill[data-i]').forEach(x=>x.onclick=()=>{ans=+x.dataset.i;m=Q[qi][1];draw();});
  qz.querySelector('.nx').onclick=()=>{qi=(qi+1)%Q.length;ans=null;drawQ();};};
 const draw=()=>{
  setPills(mp,m);
  let g=T(30,16,'patient\'s values drive the decision',{s:11,c:'var(--mute)'})+T(450,16,'physician\'s view drives it',{a:'end',s:11,c:'var(--mute)'});
  g+=`<defs><linearGradient id="w1mg" x1="0" x2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset="1" stop-color="var(--bad)"/></linearGradient></defs><rect x="30" y="26" width="420" height="10" rx="5" fill="url(#w1mg)" opacity=".45"/>`;
  M.forEach((x,i)=>{const cx=60+i*120,on=i===m;
   g+=`<circle cx="${cx}" cy="31" r="${on?10:6}" fill="${x.c}" stroke="var(--panel)" stroke-width="2" class="tr"/>`;
   g+=`<rect x="${cx-55}" y="50" width="110" height="56" rx="12" fill="${on?x.c:'var(--panel)'}" stroke="${x.c}" stroke-width="2" class="tr"/>`;
   g+=T(cx,72,x.n,{a:'middle',s:12.5,w:800,c:on?'#fff':'var(--ink)'})+T(cx,90,x.r.replace('Competent technical expert','Technical expert').replace('Counsellor or advisor','Counsellor').replace('Friend or teacher','Friend / teacher'),{a:'middle',s:11,w:600,c:on?'#fff':'var(--mute)'});});
  sv.innerHTML=g;
  const x=M[m];
  info.innerHTML=`<b style="color:${x.c}">${x.n}: ${x.r.toLowerCase()}</b><div style="margin-top:4px"><b>Patient's values:</b> ${x.v}.</div><div><b>Physician's obligation:</b> ${x.o}.</div><div><b>Autonomy means:</b> ${x.a}.</div><div class="rx">${m<3?'The patient\'s own choice is implemented.':'The only model in which the doctor decides regardless of the patient\'s current preferences.'}</div>`;
  drawQ();
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{m=+x.dataset.i;draw();});
 draw();
};

/* ---- Intuition vs deliberation, and the six-step framework ---- */
V.w1delib=el=>{
 const b=frame(el,{t:'From intuition to deliberation: the six-step framework'});
 const S=[
  {n:'Recognition',d:'Gather and manage the appropriate data, considering the relevant values.',q:'What are the facts ("is"), and whose values ("ought") are in play: personal, professional, organizational, patient/family, community?'},
  {n:'Designation',d:'Clarify the goals and describe the ethical conflict.',q:'What are we trying to achieve, and what pulls against what? Slide example: a family should be told of a serious condition vs the patient\'s autonomy and privacy.'},
  {n:'Evaluation',d:'Explain why this problem exists, distinguish the cause, and highlight the ethical issues.',q:'Why has this become a dilemma, and which ethical issues does it raise?'},
  {n:'Clarification',d:'Evaluate the feasible options and identify the implications.',q:'What can realistically be done, and what follows from each option? Theories are lenses here: consequences (utilitarianism), duties (deontology), balancing principles (principlism).'},
  {n:'Determination',d:'Decide the "best" solution to the problem.',q:'Which option is best justified, and can you explain why?'},
  {n:'Implementation',d:'Take action, with an established evaluation process.',q:'Who does what, and how will you check whether it worked?'}];
 let route=1,st=0;
 b.innerHTML=pills(['Intuition','Deliberation'],route)+`<svg viewBox="0 0 480 232" class="vz"></svg><div class="vctl st"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),ctl=b.querySelector('.st'),info=b.querySelector('.vinfo'),rp=b.querySelector('.pills');
 const chev=(x,y,w,txt,fill,tc)=>`<path d="M${x} ${y} h${w-12} l12 16 l-12 16 h${-(w-12)} l12 -16 z" fill="${fill}" class="tr"/>`+T(x+w/2+4,y+20,txt,{a:'middle',s:11.5,w:800,c:tc||'#fff'});
 const draw=()=>{
  setPills(rp,route);
  let g='';
  if(!route){
   g+=chev(20,30,140,'Moral dilemma','var(--sla)')+chev(166,30,140,'Moral judgment','var(--bad)')+chev(312,30,150,'Reasons afterwards','var(--saf)');
   g+=T(20,92,'Social intuitionism: the judgment comes first;',{s:12,w:700})+T(20,108,'reasoning ("rationalism") is built to defend it.',{s:12,w:700});
   ['Fast','Unconscious','Automatic','Error prone'].forEach((w,i)=>{g+=`<rect x="${20+i*112}" y="132" width="104" height="30" rx="15" fill="var(--bad-bg)" stroke="var(--bad)"/>`+T(72+i*112,151,w,{a:'middle',s:12,w:700,c:'var(--bad)'});});
   g+=T(20,190,'Heuristics like this suit everyday decisions.',{s:11.5,c:'var(--mute)'});
   ctl.innerHTML='';
  }else{
   g+=chev(10,8,120,'Moral dilemma','var(--sla)')+chev(136,8,190,'Rational deliberation','var(--vio)')+chev(332,8,138,'Moral judgment','var(--ok)');
   [['Identify the problem',0],['Resolve the dilemma',3]].forEach(([lab,o],r)=>{const y=62+r*88;
    g+=T(14,y-10,lab,{s:11.5,w:800,c:'var(--mute)'});
    for(let j=0;j<3;j++){const i=o+j,cx=60+j*150,on=i===st,done=i<st;
     if(j<2)g+=`<path d="M${cx+34} ${y+18} H${cx+112}" stroke="var(--line)" stroke-width="2"/><path d="M${cx+112} ${y+18} l-7 -5 v10 z" fill="var(--line)"/>`;
     g+=`<circle cx="${cx}" cy="${y+18}" r="${on?22:18}" fill="${on?'var(--vio)':done?'var(--vio-bg)':'var(--panel)'}" stroke="var(--vio)" stroke-width="2" class="tr"/>`+T(cx,y+23,i+1,{a:'middle',s:14,w:800,c:on?'#fff':'var(--vio)'});
     g+=T(cx+28,y+48,S[i].n,{a:'middle',s:11.5,w:on?800:600,c:on?'var(--vio)':'var(--ink)',h:1});}});
   g+=`<path d="M394 80 C450 80 450 124 360 124 H100 C60 124 60 132 60 144" stroke="var(--line)" stroke-width="1.5" fill="none" stroke-dasharray="4 4"/>`;
   g+=T(20,224,'Slow, conscious, effortful, reliable: for complex decisions.',{s:11.5,c:'var(--mute)'});
   ctl.innerHTML=`<button class="pill bk">‹ Back</button>${S.map((x,i)=>`<button class="pill ${i===st?'on':''}" data-s="${i}">${i+1}</button>`).join('')}<button class="pill nx">Next ›</button>`;
   ctl.querySelector('.bk').onclick=()=>{st=Math.max(0,st-1);draw();};
   ctl.querySelector('.nx').onclick=()=>{st=Math.min(5,st+1);draw();};
   ctl.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{st=+x.dataset.s;draw();});
  }
  sv.innerHTML=g;
  info.innerHTML=route?`<b>Step ${st+1}, ${S[st].n}</b> (${st<3?'identify the problem':'resolve the dilemma'}): ${S[st].d}<div class="rx">Ask: ${S[st].q}</div>`
   :'<b>Intuition:</b> a moral dilemma triggers a gut moral judgment, and the reasons are found afterwards. Morals work this way: personal, intuitive and hard to argue or debate.<div class="rx">Ethics is the rational, deliberative alternative: switch to Deliberation.</div>';
 };
 rp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{route=+x.dataset.i;draw();});
 draw();
};

VMAPX['w1-dx']=Object.assign(VMAPX['w1-dx']||{},{'Pre-test probability and predictive value':['w1pretest']});
VMAPX['w1-pophealth']=Object.assign(VMAPX['w1-pophealth']||{},{'High-risk vs population strategy':['w1rose']});
VMAPX['w1-bps']=Object.assign(VMAPX['w1-bps']||{},{'Worked case: Ms. AB':['w1fourp']});
VMAPX['w1-ethics']=Object.assign(VMAPX['w1-ethics']||{},{'Four models of the physician-patient relationship':['w1models'],'A six-step ethical decision-making framework':['w1delib']});

/* ================= WEEK 2 VISUALS: building blocks ================= */
Object.assign(VTXT,{
w2ap:['One way down the axon: unmyelinated vs myelinated','Pick an axon type and watch the impulse travel from the soma end to the terminal. Green = depolarized, blue = repolarizing (refractory), peach = resting. Press Restart to fire again.','Positive charge in the depolarized patch spreads to the next resting patch (local current). The patch behind cannot fire again because its Na⁺ channels are inactivated and extra K⁺ channels are open, so the impulse only goes forward. With myelin, Na⁺ enters only at the nodes of Ranvier and the impulse jumps node to node: much faster.'],
w2sarc:['Sliding filaments: which bands shorten?','Drag the slider (or tap Relaxed / Contracted) to contract the sarcomere. The bars underneath compare each band with its resting length.','The A band (length of the thick filaments) never changes. The I band and H zone shrink because the thin filaments slide toward the M line; no filament gets shorter, the overlap just increases.'],
w2ecc:['Excitation-contraction coupling in ten steps','Step through with Next and Back, or tap a step number. The highlighted part of the drawing is what acts in that step; green dots are Ca²⁺.','Nerve → sarcolemma and T-tubule → voltage sensor → SR Ca²⁺ channel → Ca²⁺ on troponin → crossbridges pull. Relaxation needs the SR Ca²⁺-ATPase to pump Ca²⁺ back.'],
w2abdo:['Quadrants and regions of the abdomen','Choose 4 quadrants or 9 regions and tap an area to name it. In the quiz, tap an organ, then the quadrant where most of it lies (the slide\'s drag-and-drop).','Quadrants are cut by vertical and horizontal lines through the umbilicus; the nine regions by the midclavicular, subcostal and transtubercular planes. The patient\'s right is on your left. Liver and gallbladder RUQ, stomach and spleen LUQ, appendix RLQ.'],
w2img:['What colour is it? Tissues across the four modalities','Pick a modality to see how each tissue appears, darkest to brightest, and its reading convention.','X-ray and CT grade tissues by how much they block X-rays (air black, bone and metal white). MRI depends on the weighting (T2: fluid bright). Ultrasound depends on echoes (fluid black, dense tissue white).']
});
SIDE.add('w2ecc');SIDE.add('w2img');SIDE.add('w2abdo');

/* ---- Action potential propagation ---- */
V.w2ap=el=>{
 const b=frame(el,{t:'One way down the axon'});
 let mode=0;
 b.innerHTML=pills(['Unmyelinated','Myelinated'],mode)+`<svg viewBox="0 0 480 210" class="vz"></svg><div class="vctl"><button class="pill rs">Restart</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const X0=40,X1=450,Y=96,H=34,DEP=46,REF=90;
 const NODES=[40,108,176,244,312,380,448];
 const V0=70,DT=0.32; // px per s (unmyelinated); s per node jump (myelinated)
 const tEnd=()=>mode?DT*(NODES.length-1):(X1-X0)/V0;
 const col=s=>s===1?'var(--ok)':s===2?'var(--sky)':'var(--rose-bg)';
 const stateAt=d=>d<0?0:d<DEP?1:d<DEP+REF?2:0; // d = distance behind the front (px) or time-equivalent
 let t0=0;
 const draw=t=>{
  const tt=Math.max(0,t-t0);
  let g='';
  g+=T(X0,22,'soma end',{s:11,c:'var(--mute)'})+T(X1,22,'axon terminal',{a:'end',s:11,c:'var(--mute)'});
  g+=`<path d="M${X0} 34 H${X1-8}" stroke="var(--mute)" stroke-width="2"/><path d="M${X1-8} 29 l10 5 l-10 5 z" fill="var(--mute)"/>`+T(245,48,'direction of travel',{a:'middle',s:10.5,c:'var(--mute)'});
  let front;
  if(!mode){
   front=X0+tt*V0;
   for(let x=X0;x<X1;x+=6){const s=stateAt(front-x);g+=`<rect x="${x}" y="${Y-H/2}" width="6.5" height="${H}" fill="${col(s)}"/>`;}
   g+=`<rect x="${X0}" y="${Y-H/2}" width="${X1-X0}" height="${H}" fill="none" stroke="var(--line)" stroke-width="2"/>`;
   if(front<X1+DEP){const fx=Math.min(front,X1);
    g+=`<path d="M${fx-18} ${Y-4} q 18 -16 34 0" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M${fx+16} ${Y-4} l-6 -1 l3 -5 z" fill="var(--ink)"/>`;
    g+=T(fx+2,Y+H/2+16,'local current',{a:'middle',s:10.5,w:700,c:'var(--ink)',h:1});}
  }else{
   const k=Math.floor(tt/DT); // index of most recently fired node
   front=k>=NODES.length-1?X1:NODES[Math.min(k,NODES.length-1)];
   for(let i=0;i<NODES.length-1;i++){const a=NODES[i],z=NODES[i+1];
    g+=`<rect x="${a}" y="${Y-H/2}" width="${z-a}" height="${H}" fill="var(--rose-bg)" stroke="var(--line)"/>`;
    g+=`<rect x="${a+7}" y="${Y-H/2-12}" width="${z-a-14}" height="12" rx="6" fill="var(--iod)" opacity=".75"/><rect x="${a+7}" y="${Y+H/2}" width="${z-a-14}" height="12" rx="6" fill="var(--iod)" opacity=".75"/>`;}
   NODES.forEach((x,i)=>{const since=tt-i*DT,s=since<0?0:since<DT*1.2?1:since<DT*3.2?2:0;
    g+=`<rect x="${x-6}" y="${Y-H/2}" width="12" height="${H}" fill="${col(s)}" stroke="var(--line)" class="tr"/>`;
    if(s===1)g+=T(x,Y-H/2-18,'Na⁺',{a:'middle',s:11,w:800,c:'var(--ok)',h:1});});
   if(k<NODES.length-1){const a=NODES[Math.max(0,k)],z=NODES[Math.max(0,k)+1];
    g+=`<path d="M${a+6} ${Y} Q ${(a+z)/2} ${Y-12} ${z-8} ${Y}" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M${z-8} ${Y} l-7 -4 l1 7 z" fill="var(--ink)"/>`;}
   g+=T(NODES[1],Y+H/2+28,'myelin',{a:'middle',s:10.5,w:700,c:'var(--iod)',h:1})+T(NODES[2],Y+H/2+28,'node of Ranvier ↑',{s:10.5,w:700,c:'var(--mute)',h:1});
  }
  // legend
  [['resting',0],['depolarized',1],['repolarizing (refractory)',2]].forEach(([n,s],i)=>{const lx=X0+i*130;
   g+=`<rect x="${lx}" y="160" width="14" height="14" rx="3" fill="${col(s)}" stroke="var(--line)"/>`+T(lx+20,171,n,{s:11});});
  const done=tt>=tEnd();
  g+=T(X0,198,`time: ${tt.toFixed(1)} s${done?` · reached the terminal at ${tEnd().toFixed(1)} s`:''}`,{s:11.5,w:700,c:done?'var(--ok)':'var(--ink)'})+T(X1,198,'illustrative timing',{a:'end',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  if(tt>tEnd()+3)t0=t; // loop
 };
 let tNow=0;
 const L=loop(el,t=>{tNow=t;draw(t);});
 const setInfo=()=>{info.innerHTML=mode?`<b>Myelinated axon.</b> The myelin insulates the internodes, so Na⁺ enters only at the <b>nodes of Ranvier</b>. The voltage pulse spreads under the myelin and is <b>regenerated at the next node</b> (saltatory conduction). Here it reaches the terminal in ${(DT*(NODES.length-1)).toFixed(1)} s instead of ${((X1-X0)/V0).toFixed(1)} s.<div class="rx">Lose the myelin (MS in the CNS) and conduction slows or fails.</div>`:`<b>Unmyelinated axon.</b> The depolarized patch (+ inside) pulls charge from the resting patch ahead and brings it to threshold, so the wave creeps along every bit of membrane. Behind it the membrane is <b>repolarizing</b>: Na⁺ channels inactivated, extra K⁺ channels open, so it cannot fire again.<div class="rx">That refractory wake is why action potentials are unidirectional.</div>`;};
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{mode=+x.dataset.i;setPills(mp,mode);t0=tNow;setInfo();draw(tNow);});
 b.querySelector('.rs').onclick=()=>{t0=tNow;draw(tNow);};
 setInfo();
};

/* ---- Sliding filaments ---- */
V.w2sarc=el=>{
 const b=frame(el,{t:'Sliding filaments'});
 let c=0;
 b.innerHTML=pills(['Relaxed','Contracted'],0)+`<svg viewBox="0 0 480 250" class="vz"></svg><div><label class="small" style="display:block;margin-top:4px">Contraction: <b class="cv"></b></label><input type="range" min="0" max="1" step="0.01" value="0" class="rng2" aria-label="Contraction"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rg=b.querySelector('.rng2'),mp=b.querySelector('.pills');
 const M=240,A=170,TH=128,S0=400,S1=300;
 const zig=x=>`<path d="M${x} 52 l-7 12 l14 14 l-14 14 l14 14 l-14 14 l14 14 l-7 10" fill="none" stroke="var(--bad)" stroke-width="3"/>`;
 const draw=()=>{
  const S=S0-(S0-S1)*c,zl=M-S/2,zr=M+S/2,t1=zl+TH,t2=zr-TH,a1=M-A/2,a2=M+A/2;
  const I=(a1-zl)*2,Hz=Math.max(0,t2-t1),I0=(M-A/2-(M-S0/2))*2,H0=(M+S0/2-TH)-(M-S0/2+TH);
  let g='';
  // band brackets
  const br=(x1,x2,y,lab,colr)=>x2-x1<2?'':`<path d="M${x1} ${y+6} V${y} H${x2} V${y+6}" fill="none" stroke="${colr}" stroke-width="2"/>`+T((x1+x2)/2,y-4,lab,{a:'middle',s:11,w:800,c:colr,h:1});
  g+=br(zl,a1,22,'½ I','var(--saf)')+br(a2,zr,22,'½ I','var(--saf)')+br(a1,a2,22,'A band','var(--vio)');
  if(Hz>18)g+=br(t1,t2,40,'H zone','var(--sky)');else g+=T(M,36,'H zone (narrow)',{a:'middle',s:10.5,w:700,c:'var(--sky)',h:1});
  g+=zig(zl)+zig(zr);
  g+=`<line x1="${M}" x2="${M}" y1="50" y2="172" stroke="var(--vio)" stroke-width="2.5"/>`;
  // titin
  [88,136].forEach(y=>{let d=`M${zl} ${y}`;const n=8,w=(a1-zl)/n;for(let i=0;i<n;i++)d+=` q ${w/4} -5 ${w/2} 0 q ${w/4} 5 ${w/2} 0`;
   let d2=`M${a2} ${y}`;const w2=(zr-a2)/n;for(let i=0;i<n;i++)d2+=` q ${w2/4} -5 ${w2/2} 0 q ${w2/4} 5 ${w2/2} 0`;
   g+=`<path d="${d}" fill="none" stroke="var(--ok)" stroke-width="1.6"/><path d="${d2}" fill="none" stroke="var(--ok)" stroke-width="1.6"/>`;});
  // thin filaments
  [64,112,160].forEach(y=>{g+=`<line x1="${zl}" x2="${t1}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 7"/><line x1="${zl}" x2="${t1}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="2"/>`;
   g+=`<line x1="${t2}" x2="${zr}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 7"/><line x1="${t2}" x2="${zr}" y1="${y}" y2="${y}" stroke="var(--saf)" stroke-width="2"/>`;});
  // thick filaments with heads
  [88,136].forEach(y=>{g+=`<rect x="${a1}" y="${y-5}" width="${A}" height="10" rx="5" fill="var(--vio)" opacity=".85"/>`;
   for(let x=a1+10;x<a2-8;x+=14){if(Math.abs(x-M)<12)continue;const dir=x<M?-1:1;
    g+=`<path d="M${x} ${y-5} l${dir*5} -9 M${x} ${y+5} l${dir*5} 9" stroke="var(--vio)" stroke-width="2.2" stroke-linecap="round"/>`;}});
  g+=T(zl,190,'Z',{a:'middle',s:12,w:800,c:'var(--bad)'})+T(zr,190,'Z',{a:'middle',s:12,w:800,c:'var(--bad)'})+T(M,190,'M',{a:'middle',s:12,w:800,c:'var(--vio)'});
  // length bars
  const bars=[['A band',A,A,'var(--vio)'],['I band',I,I0,'var(--saf)'],['H zone',Hz,H0,'var(--sky)'],['Sarcomere',S,S0,'var(--ink)']];
  bars.forEach(([n,v,v0,colr],i)=>{const x=30+i*112,w=96,p=v/v0;
   g+=T(x,210,n,{s:11,w:700})+`<rect x="${x}" y="216" width="${w}" height="10" rx="5" fill="var(--panel)" stroke="var(--line)"/><rect x="${x}" y="216" width="${(w*p).toFixed(1)}" height="10" rx="5" fill="${colr}" class="tr"/>`+T(x+w,240,Math.round(p*100)+'% of rest',{a:'end',s:10.5,c:p<0.999?'var(--bad)':'var(--ok)',w:700});});
  sv.innerHTML=g;
  b.querySelector('.cv').textContent=c<0.02?'relaxed':c>0.98?'fully contracted':Math.round(c*100)+'%';
  setPills(mp,c<0.5?0:1);
  info.innerHTML=c<0.02?`<b>Relaxed.</b> Ca²⁺ is back in the SR, tropomyosin covers the myosin-binding sites, and the thin filaments (orange) overlap the thick filaments (purple) only a little. Titin (green) anchors the thick filaments to the Z lines.`:`<b>Contracting.</b> Ca²⁺ on troponin uncovers the binding sites; myosin heads pull the thin filaments toward the <b>M line</b>. The Z lines move closer: the sarcomere is ${Math.round(S/S0*100)}% of its resting length. The <b>A band is unchanged</b>; the <b>I band (${Math.round(I/I0*100)}%) and H zone (${Math.round(Hz/H0*100)}%) shrink</b>.<div class="rx">Filaments slide; they do not shorten.</div>`;
 };
 rg.oninput=()=>{c=+rg.value;draw();};
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{c=+x.dataset.i;rg.value=c;draw();});
 draw();
};

/* ---- Excitation-contraction coupling ---- */
V.w2ecc=el=>{
 const b=frame(el,{t:'Excitation-contraction coupling'});
 const S=[
  ['Neurotransmitter release','The action potential reaches the axon terminal at the NMJ and synaptic vesicles release acetylcholine into the cleft.','term'],
  ['Action potential on the muscle','The muscle membrane depolarizes and the action potential spreads along the sarcolemma and down the T-tubule.','tt'],
  ['Voltage sensor','A voltage sensor in the T-tubule membrane detects the depolarization.','vs'],
  ['SR Ca²⁺ channel opens','The sensor is linked to a Ca²⁺ channel in the SR membrane, which opens.','ch'],
  ['Ca²⁺ binds troponin','Ca²⁺ floods out of the SR and binds troponin, which moves tropomyosin off the myosin-binding sites on actin.','tn'],
  ['Crossbridges form','Myosin heads bind actin and perform the powerstroke.','my'],
  ['Thin filament pulled','The thin filaments, and the Z line they are anchored to, are pulled toward the centre: contraction.','z'],
  ['Ca²⁺-ATPase pumps','The Ca²⁺-ATPase in the SR membrane pumps Ca²⁺ back into the SR (this costs ATP).','pump'],
  ['Ca²⁺ leaves troponin','As cytosolic Ca²⁺ falls, Ca²⁺ comes off troponin and tropomyosin covers the binding sites again.','tn'],
  ['Relaxation','Myosin heads detach and the thin filaments slide back out: the muscle relaxes.','z']];
 let st=0;
 b.innerHTML=pills(S.map((x,i)=>i+1),0,'sm')+`<svg viewBox="0 0 480 260" class="vz"></svg><div class="vctl"><button class="pill bk">‹ Back</button><button class="pill nx">Next ›</button></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const hl=(k)=>S[st][2]===k;
 const draw=()=>{
  setPills(mp,st);
  const s=st+1,caOut=s>=5&&s<=8,shift=(s===7||s===8)?-22:(s===6?-8:0),apOn=s===2||s===3,tt=s>=2&&s<=4;
  let g='';
  // sarcolemma + cytosol
  g+=`<rect x="10" y="70" width="460" height="185" rx="10" fill="var(--soft)"/>`;
  g+=`<path d="M10 70 H132 V180 Q142 192 152 180 V70 H470" fill="none" stroke="${hl('tt')?'var(--bad)':'var(--line)'}" stroke-width="${hl('tt')?4:3}" class="tr"/>`;
  g+=T(470,64,'sarcolemma',{a:'end',s:10.5,c:'var(--mute)'})+T(160,198,'T-tubule',{s:10.5,c:'var(--mute)'});
  if(apOn||s===2){g+=T(100,86,'+ + +',{s:11,w:800,c:'var(--bad)'})+T(121,130,'+',{s:12,w:800,c:'var(--bad)'})+T(121,160,'+',{s:12,w:800,c:'var(--bad)'})+T(100,62,'action potential →',{a:'middle',s:10.5,w:700,c:'var(--bad)',h:1});}
  // axon terminal
  g+=`<path d="M40 8 Q60 2 70 14 L74 30 Q80 52 60 62 Q30 66 22 50 Q16 32 40 8 Z" fill="${hl('term')?'var(--sky)':'var(--sky-bg)'}" stroke="var(--sky)" stroke-width="2" class="tr"/>`;
  [[38,30],[52,26],[46,44],[60,42]].forEach(([x,y])=>{g+=`<circle cx="${x}" cy="${y}" r="5" fill="var(--panel)" stroke="var(--sky)"/>`;});
  if(s===1)[[40,66],[52,68],[64,66]].forEach(([x,y])=>{g+=`<circle cx="${x}" cy="${y}" r="2.5" fill="var(--sky)"/>`;});
  g+=T(80,20,'axon terminal (NMJ)',{s:10.5,c:'var(--mute)'});
  // SR
  g+=`<rect x="168" y="100" width="290" height="44" rx="22" fill="var(--vio-bg)" stroke="var(--vio)" stroke-width="2"/>`+T(452,94,'sarcoplasmic reticulum',{a:'end',s:10.5,c:'var(--vio)',w:700});
  // voltage sensor and channel
  g+=`<rect x="146" y="116" width="10" height="14" rx="2" fill="${hl('vs')?'var(--hl)':'var(--panel)'}" stroke="var(--ink)" stroke-width="1.5" class="tr"/>`;
  g+=`<path d="M156 123 Q162 112 168 123" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
  g+=`<rect x="166" y="114" width="10" height="18" rx="2" fill="${hl('ch')?'var(--hl)':(s>=4&&s<=7?'var(--ok)':'var(--panel)')}" stroke="var(--ink)" stroke-width="1.5" class="tr"/>`;
  if(hl('vs'))g+=T(150,110,'voltage sensor',{a:'middle',s:10.5,w:800,h:1});
  if(hl('ch'))g+=T(182,110,'Ca²⁺ channel',{s:10.5,w:800,h:1});
  // pump
  g+=`<ellipse cx="360" cy="144" rx="13" ry="7" fill="${hl('pump')?'var(--hl)':'var(--saf-bg)'}" stroke="var(--saf)" stroke-width="1.5" class="tr"/>`;
  if(hl('pump'))g+=T(380,162,'Ca²⁺-ATPase',{s:10.5,w:800,h:1});
  // Ca dots
  const caIn=[[200,112],[230,130],[260,114],[290,128],[320,112],[350,126],[380,114],[410,128],[430,116]];
  const caCy=[[200,186],[236,192],[270,184],[304,190],[338,186],[372,192],[406,184],[436,190],[250,164]];
  (caOut?caCy:caIn).forEach(([x,y],i)=>{const back=s===8&&i<4;const p=back?caIn[i]:[x,y];g+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--ok)" class="tr"/>`;});
  // thin filament
  const zx=196+shift;
  g+=`<path d="M${zx} 176 l-6 10 l12 10 l-12 10 l12 10 l-6 8" fill="none" stroke="${hl('z')?'var(--bad)':'var(--bad)'}" stroke-width="${hl('z')?4:3}" class="tr"/>`;
  g+=`<line x1="${zx}" x2="${zx+250}" y1="200" y2="200" stroke="var(--saf)" stroke-width="7" stroke-dasharray="2 6" stroke-linecap="round"/><line x1="${zx}" x2="${zx+250}" y1="200" y2="200" stroke="var(--saf)" stroke-width="2"/>`;
  for(let i=0;i<5;i++){const x=zx+40+i*44,bound=s>=5&&s<=8;g+=`<circle cx="${x}" cy="200" r="${hl('tn')?6:4.5}" fill="${bound?'var(--ok)':'var(--iod)'}" stroke="var(--ink)" stroke-width="1" class="tr"/>`;}
  if(hl('tn'))g+=T(zx+40,222+0,'troponin',{a:'middle',s:10.5,w:800,h:1});
  g+=T(zx-6,250,'Z line',{a:'middle',s:10.5,c:'var(--bad)',w:700});
  // thick filament + heads
  g+=`<rect x="250" y="226" width="210" height="10" rx="5" fill="var(--vio)" opacity=".85"/>`;
  for(let i=0;i<6;i++){const x=268+i*32,att=s>=6&&s<=7;
   g+=att?`<path d="M${x} 226 L${x-12} 204" stroke="${hl('my')?'var(--hl)':'var(--vio)'}" stroke-width="4" stroke-linecap="round" class="tr"/>`:`<path d="M${x} 226 L${x-4} 214" stroke="var(--vio)" stroke-width="4" stroke-linecap="round"/>`;}
  g+=T(462,250,'myosin',{a:'end',s:10.5,c:'var(--vio)',w:700});
  if(shift)g+=`<path d="M${zx+60} 172 h-24" stroke="var(--ink)" stroke-width="2"/><path d="M${zx+36} 172 l7 -4 v8 z" fill="var(--ink)"/>`;
  sv.innerHTML=g;
  info.innerHTML=`<b>Step ${s}: ${S[st][0]}</b><div style="margin-top:4px">${S[st][1]}</div><div class="rx">${s<=4?'Excitation: getting the signal to the SR.':s<=7?'Contraction: Ca²⁺ is in the cytosol.':'Relaxation: Ca²⁺ is being cleared.'}</div>`;
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{st=+x.dataset.i;draw();});
 b.querySelector('.bk').onclick=()=>{st=(st+S.length-1)%S.length;draw();};
 b.querySelector('.nx').onclick=()=>{st=(st+1)%S.length;draw();};
 draw();
};

/* ---- Abdominal quadrants and regions ---- */
V.w2abdo=el=>{
 const b=frame(el,{t:'Quadrants and regions of the abdomen'});
 const Q=[['RUQ','Right upper quadrant',0,0],['LUQ','Left upper quadrant',1,0],['RLQ','Right lower quadrant',0,1],['LLQ','Left lower quadrant',1,1]];
 const R=['Right hypochondriac','Epigastric','Left hypochondriac','Right lateral (lumbar)','Umbilical','Left lateral (lumbar)','Right inguinal','Pubic','Left inguinal'];
 const ORG=[['Liver','RUQ'],['Gallbladder','RUQ'],['Stomach','LUQ'],['Spleen','LUQ'],['Appendix','RLQ']];
 let mode=0,sel=null,org=null,placed={},msg='';
 b.innerHTML=pills(['4 quadrants','9 regions','Quiz: organs'],0)+`<svg viewBox="0 0 480 280" class="vz"></svg><div class="orgs pills sm" style="margin-top:6px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills'),ob=b.querySelector('.orgs');
 const L=150,Rt=330,Tp=40,Bt=260,CX=240,UY=150; // torso box
 const draw=()=>{
  setPills(mp,mode);
  let g='',hits='';
  g+=`<path d="M${L} ${Tp} Q${CX} ${Tp-20} ${Rt} ${Tp} L${Rt+10} ${Bt-40} Q${Rt} ${Bt} ${CX} ${Bt+10} Q${L} ${Bt} ${L-10} ${Bt-40} Z" fill="var(--rose-bg)" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<path d="M${L+8} 100 Q${CX} 70 ${Rt-8} 100" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3"/>`+T(Rt+14,100,'costal margin',{s:10,c:'var(--mute)'});
  g+=`<circle cx="${CX}" cy="${UY}" r="4" fill="var(--mute)"/>`+T(CX+8,UY+16,'umbilicus',{s:10,c:'var(--mute)'});
  g+=T(L-14,30,'patient\'s RIGHT',{a:'middle',s:10.5,w:800,c:'var(--bad)'})+T(Rt+14,30,'patient\'s LEFT',{a:'middle',s:10.5,w:800,c:'var(--sky)'});
  if(mode!==1){
   Q.forEach(([ab,n,cx,cy],i)=>{const x=cx?CX:L,y=cy?UY:Tp,w=cx?Rt-CX:CX-L,h=cy?Bt-UY:UY-Tp;const on=sel===i;
    if(on)g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--vio)" opacity=".25"/>`;
    hits+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" class="hit" data-q="${i}" style="cursor:pointer"/>`;
    g+=T(x+w/2,y+(cy?28:h-14),ab,{a:'middle',s:14,w:800,c:on?'var(--vio)':'var(--ink)'});
    const here=Object.keys(placed).filter(o=>placed[o]===i);
    here.forEach((o,j)=>{const ok=ORG.find(z=>z[0]===o)[1]===ab;g+=T(x+w/2,y+(cy?50:h-60)+j*16,o,{a:'middle',s:11.5,w:700,c:ok?'var(--ok)':'var(--bad)',h:1});});});
   g+=`<line x1="${CX}" x2="${CX}" y1="${Tp-14}" y2="${Bt+8}" stroke="var(--vio)" stroke-width="2"/><line x1="${L-12}" x2="${Rt+12}" y1="${UY}" y2="${UY}" stroke="var(--vio)" stroke-width="2"/>`;
   g+=T(CX,Bt+24,'median line',{a:'middle',s:10.5,c:'var(--vio)'})+T(L-16,UY+4,'transumbilical',{a:'end',s:10.5,c:'var(--vio)'});
  }else{
   const xs=[L,200,280,Rt],ys=[Tp,115,185,Bt];
   for(let r=0;r<3;r++)for(let c2=0;c2<3;c2++){const i=r*3+c2,on=sel===i;
    if(on)g+=`<rect x="${xs[c2]}" y="${ys[r]}" width="${xs[c2+1]-xs[c2]}" height="${ys[r+1]-ys[r]}" fill="var(--vio)" opacity=".25"/>`;
    hits+=`<rect x="${xs[c2]}" y="${ys[r]}" width="${xs[c2+1]-xs[c2]}" height="${ys[r+1]-ys[r]}" fill="transparent" class="hit" data-q="${i}" style="cursor:pointer"/>`;
    g+=T((xs[c2]+xs[c2+1])/2,(ys[r]+ys[r+1])/2+4,i+1,{a:'middle',s:13,w:800,c:on?'var(--vio)':'var(--mute)'});}
   g+=`<line x1="200" x2="200" y1="${Tp-14}" y2="${Bt+8}" stroke="var(--vio)" stroke-width="2"/><line x1="280" x2="280" y1="${Tp-14}" y2="${Bt+8}" stroke="var(--vio)" stroke-width="2"/>`;
   g+=`<line x1="${L-12}" x2="${Rt+12}" y1="115" y2="115" stroke="var(--bad)" stroke-width="2"/><line x1="${L-12}" x2="${Rt+12}" y1="185" y2="185" stroke="var(--ok)" stroke-width="2"/>`;
   g+=T(L-16,119,'subcostal',{a:'end',s:10.5,w:700,c:'var(--bad)'})+T(L-16,189,'transtubercular',{a:'end',s:10.5,w:700,c:'var(--ok)'})+T(240,Bt+24,'midclavicular planes',{a:'middle',s:10.5,w:700,c:'var(--vio)'});
  }
  sv.innerHTML=g+hits;
  sv.querySelectorAll('.hit').forEach(r=>r.onclick=()=>{const i=+r.dataset.q;sel=i;
   if(mode===2){if(!org){msg='Tap an organ button first.';}else{placed[org]=i;const ok=ORG.find(z=>z[0]===org)[1]===Q[i][0];msg=ok?`<b style="color:var(--ok)">Yes:</b> most of the ${org.toLowerCase()} lies in the ${Q[i][1].toLowerCase()}.`:`<b style="color:var(--bad)">Not quite:</b> most of the ${org.toLowerCase()} lies in the ${Q.find(q=>q[0]===ORG.find(z=>z[0]===org)[1])[1].toLowerCase()}.`;org=null;}}
   draw();});
  ob.style.display=mode===2?'':'none';
  ob.innerHTML=ORG.map(([o])=>`<button class="pill ${org===o?'on':''}" data-o="${o}">${o}${placed[o]!=null?' ✓':''}</button>`).join('')+`<button class="pill rs">Reset</button>`;
  ob.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{org=x.dataset.o;msg=`Now tap the quadrant where most of the <b>${org.toLowerCase()}</b> lies.`;draw();});
  ob.querySelector('.rs').onclick=()=>{placed={};org=null;sel=null;msg='';draw();};
  if(mode===0)info.innerHTML=sel==null?'Tap a quadrant. Lines through the <b>umbilicus</b>: one vertical (median), one horizontal.':`<b>${Q[sel][0]}: ${Q[sel][1]}</b>. Named for the <b>patient's</b> side, so the right quadrants are on your left as you face the patient.`;
  else if(mode===1)info.innerHTML=sel==null?'Tap a region. Two vertical <b>midclavicular planes</b> and two horizontal planes, <b>subcostal</b> (upper) and <b>transtubercular</b> (lower), make a 3 × 3 grid.':`<b>${sel+1}. ${R[sel]} region</b>${sel%3===1?' (middle column: epigastric, umbilical, pubic)':''}.`;
  else{const n=Object.keys(placed).length,right=Object.keys(placed).filter(o=>Q[placed[o]][0]===ORG.find(z=>z[0]===o)[1]).length;
   info.innerHTML=(msg||'Tap an organ, then a quadrant.')+`<div class="rx">${right} of ${ORG.length} placed correctly${n===ORG.length&&right===ORG.length?': all done.':''}</div>`;}
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{mode=+x.dataset.i;sel=null;msg='';draw();});
 draw();
};

/* ---- Imaging appearances ---- */
V.w2img=el=>{
 const b=frame(el,{t:'What colour is it?'});
 const TIS=['Air','Fat','Fluid','Soft tissue','Bone','Metal'];
 // grey level 0 (black) .. 1 (white); null = not described in the notes
 const MOD=[
  {n:'X-ray',v:[0,.3,.45,.45,.85,1],r:'AP film read as if facing the patient in anatomical position; at least two views at right angles.',k:'Differential absorption: denser and thicker = whiter. Fat, fluid and soft tissue are all shades of grey, so neighbours of the same type blur (silhouetting).',f:'The notes\' chart draws soft tissue darker than fat; fat is the less dense of the two, so it is shown darker here.'},
  {n:'CT',v:[0,.42,.48,.5,.95,1],r:'Axial slices viewed from the supine patient\'s feet: anterior at the top, patient\'s right on your left.',k:'Same X-ray physics in slices, so no superimposition and better contrast; bone is shown best, soft tissues look similar.',f:''},
  {n:'MRI T1 fat-sat',v:[.05,.05,.05,.5,null,null],r:'Axial slices viewed like CT, from the feet.',k:'Short TE and TR. T1 shows fat best, so it is usually fat-suppressed; then soft tissue is grey and fluid, air and fat are dark.',f:''},
  {n:'MRI T2',v:[.05,.75,1,.5,null,null],r:'Axial slices viewed like CT, from the feet.',k:'Long TE and TR: fluid is bright, so oedema around damaged tissue stands out. With fat saturation, fat turns dark too.',f:''},
  {n:'Ultrasound',v:[null,null,0,.5,.95,null],r:'Top of the screen = nearest the probe; left of the screen = the probe\'s indicator side.',k:'Echoes: high-density tissue reflects strongly (white), fluid gives few or no echoes (black), medium echoes are grey.',f:''}];
 let m=0;
 b.innerHTML=pills(MOD.map(x=>x.n),0)+`<svg viewBox="0 0 480 150" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),mp=b.querySelector('.pills');
 const draw=()=>{
  setPills(mp,m);const M=MOD[m];let g='';
  g+=`<defs><linearGradient id="w2ig" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>`;
  g+=`<rect x="20" y="118" width="440" height="10" rx="5" fill="url(#w2ig)" stroke="var(--line)"/>`+T(20,144,'black',{s:10.5,c:'var(--mute)'})+T(460,144,'white',{a:'end',s:10.5,c:'var(--mute)'});
  TIS.forEach((t,i)=>{const x=20+i*75,v=M.v[i];
   if(v==null){g+=`<rect x="${x}" y="22" width="62" height="62" rx="10" fill="var(--panel)" stroke="var(--line)" stroke-dasharray="4 3"/>`+T(x+31,58,'not in notes',{a:'middle',s:9.5,c:'var(--mute)'});}
   else{const c=Math.round(v*255);g+=`<rect x="${x}" y="22" width="62" height="62" rx="10" fill="rgb(${c},${c},${c})" stroke="var(--line)" class="tr"/>`;
    g+=`<path d="M${20+v*440} 112 l-5 -8 h10 z" fill="var(--vio)"/>`;}
   g+=T(x+31,100,t,{a:'middle',s:11.5,w:700});});
  g+=T(20,14,M.n,{s:12.5,w:800,c:'var(--vio)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>${M.n}</b><div style="margin-top:4px">${M.k}</div><div style="margin-top:4px"><b>Reading convention:</b> ${M.r}</div>${M.f?`<p class="small" style="margin:6px 0 0">${M.f}</p>`:''}`;
 };
 mp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{m=+x.dataset.i;draw();});
 draw();
};

VMAPX['w2-cc1']=Object.assign(VMAPX['w2-cc1']||{},{'How an action potential moves forward':['w2ap']});
VMAPX['w2-muscle']=Object.assign(VMAPX['w2-muscle']||{},{'Why skeletal muscle is striated: the sarcomere':['w2sarc']});
VMAPX['w2-cc2']=Object.assign(VMAPX['w2-cc2']||{},{'Excitation-contraction coupling, step by step':['w2ecc']});
VMAPX['w2-systems']=Object.assign(VMAPX['w2-systems']||{},{'Abdominal quadrants, regions and the peritoneum':['w2abdo']});
VMAPX['w2-imaging']=Object.assign(VMAPX['w2-imaging']||{},{'Comparing the four modalities':['w2img']});

/* ================= WEEK 3 VISUALS: genes, growth and nutrition ================= */
Object.assign(VTXT,{
w3dq:['Corrected age and the developmental quotient','Pick a case from the lectures, or drag the sliders: age now, gestational age at birth, and the developmental age the milestones fit. Watch which age the DQ divides by.','DQ = developmental age ÷ chronological age. For a baby born preterm, divide by the corrected age (chronological age minus the weeks born early) until 24 months. A DQ above 0.7 is typical; below 0.7 is a significant delay.'],
w3ped:['Three pedigrees, three patterns','Choose a pattern. Tap any person in the pedigree to see why they are shaded (or not).','Autosomal dominant: every generation, both sexes, male-to-male transmission. Autosomal recessive: one sibship of unaffected carrier parents, often with consanguinity. X-linked: affected males linked through carrier females, never male to male.'],
w3prenatal:['Prenatal screening and diagnosis by gestational week','Drag the gestational age and choose the risk level. Lit bars are the tests available that week; the box lists what each one offers.','Screening (eFTS 11–13+6 weeks, anatomy scan 18–20 weeks, NIPT after 9 weeks for higher risk) gives a risk; only fetal tissue (CVS 11–13 weeks, amniocentesis 15–20 weeks) gives a diagnosis.'],
w3tests:['Which test can see it?','Pick a finding. The marker shows its size on the resolution scale; the tiles show whether each test detects it.','Choose the test by the size of the change: karyotype for whole chromosomes and structure (>5 Mb), FISH for one region you already suspect, microarray for copy-number changes down to about 10 kb, QF-PCR for a fast count of 13, 18, 21, X and Y, and sequencing for single-base changes.'],
w3dri:['EAR and RDA: whose needs does an intake meet?','Drag the intake along the curve of individual requirements, or jump to a reference value. The shaded area is the share of people whose requirement is met.','Requirements vary between people in a roughly normal curve. The EAR is the median requirement (meets 50% of people); the RDA is EAR + 2 SD (meets about 97.5%), so it is the target used to judge an individual diet.']
});
SIDE.add('w3ped');SIDE.add('w3tests');

/* ---- Corrected age and DQ ---- */
V.w3dq=el=>{
 const b=frame(el,{t:'Corrected age and the developmental quotient'});
 const PRE=[
  {n:'George, 16 mo, term',ca:16,ga:40,da:9,x:'Pulls to stand and cruises, sits, pincer grasp, object permanence, consonant babble: developmental age about 9 months (8–10 acceptable). His ASQ-3 had four areas in the black zone: global developmental delay, refer.'},
  {n:'6 mo, born at 32 wk',ca:6,ga:32,da:4,x:'Meets the 4-month Nipissing items and only some 6-month ones. Born 8 weeks (2 months) early, so his corrected age is 4 months: on track and starting to catch up. Not worrying.'},
  {n:'3 mo, term (video)',ca:3,ga:40,da:2.5,x:'Head control, tracks, coos, hands mostly open: developmental age 2–3 months. On track.'}];
 let ca=16,ga=40,da=9,p=0;
 b.innerHTML=pills(PRE.map(x=>x.n),p,'sm')+`<svg viewBox="0 0 480 196" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Chronological age: <b class="cav"></b> months</label><input type="range" min="1" max="36" step="1" value="${ca}" class="rng2 rca" aria-label="Chronological age in months">
 <label class="small" style="display:block">Gestational age at birth: <b class="gav"></b> weeks</label><input type="range" min="24" max="40" step="1" value="${ga}" class="rng2 rga" aria-label="Gestational age at birth in weeks">
 <label class="small" style="display:block">Developmental age (milestones met): <b class="dav"></b> months</label><input type="range" min="0.5" max="36" step="0.5" value="${da}" class="rng2 rda" aria-label="Developmental age in months"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=m=>40+m/36*420,G=q=>40+Math.min(q,1.5)/1.5*420;
 const draw=()=>{
  setPills(b.querySelector('.pills'),p);
  b.querySelector('.cav').textContent=ca;b.querySelector('.gav').textContent=ga;b.querySelector('.dav').textContent=da;
  const wp=40-ga,pre=ga<37,corr=pre&&ca<24,mp=wp/4,ref=corr?Math.max(0.5,ca-mp):ca,dq=da/ref,low=dq<0.7;
  let g=T(40,18,'Age in months',{s:12,w:700});
  g+=`<line x1="40" x2="460" y1="60" y2="60" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>`;
  for(let m=0;m<=36;m+=6)g+=`<line x1="${X(m)}" x2="${X(m)}" y1="55" y2="65" stroke="var(--mute)"/>`+T(X(m),80,m,{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<line x1="${X(24)}" x2="${X(24)}" y1="20" y2="66" stroke="var(--mute)" stroke-dasharray="3 3"/>`+T(X(24)+4,26,'24 mo: stop correcting',{s:10,c:'var(--mute)'});
  if(pre&&ca>mp)g+=`<rect x="${X(0)}" y="52" width="${X(mp)-X(0)}" height="16" rx="4" fill="var(--saf-bg)" stroke="var(--saf)"/>`+T(40,32,'shaded: born '+wp+' wk early',{s:10,w:700,c:'var(--saf)'});
  const mk=(m,lab,c,up)=>`<circle cx="${X(Math.min(36,m))}" cy="60" r="6.5" fill="${c}" stroke="var(--panel)" stroke-width="2" class="tr"/>`+T(X(Math.min(36,m)),up?44:98,lab,{a:'middle',s:11,w:800,c,h:1});
  g+=mk(ca,'CA '+ca,'var(--ink)',true);
  if(corr)g+=mk(ref,'corrected '+(Math.round(ref*10)/10),'var(--saf)',false);
  g+=`<path d="M${X(Math.min(36,da))} 112 l-6 -9 h12 z" fill="var(--vio)"/>`+T(X(Math.min(36,da)),124,'DA '+da,{a:'middle',s:11,w:800,c:'var(--vio)',h:1});
  // DQ gauge
  g+=T(40,148,'DQ = DA ÷ '+(corr?'corrected age':'CA'),{s:12,w:700})+T(460,148,'DQ '+dq.toFixed(2),{a:'end',s:13,w:800,c:low?'var(--bad)':'var(--ok)'});
  g+=`<rect x="40" y="158" width="420" height="16" rx="8" fill="var(--ok-bg)" stroke="var(--line)"/><rect x="40" y="158" width="${G(0.7)-40}" height="16" rx="8" fill="var(--bad-bg)"/>`;
  g+=`<rect x="40" y="161" width="${Math.max(4,G(dq)-40)}" height="10" rx="5" fill="${low?'var(--bad)':'var(--ok)'}" class="tr"/>`;
  g+=`<line x1="${G(0.7)}" x2="${G(0.7)}" y1="154" y2="178" stroke="var(--ink)" stroke-width="2"/>`+T(G(0.7),190,'0.7',{a:'middle',s:11,c:'var(--mute)'})+T(G(1),190,'1.0',{a:'middle',s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  const how=corr?`Born at ${ga} weeks = ${wp} weeks (${mp} months) early. Corrected age = ${ca} − ${mp} = <b>${Math.round(ref*10)/10} months</b>. DQ = ${da} ÷ ${Math.round(ref*10)/10} = <b>${dq.toFixed(2)}</b>.`
   :pre?`Born at ${ga} weeks, but now ${ca} months old: past 24 months most preterm children have caught up, so use chronological age. DQ = ${da} ÷ ${ca} = <b>${dq.toFixed(2)}</b>.`
   :`${ga>=37?'Born at term: no correction.':''} DQ = ${da} ÷ ${ca} = <b>${dq.toFixed(2)}</b>.`;
  info.innerHTML=(p>=0?`<b>${PRE[p].n}:</b> ${PRE[p].x}<div style="margin-top:6px">${how}</div>`:how)+`<div class="rx">${low?'DQ below 0.7: significant delay. Confirm with a standardized screening tool and refer.':'DQ 0.7 or above: within the typical range. The DQ is only an estimate; confirm with a screening tool.'}</div>`;};
 const bind=(c,f)=>{b.querySelector(c).oninput=e=>{f(+e.target.value);p=-1;draw();};};
 bind('.rca',v=>ca=v);bind('.rga',v=>ga=v);bind('.rda',v=>da=v);
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{p=+q.dataset.i;const P=PRE[p];ca=P.ca;ga=P.ga;da=P.da;
  b.querySelector('.rca').value=ca;b.querySelector('.rga').value=ga;b.querySelector('.rda').value=da;draw();});
 draw();
};

/* ---- Pedigree patterns ---- */
V.w3ped=el=>{
 const b=frame(el,{t:'Three pedigrees, three patterns'});
 const Y=[40,120,200];
 const PAT=[
  {n:'Autosomal dominant',
   P:[['a1',0,200,'m','A','Affected grandfather. He passes the variant to a son and a daughter.'],['a2',0,280,'f','N','Unaffected grandmother.'],
      ['b2',1,90,'m','A','Affected son of an affected father: male-to-male transmission, which rules out X-linked inheritance.'],['b1',1,150,'f','N','Unaffected spouse, from outside the family.'],
      ['b3',1,240,'f','N','Unaffected daughter: she did not inherit the variant.'],['b5',1,330,'m','N','Unaffected spouse.'],['b4',1,390,'f','A','Affected daughter: both sexes are affected about equally.'],
      ['c1',2,80,'m','A','Affected grandson: the condition appears in every generation (vertical pattern).'],['c2',2,160,'f','N','Unaffected granddaughter.'],
      ['c3',2,320,'f','A','Affected granddaughter, through her affected mother.'],['c4',2,400,'m','N','Unaffected grandson.']],
   C:[['a1','a2',['b2','b3','b4']],['b2','b1',['c1','c2']],['b5','b4',['c3','c4']]],
   clue:['Affected people in <b>every generation</b> (vertical)','Males and females affected about equally','All forms of transmission, including <b>male to male</b>','A single affected child of unaffected parents can be a new dominant variant'],
   risk:'Each child of an affected parent has a 1 in 2 chance of inheriting the variant.'},
  {n:'Autosomal recessive',
   P:[['a1',0,200,'m','C','Grandfather: an unaffected carrier. Carriers usually go unnoticed for generations.'],['a2',0,280,'f','N','Unaffected grandmother.'],
      ['b2',1,120,'m','C','Unaffected carrier son.'],['b1',1,180,'f','C','His partner is a relative (double line = consanguinity) and, like him, a carrier. Relatives are more likely to share the same variant.'],
      ['b4',1,300,'m','N','Unaffected spouse.'],['b3',1,360,'f','N','Unaffected daughter (her carrier status is unknown).'],
      ['c1',2,60,'m','N','Unaffected son.'],['c2',2,120,'f','A','Affected daughter: two copies, one from each carrier parent.'],['c3',2,180,'m','A','Affected son: affected children cluster in one sibship (horizontal pattern).'],['c4',2,240,'f','C','Unaffected carrier daughter.'],
      ['c5',2,310,'f','N','Unaffected cousin.'],['c6',2,370,'m','N','Unaffected cousin.']],
   C:[['a1','a2',['b2','b3']],['b2','b1',['c1','c2','c3','c4'],1],['b4','b3',['c5','c6']]],
   clue:['Affected people usually in <b>one sibship</b>, one generation (horizontal)','Males and females affected about equally','Parents are <b>unaffected carriers</b>','<b>Consanguinity</b> increases the number affected'],
   risk:'Each child of two carrier parents: 1 in 4 affected, 1 in 2 carrier.'},
  {n:'X-linked',
   P:[['a1',0,200,'m','A','Affected grandfather. He gives his X to every daughter and his Y to every son.'],['a2',0,280,'f','N','Unaffected grandmother.'],
      ['b1',1,40,'m','N','Unaffected spouse.'],['b2',1,100,'f','X','Obligate carrier: every daughter of an affected man carries his X. Usually unaffected, but skewed X-inactivation can make a carrier mildly or fully affected.'],
      ['b3',1,210,'m','N','Unaffected son: he received his father\'s Y, not the X. No male-to-male transmission.'],['b4',1,270,'f','N','Unaffected spouse.'],
      ['b6',1,380,'m','N','Unaffected spouse.'],['b5',1,440,'f','X','Obligate carrier daughter.'],
      ['c1',2,40,'f','N','Unaffected granddaughter.'],['c2',2,100,'m','A','Affected grandson: the condition passed from an affected man through his carrier daughter to her son.'],
      ['c3',2,210,'f','N','Unaffected: the son of an affected man cannot pass it on.'],['c4',2,270,'m','N','Unaffected: no male-to-male transmission.'],
      ['c5',2,380,'f','N','Unaffected granddaughter (she may be a carrier).'],['c6',2,440,'m','N','Unaffected grandson: a son of a carrier may or may not inherit her affected X.']],
   C:[['a1','a2',['b2','b3','b5']],['b1','b2',['c1','c2']],['b3','b4',['c3','c4']],['b6','b5',['c5','c6']]],
   clue:['Affected <b>males almost exclusively</b>','Passed from carrier females to sons','<b>No male-to-male transmission</b>','Carrier females may be mildly or fully affected (skewed X-inactivation)'],
   risk:'Each son of a carrier mother has a 1 in 2 chance of being affected; every daughter of an affected man is a carrier and none of his sons is affected.'}];
 let s=0,sel=null;
 b.innerHTML=pills(PAT.map(x=>x.n),s)+`<svg viewBox="0 0 480 262" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const sym=(q,on)=>{const [id,gn,x,sx,st]=q,y=Y[gn],sk=on?'var(--saf)':'var(--ink)',sw=on?3:1.6;let g='';
  const fill=st==='A'?'var(--vio)':'var(--panel)';
  if(sx==='m'){g+=`<rect x="${x-11}" y="${y-11}" width="22" height="22" fill="${fill}" stroke="${sk}" stroke-width="${sw}"/>`;if(st==='C')g+=`<rect x="${x}" y="${y-11}" width="11" height="22" fill="var(--vio)"/><rect x="${x-11}" y="${y-11}" width="22" height="22" fill="none" stroke="${sk}" stroke-width="${sw}"/>`;}
  else{g+=`<circle cx="${x}" cy="${y}" r="11.5" fill="${fill}" stroke="${sk}" stroke-width="${sw}"/>`;if(st==='C')g+=`<path d="M${x} ${y-11.5} A11.5 11.5 0 0 1 ${x} ${y+11.5} Z" fill="var(--vio)"/><circle cx="${x}" cy="${y}" r="11.5" fill="none" stroke="${sk}" stroke-width="${sw}"/>`;
   if(st==='X')g+=`<circle cx="${x}" cy="${y}" r="3.6" fill="var(--vio)"/>`;}
  return `<g data-id="${id}" style="cursor:pointer">${g}<rect x="${x-16}" y="${y-16}" width="32" height="32" fill="transparent"/></g>`;};
 const draw=()=>{const P=PAT[s],by={};P.P.forEach(q=>by[q[0]]=q);setPills(b.querySelector('.pills'),s);
  let g='';['I','II','III'].forEach((r,k)=>{g+=T(6,Y[k]+4,r,{s:12,w:700,c:'var(--mute)'});});
  P.C.forEach(([m,f,kids,cons])=>{const A=by[m],B=by[f],y=Y[A[1]],x1=Math.min(A[2],B[2])+11,x2=Math.max(A[2],B[2])-11,mid=(A[2]+B[2])/2;
   g+=cons?`<line x1="${x1}" x2="${x2}" y1="${y-2.5}" y2="${y-2.5}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${x1}" x2="${x2}" y1="${y+2.5}" y2="${y+2.5}" stroke="var(--ink)" stroke-width="1.6"/>`+T(mid,y-18,'relatives',{a:'middle',s:10,c:'var(--mute)'})
     :`<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1.6"/>`;
   const ky=y+40,xs=kids.map(k=>by[k][2]),lo=Math.min(mid,...xs),hi=Math.max(mid,...xs);
   g+=`<line x1="${mid}" x2="${mid}" y1="${y+(cons?2.5:0)}" y2="${ky}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${lo}" x2="${hi}" y1="${ky}" y2="${ky}" stroke="var(--ink)" stroke-width="1.6"/>`;
   xs.forEach(x=>{g+=`<line x1="${x}" x2="${x}" y1="${ky}" y2="${Y[A[1]+1]-11.5}" stroke="var(--ink)" stroke-width="1.6"/>`;});});
  P.P.forEach(q=>{g+=sym(q,sel===q[0]);});
  // legend
  const lx=[20,150,290];
  g+=`<rect x="${lx[0]}" y="238" width="14" height="14" fill="var(--vio)" stroke="var(--ink)"/>`+T(lx[0]+20,250,'affected',{s:11});
  if(s===1)g+=`<rect x="${lx[1]}" y="238" width="14" height="14" fill="var(--panel)" stroke="var(--ink)"/><rect x="${lx[1]+7}" y="238" width="7" height="14" fill="var(--vio)"/>`+T(lx[1]+20,250,'carrier (half-shaded)',{s:11});
  if(s===2)g+=`<circle cx="${lx[1]+7}" cy="245" r="7.5" fill="var(--panel)" stroke="var(--ink)"/><circle cx="${lx[1]+7}" cy="245" r="2.6" fill="var(--vio)"/>`+T(lx[1]+20,250,'carrier female (dot)',{s:11});
  g+=T(lx[2],250,'tap a person',{s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  sv.querySelectorAll('g[data-id]').forEach(n=>n.onclick=()=>{sel=n.dataset.id;draw();});
  const who=sel&&by[sel];
  info.innerHTML=(who?`<b>${['I','II','III'][who[1]]}, ${who[3]==='m'?'male':'female'}:</b> ${who[5]}<div style="margin-top:8px"></div>`:'')+`<b>${P.n} clues</b><ul style="margin:4px 0 0 18px;padding:0">${P.clue.map(c=>`<li>${c}</li>`).join('')}</ul><div class="rx">${P.risk}</div>`;};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{s=+q.dataset.i;sel=null;draw();});
 draw();
};

/* ---- Prenatal timeline ---- */
V.w3prenatal=el=>{
 const b=frame(el,{t:'Prenatal screening and diagnosis by gestational week'});
 const R=[
  {n:'NIPT',s:9,e:24.01,c:'var(--sky)',inv:0,x:hi=>`Cell-free DNA in maternal blood, mostly from the placenta. &gt;99% detection of T21, 1% false positive; also T13, T18, X and Y. No miscarriage risk. ${hi?'Publicly funded at higher risk (previous trisomy, age ≥40, NT &gt;3.5 mm, positive eFTS, twins).':'Low risk: not funded (can pay privately) and not first line in Ontario.'}`},
  {n:'NT ultrasound',s:11,e:14,c:'var(--sky)',inv:0,x:()=>'Nuchal translucency alone: 69–75% T21 detection, 5–8.1% false positive; also T13, T18, Turner. NT &gt;3.5 mm: higher risk of aneuploidy, heart defect, skeletal dysplasia, Noonan syndrome.'},
  {n:'eFTS',s:11,e:14,c:'var(--sky)',inv:0,x:()=>'Enhanced first trimester screen: NT + PAPP-A, hCG, PlGF, AFP. 85–90% T21 detection, 3–6% false positive. Positive if risk &gt;1 in 350. Screens T18, not T13.'},
  {n:'Anatomy scan',s:18,e:21,c:'var(--sky)',inv:0,x:()=>'Fetal anatomy ultrasound at 18–20 weeks: neural tube, abdominal wall, major heart defects, skeletal dysplasia.'},
  {n:'CVS',s:11,e:14,c:'var(--rose)',inv:1,x:()=>'Diagnostic. Chorionic villi (placenta), usually through the cervix under ultrasound. Miscarriage 1/400 (0.25%). Confined placental mosaicism possible. QF-PCR in 2 days, final result 2–3 weeks.'},
  {n:'Amniocentesis',s:15,e:21,ext:24.01,c:'var(--rose)',inv:1,x:()=>'Diagnostic. Amniotic fluid by needle through the abdomen, 15–20 weeks or later. Miscarriage 1/800 (0.125%). QF-PCR in 2 days, final result 3–4 weeks.'}];
 let w=12,hi=0;
 b.innerHTML=pills(['Low risk','Higher risk'],hi,'sm')+`<svg viewBox="0 0 480 236" class="vz"></svg><div><label class="small" style="display:block;margin-top:4px">Gestational age: <b class="wv"></b> weeks</label><input type="range" min="6" max="24" step="1" value="${w}" class="rng2 rw" aria-label="Gestational age in weeks"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>130+(Math.min(24,v)-6)/18*330;
 const on=(r,v)=>v>=r.s&&v<(r.ext||r.e);
 const draw=()=>{setPills(b.querySelector('.pills'),hi);b.querySelector('.wv').textContent=w;
  let g=T(8,16,'Screening (risk)',{s:11,w:800,c:'var(--sky)'})+T(8,146,'Diagnosis (fetal tissue)',{s:11,w:800,c:'var(--rose)'});
  R.forEach((r,k)=>{const y=22+k*28+(r.inv?18:0),a=on(r,w);
   g+=T(8,y+15,r.n,{s:12,w:700,c:a?'var(--ink)':'var(--mute)'});
   g+=`<rect x="130" y="${y+3}" width="330" height="16" rx="8" fill="var(--panel)" stroke="var(--line)"/>`;
   if(r.ext)g+=`<rect x="${X(r.e)}" y="${y+3}" width="${X(r.ext)-X(r.e)}" height="16" rx="8" fill="${r.c}" opacity=".25"/>`;
   const lowNipt=r.n==='NIPT'&&!hi;
   g+=`<rect x="${X(r.s)}" y="${y+3}" width="${X(r.e)-X(r.s)}" height="16" rx="8" fill="${r.c}" opacity="${a?(lowNipt?.5:.95):.3}" ${lowNipt?'stroke-dasharray="4 3" stroke="var(--ink)"':''} class="tr"/>`;});
  for(let v=6;v<=24;v+=2)g+=T(X(v),214,v,{a:'middle',s:10.5,c:'var(--mute)'});
  g+=T(X(15),229,'weeks of gestation',{a:'middle',s:10.5,c:'var(--mute)'});
  g+=`<line x1="${X(w)}" x2="${X(w)}" y1="20" y2="202" stroke="var(--saf)" stroke-width="2.5"/>`+T(X(w),12,w+' wk',{a:'middle',s:12,w:800,c:'var(--saf)',h:1});
  sv.innerHTML=g;
  const av=R.filter(r=>on(r,w));
  info.innerHTML=(av.length?av.map(r=>`<div style="margin-bottom:6px"><b>${r.n}:</b> ${r.x(hi)}</div>`).join(''):`<b>${w} weeks:</b> too early for any of these tests. Take the history, review risk factors, discuss the options to come, and confirm folic acid.`)+
   `<div class="rx">Ontario: offer every woman screening → if high risk, offer NIPT → if positive, offer CVS or amniocentesis. Termination, if chosen, before 24 weeks.</div>`;};
 b.querySelector('.rw').oninput=e=>{w=+e.target.value;draw();};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{hi=+q.dataset.i;draw();});
 draw();
};

/* ---- Which test can see it? ---- */
V.w3tests=el=>{
 const b=frame(el,{t:'Which test can see it?'});
 const TS=['Karyotype','FISH','Microarray','QF-PCR','Sequencing'];
 const F=[
  {n:'Trisomy 21 (free)',sz:3e7,lab:'whole chromosome',r:[[2,'47,+21: counts the chromosomes and shows they are free (nondisjunction).'],[2,'A chromosome 21 probe shows three signals, even in non-dividing cells.'],[2,'Extra copy of chromosome 21, but cannot say whether it is free or translocated.'],[2,'Three peaks 1:1:1 or two peaks 2:1 in 48 h. Confirm with a karyotype.'],[0,'Not a sequence change.']]},
  {n:'Robertsonian T21',sz:3e7,lab:'whole-arm rearrangement',r:[[2,'Shows the extra 21 attached to a 14: der(14;21). The only routine test that shows the structure, so parents can be tested.'],[1,'Copy number shows trisomy; a whole-chromosome paint can show the rearrangement if you ask.'],[1,'Sees the extra 21q but not that it is translocated.'],[1,'Sees the trisomy only: needs a karyotype to rule out a translocation (recurrence risk).'],[0,'Not a sequence change.']]},
  {n:'Balanced carrier parent',sz:3e7,lab:'balanced rearrangement',r:[[2,'45 chromosomes with a 14;21 fusion: healthy carrier at high risk of an unbalanced pregnancy.'],[1,'Only a paint or targeted probe set would show the fusion.'],[0,'No gain or loss of unique genes (only repetitive p-arm DNA is lost), so nothing to see.'],[0,'Counts are normal.'],[0,'Not a sequence change.']]},
  {n:'Mosaic trisomy 21',sz:3e7,lab:'whole chromosome, some cells',r:[[2,'Counts many cells: 46,XY[20]/47,XY,+21[10].'],[1,'Interphase FISH can count signals in many cells.'],[1,'Copy number is averaged over all the cells sampled.'],[1,'Tissue culture is needed to rule out mosaicism.'],[0,'Not a sequence change.']]},
  {n:'22q11.2 deletion',sz:2.5e6,lab:'microdeletion',r:[[0,'Too small: the G-banded karyotype is normal.'],[2,'HIRA probe: one chromosome 22 shows only the green control signal. 46,XY.ish del(22)(q11.2q11.2)(HIRA-).'],[2,'Deletion detected genome-wide without having to suspect it.'],[0,'Only looks at 13, 18, 21, X and Y.'],[0,'Not designed to look for a multi-gene deletion.']]},
  {n:'17p11.2 dup, 3.8 Mb',sz:3.8e6,lab:'3.8 Mb duplication',r:[[0,'Below the ~5 Mb resolution of G-banding.'],[1,'Only if you already suspected this region and probed it.'],[2,'17p11.2(16,590,716–20,441,358)x3: three copies = duplication (Potocki-Lupski in Noah).'],[0,'Only looks at 13, 18, 21, X and Y.'],[0,'Not a sequence change.']]},
  {n:'Missense variant',sz:1,lab:'1 base pair',r:[[0,'Far below karyotype resolution.'],[0,'No probe sees one base.'],[0,'Resolution only down to about 10 kb.'],[0,'Counts chromosomes only.'],[2,'Sanger sequencing of one gene, a panel or the exome reads base by base. A negative result does not rule the disease out.']]}];
 let f=0;
 b.innerHTML=pills(F.map(x=>x.n),f,'sm')+`<svg viewBox="0 0 480 150" class="vz"></svg><div class="tiles" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:6px;margin-top:8px"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),tl=b.querySelector('.tiles'),info=b.querySelector('.vinfo');
 const X=v=>40+Math.log10(Math.max(1,v))/8*420;
 const BARS=[['Karyotype',5e6,1e8,'var(--sky)'],['Microarray',1e4,1e8,'var(--vio)'],['Single-gene tests',1,1e4,'var(--ok)']];
 const VD=[['not detected','var(--bad)','var(--bad-bg)'],['partly / only if targeted','var(--iod)','var(--iod-bg)'],['detects it','var(--ok)','var(--ok-bg)']];
 const draw=()=>{const Fd=F[f];setPills(b.querySelector('.pills'),f);
  let g=T(40,14,'Smallest change each test can see',{s:12,w:700});
  BARS.forEach(([n,a,z,c],k)=>{const y=24+k*24,hit=Fd.sz>=a;g+=`<rect x="${X(a)}" y="${y}" width="${X(z)-X(a)}" height="16" rx="8" fill="${c}" opacity="${hit?.9:.25}" class="tr"/>`+T(X(a)+(k===2?4:6),y+12.5,n,{s:11,w:700,c:hit?'#fff':'var(--ink)'});});
  g+=`<line x1="40" x2="460" y1="102" y2="102" stroke="var(--line)" stroke-width="2"/>`;
  [[1,'1 bp'],[1e3,'1 kb'],[1e4,'10 kb'],[1e6,'1 Mb'],[5e6,'5 Mb'],[1e8,'100 Mb']].forEach(([v,l])=>{g+=`<line x1="${X(v)}" x2="${X(v)}" y1="98" y2="106" stroke="var(--mute)"/>`+T(X(v),118,l,{a:'middle',s:10.5,c:'var(--mute)'});});
  g+=`<line x1="${X(Fd.sz)}" x2="${X(Fd.sz)}" y1="20" y2="104" stroke="var(--saf)" stroke-width="2.5" stroke-dasharray="5 3"/><path d="M${X(Fd.sz)} 106 l-6 9 h12 z" fill="var(--saf)"/>`+T(Math.min(400,Math.max(70,X(Fd.sz))),138,Fd.lab,{a:'middle',s:12,w:800,c:'var(--saf)',h:1});
  sv.innerHTML=g;
  tl.innerHTML=TS.map((t,k)=>{const [v]=Fd.r[k],D=VD[v];return `<div style="border:1.5px solid ${D[1]};background:${D[2]};border-radius:10px;padding:7px 9px"><b style="font:700 13px 'Inter Tight';display:block">${t}</b><span style="font-size:12px;font-weight:700;color:${D[1]}">${D[0]}</span></div>`;}).join('');
  info.innerHTML=`<b>${Fd.n}</b><ul style="margin:4px 0 0 18px;padding:0">${TS.map((t,k)=>`<li><b>${t}:</b> ${Fd.r[k][1]}</li>`).join('')}</ul>`;};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{f=+q.dataset.i;draw();});
 draw();
};

/* ---- EAR and RDA ---- */
V.w3dri=el=>{
 const b=frame(el,{t:'EAR and RDA: whose needs does an intake meet?'});
 const erf=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y;};
 const cdf=z=>0.5*(1+erf(z/Math.SQRT2)),pdf=z=>Math.exp(-z*z/2);
 const JUMP=[['1 SD below EAR',-1],['At the EAR',0],['At the RDA',2]];
 let z=0,j=1;
 b.innerHTML=pills(JUMP.map(x=>x[0]),j,'sm')+`<svg viewBox="0 0 480 196" class="vz"></svg><div><label class="small" style="display:block;margin-top:4px">Intake: <b class="zv"></b></label><input type="range" min="-3" max="3" step="0.1" value="${z}" class="rng2 rz" aria-label="Intake in standard deviations from the EAR"></div><div class="vinfo"></div><p class="small">The slides round the RDA to 97.5% of the population (the 2.5% tail above +2 SD); the exact normal-curve value is 97.7%.</p>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>40+(v+3.5)/7*400,Yb=150,H=110,Yc=v=>Yb-H*pdf(v);
 const curve=(a,c)=>{let d=`M${X(a)} ${Yb}`;for(let v=a;v<=c+1e-9;v+=0.05)d+=` L${X(v).toFixed(1)} ${Yc(v).toFixed(1)}`;return d+` L${X(c)} ${Yb} Z`;};
 const draw=()=>{setPills(b.querySelector('.pills'),j);const pc=cdf(z)*100,lab=z===0?'EAR':z===2?'RDA':(z>0?'EAR + ':'EAR − ')+Math.abs(z).toFixed(1)+' SD';
  b.querySelector('.zv').textContent=lab;
  let g=T(40,16,'Individual requirements for a nutrient',{s:12,w:700});
  g+=`<path d="${curve(-3.5,3.5)}" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>`;
  g+=`<path d="${curve(-3.5,z)}" fill="var(--ok)" opacity=".55"/>`;
  g+=`<path d="${curve(-3.5,3.5).replace(/ Z$/,'')}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  [-3,-2,-1,0,1,2,3].forEach(v=>{g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${Yb}" y2="${Yb+5}" stroke="var(--mute)"/>`+T(X(v),Yb+18,v===0?'mean':(v>0?'+':'−')+Math.abs(v)+' SD',{a:'middle',s:10.5,c:'var(--mute)'});});
  [[0,'EAR'],[2,'RDA']].forEach(([v,l])=>{g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${Yc(v)-14}" y2="${Yb}" stroke="var(--vio)" stroke-width="1.5" stroke-dasharray="3 3"/>`+T(X(v),Yc(v)-18,l,{a:'middle',s:11.5,w:800,c:'var(--vio)'});});
  g+=`<line x1="${X(z)}" x2="${X(z)}" y1="26" y2="${Yb+2}" stroke="var(--saf)" stroke-width="2.5"/>`+T(X(z),Yb+36,'intake',{a:'middle',s:12,w:800,c:'var(--saf)',h:1});
  g+=T(460,34,pc.toFixed(1)+'% met',{a:'end',s:12,w:800,c:'var(--ok)'})+T(460,50,(100-pc).toFixed(1)+'% need more',{a:'end',s:12,w:800,c:'var(--bad)'});
  sv.innerHTML=g;
  const tx=z===0?'At the <b>EAR</b> (Estimated Average Requirement): the median requirement. It meets the needs of half the population and must be set first, from research evidence.'
   :z===2?'At the <b>RDA</b> (Recommended Dietary Allowance) = EAR + 2 SD: meets the needs of about 97.5% of people; only about 2.5% need more. Used to judge the quality of a diet.'
   :`An intake at ${lab} meets the requirement of about ${pc.toFixed(0)}% of people.`;
  info.innerHTML=tx+`<div class="rx">No EAR (not enough evidence)? Use the AI (Adequate Intake). The UL is the highest daily intake unlikely to harm almost anyone.</div>`;};
 b.querySelector('.rz').oninput=e=>{z=Math.round(+e.target.value*10)/10;j=JUMP.findIndex(x=>x[1]===z);draw();};
 b.querySelectorAll('.pills .pill').forEach(q=>q.onclick=()=>{j=+q.dataset.i;z=JUMP[j][1];b.querySelector('.rz').value=z;draw();});
 draw();
};

VMAPX['w3-milestones']=Object.assign(VMAPX['w3-milestones']||{},{'Developmental age, corrected age and DQ':['w3dq']});
VMAPX['w3-pedigree']=Object.assign(VMAPX['w3-pedigree']||{},{'Recognizing patterns of inheritance':['w3ped']});
VMAPX['w3-screening']=Object.assign(VMAPX['w3-screening']||{},{'Prenatal screening options':['w3prenatal']});
VMAPX['w3-testing']=Object.assign(VMAPX['w3-testing']||{},{'Molecular tests: sequencing, panels and exome':['w3tests']});
VMAPX['w3-nutrition']=Object.assign(VMAPX['w3-nutrition']||{},{'Dietary Reference Intakes':['w3dri']});

/* ================= WEEK 4 VISUALS: children, teens and immunity ================= */
Object.assign(VTXT,{
w4adhd:['Does this child meet DSM-5 criteria for ADHD?','Pick Jack, Jill or Jamie from the lecture, or set your own child with the sliders and boxes. Each row lights green when its criterion is met.','All five criteria must be met: at least 6 symptoms in a domain for more than 6 months beyond developmental level (A), some before age 12 (B), in 2 or more settings (C), with clear impairment (D), not better explained by something else (E). Symptoms in one setting only, or without impairment, is not ADHD.'],
w4herd:['Herd immunity threshold and R0','Pick a disease from the lecture table or drag R0. Then set vaccine coverage, and how well the vaccine works, to see whether the population crosses the threshold.','The more transmissible the disease (higher R0), the larger the share of people who must be immune: threshold = 1 − 1/R0. A vaccine that is not 100% effective pushes the coverage needed higher still, which is why measles (R0 12–18) needs at least 95% coverage.'],
w4psconj:['Polysaccharide versus conjugate vaccine','Choose the vaccine type and the age of the person. Follow the path from the vaccine to the B cell and see what comes out.','A plain polysaccharide cross-links B-cell receptors without T-cell help: mostly IgM and IgG2, no memory, and no useful response under age 2. Linking it to a carrier protein lets the B cell present peptides to helper T cells, giving class-switched IgG, memory B cells, booster responses and herd immunity.'],
w4pep:['Post-exposure prophylaxis: vaccine or immunoglobulin?','Choose the disease, then the exposed person, then drag the days since exposure. The box shows what the lecture recommends and whether the window is still open.','Vaccine (active) is preferred when the person can safely receive it and the window is open: measles within 72 hours, varicella within 3–5 days, hepatitis A within 2 weeks. Immunoglobulin (passive) is for people who cannot be vaccinated or respond poorly, within its own window: measles 6 days, varicella 96 hours, hepatitis A 2 weeks.']
});
SIDE.add('w4adhd');SIDE.add('w4pep');

/* ---- ADHD criteria checker ---- */
V.w4adhd=el=>{
 const b=frame(el,{t:'Does this child meet DSM-5 criteria for ADHD?'});
 const PRE=[
  {n:'Jack, 10',ia:9,hi:0,mo:12,on:1,st:1,im:1,ex:0,x:'Jack shows every inattentive symptom, but only at school; he is fine at home and with his baseball coaches. One setting does not meet criterion C. Think about the school environment (bullying), anxiety away from home, or a specific learning disorder.'},
  {n:'Jill, 9',ia:0,hi:9,mo:12,on:1,st:1,im:1,ex:0,x:'Jill\'s mother endorses all 9 hyperactive-impulsive symptoms at home, but the teacher\'s SNAP-IV and report cards show none. One setting is insufficient: explore other settings, home stressors, structure and the parent-child relationship.'},
  {n:'Jamie, 13',ia:7,hi:7,mo:24,on:1,st:2,im:1,ex:0,x:'Jamie has had more than 6 symptoms in both domains for 2 years, starting in kindergarten, at home and at school, with impairment and a normal medical history: ADHD, combined presentation.'},
  {n:'Your own child',ia:6,hi:3,mo:8,on:1,st:2,im:0,ex:0,x:''}];
 let p=0,s=Object.assign({},PRE[0]);
 b.innerHTML=pills(PRE.map(x=>x.n),p,'sm')+`<svg viewBox="0 0 480 236" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Inattentive symptoms: <b class="v1"></b> of 9</label><input type="range" min="0" max="9" step="1" class="rng2 r1" aria-label="Number of inattentive symptoms">
 <label class="small" style="display:block">Hyperactive-impulsive symptoms: <b class="v2"></b> of 9</label><input type="range" min="0" max="9" step="1" class="rng2 r2" aria-label="Number of hyperactive-impulsive symptoms">
 <label class="small" style="display:block">Duration: <b class="v3"></b> months</label><input type="range" min="1" max="36" step="1" class="rng2 r3" aria-label="Duration of symptoms in months">
 <label class="small" style="display:block">Settings with symptoms: <b class="v4"></b></label><input type="range" min="1" max="3" step="1" class="rng2 r4" aria-label="Number of settings with symptoms">
 <label class="small" style="display:block"><input type="checkbox" class="c1"> Some symptoms before age 12</label>
 <label class="small" style="display:block"><input type="checkbox" class="c2"> Clear impairment of social, school or work function</label>
 <label class="small" style="display:block"><input type="checkbox" class="c3"> Better explained by another condition</label></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),q=c=>b.querySelector(c);
 const sync=()=>{q('.r1').value=s.ia;q('.r2').value=s.hi;q('.r3').value=s.mo;q('.r4').value=s.st;q('.c1').checked=!!s.on;q('.c2').checked=!!s.im;q('.c3').checked=!!s.ex;};
 const draw=()=>{
  setPills(b.querySelector('.pills'),p);
  q('.v1').textContent=s.ia;q('.v2').textContent=s.hi;q('.v3').textContent=s.mo;q('.v4').textContent=s.st===3?'3 or more':s.st;
  const ina=s.ia>=6,hyp=s.hi>=6;
  const rows=[
   ['A','≥6 symptoms in a domain for >6 months',(ina||hyp)&&s.mo>6,`inattentive ${s.ia}, hyperactive-impulsive ${s.hi}; ${s.mo} months`],
   ['B','Some symptoms before age 12',!!s.on,s.on?'yes':'no'],
   ['C','Present in 2 or more settings',s.st>=2,s.st+(s.st===1?' setting':' settings')],
   ['D','Clear functional impairment',!!s.im,s.im?'yes':'no'],
   ['E','Not better explained by another condition',!s.ex,s.ex?'another cause fits better':'no better explanation']];
  let g='';
  rows.forEach((r,i)=>{const y=14+i*40,c=r[2]?'var(--ok)':'var(--bad)',bg=r[2]?'var(--ok-bg)':'var(--bad-bg)';
   g+=`<rect x="8" y="${y}" width="464" height="32" rx="7" fill="${bg}" stroke="${c}" class="tr"/>`;
   g+=`<circle cx="28" cy="${y+16}" r="11" fill="${c}"/>`+T(28,y+20,r[0],{a:'middle',s:12,w:800,c:'var(--panel)'});
   g+=T(48,y+14,r[1],{s:11.5,w:700})+T(48,y+27,r[3],{s:10.5,c:'var(--mute)'});
   g+=T(462,y+21,r[2]?'met':'not met',{a:'end',s:11.5,w:800,c:c});});
  const all=rows.every(r=>r[2]);
  const pres=ina&&hyp?'combined':ina?'predominantly inattentive':'predominantly hyperactive-impulsive';
  g+=T(240,228,all?'Meets criteria: ADHD, '+pres+' presentation':'Does not meet criteria',{a:'middle',s:13,w:800,c:all?'var(--ok)':'var(--bad)'});
  sv.innerHTML=g;
  const miss=rows.filter(r=>!r[2]).map(r=>r[0]);
  let t=all?`All five criteria are met: <b>ADHD, ${pres} presentation</b>.`:`Criteria not met: <b>${miss.join(', ')}</b>.`;
  if(!s.im&&rows[0][2]&&s.st>=2)t+=' Without impairment there is no diagnosis, however many symptoms.';
  if(s.st===1&&(ina||hyp))t+=' Symptoms in one setting only point to something about that setting.';
  info.innerHTML=(PRE[p].x&&p<3?PRE[p].x+'<div class="rx">'+t+'</div>':t)+'<div class="rx">Before diagnosing, rule out mimics: sleep apnea, absence seizures, thyroid disease, anemia, hearing or vision loss, drugs, trauma, anxiety, autism, intellectual or learning disability, depression.</div>';};
 const custom=()=>{if(p<3){p=3;}draw();};
 q('.r1').oninput=e=>{s.ia=+e.target.value;custom();};
 q('.r2').oninput=e=>{s.hi=+e.target.value;custom();};
 q('.r3').oninput=e=>{s.mo=+e.target.value;custom();};
 q('.r4').oninput=e=>{s.st=+e.target.value;custom();};
 q('.c1').onchange=e=>{s.on=e.target.checked?1:0;custom();};
 q('.c2').onchange=e=>{s.im=e.target.checked?1:0;custom();};
 q('.c3').onchange=e=>{s.ex=e.target.checked?1:0;custom();};
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{p=+x.dataset.i;if(p<3)s=Object.assign({},PRE[p]);sync();draw();});
 sync();draw();
};

/* ---- Herd immunity threshold vs R0 ---- */
V.w4herd=el=>{
 const b=frame(el,{t:'Herd immunity threshold and R0'});
 const DIS=[['Measles',15,'12–18'],['Chickenpox',11,'10–12'],['Polio',11,'10–12'],['HIV/AIDS',3.5,'2–5'],['Common cold',2.5,'2–3'],['Ebola',1.7,'1.56–1.9'],['SARS',0.6,'0.19–1.08'],['MERS',0.55,'0.3–0.8']];
 let d=0,r0=15,cov=90,eff=100;
 b.innerHTML=pills(DIS.map(x=>x[0]),d,'sm')+`<svg viewBox="0 0 480 220" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">R0: <b class="vr"></b></label><input type="range" min="0.5" max="20" step="0.1" value="${r0}" class="rng2 rr" aria-label="Basic reproduction number">
 <label class="small" style="display:block">Vaccine coverage: <b class="vc"></b>%</label><input type="range" min="0" max="100" step="1" value="${cov}" class="rng2 rc" aria-label="Vaccine coverage percent">
 <label class="small" style="display:block">Vaccine effectiveness (assumed): <b class="ve"></b>%</label><input type="range" min="50" max="100" step="1" value="${eff}" class="rng2 re" aria-label="Vaccine effectiveness percent"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=r=>50+r/20*410,Y=f=>190-f*170;
 const th=r=>r<=1?0:1-1/r;
 const draw=()=>{
  setPills(b.querySelector('.pills'),d);
  b.querySelector('.vr').textContent=r0.toFixed(1);b.querySelector('.vc').textContent=cov;b.querySelector('.ve').textContent=eff;
  let g='';
  [0,.25,.5,.75,1].forEach(f=>{g+=`<line x1="50" x2="460" y1="${Y(f)}" y2="${Y(f)}" stroke="var(--line)"/>`+T(44,Y(f)+4,Math.round(f*100)+'%',{a:'end',s:10,c:'var(--mute)'});});
  [0,5,10,15,20].forEach(r=>{g+=T(X(r),206,r,{a:'middle',s:10,c:'var(--mute)'});});
  g+=T(255,218,'R0 (basic reproduction number)',{a:'middle',s:10.5,c:'var(--mute)'});
  let pth='';for(let r=0.5;r<=20.01;r+=0.1)pth+=(pth?'L':'M')+X(r).toFixed(1)+' '+Y(th(r)).toFixed(1);
  g+=`<path d="${pth}" fill="none" stroke="var(--vio)" stroke-width="2.5"/>`+T(X(19.5),Y(th(19.5))-8,'threshold = 1 − 1/R0',{a:'end',s:10.5,w:700,c:'var(--vio)'});
  DIS.forEach((x,i)=>{g+=`<circle cx="${X(x[1])}" cy="${Y(th(x[1]))}" r="${i===d?6:3.5}" fill="${i===d?'var(--saf)':'var(--mute)'}"/>`;});
  const imm=cov/100*eff/100,t=th(r0),ok=imm>=t;
  g+=`<line x1="50" x2="460" y1="${Y(imm)}" y2="${Y(imm)}" stroke="${ok?'var(--ok)':'var(--bad)'}" stroke-width="2" stroke-dasharray="5 4"/>`+T(56,Y(imm)-5,'immune share '+Math.round(imm*100)+'%',{s:10.5,w:800,c:ok?'var(--ok)':'var(--bad)',h:1});
  g+=`<line x1="${X(r0)}" x2="${X(r0)}" y1="20" y2="190" stroke="var(--saf)" stroke-width="1.5"/>`+`<circle cx="${X(r0)}" cy="${Y(t)}" r="6" fill="none" stroke="var(--saf)" stroke-width="2.5"/>`;
  sv.innerHTML=g;
  const need=t/(eff/100);
  const dd=DIS.find(x=>Math.abs(x[1]-r0)<0.05);
  let s=(dd?`<b>${dd[0]}</b>: median R0 ${dd[2]} (lecture table). `:'')+`At R0 ${r0.toFixed(1)}, about <b>${Math.round(t*100)}%</b> of people must be immune.`;
  s+=r0<=1?' With R0 at or below 1, each case infects fewer than one other person, so outbreaks die out on their own.':need>1?` With a vaccine ${eff}% effective, even 100% coverage can't reach the threshold.`:` With a vaccine ${eff}% effective, coverage must be at least <b>${Math.ceil(need*100)}%</b>.`;
  s+=ok?' <span style="color:var(--ok)"><b>This population is above the threshold.</b></span>':' <span style="color:var(--bad)"><b>This population is below the threshold: outbreaks can spread.</b></span>';
  info.innerHTML=s+'<div class="rx">Lecture quiz: polio and chickenpox need similar coverage (similar R0); an HIV vaccine would not need the highest coverage (lower R0 than measles); Ebola could be controlled well below 95%. Measles needs at least 95%.</div>';};
 b.querySelector('.rr').oninput=e=>{r0=+e.target.value;d=DIS.findIndex(x=>Math.abs(x[1]-r0)<0.05);draw();};
 b.querySelector('.rc').oninput=e=>{cov=+e.target.value;draw();};
 b.querySelector('.re').oninput=e=>{eff=+e.target.value;draw();};
 b.querySelectorAll('.pills .pill').forEach(x=>x.onclick=()=>{d=+x.dataset.i;r0=DIS[d][1];b.querySelector('.rr').value=r0;draw();});
 draw();
};

/* ---- Polysaccharide vs conjugate ---- */
V.w4psconj=el=>{
 const b=frame(el,{t:'Polysaccharide versus conjugate vaccine'});
 let k=0,age=0;
 b.innerHTML=pills(['Polysaccharide (e.g. Pneu-P-23)','Conjugate (e.g. Hib, Pneu-C-20)'],k,'sm')+`<div class="vctl">`+pills(['Infant under 2','Age 2 and older'],age,'sm ag')+`</div><svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const box=(x,y,w,h,t,c,bg,on,sub)=>`<g class="tr" opacity="${on?1:.22}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bg}" stroke="${c}" stroke-width="1.5"/>`+T(x+w/2,y+(sub?h/2-2:h/2+4),t,{a:'middle',s:11.5,w:800,c:c})+(sub?T(x+w/2,y+h/2+12,sub,{a:'middle',s:10,c:'var(--mute)'}):'')+`</g>`;
 const ar=(x1,y1,x2,y2,on)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--mute)" stroke-width="2" opacity="${on?1:.22}" marker-end="url(#w4ah)"/>`;
 const draw=()=>{
  const PP=b.querySelectorAll('.pills');setPills(PP[0],k);setPills(PP[1],age);
  const conj=k===1,inf=age===0,ok=conj||!inf;
  let g=`<defs><marker id="w4ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mute)"/></marker></defs>`;
  g+=box(10,20,120,46,conj?'PS + carrier protein':'Polysaccharide','var(--vio)','var(--vio-bg)',1,conj?'conjugate':'capsule sugar only');
  g+=ar(130,43,170,43,1);
  g+=box(172,20,130,46,'B cell','var(--sky)','var(--sky-bg)',1,conj?'takes up, presents carrier':'BCR cross-linking');
  g+=ar(237,66,237,96,conj);
  g+=box(160,98,154,44,'Helper T cell','var(--saf)','var(--saf-bg)',conj,conj?'CD40L, cytokines (MHC II)':'not recruited');
  g+=ar(302,43,340,43,ok);
  g+=box(342,10,128,40,'Plasma cells','var(--ok)','var(--ok-bg)',ok,conj?'IgG (class-switched)':'IgM, IgG2');
  g+=ar(314,120,340,120,conj);
  g+=box(342,98,128,44,'Memory B cells','var(--ok)','var(--ok-bg)',conj,conj?'boosters work':'none; pool depleted');
  g+=box(342,58,128,32,'Herd immunity','var(--ok)','var(--ok-bg)',conj,'');
  if(!ok)g+=T(240,176,'Under age 2: no useful antibody response',{a:'middle',s:13,w:800,c:'var(--bad)'});
  else g+=T(240,176,conj?'T-dependent: works in infants, memory, boosters, less carriage':'T-independent: short-lived IgM/IgG2, no memory',{a:'middle',s:12.5,w:800,c:conj?'var(--ok)':'var(--iod)'});
  g+=T(240,200,conj?'Examples: Hib, pneumococcal 15/20-valent, meningococcal C and ACYW':'Examples: pneumococcal 23-valent (being phased out), typhoid',{a:'middle',s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  const rows=[['T-cell-dependent','No','Yes'],['Immune memory','No','Yes'],['Hyporesponsiveness','Yes','No'],['Booster effect','No','Yes'],['Persistent protection','No','Yes'],['Herd immunity','No','Yes'],['Reduces carriage','No','Yes']];
  info.innerHTML=(conj?'The B cell binds the polysaccharide, takes in the whole conjugate and shows carrier-protein peptides on MHC class II. Helper T cells answer with CD40L and cytokines: <b>class switching, affinity maturation, plasma cells and memory B cells</b>.':(inf?'Infants under 2 cannot mount a useful T-independent response to polysaccharide, which is why plain polysaccharide vaccines fail the children most at risk of meningitis.':'Cross-linked B-cell receptors drive plasma cells making <b>IgM and IgG2</b>, but no new memory B cells form and the memory pool is depleted, so later doses give weaker responses.'))
   +`<table class="tbl" style="margin-top:6px"><tr><th></th><th>PS</th><th>Conj.</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`;};
 const P=b.querySelectorAll('.pills');
 P[0].querySelectorAll('.pill').forEach(x=>x.onclick=()=>{k=+x.dataset.i;draw();});
 P[1].querySelectorAll('.pill').forEach(x=>x.onclick=()=>{age=+x.dataset.i;draw();});
 draw();
};

/* ---- PEP decision helper ---- */
V.w4pep=el=>{
 const b=frame(el,{t:'Post-exposure prophylaxis: vaccine or immunoglobulin?'});
 // each host: [label, fn(days) -> [tone, headline, detail]]
 const OPEN='ok',LATE='bad',NONE='mute';
 const DZ=[
  {n:'Measles',max:10,note:'Exposure = same airspace (room, ward, class, home) as a case. Vaccine window 72 hours; IG window 6 days.',h:[
   ['Unvaccinated, healthy, 12 months or older',d=>d<=3?[OPEN,'MMR vaccine now','Within 72 hours, vaccine is the PEP for unvaccinated immunocompetent people.']:[LATE,'Past the 72-hour vaccine window','The NACI table still lists the MMR vaccine series for this group after 72 hours.']],
   ['Healthy infant 6–11 months',d=>d<=3?[OPEN,'MMR vaccine now','Healthy 6–11-month-olds can take vaccine if under 3 days (preferred).']:d<=6?[OPEN,'Immunoglobulin (IMIg 0.5 mL/kg)','4–6 days after exposure it is too late for vaccine; give IG.']:[LATE,'Past both windows','IG must be given within 6 days.']],
   ['Healthy infant under 6 months',d=>d<=6?[OPEN,'Immunoglobulin (IMIg 0.5 mL/kg)','Too young to vaccinate; IG within 6 days.']:[LATE,'Past the 6-day IG window','']],
   ['Immunosuppressed (any age)',d=>d<=6?[OPEN,'Immunoglobulin (IVIg 400 mg/kg or IMIg)','Can\'t receive live vaccine; IG gives immediate passive protection within 6 days.']:[LATE,'Past the 6-day IG window','']],
   ['Pregnant, not immune',d=>d<=6?[OPEN,'Immunoglobulin (IVIg 400 mg/kg or IMIg)','Live vaccine is contraindicated in pregnancy; IG within 6 days.']:[LATE,'Past the 6-day IG window','']],
   ['Immune (2 documented MMR doses)',d=>[NONE,'No intervention','Confirmed immunity needs no PEP.']]]},
  {n:'Varicella',max:10,note:'Exposure = same airspace as chickenpox or multidermatomal shingles, or direct contact with lesions. Vaccine window 3–5 days; VarIG window 96 hours.',h:[
   ['Not immune, healthy, over 1 year',d=>d<=5?[OPEN,'Varicella vaccine now','Vaccine PEP within 3–5 days for immunocompetent people over 1 year.']:[LATE,'Past the vaccine window','']],
   ['Immunosuppressed (e.g. transplant, steroids + JAK inhibitor)',d=>d<=4?[OPEN,'Varicella immunoglobulin (VarIG)','Give within 96 hours to prevent disseminated disease; contact their doctor.']:[LATE,'Past the 96-hour VarIG window','']],
   ['Neonate, mother not immune',d=>d<=4?[OPEN,'Varicella immunoglobulin (VarIG)','Neonates get VarIG within 96 hours unless the mother was immune after 28 weeks.']:[LATE,'Past the 96-hour VarIG window','']],
   ['Neonate, mother immune after 28 weeks',d=>[NONE,'No VarIG needed','Transferred maternal antibody protects.']],
   ['Pregnant, not immune',d=>d<=4?[OPEN,'Varicella immunoglobulin (VarIG)','Live vaccine is contraindicated in pregnancy; VarIG within 96 hours.']:[LATE,'Past the 96-hour VarIG window','']],
   ['Immune',d=>[NONE,'No intervention','']]]},
  {n:'Hepatitis A',max:21,note:'Spread by contact. Both vaccine and IG work only within 2 weeks of exposure.',h:[
   ['Healthy, 6 months to 40 years',d=>d<=14?[OPEN,'Hepatitis A vaccine','Vaccine PEP within 2 weeks for immunocompetent people 6 months and older.']:[LATE,'Past the 2-week window','']],
   ['Infant under 6 months',d=>d<=14?[OPEN,'Immunoglobulin','Too young for vaccine; IG within 2 weeks.']:[LATE,'Past the 2-week window','']],
   ['Over 40, chronic liver disease, or immunosuppressed',d=>d<=14?[OPEN,'Vaccine, with immunoglobulin','The lecture lists these groups for vaccine and for IG within 2 weeks.']:[LATE,'Past the 2-week window','']]]},
  {n:'Rabies',max:10,note:'Exposure = high-risk bite or scratch, or any bat exposure. The lecture gives no time cut-off: start as soon as possible.',h:[
   ['Never vaccinated',d=>[OPEN,'Vaccine (4-dose series) + rabies IG','Rabies IG is needed in unvaccinated people with a high-risk exposure.']],
   ['Never vaccinated, immunosuppressed',d=>[OPEN,'Vaccine (5 doses) + rabies IG','Add a 5th vaccine dose when immunosuppressed.']],
   ['Previously vaccinated',d=>[OPEN,'2 vaccine boosters, no IG','Rabies IG is not indicated after previous vaccination.']]]}];
 let z=0,h=0,days=2;
 b.innerHTML=pills(DZ.map(x=>x.n),z,'sm')+`<div class="vctl hostp"></div><svg viewBox="0 0 480 120" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Days since exposure: <b class="vd"></b></label><input type="range" min="0" max="21" step="1" value="${days}" class="rng2 rd" aria-label="Days since exposure"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),hp=b.querySelector('.hostp'),rd=b.querySelector('.rd');
 const hosts=()=>{hp.innerHTML=pills(DZ[z].h.map(x=>x[0]),h,'sm');hp.querySelectorAll('.pill').forEach(x=>x.onclick=()=>{h=+x.dataset.i;draw();});};
 const draw=()=>{
  setPills(b.querySelector('.pills'),z);setPills(hp,h);
  const D=DZ[z];if(h>=D.h.length)h=0;rd.max=D.max;if(days>D.max)days=D.max;rd.value=days;
  b.querySelector('.vd').textContent=days+(days===1?' day':' days');
  const X=d=>30+d/D.max*420;
  const wins=z===0?[['Vaccine',3,'var(--ok)'],['IG',6,'var(--sky)']]:z===1?[['Vaccine',5,'var(--ok)'],['VarIG',4,'var(--sky)']]:z===2?[['Vaccine or IG',14,'var(--ok)']]:[];
  let g='';
  wins.forEach((w,i)=>{const y=14+i*28;g+=`<rect x="${X(0)}" y="${y}" width="${X(w[1])-X(0)}" height="20" rx="5" fill="${w[2]}" opacity=".3"/>`+T(X(0)+6,y+14,w[0]+' ≤ '+w[1]+(w[1]===4&&z===1?' days (96 h)':' days'),{s:11,w:800,c:w[2]});});
  if(!wins.length)g+=T(240,40,'No time cut-off given: start immediately',{a:'middle',s:12.5,w:800,c:'var(--saf)'});
  for(let d=0;d<=D.max;d+=(D.max>10?3:1))g+=T(X(d),86,d,{a:'middle',s:10,c:'var(--mute)'});
  g+=`<line x1="${X(0)}" x2="${X(D.max)}" y1="72" y2="72" stroke="var(--line)" stroke-width="2"/>`;
  g+=`<line x1="${X(days)}" x2="${X(days)}" y1="8" y2="76" stroke="var(--saf)" stroke-width="2.5"/>`+`<circle cx="${X(days)}" cy="72" r="6" fill="var(--saf)"/>`;
  g+=T(240,108,'days since exposure',{a:'middle',s:10.5,c:'var(--mute)'});
  sv.innerHTML=g;
  const r=D.h[h][1](days),col=r[0]===OPEN?'var(--ok)':r[0]===LATE?'var(--bad)':'var(--mute)';
  info.innerHTML=`<div style="font-weight:800;color:${col};font-size:1.05em">${r[1]}</div>${r[2]?'<p>'+r[2]+'</p>':''}<div class="rx">${D.note}</div>`;};
 b.querySelector('.pills').querySelectorAll('.pill').forEach(x=>x.onclick=()=>{z=+x.dataset.i;h=0;hosts();draw();});
 rd.oninput=e=>{days=+e.target.value;draw();};
 hosts();draw();
};

VMAPX['w4-adhd']=Object.assign(VMAPX['w4-adhd']||{},{'The DSM-5 criteria':['w4adhd']});
VMAPX['w4-vacc']=Object.assign(VMAPX['w4-vacc']||{},{'Herd immunity and R0':['w4herd'],'Polysaccharide versus conjugate vaccines':['w4psconj'],'Post-exposure prophylaxis: measles':['w4pep']});

const VM = (typeof VMAPX !== 'undefined' ? VMAPX : {});
GM_MED_REGISTER("fom-block-1", { BK, V: typeof V !== "undefined" ? V : {}, VM, mountViz: typeof mountViz === "function" ? mountViz : () => {}, stopAllViz: typeof stopAllViz === "function" ? stopAllViz : () => {} });
})();
