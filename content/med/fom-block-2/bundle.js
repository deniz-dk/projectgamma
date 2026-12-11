/* Block 2: Adult Health, Cancer, Aging & Pharmacology. Copied from MedNotes blocks/fom-block-2 by tools/import_mednotes.js. Do not edit here. */
(function () {
"use strict";
const BK = {weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}}; const B4 = BK;
// Week 5 · The well adult: physiology, screening and tests (Sep 28 to Oct 2, 2026)
BK.weeks.push({n:5, title:"The well adult: physiology, screening and tests", blurb:"How the body holds blood pressure and volume steady, how cells cope with injury, and how to screen a healthy adult: whom to test, how to read and explain the result, and why more testing is not always better.", groups:[
{name:"1 · Physiology and body systems", lectures:[
{id:"w5-fluids", title:"Body Fluids Regulation", who:"Christine Bell", y:2, mins:8,
big:"Two sensors guard body water: brain osmoreceptors watch concentration (and call on ADH and thirst), while stretch receptors and the kidney watch volume (and call on sodium handling through RAAS and natriuretic peptides).",
los:["Describe how the cardiovascular system and renal system work to maintain homeostasis","Explain the basic mechanisms of neuronal and endocrine regulation of cardiovascular and renal systems","Explain the basic mechanisms of body fluid & blood pressure regulation"],
secs:[
{t:"Osmolality, ADH and thirst", lo:[1,2,3], y:"H", h:`
<p class="why">Dehydration is the lecture's running example; every later fluid or BP question starts with "is the problem concentration, volume, or both?"</p>
<p>Sweat and breath lose water with relatively little salt (they are <b>hypo-osmotic</b>), so the fluid left behind becomes <b>hyperosmotic</b>. Osmolality is measured in mOsmol/kg.</p>
<ol class="steps"><li><b>Sense:</b> osmoreceptors in the brain shrink as osmolality rises; stretch receptors in the heart and vessels feel less stretch as volume falls.</li>
<li><b>Signal:</b> the pituitary releases <span class="k">ADH (antidiuretic hormone, also called vasopressin, AVP)</span>.</li>
<li><b>Respond:</b> the kidney reabsorbs more water, urine output falls, and <span class="k">osmolality comes back down</span>.</li></ol>
<ul><li>ADH is released for <span class="k">high osmolality and for low volume or low BP</span>. It is also a strong vasoconstrictor.</li>
<li><b>Thirst</b> is the behavioural response: drinking is the only way to replace water the kidney cannot make.</li>
<li>Coffee and alcohol interrupt the kidney's water reabsorption, so they worsen dehydration.</li></ul>
`},
{t:"Volume loss, sodium and the kidney", lo:[1,3], y:"M", h:`
<p class="why">Volume and sodium go together: the body controls water volume by controlling sodium, and that is how the kidney ties into blood pressure.</p>
<ul><li>Losing volume (<b>volume contraction</b>) lowers BP. Two responses kick in: <span class="k">sodium balance</span> (kidney and hormones) and <span class="k">cardiovascular reflexes</span>.</li>
<li><b>Na+</b> sets the osmotic forces of the extracellular fluid (ECF), so <span class="k">where sodium goes, water follows</span>.</li>
<li>Sodium is handled by the kidney under three hormones: <b>angiotensin II, aldosterone</b> (keep Na+) and <b>natriuretic peptides</b> (dump Na+).</li>
<li>The kidney <span class="k">cannot replace lost volume; it can only prevent further loss</span>. Replacement needs drinking or IV fluid.</li></ul>
<div class="box"><b>Volume contraction chain:</b> less volume → lower BP → lower GFR → <b>RAAS switched on</b>. The nephron detects low BP (and high extracellular K+), the two stimuli for the system.</div>
`},
{t:"The RAAS pathway", lo:[2,3], y:"H", h:`
<p class="why">RAAS is the hormone system most drugs for blood pressure and heart failure target, and it shows how liver, kidney, lungs, adrenal and vessels work as one system.</p>
<ol class="steps"><li><b>Liver</b> makes <b>angiotensinogen</b> (always circulating).</li>
<li><b>Kidney juxtaglomerular (JG) cells</b> release <span class="k">renin</span> when they sense low renal perfusion, low BP or ECF, low serum Na+ or high urine Na+. Renin turns angiotensinogen into <b>angiotensin I</b>.</li>
<li><b>ACE (angiotensin-converting enzyme)</b>, mainly in the <b>lungs</b>, turns angiotensin I into <span class="k">angiotensin II</span>.</li>
<li>Angiotensin II makes the <b>adrenal cortex</b> release <span class="k">aldosterone</span>, and directly constricts arterioles.</li>
<li>Aldosterone makes the kidney keep sodium and water → more ECF → <b>higher BP</b>.</li></ol>
<p>RAAS has two main triggers, both sensed at the nephron: <span class="k">decreased BP and increased extracellular K+</span>.</p>
<p>Angiotensin II acts on four targets:</p>
<table class="tbl"><tr><th>Target</th><th>Effect</th></tr>
<tr><td>Adrenal cortex</td><td>More aldosterone → more Na+ reabsorption</td></tr>
<tr><td>Kidney</td><td>Keeps Na+ and water</td></tr>
<tr><td>Arterioles</td><td>Vasoconstriction</td></tr>
<tr><td>Brain</td><td>More vasopressin (ADH) and thirst</td></tr></table>
<p>Net result: <span class="k">more volume, higher BP, osmolality restored</span>. The slide's summary: aldosterone is the final product, but <b>angiotensin II is also very important</b>.</p>
`},
{t:"Natriuretic peptides and the full picture", lo:[2,3], y:"M", h:`
<p class="why">Natriuretic peptides are the brake on RAAS; you need both sides to explain why volume settles rather than overshoots.</p>
<p><b>ANP and BNP</b> (atrial and brain/B-type natriuretic peptides) are released when the heart's atria and ventricles are <span class="k">stretched by high volume</span>. They push the other way from RAAS:</p>
<div class="cmp"><div><h5>Natriuretic peptides do</h5><ul><li>↑ natriuresis (Na+ loss) and diuresis</li><li>↑ vasodilation</li><li>↑ lusitropy (heart relaxation)</li><li>↑ lipolysis and insulin secretion</li></ul></div><div><h5>and reduce</h5><ul><li>Sympathetic tone</li><li>Filling pressure</li></ul></div></div>
<table class="tbl"><tr><th>Severe dehydration causes</th><th>Body's answer</th></tr>
<tr><td>↑ Osmolality</td><td>ADH; behavioural change (thirst)</td></tr>
<tr><td>Volume contraction, ↓ BP</td><td>ADH; thirst; Na+ balance by the kidney (angiotensin II, aldosterone, natriuretic peptides); cardiovascular reflexes</td></tr></table>
`}],
rr:["Sweat and breath are hypo-osmotic, so dehydration leaves body fluid hyperosmotic.","Osmoreceptors (brain) sense concentration; stretch receptors (heart, vessels) sense volume.","ADH (vasopressin, AVP) from the pituitary: kidney keeps water, urine falls; stimulated by high osmolality and by low volume or BP; also a vasoconstrictor.","Thirst is the behavioural response; coffee and alcohol block water reabsorption.","Where Na+ goes, water follows: volume is controlled through sodium.","The kidney cannot restore lost volume, only prevent further loss.","RAAS: angiotensinogen (liver) → renin (JG cells) → angiotensin I → ACE (lungs) → angiotensin II → aldosterone (adrenal cortex).","RAAS main triggers: decreased BP and increased extracellular K+; renin also rises with low renal perfusion, low serum Na+ or high urine Na+.","Angiotensin II: aldosterone, vasoconstriction, Na+ retention, ADH and thirst.","ANP/BNP: released by cardiac stretch; cause natriuresis, diuresis, vasodilation; lower sympathetic tone."],
cards:[["What makes body fluid hyperosmotic in dehydration from sweating?","Sweat and respiratory losses are hypo-osmotic (water lost with little salt), so the remaining fluid is concentrated."],["Which receptors detect a rise in osmolality?","Osmoreceptors in the brain (they shrink)."],["Which receptors detect a fall in volume?","Stretch receptors in the heart and blood vessels (less stretch)."],["Where is ADH released from?","The pituitary gland."],["What does ADH do at the kidney?","Increases water reabsorption, so urine output falls and osmolality drops."],["Two stimuli for ADH release?","High osmolality and low volume or low blood pressure."],["Besides water retention, what vascular effect does ADH have?","It is a vasoconstrictor (strong at high concentrations)."],["What is the behavioural response to dehydration?","Thirst (drinking)."],["Why do coffee and alcohol worsen dehydration?","They interrupt the kidney's water reabsorption."],["Which ion controls ECF volume?","Sodium (Na+): water follows sodium."],["Can the kidney replace lost volume?","No. It can only prevent further loss; replacement needs intake."],["Two stimuli that switch on RAAS at the nephron?","Low blood pressure and high extracellular K+."],["Which cells release renin?","Juxtaglomerular (JG) cells of the kidney."],["What does renin do?","Converts angiotensinogen (from the liver) to angiotensin I."],["Where does ACE mainly act?","In the lungs: angiotensin I → angiotensin II."],["What is the final product of RAAS?","Aldosterone, from the adrenal cortex."],["Four targets of angiotensin II?","Adrenal (aldosterone), kidney (Na+ retention), vessels (vasoconstriction), brain (ADH and thirst)."],["What triggers ANP and BNP release?","Stretch of the atria and ventricles from high volume."],["Main kidney effects of natriuretic peptides?","Natriuresis and diuresis (more Na+ and water out)."],["Name two cardiovascular effects of natriuretic peptides.","Vasodilation and reduced sympathetic tone (also lower filling pressure, more lusitropy)."],["How does volume contraction lead to RAAS activation?","Less volume → lower BP → lower GFR → renin release."]]},

{id:"w5-bp", title:"Blood Pressure Regulation", who:"Christine Bell", y:3, mins:10,
big:"Mean arterial pressure is cardiac output times total peripheral resistance, and the body tunes both within seconds through the baroreflex and sympathetic tone, and over longer periods through hormones.",
los:["Explain the basic mechanisms of neuronal and endocrine regulation of cardiovascular and renal systems","Explain the basic mechanisms of body fluid & blood pressure regulation","What blood pressure (BP) is and what affects it","How BP varies throughout the system circulation","How to calculate mean arterial pressure (MAP)","How MAP is affected by heart rate, stroke volume, cardiac output and total peripheral resistance","The regulatory mechanisms that control heart rate, stroke volume, cardiac output and total peripheral resistance","How the sympathetic nervous system causes vasoconstriction and vasodilation and the resulting effects to MAP"],
secs:[
{t:"What blood pressure is and why it matters", lo:[3], y:"M", h:`
<p class="why">BP is one of the four vital signs and the number you will take at every periodic health visit this block.</p>
<ul><li><b>Blood pressure</b> is the pressure of blood on the vessel walls. In practice it means <span class="k">systemic arterial pressure</span>, measured in the large arteries of the left arm.</li>
<li>It is the <b>driving force for flow</b>: blood moves from high to low pressure.</li>
<li>As vessels get smaller, <span class="k">resistance rises and pressure falls</span>.</li></ul>
<div class="cmp"><div><h5>Low BP</h5><ul><li>Dizziness, blurred vision, weakness</li><li>Fainting</li></ul></div><div><h5>High BP</h5><ul><li>Headaches, dizziness, blurred vision</li><li>Difficulty breathing, chest pain, nosebleeds</li></ul></div></div>
<p><b>What affects BP:</b> physiological factors (diet, age, biological sex, stress, genetics, sleep, hydration) and circulatory factors (<b>cardiac output</b> and <b>peripheral resistance</b>).</p>
`},
{t:"Pressure along the circulation", lo:[4], y:"H", h:`
<p class="why">Knowing where pressure drops tells you where BP is controlled: the arterioles.</p>
<table class="tbl"><tr><th>Vessel group</th><th>Job</th><th>Share of ~5 L blood</th></tr>
<tr><td>Systemic veins</td><td>Capacitance (store blood)</td><td><span class="k">70%</span></td></tr>
<tr><td>Heart and pulmonary circulation</td><td>Pump and gas exchange</td><td>15%</td></tr>
<tr><td>Systemic arteries</td><td>Distribution</td><td>10%</td></tr>
<tr><td>Capillaries</td><td>Exchange</td><td>5%</td></tr></table>
<ul><li>In the aorta and large arteries pressure swings about <b>120/80</b> with each beat.</li>
<li>The <span class="k">biggest drop is across the arterioles</span>, the resistance vessels; by the capillaries the swing is gone.</li>
<li>Pressure is near <b>0 mmHg at the vena cava</b>.</li></ul>
<table class="tbl"><tr><th>Category (Heart and Stroke, 2022)</th><th>Systolic/diastolic</th></tr>
<tr><td>Low risk</td><td>120/80</td></tr><tr><td>Medium risk</td><td>121-134 / 80-84</td></tr><tr><td>High risk</td><td><span class="k">135+ / 85+</span></td></tr></table>
`},
{t:"Mean arterial pressure: the equations", lo:[5,6], y:"H", h:`
<p class="why">The objectives ask you to calculate MAP and predict how it changes; these three equations are the whole toolkit.</p>
<div class="box"><b>MAP = DP + 1/3 (SP − DP)</b><br>For 120/80: 80 + 1/3 (40) = <span class="k">93 mmHg</span>.</div>
<p>Diastole lasts longer than systole, so MAP sits closer to the diastolic value.</p>
<div class="box"><span class="k">MAP = CO × TPR</span> and <span class="k">CO = HR × SV</span></div>
<ul><li>CO = cardiac output; HR = heart rate; SV = stroke volume; TPR = total peripheral resistance.</li>
<li>TPR depends on vessel diameter: <span class="k">larger diameter, lower resistance</span>; vasoconstriction raises TPR.</li>
<li>So MAP rises if HR, SV or TPR rises, and falls if any of them falls (with the others unchanged).</li></ul>
<p class="small">The slide heading says "Mean Arteriole Pressure"; the term is mean arterial pressure.</p>
`},
{t:"Fast control: baroreflex and sympathetic tone", lo:[1,7,8], y:"H", h:`
<p class="why">This is how BP is held steady from second to second, for example when you stand up.</p>
<ol class="steps"><li><b>Baroreceptors</b> (stretch sensors) in the <span class="k">aortic arch and carotid sinus</span> sense pressure.</li>
<li>They signal the brain (cardiovascular centres).</li>
<li>The brain changes <b>HR</b> (and contractility) and <b>TPR</b> through the autonomic nervous system to bring MAP back.</li></ol>
<table class="tbl"><tr><th>Sympathetic firing to arterioles</th><th>Vessel</th><th>Effect</th></tr>
<tr><td>About 1 action potential/s (normal tone)</td><td>Partly constricted</td><td>Normal TPR and MAP</td></tr>
<tr><td>About 10 AP/s</td><td>Constricted</td><td><span class="k">↑ TPR, ↑ MAP</span></td></tr>
<tr><td>0 AP/s</td><td>Dilated</td><td><span class="k">↓ TPR, ↓ MAP</span></td></tr></table>
<p>Because arterioles carry a resting <b>sympathetic tone</b>, the same nerve can both <span class="k">constrict (more firing) and dilate (less firing)</span> them.</p>
`},
{t:"Hormones that squeeze and relax vessels", lo:[1,2,8], y:"H", h:`
<p class="why">Fight or flight shows why epinephrine can raise BP overall while increasing flow to muscle.</p>
<div class="cmp"><div><h5>Vasoconstrictors</h5><ul><li><span class="k">Epinephrine on α receptors</span></li><li><b>Angiotensin II</b>: the slide's "most potent vasoconstrictor"; stimulated by low BP and low Na+; also triggers thirst</li><li><b>Vasopressin (ADH)</b>: made in the hypothalamus; constricts at high concentrations</li></ul></div><div><h5>Vasodilators</h5><ul><li><span class="k">Epinephrine on β2 receptors</span> in skeletal muscle, heart and liver</li><li><b>ANF (atrial natriuretic factor)</b>: released by atrial stretch</li></ul></div></div>
<div class="case"><b>Fight or flight:</b> sympathetic activation → adrenal medulla releases epinephrine → α constriction in most beds, β2 dilation in muscle, heart and liver; plus ↑ HR and ↑ SV → <span class="k">↑ CO → ↑ MAP</span>.</div>
<p>Summary slide: normal resting BP 120/80; vasoconstriction raises TPR and MAP; BP is set by the <span class="k">autonomic nervous system and hormones</span>.</p>
`}],
rr:["BP = pressure on vessel walls; usually systemic arterial pressure in the left arm; the driving force for flow.","Smaller vessels: more resistance, less pressure; biggest drop is across the arterioles (resistance vessels).","Blood volume: veins 70% (capacitance), heart and lungs 15%, arteries 10% (distribution), capillaries 5% (exchange).","Heart and Stroke 2022: low risk 120/80; medium 121-134/80-84; high 135+/85+.","MAP = DP + 1/3(SP − DP); 120/80 gives 93 mmHg.","MAP = CO × TPR; CO = HR × SV; larger vessel diameter means lower TPR.","Baroreceptors in the aortic arch and carotid sinus → brain → change HR and TPR.","Sympathetic tone ~1 AP/s; 10 AP/s constricts (↑TPR, ↑MAP); 0 AP/s dilates (↓TPR, ↓MAP).","Constrictors: epinephrine (α), angiotensin II, vasopressin. Dilators: epinephrine (β2: muscle, heart, liver), ANF.","Fight or flight: epinephrine plus ↑HR and ↑SV → ↑CO → ↑MAP."],
cards:[["Define blood pressure.","The pressure of blood on the vessel walls; usually systemic arterial pressure measured in the large arteries of the left arm."],["What two circulatory factors determine BP?","Cardiac output and peripheral resistance."],["Name four physiological factors that affect BP.","Any four of: diet, age, biological sex, stress, genetics, sleep, hydration."],["Where in the circulation is the largest pressure drop?","Across the arterioles (resistance vessels)."],["Which vessels hold most of the blood volume?","Systemic veins, about 70% (capacitance vessels)."],["What share of blood is in the capillaries?","About 5%."],["Approximate pressure at the vena cava?","Near 0 mmHg."],["Formula for MAP from SP and DP?","MAP = DP + 1/3 (SP − DP)."],["Calculate MAP for 120/80.","80 + 1/3 × 40 = 93 mmHg."],["MAP in terms of flow and resistance?","MAP = CO × TPR."],["Cardiac output formula?","CO = HR × SV."],["How does vessel diameter affect TPR?","Larger diameter, lower resistance."],["Where are the baroreceptors?","Aortic arch and carotid sinus."],["What does the brain adjust in the baroreflex?","Heart rate (and contractility) and total peripheral resistance."],["What is normal sympathetic tone to arterioles?","About 1 action potential per second."],["Effect of 10 AP/s sympathetic firing on MAP?","Vasoconstriction, ↑TPR, ↑MAP."],["How can sympathetic nerves dilate arterioles?","By firing less than the resting tone (down to 0 AP/s), letting the vessel relax."],["Epinephrine on α vs β2 receptors?","α: vasoconstriction in most beds. β2: vasodilation in skeletal muscle, heart and liver."],["Which hormone does the slide call the most potent vasoconstrictor?","Angiotensin II."],["Where is vasopressin made?","In the hypothalamus (released from the posterior pituitary)."],["What releases ANF and what does it do to vessels?","Atrial stretch; it dilates vessels."],["Home BP of 138/88: which Heart and Stroke category?","High risk (135+/85+)."]]},

{id:"w5-systems", title:"Body Systems Integration", who:"Charys Martin", y:2, mins:11,
big:"The cardiovascular system is the delivery service for every other system: it brings oxygen and nutrients, takes away waste, carries hormones, and relies on the lymphatics, liver, kidney and spleen to return fluid, process blood and recycle old red cells.",
los:["Relate clinical findings with risk factors and their complications in preparation for an adult periodic health encounter","Describe the integration between the cardiovascular system and all other body systems"],
secs:[
{t:"Vessel walls and capillaries", lo:[2], y:"H", h:`
<p class="why">The layers explain how vessels constrict, why arteries are thicker, and where atherosclerosis (lecture 5) starts: the intima.</p>
<table class="tbl"><tr><th>Layer</th><th>Made of</th><th>Job</th></tr>
<tr><td><b>Tunica intima</b></td><td>Endothelium (simple squamous)</td><td>Smooth, low-friction lining</td></tr>
<tr><td><b>Tunica media</b></td><td><span class="k">Circular smooth muscle</span> plus elastin and collagen</td><td>Contraction = vasoconstriction; <span class="k">thicker in arteries</span> (higher pressure)</td></tr>
<tr><td><b>Tunica externa</b></td><td>Connective tissue, longitudinal collagen and elastin</td><td>Protects and anchors</td></tr></table>
<p><b>Capillaries</b> are so narrow that red cells pass in single file; here O2 and nutrients leave the blood and CO2 and waste enter it.</p>
<p class="small">The vessel diagram (slide 4) labels the tunica externa "Smooth Muscle"; the lecture notes describe it as connective tissue, which is correct.</p>
`},
{t:"Pulmonary and coronary circuits", lo:[2], y:"M", h:`
<p class="why">Coronary blockage is the MI you will screen risk factors for at every periodic health encounter.</p>
<p><b>Pulmonary circuit:</b> venae cavae → right atrium → right ventricle → pulmonary trunk and arteries → alveolar capillaries (gas exchange) → pulmonary veins → left atrium.</p>
<p><b>Coronary circuit:</b> about <span class="k">5% of cardiac output</span> leaves the aorta through the coronary arteries, feeds the heart muscle, then drains through coronary veins into the <b>coronary sinus → right atrium</b>.</p>
<div class="warn">Clinical link: <span class="k">atherosclerotic occlusion of a coronary artery causes myocardial infarction (MI)</span>.</div>
`},
{t:"Muscle, lymph and edema", lo:[1,2], y:"H", h:`
<p class="why">Lymph return is what keeps plasma proteins (and so blood volume) in the vessels; when it fails you see edema.</p>
<p><b>Muscle:</b> capillaries deliver O2 and nutrients and pick up CO2 and wastes; the liver processes the wastes of muscle metabolism.</p>
<p><b>Lymphatics:</b></p>
<ul><li>Fluid filters out of capillaries into the tissues; the excess is collected as <b>lymph</b>.</li>
<li>Lymph returns <span class="k">leaked proteins</span>, which keep up oncotic pressure. Without this return the cardiovascular system would collapse.</li>
<li>Path: afferent vessels → lymph node sinuses (macrophages filter) → efferent vessels → trunks → <b>cisterna chyli</b> → <b>thoracic duct</b>.</li>
<li>The <span class="k">thoracic duct drains about 3/4 of the body</span> (left head, neck and thorax, left arm, everything below the diaphragm) into the junction of the left subclavian and internal jugular veins.</li>
<li>The <b>right lymphatic duct</b> drains the right head, neck, thorax and right arm.</li>
<li><span class="k">Blocked lymph causes edema</span>.</li></ul>
`},
{t:"Gut, liver and the portal system", lo:[2], y:"M", h:`
<p class="why">Everything absorbed from the gut passes the liver first, which is why the liver detoxifies drugs before they reach the rest of the body.</p>
<ol class="steps"><li>The abdominal aorta supplies the gut; mucosal capillaries absorb nutrients.</li>
<li><span class="k">All venous drainage of the gut goes to the hepatic portal system</span> and into the liver.</li>
<li>The liver processes the blood, then it leaves by the IVC.</li></ol>
<p><b>Liver jobs:</b> glucose to glycogen; processing fats and amino acids; storing vitamins; <b>detoxifying poisons and drugs</b>; making blood proteins; processing byproducts of muscle metabolism; making bile to emulsify fats.</p>
<p class="small">Unlike most organs, the gut's arterial supply and venous drainage are not paired: arteries come from the aorta but veins go to the liver.</p>
`},
{t:"Kidney, endocrine glands and spleen", lo:[2], y:"M", h:`
<p class="why">Filtration pressure in the nephron is why high BP damages the kidney, a key end organ you check with creatinine.</p>
<ul><li><b>Nephron:</b> renal corpuscle (porous <b>glomerulus</b> in the glomerular capsule) + tubule (PCT → loop of Henle → DCT → collecting duct).</li>
<li>The <span class="k">afferent arteriole is wider than the efferent</span>, so pressure builds in the glomerulus and pushes out filtrate.</li>
<li>About <b>1 L of filtrate every 8 minutes</b>; <span class="k">only 1% becomes urine</span>. The other 99% is reabsorbed into low-pressure, porous <b>peritubular capillaries</b> that arise from the efferent arteriole. Secretion adds wastes.</li>
<li>Urine: collecting ducts → ureter → bladder.</li></ul>
<p><b>Endocrine:</b> glands are richly vascular (cells in clusters or cords); hormones enter capillaries and travel everywhere. Slower than nerves.</p>
<p><b>Spleen:</b> red cells live <span class="k">100-120 days</span>. In the <b>red pulp</b> (venous sinuses) macrophages eat aged or defective red cells; the <b>white pulp</b> mounts immune responses to bloodborne antigens.</p>
`}],
rr:["Intima = endothelium; media = circular smooth muscle (thicker in arteries); externa = connective tissue.","Capillaries pass red cells single file; O2 and nutrients out, CO2 and waste in.","Coronary flow ≈ 5% of CO; coronary sinus drains to the right atrium; occlusion causes MI.","Lymph returns leaked proteins to keep oncotic pressure; blocked lymph causes edema.","Thoracic duct drains 3/4 of the body into the left subclavian/internal jugular junction; right lymphatic duct drains right upper quadrant.","All gut venous blood goes through the portal system to the liver before the IVC.","Liver: glycogen, fat and amino acid processing, vitamin storage, detox, blood proteins, bile.","Afferent arteriole wider than efferent builds glomerular pressure; 1 L filtrate per 8 min, 1% becomes urine.","Peritubular capillaries arise from the efferent arteriole and take back 99% of filtrate.","Red cells live 100-120 days; red pulp macrophages remove old cells; white pulp is immune."],
cards:[["Three layers of a vessel wall?","Tunica intima, tunica media, tunica externa."],["What lines the tunica intima?","Endothelium (simple squamous epithelium)."],["Which layer constricts a vessel?","Tunica media (circular smooth muscle)."],["Why is the media thicker in arteries?","They carry blood at higher pressure."],["What is the tunica externa made of?","Connective tissue with longitudinal collagen and elastin."],["What error is on the vessel diagram slide?","It labels the tunica externa as smooth muscle; it is connective tissue."],["What fraction of cardiac output feeds the heart muscle?","About 5%."],["Where does coronary venous blood drain?","Coronary sinus → right atrium."],["Clinical result of coronary artery occlusion?","Myocardial infarction."],["Why must lymph return leaked proteins?","To keep plasma oncotic pressure; without it the cardiovascular system would collapse."],["Path of lymph from tissue to blood?","Afferent vessels → node sinuses → efferent vessels → trunks → cisterna chyli → thoracic duct → veins."],["How much of the body does the thoracic duct drain?","About three quarters: left head, neck and thorax, left arm, and everything below the diaphragm."],["What does the right lymphatic duct drain?","Right head, neck, thorax and right upper limb."],["Where does the thoracic duct empty?","At the junction of the left subclavian and left internal jugular veins."],["What happens if lymph flow is blocked?","Edema."],["Where does all gut venous blood go first?","Hepatic portal system → liver."],["Name four liver functions.","Any four: glucose to glycogen, fat and amino acid processing, vitamin storage, detox of drugs and poisons, blood proteins, bile production."],["Why does filtrate form in the glomerulus?","The afferent arteriole is wider than the efferent, so pressure builds."],["How much filtrate becomes urine?","About 1%; 99% is reabsorbed."],["Where do peritubular capillaries come from?","The efferent arteriole."],["Order of the renal tubule?","PCT → loop of Henle → DCT → collecting duct."],["Red cell lifespan?","100-120 days."],["What happens in the spleen's red pulp?","Macrophages remove aged or defective red cells."],["What does the white pulp do?","Immune removal of bloodborne antigens."]]},

{id:"w5-nervous", title:"Introduction to the Nervous System", who:"Charys Martin", y:3, mins:14,
big:"Spinal nerves carry somatic and autonomic fibres; the sympathetic system leaves the cord only at T1-L2 and reaches every target by four pathways, the parasympathetic leaves only from the brainstem and S2-S4, and visceral pain rides back along these paths, which is why it is felt as referred pain on the body wall.",
los:["Relate clinical findings with risk factors and their complications in preparation for an adult periodic health encounter","Compare the structure and function of the central and peripheral nervous systems","Describe the general organization and pathways of the somatic and autonomic nervous system","Describe the importance of understanding referred pain and outline the general pathway of visceral afferents"],
secs:[
{t:"CNS, PNS and the spinal nerve", lo:[2], y:"H", h:`
<p class="why">Every pathway in this lecture runs through the same spinal nerve anatomy, so get this picture first.</p>
<ul><li><b>CNS</b> = brain and spinal cord. <b>PNS</b> = <span class="k">12 pairs of cranial nerves and 31 pairs of spinal nerves</span>.</li>
<li><b>Ventral root:</b> motor fibres from cell bodies in the ventral horn.</li>
<li><b>Dorsal root:</b> sensory fibres with cell bodies in the <b>dorsal root ganglion (DRG)</b>, entering the dorsal horn.</li>
<li>The roots join into a <span class="k">mixed spinal nerve</span> (motor + sensory).</li>
<li>It splits into a smaller <b>dorsal ramus</b> (skin of the back and deep back muscles, in a dermatomal pattern) and a larger <b>ventral ramus</b> (limbs and the rest of the trunk; forms the plexuses).</li>
<li>The <b>intermediolateral (lateral) horn</b> holds the cell bodies of pre-synaptic sympathetic neurons.</li></ul>
`},
{t:"The somatic division and reflexes", lo:[2,3], y:"M", h:`
<p class="why">Dermatomes and myotomes are how you localise a nerve problem on exam, and the reflex arc explains why reflexes work without the brain.</p>
<ul><li>Somatic fibres run in <b>all spinal nerves and some cranial nerves</b>; mostly <b>voluntary</b>.</li>
<li><b>General sensory:</b> pain, temperature, touch, pressure and proprioception from the body wall and limbs.</li>
<li><b>General motor:</b> to skeletal muscle.</li>
<li><b>Dermatome</b> = skin area supplied by one spinal nerve; <b>myotome</b> = muscles supplied by one spinal nerve.</li></ul>
<div class="box"><b>Reflex arc:</b> sensory neuron → (directly, or through an interneuron) → ventral horn motor neuron → muscle. It <span class="k">bypasses the brain</span>.</div>
`},
{t:"Sympathetic division: four pathways", lo:[3], y:"H", h:`
<p class="why">The four pathways explain how fibres that leave only T1-L2 still reach the head, limbs and gut.</p>
<p><b>Sympathetic = thoracolumbar (T1-L2/L3), fight or flight:</b> dilates pupils, ↑ heart rate and force, dilates bronchioles, dilates vessels to skeletal muscle, constricts vessels to the gut, ↓ peristalsis, sweating.</p>
<ul><li>Two neurons: <span class="k">short pre-synaptic</span> (cell body in the lateral horn) and <span class="k">long post-synaptic</span>.</li>
<li>Pre-synaptic fibres enter the chain by <b>white rami communicantes</b> (only at <span class="k">T1-L2/3</span>); post-synaptic fibres rejoin spinal nerves by <b>grey rami</b> (at every level).</li>
<li>Cervical chain: superior, middle and inferior cervical ganglia; inferior cervical + T1 = <span class="k">stellate ganglion</span>.</li></ul>
<table class="tbl"><tr><th>Pathway</th><th>Target</th><th>Where it synapses</th></tr>
<tr><td>1</td><td>Body wall (T1-L2/3): vasomotion, sweating, goosebumps</td><td>Chain, same level</td></tr>
<tr><td>2</td><td>Head and limbs</td><td>Chain, after travelling up or down (head: superior cervical ganglion)</td></tr>
<tr><td>3</td><td>Thoracic viscera</td><td>Chain; post-synaptic <b>cardiopulmonary splanchnics</b> (T1-4) to plexuses</td></tr>
<tr><td>4</td><td>Abdominopelvic viscera</td><td><span class="k">Passes through the chain without synapsing</span>; pre-synaptic splanchnics (T5-L2/3) synapse in ganglia near the target</td></tr></table>
`},
{t:"Parasympathetic division", lo:[3], y:"M", h:`
<p class="why">The parasympathetic system has no fibres in spinal nerves, which is why skin and limbs get only sympathetic supply.</p>
<p><b>Craniosacral, rest and digest:</b> lacrimation, salivation, urination, digestion, defecation, sexual arousal.</p>
<ul><li><span class="k">Long pre-synaptic, short post-synaptic</span> fibres (ganglia near or in the target).</li>
<li><b>Cranial:</b> CN III, VII and IX → four head ganglia (ciliary, pterygopalatine, otic, submandibular); post-synaptic fibres hitch a ride on branches of CN V.</li>
<li><b>Vagus (CN X):</b> from the medulla to ganglia in plexuses next to thoracic and abdominal viscera.</li>
<li><b>Pelvic splanchnics (S2-S4):</b> to the distal abdominal and pelvic viscera.</li>
<li><span class="k">No parasympathetic fibres in spinal nerves</span>, so none to skin or limbs.</li></ul>
<div class="cmp"><div><h5>Sympathetic</h5><ul><li>T1-L2/3</li><li>Short pre, long post</li><li>Fight or flight</li></ul></div><div><h5>Parasympathetic</h5><ul><li>CN III, VII, IX, X and S2-S4</li><li>Long pre, short post</li><li>Rest and digest</li></ul></div></div>
`},
{t:"Visceral afferents and referred pain", lo:[1,4], y:"H", h:`
<p class="why">Referred pain is how a kidney stone presents as flank-to-groin pain or uterine pain as low back pain; the objectives name it directly.</p>
<ol class="steps"><li>Visceral pain fibres travel <span class="k">backwards along the sympathetic route</span>: organ → splanchnic nerve → through the chain (no synapse) → white ramus → spinal nerve.</li>
<li>Cell body in the <b>DRG</b>; the fibre synapses on a second-order neuron in the dorsal horn, which goes to the brain.</li>
<li>The brain <span class="k">misreads the signal as body wall pain</span> from the dermatomes of the same spinal levels. Example: kidney (T10-L1) pain is felt over the T10-L1 skin.</li></ol>
<div class="box"><b>Pelvic pain line</b> = lower limit of the peritoneum.<br>Above it: pain follows <b>sympathetics</b> to T11/12-L2 (uterus: T11-12).<br>Below it: pain follows <b>parasympathetics</b> to <span class="k">S2-S4</span> (cervix, upper vagina).</div>
<p>Summary: visceral afferents mostly follow the sympathetic path, except below the pelvic pain line.</p>
<p class="small">The pelvic pain line slide gives T11/12-L2 for the sympathetic levels; the next slide gives T11-12 for the uterus.</p>
`}],
rr:["CNS = brain + cord; PNS = 12 cranial + 31 spinal nerve pairs.","Ventral root = motor (ventral horn); dorsal root = sensory (cell body in DRG); together = mixed spinal nerve.","Dorsal ramus: back skin and deep back muscles; ventral ramus: limbs and rest of trunk, forms plexuses.","Reflex arc: sensory → (interneuron) → ventral horn motor neuron; bypasses the brain.","Sympathetic: T1-L2/3, short pre / long post; white rami only T1-L2/3, grey rami at all levels.","Sympathetic pathways: 1 body wall, 2 head and limbs (up or down the chain), 3 thorax (cardiopulmonary splanchnics), 4 abdomen and pelvis (pre-synaptic splanchnics, no chain synapse).","Stellate ganglion = inferior cervical + T1 ganglion.","Parasympathetic: CN III, VII, IX, X + S2-S4; long pre / short post; none in spinal nerves, so none to skin or limbs.","Visceral pain runs back along the sympathetic path to the DRG; felt in the matching dermatomes (kidney T10-L1).","Pelvic pain line (lower edge of peritoneum): above → sympathetic T11/12-L2; below → parasympathetic S2-S4."],
cards:[["What makes up the PNS?","12 pairs of cranial nerves and 31 pairs of spinal nerves."],["Where are the cell bodies of sensory fibres in a spinal nerve?","In the dorsal root ganglion (DRG)."],["What does the ventral root carry?","Motor fibres from the ventral horn."],["What is a mixed spinal nerve?","The joined dorsal and ventral roots, carrying both sensory and motor fibres."],["What does a dorsal ramus supply?","Skin of the back and deep back muscles."],["What does a ventral ramus supply?","The limbs and the rest of the trunk; ventral rami form plexuses."],["Where are pre-synaptic sympathetic cell bodies?","In the intermediolateral (lateral) horn of T1-L2/3."],["Define dermatome.","The area of skin supplied by one spinal nerve."],["Why does a reflex not need the brain?","The sensory neuron synapses (directly or via an interneuron) on the ventral horn motor neuron in the cord."],["Sympathetic fibre lengths?","Short pre-synaptic, long post-synaptic."],["At which levels are white rami found?","Only T1-L2/3."],["At which levels are grey rami found?","At every spinal level."],["What is the stellate ganglion?","The fused inferior cervical ganglion and first thoracic ganglion."],["Sympathetic pathway to the head: where is the synapse?","Superior cervical ganglion, after ascending the chain."],["Which sympathetic pathway does not synapse in the chain?","Pathway 4 (abdominopelvic viscera): pre-synaptic splanchnics synapse in ganglia near the target."],["What carries sympathetic fibres to the heart and lungs?","Post-synaptic cardiopulmonary splanchnic nerves (T1-4)."],["Parasympathetic outflow levels?","Cranial nerves III, VII, IX, X and sacral S2-S4."],["Parasympathetic fibre lengths?","Long pre-synaptic, short post-synaptic."],["Name the four parasympathetic ganglia of the head.","Ciliary, pterygopalatine, otic, submandibular."],["Why do skin and limbs get no parasympathetic supply?","There are no parasympathetic fibres in spinal nerves."],["Which nerves supply parasympathetics to the pelvic viscera?","Pelvic splanchnic nerves (S2-S4)."],["Path of visceral pain fibres?","Retrograde along the sympathetic route: splanchnic → chain (no synapse) → white ramus → DRG → dorsal horn."],["Why is visceral pain referred?","The brain misinterprets it as body wall pain from the dermatomes of the same spinal levels."],["Kidney pain is referred to which levels?","T10-L1."],["What is the pelvic pain line?","The lower limit of the peritoneum; above it pain follows sympathetics, below it parasympathetics."],["Pain from the cervix travels to which levels?","S2-S4 (parasympathetic path)."]]}
]},
{name:"2 · Cell injury, inflammation and repair", lectures:[
{id:"w5-injury", title:"Cellular Stress, Inflammation and Repair", who:"Joanna Walsh", y:3, mins:15,
big:"Cells first adapt to stress; if they cannot, they are injured, reversibly or to the point of necrosis or apoptosis, and the body answers with inflammation, then heals by regeneration if the tissue can divide and the scaffold survives, or by scar if not; the same response to injury in the vessel wall builds atherosclerosis.",
los:["Describe the different mechanisms of cellular responses to injury and potential end-organ effects","Outline the basic components of the inflammatory response and explain clinical manifestations of localized inflammation","Contrast regeneration and repair"],
secs:[
{t:"Adaptation, injury and death: the big map", lo:[1], y:"H", h:`
<p class="why">This one flowchart organises the whole lecture: every later term fits into one of its boxes.</p>
<ul><li>A <b>normal cell</b> keeps homeostasis.</li>
<li>Under <b>stress</b> it <span class="k">adapts</span> (reversible change in size, number, phenotype, metabolism or function).</li>
<li>An <b>injurious stimulus</b>, or failure to adapt, causes <b>cell injury</b>.</li>
<li>Mild, transient injury is <span class="k">reversible</span>: the cell returns to normal.</li>
<li>Severe, progressive injury is <span class="k">irreversible</span> and ends in <b>cell death</b>: <b>necrosis</b> or <b>apoptosis</b>.</li></ul>
`},
{t:"Cell cycle, stem cells and adaptations", lo:[1], y:"H", h:`
<p class="why">Whether a cell can divide decides both how it adapts (hypertrophy vs hyperplasia) and whether the tissue can regenerate later.</p>
<ul><li><b>Cyclins and CDKs</b> drive the cell cycle; <b>CDK inhibitors</b> brake it at the G1/S and G2/M checkpoints.</li>
<li><b>Continuously dividing:</b> epidermis, GI lining. <b>Resting in G0 but able to divide:</b> hepatocytes. <b>Non-dividing:</b> <span class="k">neurons and cardiac myocytes</span>.</li>
<li><b>Warburg effect:</b> proliferating cells boost glucose and glutamine uptake and glycolysis; in cancer it is fixed. <span class="k">PET with 18F-FDG</span> exploits it.</li>
<li><b>Stem cells</b> self-renew and divide asymmetrically. Embryonic stem cells (inner cell mass) are totipotent and nearly limitless; tissue stem cells make only their own tissue.</li></ul>
<table class="tbl"><tr><th>Adaptation</th><th>Slide example</th></tr>
<tr><td><b>Hypertrophy</b> (bigger cells)</td><td>Left ventricle thickens with hypertension</td></tr>
<tr><td><b>Hyperplasia</b> (more cells)</td><td>Liver regrows after donation; endometrium thickens with high estrogen at BMI 40</td></tr>
<tr><td><b>Atrophy</b> (smaller cells)</td><td>Leg thinner after a cast</td></tr>
<tr><td><b>Metaplasia</b> (<span class="k">one cell type replaced by another</span>)</td><td>Smoker's bronchus: columnar → squamous</td></tr></table>
`},
{t:"Causes and mechanisms of injury", lo:[1], y:"M", h:`
<p class="why">The causes list is your differential for "why did these cells die?"; the mechanisms explain what is happening inside.</p>
<div class="cmp"><div><h5>Causes</h5><ul><li><b>Hypoxia</b></li><li>Physical agents: trauma, temperature, radiation</li><li>Chemicals and drugs</li><li>Infectious agents</li><li>Immunologic reactions</li><li>Genetic derangements</li><li>Nutritional imbalance: protein-calorie deficiency (famine, anorexia) or excess (cholesterol)</li></ul></div><div><h5>Mechanisms</h5><ul><li>Mitochondrial damage</li><li>Ca2+ entry into the cell</li><li>Membrane damage (plasma and lysosomal)</li><li>Protein misfolding and DNA damage → pro-apoptotic proteins switch on</li></ul></div></div>
<p>If a cell with damaged DNA does not die by apoptosis, <span class="k">cancer may follow</span>.</p>
`},
{t:"Necrosis vs apoptosis", lo:[1], y:"H", h:`
<p class="why">The two kinds of death look and behave differently: one causes inflammation and leaks enzymes you can measure, the other is quiet.</p>
<div class="cmp"><div><h5>Necrosis</h5><ul><li>Always pathologic</li><li><span class="k">Membrane integrity lost</span>; contents leak</li><li>Enzymatic digestion of the cell</li><li><span class="k">Inflammation</span> in the surrounding tissue</li></ul></div><div><h5>Apoptosis</h5><ul><li>Programmed, regulated "cell suicide"</li><li>Own enzymes break down DNA and proteins</li><li>Fragments eaten before they leak</li><li><span class="k">No inflammation</span>; often physiologic, sometimes pathologic (DNA damage)</li></ul></div></div>
<div class="case"><b>MI case:</b> cardiac enzymes leak into the blood quickly, but digestion and the host response take hours. A patient who dies soon after an MI has abnormal labs but little to see at autopsy.</div>
`},
{t:"Acute inflammation: the 5 Rs and cardinal signs", lo:[2], y:"H", h:`
<p class="why">The objectives ask for the components and the clinical signs; the 5 Rs and the Latin signs are the expected answer.</p>
<p><b>Inflammation</b> is a protective host response to infection and tissue damage. Main players: <b>blood vessels and leukocytes</b>, coordinated by cells, cytokines and other mediators.</p>
<ol class="steps"><li><b>Recognition</b> of the offending agent</li><li><b>Recruitment</b> of leukocytes and plasma proteins</li><li><b>Removal</b> of the agent</li><li><b>Regulation</b> (control) of the response</li><li><b>Resolution</b> (repair)</li></ol>
<p><b>Vessel changes:</b> dilation (flow slows), <span class="k">increased permeability</span>, adhesion molecules on endothelium. Histamine makes endothelial cells retract (fast, minutes); burns and toxins injure them directly (lasts hours to days). Leukocytes then leave the vessel and ingest microbes and debris.</p>
<table class="tbl"><tr><th>Sign</th><th>Meaning</th></tr>
<tr><td>Rubor</td><td>Redness (may not show on darker skin: look for a congested look or other discolouration)</td></tr>
<tr><td>Calor</td><td>Heat</td></tr><tr><td>Dolor</td><td>Pain</td></tr>
<tr><td>Tumor</td><td>Swelling: protein-rich fluid, or an abscess (neutrophils, liquefied debris, edema fluid)</td></tr>
<tr><td><span class="k">Functio laesa</span></td><td>Loss of function (added by Virchow to Celsus's four)</td></tr></table>
<ul><li>Harm comes when inflammation is <b>misdirected</b> (autoimmunity), <b>exaggerated</b> (allergy) or <b>uncontrolled</b> (anaphylaxis).</li>
<li>It switches off because mediators are made only while the stimulus lasts and are short-lived, neutrophils die by apoptosis within hours, and anti-inflammatory mediators are released.</li></ul>
`},
{t:"Regeneration vs scar", lo:[3], y:"H", h:`
<p class="why">"Contrast regeneration and repair" is an objective; the deciding questions are whether the cells can divide and whether the scaffold survived.</p>
<div class="cmp"><div><h5>Regeneration</h5><ul><li>Tissue with <b>labile or stable</b> cells, injury not too severe</li><li>Constant in skin and gut; G0 cells (liver) re-enter the cycle</li><li>Growth factors from macrophages, epithelial and stromal cells; quiescent stem cells divide</li><li><span class="k">Normal structure and function restored</span></li></ul></div><div><h5>Repair (scar)</h5><ul><li>Non-dividing (permanent) cells, e.g. <b>cardiac myocytes</b>, always scar</li><li>Or severe damage to the supporting structure</li><li>Gives stability but <span class="k">never normal function</span></li></ul></div></div>
<p>Slide quiz: can it regenerate? Endometrium yes; liver yes; brain no.</p>
<p><b>Scar in 3 steps:</b> (1) <span class="k">angiogenesis</span>; (2) <span class="k">granulation tissue</span> (new leaky capillaries, leukocytes, loose matrix, proliferating fibroblasts); (3) remodelling of connective tissue into a stable fibrous scar.</p>
<p><b>Things that impair repair:</b> infection, diabetes, poor nutrition (vitamin C deficiency), glucocorticoids (less inflammation and fibrosis), poor blood supply, mechanical stress (pressure, torsion), foreign bodies, and the type, extent and location of the injury. The tissue must be viable.</p>
`},
{t:"Endothelium, hypertension and atherosclerosis", lo:[1,2,3], y:"H", h:`
<p class="why">Atherosclerosis is injury, inflammation and repair happening in the artery wall; it is why you screen BP and lipids in every well adult.</p>
<ul><li>Normal endothelium is <b>non-thrombogenic</b> and controls vessel tone (NO relaxes, endothelin contracts) and smooth muscle growth.</li>
<li><b>Activated or dysfunctional</b> endothelium is pro-inflammatory and prothrombotic: adhesion molecules, cytokines, growth factors, pro- and anticoagulants.</li>
<li>Activators: cytokines, bacterial products, <span class="k">hemodynamic stress and lipids</span>, AGEs (diabetes), viruses, complement, hypoxia.</li>
<li>Vessel injury → smooth muscle cells migrate into the intima, divide and lay down matrix → <b>intimal thickening (neointima)</b> → stenosis and less flow.</li></ul>
<p><b>Hypertension</b> is mostly essential (idiopathic, multifactorial); its stress on the endothelium speeds plaque (MI), weakens large artery walls (aortic dissection, cerebral hemorrhage) and thickens small vessels (kidney scarring). Complications: atherosclerosis, cardiac hypertrophy and heart failure, multi-infarct dementia, aortic dissection, renal failure.</p>
<p><b>Atherosclerosis</b> is a response to endothelial dysfunction; the <span class="k">two most important causes are hemodynamic disturbance and hypercholesterolemia</span>.</p>
<ol class="steps"><li>Chronic endothelial injury (hyperlipidemia, hypertension, smoking, homocysteine, toxins, viruses, immune reactions)</li><li>Dysfunction: permeability ↑, monocytes and platelets adhere</li><li>Monocytes become macrophages and <b>foam cells</b>; smooth muscle cells recruited</li><li><b>Fatty streak</b></li><li><b>Fibrofatty atheroma</b>: smooth muscle, collagen, lipid, T cells</li></ol>
<p><b>Plaque complications:</b> rupture or erosion → thrombosis and occlusion; hemorrhage into the plaque; atheroembolism; aneurysm. <b>Clinical results:</b> <span class="k">MI, stroke, aortic aneurysm, peripheral vascular disease</span>.</p>
`}],
rr:["Stress → adaptation; injury → reversible (mild) or irreversible (severe) → necrosis or apoptosis.","Adaptations: hypertrophy (LVH), hyperplasia (liver regrowth, estrogen endometrium), atrophy (cast), metaplasia (smoker's bronchus).","Neurons and cardiac myocytes do not divide; hepatocytes sit in G0; skin and gut divide constantly.","Warburg effect (more glycolysis) is fixed in cancer and seen on FDG-PET.","Necrosis: membrane lost, leakage, inflammation. Apoptosis: programmed, no leakage, no inflammation.","Inflammation 5 Rs: recognition, recruitment, removal, regulation, resolution.","Cardinal signs: rubor, calor, dolor, tumor, functio laesa; redness may not show on darker skin.","Regeneration needs dividing cells and an intact scaffold; permanent cells always scar.","Scar: angiogenesis → granulation tissue → remodelling to fibrous scar.","Atherosclerosis: endothelial dysfunction (hemodynamics, cholesterol) → foam cells → fatty streak → fibrofatty atheroma → MI, stroke, aneurysm, PVD."],
cards:[["What happens when a cell cannot adapt to stress?","It is injured (reversibly if mild, irreversibly if severe)."],["Two outcomes of irreversible injury?","Necrosis or apoptosis."],["Which cells cannot divide?","Neurons and cardiac myocytes."],["Where do hepatocytes sit in the cell cycle?","In G0 (resting, but can re-enter)."],["What drives and what brakes the cell cycle?","Cyclins and CDKs drive it; CDK inhibitors brake it at G1/S and G2/M."],["Which imaging uses the Warburg effect?","PET with 18F-FDG."],["Liver regrowing after living donation is what adaptation?","Hyperplasia."],["Leg muscle shrinking in a cast?","Atrophy."],["LV thickening with hypertension?","Hypertrophy."],["Squamous cells in a smoker's bronchus?","Metaplasia."],["Endometrial thickening with high estrogen at BMI 40?","Hyperplasia."],["Name four mechanisms of cell injury.","Mitochondrial damage, Ca2+ entry, membrane damage, protein misfolding or DNA damage."],["Necrosis vs apoptosis: which causes inflammation?","Necrosis (contents leak). Apoptosis does not."],["Why can someone who dies soon after an MI have abnormal labs but a normal-looking heart at autopsy?","Enzymes leak quickly, but digestion and the host response take hours to become visible."],["List the 5 Rs of inflammation.","Recognition, recruitment, removal, regulation, resolution."],["Main players in acute inflammation?","Blood vessels and leukocytes."],["What do vessels do in acute inflammation?","Dilate, become more permeable, express adhesion molecules."],["Histamine-induced leak vs endothelial injury: time course?","Histamine retraction: fast, minutes. Direct injury (burns, toxins): hours to days."],["The five cardinal signs?","Rubor, calor, dolor, tumor, functio laesa."],["Why can rubor be missed?","It may not be visible on darker skin."],["Three ways inflammation causes harm?","Misdirected (autoimmune), exaggerated (allergy), uncontrolled (anaphylaxis)."],["Why does acute inflammation stop?","Mediators are short-lived and made only while the stimulus lasts; neutrophils die by apoptosis; anti-inflammatory mediators are released."],["Regeneration vs repair: key difference?","Regeneration restores normal tissue; repair lays down a scar that never functions normally."],["Can the brain regenerate after injury?","No (slide quiz); damage heals by scar."],["Three steps of scar formation?","Angiogenesis, granulation tissue, connective tissue remodelling."],["What is granulation tissue?","New thin capillaries, leukocytes, loose matrix and proliferating fibroblasts."],["Name four factors that impair repair.","Any four: infection, diabetes, poor nutrition (vitamin C), glucocorticoids, poor blood supply, mechanical stress, foreign bodies."],["Two most important causes of atherosclerosis?","Hemodynamic disturbance and hypercholesterolemia."],["Sequence from injury to atheroma?","Endothelial dysfunction → monocyte adhesion → macrophages and foam cells → smooth muscle recruitment → fatty streak → fibrofatty atheroma."],["Four clinical consequences of atherosclerosis?","MI, stroke, aortic aneurysm, peripheral vascular disease."]]}
]},
{name:"3 · Screening the well adult, mental health and equity", lectures:[
{id:"w5-phe", title:"Adult Screening: Diagnostic Pathway", who:"Jessica Howard", y:3, mins:11,
big:"There is no one-size-fits-all physical: a periodic health encounter targets screening to the patient's risk factors, using history, a few vital signs and guideline-based tests that would actually change management.",
los:["Apply a history and physical examination framework to prepare for performing a screening well adult examination","Build an approach and diagnostic pathway for a screening well adult periodic health encounter including a mental health screen","Describe the key components of a comprehensive well adult screening history, including a mental health screen, and physical examination","Modify the approach based on age groups (20-55 years), symptoms, past & family history, prior risk factors and common risk factors"],
secs:[
{t:"From annual physical to periodic health encounter", lo:[1,2], y:"M", h:`
<p class="why">This shift is the reason the rest of the block teaches targeted screening instead of a full head-to-toe check.</p>
<ul><li>Annual physicals <span class="k">do not improve outcomes</span>, so care has moved to the <b>periodic health encounter (PHE)</b>.</li>
<li>The PHE is <span class="k">targeted screening based on risk factors</span>.</li></ul>
<div class="case"><b>Lincoln</b> comes in for a general check-up because a friend has colon cancer. His concern: his general health. The doctor's concerns: chronic stress, cardiac risk (BP, lipids), diabetes risk, smoking, being sedentary, and diet.</div>
`},
{t:"The diagnostic pathway and risk factors", lo:[2,3,4], y:"H", h:`
<p class="why">This is the framework the objectives ask you to build; it reuses the usual history and physical steps but aims them at risk.</p>
<ol class="steps"><li><b>ABCs and stability</b></li>
<li><b>History:</b> risk factors (age, family history, mood and stressors, smoking, financial health, substance use, exercise, other conditions) plus a review of systems</li>
<li><b>Physical:</b> BMI and vital signs, especially <span class="k">BP and heart rate</span>; there is little evidence for other screening manoeuvres</li>
<li><b>Differential:</b> based on risk factors, symptoms and guidelines</li>
<li><b>Investigations:</b> no one-size panel; limit them by what the history and physical found</li></ol>
<div class="cmp"><div><h5>Modifiable risk factors</h5><ul><li>Elevated BP, lipids, BMI, blood sugar</li><li>Sedentary lifestyle, poor diet</li><li>Smoking</li><li>Chronic stressors</li></ul></div><div><h5>Non-modifiable</h5><ul><li>Age</li><li>Family history</li></ul></div></div>
<p><b>Questions to use:</b></p>
<ul><li>Poverty (20% of Ontario families): <i>"Do you ever have trouble making ends meet at the end of the month?"</i></li>
<li>Substances, asked without judgement: <i>"How much alcohol do you drink in a week?" "Do you use any other drugs?"</i></li>
<li>Exercise: <i>"Do you exercise regularly? What kind of exercise do you enjoy?"</i> Diet: <i>"Describe your meals over a typical day."</i></li>
<li>Mood in the review of systems: <i>"Do you have any concerns about the way you feel emotionally?"</i></li></ul>
`},
{t:"Lipids and cardiovascular risk", lo:[2,4], y:"H", h:`
<p class="why">Lipid screening is the most algorithm-driven part of the PHE and an easy exam question.</p>
<ul><li>High cholesterol causes <b>macrovascular</b> (heart disease, stroke) and <b>microvascular</b> (retinopathy, nephropathy, neuropathy) complications.</li>
<li>Screen <span class="k">men ≥40, women ≥50 or postmenopausal</span>; earlier in higher-risk ethnic groups or with other risk factors.</li>
<li><span class="k">Non-fasting lipid panel</span> (total cholesterol, LDL-C, HDL-C, triglycerides, non-HDL-C), <b>every 5 years</b>, then estimate 10-year risk with a calculator (<span class="k">Framingham</span>).</li></ul>
<table class="tbl"><tr><th>10-year CVD risk</th><th>Action</th></tr>
<tr><td>&lt;10%</td><td>Lifestyle; retest in 5 years</td></tr>
<tr><td>10-19%</td><td>Lifestyle; suggest discussing a moderate-potency statin</td></tr>
<tr><td>≥20% (or previous CVD)</td><td>Lifestyle; strongly encourage a high-potency statin; consider ASA</td></tr></table>
<p>Once on a statin: <span class="k">no baseline or routine CK/ALT, no routine lipid monitoring</span>; encourage adherence.</p>
`},
{t:"Diabetes, weight, diet and smoking", lo:[3,4], y:"H", h:`
<p class="why">Diabetes cut-offs reappear in lab medicine and abnormal-results lectures; know them once here.</p>
<p><b>Screen</b> every <span class="k">3 years from age 40</span> (or if high risk on a calculator); every 6-12 months with extra risk factors or very high risk.</p>
<table class="tbl"><tr><th>Fasting glucose (mmol/L)</th><th>A1C</th><th>Category</th></tr>
<tr><td>&lt;5.6</td><td>&lt;5.5%</td><td>Normal</td></tr>
<tr><td>5.6-6.0</td><td>5.5-5.9%</td><td>At risk</td></tr>
<tr><td>6.1-6.9</td><td>6.0-6.4%</td><td>Prediabetes</td></tr>
<tr><td><span class="k">≥7.0</span></td><td><span class="k">≥6.5%</span></td><td>Diabetes</td></tr></table>
<ul><li><b>BMI</b> (kg/m²) is rough. A high BMI is not necessarily a risk factor, but <span class="k">being sedentary always is</span>: use a weight-inclusive, exercise-focused approach.</li>
<li><b>Smoking, the 5 As:</b> Ask about use; Advise to quit; Assess readiness; Assist the attempt; Arrange follow-up.</li></ul>
`},
{t:"Choosing investigations for Lincoln", lo:[2,4], y:"M", h:`
<p class="why">Ordering only what changes management is the theme that links this lecture to Choosing Wisely.</p>
<p>Before each test ask: <b>Does it apply? Why am I ordering it? Will it change management? What happens if I do, or don't?</b></p>
<table class="tbl"><tr><th>Test</th><th>Why for Lincoln</th></tr>
<tr><td>CBC</td><td>Anemia; effects of alcohol</td></tr>
<tr><td>Creatinine</td><td>End-organ (kidney) damage from BP and sugar</td></tr>
<tr><td>Lipid panel</td><td>Cardiovascular risk</td></tr>
<tr><td>HbA1c</td><td>Diabetes screen</td></tr></table>
<ul><li><span class="k">No routine TSH</span> without symptoms. <b>No routine imaging</b>: bone density only with osteoporosis risk factors, aortic ultrasound only with AAA risk factors.</li>
<li>Cancer screening comes in week 6.</li></ul>
<p>Take home: <span class="k">there is no one-size-fits-all</span>; decide case by case using risk factors and guidelines.</p>
`}],
rr:["Annual physicals don't improve outcomes; the PHE targets screening to risk factors.","Pathway: ABCs → history (risk factors + ROS) → physical (BMI, BP, HR) → differential → limited investigations.","Modifiable RFs: BP, lipids, BMI, sugar, inactivity, diet, smoking, chronic stress. Non-modifiable: age, family history.","Poverty screen: 'Do you ever have trouble making ends meet at the end of the month?'","Lipids: men ≥40, women ≥50 or postmenopausal; non-fasting panel every 5 years; Framingham 10-year risk.","Risk <10% lifestyle and retest in 5 y; 10-19% discuss moderate statin; ≥20% high-potency statin ± ASA.","On a statin: no routine CK, ALT or lipid monitoring.","Diabetes screen every 3 y from 40; diabetes = FPG ≥7.0 or A1C ≥6.5%; prediabetes = 6.1-6.9 or 6.0-6.4%.","Sedentary lifestyle is always a risk factor; high BMI not necessarily.","Smoking 5 As: Ask, Advise, Assess, Assist, Arrange. Lincoln: CBC, creatinine, lipids, HbA1c; no routine TSH or imaging."],
cards:[["Why has the annual physical been replaced?","It does not improve outcomes; the periodic health encounter targets screening to risk factors."],["What brings Lincoln in, and what worries the doctor?","His friend's colon cancer (general health); the doctor worries about stress, BP, lipids, diabetes risk, smoking, inactivity and diet."],["Steps of the well-adult diagnostic pathway?","ABCs/stability → history (RFs, ROS) → physical (BMI, vitals) → differential → targeted investigations."],["Which physical findings matter most at a PHE?","BMI and vital signs, especially BP and heart rate."],["Name the two non-modifiable risk factors on the slides.","Age and family history."],["How to screen for poverty in one question?","'Do you ever have trouble making ends meet at the end of the month?'"],["What share of Ontario families live in poverty?","About 20%."],["Microvascular complications of high cholesterol (per the slide)?","Retinopathy, nephropathy, neuropathy."],["When to start lipid screening?","Men ≥40; women ≥50 or postmenopausal; earlier with extra risk factors or higher-risk ethnic groups."],["Fasting or non-fasting lipids?","Non-fasting."],["How often to repeat lipid screening at low risk?","Every 5 years."],["Which calculator estimates 10-year CV risk?","Framingham (or similar)."],["10-year risk 15%: action?","Encourage lifestyle; suggest discussing a moderate-potency statin."],["10-year risk ≥20%: action?","Lifestyle; strongly encourage a high-potency statin; consider ASA."],["Is baseline CK/ALT needed before a statin?","No; test only if clinically indicated."],["When to start diabetes screening and how often?","From age 40, every 3 years (more often if high risk)."],["FPG and A1C cut-offs for diabetes?","FPG ≥7.0 mmol/L or A1C ≥6.5%."],["A1C range for prediabetes?","6.0-6.4%."],["FPG 5.8 mmol/L means?","At risk (5.6-6.0); rescreen more often."],["Is a high BMI always a risk factor?","Not necessarily; a sedentary lifestyle always is."],["What are the 5 As of smoking?","Ask, Advise, Assess readiness, Assist, Arrange follow-up."],["Four questions before ordering a test?","Does it apply? Why? Will it change management? What if I do or don't?"],["Why order a creatinine for Lincoln?","To look for end-organ damage from BP and blood sugar."],["Should Lincoln get a TSH?","Not routinely; only with symptoms."],["When is an aortic ultrasound indicated?","Only with AAA risk factors."]]},

{id:"w5-anxiety", title:"Approach to Anxiety and Stress", who:"Mark Watling", y:3, mins:13,
big:"Stress makes us ill when it overwhelms our supports; every doctor should screen for mood, anxiety, substances and safety with a few open questions and validated tools, and judge disorder from normal stress by duration, distress and interference.",
los:["Describe the key components of a comprehensive well adult screening history, including a mental health screen, and physical examination","Identify clues and findings in a screening well adult history (including mental health), and physical examination to identify risk factors for age and gender-specific conditions","Build an approach to evaluating patients with depression, anxiety, and substance/alcohol use using published mental health screening tools","Identify stressors and differentiate situational stress (normal) from a true psychiatric condition (e.g. anxiety/mood disorder)"],
secs:[
{t:"Stressors and the biopsychosocial formulation", lo:[2,4], y:"H", h:`
<p class="why">The 4 Ps grid is how you organise any patient's story, and the quiz questions on the slides test it directly.</p>
<ul><li>We get ill because we are <b>vulnerable to stressors</b>. In the <b>hammock hypothesis</b>, health hangs between supports; enough stressors and it sags into symptoms.</li>
<li>Stressors are <b>biological, social or psychological</b>.</li></ul>
<table class="tbl"><tr><th>Lincoln</th><th>Biological</th><th>Social</th><th>Psychological</th></tr>
<tr><td><b>Predisposing</b></td><td>Father's alcoholism; mother's depression</td><td>Grew up lower-middle-class</td><td>Belief that wealth matters most; attachment issues</td></tr>
<tr><td><b>Precipitating</b></td><td>Recent MI</td><td>More isolated from family</td><td>Fear about the future; worry about a friend's illness</td></tr>
<tr><td><b>Perpetuating</b></td><td>Sedentary; alcohol</td><td>Few supports outside work</td><td>Limited healthy coping</td></tr>
<tr><td><b>Protective</b></td><td>Quit smoking</td><td>Financial stability</td><td>Engaged in treatment</td></tr></table>
<p>Key points: stressors <span class="k">predispose, precipitate and perpetuate</span>; <span class="k">protective factors can be harnessed</span>; the biopsychosocial model fits any illness.</p>
<p class="small">Slide quiz answers (worked out from the lecture): a lifelong belief that the world is dangerous is a psychological predisposing factor; a family history of depression is a biological predisposing factor.</p>
`},
{t:"Four spheres of symptoms", lo:[2,4], y:"M", h:`
<p class="why">Depression and anxiety share many symptoms; sorting them by sphere shows which cluster you are looking at.</p>
<table class="tbl"><tr><th>Sphere</th><th>Depression cluster</th><th>Anxiety cluster</th></tr>
<tr><td>Emotional</td><td>Sadness, hopeless, worthless</td><td>Worried, anxious</td></tr>
<tr><td>Behavioural</td><td>Isolating, overeating, self-harm, loss of interest or enjoyment</td><td>Avoidance, reassurance seeking</td></tr>
<tr><td>Cognitive</td><td>Poor concentration, overwhelmed by decisions, feeling worthless or guilty, <span class="k">suicidal ideation</span></td><td>Worrying, analysing, catastrophising, poor concentration</td></tr>
<tr><td>Physical</td><td>Insomnia, fatigue, agitation</td><td><span class="k">All ten</span>: headaches, insomnia, muscle tension, palpitations, dizziness, chest pain, nausea, dyspnea, fatigue, agitation</td></tr></table>
<p>There are <b>7 named anxiety disorders</b>, defined by the thought behind the anxiety: worry about being judged = <b>social anxiety disorder</b>; worry about many topics = <b>generalised anxiety disorder (GAD)</b>.</p>
`},
{t:"The mental health screen", lo:[1,3], y:"H", h:`
<p class="why">A full psychiatric assessment is for psychiatrists; this short screen is what every doctor does, ideally at every visit.</p>
<div class="box"><b>Screen for:</b> current mood and interest; anxiety (worry, fear, panic, shyness, avoidance); physical symptoms; <span class="k">risk to self or others</span>; alcohol, drugs, tobacco, caffeine; neurovegetative symptoms (sleep, eating, concentration); relationship difficulties; stressors (bio, social, psych).</div>
<ul><li>Open questions: <i>"You seem worried. Can you tell me more about that?" "How are you sleeping these days?"</i></li>
<li>Always make safety a priority: <i>"Sometimes when people are really stressed like you are, they can start to feel hopeless. Have you had thoughts about not wanting to carry on?"</i></li>
<li>Ask some mental health questions <span class="k">at every visit as part of the review of systems</span>. Be curious, kind, empathic and non-judgemental.</li>
<li>"We have no tests, scans or bloodwork": <span class="k">the questions are the test</span>.</li></ul>
<p class="small">The full assessment (identifying data, HPI, past psychiatric history, mental status exam, formulation and so on) belongs to psychiatry; know that it exists.</p>
`},
{t:"Screening tools and scores", lo:[3], y:"H", h:`
<p class="why">Tool names, what they screen and their cut-offs are classic short-answer questions.</p>
<table class="tbl"><tr><th>Tool</th><th>Screens for</th><th>Format</th></tr>
<tr><td><span class="k">PHQ-9</span></td><td>Depression</td><td>9 items, past 2 weeks, 0-3 each, total 0-27; item 9 asks about self-harm</td></tr>
<tr><td><span class="k">GAD-7</span></td><td>Anxiety</td><td>7 items, past 2 weeks, 0-3 each, total 0-21</td></tr>
<tr><td><span class="k">CAGE</span></td><td>Alcohol</td><td>Cut down, Annoyed, Guilty, Eye-opener; 0-1 low risk, 2-3 high suspicion, 4 virtually diagnostic</td></tr>
<tr><td><b>AUDIT</b></td><td>Alcohol</td><td>0-7 low, 8-15 medium, 16-19 high, 20+ addiction likely</td></tr>
<tr><td><b>DAST-10</b></td><td>Drugs (past 12 months)</td><td>0 none; 1-2 low; 3-5 moderate; 6-8 substantial (intensive assessment)</td></tr></table>
<table class="tbl"><tr><th>PHQ-9</th><th>GAD-7</th><th>Severity</th><th>Action</th></tr>
<tr><td>0-4</td><td>0-5</td><td>None</td><td>None</td></tr>
<tr><td>5-9</td><td>6-10</td><td>Mild</td><td>Watchful waiting; repeat at follow-up</td></tr>
<tr><td>10-14</td><td>11-15</td><td>Moderate</td><td>Consider CBT and medication</td></tr>
<tr><td>15-19</td><td>(none)</td><td>Moderately severe</td><td>Start medication and CBT now</td></tr>
<tr><td>20-27</td><td>16-21</td><td>Severe</td><td>Medication and CBT; consider psychiatry referral</td></tr></table>
<p>Tools <b>start a conversation</b>, measure distress, monitor progress and guide the level of treatment. Slide quiz: GAD-7 screens anxiety over 2 weeks; a PHQ-9 of 3 needs no treatment.</p>
<p class="small">A second slide gives GAD-7 cut-offs of 5, 10 and 15 for mild, moderate and severe, with ≥10 prompting further evaluation (GAD sensitivity 89%, specificity 82%). That disagrees with the table's 6-10 / 11-15 / 16-21 bands; expect either, and ≥10 as the usual "look further" line.</p>
`},
{t:"Normal stress or a disorder?", lo:[4], y:"H", h:`
<p class="why">This is the last objective: deciding when a reaction becomes a diagnosis.</p>
<ul><li><b>DSM-5 mental disorder:</b> a clinically significant disturbance in thinking, emotion regulation or behaviour from an underlying dysfunction, usually with <b>distress or disability</b>.</li>
<li>An <b>expectable or culturally approved response</b> (for example grief after a death) is not a disorder; nor is socially deviant behaviour on its own.</li>
<li>Normal vs pathological depends on <span class="k">duration</span> and <span class="k">distress or interference</span> with work, self-care, relationships or school. There is some subjectivity; many problems sit on a continuum.</li></ul>
<div class="cmp"><div><h5>Major depressive disorder</h5><p>Symptoms sustained <span class="k">2 weeks</span>, excessive, and interfering.</p></div><div><h5>Anxiety disorder</h5><p>Usually <span class="k">6 months</span> of symptoms that are excessive and interfering.</p></div></div>
`}],
rr:["Hammock hypothesis: stressors (bio, social, psych) overwhelm supports and cause symptoms.","4 Ps grid: predisposing, precipitating, perpetuating, protective × bio, social, psych.","Depression cluster: sadness, hopelessness, loss of interest, poor concentration, guilt, suicidal ideation, insomnia, fatigue.","Anxiety cluster: worry, avoidance, reassurance seeking, catastrophising, plus all ten physical symptoms.","7 named anxiety disorders, defined by the underlying thought (social anxiety = fear of evaluation; GAD = many topics).","MH screen: mood, anxiety, physical symptoms, risk to self/others, substances, sleep/appetite/concentration, relationships, stressors.","Always ask about safety; ask MH questions at every visit in the ROS; the questions are the test.","PHQ-9 depression (0-27); GAD-7 anxiety (0-21); both cover the past 2 weeks.","CAGE ≥2 high suspicion; AUDIT 20+ addiction likely; DAST-10 for drugs.","MDD: 2 weeks; anxiety disorder: usually 6 months; judge by duration and interference."],
cards:[["What is the hammock hypothesis?","Health is held up between supports; when stressors overwhelm them, symptoms appear."],["Three types of stressors?","Biological, social, psychological."],["The 4 Ps of a formulation?","Predisposing, precipitating, perpetuating, protective."],["Lincoln's recent MI is which kind of factor?","Biological precipitating."],["A lifelong belief that the world is dangerous is which factor?","Psychological predisposing."],["Family history of depression is which factor?","Biological predisposing."],["Four spheres of symptoms?","Emotional, behavioural, cognitive, physical."],["Two behavioural signs of anxiety?","Avoidance and reassurance seeking."],["Which physical symptoms belong to the anxiety cluster?","All ten: headaches, insomnia, muscle tension, palpitations, dizziness, chest pain, nausea, dyspnea, fatigue, agitation."],["How many named anxiety disorders are there?","Seven, defined by their underlying cognitions."],["Excessive worry about negative evaluation defines?","Social anxiety disorder."],["Excessive worry about many topics defines?","Generalised anxiety disorder."],["List the parts of the mental health screen.","Mood/interest, anxiety, physical symptoms, risk to self/others, substances, neurovegetative symptoms, relationships, stressors."],["How should you ask about suicide risk?","Directly and gently, e.g. 'Have you had thoughts about not wanting to carry on?'"],["How often should you ask mental health questions?","Some at every visit, as part of the review of systems."],["What does PHQ-9 screen for and over what period?","Depression; past 2 weeks."],["GAD-7 range and period?","0-21; past 2 weeks."],["PHQ-9 of 12: severity and action?","Moderate; consider CBT and pharmacotherapy."],["PHQ-9 of 17?","Moderately severe; start pharmacotherapy and CBT immediately."],["PHQ-9 of 3?","No depression; no treatment."],["GAD-7 of 8 by the table?","Mild; watchful waiting, repeat at follow-up."],["What does CAGE stand for?","Cut down, Annoyed, Guilty, Eye-opener."],["CAGE score that raises high suspicion?","2-3 (4 is virtually diagnostic)."],["AUDIT score suggesting addiction?","20 or more."],["Which tool screens for drug use?","DAST-10."],["How do you tell normal stress from a disorder?","Duration, plus distress or interference with work, self-care, relationships or school."],["Duration for major depressive disorder?","2 weeks of sustained symptoms."],["Usual duration for an anxiety disorder?","6 months."],["Is grief after a death a mental disorder?","No; an expectable, culturally approved response is not a disorder."]]},

{id:"w5-sdoh", title:"Social Determinants of Health and Health Equity", who:"Shehzad Ali", y:2, mins:9,
big:"Most of what makes people healthy or sick happens outside the clinic, in income, education, work and housing; these conditions are unfairly distributed, and the health system can either narrow or widen the resulting gaps.",
los:["Understand the relationship between social determinants and health experiences and inequities, and the role of health system","Understand the concepts of inequality and inequity, and the relationship between social determinants and lifetime health experiences","Recognize barriers to healthy behaviours","Recognize the role of health system in exacerbating or mitigating health inequities, and the role of health care policy to address these barriers"],
secs:[
{t:"What social determinants are", lo:[1,3], y:"H", h:`
<p class="why">You need the definition and the rough share health care plays to argue why a doctor screens for poverty.</p>
<p><b>Social determinants of health (SDH)</b> are <span class="k">the conditions in which people are born, grow, work, live and age</span>, and the wider forces that shape them: economic and social policies, social norms and political systems.</p>
<table class="tbl"><tr><th>Contribution to health (slide 2)</th><th>Share</th></tr>
<tr><td>Socioeconomic factors (education, work, family, income, community)</td><td><span class="k">40%</span></td></tr>
<tr><td>Health behaviours (tobacco, diet, exercise, alcohol, sexual activity)</td><td>30%</td></tr>
<tr><td>Health care</td><td><span class="k">20%</span></td></tr>
<tr><td>Physical environment</td><td>10%</td></tr></table>
<p>Health behaviours are themselves shaped by social conditions, which is why they are <b>barriers</b> as much as choices.</p>
<p>The unequal spread of health is "a toxic combination of poor social policies and programs, unfair economic arrangements, and bad politics."</p>
<p class="small">Module 13 shows a different split (your life 50%, health care 25%, biology 15%, environment 10%). Both make the same point: health care is the minority share.</p>
`},
{t:"Inequality in Canadian health", lo:[1,2], y:"M", h:`
<p class="why">The numbers make the gradient concrete; expect "which group" or "how big" recall.</p>
<ul><li><b>Health-adjusted life expectancy at birth</b> (Canada, 2000-2011): poorest fifth <b>50.2</b> years vs richest fifth <b>61.4</b> years, a gap of about <span class="k">11 healthy years</span>.</li>
<li>Areas with many vs few Indigenous residents differ by up to <b>12 healthy years</b>.</li>
<li>The income gap in fair or poor self-rated mental health grew from 4× (2003) to 5× (2013); equal rates would mean about 1 million fewer Canadians with fair or poor mental health.</li>
<li>Health disparities cost Canada about <b>$6.2 billion</b>.</li>
<li><b>COVID-19</b> was an "inequality virus", not a great leveller: mostly Black US counties had about 6 times the death risk. Drivers: more chronic disease, crowded multigenerational homes, only the better-off could work from home, insecure jobs (e.g. meat plants), unequal testing.</li></ul>
<p class="small">The life expectancy slide credits "CIHR"; the data source is most likely CIHI (Canadian Institute for Health Information).</p>
`},
{t:"Equality, equity and the two kinds of equity", lo:[2], y:"H", h:`
<p class="why">The difference between inequality and inequity is an objective and a likely definition question.</p>
<ul><li><b>Inequality</b> = a difference in health. <b>Inequity</b> = a difference that is <span class="k">unfair and avoidable</span>, rooted in social conditions.</li>
<li><b>Equality</b> gives everyone the same box; <b>equity</b> gives each person what they need to see over the fence; reality often gives most to those who need least.</li></ul>
<div class="cmp"><div><h5>Horizontal equity</h5><p><span class="k">Equal treatment of equals</span>: two people with the same need get the same care.</p></div><div><h5>Vertical equity</h5><p><span class="k">Unequal treatment of unequals</span>: people with greater need get more.</p></div></div>
`},
{t:"Where the health system widens the gap", lo:[1,4], y:"H", h:`
<p class="why">The health system is not neutral: at each step of the patient pathway it can add to inequity or reduce it.</p>
<table class="tbl"><tr><th>Stage</th><th>Inequality to look for</th></tr>
<tr><td>Home → primary care</td><td>1. Primary care supply; 2. primary care quality</td></tr>
<tr><td>Primary care → hospital</td><td>3. Hospital waiting time</td></tr>
<tr><td>Hospital ↔ home</td><td>4. Preventable hospitalisation; 5. repeat hospitalisation</td></tr>
<tr><td>Hospital → death</td><td>6. Dying in hospital</td></tr>
<tr><td>Home → death</td><td>7. <span class="k">Amenable mortality</span> (deaths that timely care should prevent)</td></tr></table>
<ul><li>In Canada, the poorest fifth compared with the richest get <b>less cancer screening, fewer specialist visits, longer waits, more emergency admissions and more avoidable deaths</b>.</li>
<li>Canada ranked third from the bottom of 12 countries on equity in a Commonwealth comparison.</li>
<li>Ontario amenable mortality by deprivation (Cookson 2017): the most deprived tenth fell from about 170 to 142 per 100,000, the least deprived from about 82 to 61. <span class="k">Both improved, but the gap persisted.</span></li></ul>
<p>"Of all the forms of inequality, injustice in health care is the most shocking and inhumane." (Martin Luther King Jr.)</p>
<p class="small">Slide 17's sentence about Canada's ranking is garbled in the original; the gist is that Canada does poorly on equity of care by income.</p>
`}],
rr:["SDH: conditions in which people are born, grow, work, live and age, plus the policies and systems shaping them.","Slide 2 split: socioeconomic 40%, behaviours 30%, health care 20%, environment 10%.","Healthy life expectancy: poorest fifth 50.2 vs richest 61.4 years (≈11-year gap); up to 12 years by Indigenous population share.","Income gap in poor mental health grew 4× to 5× (2003-2013); disparities cost Canada $6.2 billion.","COVID-19 was an 'inequality virus' (6× mortality in Black US counties).","Inequality = difference; inequity = unfair, avoidable difference.","Horizontal equity: equal treatment of equals. Vertical equity: unequal treatment of unequals.","Patient pathway: 7 points of inequality from primary care supply to amenable mortality.","Poorest Canadians: less screening, fewer specialists, longer waits, more emergency admissions, more avoidable deaths.","Ontario amenable mortality fell in all groups but the deprivation gap persisted."],
cards:[["Define social determinants of health.","The conditions in which people are born, grow, work, live and age, and the wider forces (policies, norms, political systems) that shape them."],["Share of health from socioeconomic factors (slide 2)?","About 40%."],["Share of health from health care (slide 2)?","About 20%."],["Healthy life expectancy gap between poorest and richest fifths in Canada?","About 11 years (50.2 vs 61.4)."],["Gap linked to Indigenous population share of an area?","Up to 12 healthy years."],["How did the income gap in poor mental health change from 2003 to 2013?","Widened from 4-fold to 5-fold."],["Estimated cost of health disparities in Canada?","$6.2 billion."],["Why was COVID-19 called an 'inequality virus'?","It hit poorer and racialised groups harder (e.g. 6× mortality in Black US counties)."],["Inequality vs inequity?","Inequality is any difference; inequity is a difference that is unfair and avoidable."],["Define horizontal equity.","Equal treatment of equals (same need, same care)."],["Define vertical equity.","Unequal treatment of unequals (greater need, more care)."],["Name four points on the patient pathway where inequality appears.","Any four: primary care supply, primary care quality, hospital waits, preventable hospitalisation, repeat hospitalisation, dying in hospital, amenable mortality."],["What is amenable mortality?","Deaths that timely, effective health care should have prevented."],["How do the poorest Canadians fare in health care use?","Less screening, fewer specialist visits, longer waits, more emergency admissions, more avoidable deaths."],["What did Ontario amenable mortality data show over time?","All groups improved, but the gap between most and least deprived persisted."],["Why are health behaviours not purely personal choices?","They are shaped by social conditions, which act as barriers to healthy behaviour."]]},

{id:"w5-prevention", title:"Adult Screening and Preventative Care Principles", who:"Shehzad Ali, Jessica Howard", y:2, mins:11,
big:"Screening finds risk or early disease in people who feel well, but it only helps if it changes management at a cost worth paying; and because poverty is itself a risk factor, screen everyone for it and help them claim the income supports they are owed.",
los:["Understand the relationship between social determinants and health experiences and inequities, and the role of the health system","Understand the concepts of inequality and inequity, and the relationship between social determinants and lifetime health experiences","Recognize barriers to health behaviours","Recognize the role of the health system in exacerbating or mitigating health inequities, and the role of health care policy to address these barriers","Demonstrate awareness, understanding and respect for different cultures; and how peoples of these diverse cultures and belief systems perceive health promotion, disease prevention and health surveillance","Outline different perspectives of patients regarding health promotion, disease prevention and health surveillance"],
secs:[
{t:"Screening: definition and barriers", lo:[3,5,6], y:"H", h:`
<p class="why">The definition is examinable, and the barriers explain why the people who most need screening get it least.</p>
<p><b>Screening</b> = using <span class="k">simple tests across an apparently healthy population to find risk factors or early disease before symptoms</span>.</p>
<ul><li>Campaigns help: Hypertension Canada's "What's your number?" urged people to know their BP.</li>
<li>Barriers sit in the social determinants (module 13's split: your life 50%, health care 25%, biology 15%, environment 10%): income, education, employment, housing, food security, social exclusion, race, Indigenous status, gender, disability.</li>
<li>Patients see prevention differently depending on culture, beliefs and circumstances; ask, don't assume.</li></ul>
<div class="box"><b>To overcome barriers:</b> <span class="k">discuss screening at every encounter</span>, and <span class="k">bring screening to the people</span> (community settings) rather than waiting for them to come.</div>
`},
{t:"Why, who, how and when to screen", lo:[4,6], y:"M", h:`
<p class="why">These four questions are the economist's checklist for any screening programme, and the post-natal depression tree shows the logic.</p>
<ul><li><b>Why:</b> does screening <span class="k">change management</span>, or only give information? Is the extra benefit worth the cost?</li>
<li><b>Who:</b> the general population, higher-risk subgroups, or subgroups that gain most clinically.</li>
<li><b>How:</b> <b>sequential screening</b>: a cheap simple test first, then more expensive, accurate or invasive tests for fewer people.</li>
<li><b>When:</b> at what age and interval.</li></ul>
<div class="case"><b>Post-natal depression</b> (Littlewood, Ali 2018): two Whooley questions first, then the EPDS or PHQ-9 for those who screen positive. A depressed woman is a true positive only if both are positive; missing either step makes a false negative. A well woman positive on both is a false positive.</div>
<p>False negatives may recover by themselves, or stay depressed until the GP picks it up later.</p>
`},
{t:"Value for money and the cost-effectiveness plane", lo:[4], y:"M", h:`
<p class="why">Whether to screen everyone or target groups is a value-for-money question; the plane is how decisions are framed.</p>
<p><b>Consequences of screening:</b> false positives (unneeded treatment), false negatives (missed, may need heavier treatment later), side effects of treatment, and <b>future events prevented</b> (e.g. diabetes screening reduces later MI). Cost = screening plus the care that follows. Models combine test accuracy, uptake, costs and consequences.</p>
<table class="tbl"><tr><th>Quadrant (vs current care)</th><th>Verdict</th></tr>
<tr><td>I. More costly, more effective</td><td>Need a decision rule (is the gain worth the price?)</td></tr>
<tr><td>II. Less costly, more effective</td><td><span class="k">Clear winner</span></td></tr>
<tr><td>III. Less costly, less effective</td><td>Need a decision rule</td></tr>
<tr><td>IV. More costly, less effective</td><td><span class="k">Reject</span></td></tr></table>
`},
{t:"Poverty: screen, treat as a risk factor, intervene", lo:[1,3,4], y:"H", h:`
<p class="why">The Ontario poverty tool turns social determinants into three things you can do in clinic.</p>
<ol class="steps"><li><b>Screen everyone:</b> <i>"Do you ever have difficulty making ends meet at the end of the month?"</i> (<span class="k">sensitivity 98%, specificity 40%</span>). About 20% of Ontario families live in poverty.</li>
<li><b>Treat poverty as a risk factor.</b> Highest-risk groups: new immigrants, women, Indigenous peoples, LGBTQ+. Poverty raises diabetes (10% vs 5% in men; 8% vs 3% in women), lung, oral and cervical cancer, chronic disease (hypertension, arthritis, COPD, asthma, multimorbidity), circulatory disease (17% higher) and depression (58% higher); toxic stress in children carries into adult life. <span class="k">It raises pretest probability</span>: consider diabetes screening in a healthy 35-year-old living in poverty, and weigh chest pain more heavily.</li>
<li><b>Intervene:</b> <i>"Have you filled out and sent in your tax forms?"</i> Filing taxes unlocks benefits (GST/HST credit, child benefits, working income benefit, property tax credits, Trillium drug coverage). Free community tax clinics exist, and people without official residency can still file. Ask, educate, then intervene and connect (Canada Benefits, 2-1-1).</li></ol>
<table class="tbl"><tr><th>Group</th><th>Benefits to ask about</th></tr>
<tr><td>Seniors</td><td>OAS and GIS (at least $1,200 a month)</td></tr>
<tr><td>Families</td><td>Canada Child Benefit (up to $6,400/yr per child under 6; $5,400 ages 6-17)</td></tr>
<tr><td>Indigenous peoples</td><td>Non-Insured Health Benefits (NIHB)</td></tr>
<tr><td>Social assistance</td><td>Special Necessities and Special Diet allowances</td></tr>
<tr><td>Disability</td><td>ODSP, CPP-Disability, EI Sickness, Disability Tax Credit (form T2201; also unlocks RDSP grants), WSIB</td></tr></table>
<p>If benefits are denied, refer to a legal clinic. "It is <b>not</b> our role to serve as the gatekeepers for income security."</p>
`}],
rr:["Screening: simple tests across an apparently healthy population to find risk or early disease before symptoms.","Overcome barriers: discuss screening at every encounter and bring it to the people.","Why/who/how/when: does it change management, which group, sequential testing, what interval.","Sequential screening: cheap simple test first, costlier accurate test for fewer people (Whooley then EPDS/PHQ-9).","Consequences: false positives, false negatives, treatment side effects, future events prevented.","Cost-effectiveness plane: II (cheaper, better) = clear winner; IV (dearer, worse) = reject; I and III need a decision rule.","Poverty screen: 'difficulty making ends meet at the end of the month?' sensitivity 98%, specificity 40%.","Poverty is a risk factor: more diabetes, cancers, chronic and circulatory disease, depression; raises pretest probability.","Intervene: ask about tax filing; filing unlocks benefits; free tax clinics; 2-1-1.","Benefits: OAS/GIS, Canada Child Benefit, NIHB, ODSP, CPP-D, Disability Tax Credit; doctors are not gatekeepers of income support."],
cards:[["Define screening.","Use of simple tests across an apparently healthy population to identify risk factors or early disease before symptoms."],["Name the Hypertension Canada screening campaign.","'What's your number?'"],["Two ways to overcome barriers to screening?","Discuss screening at every encounter; bring screening to the people."],["Module 13 split of what makes Canadians sick?","Your life (social factors) 50%, health care 25%, biology 15%, environment 10%."],["Key 'why' question before screening?","Will it change management, or only give information, and is the benefit worth the cost?"],["What is sequential screening?","A cheap simple test for everyone, then more expensive, accurate or invasive tests for the fewer who screen positive."],["In post-natal depression screening, what is the first step?","The two Whooley questions, followed by EPDS or PHQ-9 if positive."],["A depressed woman negative on the Whooley questions counts as?","A false negative."],["Four consequences to count in a screening evaluation?","False positives, false negatives, adverse effects of treatment, future events prevented."],["Cost-effectiveness quadrant: less costly, more effective?","II: clear winner."],["Quadrant: more costly, less effective?","IV: reject."],["Quadrant: more costly, more effective?","I: need a decision rule."],["Poverty screening question and its accuracy?","'Do you ever have difficulty making ends meet at the end of the month?' Sensitivity 98%, specificity 40%."],["Highest-risk groups for poverty in Ontario?","New immigrants, women, Indigenous peoples, LGBTQ+."],["How much higher is depression with poverty?","58% higher."],["Why consider diabetes screening in a healthy 35-year-old in poverty?","Poverty is a risk factor that raises pretest probability."],["Step 3 intervention question?","'Have you filled out and sent in your tax forms?'"],["Why does tax filing matter?","It unlocks income benefits (GST/HST credit, child benefits, working income benefit, property tax credits, Trillium)."],["Can people without official residency file taxes?","Yes."],["Benefits for low-income seniors?","OAS and GIS."],["Which form applies for the Disability Tax Credit?","T2201 (it also unlocks RDSP grants)."],["What if a patient's benefit application is denied?","Refer to a legal clinic."],["What is the doctor's role in income security per the tool?","Help patients access it; not to act as gatekeepers."]]}
]},
{name:"4 · Lab tests: performance, stewardship and results", lectures:[
{id:"w5-labmed", title:"Introduction to Laboratory Medicine", who:"Michael Knauer", y:3, mins:14,
big:"A lab result is only as good as the sample, the test's accuracy and the population it is applied to: most errors happen before the analyser, the same test's predictive value swings with prevalence, and a 'normal' range is just the middle 95% of healthy people.",
los:["Explain the proper pre-analytical process to reduce errors","Define lab test performance issues (e.g. accuracy, precision, predictive value, sensitivity, specificity)","Discuss what are reference intervals","Review how reference intervals are generated","Discuss limitations of reference intervals","Discuss why reference intervals might be different","Determine if reference intervals are appropriate","Describe the utility of lab tests","Define a Screening test","Outline the principles of a Screening Test"],
secs:[
{t:"Specimens, tubes and pre-analytical error", lo:[1], y:"H", h:`
<p class="why">Over two thirds of lab errors happen before the sample reaches the analyser, so the person drawing the blood matters as much as the machine.</p>
<p><b>Laboratory medicine</b> uses tests on body samples to diagnose, screen and monitor; <b>clinical biochemistry</b> is the chemistry part of it. Common specimens are blood and urine; others include CSF, joint fluid, sweat, saliva, hair, feces, marrow and tissue.</p>
<table class="tbl"><tr><th>Tube</th><th>Gives</th><th>Notes</th></tr>
<tr><td>Red (plain) / gold (SST, gel)</td><td>Serum</td><td>No anticoagulant; clot about 30 min, then spin</td></tr>
<tr><td>Green (lithium heparin)</td><td>Plasma</td><td>No clotting wait: faster, smaller volume</td></tr>
<tr><td>Lavender (EDTA)</td><td>Whole blood</td><td>Preserves cells: <span class="k">CBC</span>, HbA1c. <span class="k">Not for Ca, Mg</span> or enzymes needing metal cofactors (EDTA binds them)</td></tr>
<tr><td>Light blue (citrate)</td><td>Plasma</td><td>Coagulation: PT, APTT, D-dimer; <span class="k">drawn first</span></td></tr>
<tr><td>Grey (fluoride)</td><td>Plasma</td><td>Glucose, lactate; drawn last</td></tr></table>
<p><b>Order of draw:</b> light blue → red → gold → royal blue → green → light green → royal blue EDTA → lavender → grey. Wrong order carries additive from one tube into the next.</p>
<div class="warn"><b>Pre-analytical errors (<span class="k">&gt;66% of all lab errors</span>):</b> wrong sample type, wrong order of draw, under-filled tubes, poor mixing, hemolysis, wrong temperature or storage, delayed transport, delayed processing.</div>
<p>Urine can be random or timed (24 h). CSF, chest fluid and biopsies are collected by a physician.</p>
`},
{t:"Accuracy, precision, sensitivity and specificity", lo:[2], y:"H", h:`
<p class="why">These definitions and the 2×2 table are the most testable content in the lecture.</p>
<div class="cmp"><div><h5>Accuracy</h5><p>How close a result is to the <span class="k">true value</span>.</p></div><div><h5>Precision</h5><p>How close repeated results are <span class="k">to each other</span> (spread).</p></div></div>
<table class="tbl"><tr><th></th><th>Disease present</th><th>Disease absent</th></tr>
<tr><td><b>Test positive</b></td><td>TP</td><td>FP</td></tr>
<tr><td><b>Test negative</b></td><td>FN</td><td>TN</td></tr></table>
<ul><li><span class="k">Sensitivity = TP/(TP+FN)</span>: of people with the disease, the share who test positive.</li>
<li><span class="k">Specificity = TN/(TN+FP)</span>: of people without it, the share who test negative.</li>
<li><span class="k">PPV = TP/(TP+FP)</span>; <span class="k">NPV = TN/(TN+FN)</span>.</li></ul>
<p>Sick and healthy results overlap, so both depend on the <b>decision threshold</b>. Moving the cut-off lower catches more disease (sensitivity ↑) but flags more healthy people (specificity ↓). A low <b>exclusion limit</b> rules disease out; a high <b>confirmation limit</b> rules it in.</p>
`},
{t:"Prevalence and predictive value", lo:[2,10], y:"H", h:`
<p class="why">The same test can be excellent in a clinic and nearly useless in mass screening, purely because of prevalence.</p>
<p>Sensitivity and specificity belong to the test; <b>predictive values depend on prevalence</b>.</p>
<table class="tbl"><tr><th>Test 95% sens, 95% spec</th><th>TP</th><th>FN</th><th>FP</th><th>TN</th><th>PPV</th></tr>
<tr><td>Prevalence 1% (n=10,000)</td><td>95</td><td>5</td><td>495</td><td>9,405</td><td><span class="k">16%</span></td></tr>
<tr><td>Prevalence 30% (n=1,000)</td><td>285</td><td>15</td><td>35</td><td>665</td><td><span class="k">89%</span></td></tr></table>
<p>CK-MB example (90% sensitive and specific): PPV 32% at 5% prevalence, 90% at 50%.</p>
<div class="box"><span class="k">Low prevalence → low PPV</span>: most positives are false. That is why screening tests need confirming.</div>
`},
{t:"ROC curves", lo:[2], y:"H", h:`
<p class="why">ROC curves let you compare tests across every possible cut-off at once.</p>
<ul><li>The <b>receiver operating characteristic (ROC) curve</b> (from WWII radar) plots <span class="k">sensitivity against 1 − specificity</span> for every threshold.</li>
<li>The diagonal line is a useless test; a curve hugging the top-left corner is a near-perfect one.</li>
<li><span class="k">Area under the curve (AUC)</span> summarises it: 0.5 useless, 1.0 perfect.</li></ul>
<p>Slide example for MI: <b>cTnI 0.94</b> &gt; CK-MB 0.86 &gt; myoglobin 0.77 &gt; CK 0.75. Troponin I was the best test.</p>
`},
{t:"Reference intervals", lo:[3,4,5,6,7], y:"H", h:`
<p class="why">Five objectives cover reference intervals; the key insight is that "abnormal" partly means "unusual for this population".</p>
<ul><li>A <b>reference interval (RI)</b> is the <span class="k">central 95% of results from a healthy reference population</span>. "Reference range" is the older term.</li>
<li>So <span class="k">5% of healthy people fall outside it</span> (2.5% at each end).</li>
<li><b>Establishing</b> an RI needs <span class="k">at least 120 people per group</span> (partition by sex, age), checking the shape of the distribution and outliers. <b>Verifying</b> an existing RI needs about 20 per group.</li>
<li>Labs must report RIs that fit their population and review them when methods change.</li></ul>
<p><b>Limitations and why RIs differ:</b> age, sex or gender identity, ethnicity; time of sampling; sample type; different methods between labs; the 5% excluded; errors. Most RIs come from adults aged 18-65, so <span class="k">children, older adults, pregnant and transgender people</span> are hard to fit. Creatinine, for example, rises through childhood and then splits by sex.</p>
<div class="case">A sample chemistry panel: creatinine 120 (RI 62-120) sits at the top edge; bilirubin 64 (RI 3.4-17.1) and ALT 50 (RI &lt;41) are flagged high; glucose 5.6 needs to be read against random (3.4-11) or fasting (3.9-6.1) limits.</div>
`},
{t:"Uses of lab tests and screening tests", lo:[8,9,10], y:"H", h:`
<p class="why">Screening has different rules from diagnosis: you want to miss nothing first, then confirm.</p>
<ul><li>Lab tests are used for <b>screening</b> (lipids and diabetes for CV risk; newborn screening), <b>diagnosis</b> (HbA1c, glucose) and <b>monitoring</b>.</li>
<li>A <b>screening test</b> is done in an <span class="k">asymptomatic population</span>, at routine intervals set by risk and age, sometimes population-wide, for <b>early detection</b>.</li>
<li><span class="k">Screen with a very sensitive test; diagnose with a very specific one.</span> Lowering the cut-off raises sensitivity and lowers specificity.</li></ul>
<p>HbA1c 6.0-6.4% = prediabetes; ≥6.5% = diabetes.</p>
<p>For a well adult: metabolic panel (electrolytes, glucose, HbA1c, lipids), organ function (liver, kidney), maybe endocrine, and CBC. Coagulation tests are unlikely; microbiology and pathology are not part of screening.</p>
<p class="small">The slide writes "&gt;6.5%" for diabetes; the Diabetes Canada cut-off (modules 6 and 11) is ≥6.5%.</p>
`}],
rr:["Pre-analytical errors are >66% of lab errors: wrong tube, order of draw, under-filling, mixing, hemolysis, storage, transport delay.","Serum = clotted (red, gold); plasma = anticoagulated (green heparin, blue citrate); lavender EDTA for CBC, not Ca or Mg.","Order of draw starts light blue (citrate) and ends grey (fluoride: glucose, lactate).","Accuracy = closeness to truth; precision = closeness of repeats.","Sensitivity TP/(TP+FN); specificity TN/(TN+FP); PPV TP/(TP+FP); NPV TN/(TN+FN).","Lower cut-off: sensitivity up, specificity down.","At 95/95, PPV is 16% at 1% prevalence but 89% at 30%.","ROC: sensitivity vs 1 − specificity; AUC 0.5 useless, 1 perfect; troponin I best for MI.","Reference interval = central 95% of healthy people; 5% of the healthy fall outside; ≥120 per partition to establish, ~20 to verify.","Screen with a sensitive test, diagnose with a specific one; screening is for asymptomatic people at routine intervals."],
cards:[["What proportion of lab errors are pre-analytical?","More than two thirds (>66%)."],["Name five pre-analytical errors.","Any five: wrong sample type, wrong order of draw, under-filled tube, poor mixing, hemolysis, wrong storage temperature, delayed transport, delayed processing."],["Serum vs plasma?","Serum is the fluid after clotting (no anticoagulant); plasma is from anticoagulated blood."],["Which tube for a CBC?","Lavender (EDTA)."],["Why not measure calcium from an EDTA tube?","EDTA binds divalent cations like Ca and Mg."],["Advantage of a heparin (green) tube?","No clotting wait: faster, needs less volume."],["Which tube is drawn first and what is it for?","Light blue (citrate) for coagulation tests (PT, APTT, D-dimer)."],["Which tube for glucose and lactate?","Grey (sodium fluoride)."],["Define accuracy.","How closely a result matches the true value."],["Define precision.","How closely repeated results agree with each other."],["Formula for sensitivity?","TP/(TP+FN)."],["Formula for specificity?","TN/(TN+FP)."],["Formula for PPV?","TP/(TP+FP)."],["Formula for NPV?","TN/(TN+FN)."],["Effect of lowering the decision threshold?","Sensitivity rises, specificity falls."],["What does an exclusion limit do?","A low cut-off with high sensitivity, used to rule disease out."],["Test 95% sensitive and specific at 1% prevalence: PPV?","About 16% (95 TP vs 495 FP)."],["Same test at 30% prevalence: PPV?","About 89%."],["Do sensitivity and specificity change with prevalence?","No; predictive values do."],["What does a ROC curve plot?","Sensitivity against 1 − specificity across all thresholds."],["Which marker had the highest AUC for MI on the slide?","Cardiac troponin I (0.94)."],["Define reference interval.","The central 95% of results from a healthy reference population."],["What share of healthy people fall outside a reference interval?","5% (2.5% each side)."],["How many people per partition to establish an RI?","At least 120 (about 20 to verify one)."],["Which populations are hard to cover with standard RIs?","Children, older adults, pregnant and transgender people (most RIs come from adults 18-65)."],["Give four reasons reference intervals differ between labs or people.","Any four: age, sex or gender identity, ethnicity, sampling time, sample type, different methods."],["Define a screening test.","A test in an asymptomatic population, at routine intervals by risk and age, for early detection."],["Sensitive or specific test for screening?","Very sensitive to screen; very specific to diagnose."],["Three uses of lab tests?","Screening, diagnosis, monitoring."]]},

{id:"w5-wisely", title:"Diagnostics and Choosing Wisely", who:"Ivan Stevic", y:2, mins:10,
big:"Unnecessary tests and treatments harm patients and waste resources; Choosing Wisely is a clinician-led, evidence-based campaign to do less of what doesn't help, not a way of rationing care.",
los:["Explain the background of Choosing Wisely","Review what effects unnecessary testing and treatment may have on patients and health care","Discuss how one could approach Choosing Wisely in their institution"],
secs:[
{t:"What Choosing Wisely is and why", lo:[1], y:"H", h:`
<p class="why">You will meet Choosing Wisely recommendations throughout training; know what it is and what it isn't.</p>
<ul><li><b>What:</b> a national, patient-centred, multidisciplinary voice for reducing unnecessary tests and treatments.</li>
<li><b>Why:</b> to prevent <span class="k">patient harm</span> and to <span class="k">steward resources</span>.</li>
<li>Choosing Wisely <span class="k">is not rationing</span>: it removes care that does not help.</li></ul>
<p>Context (CIHI 2017): Canada spent $264.4 billion on health, $7,068 per person, 11.6% of GDP.</p>
`},
{t:"Overuse, underuse and the cost of testing", lo:[2], y:"H", h:`
<p class="why">These examples are the "effects of unnecessary testing" the objectives ask about.</p>
<p><b>CIHI on unnecessary care:</b> over 1 million potentially unnecessary tests and treatments a year, for example:</p>
<ul><li>30% of low-back-pain imaging (Alberta)</li><li>1 in 10 seniors regularly on a benzodiazepine</li><li>18-35% of pre-op tests for low-risk procedures</li><li>30% of head CTs for minor head trauma</li><li>22% of average-risk women aged 40-49 had a screening mammogram</li><li>23% of Ontario inpatients with delirium had a head CT</li></ul>
<div class="cmp"><div><h5>Overuse</h5><ul><li>Tests not indicated at all: RBC folate, vitamin D, D-dimer, FOBT, routine pre-op bloodwork</li><li>Repeating too often: HbA1c, lipids, daily bloodwork in stable patients</li></ul></div><div><h5>Underuse</h5><ul><li>D-dimer not used when it could replace imaging for suspected VTE</li></ul></div></div>
<ul><li>Primary care has by far the largest lab spending. The more tests on a requisition, the lower the yield: about 25% abnormal with 1 test vs about 7% with 9 or more.</li>
<li><span class="k">PPV falls as pretest probability falls</span>: about 6% at 1% pretest probability vs 41% at 10%.</li></ul>
`},
{t:"Cascades and blood loss in hospital", lo:[2], y:"M", h:`
<p class="why">One unnecessary test can trigger a chain of others; daily bloodwork can literally make inpatients anemic.</p>
<p><b>Cascades</b> after incidental findings (survey of 371 physicians): the first test was appropriate only about 66% of the time, and most physicians had seen cascades cause <span class="k">harm to patients</span> (physical, emotional, financial) or to themselves (time, frustration).</p>
<p><b>"Pause the Draw" and LHSC numbers:</b></p>
<ul><li>An average general medicine patient gives about <b>7 mL a day</b> (toolkit) to 15 mL a day (LHSC) for routine bloodwork.</li>
<li>In one year, 530 L of blood was taken from general medicine patients for routine daily labs: the total blood volume of about 100 people.</li>
<li>Drawing a total of <span class="k">50 mL raises the risk of moderate to severe hospital-acquired anemia by 20%</span>; that is less than 4 days of routine testing.</li>
<li>Routine daily labs on LHSC general medicine cost about <b>$700,000 a year</b>; the top five are CBC, electrolytes, urea, creatinine and INR/PTT.</li>
<li>Studies cutting blood tests by over 40% found <span class="k">no harm</span> to mortality, length of stay or readmission.</li>
<li>Halving routine orders after day 4 means less anemia, fewer wrong-blood-in-tube errors, redraws and needle-stick infections, a better patient experience, and 120,000 mL less blood drawn a year.</li></ul>
<p class="small">The toolkit infographic also says the service collects 36 blood volumes a year, which does not match its own 530 L (about 100 people) figure.</p>
<p>One person can make a difference.</p>
`},
{t:"Why overuse happens and how to change it", lo:[3], y:"H", h:`
<p class="why">The last objective asks how you would bring Choosing Wisely into your own institution.</p>
<table class="tbl"><tr><th>Source</th><th>Drivers of overuse</th></tr>
<tr><td>Health systems</td><td>Revenue, fee for service, incentives</td></tr>
<tr><td>Labs</td><td>Weak quality management, limited resources or expertise</td></tr>
<tr><td>Physicians</td><td>Habit and culture, fear of malpractice, limited knowledge of tests</td></tr>
<tr><td>Patients</td><td>"More is better", wellness trends, Dr. Google, pressure on doctors</td></tr></table>
<p>Also resource availability and working in silos.</p>
<p><b>How:</b> 348 Canadian recommendations and toolkits, e.g. <i>Less Sedatives for Your Older Relatives</i> (44% fewer benzodiazepines), <i>Lose the Tube</i> (50% fewer urinary catheters), <i>Why Give Two When One Will Do</i> (31% fewer transfusions), <i>Drop the Pre-op</i> (30-40% fewer pre-op tests).</p>
<div class="box"><b>Six principles:</b> <span class="k">clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported</span>. Slogan: "More is not always better."</div>
`}],
rr:["Choosing Wisely: national, patient-centred, multidisciplinary; aims to prevent harm and steward resources; it is not rationing.","Canada 2017: $264.4 billion, $7,068 per person, 11.6% of GDP.","CIHI: >1 million unnecessary tests/treatments yearly (back imaging, benzodiazepines in seniors, pre-op tests, head CTs).","Overuse: tests not indicated (vitamin D, RBC folate, pre-op bloodwork) or repeated too often (HbA1c, lipids, daily labs).","Underuse: D-dimer instead of imaging for VTE.","More tests per requisition = lower abnormal yield (25% for 1 test vs 7% for 9+).","PPV falls with pretest probability (6% at 1%; 41% at 10%).","Cascades from incidental findings often harm patients and physicians.","50 mL drawn (under 4 days of routine labs) raises hospital-acquired anemia risk 20%; >40% cuts in routine labs caused no harm.","Six principles: clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported."],
cards:[["Two reasons for Choosing Wisely?","Preventing patient harm and stewarding resources."],["Is Choosing Wisely rationing?","No; it removes care that does not help patients."],["Canada's health spending per person in 2017?","$7,068 (11.6% of GDP)."],["Give three CIHI examples of unnecessary care.","Any three: low-back-pain imaging, benzodiazepines in seniors, pre-op tests for low-risk surgery, head CT for minor trauma, mammograms in average-risk women 40-49, head CT in delirium."],["Two kinds of overuse?","Testing when not indicated, and repeating tests too often."],["Example of underuse in the lecture?","Not using D-dimer (instead of imaging) for suspected VTE."],["How does the number of tests per requisition affect yield?","More tests, lower abnormal rate (about 25% with 1 test vs 7% with 9 or more)."],["PPV at 1% vs 10% pretest probability?","About 6% vs 41%."],["What is a testing cascade?","A chain of further tests and treatments triggered by an initial (often incidental) finding."],["Who can be harmed by cascades?","Patients (physical, emotional, financial) and physicians (time, frustration)."],["Daily blood loss to routine tests for a general medicine inpatient?","About 7 mL (toolkit) to 15 mL (LHSC) a day."],["Effect of drawing 50 mL of blood over an admission?","Raises the risk of moderate to severe hospital-acquired anemia by 20% (under 4 days of routine testing)."],["Five most common routine inpatient labs?","CBC, electrolytes, urea, creatinine, INR/PTT."],["Did reducing routine labs by >40% cause harm?","No change in mortality, length of stay or readmission."],["Name four drivers of overuse.","Any four: fee for service, incentives, habit, malpractice fear, lack of test knowledge, patient demand, Dr. Google, silos."],["Name two Choosing Wisely toolkits.","Any two: Less Sedatives for Your Older Relatives, Lose the Tube, Why Give Two When One Will Do, Drop the Pre-op."],["Six principles for Choosing Wisely in an institution?","Clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported."],["Choosing Wisely slogan?","More is not always better."]]},

{id:"w5-results", title:"Approach to Abnormal Tests: Clinical", who:"Jessica Howard", y:2, mins:6,
big:"Before a test the patient must give informed consent; afterwards the result belongs to the patient and stays confidential; and abnormal results are shared with preparation, clear words and room for emotion.",
los:["Utilize an approach for informed consent, confidentiality and patients' understanding of investigation results","Explain the concepts of informed consent for an investigation using a template","Outline the principles of confidentiality including with whom investigation results may be shared","Facilitate your patient's understanding of investigation results"],
secs:[
{t:"Informed consent for an investigation", lo:[1,2], y:"H", h:`
<p class="why">Every test you order needs consent; the knowledge check asks what is essential.</p>
<p>Before more tests for Lincoln, he needs to understand <b>the good and the bad</b>: why the test, what it involves, the risks and benefits, and the alternatives (including not testing).</p>
<div class="box"><b>Essentials of valid consent:</b><ul><li>The patient has <span class="k">capacity</span> (assess it)</li><li>They are <span class="k">informed</span>, including material and special risks</li><li>Consent is <span class="k">voluntary</span></li></ul>A signed form is <b>not</b> essential; it only records the conversation.</div>
<p class="small">Much of this module is taught by video. The knowledge-check answers are not on the slides; the answers here follow standard Canadian teaching (consent in Ontario is based on capacity, with no fixed age).</p>
`},
{t:"Confidentiality: who can hear results", lo:[1,3], y:"H", h:`
<p class="why">Family members often ask for results; you need a clear default answer.</p>
<ul><li>Results belong to the patient. Share them <span class="k">only with the patient's consent</span> (or as the law requires), not with a spouse, ex-spouse or relative who asks.</li>
<li><b>Case:</b> Lincoln's ex-wife calls for his results. Answer: you cannot share them without his consent.</li>
<li><b>What if the patient is a minor?</b> In Ontario there is <span class="k">no set age of consent for health care</span>; it depends on <b>capacity</b>. A capable 15-year-old asking for oral contraception is entitled to confidentiality, so you cannot tell the parent without the teen's permission.</li></ul>
`},
{t:"Explaining results: ABCDE", lo:[1,4], y:"M", h:`
<p class="why">Breaking abnormal news well is a skill you will be assessed on in clinical skills.</p>
<table class="tbl"><tr><th>Letter</th><th>Step</th></tr>
<tr><td><b>A</b></td><td>Advance preparation: know the result and the plan</td></tr>
<tr><td><b>B</b></td><td>Build a therapeutic environment: privacy, time, support</td></tr>
<tr><td><b>C</b></td><td>Communicate well: plain words, check understanding</td></tr>
<tr><td><b>D</b></td><td>Deal with patient and family reactions</td></tr>
<tr><td><b>E</b></td><td>Encourage and validate emotions</td></tr></table>
<div class="case"><b>Home BP diary:</b> two months of readings around 150-160 / 90-93, above the 135/85 high-risk line. Explain what the numbers mean, what the risk is, and what happens next. A Framingham score can help show the patient his overall risk.</div>
<p>Summary: make sure the patient understands the test's risks and benefits, <span class="k">keep results confidential</span>, and discuss abnormal results <span class="k">clearly and considerately</span>.</p>
<p class="small">The BP diary slide names the patient "Peter", although the running case is Lincoln.</p>
`}],
rr:["Consent before any investigation: explain the good and the bad, risks, benefits, alternatives.","Valid consent needs capacity, information (including special risks) and voluntariness; a signed form is not essential.","Ontario has no fixed age of consent for treatment; it depends on capacity.","Results are confidential: share only with the patient's consent (not with an ex-spouse who asks).","A capable teen's request (e.g. contraception) stays confidential from parents.","ABCDE: Advance preparation, Build environment, Communicate well, Deal with reactions, Encourage and validate emotions.","Home BP 150-160/90-93 is above the 135/85 high-risk threshold.","Use a risk score (Framingham) to help the patient see overall risk."],
cards:[["What must a patient understand before a test?","Why it is done, what it involves, its risks and benefits ('the good and the bad'), and alternatives."],["Three essentials of valid consent?","Capacity, being informed (including special risks), voluntariness."],["Is a signed consent form essential?","No; it only documents the consent discussion."],["Is the legal age of consent 12 in Ontario?","False; there is no fixed age, it depends on capacity."],["Lincoln's ex-wife asks for his results. Can you tell her?","No, not without Lincoln's consent."],["A capable 15-year-old asks for the pill; her mother asks why she came. Can you say?","No; a capable minor's information is confidential."],["What does ABCDE stand for in sharing results?","Advance preparation, Build a therapeutic environment, Communicate well, Deal with reactions, Encourage and validate emotions."],["Home BP diary averages 155/92: how do you classify it?","Above the 135/85 high-risk threshold: elevated, needs discussion and follow-up."],["What tool can help show a patient overall CV risk?","A risk calculator such as the Framingham score."],["Three take-home points of the module?","Ensure the patient understands risks and benefits, maintain confidentiality, discuss abnormal results clearly and considerately."],["What decides whether a minor can consent in Ontario?","Their capacity to understand the decision, not their age."],["Who may you share a patient's results with?","The patient, and others only with the patient's consent or where the law requires."],["What does A in ABCDE involve?","Advance preparation: know the result, the plan and the setting before you meet the patient."],["What does E in ABCDE ask you to do?","Encourage and validate the patient's emotions."],["Why ask the patient to explain the result back?","To check understanding (part of communicating well)."]]},

{id:"w5-labresults", title:"Approach to Abnormal Tests: Lab", who:"Ola Ismail", y:2, mins:9,
big:"When a result doesn't fit, suspect the testing cycle before the patient: most errors are pre-analytical, so work through seven steps from confirming the discrepancy to calling the lab, and never diagnose from a single test.",
los:["Develop an approach to investigate discrepant laboratory results","Understand the impact of pre-analytical, analytical and post-analytical factors affecting test results","Understand the role of the laboratory in helping you understand results that don't fit with the clinical picture","Utilize the principles of laboratory stewardship to prepare for working in the health care system"],
secs:[
{t:"The brain-to-brain loop and where errors happen", lo:[2], y:"H", h:`
<p class="why">You can only hunt an error if you know every step where one can enter.</p>
<p>Labs are accredited (in Ontario by Accreditation Canada Diagnostics; elsewhere CAP or CLIA). About <span class="k">70% of medical decisions involve the lab</span>, and the WHO estimates 1 in 10 patients is harmed by unsafe care, over half preventably.</p>
<table class="tbl"><tr><th>Phase</th><th>Steps</th><th>Share of errors</th></tr>
<tr><td><b>Pre-analytical</b></td><td>Ordering, collection, identification, transport, preparation</td><td><span class="k">60-70%</span></td></tr>
<tr><td><b>Analytical</b></td><td>Analysis</td><td>5-15%</td></tr>
<tr><td><b>Post-analytical</b></td><td>Reporting, laboratorian's and physician's interpretation, action</td><td>15-25%</td></tr></table>
<p>A <b>lab error</b> is a defect anywhere in the cycle, from ordering the test to interpreting and acting on the result.</p>
`},
{t:"Step 1: is the result really discordant?", lo:[1], y:"M", h:`
<p class="why">Defining the problem tells you which phase to suspect.</p>
<p>A result can disagree with the <b>presentation</b>, with <b>previous results</b>, or with <b>other tests</b>. Ask: is it one result or several? Is it even the test that was ordered?</p>
<div class="case">A walk-in patient has HbA1c 6.7% but random glucose 3.3 mmol/L. Repeat: HbA1c 6.8%, random glucose 10.5. This turned out to be real (metabolic syndrome).</div>
<p><b>Diabetes Canada diagnosis:</b> <span class="k">FPG ≥7.0 mmol/L, 2-hour 75 g OGTT ≥11.1, or A1C ≥6.5%</span>.</p>
`},
{t:"Steps 2-4: hunt the error by phase", lo:[1,2], y:"H", h:`
<p class="why">These lists are your checklist when a result makes no sense.</p>
<table class="tbl"><tr><th>Step</th><th>Look for</th></tr>
<tr><td><b>2. Pre-analytical</b></td><td>Patient preparation; order entry error; <span class="k">misidentification</span> (at draw, labelling or aliquoting); collection problems (drawn from the infusion arm, too little volume, <span class="k">hemolyzed</span>, clotted); storage; delayed transport or centrifugation</td></tr>
<tr><td><b>3. Analytical</b></td><td>Instrument fault; undetected QC failure; mix-up or contamination; <span class="k">interference</span> (hemolysis, lipemia, icterus, high protein, antibody cross-reactivity, heterophilic antibodies); different methods between labs</td></tr>
<tr><td><b>4. Post-analytical</b></td><td>Transcription error; report not transmitted; wrong reference interval; failure or delay in reporting a <span class="k">critical value</span></td></tr></table>
`},
{t:"Steps 5-7: call the lab, retest, or accept it", lo:[1,3,4], y:"H", h:`
<p class="why">The lab is a consultant, and retesting must follow stewardship rules, not reflex.</p>
<ol class="steps"><li><b>Consult the lab (step 5):</b> they can explain why a result may be unreliable, suggest tests for interference, or run an alternative method.</li>
<li><b>Additional testing (step 6):</b> repeat, investigate interference, or use a different method, following <span class="k">Choosing Wisely and minimum retesting intervals</span>.</li>
<li><b>The result may be correct (step 7):</b> non-adherence or a real change in the patient's condition. Stay cautious.</li></ol>
<div class="box"><b>Take home:</b> <span class="k">never diagnose from a single test</span>; interpret results in the clinical context; lab professionals are there to help.</div>
`}],
rr:["Brain-to-brain loop: ordering → collection → identification → transport → preparation → analysis → reporting → interpretation → action.","Error share: pre-analytical 60-70%, analytical 5-15%, post-analytical 15-25%.","About 70% of medical decisions involve the lab; WHO: 1 in 10 patients harmed by unsafe care.","Step 1: is it discordant with presentation, prior results or other tests? One result or many?","Diabetes Canada: FPG ≥7.0, 2-h OGTT ≥11.1, A1C ≥6.5%.","Pre-analytical: misidentification, infusion-arm draw, hemolysis, clotting, under-filling, delays.","Analytical: QC failure, interference (hemolysis, lipemia, icterus, heterophilic antibodies), method differences.","Post-analytical: transcription error, wrong reference interval, delayed critical value.","Call the lab; retest within Choosing Wisely and minimum retesting intervals.","The result may be right (non-adherence, real change); never diagnose from a single test."],
cards:[["Three phases of the testing cycle?","Pre-analytical, analytical, post-analytical."],["Which phase causes most lab errors and how many?","Pre-analytical, 60-70%."],["Share of errors in the analytical phase?","5-15%."],["Share of errors in the post-analytical phase?","15-25%."],["What proportion of medical decisions involve the lab?","About 70%."],["Define a lab error.","A defect anywhere in the cycle, from ordering to interpreting and acting on the result."],["Three things a result can be discordant with?","The clinical presentation, previous results, other test results."],["Diabetes Canada diagnostic thresholds?","FPG ≥7.0 mmol/L, 2-h 75 g OGTT ≥11.1 mmol/L, or A1C ≥6.5%."],["Name three pre-analytical errors.","Any three: misidentification, wrong patient prep, drawing from the infusion arm, insufficient volume, hemolysis, clotting, storage, delayed transport or centrifugation."],["Name four sources of analytical interference.","Hemolysis, lipemia, icterus, high protein (also heterophilic or cross-reacting antibodies)."],["Name two post-analytical errors.","Any two: transcription error, failed transmission, inappropriate reference interval, delayed critical value."],["What can the lab do for a discordant result?","Explain unreliability, suggest interference tests, offer an alternate method."],["What rules govern repeat testing?","Choosing Wisely and minimum retesting intervals."],["If no error is found, why might the result be correct?","Non-adherence or a real change in the patient's condition."],["Key take-home of the module?","Never diagnose from a single test; interpret in clinical context."]]}
]}
]});

// Week 6 · Cancer: from a lump to a diagnosis (Oct 5–8, 2026)
BK.weeks.push({n:6, title:"Cancer: from a lump to a diagnosis", blurb:"Kiaria, 34, finds a breast lump. Follow her from history and differential to imaging and biopsy, learn what cancer is and how it starts, spot inherited risk and read a genetics report, screen the people who have no symptoms yet, and turn a pathology report into a plan and plain words.", groups:[
{name:"1 · Working up a lump", lectures:[
{id:"w6-pathway", title:"Approach to Diagnostic Pathway (breast mass)", who:"Drs. Michele Weir, Jessica Howard & Phillip Blanchette", y:3, mins:10,
big:"A mass is worked up the same way every time: check stability, take a focused history and exam, build a differential with a template (VITAMIN C & D) filtered by age, sex, commonness and danger, then let the clues narrow it before choosing tests.",
los:["Build an approach and diagnostic pathway for a patient presenting with a breast mass","Outline the key components of the medical history and physical examination for a patient presenting with a breast mass","Modify the approach to a breast mass based on age groups (20–55 years), symptoms, past and family history, prior risk factors and what risk factors and diseases are common","Develop an approach to a mass in general and a breast mass based on knowledge of anatomy, cell and tissue types, and general pathologic processes","List common urgent presentations of cancer","Outline the process of creating a differential diagnosis for a mass in general and a breast mass specifically","Develop a list of problems that can lead to a differential diagnosis of a mass based on anatomy, cell and tissue types, and general pathologic processes","Identify relevant information in history and physical examination to build a differential diagnosis of a mass","Identify clues in history and physical examination to narrow the differential diagnosis of a mass"],
secs:[
{t:"The diagnostic pathway for a breast mass", lo:[1,2], y:"H", h:`
<p class="why">This template is the MCC key outcome for the week: given a breast mass, list causes, judge urgency and start the right investigations. Every later lecture plugs into one of its boxes.</p>
<p>The pathway always starts with <span class="k">"Is the patient stable? Vital signs? ABCs"</span>. An unstable patient is managed urgently first; a stable one (like Kiaria) moves on.</p>
<table class="tbl"><tr><th>Step</th><th>For a breast mass, cover</th></tr>
<tr><td><b>History</b></td><td>The mass: <b>onset, changes, location, painful or not, skin or nipple changes</b>. <b>Menstrual history</b> and whether the mass changes with periods. <b>Past history, family history of cancer, medications</b>.</td></tr>
<tr><td><b>Physical exam</b></td><td><b>Where</b>: quadrant, superficial or deep, relation to the nipple. <b>What</b>: size, shape, contours, consistency, <span class="k">mobility</span>. Then nipple, skin, <span class="k">axilla and neck (lymph nodes)</span>, and the other breast and axilla.</td></tr>
<tr><td><b>Investigations</b></td><td>Biochemistry, microbiology, hematology (blood, urine, fluid); <b>imaging</b> (ultrasound, radiology); <b>pathology</b> (tissue sampling). See Approach to Diagnostics Part 2.</td></tr></table>
<p>For each box ask: is what I have enough, or do I need more? Is the exam focused, general, or both?</p>
<div class="case"><b>Kiaria, 34:</b> right breast mass, painless, enlarging, no change with periods, no discharge. Early-onset periods, raised BMI. Family history on her mother's side of breast and ovarian cancer. Exam: <b>2 cm, deep, slightly irregular, firm, non-tender, fixed to adjacent breast tissue but moves over the chest wall</b>; no nipple or skin change; a 1 cm mobile, non-tender axillary node.</div>
<p class="small">Her agenda differs from yours: you see a breast lump in a young woman with a family history; she listed starting a family, stopping smoking and losing weight before the lump. Find out what the patient is worried about too.</p>
`},
{t:"Building the differential: VITAMIN C & D", lo:[4,6,7], y:"H", h:`
<p class="why">A template stops you missing whole categories; the filters (age, sex, common, dangerous) then decide what goes at the top.</p>
<div class="mn"><b>VITAMIN C &amp; D</b>: <b>V</b>ascular · <b>I</b>nfection, inflammation · <b>T</b>rauma · <b>A</b>utoimmune, acquired, allergic · <b>M</b>etabolic, mental health · <b>I</b>atrogenic (from a medical exam or treatment) · <b>N</b>eoplasm (tumour) · <b>C</b>ongenital, cyst · <b>D</b>egenerative.</div>
<p>Run each letter against the tissue: what cells live in the breast (glands, ducts, fat, fibrous stroma, skin, nodes) and what can each do (fill with fluid, get infected, get injured, grow)? For a breast mass the useful letters are:</p>
<ul><li><b>I</b>nfection/inflammation: <b>abscess</b></li><li><b>T</b>rauma: <b>fat necrosis</b></li><li><b>N</b>eoplasm: <b>benign (fibroadenoma) or malignant</b></li><li><b>C</b>yst: cyst, <b>fibrocystic change</b></li></ul>
<p>Then filter: <b>age and gender</b>, <b>common vs zebra (rare)</b>, <b>life-threatening vs acute vs chronic</b>, <b>treatable vs not</b>.</p>
<table class="tbl"><tr><th>Filter</th><th>Breast mass</th></tr>
<tr><td>Age</td><td>Young: <span class="k">more likely benign</span>. <span class="k">Likelihood of cancer rises with age</span>. Children: a breast mass is rare.</td></tr>
<tr><td>Gender</td><td>Males: <b>rarely cancer</b>; <b>gynecomastia</b> is not cancer. Females who are breastfeeding: think infection, benign tumour.</td></tr>
<tr><td>Common</td><td><span class="k">Cysts and fibrocystic change</span>, benign neoplasm, infection or abscess if breastfeeding</td></tr>
<tr><td>Life-threatening</td><td>Metastases compressing the spinal cord or major vessels</td></tr>
<tr><td>Urgent</td><td>Cancer in the skin or lymphatics: <span class="k">inflammatory cancer, peau d'orange</span></td></tr></table>
`},
{t:"The common benign masses", lo:[4,7], y:"H", h:`
<p class="why">Most breast lumps are one of these. Knowing how each feels and behaves is what lets the history and exam pull cancer up or down the list.</p>
<table class="tbl"><tr><th>Lesion</th><th>What it is</th><th>Clues</th></tr>
<tr><td><b>Cyst</b></td><td>A sac filled with air, fluid or semi-solid; in the breast usually <b>fluid</b>, single or multiple</td><td><span class="k">Well demarcated, well circumscribed, smooth margins</span>; collapses when the fluid is removed</td></tr>
<tr><td><b>Fibrocystic change</b></td><td><b>Not a neoplasm or cancer</b>; a spectrum of change from normal. Mix of (or 1–2 dominant) fibrous tissue, cysts and epithelial change</td><td>Lumpy, nodular breasts; <span class="k">pain or tenderness that varies through the menstrual cycle</span></td></tr>
<tr><td><b>Abscess</b></td><td>Collection of pus: neutrophils, acute inflammation</td><td><span class="k">Red, hot, swollen, tender mass</span>; think of it in a breastfeeding woman</td></tr>
<tr><td><b>Fibroadenoma (FA)</b></td><td><b>Benign neoplasm</b> of the breast</td><td>A <b>single breast nodule</b></td></tr>
<tr><td><b>Fat necrosis</b></td><td>Injured fat (the "Trauma" letter)</td><td>History of trauma</td></tr></table>
`},
{t:"Narrowing the differential: clues in history and exam", lo:[3,8,9], y:"H", h:`
<p class="why">The same lump in two patients gets a different top diagnosis. These are the clues that move it.</p>
<p><b>History of the mass</b>: character, onset, location, duration, severity, pattern, associated factors.</p>
<p><b>Signs and symptoms of cancer</b>: <b>specific</b> (depend on where the cancer is and how far it has spread), <b>non-specific</b> constitutional or <span class="k">B symptoms (fevers, night sweats, weight loss, weakness)</span>, and rare <b>paraneoplastic syndromes</b>.</p>
<p><b>Risk factors for cancer</b>: family history; environmental exposures; lifestyle (about <span class="k">one third of cancer deaths come from 5 behavioural and dietary risks: high BMI, low fruit and vegetable intake, physical inactivity, tobacco and alcohol</span>); and history of cancer screening.</p>
<p><b>Physical exam</b>: general appearance, the disease site, <b>lymph node exam</b>, cancer screening.</p>
<div class="cmp"><div><h5>Leans benign</h5><ul><li>Young</li><li>Changes or hurts with periods</li><li>Breastfeeding, red, hot, tender</li><li>Smooth, well circumscribed, mobile</li><li>Discharge with infection signs</li></ul></div><div><h5>Leans malignant (Kiaria)</h5><ul><li>New, <b>enlarging</b>, painless</li><li><b>No change with periods</b>, not breastfeeding, no infection or discharge</li><li>Early menses, high BMI</li><li><span class="k">Family history of breast and ovarian cancer</span></li><li><b>Firm, slightly irregular, non-tender, fixed</b> to breast tissue; enlarged node</li></ul></div></div>
<p>Kiaria's clues put <span class="k">malignancy at #1</span> on her differential. The slide stars "fixed" in the exam and the family history in the history.</p>
<p class="small">The left column is built by flipping Kiaria's clues and from the benign lesion descriptions above; the slides list only her positives and negatives.</p>
`},
{t:"Urgent presentations of cancer", lo:[5], y:"M", h:`
<p class="why">Objective 5 asks you to list them. Any of these turns "work it up" into "act today".</p>
<table class="tbl"><tr><th colspan="2">Cancer emergencies (in general)</th></tr>
<tr><td>Febrile neutropenia</td><td>Venous thromboembolism</td></tr>
<tr><td>Spinal cord compression</td><td>Cardiac tamponade</td></tr>
<tr><td>Brain metastasis with edema</td><td>Disseminated intravascular coagulation (DIC)</td></tr>
<tr><td>Hyponatremia</td><td>Tumour lysis syndrome</td></tr>
<tr><td>Hypercalcemia</td><td>Leukostasis</td></tr>
<tr><td>Superior vena cava obstruction</td><td>Carcinoid syndromes</td></tr></table>
<p><b>Paraneoplastic syndromes</b> are rare disorders triggered by an altered immune response to a neoplasm. Examples given as FYI only (not for now): Cushing syndrome and SIADH from small cell lung cancer, hypercalcemia from PTHrP in squamous cell lung cancer, hypo- or hyperglycemia from pancreatic islet cell tumours, Lambert-Eaton and Guillain-Barré syndromes, dermatomyositis, membranous glomerulonephritis.</p>
<p class="mn"><b>Pearls:</b> always consider an oncology diagnosis; a good history and physical is key; with cancer, always act as quickly as possible.</p>
<p class="small">The emergencies slide reads "Disseminated intravascular anticoagulation"; the term is disseminated intravascular <i>coagulation</i>. The FYI slide also writes "Eaton Lamber syndrome" (Lambert-Eaton) and runs ITP into Coombs-positive hemolytic anemia as if one condition; they are separate hematologic examples.</p>
`}
],
rr:["Pathway: stable? (vitals, ABCs) → history → physical → investigations (labs, imaging, pathology).","Breast history: onset, change, location, pain, skin/nipple change, menstrual relation, past and family history, meds.","Breast exam: where (quadrant, depth, nipple), what (size, shape, contour, consistency, mobility), nipple, skin, axillary and neck nodes, other breast.","VITAMIN C & D template; for the breast: abscess (I), fat necrosis (T), fibroadenoma or cancer (N), cyst/fibrocystic change (C).","Filter by age (cancer rises with age), sex (men: gynecomastia, rarely cancer), common vs zebra, life-threatening, treatable.","Common: cysts and fibrocystic change. Urgent: inflammatory cancer, peau d'orange. Life-threatening: metastases compressing cord or vessels.","Cyst: smooth, well circumscribed, collapses when drained. Fibrocystic: lumpy, cyclical pain. Abscess: red, hot, tender. FA: single benign nodule.","Kiaria: enlarging, painless, firm, irregular, fixed, no cyclical change, maternal breast/ovarian cancer → malignancy #1.","B symptoms: fevers, night sweats, weight loss (and weakness on the slide).","About 1/3 of cancer deaths: high BMI, low fruit/veg, inactivity, tobacco, alcohol."],
cards:[["First question in any diagnostic pathway?","Is the patient stable? Vital signs, ABCs."],["Three parts of the breast mass history beyond the lump itself?","Menstrual history and change with periods; past history; family history of cancer (and medications)."],["What does 'where' cover in the breast exam?","Quadrant, superficial vs deep, relation to the nipple."],["What does 'what' cover in the breast exam?","Size, shape, contours, consistency, mobility."],["Besides the mass, what else must the breast exam include?","Nipple, skin, axillary and neck lymph nodes, and the other breast and axilla."],["Expand VITAMIN C & D.","Vascular; Infection/inflammation; Trauma; Autoimmune/acquired/allergic; Metabolic/mental health; Iatrogenic; Neoplasm; Congenital/cyst; Degenerative."],["Four filters to apply to a differential?","Age and gender; common vs zebra; life-threatening vs acute vs chronic; treatable vs not."],["How does age shift a breast mass differential?","Young: more likely benign. Cancer becomes more likely with increasing age. Children: rare."],["Breast mass in a male?","Rarely cancer; gynecomastia is not cancer."],["Most common causes of a breast mass on the slide?","Cysts and fibrocystic change (also benign neoplasm, abscess if breastfeeding)."],["Urgent breast cancer presentation on the slide?","Cancer in the skin or lymphatics: inflammatory cancer, peau d'orange."],["Features of a breast cyst?","Fluid-filled sac, well demarcated, well circumscribed with smooth margins; collapses when drained."],["What is fibrocystic change?","Not a neoplasm: lumpy nodular breasts from fibrous tissue, cysts and epithelial change, with tenderness that varies with the cycle."],["How does a breast abscess present?","Red, hot, swollen, tender mass (neutrophils, pus); think of breastfeeding."],["What is a fibroadenoma?","A benign neoplasm of the breast, usually a single nodule."],["Which VITAMIN letter gives fat necrosis?","Trauma."],["What are B symptoms?","Fevers, night sweats, weight loss (the slide adds weakness)."],["Five behavioural and dietary risks causing about one third of cancer deaths?","High BMI, low fruit and vegetable intake, physical inactivity, tobacco, alcohol."],["Which of Kiaria's exam findings is starred as most worrying?","The mass is fixed to adjacent breast tissue (also firm, slightly irregular, non-tender)."],["What is a paraneoplastic syndrome?","A rare disorder triggered by an altered immune response to a neoplasm."],["Name six cancer emergencies.","Any six of: febrile neutropenia, spinal cord compression, brain metastasis with edema, hyponatremia, hypercalcemia, SVC obstruction, VTE, cardiac tamponade, DIC, tumour lysis syndrome, leukostasis, carcinoid syndrome."],["Three pearls from the lecture?","Always consider an oncology diagnosis; good history and physical is key; with cancer act as quickly as possible."]]}
,
{id:"w6-lumps", title:"Introduction to Lumps and Bumps", who:"Dr. Joanna Walsh", y:1, mins:3,
big:"Call a lump by a neutral, descriptive name and describe it with a fixed framework (size, shape, surface/borders, colour, consistency), so your note or referral paints the picture without alarming the patient.",
los:["Prepare to discuss the Case of the Week","Use appropriate terminology to describe pathologic lesions"],
secs:[
{t:"What to call a lump", lo:[1,2], y:"M", h:`
<p class="why">The word you choose lands on the patient before any result does. "Tumour" is technically correct and often heard as "cancer".</p>
<p>From week 5, <b>tumor</b> is the Latin for a lump or swelling, so any lump is technically a tumour. But a patient hearing "tumour" may assume cancer. In your notes and referral letters, and especially out loud, use less triggering descriptive words.</p>
<p>The neoplasia module gives the safe general word: a <span class="k">mass</span> is a general descriptor for a palpable lesion or a marginated area on imaging. It <b>may</b> be a neoplasm (benign or malignant), but it may also be a cyst, abscess, blood or fluid.</p>
<p class="small">The online lesson poses the question and leaves the answer for class; "lump", "swelling", "lesion" and "mass" are the neutral words used across this week's slides.</p>
`},
{t:"A framework for describing a lesion", lo:[2], y:"M", h:`
<p class="why">A standard order means nothing gets left out and another clinician can picture the lesion from your words alone.</p>
<ol class="steps"><li><b>Size</b>: measure it (e.g. 2 cm).</li><li><b>Shape</b>: round, oval, irregular.</li><li><b>Surface / borders</b>: smooth and well circumscribed, or irregular and ill defined.</li><li><b>Colour</b>: of the lesion and the overlying skin.</li><li><b>Consistency</b>: soft, firm, hard, fluctuant.</li></ol>
<p>In class the same framework is applied to two masses: a <b>hemangioma</b> and a <b>breast cancer</b>.</p>
<div class="case">Using the week's own examples: a breast <b>cyst</b> is "well circumscribed with smooth margins". Kiaria's mass is "<b>2 cm, slightly irregular, firm</b>, non-tender, fixed to adjacent breast tissue". The descriptors themselves carry the suspicion.</div>
<p class="small">Add mobility, tenderness and location (as in the breast exam) when examining a patient; the lesson's five headings are for describing what you see.</p>
`}
],
rr:["'Tumor' is Latin for a lump or swelling; patients often hear it as cancer.","Use neutral words in notes and with patients: lump, mass, swelling, lesion.","Mass = general descriptor; may be neoplasm, cyst, abscess, blood or fluid.","Describe a lesion by size, shape, surface/borders, colour, consistency.","Smooth, well circumscribed suggests benign (cyst); irregular, firm, fixed raises concern (Kiaria)."],
cards:[["What does 'tumor' literally mean?","A lump or swelling (Latin)."],["Why avoid 'tumour' with a patient?","They often hear it as cancer."],["What is a 'mass'?","A general descriptor for a palpable lesion or marginated area on imaging; not always a neoplasm."],["Five headings for describing a lesion?","Size, shape, surface/borders, colour, consistency."],["Which two masses are described in class?","A hemangioma and a breast cancer."],["Describe Kiaria's breast mass using the framework.","2 cm, slightly irregular, firm (non-tender, fixed to adjacent breast tissue)."],["How is a cyst described?","Well circumscribed with smooth margins."],["What does a mass on imaging include besides neoplasm?","Cyst, abscess, blood, fluid."]]}
,
{id:"w6-diag2", title:"Approach to Diagnostics Part 2", who:"Drs. Michele Weir & Fabio Andrea Accorsi", y:3, mins:10,
big:"Pick the least invasive, safest test that will change management: for a palpable breast lump that's ultrasound first (then mammography), and for tissue it's a needle core biopsy of the breast mass and an FNAB (or core) of the node; CT only stages a proven cancer.",
los:["Select appropriate investigations from a diagnostic toolkit using a choosing wisely approach"],
secs:[
{t:"Screening vs diagnostic imaging", lo:[1], y:"H", h:`
<p class="why">The first question in breast imaging is which of two strategies you are in. It decides the test, the interval and who qualifies.</p>
<div class="cmp"><div><h5>Screening</h5><ul><li><b>Asymptomatic</b> population</li><li>Modality and interval depend on <b>risk stratification and age</b></li><li>Done <b>routinely at a set interval</b></li><li>Purpose: <span class="k">early cancer detection</span></li></ul></div><div><h5>Diagnostic</h5><ul><li><b>Symptomatic</b> patient: palpable lump, nipple discharge, breast pain or discolouration</li><li>Or <b>further work-up of a finding on screening</b> imaging</li></ul></div></div>
<p>Ontario has screening programs for breast, cervical, prostate (see Well Person Care) and colon cancer, and age- and risk-stratified screening for cardiovascular disease and osteoporosis. But patients often come with a symptom, and a palpable breast finding is a common concern: that is diagnostic medicine.</p>
<p>Use the <b>Choosing Wisely</b> framework, society and government guidelines and appropriateness criteria to decide.</p>
`},
{t:"The breast imaging toolkit", lo:[1], y:"H", h:`
<p class="why">Each modality has one or two jobs in the breast. Exams test which one comes first, and when CT is (not) used.</p>
<table class="tbl"><tr><th>Modality</th><th>Role in the breast</th></tr>
<tr><td><b>1. Radiographs: mammography</b></td><td>A special <b>low-energy</b> radiograph, used in <b>screening and diagnostic</b> mammography. Diagnostic mammography has special forms: <b>contrast-enhanced</b> and <b>tomosynthesis (3D)</b>.</td></tr>
<tr><td><b>2. Ultrasound</b></td><td><b>Primarily diagnostic</b>: the <span class="k">first imaging test for a palpable lump, pain, tenderness or discharge</span>, and the <span class="k">first test in women under 30</span>. In screening: an <b>alternative to MRI</b> in high-risk patients.</td></tr>
<tr><td><b>3. MRI</b></td><td><span class="k">Screening of high-risk populations</span>; <b>staging local disease</b>.</td></tr>
<tr><td><b>4. CT</b></td><td>Full-body CT is done <b>after biopsy, for cancer staging</b>. <span class="k">Not used in work-up or screening</span>.</td></tr>
<tr><td><b>5. Interventional</b></td><td><b>Biopsy</b> (ultrasound- or stereotactic/x-ray-guided); <b>aspiration</b> of benign cysts or abscesses (therapy); <b>cancer localization and bracketing</b> with wires or radioactive seeds before surgery.</td></tr></table>
`},
{t:"Who is high risk?", lo:[1], y:"H", h:`
<p class="why">High risk moves a woman into a different screening track (annual mammogram plus MRI or ultrasound, from age 30).</p>
<p>High risk is <b>less than 1% of the general population</b>:</p>
<ul><li>Known <span class="k">carrier of a gene mutation</span> (e.g. BRCA1, BRCA2)</li>
<li><b>First-degree relative of a carrier</b></li>
<li>Assessed by a genetics clinic (IBIS or BOADICEA tools) as having a <span class="k">≥25% personal lifetime risk</span> of breast cancer from family history</li>
<li><span class="k">Chest radiation before age 30 and at least 8 years ago</span></li></ul>
<p>Risk calculators such as IBIS ask age, weight, height, age at first period, births, menopause, HRT use, BRCA status, ovarian cancer, prior breast biopsy (atypical hyperplasia, LCIS), Ashkenazi inheritance and the family tree.</p>
`},
{t:"Radiation and contrast: the cost of a test", lo:[1], y:"M", h:`
<p class="why">Every test has a price paid by the patient. Knowing roughly what a CT "costs" in radiation keeps you from ordering it reflexively.</p>
<ul><li><b>ALARA</b>: radiation dose <b>As Low As Reasonably Achievable</b>.</li><li><b>Choosing Wisely</b>: reduce unnecessary testing.</li><li><b>Image Gently</b>: reduce radiation in children.</li></ul>
<table class="tbl"><tr><th>Exam (adult)</th><th>Effective dose</th><th>Same as natural background for</th></tr>
<tr><td>Chest x-ray</td><td>0.1 mSv</td><td>10 days</td></tr>
<tr><td><b>Mammography</b></td><td>0.4 mSv</td><td>7 weeks</td></tr>
<tr><td>Head CT</td><td>2 mSv</td><td>8 months</td></tr>
<tr><td>Chest CT</td><td>7 mSv</td><td>2 years</td></tr>
<tr><td>CT abdomen and pelvis</td><td>10 mSv</td><td>3 years</td></tr>
<tr><td>PET/CT</td><td>25 mSv</td><td>8 years</td></tr></table>
<p>Medical sources (CT 24%, nuclear medicine 12%) are about half of average exposure; radon and thoron (37%) are the largest single background source.</p>
<p><b>Contrast is a medication</b>, with its own risks:</p>
<ul><li><b>Allergic-type reactions</b>: rash, itching, hives, angioedema, anaphylactoid reactions.</li>
<li><b>Renal</b>: both <b>gadolinium (MRI)</b> and <b>iodinated contrast (CT)</b> are excreted by the kidneys: <span class="k">contrast-associated acute kidney injury</span>, and nephrogenic systemic fibrosis.</li>
<li><b>Extravasation</b> (interstitial injection): a leaking vein or failed IV puts contrast into soft tissue; severity depends on volume and rate; the worst cause tissue necrosis.</li></ul>
<p class="small">The slide says "nephrogenic systemic sclerosis"; the gadolinium-related condition is nephrogenic systemic <i>fibrosis</i>.</p>
`},
{t:"Choosing Wisely: 6 things for medical students", lo:[1], y:"M", h:`
<p class="why">Short, memorable and directly examinable; it is the "choosing wisely approach" in the objective.</p>
<ol class="steps"><li>Consider the <span class="k">least invasive testing option first</span>.</li><li>Only order tests that will <span class="k">change patient management</span>.</li><li>Discuss and educate patients on whether tests are necessary.</li><li>Seek clarification if you believe something was ordered unnecessarily.</li><li>Do not recommend tests exclusively for the learning experience.</li><li>Do not recommend tests in anticipation of preceptor preference.</li></ol>
<p class="small">Choosing Wisely Canada, 2019.</p>
`},
{t:"Lab medicine and tissue sampling", lo:[1], y:"H", h:`
<p class="why">A breast mass is diagnosed from tissue, not blood. Picking the right needle for the site and question is a classic exam choice.</p>
<p>There is <span class="k">no blood or urine test</span> that identifies the type of breast mass; lab medicine has no role in diagnosing it. The diagnosis comes from <b>pathology</b>.</p>
<table class="tbl"><tr><th></th><th>Fine needle aspiration biopsy (FNAB)</th><th>Needle core biopsy (NCB)</th></tr>
<tr><td>Gets</td><td><b>Cells</b></td><td><b>Tissue</b> (architecture, so it can show invasion)</td></tr>
<tr><td>Needle</td><td><span class="k">22 G or smaller</span> (23, 25, 27)</td><td><span class="k">21 G or larger</span> bore (20, 19, 18…)</td></tr>
<tr><td>Fixative</td><td>Cytolyt (alcohol)</td><td>Formalin</td></tr>
<tr><td>Pros</td><td>Minimally invasive, quick diagnosis, inexpensive, safe, well tolerated</td><td><span class="k">Preferred for breast cancer</span></td></tr>
<tr><td>Cons / notes</td><td>Needs expertise</td><td>Minimal use in the neck</td></tr></table>
<p><b>Other specimens</b>: <b>punch biopsy</b> for skin lesions; <b>incisional or excisional biopsy</b> for tissue (more morbidity and pain, more invasive, needs an operating room, stitches to remove).</p>
<p><b>Indications for FNAB</b>: any palpable superficial lesion (breast, thyroid, lymph node, salivary gland) and any deep lesion reachable with image guidance.</p>
<p><b>The method depends on:</b></p>
<ul><li><b>Site</b>: neck → <span class="k">FNA (safer, no tumour seeding)</span></li><li><b>Lesion</b>: breast cancer → <span class="k">needle core biopsy, to see invasion</span></li><li><b>Patient</b>: very ill → FNA</li></ul>
`},
{t:"Kiaria's work-up and first results", lo:[1], y:"H", h:`
<p class="why">Putting it together: the exact plan expected for the case, and the result that drives the rest of the week.</p>
<div class="cmp"><div><h5>Imaging (diagnostic)</h5><ul><li>Palpable mass, age 34</li><li>First test: <span class="k">ultrasound</span></li><li>Then <span class="k">mammography ± contrast</span></li><li>Screening plan comes later (small groups)</li></ul></div><div><h5>Pathology</h5><ul><li>Breast mass: <span class="k">needle core biopsy</span></li><li>Axillary node: <span class="k">FNAB or needle core biopsy</span>, may need image guidance to avoid the lung</li></ul></div></div>
<div class="case"><b>Pathology report.</b> FNAB right axillary lymph node: <b>negative for malignancy</b>, findings in keeping with a lymph node. Needle core biopsy right breast lump: <b>positive for malignancy</b>, <b>invasive adenocarcinoma (mammary carcinoma)</b>, estimated <b>SBR grade 2</b>.</div>
<p class="mn"><b>Take-home:</b> least invasive, safest test first. Breast imaging depends on age, risk category, genetics. Biopsy type depends on lesion site and type, and the purpose of sampling.</p>
<p class="small">Later in the week (Communication of the Pathology Report) this node FNAB turns out to be a false negative: her sentinel node was positive at surgery.</p>
`}
],
rr:["Screening = asymptomatic, routine interval, early detection. Diagnostic = symptoms or a screening finding to work up.","Palpable lump, pain or discharge → ultrasound first; ultrasound is the first test under 30.","Mammography: low-energy x-ray; diagnostic forms add contrast or tomosynthesis (3D).","MRI: high-risk screening and local staging. CT: staging after biopsy only, never for work-up or screening.","High risk (<1%): gene carrier, first-degree relative of carrier, ≥25% lifetime risk (IBIS/BOADICEA), chest radiation before 30 and ≥8 years ago.","Mammogram 0.4 mSv (7 weeks background); chest CT 7 mSv (2 years); PET/CT 25 mSv (8 years).","Contrast is a drug: allergic-type reactions, contrast-associated AKI, extravasation.","No blood test diagnoses a breast mass: tissue does.","FNAB: cells, ≤22 G, alcohol fixative, safe in the neck (no seeding), good if very ill. NCB: tissue, ≥21 G, formalin, preferred for breast cancer (shows invasion).","Kiaria: US then mammogram ± contrast; NCB breast (invasive mammary carcinoma, SBR grade 2); FNAB node negative."],
cards:[["Screening vs diagnostic imaging?","Screening: asymptomatic people at a set interval for early detection. Diagnostic: a symptomatic patient or work-up of a screening finding."],["First imaging test for a palpable breast lump?","Ultrasound."],["First breast imaging test in a woman under 30?","Ultrasound."],["Two special forms of diagnostic mammography?","Contrast-enhanced and tomosynthesis (3D)."],["Two roles of breast MRI?","Screening high-risk women and staging local disease."],["When is CT used for a breast cancer?","Full-body CT for staging after biopsy; never for work-up or screening."],["What can breast interventional radiology do?","US- or stereotactic-guided biopsy, aspiration of cysts or abscesses, and localization with wires or radioactive seeds."],["Four ways to qualify as high risk for breast cancer?","Known gene carrier; first-degree relative of a carrier; ≥25% lifetime risk on IBIS/BOADICEA; chest radiation before 30 and ≥8 years ago."],["What does ALARA stand for?","As Low As Reasonably Achievable (radiation dose)."],["What is Image Gently?","A campaign to reduce radiation dose in children."],["Approximate dose of a mammogram?","0.4 mSv, about 7 weeks of natural background."],["Approximate dose of a chest CT?","7 mSv, about 2 years of natural background."],["Name the renal risk shared by gadolinium and iodinated contrast.","Contrast-associated acute kidney injury (both are renally excreted)."],["First two of Choosing Wisely's 6 things for students?","Consider the least invasive option first; only order tests that will change management."],["Is there a blood test to type a breast mass?","No; diagnosis needs tissue (pathology)."],["FNAB needle size and fixative?","22 G or smaller; Cytolyt (alcohol)."],["Core biopsy needle size and fixative?","21 G or larger; formalin."],["Why core biopsy rather than FNAB for a breast cancer?","Core gives tissue architecture, so it can show invasion."],["Why FNA in the neck?","Safer, with no tumour seeding."],["Biopsy choice for a very ill patient?","FNA."],["Biopsy for a skin lesion?","Punch biopsy."],["Kiaria's tissue plan?","Needle core biopsy of the breast mass; FNAB or core of the axillary node (image guidance to avoid the lung)."],["Kiaria's first pathology results?","Node FNAB negative; breast core: invasive adenocarcinoma (mammary carcinoma), SBR grade 2."]]}
]},
{name:"2 · What cancer is and how it's treated", lectures:[
{id:"w6-neoplasia", title:"Approach to Neoplasia", who:"Dr. Michele Weir", y:3, mins:8,
big:"Neoplasia vocabulary is a ladder (metaplasia, dysplasia, carcinoma in situ, invasive carcinoma) plus two scales (grade = how abnormal the cells look; stage = how far it has spread); the one thing that makes a neoplasm malignant is invasion and spread.",
los:["Understand terminology related to neoplasia in order to interpret investigation outcomes","Explain basic terminology and pathology processes related to neoplasia in lay language to a patient","Describe the macroscopic, histologic, genetic and molecular features of cancer","Describe potential anatomical routes for cancer spread","Find reliable resources for patients to inform about their health, illness and investigations"],
secs:[
{t:"Naming tumours by cell of origin", lo:[1], y:"H", h:`
<p class="why">Every pathology report starts with this name. The suffix tells you the cell the cancer came from.</p>
<p><b>Every cell type can give rise to a tumour</b>, benign or malignant. Malignant names follow the cell of origin:</p>
<table class="tbl"><tr><th>Normal cell type</th><th>Malignancy</th></tr>
<tr><td>Epithelium</td><td><span class="k">Carcinoma</span></td></tr>
<tr><td>Connective tissue, nerves, muscle</td><td><span class="k">Sarcoma</span></td></tr>
<tr><td>Immune and blood cells</td><td>Lymphoma, leukemia</td></tr>
<tr><td>Melanocytes</td><td>Melanoma</td></tr></table>
<p><b>Pearl:</b> each has subtypes. A carcinoma from <b>skin</b> is a <span class="k">squamous cell carcinoma</span>; from <b>glands</b>, an <span class="k">adenocarcinoma</span> (Kiaria's breast cancer is an invasive adenocarcinoma).</p>
<p>Terms to know: <b>metaplasia</b> (one mature cell type replaced by another), <b>dysplasia</b> (disordered, abnormal growth of cells), <b>neoplasia</b> (new, autonomous growth), <b>tumour</b> (a swelling; often used for a neoplasm), <b>mass</b> (a general descriptor), <b>carcinoma</b> (malignancy of epithelium).</p>
`},
{t:"Dysplasia, carcinoma in situ and invasive carcinoma", lo:[1,3], y:"H", h:`
<p class="why">The basement membrane is the line that matters: until cells cross it they cannot spread. That is why precursors are targets for screening.</p>
<ul><li><b>Dysplasia</b> runs mild → moderate → severe as cells become more abnormal and fill more of the epithelium. Dysplastic cells are <span class="k">not malignant</span> and <span class="k">cannot disseminate until the basement membrane is broken through</span>.</li>
<li><b>Carcinoma in situ</b> is <span class="k">automatically high-grade dysplasia</span>: full-thickness abnormal cells, still above an intact basement membrane. Its cells have the potential to become malignant, and most carcinoma in situ eventually progresses to invasive carcinoma.</li>
<li><b>Invasive carcinoma</b>: cells have broken through the basement membrane into the tissue below.</li></ul>
<div class="case">On a biopsy showing carcinoma, the precursor most likely to have progressed to it is <b>carcinoma in situ</b> (not metaplasia, low-grade dysplasia or "neoplasia"): it is the highest-risk precursor change.</div>
`},
{t:"Benign vs malignant and what cancer is", lo:[3], y:"H", h:`
<p class="why">One criterion separates benign from malignant; the rest (growth, recurrence, lost regulation) can happen in both.</p>
<p><b>WHO</b>: "Cancer is the <b>uncontrolled growth of cells, which can invade and spread</b> to distant sites of the body."</p>
<p>The <span class="k">one criterion that distinguishes malignant from benign is spread into other tissues</span> (invasion and metastasis). It is not a feature of a benign neoplasm. It can be seen on imaging, in removed tissue, and under the microscope: cancer invades normal tissue, crosses tissue planes and enters lymph nodes. Growth, recurrence after removal, abnormal proliferation and lost regulation of division can all be seen in benign tumours too.</p>
<p><b>Hallmarks</b> (all are correct in the quiz): increased cell proliferation, resistance to cell death (apoptosis), replicative immortality, and the ability to invade and metastasize. The full list is in Cancer: From Macro to Molecular.</p>
<p><b>At the DNA level</b>, genetic abnormalities cause the vast majority of cancers. Mutations come from damaging radiation, carcinogens or failed proofreading, and lead to lost control of growth, typically through an activated <b>oncogene</b> or a loss-of-function <b>tumour suppressor gene</b>.</p>
`},
{t:"Grade vs stage", lo:[1,3], y:"H", h:`
<p class="why">Students mix these up. Grade is about what the cells look like; stage is about where the cancer has gone.</p>
<div class="cmp"><div><h5>Grade (differentiation)</h5><ul><li>How abnormal the tumour cells and tissue look compared with normal, under the microscope</li><li><span class="k">Well differentiated = grade I</span>: resembles normal cells, slower growing</li><li>Lower grade: likely slower growth, less likely to spread; higher grade: faster</li><li>Describes <span class="k">possible behaviour</span>; a useful indicator, not a certainty</li></ul></div><div><h5>Stage (extent)</h5><ul><li>How big and how far it has spread (<span class="k">TNM: tumour, nodes, metastasis</span>)</li><li>Built from <span class="k">physical exam, imaging and the pathology report</span> together (clinical and pathological stage)</li></ul></div></div>
<p><b>Five reasons to stage a cancer:</b> a <b>common language</b>; it <b>guides treatment</b>; it <b>estimates prognosis</b>; lets us <b>compare results over time</b>; and standardizes <b>clinical trials</b>.</p>
<div class="case">Beverly, 58, left breast cancer: chest x-ray, physical exam, pathology report and imaging of the right breast are <b>all</b> used to stage her cancer.</div>
`},
{t:"Routes of cancer spread", lo:[4], y:"M", h:`
<p class="why">Knowing the route explains where to look for metastases and why the liver and lung are such common sites.</p>
<ul><li><b>Direct / local</b>: growth into neighbouring tissue across tissue planes.</li>
<li><b>Lymphatic</b>: into lymphatics and on to <b>lymph nodes</b> (why nodes are examined and sampled).</li>
<li><b>Hematogenous</b>: into blood vessels and on to distant organs.</li></ul>
<div class="case">Colon cancer with multiple lung nodules that are colon cancer on biopsy: the best explanation is <span class="k">hematogenous</span> spread. The cancer invades veins, passes through the liver and reaches the lung.</div>
`},
{t:"Explaining it in lay language, and where to send patients", lo:[2,5], y:"M", h:`
<p class="why">Patients remember the words you use. Short, plain answers prevent false alarm and false reassurance.</p>
<table class="tbl"><tr><th>Patient asks</th><th>Plain answer</th><th>Avoid</th></tr>
<tr><td>"What does carcinoma mean?"</td><td>A <span class="k">growth that can spread</span> (a cancer)</td><td>"Clonal malignancy", "autonomous tumour" (jargon); "a risk factor" (wrong: it is cancer)</td></tr>
<tr><td>"You said mass: is it cancer?"</td><td>A mass <span class="k">does not always mean cancer</span>; it can be a cyst, abscess, blood or fluid</td><td>"Nothing to worry about" (false reassurance); "usually a tumour"</td></tr></table>
<p><b>Reliable resources</b>: not everything online is accurate or helpful. Choose sources based on peer review and evidence; national and provincial societies are useful. The slides recommend:</p>
<ul><li><b>MyPathologyReport</b>: pathologists in Canada explain pathology terms for patients.</li><li><b>Cancer.Net</b>: oncologist-approved patient information from ASCO.</li><li><b>Cancer Care Ontario</b>: Ontario government's principal cancer advisor.</li><li><b>My CancerIQ</b>: CCO's cancer risk assessment for patients.</li></ul>
`}
],
rr:["Epithelium → carcinoma (skin: squamous cell; glands: adenocarcinoma); connective tissue/nerve/muscle → sarcoma; blood/immune → lymphoma, leukemia; melanocytes → melanoma.","Dysplasia (mild → severe) is not malignant and cannot spread until the basement membrane is breached.","Carcinoma in situ = high-grade dysplasia; the highest-risk precursor, most progress to invasive carcinoma.","Malignant vs benign: the one criterion is spread into other tissues (invasion, metastasis).","WHO: cancer is uncontrolled growth of cells that can invade and spread to distant sites.","Grade = differentiation (well differentiated = grade I, slower); describes possible behaviour.","Stage = extent (TNM), from exam + imaging + pathology; reasons: common language, treatment, prognosis, comparisons, trials.","Routes: direct/local, lymphatic, hematogenous (colon → veins → liver → lung).","Lay: carcinoma = a growth that can spread; mass ≠ always cancer."],
cards:[["Malignancy of connective tissue?","Sarcoma."],["Malignancy of epithelium?","Carcinoma."],["Carcinoma from skin vs from glands?","Squamous cell carcinoma vs adenocarcinoma."],["Malignancy of melanocytes?","Melanoma."],["Can dysplastic cells metastasize?","No, not until they break through the basement membrane; dysplasia is not malignant."],["What is carcinoma in situ?","High-grade dysplasia: full-thickness abnormal cells above an intact basement membrane."],["Most likely precursor to progress to carcinoma?","Carcinoma in situ."],["One criterion that separates malignant from benign neoplasms?","Spread into other tissues (invasion and metastasis)."],["WHO definition of cancer?","Uncontrolled growth of cells which can invade and spread to distant sites of the body."],["Four hallmarks in the quiz?","Increased proliferation, resistance to cell death, replicative immortality, invasion and metastasis."],["What does 'well differentiated carcinoma' describe?","Grade: cells resemble normal, suggesting possible (slower) behaviour."],["Grade vs stage?","Grade: how abnormal the cells look. Stage: how far the cancer has spread."],["Five reasons to stage a cancer?","Common language, guide treatment, estimate prognosis, compare results over time, standardize clinical trials."],["What is used to stage a breast cancer?","Physical exam, imaging (both breasts, chest x-ray) and the pathology report: all of them."],["Colon cancer in the lungs: route?","Hematogenous (veins → liver → lung)."],["Lay explanation of carcinoma?","A growth that can spread (a cancer)."],["How to explain 'mass' to a worried patient?","It does not always mean cancer; it can be a cyst, abscess, blood or fluid."],["At the DNA level, what causes most cancers?","Genetic abnormalities (from radiation, carcinogens, failed proofreading), activating oncogenes or knocking out tumour suppressors."],["Name two reliable patient resources from the slides.","MyPathologyReport, Cancer.Net (ASCO), Cancer Care Ontario, My CancerIQ."]]}
,
{id:"w6-macro", title:"Cancer: From Macro to Molecular", who:"Drs. Vikram Velker & Cady Zeman", y:3, mins:13,
big:"Cancer is common (1 in 2 Canadians), driven by inherited and acquired risks and carcinogens, usually passes through a precursor stage, and needs several genetic hits that give the six hallmarks; treatment is local (cut, burn), systemic (chemo, endocrine, targeted, immune) or both, chosen by stage and molecular features.",
los:["Outline potential management options for cancer patients","Describe the basic categories of cancer therapy (chemotherapy, radiation and hormonal therapy)","Demonstrate a basic understanding of treatment approaches and intent (curative, adjuvant, neoadjuvant and palliative)","Explain how cancer staging and molecular pathology can be used to inform prognosis and treatment","Compare and contrast Canadian versus global cancer health burden statistics","Describe the macroscopic, histologic, genetic and molecular features of cancer","Outline general principles of carcinogenesis","Describe the basic steps of carcinogenesis from premalignant cell to invasive cancer","Outline risk factors for development of cancer","List three types of common carcinogens","Match important viral/microbial carcinogens with their corresponding cancers","List and discuss the molecular hallmarks of cancer","List several non-modifiable and lifestyle risk factors associated with cancer"],
secs:[
{t:"Cancer burden: Canada vs the world", lo:[5], y:"H", h:`
<p class="why">Objective 5 is a straight compare-and-contrast. Learn the two top-5 lists and the one-line income pattern.</p>
<p><span class="k">1 in 2 Canadians will develop cancer and 1 in 4 will die of it</span>. Cancer is the <b>#1 cause of death in Canada</b>; five-year survival is about <b>63%</b> (2019: 220,400 diagnosed, 82,100 deaths).</p>
<table class="tbl"><tr><th></th><th>Canada</th><th>Worldwide</th></tr>
<tr><td><b>Incidence</b></td><td>1 Lung · 2 Breast (#1 in women) · 3 Colorectum · 4 Prostate (#1 in men) · 5 Bladder</td><td>1 Lung · 2 Breast · 3 Colorectum · 4 Prostate · 5 <b>Stomach</b></td></tr>
<tr><td><b>Mortality</b></td><td>1 <span class="k">Lung</span> · 2 Colorectum · 3 <b>Pancreas</b> · 4 Breast (#2 in women) · 5 Prostate (#3 in men)</td><td>1 Lung · 2 Colorectum · 3 <b>Stomach</b> · 4 <b>Liver</b> · 5 Breast</td></tr></table>
<ul><li>Worldwide, other important cancers are <span class="k">cervical (women), liver and stomach</span>, largely infection-related.</li>
<li><span class="k">High-income countries have higher incidence but lower mortality</span> than low-income countries.</li></ul>
<p class="small">The slides mix sources: Canadian Cancer Statistics 2019, Canadian Cancer Society 2020 projections and the Global Cancer Observatory 2018. Exact ranks shift in newer data.</p>
`},
{t:"Risk factors and carcinogens", lo:[9,10,11,13], y:"H", h:`
<p class="why">These shape your history (what to ask) and your prevention and screening advice. The virus table is a classic matching question.</p>
<div class="cmp"><div><h5>Non-modifiable</h5><p>Age, sex, ethnicity, geography, <b>genetic susceptibility</b>, <b>precursor lesions</b> or preneoplastic conditions, <b>reproductive history</b>.</p><p class="mn">"GGRAPES": Genetics, Geography, Reproductive history, Age, Precursors, Ethnicity, Sex</p></div><div><h5>Modifiable (lifestyle)</h5><p>Smoking, obesity, physical activity, diet, alcohol, injection drug use, sexual history, tanning beds.</p></div></div>
<p><b>Three types of carcinogens:</b> <span class="k">chemical, radiation, and viral/microbial</span>.</p>
<table class="tbl"><tr><th>Virus / microbe</th><th>Cancer</th></tr>
<tr><td><span class="k">HPV</span></td><td>Cervical, anal, oropharyngeal; a small share of mouth, penile, vulvar, vaginal</td></tr>
<tr><td><span class="k">HBV, HCV</span></td><td>Hepatocellular carcinoma</td></tr>
<tr><td>EBV</td><td>Nasopharyngeal cancer, Burkitt lymphoma, Hodgkin lymphoma, post-transplant lymphoproliferative disorder</td></tr>
<tr><td>HHV8 (KSHV)</td><td>Kaposi sarcoma, typically with HIV</td></tr>
<tr><td>HTLV-1</td><td>Adult T-cell lymphoma</td></tr>
<tr><td>Liver fluke (<i>Opisthorchis viverrini</i>)</td><td>Cholangiocarcinoma</td></tr>
<tr><td>Schistosoma</td><td>Bladder cancer</td></tr>
<tr><td><span class="k"><i>H. pylori</i></span></td><td>Gastric cancer</td></tr>
<tr><td>HIV</td><td>Immunosuppression → HHV8 Kaposi sarcoma, more non-Hodgkin lymphoma</td></tr></table>
`},
{t:"Precursor lesions", lo:[6,7,8], y:"H", h:`
<p class="why">Many cancers pass through a visible, treatable stage first. That stage is the target of screening and prevention.</p>
<p>Many cancers are preceded by <b>precursor lesions</b>: an <span class="k">opportunity for prevention and screening</span>.</p>
<p><b>Breast</b> (Kiaria's gross specimen and histology): normal → proliferative disease → atypical hyperplasia → low/moderate-grade DCIS → <b>low/moderate-grade invasive carcinoma (ER-positive pathway)</b>. A second route, from an unidentified precursor through <b>high-grade DCIS</b>, gives <b>high-grade invasive carcinoma (ER-negative pathway)</b>. Both then locally invade and metastasize.</p>
<p><b>Cervix</b>: <span class="k">HPV infection → cervical pre-cancer → (usually ≥10 years) → squamous cell carcinoma</span>. Prevention: <b>HPV vaccination</b>. Screening: the cervical test (Pap on the slide; now HPV testing in Ontario).</p>
<p class="small">DCIS = ductal carcinoma in situ (carcinoma in situ of the breast ducts). The slide labels the screening test "Pap test"; Ontario switched to primary HPV testing in March 2025 (see Well Person Care).</p>
`},
{t:"Carcinogenesis: many hits over time", lo:[7,8], y:"H", h:`
<p class="why">Explains why cancer is mostly a disease of older age and why inherited mutations make it come earlier.</p>
<p>Carcinogenesis is a <span class="k">multi-step process of genetic alterations</span> controlling the hallmarks that lead to malignant transformation. It can happen over <b>decades</b>, at many sites, yet rarely gets far enough to become a clinically detectable cancer. Usually <b>one mutation is not enough</b> ("cancer is organized chromosomal chaos").</p>
<p><b>Two-hit hypothesis</b> (retinoblastoma gene): normal cells have two undamaged copies. Non-hereditary: two rare events must hit the same gene in one cell. Hereditary: <span class="k">the first hit is inherited</span> (present from conception), so <b>one</b> more event is enough. In retinoblastoma, carriers are about 100,000 times more likely to develop the cancer-causing second hit.</p>
<table class="tbl"><tr><th>Two-stage clonal expansion</th><th>What happens</th></tr>
<tr><td><b>Initiation</b></td><td>A genetic alteration makes a premalignant cell from a healthy one</td></tr>
<tr><td><b>Promotion</b></td><td>Premalignant cells proliferate</td></tr>
<tr><td><b>Transformation</b></td><td>A second rapid alteration makes a malignant cell from the premalignant pool</td></tr>
<tr><td><b>Progression</b></td><td>From malignant cell to clinical cancer</td></tr></table>
<p>The fundamental feature is <b>loss of normal growth control</b>: a damaged normal cell dies by apoptosis, but a cell accumulating a first, second, third and fourth mutation keeps dividing into uncontrolled growth. However, even benign tumours meet this criterion; invasion is what defines malignancy.</p>
`},
{t:"The hallmarks of cancer", lo:[6,12], y:"H", h:`
<p class="why">"List and discuss the hallmarks" is an objective; each hallmark pairs with a mechanism and often a drug class.</p>
<table class="tbl"><tr><th>Hallmark (Hanahan &amp; Weinberg 2000)</th><th>Normal cells</th><th>Cancer cells</th></tr>
<tr><td>1. <b>Self-sufficiency in growth signals</b></td><td>Need mitogenic signals to proliferate</td><td>Make their own growth factors, or have mutant receptors/signalling proteins that are always "on"</td></tr>
<tr><td>2. <b>Insensitivity to anti-growth signals</b></td><td>Growth inhibitors send cells into G0 via cell cycle checkpoints</td><td>Checkpoints mutated and non-functional</td></tr>
<tr><td>3. <b>Evasion of apoptosis</b></td><td>Orderly programmed cell death controls cell numbers</td><td>Avoid it, <span class="k">most often by p53 mutation</span></td></tr>
<tr><td>4. <b>Limitless replicative potential</b></td><td>Hayflick limit (~60–70 divisions); telomeres are the counters</td><td><span class="k">Produce telomerase</span></td></tr>
<tr><td>5. <b>Sustained angiogenesis</b></td><td>All cells must be within ~100 µm of a vessel; pro- and anti-angiogenic signals balance</td><td>Flip the "angiogenic switch"</td></tr>
<tr><td>6. <b>Tissue invasion and metastasis</b></td><td>Stay put</td><td><b>Major cause of cancer morbidity and death</b>; Paget's 1889 <span class="k">"seed and soil"</span>: where a cancer spreads depends on cancer cell and host organ, not chance</td></tr></table>
<p><b>Oncogene</b>: a mutated gene that can transform a normal cell into a cancer cell. <b>Proto-oncogene</b>: the normal gene that becomes one when mutated; often in cell signalling or cell death; <span class="k">a single hit (one copy) is enough</span>. Examples: VEGF, EGFR, Ras, c-myc, HER2/neu.</p>
<p><b>Tumour suppressor gene</b>: normally inhibits the cell cycle (slows proliferation or promotes apoptosis); <span class="k">typically both alleles must be hit</span>. Examples: p53, Rb, PTEN, BRCA.</p>
<p><b>Next generation (2011)</b>: emerging hallmarks <b>deregulated cellular energetics</b> and <b>avoiding immune destruction</b>; enabling characteristics <b>genome instability and mutation</b> and <b>tumour-promoting inflammation</b>.</p>
<p class="small">The extracted slide reads "100 m"; the distance is about 100 micrometres.</p>
`},
{t:"The cancer therapy menu", lo:[1,2,3,4], y:"H", h:`
<p class="why">The menu is the answer to "outline management options". Know which options are local and which are systemic.</p>
<p>The old shorthand: <b>cut</b> (surgical oncologist), <b>poison</b> (medical oncologist), <b>burn</b> (radiation oncologist).</p>
<div class="cmp"><div><h5>Local / regional</h5><ul><li><b>Surgery</b>: traditional, minimally invasive, robotic</li><li><b>Local ablative therapies</b>: cryotherapy, radiofrequency ablation</li><li><b>Radiation</b>: external beam, stereotactic radiotherapy, brachytherapy</li></ul></div><div><h5>Systemic</h5><ul><li>Cytotoxic <b>chemotherapy</b></li><li><b>Endocrine</b> (hormonal) therapy</li><li><span class="k">Targeted</span> therapy</li><li>Cancer vaccine</li><li><span class="k">Immunotherapy</span></li><li>Combination therapy</li></ul></div></div>
<p>Around them: <b>prevention</b> (childhood determinants of health, modifiable risk factors, vaccination programs), <b>screening and early detection</b> (genetics and familial syndromes, screening programs, advanced imaging and lab tests) and <b>supportive and psychosocial care</b> (proactive symptom management and palliative care, social work, goals of care, home care).</p>
<div class="case"><b>76-year-old woman, new colon cancer, no metastases.</b> Resectable? <b>Yes</b> → surgery → <b>adjuvant</b> chemotherapy. <b>No</b> → chemotherapy first (neoadjuvant) → surgery if now resectable. Guidelines (NCCN) decide by stage and pathology.</div>
<p class="small"><span class="k">Adjuvant = given after surgery; neoadjuvant = given before it</span>; definitions and palliative intent are in Communication of the Pathology Report.</p>
`},
{t:"Targeted therapy, immunotherapy and cost", lo:[2,4], y:"M", h:`
<p class="why">Shows how a molecular finding on the pathology report becomes a treatment, and why that doesn't end the story.</p>
<p><b>Targeted therapy</b>: drugs aimed at <b>specific genes, proteins or the tissue environment</b> (anti-HER2, endocrine, EGFR, angiogenesis, PARP, CDK, mTOR inhibitors and more).</p>
<div class="case"><b>CML and the Philadelphia chromosome</b> (1959): the first human genetic abnormality directly linked to a cancer. <span class="k">t(9;22) → BCR-ABL1 fusion gene</span>, found in all CML. ABL normally encodes a regulated tyrosine kinase (proto-oncogene); the fusion leaves its regulatory region behind, so the kinase is <b>constitutively active</b> (oncogene). <span class="k">Imatinib</span> (Gleevec, 2001) blocks it, and opened the era of molecular targeted therapy.</div>
<p>But most cancers have or develop <b>more than one mutation</b>, so resistance is common. Heterogeneity exists between patients, between tumours in one patient, between cells in one tumour, and at genomic and epigenetic levels.</p>
<p><b>Immunotherapy</b> stimulates the immune system to recognize cancer cells as foreign. Example: <span class="k">immune checkpoint inhibitors</span>. PD-L1 on a tumour binds PD-1 on T cells and switches them off; blocking PD-1 or PD-L1 lets T cells kill the tumour.</p>
<p><b>Precision medicine</b> (sequencing tumours to pick drugs) is the likely future. <b>Cost</b>: Ontario spent <b>$17 billion</b> on cancer treatment in 2021–22, rising about 15% a year. "An ounce of prevention is worth a pound of cure."</p>
`}
],
rr:["1 in 2 Canadians develop cancer; 1 in 4 die of it; #1 cause of death in Canada.","Canada incidence: lung, breast, colorectum, prostate, bladder. Mortality: lung, colorectum, pancreas, breast, prostate.","Worldwide adds stomach, liver and (women) cervical; HIC: more incidence, less mortality.","Non-modifiable (GGRAPES): genetics, geography, reproductive, age, precursors, ethnicity, sex.","Carcinogens: chemical, radiation, viral/microbial. HPV: cervix/anus/oropharynx; HBV/HCV: HCC; EBV: nasopharynx, Burkitt, Hodgkin, PTLD; H. pylori: gastric; schistosoma: bladder; liver fluke: cholangiocarcinoma; HTLV-1: adult T-cell lymphoma; HHV8: Kaposi.","Precursors: breast (atypical hyperplasia → DCIS → invasive; ER+ low grade vs ER− high grade); cervix (HPV → precancer ≥10 y → SCC).","Carcinogenesis: initiation → promotion → transformation → progression; usually needs multiple hits. Two-hit hypothesis: in hereditary cancer the first hit is inherited, so one more event is enough.","Six hallmarks: growth signal self-sufficiency, anti-growth insensitivity, apoptosis evasion (p53), limitless replication (telomerase), angiogenesis, invasion/metastasis.","Proto-oncogene: one hit (Ras, myc, EGFR, HER2). Tumour suppressor: two hits (p53, Rb, PTEN, BRCA).","Therapy: local (surgery, ablation, radiation) + systemic (chemo, endocrine, targeted, vaccine, immunotherapy); CML t(9;22) BCR-ABL1 → imatinib; PD-1/PD-L1 checkpoint inhibitors."],
cards:[["Lifetime chance a Canadian develops cancer? Dies of it?","1 in 2; 1 in 4."],["Top 5 cancers by incidence in Canada?","Lung, breast, colorectum, prostate, bladder."],["Top 5 causes of cancer death in Canada?","Lung, colorectum, pancreas, breast, prostate."],["Which cancers matter more worldwide than in Canada?","Stomach, liver and cervical."],["Income pattern of cancer globally?","High-income countries: higher incidence but lower mortality than low-income countries."],["Non-modifiable cancer risk factors (GGRAPES)?","Genetic susceptibility, geography, reproductive history, age, precursor lesions, ethnicity, sex."],["Three types of carcinogens?","Chemical, radiation, viral/microbial."],["HBV and HCV cause which cancer?","Hepatocellular carcinoma."],["EBV-associated cancers?","Nasopharyngeal cancer, Burkitt lymphoma, Hodgkin lymphoma, post-transplant lymphoproliferative disorder."],["H. pylori causes?","Gastric cancer."],["Schistosoma causes?","Bladder cancer."],["Opisthorchis viverrini causes?","Cholangiocarcinoma."],["HTLV-1 causes?","Adult T-cell lymphoma."],["HHV8 causes?","Kaposi sarcoma (typically with HIV)."],["Why do precursor lesions matter?","They are targets for prevention and screening before invasive cancer develops."],["Cervical cancer sequence and timing?","HPV infection → cervical pre-cancer → usually ≥10 years → squamous cell carcinoma."],["Two breast cancer pathways on the precursor slide?","Atypical hyperplasia → low/moderate DCIS → low/moderate-grade ER-positive invasive cancer; unidentified precursor → high-grade DCIS → high-grade ER-negative invasive cancer."],["Four stages of two-stage clonal expansion?","Initiation, promotion, transformation, progression."],["Name the six classic hallmarks of cancer.","Self-sufficiency in growth signals, insensitivity to anti-growth signals, evasion of apoptosis, limitless replicative potential, sustained angiogenesis, tissue invasion and metastasis."],["Most common way cancer cells evade apoptosis?","p53 mutation."],["How do cancer cells escape the Hayflick limit?","They produce telomerase."],["What is the seed and soil hypothesis?","Paget (1889): metastatic sites depend on the interplay of cancer cell and host organ, not chance."],["Oncogene vs proto-oncogene?","Proto-oncogene: normal growth-promoting gene. Oncogene: its mutated, transforming form (one hit is enough)."],["Examples of tumour suppressor genes?","p53, Rb, PTEN, BRCA."],["Two emerging hallmarks and two enabling characteristics (2011)?","Deregulated cellular energetics, avoiding immune destruction; genome instability and mutation, tumour-promoting inflammation."],["Local vs systemic cancer therapies?","Local: surgery, ablation, radiation. Systemic: chemotherapy, endocrine, targeted, vaccines, immunotherapy."],["Three types of radiation treatment?","External beam, stereotactic radiotherapy, brachytherapy."],["Translocation and fusion gene in CML?","t(9;22), BCR-ABL1 (constitutively active tyrosine kinase)."],["First molecular targeted therapy highlighted?","Imatinib for CML (2001)."],["How do checkpoint inhibitors work?","Block PD-1 or PD-L1 so T cells are no longer switched off and can kill tumour cells."]]}
]},
{name:"3 · Who is at risk: genes and screening", lectures:[
{id:"w6-genetics", title:"Cancer Genetics", who:"Dr. Maha Saleh", y:3, mins:13,
big:"About 10% of common cancers are hereditary: a germline mutation (usually in a tumour suppressor such as BRCA1/2) gives every cell its first hit, so cancers come early, multiply and cluster on one side of the family; a counselled genetic test confirms it and lets relatives choose surveillance or risk-reducing surgery.",
los:["Describe genetic and molecular features of cancer","Define oncogene, proto-oncogene and tumour suppressor gene","Recognize red flags in family history suggestive of a hereditary cancer syndrome","Interpret a cancer genetics lab test report","Explain benefits of referral for cancer genetic counselling, including risk assessment, informed consent for genetic testing, and screening of additional family members","Explain the ethics concepts regarding disclosure of cancer genetic test results to family members","Describe ethics principles related to cancer genetic screening of family members"],
secs:[
{t:"Sporadic, familial and hereditary cancer", lo:[1], y:"H", h:`
<p class="why">The three categories frame every family history: only the hereditary group is a single gene you can test for.</p>
<table class="tbl"><tr><th></th><th>Sporadic</th><th>Familial</th><th>Hereditary</th></tr>
<tr><td>Cause</td><td>Mutations in a single <b>somatic</b> cell that grows into a tumour</td><td>Shared genes plus shared environment</td><td>A cancer gene mutation in <b>every cell</b> (germline)</td></tr>
<tr><td>Passed on?</td><td>No (not in germ cells)</td><td>Risk clusters</td><td>Yes: Mendelian, autosomal dominant or recessive</td></tr>
<tr><td>Key fact</td><td><span class="k">Most cancers</span>; risk factors are age and environment</td><td>First-degree relatives have <span class="k">2–3× population risk</span></td><td><span class="k">~10% of common cancers</span> (breast, ovarian, colon, uterine, prostate)</td></tr></table>
<p><b>Breast cancer</b>: lifetime risk for any woman is about <span class="k">1 in 8 (12%)</span>. Of breast cancers, <b>70–85% sporadic, 10–20% familial, 5–10% hereditary</b> (most of these BRCA1/2, the rest other rare genes).</p>
`},
{t:"Proto-oncogenes, oncogenes and tumour suppressors", lo:[1,2], y:"H", h:`
<p class="why">Objective 2 is a definition question; the "how many hits" difference explains why hereditary cancers come early.</p>
<p>Cell growth is a <b>seesaw</b>: <b>proto-oncogenes</b> (growth factors, signal transduction molecules, transcription factors) push growth; <b>tumour suppressors</b> hold it back.</p>
<div class="cmp"><div><h5>Proto-oncogene → oncogene</h5><ul><li>Codes for proteins that <b>promote growth and survival</b>: proliferation, control of growth-promoting genes, inhibition of programmed cell death</li><li>Mutation is <span class="k">gain of function</span></li><li><span class="k">One allele</span> is enough to tip the seesaw</li><li>Example: <b>RET</b> in familial medullary thyroid carcinoma</li></ul></div><div><h5>Tumour suppressor gene</h5><ul><li>Inhibits proliferation, controls growth, down-regulates the cell cycle, <b>repairs DNA</b>, acts as a <b>DNA damage checkpoint</b>, mediates apoptosis</li><li>Mutation is <span class="k">loss of function</span></li><li>Needs <span class="k">both alleles</span> lost</li><li>Example: <b>BRCA1/2</b></li></ul></div></div>
<p><b>Knudson's two-hit hypothesis</b>: in <b>sporadic</b> cancer one cell must take two separate hits over time. In <b>hereditary</b> cancer every cell is born with the first hit, so only a <span class="k">second hit</span> is needed: tumours come <b>earlier</b> and more often.</p>
`},
{t:"BRCA1/2 and hereditary breast and ovarian cancer (HBOC)", lo:[1,3], y:"H", h:`
<p class="why">Kiaria's syndrome. Know the genes, the risk figures and what carriers are offered.</p>
<p>HBOC: two <b>autosomal dominant</b> genes, <span class="k">BRCA1 (chromosome 17)</span> and <span class="k">BRCA2 (chromosome 13)</span>. Both are <b>tumour suppressors that repair double-stranded DNA breaks</b>.</p>
<table class="tbl"><tr><th>Cancer</th><th>General population</th><th>BRCA1</th><th>BRCA2</th></tr>
<tr><td>Breast (women)</td><td>1 in 8 (12%)</td><td><span class="k">72%</span></td><td><span class="k">69%</span></td></tr>
<tr><td>Contralateral breast (20 y after first)</td><td>–</td><td>40%</td><td>26%</td></tr>
<tr><td>Breast (men)</td><td>1 in 756 (0.1%)</td><td>1.2%</td><td>7–12%</td></tr>
<tr><td>Ovarian</td><td>1 in 69 (1–2%)</td><td><span class="k">44%</span></td><td>17%</td></tr>
<tr><td>Prostate</td><td>1 in 7 (14%)</td><td>up to 33%</td><td>19–34%</td></tr>
<tr><td>Pancreatic</td><td>1 in 73 (1.3%)</td><td colspan="2">up to 5%</td></tr>
<tr><td>Melanoma</td><td>1 in 65 (1.6%)</td><td colspan="2">slightly increased</td></tr></table>
<p class="small">Lifetime risk estimates vary by study and variant. BRCA1 carries more ovarian risk; BRCA2 more male breast cancer risk.</p>
<div class="cmp"><div><h5>Women: surveillance and risk reduction</h5><ul><li>Breast self-awareness</li><li><span class="k">Annual mammogram from age 30</span></li><li><b>Breast MRI</b> as adjunct (High-Risk OBSP: ≥25% risk, age 30–69)</li><li>Option of <b>prophylactic mastectomy</b> ± reconstruction</li><li>Recommended <span class="k">removal of both tubes and ovaries</span> (± hysterectomy) <b>by 35 for BRCA1</b>, <b>by 40 for BRCA2</b></li><li>Oral contraceptive use (&gt;20 years of age)</li></ul></div><div><h5>Men: surveillance</h5><ul><li>Clinical breast exam every 6–12 months</li><li><b>DRE and PSA annually from 45</b></li><li>Annual physical exam</li></ul></div></div>
`},
{t:"Taking a cancer family history and spotting red flags", lo:[3], y:"H", h:`
<p class="why">Red flags are what make you refer. Expect a pedigree on the exam with one or more of the five features.</p>
<p><b>How to take it:</b></p>
<ul><li>At least <span class="k">3 generations, both maternal and paternal sides</span></li><li>Every cancer type and <b>age at diagnosis</b></li><li>Clarify <b>new primary vs metastasis</b> ("bone cancer" may be breast cancer with bone metastases; "stomach cancer" may be ovarian)</li><li><b>Update it over time</b>: an aunt's ovarian cancer at 49 may appear two years later</li></ul>
<p><b>Penetrance</b> = the proportion of carriers of a variant who express the trait (here, cancer). It is incomplete: having a mutation ≠ 100% risk, so a generation can be skipped. <span class="k">Males (and females) pass it on</span>: breast/ovarian risk can come from the father's side, through unaffected men.</p>
<div class="box"><b>Five features of hereditary cancer</b><ol><li><span class="k">Early onset</span> (breast &lt;50, ovarian &lt;60)</li><li><span class="k">Multiple primary cancers in one person</span> (bilateral breast; breast and ovarian)</li><li>More relatives with cancer than expected, over several generations, <b>same side</b> of the family</li><li>A <b>pattern</b> suggesting a syndrome (breast + ovarian + prostate → BRCA)</li><li><b>Ethnic background</b>, e.g. <span class="k">Ashkenazi Jewish: 1 in 40 carry a BRCA1 or BRCA2 mutation</span></li></ol></div>
<div class="case"><b>Kiaria's red flags:</b> early onset (she is in her 30s; her mother was diagnosed at 36), multiple primaries in her mother (bilateral breast), and a pattern suggesting HBOC (maternal aunt with ovarian cancer at 55, plus her own and her mother's breast cancer).</div>
<p class="small">The genetics slide gives Kiaria's age as 33; the diagnostics lectures say 34.</p>
`},
{t:"Reading a cancer genetics report", lo:[4], y:"H", h:`
<p class="why">Objective 4: you must be able to read a variant line and its ACMG class, and know that a VUS does not change care.</p>
<p><b>Which test for which change</b>: karyotype (&gt;5 Mb), microarray (~3 Mb down), then PCR, MLPA, Southern blot and <b>sequencing</b> for single genes down to 1 base pair. Hereditary cancer testing uses <b>multi-gene panel sequencing</b>: many moderate- and high-risk genes at once (the largest "comprehensive" panel tests 37 genes, including BRCA1/2), or a targeted panel (breast/ovary, GI).</p>
<p><b>Mutation types</b>: point mutations (missense, nonsense), small insertions and deletions (a deletion not a multiple of 3 causes a <b>frameshift</b>).</p>
<table class="tbl"><tr><th>ACMG category</th><th>Meaning for care</th></tr>
<tr><td>1. <b>Pathogenic</b> ("mutation")</td><td rowspan="2">Act on it: surveillance, risk reduction, test relatives</td></tr>
<tr><td>2. Likely pathogenic</td></tr>
<tr><td>3. <b>Variant of uncertain significance (VUS)</b></td><td><span class="k">Does not change management</span>; may be reclassified</td></tr>
<tr><td>4. Likely benign</td><td rowspan="2">Treated as normal</td></tr>
<tr><td>5. Benign</td></tr></table>
<p><b>VUS</b>: in ~3–5% of BRCA1/2 tests, mostly <b>missense</b>; different labs may call the same variant VUS, likely pathogenic or likely benign. Labs interpret variants with databases (ClinVar, OMIM, DECIPHER, GeneTests, PubMed). That ambiguity is <b>why there are genetic testing criteria</b>.</p>
<div class="case"><b>Kiaria's result 1:</b> heterozygous <b>BRCA1 c.68_69del; p.(Glu23Valfs*17)</b>, exon 2. A 2-base <b>deletion → frameshift</b> (premature stop 17 codons later) → loss of function. ClinVar: <span class="k">pathogenic</span> (multiple submitters). It explains her and her family's breast cancer. It is a known <b>Ashkenazi Jewish founder mutation</b> (legacy name 185delAG).<br><b>Result 2:</b> heterozygous <b>PALB2 c.3257G&gt;A; p.Arg1086Gln</b>: a single-nucleotide <b>missense</b> variant with conflicting interpretations (uncertain significance or likely benign) → treat as a <span class="k">VUS</span>.</div>
<p class="small">The Ashkenazi slides use two legacy names for the same BRCA1 variant (185delAG and 187delAG); ClinVar lists 185_186delAG. The sample LHSC report shows the same pattern: BRCA2 c.6591_6592del frameshift (ACMG 1, pathogenic) plus a PMS2 missense VUS (ACMG 3).</p>
`},
{t:"Genetic counselling: who to refer and why", lo:[5], y:"H", h:`
<p class="why">Genetic testing is "not just another blood test": know the referral criteria and what counselling adds.</p>
<p><b>Refer when:</b> personal and/or family history suggests a hereditary gene mutation; a test exists and can be interpreted; <b>results may change management</b>; and the patient wants the information.</p>
<p><b>Counselling covers:</b> medical and family history review; likelihood of a syndrome; genes, chromosomes and inheritance; risk of carrying the familial mutation; risk of cancer if you carry it; surveillance and risk reduction; psychosocial assessment. It is where <b>informed consent</b> for testing happens.</p>
<div class="cmp"><div><h5>Benefits</h5><ul><li>More accurate risk prediction</li><li>May relieve anxiety or uncertainty</li><li>Guides treatment, enhanced surveillance, risk reduction</li><li>Gives <span class="k">family members the option of testing</span> and of optimal surveillance</li></ul></div><div><h5>Limitations</h5><ul><li><span class="k">Positive ≠ will get cancer; negative ≠ won't</span></li><li>Tests can't find every inherited change</li><li>No proven screening or prevention for some cancers (e.g. pancreatic)</li><li>Not every relative wants to know</li><li>Can affect quality of life (worry, appointments)</li></ul></div></div>
<p><b>Presymptomatic testing</b> = testing an unaffected relative at risk. Best to <span class="k">confirm the mutation in an affected relative first</span>; once it is found, testing unaffected relatives is far more informative.</p>
<p><b>Minors</b>: generally <b>avoid testing children for adult-onset conditions</b> (stigma, anxiety, "vulnerable child"). Exception: childhood-onset risk with effective monitoring, e.g. <b>FAP</b>, where sigmoidoscopy starts at age 10.</p>
`},
{t:"Ethics of testing and sharing results", lo:[6,7], y:"H", h:`
<p class="why">Objectives 6 and 7: autonomy over testing and disclosure, balanced against the benefit to relatives.</p>
<ul><li><b>Autonomy</b>: it is each patient's and relative's <span class="k">personal choice whether to be tested, how to act on results, and who should know them</span>.</li>
<li><b>Benefit</b>: testing identifies who in a family is truly at increased risk, so they can choose enhanced surveillance (e.g. breast MRI) or prophylactic surgery.</li>
<li><b>Counselling</b>: anyone tested should have genetic counselling to interpret results correctly (<span class="k">VUS ≠ pathogenic mutation</span>).</li>
<li><b>Equity</b>: every eligible person should be offered counselling and testing, and all risk management options reviewed.</li></ul>
<div class="case"><b>Kiaria's management.</b> BRCA1: counsel about the risk of a <b>second primary breast cancer and ovarian cancer</b>; offer <b>prophylactic mastectomy vs annual mammogram + MRI</b>; refer to gynecology about timing of removing <b>ovaries and tubes</b>. PALB2 VUS: <b>no change</b>; check in with a genetic counsellor every few years in case it is reclassified.<br><b>Family:</b> <span class="k">Kiaria herself informs her siblings</span> and encourages genetic counselling about testing for the familial BRCA1 variant. Genetics provides a <b>family information letter</b> she can give relatives.</div>
`}
],
rr:["Sporadic (most; somatic), familial (2–3× risk in first-degree relatives), hereditary (~10%; germline, Mendelian).","Breast cancer: 1 in 8 women; 70–85% sporadic, 10–20% familial, 5–10% hereditary (mostly BRCA1/2).","Proto-oncogene: gain of function, one allele (RET). Tumour suppressor: loss of function, two alleles (BRCA1/2).","Knudson: hereditary cancer starts with one hit in every cell → earlier, more cancers.","BRCA1 (chr 17), BRCA2 (chr 13): AD, double-strand break repair. Breast 72%/69%; ovarian 44%/17%.","BRCA women: annual mammogram + MRI from 30; consider mastectomy; salpingo-oophorectomy by 35 (BRCA1) / 40 (BRCA2). Men: CBE q6–12 mo, DRE + PSA yearly from 45.","Family history: 3 generations, both sides, ages, primary vs metastasis, update over time; incomplete penetrance; fathers transmit.","Red flags: early onset (breast <50, ovarian <60), multiple primaries, many relatives on one side, syndrome pattern, Ashkenazi (1 in 40).","ACMG: pathogenic, likely pathogenic, VUS, likely benign, benign; VUS (3–5% of BRCA tests, mostly missense) doesn't change care.","Kiaria: BRCA1 c.68_69del frameshift = pathogenic (Ashkenazi founder); PALB2 missense = VUS. Test affected relative first; avoid testing minors for adult-onset disease (except FAP)."],
cards:[["Sporadic vs hereditary cancer?","Sporadic: somatic mutations in one cell, not inherited. Hereditary: germline mutation in every cell, Mendelian inheritance."],["Risk for first-degree relatives in familial cancer?","2–3× the general population."],["What fraction of common cancers are hereditary?","About 10%."],["Lifetime breast cancer risk for any woman?","About 1 in 8 (12%)."],["What share of breast cancers are hereditary?","5–10% (mostly BRCA1/2)."],["Define proto-oncogene.","A normal gene whose protein promotes cell growth and survival; when mutated (gain of function) it becomes an oncogene."],["Define tumour suppressor gene.","A gene that restrains growth (cell cycle control, DNA repair, checkpoints, apoptosis); mutations are loss of function, usually both alleles."],["Example of a proto-oncogene in a hereditary syndrome?","RET in familial medullary thyroid carcinoma."],["Knudson's two-hit hypothesis?","Both copies of a tumour suppressor must be lost; hereditary cases inherit the first hit, so need only one more."],["Chromosomes of BRCA1 and BRCA2?","BRCA1: 17. BRCA2: 13."],["Function of BRCA1/2?","Tumour suppressors that repair double-stranded DNA breaks."],["Lifetime breast and ovarian cancer risk, BRCA1?","Breast ~72%, ovarian ~44%."],["Lifetime breast and ovarian cancer risk, BRCA2?","Breast ~69%, ovarian ~17%."],["Which BRCA gene carries more male breast cancer risk?","BRCA2 (7–12% vs 1.2%)."],["Breast surveillance for BRCA-positive women?","Annual mammogram from 30 plus breast MRI (High-Risk OBSP, 30–69); option of prophylactic mastectomy."],["When should BRCA carriers have tubes and ovaries removed?","By 35 for BRCA1, by 40 for BRCA2."],["Surveillance for BRCA-positive men?","Clinical breast exam every 6–12 months; DRE and PSA yearly from 45; annual physical."],["Minimum scope of a cancer family history?","Three generations on both maternal and paternal sides, with cancer types and ages."],["Define penetrance.","The proportion of carriers of a variant who express the trait (develop cancer)."],["Five features of hereditary cancer?","Early onset; multiple primaries in one person; many relatives over generations on one side; syndrome pattern; ethnic background (e.g. Ashkenazi)."],["BRCA carrier frequency in Ashkenazi Jews?","About 1 in 40."],["Five ACMG variant categories?","Pathogenic, likely pathogenic, variant of uncertain significance, likely benign, benign."],["How often is a VUS found in BRCA testing, and what type?","~3–5% of tests, mostly missense variants."],["Does a VUS change management?","No; recheck periodically in case it is reclassified."],["Kiaria's BRCA1 c.68_69del: type and class?","A deletion causing a frameshift (p.Glu23Valfs*17); pathogenic (Ashkenazi founder mutation)."],["Kiaria's PALB2 c.3257G>A: type and class?","Missense; conflicting interpretations, treated as a VUS."],["Four criteria for referral to genetics?","History suggests a hereditary mutation; a test exists and can be interpreted; results may change management; patient wants it."],["Whom should you test first in a family?","An affected relative, to find the familial mutation; then test unaffected relatives."],["Why avoid testing minors for adult-onset cancer genes? Exception?","Stigma and anxiety ('vulnerable child'); exception when disease starts in childhood and monitoring works, e.g. FAP (sigmoidoscopy from 10)."],["Who tells Kiaria's siblings about her BRCA1 result?","Kiaria herself, helped by a family information letter; they can then seek counselling."]]}
,
{id:"w6-screen", title:"Well Person Care and Screening for Cancer", who:"Dr. Theodosios Karaouzas", y:3, mins:12,
big:"Screening looks for early cancer or precancer in people with no symptoms; Ontario screens breast (mammogram q2y 40–74, annual with MRI if high risk 30–69), colon (FIT q2y 45–74), and cervix (HPV test q5y from 25), but does not run a PSA program for prostate.",
los:["Discuss the principles of cancer screening","Outline specific cancer screening guidelines for prostate, breast, colorectal and cervical cancer","Use knowledge of cancer screening programs in Canada to prepare cancer screening plans for adults with diverse risk profiles"],
secs:[
{t:"What screening is, and the principles behind it", lo:[1], y:"H", h:`
<p class="why">Every guideline in this lecture is the six principles applied to one cancer; knowing them lets you argue for or against a test.</p>
<p><b>Screening</b> identifies <span class="k">asymptomatic</span> people in a defined population who may have early-stage disease or <b>precancerous lesions</b>, before symptoms appear. Goal: <span class="k">reduce morbidity and mortality through early detection and treatment</span>.</p>
<p><b>Screening vs early diagnosis</b>: screening is a service for a <b>healthy population</b> before symptom onset; early diagnosis is for <b>people with symptoms</b>. A symptomatic patient gets diagnostic tests, not screening.</p>
<table class="tbl"><tr><th>Principle (after Wilson and Jungner, WHO 1968)</th><th>Means</th></tr>
<tr><td>1. Right population</td><td>Asymptomatic people at sufficient risk (age, sex, family history, genetics, environment); not for diagnosis</td></tr>
<tr><td>2. Right test</td><td><b>Sensitive</b> (detects disease when present), <b>specific</b> (rules it out when absent), acceptable, cost-effective, safe</td></tr>
<tr><td>3. Evidence of effectiveness</td><td>Must <span class="k">reduce disease-specific mortality</span> (ideally all-cause), shown by RCTs or systematic reviews</td></tr>
<tr><td>4. Benefits vs harms</td><td>Benefit: earlier treatment, better outcomes. Harms: <span class="k">overdiagnosis</span>, false positives/negatives, anxiety, unnecessary procedures, complications</td></tr>
<tr><td>5. Implementation and follow-up</td><td>Invitation and recall, follow-up of abnormal results, timely referral, program evaluation</td></tr>
<tr><td>6. Population health orientation</td><td>Part of an <b>organized</b> public health strategy, not opportunistic care alone; equity, access, informed choice</td></tr></table>
<p class="small">The slides spell it "Wilson and Junger" and "principals"; the 1968 WHO report is Wilson and Jungner's. Guidelines change often and some are controversial: these are the Ontario versions current as of August 2026.</p>
`},
{t:"Breast cancer screening (OBSP)", lo:[2,3], y:"H", h:`
<p class="why">The most examined program, and its starting age just changed. Learn both tracks with ages, test and interval.</p>
<p>"Women" here means women, Two-Spirit, trans and non-binary people <b>assigned female at birth</b>, and transfeminine people who have used feminizing hormones for <b>at least 5 years in a row</b>.</p>
<table class="tbl"><tr><th></th><th>Average risk</th><th>High risk</th></tr>
<tr><td>Age</td><td><span class="k">40–74</span> (from Oct 2024; previously 50–74)</td><td><span class="k">30–69</span></td></tr>
<tr><td>Test</td><td><span class="k">Mammogram</span></td><td><span class="k">Mammogram ± breast MRI ± breast US</span></td></tr>
<tr><td>Interval</td><td><span class="k">Every 2 years</span></td><td><span class="k">Every year</span></td></tr>
<tr><td>Who</td><td>No symptoms, no personal history of breast cancer, no mastectomy, no screening mammogram in the last 11 months</td><td>Known mutation (BRCA1, BRCA2, TP53, PALB2); first-degree relative of a carrier; personal or family history of breast or ovarian cancer; chest radiation (e.g. Hodgkin lymphoma) before 30 and ≥8 years ago</td></tr></table>
<p><b>What it means in numbers.</b> For every <b>200 mammograms</b>, <span class="k">18 are abnormal and need more tests, and 1 new cancer is found</span>. Dense breasts make cancer harder to see.</p>
<table class="tbl"><tr><th>Per 1000 people screened for 10 years</th><th>Age 40–49</th><th>Age 50–59</th></tr>
<tr><td>Extra tests but no cancer</td><td>368 (55 biopsies)</td><td>366 (46 biopsies)</td></tr>
<tr><td>Overdiagnosed (treated for a cancer that would not have caused harm)</td><td>2</td><td>2</td></tr>
<tr><td>Breast cancer deaths prevented</td><td>up to 1</td><td>up to 2</td></tr></table>
<p><b>Controversy</b>: starting at 40 increases false positives → more imaging, biopsies, surgery, anxiety and cost.</p>
<p><b>Equity</b>: no ethnicity-specific recommendations, but non-white women are diagnosed and die younger; Black women (40–49) and First Nations and Métis women (60–69) have higher death rates, and Black women more aggressive subtypes. Filipina and Arab women have higher incidence (not death). These gaps come from <b>systemic racism and health disparities</b>, not biology alone; tell patients so they can make informed choices.</p>
`},
{t:"Colorectal cancer screening", lo:[2,3], y:"H", h:`
<p class="why">Know the test, the interval, who is not "average risk", and that symptoms take you off the screening track entirely.</p>
<p><b>Average risk</b> (Ontario): age <span class="k">45–74</span>, asymptomatic, no first-degree relative with colorectal cancer, no personal history of colorectal cancer, Crohn's colitis or ulcerative colitis, no polyps needing surveillance, OHIP coverage.</p>
<ol class="steps"><li><span class="k">FIT (fecal immunochemical test) every 2 years</span>, done at home and dropped off or mailed (best within 2 days).</li><li>Normal → repeat FIT in 2 years.</li><li><b>Abnormal</b> → <span class="k">colonoscopy within 8 weeks</span>.</li><li>Normal colonoscopy → back to FIT in 10 years; abnormal → treatment or surveillance.</li></ol>
<div class="cmp"><div><h5>Increased risk</h5><ul><li><span class="k">One first-degree relative diagnosed before 60, or two or more at any age</span></li><li>Screen with <b>colonoscopy</b> from <span class="k">age 40 or 10 years before the relative's diagnosis</span>, whichever comes first</li><li>Suspected hereditary syndrome → genetics referral</li></ul></div><div><h5>Symptoms (e.g. rectal bleeding, anemia)</h5><ul><li>Not screening: <span class="k">refer to a specialist</span></li><li><span class="k">Do not use FIT</span> in symptomatic patients</li></ul></div></div>
<p class="small">The slides call FIT a "fecal immunohistochemistry test"; it is the fecal <i>immunochemical</i> test. The knowledge-check answer says one or more first-degree relatives with colorectal cancer makes you "not average risk", while the pathway slide sets the colonoscopy threshold at one relative diagnosed before 60 or two at any age.</p>
`},
{t:"Cervical cancer screening", lo:[2,3], y:"H", h:`
<p class="why">This program changed in 2025 (HPV test replaced the Pap). Expect interval and pathway questions.</p>
<p><b>Test</b>: <span class="k">HPV cervical swab</span>, genotyping for <b>HPV 16, 18/45</b> and other high-risk types. It <b>replaced cytology (Pap) as the primary test in March 2025</b>. A speculum exam with a cervical brush sample is still needed.</p>
<p><b>Who</b>: people with a cervix, <span class="k">age 25 and older</span>, who have ever been sexually active, and are asymptomatic.</p>
<p><b>When</b>: <span class="k">every 5 years</span> if normal (previously 3); <span class="k">every 3 years if immunocompromised</span> (previously yearly).</p>
<table class="tbl"><tr><th>Result</th><th>Next step</th></tr>
<tr><td>HPV negative</td><td>Routine screening in 5 years (3 if immunocompromised), or stop if cessation criteria met</td></tr>
<tr><td>HPV positive, <b>type 16 or 18/45</b></td><td><span class="k">Colposcopy</span></td></tr>
<tr><td>HPV positive, other high-risk type</td><td>Lab does <b>reflex cytology</b>: high-grade cytology → colposcopy; normal or low-grade → repeat test in 2 years (then HPV negative → routine; HPV positive → colposcopy)</td></tr></table>
<p><b>Stopping</b>: at <b>65–69</b>, stop after one negative HPV test in that window (unless immunocompromised, or recently discharged from colposcopy without meeting the return criteria: continue to 74). Not screened at 65–69 → screen until 74. HPV positive at 70–74 → colposcopy, then stop if negative. <span class="k">75 and older: not recommended</span>, but any visible abnormality or symptom must still be investigated.</p>
`},
{t:"Prostate cancer screening", lo:[2,3], y:"H", h:`
<p class="why">The guideline is "don't, by default": know who recommends against PSA screening and who instead advises a shared decision.</p>
<p><b>Test</b>: prostate-specific antigen (PSA). <b>Ontario (2026) recommends against routine PSA screening.</b></p>
<ul><li><b>Cancer Care Ontario</b>: does <b>not</b> support an organized population-based program, because of <b>overdiagnosis and overtreatment</b>.</li>
<li><b>Canadian Task Force (CTFPHC)</b>: recommends <span class="k">against PSA screening for men of all ages</span>; the small benefit is outweighed by harms. To save one life, <b>27 more men</b> would be diagnosed with prostate cancer.</li>
<li><b>Canadian (CUA) and American (AUA) Urological Associations</b>: <span class="k">shared decision-making</span>, starting at <b>40 for men at increased risk</b>.</li></ul>
<p><b>Increased risk</b>: family history over several generations or <span class="k">≥1 first-degree relative with prostate cancer (RR 2.53)</span>; <span class="k">Black men (RR 1.63)</span>. There is not yet enough evidence for a specific screening recommendation for them.</p>
<p><b>Average risk</b>: avoid PSA testing in men with little to gain: <span class="k">over 70, or life expectancy under 15 years</span>.</p>
<table class="tbl"><tr><th>ERSPC: 1000 men aged 55–69 screened for 13 years (PSA ≥3.0)</th><th>Men</th></tr>
<tr><td>Negative PSA</td><td>720</td></tr>
<tr><td>Positive PSA, no cancer found (false positive)</td><td>178 (4 with serious biopsy complications)</td></tr>
<tr><td>Diagnosed with prostate cancer</td><td>102, of whom <b>33 overdiagnosed</b></td></tr>
<tr><td>Die of prostate cancer despite screening</td><td>5</td></tr>
<tr><td>Escape prostate cancer death because of screening</td><td><span class="k">1</span></td></tr></table>
<p>The lecturer offers PSA to men with a family history, Black men and those who ask after a risk/benefit discussion, and uses PSA as <b>surveillance</b> rather than screening. Drawbacks: false positives and negatives, and natural history (within 15 years of diagnosis most die of other causes). PSA cannot tell aggressive from indolent cancers; MRI fusion and urine biomarkers may change this.</p>
`},
{t:"Building a screening plan", lo:[3], y:"H", h:`
<p class="why">Objective 3 is applied: given an age, anatomy and risk profile, say which programs apply and how.</p>
<table class="tbl"><tr><th>Cancer</th><th>Average risk</th><th>Higher risk</th></tr>
<tr><td><b>Breast</b></td><td>Mammogram q2y, 40–74</td><td>Mammogram ± MRI ± US yearly, 30–69</td></tr>
<tr><td><b>Colorectal</b></td><td>FIT q2y, 45–74</td><td>Colonoscopy from 40 or 10 years before relative's diagnosis</td></tr>
<tr><td><b>Cervical</b></td><td>HPV test q5y from 25 (if ever sexually active)</td><td>Immunocompromised: q3y</td></tr>
<tr><td><b>Prostate</b></td><td>No routine PSA</td><td>Shared decision from 40 (CUA/AUA)</td></tr></table>
<p>Always ask first: <span class="k">does the person have symptoms?</span> If so, it is a diagnostic work-up, not screening.</p>
<div class="case"><b>Kiaria</b> now has breast cancer and a BRCA1 mutation, so she is out of average-risk breast screening: her other breast is followed in the high-risk track (annual mammogram + MRI) unless she chooses mastectomy. She is due for <b>cervical</b> screening (HPV test every 5 years) and is not yet at the age for FIT.</div>
`}
],
rr:["Screening = asymptomatic population, early disease or precancer, to cut morbidity and mortality; symptoms → diagnosis instead.","Principles: right population, right test (sensitive, specific, acceptable, cheap, safe), mortality evidence, benefits > harms, follow-up system, organized and equitable.","Breast average: mammogram q2y, 40–74 (from Oct 2024). High risk: yearly mammogram ± MRI ± US, 30–69.","High-risk breast: BRCA1/2, TP53, PALB2; first-degree relative of carrier; personal/family breast or ovarian cancer; chest RT <30 and ≥8 y ago.","200 mammograms → 18 recalls, 1 cancer. Screening 1000 for 10 y prevents up to 1 (40s) or 2 (50s) deaths.","Colorectal average 45–74: FIT q2y; abnormal → colonoscopy within 8 weeks; normal scope → FIT in 10 y.","Increased CRC risk (FDR <60 or ≥2 FDR): colonoscopy from 40 or 10 y earlier. Symptoms: refer, no FIT.","Cervical: HPV test (since Mar 2025), ≥25, ever sexually active; q5y (q3y immunocompromised); 16/18/45 → colposcopy; stop ≥75.","Prostate: CCO and CTFPHC against PSA screening; CUA/AUA shared decision from 40 if increased risk (FDR RR 2.53; Black RR 1.63); avoid if >70 or <15 y life expectancy.","ERSPC per 1000: 178 false positives, 33 overdiagnosed, 1 death avoided."],
cards:[["Goal of cancer screening?","Reduce morbidity and mortality by finding early cancer or precancer in asymptomatic people."],["Screening vs early diagnosis?","Screening: healthy asymptomatic population. Early diagnosis: people with symptoms."],["Define sensitivity and specificity in screening.","Sensitivity: detects disease when present. Specificity: rules it out when absent."],["Outcome a screening test must improve?","Disease-specific mortality (ideally all-cause), shown in RCTs or systematic reviews."],["Name four harms of screening.","Overdiagnosis, false positives/negatives, anxiety, unnecessary procedures and complications."],["Average-risk breast screening in Ontario?","Mammogram every 2 years, age 40–74."],["When did OBSP lower the start age to 40?","October 2024 (previously 50)."],["High-risk breast screening?","Yearly mammogram ± breast MRI ± breast ultrasound, age 30–69."],["Four ways to be high risk in the OBSP?","Known gene mutation (BRCA1/2, TP53, PALB2); first-degree relative of a carrier; personal/family history of breast or ovarian cancer; chest radiation before 30 and ≥8 years ago."],["Out of 200 mammograms, how many are abnormal and how many cancers?","18 abnormal needing more tests; 1 cancer."],["Breast cancer deaths prevented per 1000 screened for 10 years in their 40s? 50s?","Up to 1; up to 2."],["Colorectal screening test and interval for average risk?","FIT every 2 years, age 45–74."],["Next step after an abnormal FIT?","Colonoscopy within 8 weeks."],["After a normal colonoscopy following abnormal FIT?","Return to FIT in 10 years."],["Who needs colonoscopy screening instead of FIT?","One first-degree relative with colorectal cancer before 60, or two or more at any age: from 40 or 10 years before the relative's diagnosis."],["Should FIT be used for rectal bleeding or anemia?","No; refer to a specialist."],["Primary cervical screening test in Ontario now?","HPV cervical swab test (replaced Pap cytology in March 2025)."],["Who gets cervical screening?","People with a cervix, 25 and older, ever sexually active, asymptomatic."],["Cervical screening interval: average vs immunocompromised?","Every 5 years vs every 3 years."],["HPV 16 or 18/45 positive: next step?","Colposcopy."],["HPV positive for another high-risk type: next step?","Reflex cytology: high grade → colposcopy; normal or low grade → repeat in 2 years."],["When can cervical screening stop?","At 65–69 after a negative HPV test (unless immunocompromised); not recommended at 75+."],["Ontario position on PSA screening?","Recommends against routine PSA screening (CCO, CTFPHC)."],["Which groups advise shared decision-making for PSA?","Canadian and American Urological Associations, from 40 in increased-risk men."],["Two groups at increased prostate cancer risk and their RR?","First-degree relative with prostate cancer (RR 2.53); Black men (RR 1.63)."],["Which men should avoid PSA testing?","Over 70, or life expectancy under 15 years."],["Per CTFPHC, how many extra diagnoses to save one life with PSA?","27."],["ERSPC per 1000 men: false positives, overdiagnosed, deaths avoided?","178; 33; 1."]]}
]},
{name:"4 · Reading and sharing the pathology report", lectures:[
{id:"w6-pathrep", title:"Communication of Pathology Report to Patient", who:"Drs. Cady Zeman & Phillip Blanchette", y:2, mins:10,
big:"The requisition is your consult to the pathologist (good in, good out), the report speaks in a graded code of certainty, unusual results need a phone call or tumour board, and for the patient you translate stage, grade, margins and receptors into plain words and a plan.",
los:["Demonstrate how to appropriately complete a pathology requisition","Interpret common phrases pathologists use to communicate uncertainty in pathology reports","List examples of scenarios when clinicians and pathologists should communicate directly with one another (beyond the requisition and pathology report)"],
secs:[
{t:"The pathology requisition is a consultation", lo:[1], y:"H", h:`
<p class="why">A blank "Clinical Information" box can change a diagnosis. Know what goes in it.</p>
<p>The <b>Anatomical Pathology Consultation Request Form</b> asks for patient identification (addressograph), <b>ischemic time</b> (large organs), date and time of procurement and of formalin, exact site of each specimen, and <b>Clinical Information</b>. It is a <span class="k">consultation with a colleague</span>, no different from any clinical consult.</p>
<p><b>Under Clinical Information, give:</b></p>
<ul><li>Relevant <b>clinical and imaging</b> information</li><li><b>Reason</b> for the test</li><li><b>Diagnostic possibilities</b></li><li>Any <b>pitfalls</b></li><li>Any <b>ancillary tests</b> needed</li><li><span class="k">Any past history of cancer</span></li></ul>
<p><b>Why it gets skipped:</b> clinicians are busy and don't fill it in, or delegate it to someone who knows the patient less; a belief that pathologists can just look it up; and "I don't want to bias the pathologist."</p>
<p>Pathologists do review the chart before reporting, but <b>redundancy reduces error</b>, in pathology as everywhere in medicine. The requisition is the clinician's chance to add that redundancy. Withholding relevant information is at best frustrating and time-consuming, at worst <span class="k">dangerous for the patient</span>, with possible medicolegal consequences.</p>
<p class="mn"><b>GIGO</b>: garbage in = garbage out; good in = good out.</p>
`},
{t:"Reading the report and the uncertainty code", lo:[2], y:"H", h:`
<p class="why">These phrases are a ranked scale. Misreading "suspicious" as "positive" (or "atypia" as "negative") changes what you tell the patient.</p>
<p>At a minimum, read the <b>Diagnosis</b> and any <b>Comment or synoptic report</b> referenced in the diagnosis line.</p>
<ul><li><b>Synoptic</b> (standardized checklist) reports suit diagnoses that fit a template, such as a cancer resection.</li>
<li><b>Narrative</b> reports are used where there is ambiguity and "shades of grey".</li></ul>
<p>The pathologist's "code" for certainty, from highest to lowest risk of malignancy:</p>
<ol class="steps"><li><span class="k">Positive for malignancy</span></li><li><b>Suspicious for malignancy</b></li><li><b>Atypia present, cannot exclude malignancy</b></li><li><b>Atypia present, favour reactive</b></li><li><span class="k">Negative for malignancy</span></li></ol>
<p class="small">The slide shows only the order with a "risk of malignancy" arrow; what follows each phrase (repeat biopsy, excision, discussion) is a clinical decision, often made with the pathologist.</p>
`},
{t:"When to talk beyond the requisition and report", lo:[3], y:"H", h:`
<p class="why">Objective 3 is a list; learn the five triggers.</p>
<p>Pathologist and clinician can feel like Mars and Venus. Bridge them directly, by phone or at a <b>multidisciplinary team (MDT) meeting</b> (tumour board), when there is:</p>
<ol class="steps"><li>An <span class="k">unusual or ambiguous result</span></li><li><span class="k">Clinical-pathological non-concordance</span> (the tissue doesn't fit the picture)</li><li><b>Missing information</b></li><li>A <b>rare diagnosis</b></li><li>An <b>urgent result</b> needed</li></ol>
<div class="case"><b>Kiaria after surgery:</b> her pre-op axillary node FNAB was a <b>false negative</b> (the sentinel node was positive), and the <b>posterior margin was equivocal</b> (positive or close). Both are unusual or ambiguous findings in an already complex case (young, BRCA-positive, unexpected node positivity): material for an MDT discussion.</div>
`},
{t:"A cautionary tale: communication gone awry", lo:[1,3], y:"H", h:`
<p class="why">A true story that shows exactly how one missing line on a requisition changes a diagnosis, its prognosis and its treatment.</p>
<ol class="steps"><li>A lung lobe and nodes from a 57-year-old woman arrive with the clinical information "<b>lung cancer</b>".</li><li>The pathologist checks the chart: heavy smoker; all pre-op work-up favours primary lung cancer.</li><li>After slides and immunostains: "<b>poorly differentiated squamous cell carcinoma of the lung, pT3N0</b>".</li><li>Unknown to the pathologist: <b>10 years earlier she had a radical hysterectomy for stage 3 squamous cell carcinoma of the cervix</b>.</li><li>The differential becomes <span class="k">primary lung SCC vs metastatic cervical SCC</span>, with different prognosis and treatment.</li><li>The oncologist phoned; more studies; the report was revised: most likely <b>metastatic SCC of cervical origin</b>.</li></ol>
<p><b>Why it happened:</b> the requisition history was inaccurate and incomplete; the cervical cancer was treated at another hospital and not prominent in the chart; the pathologist missed it in the surgeon's dictated notes; all investigations pointed to lung, and she had a lung cancer operation; and <span class="k">squamous cell carcinomas of lung and cervix look the same</span> with routine stains.</p>
<p class="mn"><b>Lessons:</b> never be afraid to ask questions; always be responsive to and respectful of questions asked of you; give the pathologist the history; know the uncertainty code; recognize when to call; collaborate; admit when you don't know.</p>
`},
{t:"Kiaria's report: stage, grade, margins and receptors", lo:[2], y:"H", h:`
<p class="why">This is how a report becomes a prognosis and a treatment plan, and what you'll be explaining at the bedside.</p>
<div class="case"><b>Kiaria's pathology:</b> 2 cm invasive carcinoma · grade 2 · <b>1 of 2 lymph nodes positive</b> · margin positive or very close (posterior) · <b>ER 91–100% positive</b> · <b>PR 41–50% positive</b> · <b>HER2 negative</b>. <b>Stage II</b>.</div>
<p><b>TNM staging</b>: <b>T</b> = tumour size, <b>N</b> = lymph node status, <b>M</b> = metastasis.</p>
<table class="tbl"><tr><th>Breast cancer stage</th><th>5-year overall survival</th></tr>
<tr><td>I</td><td>100%</td></tr><tr><td><b>II</b></td><td><span class="k">93%</span></td></tr><tr><td>III</td><td>72%</td></tr><tr><td>IV</td><td>22%</td></tr></table>
<div class="cmp"><div><h5>Traditional pathology</h5><ul><li>Site of origin</li><li>Histology</li><li>Cancer staging</li></ul></div><div><h5>Molecular pathology</h5><ul><li>Cancer receptors and oncogenes (breast: <span class="k">ER, PR, HER2</span>)</li><li>Molecular signatures to guide use of chemotherapy</li></ul></div></div>
<p><b>Pearls of pathology</b></p>
<ul><li><b>Size</b>: small does not always mean no risk, especially <span class="k">triple-negative and HER2-positive</span> breast cancers. (A patient advocate helped Ontario fund Herceptin for small HER2-positive tumours.)</li>
<li><b>Margins</b>: for cancer surgery to succeed, no cancer cells can be left behind. Positive or close margins → <span class="k">re-excision and/or radiation</span>.</li>
<li><b>Metastasis</b> is not always incurable: hematologic malignancies, testicular cancer, oligometastases, and patients with a complete response to immunotherapy.</li></ul>
<p class="small">The slide writes "TMN staging"; the system is TNM.</p>
`},
{t:"Translating pathology into plain language", lo:[2], y:"H", h:`
<p class="why">The patient hears your translation, not the report. These two tables and the bedside rules are what the OSCE looks for.</p>
<table class="tbl"><tr><th>Report</th><th>Medical jargon</th><th>Description</th><th>Lay language</th></tr>
<tr><td>High grade</td><td>Poorly differentiated</td><td>Highly proliferative</td><td>Aggressive, fast growing</td></tr>
<tr><td>Low grade</td><td>Well differentiated</td><td>Indolent</td><td>Less aggressive, slow growing</td></tr></table>
<table class="tbl"><tr><th>Intent</th><th>Definition</th><th>Role</th><th>Curative?</th></tr>
<tr><td><b>Neoadjuvant</b></td><td>Systemic treatment or radiation <b>before surgery</b></td><td>Shrink large tumours before surgery</td><td><span class="k">Yes</span></td></tr>
<tr><td><b>Adjuvant</b></td><td>Systemic treatment or radiation <b>after surgery</b></td><td>Treat micrometastatic disease</td><td><span class="k">Yes</span></td></tr>
<tr><td><b>Palliative</b></td><td>Systemic therapy or radiation to control disease</td><td>Improve symptoms and quality of life, extend survival</td><td><span class="k">No</span></td></tr></table>
<p><b>Avoid jargon</b>: not "metastasized" but "<b>your cancer cells have spread or travelled</b>".</p>
<p><b>Bedside manner</b></p>
<ul><li>First find out what the patient knows, <b>in their own words</b>.</li><li>Gauge how much they want to know and share accordingly.</li><li>Be honest and accurate; medicine is not an exact science.</li><li><span class="k">We are poor at predicting survival</span>: give approximations (days, months, years), avoid exact predictions.</li><li>Tailor the style: a young patient with a PhD in molecular biology may want the details; an 85-year-old with new lung cancer may say "just give me the plan".</li></ul>
`}
],
rr:["Requisition = consultation: give clinical and imaging info, reason, differential, pitfalls, ancillary tests, any past cancer.","Redundancy reduces error; withholding history is dangerous and medicolegal. GIGO: good in, good out.","Read at least the Diagnosis and the Comment or synoptic report; synoptic for standard diagnoses, narrative for grey areas.","Certainty code (high → low risk): positive, suspicious, atypia cannot exclude malignancy, atypia favour reactive, negative.","Talk directly (phone, MDT) for: unusual/ambiguous result, clinicopathological non-concordance, missing info, rare diagnosis, urgent result.","Cautionary tale: lung SCC was metastatic cervical SCC; history missing from requisition; SCCs of lung and cervix look alike.","Kiaria: 2 cm, grade 2, 1/2 nodes, close/positive margin, ER+ PR+ HER2−, stage II (5-year OS 93%).","Breast stage survival: I 100%, II 93%, III 72%, IV 22%.","Small tumours can still be risky (triple-negative, HER2+); close/positive margin → re-excision and/or radiation; some metastatic cancers are curable.","Neoadjuvant (before surgery, shrink) and adjuvant (after, micrometastases) are curative; palliative is not. Say 'spread', not 'metastasized'."],
cards:[["Why is the pathology requisition a consultation?","It is how the clinician asks a colleague (the pathologist) a clinical question, like any consult."],["Six things to put under Clinical Information?","Clinical and imaging info, reason for the test, diagnostic possibilities, pitfalls, ancillary tests, past history of cancer."],["Common reasons the requisition is left blank?","Busy clinicians, delegation to someone less informed, belief the pathologist can look it up, fear of biasing the pathologist."],["What does GIGO mean here?","Garbage in = garbage out (and good in = good out): report quality depends on clinical information."],["Minimum parts of a pathology report to read?","The Diagnosis and any Comment or synoptic report referenced in it."],["Synoptic vs narrative reports?","Synoptic: standardized checklist for diagnoses that fit a template. Narrative: for ambiguous, grey-zone diagnoses."],["Rank the uncertainty phrases from highest to lowest risk.","Positive; suspicious for malignancy; atypia, cannot exclude malignancy; atypia, favour reactive; negative."],["Five reasons to talk to the pathologist directly?","Unusual or ambiguous result, clinicopathological non-concordance, missing information, rare diagnosis, urgent result."],["What is an MDT?","A multidisciplinary team meeting (tumour board) where specialists review complex cases together."],["Two ambiguous findings in Kiaria's surgical pathology?","False-negative pre-op axillary FNAB (positive sentinel node) and an equivocal posterior margin."],["In the cautionary tale, what was the missing history?","Stage 3 squamous cell carcinoma of the cervix treated by radical hysterectomy 10 years earlier."],["Why couldn't the pathologist tell lung from cervical SCC?","They look the same under the microscope with routine stains and investigations."],["Two lessons of the cautionary tale?","Never be afraid to ask questions; always be responsive to and respectful of questions asked of you."],["What do T, N and M stand for?","Tumour size, lymph node status, metastasis."],["5-year overall survival for breast cancer by stage?","I 100%, II 93%, III 72%, IV 22%."],["Kiaria's receptor status?","ER 91–100% positive, PR 41–50% positive, HER2 negative."],["Traditional vs molecular pathology?","Traditional: site, histology, stage. Molecular: receptors and oncogenes, molecular signatures for chemotherapy decisions."],["Which small breast cancers still carry risk?","Triple-negative and HER2-positive."],["What is done for a positive or close margin?","Surgical re-excision and/or radiation."],["Name metastatic cancers that may still be curable.","Hematologic malignancies, testicular cancer, oligometastases, complete responders to immunotherapy."],["Lay translation of 'poorly differentiated, high grade'?","Aggressive, fast growing."],["Define neoadjuvant therapy.","Systemic treatment or radiation before surgery, to shrink the tumour (curative intent)."],["Define adjuvant therapy.","Systemic treatment or radiation after surgery, to treat micrometastatic disease (curative intent)."],["Is palliative therapy curative?","No: it aims to improve symptoms and quality of life and extend survival."],["How should you phrase 'metastasized' to a patient?","'Your cancer cells have spread or travelled.'"],["How should you talk about prognosis?","Approximately (days, months, years); avoid exact predictions, which are often wrong."],["First step in breaking down a pathology result with a patient?","Find out what they already know, in their own words, and how much they want to know."]]}
]}
]});

// Week 7 · The Older Adult (Oct 13–15, 2026)
// Module 23 (Periodic Health Encounter for Older Adults) has not arrived; it belongs in group 1 as id "w7-phe".
BK.weeks.push({n:7, title:"The Older Adult: Aging, Mind and Function", blurb:"How to tell normal aging from disease, how to take a geriatric history, how to screen mood and cognition and sort normal aging from MCI, dementia, delirium and depression, why frailty and falls matter, who on the team helps, and a first approach to localizing a lesion in the nervous system.", groups:[
{name:"1 · Aging and the geriatric assessment", lectures:[
{id:"w7-aging", title:"Growing Older: Normal Aging to Disease", who:"Dr. Alishya Burrell", y:3, mins:9,
big:"Normal aging shrinks every system's reserve (homeostenosis) but does not by itself cause disease; a change only counts as aging if it is cumulative, progressive, universal, intrinsic and deleterious, so incontinence, hypertension or memory loss must never be written off as 'just getting old'.",
los:["Explain the impact of ageism on the care older adults receive","Define healthy aging and the factors and behaviors associated with healthy aging and longevity","Define life-span and life-expectancy and describe these within the Canadian context","Apply the 5 criteria required to attribute a biologic impairment to aging in order to discriminate between aging and disease","Define the terms age related changes, disease related changes and usual aging","Summarize the physiological and anatomical changes that occur in humans due to aging","Explain how age related changes increase an older adult's risk of falls"],
secs:[
{t:"Ageism and what it does to care", lo:[1], y:"M", h:`
<p class="why">Ageism is the reason treatable disease gets missed in older adults: both the patient and the doctor can blame the symptom on age.</p>
<p><b>Ageism</b> = negative <i>or positive</i> stereotypes, prejudice or discrimination against (or to the advantage of) older people because of their chronological age or because they are seen as "old" (Larsen and Solem, 2009). It is common and shaped by the media.</p>
<div class="cmp"><div><h5>Patients may</h5><ul><li>Under-report symptoms</li><li>Put <span class="k">incontinence, cognitive decline and hypertension</span> down to normal aging and not seek treatment</li></ul></div><div><h5>Physicians may</h5><ul><li><span class="k">Fail to separate age changes from treatable disease</span> and under-treat</li><li>Ration resources</li><li>Avoid older adults</li></ul></div></div>
<p class="mn">Alex Comfort: "Old people are people who have lived a certain number of years and that is all."</p>
`},
{t:"Healthy aging and living to 100", lo:[2], y:"M", h:`
<p class="why">These are the lifestyle targets you'll counsel on, and the BMI point is a classic trap: in later life, thin is not protective.</p>
<p><b>Health</b> (WHO): complete physical, mental and social wellbeing, not merely the absence of disease. <b>Healthy aging</b> (Health Canada): a <span class="k">life-long process</span> of optimizing opportunities to improve and preserve health, wellness, independence and quality of life, and of managing life transitions well.</p>
<table class="tbl"><tr><th>Behaviour linked to healthy aging</th><th>Detail on the slide</th></tr>
<tr><td>No smoking</td><td>A substantial smoking history is rare in centenarians</td></tr>
<tr><td>Diet</td><td>High in plants, nuts and legumes; Mediterranean; no snacking between meals</td></tr>
<tr><td>Weight</td><td><span class="k">BMI 24–30 in later life</span> (not the 18.5–24.9 target for younger adults)</td></tr>
<tr><td>Sleep</td><td>7–8 hours a night</td></tr>
<tr><td>Alcohol</td><td>Limited</td></tr>
<tr><td>Exercise</td><td><span class="k">150 min/week aerobic</span>, resistance training 2×/week, balance training if mobility problems</td></tr>
<tr><td>Social</td><td>Stay socially engaged</td></tr></table>
<p class="small">Why a higher BMI: in an older adult a low BMI can reflect chronic disease and frailty, while a BMI of 24–30 is linked with living longer.</p>
<p><b>Things that don't work in humans:</b> recombinant <b>growth hormone</b> (GH and IGF-1 fall with age) raised lean mass and cut fat but did <span class="k">not improve strength or function</span>. <b>Caloric restriction</b> lowers oxidative damage and lengthens life in animals, but there is <b>no evidence</b> it does in people.</p>
<p><b>Centenarians</b> (age 100+): about 1 in 10,000 in Western society; women outnumber men <b>5:1</b>. The New England Centenarian Study found most centenarians did <i>not</i> have Alzheimer disease, rarely got common late-life diseases and bounced back better. Linked factors: lean, rarely heavy smokers, women who naturally had a child after 40 (4× as likely), a first-degree relative who lived very long (50%), low neuroticism and high extraversion, longevity genes.</p>
<ul><li>Their offspring have 62% lower all-cause mortality and 85% lower heart disease mortality than controls.</li>
<li>Lifestyle and environment matter most for reaching the <b>mid-80s</b>; beyond that <span class="k">genetics matters more</span> ("pick your parents well").</li>
<li>281 genetic markers (pointing to at least 130 genes) predict reaching 105+ with 85% accuracy. Centenarians carry as many disease-risk variants as anyone; their edge seems to come from longevity-associated variants.</li></ul>
`},
{t:"Life span, life expectancy and Canada's aging population", lo:[3], y:"H", h:`
<p class="why">Two terms people mix up, and the demographic shift that means most of your career will be spent caring for older adults.</p>
<div class="cmp"><div><h5>Life span</h5><p>The <span class="k">maximum</span> age a species can reach, set by its oldest documented individual. Human life span = <span class="k">122 years</span> (Jeanne Calment, 1875–1997).</p></div><div><h5>Life expectancy</h5><p>The <span class="k">average</span> number of years a person can expect to live, based on year of birth and current age.</p></div></div>
<p><b>Canada's pyramid is becoming a rectangle.</b> Immigration, the post-war baby boom, falling infant mortality, then a falling birth rate and rising life expectancy have reshaped the population:</p>
<table class="tbl"><tr><th>When</th><th>Children : older adults</th></tr>
<tr><td>Mid-1950s</td><td>4 : 1</td></tr>
<tr><td>Now</td><td>1 : 1</td></tr>
<tr><td>2050 (projected)</td><td><span class="k">1 : 2</span></td></tr></table>
<p>Because older adults also use the health system more, <span class="k">most physicians will spend more than 50% of their time</span> caring for older adults.</p>
<div class="case">George, 85, the youngest of 13, has 5 children and 8 grandchildren: fewer children per family, lower infant mortality and longer life expectancy in one family tree.</div>
`},
{t:"Aging or disease? Strehler's five criteria", lo:[4,5], y:"H", h:`
<p class="why">The core skill of the lecture: before you call a change "normal aging", check it against all five criteria. If it fails any, look for disease.</p>
<p><b>Normal aging (Strehler, 1962)</b> is gradual biological impairment that meets <span class="k">all 5 criteria</span>:</p>
<table class="tbl"><tr><th>Criterion</th><th>Meaning</th></tr>
<tr><td><b>C</b>umulative</td><td>Builds up over time</td></tr>
<tr><td><b>P</b>rogressive</td><td>Gets steadily worse</td></tr>
<tr><td><b>U</b>niversal</td><td>Happens to <span class="k">everyone</span> in the species</td></tr>
<tr><td><b>I</b>ntrinsic</td><td>Would happen even in a perfect environment</td></tr>
<tr><td><b>D</b>eleterious</td><td>Compromises normal biological function</td></tr></table>
<table class="tbl"><tr><th>Term</th><th>Definition</th><th>Example from the notes</th></tr>
<tr><td><b>Age related change</b></td><td>Occurs universally in a species as the individual ages</td><td>Presbycusis, osteopenia, diastolic dysfunction</td></tr>
<tr><td><b>Usual aging</b></td><td>Advanced age brings <span class="k">higher susceptibility to and prevalence of</span> certain diseases</td><td>Hypertension and osteoporosis are common in old age, but not universal</td></tr>
<tr><td><b>Disease related change</b></td><td>Caused by disease, not by growing older; <span class="k">not universal</span></td><td>Macular degeneration, COPD, peripheral neuropathy</td></tr></table>
<div class="case">Reno (81: heart disease, diabetes, strokes, osteoarthritis, 3 evening falls) and Antoinette (79: multiple cancers, osteopenia, glaucoma) ask "Is this just normal aging?" Only Antoinette's osteopenia is an age related change. Everything else is disease, and Reno's falls need a work-up.</div>
`},
{t:"What aging does to each system", lo:[5,6], y:"H", h:`
<p class="why">Exam questions give a finding and ask: normal aging or disease? This table is the answer key.</p>
<table class="tbl"><tr><th>System</th><th>Normal age changes</th><th>Bottom line</th><th>Not normal aging</th></tr>
<tr><td>Vital signs</td><td>Baroreceptors less responsive; poorer thermoregulation</td><td>More <span class="k">orthostatic hypotension</span>; over- or under-heating</td><td>Fever: always take it seriously</td></tr>
<tr><td>Volume</td><td>Less thirst; less ADH sensitivity and night-time ADH; more fat, less water; can't concentrate urine as well</td><td>Dehydration, orthostatic hypotension, nocturia</td><td></td></tr>
<tr><td>Musculoskeletal</td><td>Less muscle bulk and strength; bone loss; cartilage less watery</td><td>Mobile, but a smaller insult can take mobility away</td><td><span class="k">Osteoporosis</span> (osteopenia is normal)</td></tr>
<tr><td>Vision</td><td>Smaller pupils; thicker, stiffer lens; lower acuity and night vision; cataracts</td><td>Harder to see, especially at night</td><td>Macular degeneration</td></tr>
<tr><td>Hearing</td><td>Thicker tympanic membrane; presbycusis; poorer pitch and speech discrimination</td><td><span class="k">High-frequency loss is normal</span></td><td>Other patterns of hearing loss</td></tr>
<tr><td>Nervous system</td><td>Variable cortical neuron loss; fewer spinal cord neurons; lower brain weight</td><td>Less functional reserve</td><td>Peripheral neuropathy</td></tr>
<tr><td>Cardiovascular</td><td>Lower maximal heart rate; stiffer, slower-relaxing ventricles; blunted response to sympathetic drive</td><td><span class="k">Diastolic dysfunction is normal</span></td><td><span class="k">Hypertension</span></td></tr>
<tr><td>Respiratory</td><td>Less gas-exchange surface (loss of elastic tissue); FEV falls</td><td>Breathing should not be a problem</td><td>COPD</td></tr>
<tr><td>Immune</td><td>Weaker antibody response to vaccines; less skin allergic response</td><td>Infection can occur <span class="k">without fever or pus</span>; vaccines still matter (including for contacts)</td><td>Autoimmune disease</td></tr>
<tr><td>Genitourinary</td><td>Men: bigger prostate, less penile sensitivity. Women: less estrogen and progesterone, shorter urethra, thinner endometrium. Both: more involuntary bladder contractions, higher residual volume, smaller capacity</td><td>Older adults still want to be sexually active; bladders empty less completely</td><td><span class="k">Incontinence</span></td></tr></table>
`},
{t:"Homeostenosis: why aging raises the risk of falls", lo:[6,7], y:"H", h:`
<p class="why">This ties the system changes to the week's commonest presentation, the fall.</p>
<p><b>Homeostasis</b> = keeping the internal environment steady despite outside changes. <b>Homeostenosis</b> = the <span class="k">age-related narrowing of that ability because functional reserve shrinks</span>. The older adult copes fine at rest but has less room to absorb a stressor.</p>
<p>Age changes that push toward a fall:</p>
<ul><li><b>Vital signs and volume</b>: orthostatic hypotension, dehydration, nocturia (getting up at night)</li>
<li><b>Musculoskeletal</b>: less strength; a smaller insult costs mobility</li>
<li><b>Vision</b>: poor night vision</li></ul>
<div class="case">Back to Reno: aging alone narrowed his reserve, but it is his heart disease, diabetes, strokes and osteoarthritis that use up what is left. <span class="k">Normal aging raises fall risk somewhat; disease on top raises it exponentially.</span> Without those diseases he should have stayed independent.</div>
<p class="small">The full approach to a fall is in Frailty and Falls.</p>
`}
],
rr:["Ageism: patients blame incontinence, memory loss and hypertension on age; doctors under-treat, ration and avoid.","Healthy aging: no smoking, Mediterranean diet, BMI 24–30 in later life, 7–8 h sleep, little alcohol, 150 min/week aerobic + resistance 2×/week, social engagement.","Growth hormone and caloric restriction: no proven benefit to function or longevity in humans.","Life span = maximum age for the species (122, Calment); life expectancy = average expected years.","Children : older adults went 4:1 (1950s) → 1:1 now → 1:2 by 2050; >50% of physician time will be older adults.","Strehler's normal aging: cumulative, progressive, universal, intrinsic, deleterious (all five).","Age related = universal; usual aging = more disease with age; disease related = not universal.","Normal: presbycusis, osteopenia, diastolic dysfunction, cataracts, nocturia. Not normal: hypertension, osteoporosis, incontinence, macular degeneration, neuropathy, COPD.","Homeostenosis = shrinking reserve; aging raises fall risk a little, disease on top raises it exponentially."],
cards:[["Define ageism.","Negative or positive stereotypes, prejudice or discrimination against (or in favour of) older people based on age or on being seen as old."],["Three symptoms patients often wrongly blame on aging?","Incontinence, cognitive decline and hypertension."],["How does ageism change physician behaviour?","Failing to separate aging from treatable disease, under-treating, rationing resources and avoiding older adults."],["Health Canada's definition of healthy aging in a phrase?","A life-long process of optimizing opportunities to preserve health, wellness, independence and quality of life."],["Target BMI linked with longer life in older adults?","24–30 (a low BMI may signal chronic disease and frailty)."],["Exercise recommendation on the slide?","150 min/week aerobic activity, resistance training twice a week, balance training if mobility problems."],["Does growth hormone help older adults?","It raises lean mass and lowers fat but does not improve strength or function."],["Does caloric restriction extend human life?","No evidence in humans (only in some animals)."],["Female to male ratio of centenarians?","5:1."],["When does genetics take over from lifestyle in longevity?","After about the mid-80s."],["Life span vs life expectancy?","Life span = maximum age reached by the species (122 years in humans); life expectancy = average years expected from birth year and age."],["Children to older adults ratio projected for 2050 in Canada?","1 child : 2 older adults."],["Strehler's 5 criteria for normal aging?","Cumulative, progressive, universal, intrinsic, deleterious."],["Define usual aging.","Advanced age is often associated with increased susceptibility to and prevalence of certain diseases."],["Define disease related change.","A change due to disease, not merely growing older, and not universal."],["Osteopenia or osteoporosis: which is normal aging?","Osteopenia. Osteoporosis is disease."],["Diastolic dysfunction or hypertension: which is normal aging?","Diastolic dysfunction. Hypertension is not."],["Which type of hearing loss is normal with age?","High-frequency loss (presbycusis)."],["Why can infection be missed in older adults?","Afebrile infection is common; infection may occur without fever or pus."],["Why do older adults get nocturia and dehydration?","Less thirst, less ADH sensitivity and night ADH, poorer urine concentration, more fat relative to water."],["Define homeostenosis.","Age-related decline in homeostasis due to diminished functional reserve."],["Which normal age changes raise fall risk?","Orthostatic hypotension, volume changes/nocturia, loss of muscle strength, poorer (night) vision."]]}
,
{id:"w7-cga", title:"Comprehensive Geriatric History Explained", who:"Dr. Alishya Burrell", y:3, mins:11,
big:"A geriatric history adds what the usual history misses, organized by the 5Ms (Mind, Mobility, Medications, Multicomplexity, Matters most): who supports the patient, what they can still do (BADLs and IADLs), whether they actually take their pills, and the symptoms older adults don't volunteer.",
los:["Use the Geriatric 5Ms to frame the assessment of an older adult","Adapt the interview for hearing and visual impairment and know when a collateral history is needed","Take a geriatric social and functional history (BADLs and IADLs)","Take a comprehensive medication history: adherence, prescription and non-prescription drugs, immunizations, allergies and intolerances, and drug coverage","Complete a geriatric review of systems and know the parts of a Comprehensive Geriatric Assessment"],
secs:[
{t:"The Geriatric 5Ms and the CGA", lo:[1], y:"H", h:`
<p class="why">"Unsure where to start with an older adult? Fall back on the 5Ms." This is the frame for the whole week.</p>
<div class="case"><b>The "typical" history:</b> Doris, 79. PMH hypertension, asthma, osteoporosis. Meds ramipril 5 mg daily, alendronate 70 mg weekly. Widowed, non-smoker, rare alcohol. Complete, yet it misses almost everything that will decide her care.</div>
<table class="tbl"><tr><th>M</th><th>What the typical history missed about Doris</th></tr>
<tr><td><b>Multicomplexity</b></td><td>How well are her conditions controlled, and what impact do they have?</td></tr>
<tr><td><b>Medications</b></td><td>Has a comprehensive medication history been done?</td></tr>
<tr><td><b>Mobility</b></td><td>How does she function and get around at home?</td></tr>
<tr><td><b>Mind</b></td><td>Any concerns about her memory (and mood)?</td></tr>
<tr><td><b>Matters most</b></td><td>What does she value and prioritize?</td></tr></table>
<p>The <b>Comprehensive Geriatric Assessment (CGA)</b> takes longer than a usual assessment but is an <span class="k">evidence-based way to prevent deaths and nursing home admissions</span>.</p>
<p><b>Outline of the geriatric history:</b></p>
<ol class="steps"><li>Past medical history (<span class="k">including mental health</span>)</li><li>Medication history</li><li>Social history</li><li>Functional history</li><li>Geriatric review of systems</li></ol>
<p class="small">No objectives were listed for this module; the ones above are built from its take-home points.</p>
`},
{t:"Communicating: hearing, vision and the collateral history", lo:[2], y:"M", h:`
<p class="why">You can't assess memory in someone who can't hear or see the test, and some patients can't give an accurate history at all.</p>
<div class="cmp"><div><h5>Hearing impairment</h5><p>Over age 75: <span class="k">48% of men, 37% of women</span>.</p><ul><li>Lower your pitch</li><li>Articulate clearly</li><li>Face the patient</li><li>Ask for feedback</li><li>Check the hearing aid</li></ul></div><div><h5>Visual impairment</h5><ul><li>Find and clean the glasses</li><li>Don't sit in front of a light source</li><li>Use cognitive tests' versions for visual impairment</li></ul><p class="small">Many clinics keep kits with reading glasses and other aids at the front desk.</p></div></div>
<p><b>Collateral history</b> = speaking with someone who knows the patient well (spouse, family, friend, caregiver). <span class="k">Essential when assessing cognition</span>, and in anyone with communication problems, cognitive problems, unintentional minimization or poor insight.</p>
<p class="mn">Pro tip: write the plan down for the patient. It reminds them and helps a caregiver who wasn't at the visit.</p>
`},
{t:"Social history: who is around to help", lo:[3], y:"H", h:`
<p class="why">The social history predicts where the patient ends up after a hospital stay, and it changes how you read every test.</p>
<p>The <b>social history is WHO</b> is around to help; the <b>functional history is WHAT</b> they need help with.</p>
<table class="tbl"><tr><th>Area</th><th>Ask about</th></tr>
<tr><td>Personal</td><td>First language, <span class="k">education level</span>, work, hobbies, clubs, income</td></tr>
<tr><td>Environment</td><td>Living setting, <span class="k">stairs</span></td></tr>
<tr><td>Substances</td><td>Alcohol, smoking, cannabis</td></tr>
<tr><td>Supports</td><td>Family, friends, neighbours, home care</td></tr>
<tr><td>Future planning</td><td><span class="k">Power of attorney, advance care plans</span></td></tr></table>
<ul><li>People who <span class="k">live alone</span> are more likely to be discharged to a nursing home.</li>
<li>Patients with <span class="k">stairs at home</span> have longer hospital stays.</li></ul>
<div class="case">Doris has a low level of education and English is her second language. That affects the whole assessment, including communication and how you read her memory testing.</div>
`},
{t:"Functional history: BADLs and IADLs", lo:[3], y:"H", h:`
<p class="why">Function is what separates MCI from dementia and decides how much help someone needs; you'll use DEATH and SHAFT all week.</p>
<div class="cmp"><div><h5>Basic ADLs: <span class="k">DEATH</span></h5><ul><li><b>D</b>ressing</li><li><b>E</b>ating</li><li><b>A</b>mbulating (transferring, walking)</li><li><b>T</b>oileting (and continence)</li><li><b>H</b>ygiene (grooming, bathing)</li></ul></div><div><h5>Instrumental ADLs: <span class="k">SHAFT</span></h5><ul><li><b>S</b>hopping</li><li><b>H</b>ousekeeping</li><li><b>A</b>ccounting (finances)</li><li><b>F</b>ood preparation</li><li><b>T</b>elephone</li></ul><p class="small">The full list also includes driving and medication management.</p></div></div>
<p>BADLs are simple self-care; <b>IADLs are complex tasks needing higher cognition</b>, so they tend to be lost first. The CGA template rates each as <b>independent, assisted or dependent</b>, and notes assistive devices and mobility aids.</p>
<p class="k">Always ask whether it is a change from baseline, and why.</p>
<p>Function can be lost to cognition, but also to pain, poor mobility or poor hearing or vision.</p>
`},
{t:"The comprehensive medication history", lo:[4], y:"H", h:`
<p class="why">A medication list is not a medication history; older adults on several drugs often don't take them as prescribed, and you only find out by asking and counting.</p>
<p>Beyond name and dose, a complete history covers five things:</p>
<ol class="steps"><li><b>Adherence</b>: do they take it, do they understand it, do they use aids?</li><li><b>Prescription and non-prescription</b> drugs: name, dose, frequency, special instructions, over-the-counter use</li><li><b>Immunizations</b>: annual influenza, shingles, pneumonia, COVID-19</li><li><b>Allergies and intolerances</b></li><li><b>Coverage</b>: Ontario Drug Benefit (ODB) and private insurance</li></ol>
<p class="k">Ask patients to bring ALL their medications (prescription and non-prescription) to the visit. Lists are notoriously inaccurate and can't show adherence.</p>
<div class="case"><b>Doris's pill bottles:</b> ramipril 5 mg daily, 90 dispensed 2 months ago, 60 left, so about 30 doses taken in about 60 days (roughly half). Alendronate 70 mg weekly, 13 dispensed 2 months ago, 10 left, so 3 doses in about 8–9 weeks (about a third).</div>
<div class="cmp"><div><h5>Why people don't take meds as prescribed</h5><ul><li>Complicated regimen</li><li>Cost</li><li>Don't understand benefit or risk</li><li>Side effects</li><li>Cognitive impairment</li><li>Disinterest</li><li>Physical limitations</li><li>Polypharmacy</li></ul></div><div><h5>What you can do</h5><ul><li>Explore the reasons</li><li>Simplify (once daily if possible)</li><li>One drug for two problems</li><li>Cheaper drug or fewer side effects</li><li>Educate</li><li>Medication aids: dosette, blister pack, timer with audio reminder (need some dexterity)</li><li>Assess cognition</li><li>Pharmacist one-on-one review</li></ul></div></div>
<table class="tbl"><tr><th></th><th>Drug allergy</th><th>Drug intolerance</th></tr>
<tr><td>Mechanism</td><td>Usually <span class="k">type 1 hypersensitivity</span>: an abnormal immune response</td><td>Gut microbiome changes or cross-reactivity with organs (often neurological)</td></tr>
<tr><td>Looks like</td><td>Mild rash to <b>anaphylaxis</b>, usually after the first few doses</td><td>Nausea, diarrhea; neurological effects such as <b>delirium</b></td></tr></table>
<p><b>ODB</b> = Ontario's public drug plan for people <span class="k">&lt;25 or &gt;65</span>, in long-term care or on home care. It covers many but not all drugs; private insurance covers the rest.</p>
`},
{t:"Geriatric review of systems and the CGA template", lo:[5], y:"H", h:`
<p class="why">Older adults often won't mention these symptoms out of embarrassment or fear of needing more help or a care home, so you have to ask.</p>
<table class="tbl"><tr><th>Area</th><th>Ask about</th></tr>
<tr><td>CNS</td><td>Mood, memory</td></tr>
<tr><td>Sensory</td><td>Vision, hearing</td></tr>
<tr><td>Falls</td><td>Frequency, setting, precipitants</td></tr>
<tr><td>GI and diet</td><td>Dentition and oral care, appetite, weight loss, bowel habits</td></tr>
<tr><td>What they may not tell you</td><td><span class="k">Urinary incontinence, nocturia, sexual dysfunction</span></td></tr></table>
<p>The <b>CGA template</b> adds items you won't see in a standard history:</p>
<ul><li>Vitals: <span class="k">orthostatic pulse and BP lying, then standing at 0, 1 and 3 minutes</span>; pain score; <b>Clinical Frailty Scale (1–9)</b></li>
<li>Exam: hearing and teeth, bladder, legs and feet, skin; balance and gait including the <b>Timed Up and Go (TUG)</b></li>
<li>Cognition: <span class="k">Months of the Year Backwards (MOTYB)</span>: back to January with ≤1 error? If not, do the <b>CAM</b> for delirium. MoCA or MMSE are not helpful during delirium unless repeated near the end of the admission; diagnosing delirium needs a collateral history.</li>
<li>Mood: GDS or Cornell</li>
<li>Number of hospital admissions in the last 12 months; problem list with code status, rehab goals, nutrition and disposition</li></ul>
<p><b>Collateral questions on falls:</b> how many in 12 months; circumstances before, during and after; where; injuries and fractures; syncope; recent new medications.</p>
`}
],
rr:["5Ms: Mind, Mobility, Medications, Multicomplexity, Matters most.","CGA: longer, but evidence-based for preventing deaths and nursing home admission.","Geriatric history: PMH (with mental health), meds, social, functional, geriatric ROS.","Hearing loss over 75: 48% of men, 37% of women; lower pitch, face the patient, check the aid.","Collateral history is essential for cognition, communication problems, minimization or poor insight.","Social = WHO helps (living alone → nursing home; stairs → longer stay); functional = WHAT they need help with.","BADLs = DEATH; IADLs = SHAFT; always ask if it changed and why.","Med history: adherence, Rx and OTC, immunizations, allergies vs intolerances, ODB (under 25, over 65, LTC, home care). Bring all bottles.","Geriatric ROS: mood, memory, vision, hearing, falls, teeth, weight, bowels, incontinence, sexual function.","CGA template: orthostatics at 0/1/3 min, CFS 1–9, TUG, MOTYB (≤1 error) or CAM, GDS/Cornell."],
cards:[["Name the Geriatric 5Ms.","Mind, Mobility, Medications, Multicomplexity, Matters most."],["What does a CGA achieve according to the module?","It is an evidence-based way to prevent deaths and nursing home admissions."],["Five parts of the geriatric history?","PMH (including mental health), medication history, social history, functional history, geriatric review of systems."],["Prevalence of hearing impairment over 75?","48% of men and 37% of women."],["Ways to communicate with a hard-of-hearing patient?","Lower your pitch, articulate clearly, face the patient, ask for feedback, check the hearing aid."],["When is a collateral history especially important?","Cognitive concerns, communication problems, unintentional minimization, poor insight."],["Social history vs functional history?","Social = who is around to help; functional = what the patient needs help with."],["Two social-history facts that predict worse outcomes?","Living alone (more nursing home discharge) and stairs at home (longer hospital stay)."],["Mnemonic for BADLs?","DEATH: dressing, eating, ambulating, toileting, hygiene."],["Mnemonic for IADLs?","SHAFT: shopping, housekeeping, accounting, food preparation, telephone."],["What question must follow any functional deficit?","Is it a change from baseline, and why?"],["Five parts of a comprehensive medication history?","Adherence, prescription and non-prescription drugs, immunizations, allergies/intolerances, drug coverage (ODB/private)."],["Why ask patients to bring all their pill bottles?","Lists are inaccurate and don't show adherence; bottles allow a pill count."],["Doris has 60 of 90 daily ramipril left after 2 months. Adherence?","About 30 doses in about 60 days: roughly 50%."],["Three medication aids shown?","Dosette box, blister pack, timer with audio reminders."],["Drug allergy vs intolerance?","Allergy: immune (usually type 1) reaction, rash to anaphylaxis, after first doses. Intolerance: GI or neurological effects (e.g. nausea, diarrhea, delirium), not immune."],["Who does the Ontario Drug Benefit cover?","People under 25 or over 65, LTC residents and home care recipients."],["Symptoms older adults may not volunteer?","Urinary incontinence, nocturia, sexual dysfunction."],["How are orthostatic vitals done on the CGA template?","Pulse and BP lying, then standing at 0, 1 and 3 minutes."],["What delirium screen is on the CGA template?","Months of the Year Backwards: ≤1 error to January passes; otherwise do the CAM."],["Why not use the MoCA during delirium?","Results aren't meaningful during delirium unless repeated near the end of the admission."]]}
]},
{name:"2 · Mood, cognition and delirium", lectures:[
{id:"w7-mood", title:"Mental Health Through Aging", who:"Dr. Israel Spivak", y:3, mins:13,
big:"Mental illness is not more common with age (except dementia and delirium), but late-life depression hides: it shows up as cognitive, somatic or functional complaints without sadness, so you need high suspicion, knowledge of the risk factors and the right screen (PHQ-9 or GDS, or Cornell if the patient has dementia).",
los:["Identify features of life long optimal aging within the context of life span","Discuss strategies for the maintenance and improvement of mental wellbeing of older adults","Become familiar with the major risk factors for late-life depression","Learn two standardized tools to screen for late-life depression","Identify the unique features of how late life depression presents compared to younger populations"],
secs:[
{t:"Mental health across the life span", lo:[1], y:"M", h:`
<p class="why">Sets the baseline: older age on its own does not bring more mental illness or distress, so new symptoms need explaining.</p>
<ul><li>Mental disorders are <span class="k">no more common in older adults except dementia and delirium</span>. Major depression, anxiety, substance use and psychotic disorders are generally <i>less</i> common after 65.</li>
<li>No evidence that emotional distress rises with age. The <span class="k">emotional control model</span>: older adults are better at damping negative emotions and holding positive ones (less sadness, anger and fear).</li>
<li><b>Personality</b> stays stable; <span class="k">high extraversion and low neuroticism</span> predict lower mortality.</li>
<li><b>Coping</b>: more passive, aimed at reducing distress rather than fixing the problem; goals are adjusted to losses. <span class="k">Coping effectiveness is no different</span>.</li>
<li><b>Social functioning</b>: strong ties mean better outcomes. Less contact is often not chosen but due to disability and poor mobility; multiple losses bring isolation; for the oldest old, adult children are the key support.</li></ul>
<p><b>Erikson's psychosocial stages</b>: personality keeps developing through life. The late-adulthood crisis is <span class="k">integrity vs despair</span>; the positive resolution is a sense of satisfaction with a life well lived. (Middle adulthood: generativity vs stagnation; young adulthood: intimacy vs isolation.)</p>
`},
{t:"Resilience, relationships and staying well", lo:[1,2], y:"M", h:`
<p class="why">These are the levers for keeping an older patient mentally well, and the protective factors on the life-span diagram.</p>
<p><b>Resilience</b> = maintaining adaptive behaviour and positive emotion under stress, and recovering from adversity.</p>
<ul><li><span class="k">Selective optimization</span>: rescaling goals to match limits and the environment; physical disability hurt people over 80 less psychologically.</li>
<li>Self-esteem declines very little; <span class="k">optimism and self-efficacy predict happiness better than objective resources</span>.</li>
<li><b>Relationships protect against depression</b>; married adults have lower risk. Networks narrow to family and very close friends. Roles change (caregiver, adult children), and people need ways to self-soothe and to mourn lost relationships.</li></ul>
<table class="tbl"><tr><th>Bio</th><th>Psycho</th><th>Social</th></tr>
<tr><td>Physical health; disability, pain, comorbidity; cognition; no alcohol misuse or smoking; <span class="k">regular exercise</span></td><td>Self-esteem and identity; life satisfaction; meaning and purpose; resilience; coping; absence of depression</td><td>Relationships and support; role changes; losses and grief; retirement; socioeconomic issues; living arrangement; spirituality; culture</td></tr></table>
`},
{t:"Risk factors for late-life depression", lo:[3], y:"H", h:`
<p class="why">Older patients deny or minimize low mood, so knowing who is at risk is how you find it. The slides say learn the themes, not every item.</p>
<p>Risk factors can be biological, psychological or socioeconomic, and <b>predisposing, precipitating or propagating</b>.</p>
<div class="cmp"><div><h5>Predisposing (broad list)</h5><ul><li>Female</li><li>Widowed or divorced</li><li>Past depression</li><li>Vascular brain changes</li><li>Avoidant or dependent personality</li><li>Major or chronic disabling illness</li><li>Medications</li><li>Social disadvantage, low support</li><li>Caregiver burnout</li></ul></div><div><h5>Precipitating</h5><ul><li><span class="k">Recent bereavement</span></li><li><span class="k">Moving to a nursing home</span>, especially in the first year</li><li>Adverse events (separation, loss, financial crisis)</li><li>Declining health</li><li>Family or marital problems, isolation</li><li>Persistent sleep problems</li></ul></div></div>
<ul><li><b>Bereavement</b> more than <span class="k">triples the risk</span>, the largest effect of any factor. Widowed men are more likely to become depressed and stay depressed; for widows the main strain is financial, for widowers household management.</li>
<li><b>Socioeconomic</b>: financial decline is one of the most common stressors; early-life disadvantage (nutrition, education, access to care) adds up with age.</li>
<li><b>Psychological</b>: high <b>neuroticism</b> (tendency to anger, anxiety, irritability, low mood); <b>rumination</b> and avoidance.</li>
<li><b>Genetic</b> risk matters more for earlier-onset depression; some late-life genes affect serotonin transport or vascular risk (e.g. 5-HTTLPR, linked to platelet activation).</li>
<li>Psychiatric comorbidity is common: substance use, persistent depressive disorder, anxiety, personality disorders.</li></ul>
<p><b>Drugs that can cause depressive symptoms:</b> <span class="k">beta blockers</span>, calcium channel blockers, digitalis, <span class="k">corticosteroids</span>, hormones, anti-Parkinson agents, CNS drugs, <span class="k">benzodiazepines</span>, interferon, cancer drugs, respiratory and GI drugs.</p>
<p>The life-span model: long-standing vulnerabilities, stressful events and loss of roles, and changes in health or cognition all lead to <b>limited activities</b> → fewer positive experiences → depression, with self-critical thinking feeding back into more limitation.</p>
`},
{t:"Depression and medical illness", lo:[3], y:"M", h:`
<p class="why">Depression often travels with the chronic diseases of late life and makes them worse, in both directions.</p>
<table class="tbl"><tr><th>Condition</th><th>Link with depression</th></tr>
<tr><td>Heart disease</td><td><span class="k">20–25%</span> have major depression and another 20–25% have depressive symptoms; depression brings readmission, slower recovery, disability and death</td></tr>
<tr><td>Type 2 diabetes</td><td>Up to 15% major depression, ~20% symptoms; <span class="k">depression raises diabetes risk</span> more strongly than the reverse</td></tr>
<tr><td>Dementia</td><td>Late-onset depression with cognitive impairment: up to <span class="k">40% develop dementia within 3–5 years</span>. Depression can be a risk factor, a prodrome (same neuropathology) or a reaction to dementia</td></tr>
<tr><td>Stroke / Parkinson / Alzheimer</td><td>Major depression in 20–25% / 15–20% / 10–15%. Depression predicts stroke and PD; worsens PD motor symptoms</td></tr>
<tr><td>Anxiety</td><td>Makes depression more severe, persistent and harder to treat; more somatic symptoms, disability and suicide</td></tr>
<tr><td>Insomnia</td><td>A quarter of older men, up to 40% of women in their 80s. <span class="k">Often precedes depression</span>; risk factor for onset and persistence; residual insomnia predicts relapse</td></tr></table>
<p><b>Depression-executive dysfunction syndrome</b>: frontal, basal ganglia and subcortical white matter lesions linking late-life depression with poor executive function. Other comorbidities that raise risk: thyroid (hyper and hypo), inflammatory/immune, cardiovascular, neuroanatomical.</p>
`},
{t:"Suicide in older adults", lo:[3], y:"H", h:`
<p class="why">Older men have high suicide rates, attempts are more lethal, and most saw a doctor shortly before. You may be the last chance to ask.</p>
<ul><li>Suicide attempts in older adults are <span class="k">more lethal</span> than in the general population.</li>
<li>The highest suicide death rate is in <b>men aged 55–59</b>, with a slight fall into older age; rates are high in older white men.</li>
<li>It can follow a <i>first</i> episode of major depression.</li>
<li><span class="k">Most had seen their physician within a few months</span>; 40% within one week.</li></ul>
<table class="tbl"><tr><th colspan="2">Suicide risk factors (can differ from depression risk factors)</th></tr>
<tr><td>White male; age &gt;65 (or 55)<br>Living alone, poor supports<br><span class="k">Prior attempts</span><br>History of depression<br>Psychotic features</td><td>Alcohol use<br>Physical illness, disability<br>Chronic pain<br>Recent loss or bereavement</td></tr></table>
<p class="small">The slide says attempts are "2× as frequent" in older adults. Most sources describe the opposite pattern: fewer attempts per suicide death in older adults because attempts are far more lethal. Keep "more lethal" as the take-away. The slides also note psychiatric statistics are confusing (ideation vs attempt vs death, lifetime vs yearly, symptoms vs disorder).</p>
`},
{t:"Screening: PHQ-9, GDS and Cornell", lo:[4], y:"H", h:`
<p class="why">You must know the GDS and the Cornell scale and when to use each: the key is whether the patient has dementia.</p>
<p><b>Why screen:</b> depressive symptoms in older adults bring suffering, poor quality of life, worse medical outcomes, disability, more medical burden and higher mortality. <b>Who:</b></p>
<ul><li>Everyone <span class="k">recently admitted to long-term care</span> (a very strong risk factor)</li>
<li>USPSTF: periodically screen <span class="k">all adults over 60</span>; no tool is clearly best, so pick what fits your setting</li>
<li>In hospital, <b>stabilize the acute illness first</b>, then screen</li></ul>
<table class="tbl"><tr><th>Tool</th><th>Format</th><th>Cut-off and accuracy</th><th>Best for</th></tr>
<tr><td><b>PHQ-2 / PHQ-9</b></td><td>Self-report; PHQ-9 = 9 symptoms over 2 weeks, each 0–3</td><td>PHQ-2 &gt;2 or 3 needs more evaluation (cut-off 3: sens 87%, spec 78%). <span class="k">PHQ-9 cut-off 10: sens 88%, spec 88%</span></td><td>General practice</td></tr>
<tr><td><b>Geriatric Depression Scale</b> (GDS-30, GDS-15)</td><td><span class="k">Self-rating, yes/no</span>, quick; few somatic items</td><td>GDS-30: 0–9 normal, 10–19 mild, 20–30 severe; sens 84%, spec 91% (MMSE ≥15). <span class="k">GDS-15 cut-off 6: sens 94%, spec 85%</span> (community)</td><td>Older adults <b>without significant dementia</b></td></tr>
<tr><td><b>Cornell Scale for Depression in Dementia</b></td><td><span class="k">19 items</span>; interview with a caregiver (~20 min) and the patient (~10 min); each item a/0/1/2</td><td>Domains: mood signs, behaviour, physical signs, cyclic functions, ideation</td><td><span class="k">Patients with dementia</span>; part of Canadian geriatric team protocols</td></tr></table>
<p class="small">BASDEC, CES-D, GMSS, DMAS and CIE are listed "for reference" only; you don't need them. Limits of all screens: possible language and cultural bias, unclear for diagnosis or for monitoring treatment.</p>
`},
{t:"How late-life depression looks different", lo:[5], y:"H", h:`
<p class="why">The classic exam point: an older adult with depression may never say "sad".</p>
<p><b>Barriers:</b> sadness seen as a "realistic" response to aging; stigma and stoicism; coexisting illness, pain, cognitive impairment, anxiety and disability; it may be an early sign of dementia; cultural factors; symptoms reported indirectly by caregivers.</p>
<ul><li>Major depression is <i>less</i> common than in younger adults, but <span class="k">depressive symptoms are more common (~50%)</span>.</li>
<li>Less likely to report <b>affective</b> symptoms; more likely to report <span class="k">cognitive changes</span>. "Depression without sadness"; lack of feeling. Prominent cognitive complaints should prompt assessment of both cognition and mood.</li>
<li><span class="k">SIGECAPS, no M</span> (mood may be absent): sleep, interest, guilt, energy, concentration, appetite, psychomotor, suicidality.</li>
<li><span class="k">Somatization</span>: bowel preoccupation, unexplained health worries, more pain, many visits without resolution.</li>
<li>Also: irritability, social withdrawal, loss of interest, <b>unexplained functional decline</b>.</li>
<li>Often a single episode, later onset, no personal or family mood history.</li></ul>
<div class="cmp"><div><h5>Compared with younger patients</h5><ul><li>Worse prognosis, more chronic, more relapse</li><li>More comorbidity, cognitive impairment, mortality</li><li>Dementia risk HR 1.46</li><li>After MI: <b>17% 6-month mortality vs 3%</b></li><li><span class="k">50% of "pseudodementia" progresses to dementia within 5 years</span></li><li>More hearing loss, larger ventricles, more white matter hyperintensities</li></ul></div><div><h5>Depression in someone with dementia</h5><ul><li>Facial expression, sobbing</li><li>Irritability, fear</li><li>Self-deprecating comments</li><li>Loss of interest, poorer ADLs</li><li>Fragmented sleep</li><li>Diurnal variation: <b>morning often worse</b></li><li>Use the Cornell scale</li></ul></div></div>
<p><b>Keep a broad differential:</b> MDD, persistent depressive disorder, substance/medication-induced, due to another medical condition, adjustment disorder, bereavement, apathy, mania/hypomania, neurocognitive disorder with depressive symptoms.</p>
`}
],
rr:["Mental disorders aren't more common with age, except dementia and delirium.","Erikson late adulthood: integrity vs despair.","Extraversion high + neuroticism low = lower mortality; coping more passive but equally effective.","Relationships and marriage protect; optimism and self-efficacy predict happiness better than resources.","Biggest precipitant: bereavement (more than triples risk); also nursing home move (first year).","Depressogenic drugs: beta blockers, CCBs, digitalis, steroids, benzodiazepines, interferon, anti-Parkinson drugs.","Heart disease 20–25% MDD; depression with cognitive impairment: 40% dementia in 3–5 years; insomnia often precedes depression.","Suicide: older white men, prior attempt, alone, alcohol, pain, illness; attempts more lethal; most saw a doctor recently.","Screens: PHQ-9 ≥10 (88/88); GDS-15 cut-off 6 (94/85), self-rated yes/no; Cornell (19 items, caregiver + patient) if dementia.","Presentation: cognitive and somatic complaints, no sadness (SIGECAPS, no M), functional decline; 50% pseudodementia → dementia in 5 years."],
cards:[["Which mental disorders are more common in older than younger adults?","Only dementing disorders and delirium."],["Erikson's crisis of late adulthood and its positive resolution?","Integrity vs despair; a sense of satisfaction with a life well lived."],["Which personality traits predict lower mortality in old age?","High extraversion and low neuroticism."],["How does coping change with age?","More passive and emotion-focused, adjusting goals to losses; effectiveness is no different."],["What is selective optimization?","Rescaling goals to match one's limitations and the demands of the environment."],["Best predictors of happiness in older adults?","Optimism and self-efficacy, more than objective resources."],["Risk factor with the largest effect on late-life depression?","Bereavement (more than triples the risk)."],["Which sex is more likely to become and stay depressed after losing a spouse?","Men."],["Which setting change should trigger depression screening?","Admission to long-term care (especially the first year)."],["Name four drug classes that can cause depressive symptoms.","Beta blockers, calcium channel blockers, corticosteroids, benzodiazepines (also digitalis, hormones, anti-Parkinson drugs, interferon)."],["Rate of major depression in heart disease patients?","20–25% (plus another 20–25% with symptoms)."],["Which direction is the depression-diabetes link stronger?","Depression as a risk factor for diabetes."],["Late-onset depression with cognitive impairment: dementia risk?","Up to 40% develop dementia within 3–5 years."],["How does insomnia relate to late-life depression?","It often precedes depression, is a risk factor for onset and persistence, and residual insomnia predicts relapse."],["Key suicide risk factors in older adults?","White male, age over 65, living alone, prior attempts, depression, psychotic features, alcohol, illness, disability, chronic pain, recent loss."],["What proportion of older adults who die by suicide saw a physician within a week?","About 40% (most within a few months)."],["PHQ-9 cut-off and accuracy?","10; sensitivity 88%, specificity 88%."],["GDS-15 cut-off and accuracy?","6; sensitivity 94%, specificity 85% in community-dwelling adults."],["GDS-30 score bands?","0–9 normal, 10–19 mild, 20–30 severe depression."],["When should you use the Cornell scale instead of the GDS?","When the patient has dementia (it uses caregiver and patient interviews)."],["How many items in the Cornell scale, and who is interviewed?","19 items; a caregiver (~20 min) and the patient (~10 min)."],["What does 'SIGECAPS, no M' mean?","Older adults may have the neurovegetative symptoms of depression without reporting depressed mood."],["Six-month mortality after MI with vs without depression?","17% vs 3%."],["What fraction of 'pseudodementia' progresses to dementia within 5 years?","About 50%."],["Signs of depression in a patient with dementia?","Sad face or sobbing, irritability, fear, self-deprecating comments, loss of interest, poorer ADLs, fragmented sleep, worse in the morning."]]}
,
{id:"w7-cogtest", title:"Approach to Cognitive Testing", who:"Dr. Alishya Burrell", y:3, mins:10,
big:"Cognitive tests are screens for an objective change, not diagnoses: pick the test that fits the patient (MoCA for mild impairment, MMSE quick, Mini-Cog quickest, RUDAS across cultures and languages), then score the MoCA exactly by its rules, out of 30, with a point added for ≤12 years of education and 26 or more as normal.",
los:["Identify which cognitive screening test to apply in the investigation of subjective cognitive changes","Score a patient's performance on a MoCA test with reliability and accuracy applying the standardized approach"],
secs:[
{t:"Choosing a cognitive screening test", lo:[1], y:"H", h:`
<p class="why">Each test has a different strength; questions ask which one suits a given patient.</p>
<p>Cognitive tests <span class="k">screen for cognitive change; they are not diagnostic tools</span>. Choose according to the patient and the setting.</p>
<table class="tbl"><tr><th>Test</th><th>Details</th><th>Strengths</th><th>Weaknesses</th></tr>
<tr><td><b>MMSE</b></td><td>~7 min; max 30; <span class="k">&lt;24 suggests impairment</span></td><td>Quick, easy</td><td>Copyrighted; <span class="k">not sensitive for MCI or mild dementia</span>; influenced by age and education</td></tr>
<tr><td><b>MoCA</b></td><td>~10 min; max 30; <span class="k">&lt;26 suggests impairment</span></td><td>Tests <span class="k">executive function and language</span>; better for MCI and mild dementia; many languages and versions</td><td>Longer; recently copyrighted; influenced by age and education (adjust cut-offs)</td></tr>
<tr><td><b>Mini-Cog</b></td><td>Uncued recall of 3 words + clock draw</td><td>Very quick screen</td><td>Less detail</td></tr>
<tr><td><b>RUDAS</b></td><td>Max 30; based on life skills</td><td><span class="k">Less affected by culture and language</span></td><td></td></tr></table>
<p><b>Mini-Cog scoring:</b> recalls <b>all 3</b> words = normal; recalls <b>none</b> = abnormal; recalls <b>1 or 2</b> = go to the clock draw to decide.</p>
<div class="case">Doris (low education, English as a second language) is the kind of patient for whom the RUDAS is less biased than the MMSE or MoCA.</div>
<p class="small">If delirium is possible, these tests aren't meaningful; screen for delirium first (see Introduction to Delirium).</p>
`},
{t:"What the MMSE covers", lo:[1], y:"M", h:`
<p class="why">You'll meet the MMSE on wards and in old charts; knowing its parts shows why it misses executive problems.</p>
<table class="tbl"><tr><th>Section</th><th>Points</th><th>Task</th></tr>
<tr><td>Orientation</td><td>10</td><td>Year, season, date, day, month; state/province, country, town, hospital, floor</td></tr>
<tr><td>Registration</td><td>3</td><td>Repeat 3 objects</td></tr>
<tr><td>Attention and calculation</td><td>5</td><td>Serial 7s (or spell WORLD backward)</td></tr>
<tr><td>Recall</td><td>3</td><td>The 3 objects</td></tr>
<tr><td>Language and praxis</td><td>9</td><td>Name pencil and watch, repeat "no ifs, ands or buts", 3-stage command, read and obey, write a sentence, copy intersecting pentagons</td></tr></table>
<p>Half the points are orientation, registration and recall, with little on executive function, which is why it is <span class="k">insensitive to mild impairment</span>. Cut-off: <span class="k">&lt;24</span>.</p>
`},
{t:"MoCA: the domains and points", lo:[2], y:"H", h:`
<p class="why">Know the layout so you can score and read a MoCA quickly, and see which domain is weak.</p>
<p>The MoCA was designed as a <b>rapid screen for mild cognitive dysfunction</b>. It covers attention and concentration, executive function, memory, language, visuoconstruction, conceptual thinking, calculation and orientation.</p>
<table class="tbl"><tr><th>Section</th><th>Items</th><th>Points</th></tr>
<tr><td>Visuospatial / executive</td><td>Alternating trail (1), cube copy (1), clock: contour, numbers, hands (3)</td><td>5</td></tr>
<tr><td>Naming</td><td>Lion, rhinoceros, camel</td><td>3</td></tr>
<tr><td>Memory</td><td>5 words, 2 trials (FACE, VELVET, CHURCH, DAISY, RED)</td><td><span class="k">0</span></td></tr>
<tr><td>Attention</td><td>Digits forward 2-1-8-5-4 and backward 7-4-2 (2); tap for A (1); serial 7s (3)</td><td>6</td></tr>
<tr><td>Language</td><td>Two sentences (2); F-word fluency (1)</td><td>3</td></tr>
<tr><td>Abstraction</td><td>Train–bicycle, watch–ruler</td><td>2</td></tr>
<tr><td>Delayed recall</td><td>The 5 words, uncued</td><td>5</td></tr>
<tr><td>Orientation</td><td>Date, month, year, day, place, city</td><td>6</td></tr>
<tr><td colspan="2"><b>Total</b> (+1 if ≤12 years of formal education, maximum 30)</td><td><span class="k">30; ≥26 normal</span></td></tr></table>
`},
{t:"Scoring the MoCA: the rules that matter", lo:[2], y:"H", h:`
<p class="why">Scoring "with reliability and accuracy" means applying each item's exact rule; these are the ones students get wrong.</p>
<table class="tbl"><tr><th>Item</th><th>Rule</th></tr>
<tr><td>Trail making</td><td>1-A-2-B-3-C-4-D-5-E with <b>no crossing lines</b>; any error not immediately self-corrected = 0</td></tr>
<tr><td>Cube</td><td>Three-dimensional, all lines drawn, none added, lines roughly parallel and similar length (rectangular prism OK)</td></tr>
<tr><td>Clock ("ten past eleven")</td><td>1 point each: <b>contour</b> (a circle, minor distortion OK); <b>numbers</b> (all, none extra, right order and quadrants; Roman numerals or outside the circle OK); <b>hands</b> (two hands showing the right time, <span class="k">hour hand clearly shorter</span>, joined near the centre)</td></tr>
<tr><td>Naming</td><td>Camel or dromedary; lion; rhinoceros or rhino</td></tr>
<tr><td>Memory trials</td><td><span class="k">No points</span>; read twice even if the first trial is perfect; warn that recall comes later</td></tr>
<tr><td>Letter tapping</td><td>1 point if <span class="k">0–1 errors</span> (tap on a wrong letter or missed A)</td></tr>
<tr><td>Serial 7s</td><td>4–5 correct = 3, 2–3 = 2, 1 = 1, 0 = 0. <span class="k">Each subtraction is judged on its own</span>: "92, 85, 78, 71, 64" is one error = 3 points</td></tr>
<tr><td>Sentence repetition</td><td>Must be <b>exact</b>: omitting "only" or "always", or "hides" for "hid", loses the point</td></tr>
<tr><td>Fluency</td><td>F words in 60 s, no proper nouns, numbers or same-stem variants; <span class="k">≥11 words</span> = 1</td></tr>
<tr><td>Abstraction</td><td>Train–bicycle = transport/travel; ruler–watch = measuring instruments. "Both have wheels" or "both have numbers" = 0</td></tr>
<tr><td>Delayed recall</td><td>1 per word recalled <span class="k">without a cue</span>. Category and multiple-choice cues earn no points</td></tr>
<tr><td>Orientation</td><td>Exact date and place (name of the clinic or hospital); off by one day = 0</td></tr></table>
<p><b>Cues tell you the type of memory problem:</b> <span class="k">retrieval failure improves with a cue; encoding failure does not</span>.</p>
<p class="small">The MoCA form on the slides is version 7.1; the instruction sheet is dated 2004 but describes the same items.</p>
`}
],
rr:["Cognitive tests screen for objective change; they don't diagnose.","MMSE: ~7 min, /30, <24 abnormal, misses MCI and mild dementia, education-biased.","MoCA: ~10 min, /30, <26 abnormal, tests executive and language, better for MCI.","Mini-Cog: 3 words + clock; all 3 recalled = normal, none = abnormal, 1–2 → clock decides.","RUDAS: /30, life skills, least affected by culture and language.","MoCA points: visuospatial/executive 5, naming 3, attention 6, language 3, abstraction 2, recall 5, orientation 6; memory trials 0.","+1 point if ≤12 years of education; ≥26 normal.","Serial 7s: each subtraction judged separately; 4–5 correct = 3. Letter tap: ≤1 error. Fluency: ≥11 F words.","Recall points only without cues; a cue that helps = retrieval problem, no help = encoding problem."],
cards:[["Are cognitive tests diagnostic?","No: they screen for an objective change in cognition."],["MMSE time, maximum and abnormal cut-off?","About 7 minutes; 30; below 24."],["Main weakness of the MMSE?","Not sensitive for MCI or mild dementia (and affected by age and education)."],["MoCA time, maximum and normal score?","About 10 minutes; 30; 26 or more is normal."],["Why is the MoCA better for MCI?","It tests executive function and language and is more sensitive to mild impairment."],["What are the two parts of the Mini-Cog?","Uncued recall of three unrelated words and a clock draw."],["Mini-Cog: patient recalls 2 of 3 words. Next step?","Proceed to the clock draw to classify."],["Which screen is least affected by culture and language?","RUDAS (based on life skills)."],["MoCA education adjustment?","Add 1 point for 12 or fewer years of formal education."],["How many points for the MoCA memory (learning) trials?","None; points come only from delayed recall."],["MoCA clock: three scoring criteria?","Contour, numbers, hands (hour hand shorter, correct time, centred)."],["Correct answer for the MoCA backward digit span?","2-4-7."],["Letter tapping: how many errors are allowed for the point?","0 or 1 error."],["Serial 7s answer '92, 85, 78, 71, 64': score?","3 points (only the first subtraction is wrong)."],["How many F words earn the fluency point?","11 or more in 60 seconds."],["Acceptable similarity for watch and ruler?","Measuring instruments (not 'they have numbers')."],["Do cued words count in MoCA delayed recall?","No; only uncued recall scores."],["What does improvement with a cue suggest?","A retrieval problem; no improvement suggests an encoding problem."],["Orientation: patient is one day off on the date. Score for that item?","0."],["Point totals for the MoCA visuospatial/executive section?","5 (trail 1, cube 1, clock 3)."]]}
,
{id:"w7-cogdecline", title:"Approach to Cognitive Decline", who:"Dr. Alishya Burrell", y:3, mins:14,
big:"A 'memory' concern is first a 3 Ds question (delirium, depression, dementia); then three questions (subjective change? objective change? change in function?) place the patient as normal aging, MCI or dementia, after labs and, when BRAIN says so, imaging rule out mimics.",
los:["Differentiate normal changes in memory due to aging from those due to disease","Evaluate risk factors for cognitive impairment","Differentiate the diagnosis of mild cognitive impairment (minor neurocognitive disorder) from dementia (major neurocognitive disorder) using the DSM-5 criteria","List lab investigations suggested by Canadian Consensus Conference on Dementia guidelines for the workup of dementia","Identify indications for neuroimaging in the workup of dementia","Describe basic approaches for the management of mild cognitive impairment and dementia"],
secs:[
{t:"A memory concern: think of the 3 Ds", lo:[1], y:"H", h:`
<p class="why">"Memory problems" do not equal dementia. The first move is always to consider all three Ds, which look alike in older adults.</p>
<div class="case">Doris, 83, widowed, lives alone. Her daughter Maria brings her in with "memory" changes; her older brother had Alzheimer dementia. They ask: "Is this dementia?"</div>
<table class="tbl"><tr><th></th><th>What it is</th><th>Covered in</th></tr>
<tr><td><b>Delirium</b></td><td><span class="k">Acute, fluctuating</span> change in cognition and <b>attention</b>, with triggers; may be reversible</td><td>Introduction to Delirium</td></tr>
<tr><td><b>Depression</b></td><td>Cognitive changes (especially <b>attention</b>) plus other SIGECAPS symptoms</td><td>Mental Health Through Aging</td></tr>
<tr><td><b>Dementia</b></td><td>Umbrella term for diseases causing <span class="k">progressive</span> worsening of cognition</td><td>This module</td></tr></table>
<p class="mn">Pro tip: avoid the words "memory" and "confusion". Cognition has many domains: attention, executive function, language, visuospatial ability and recall.</p>
`},
{t:"The spectrum: normal aging, MCI and dementia", lo:[1,3], y:"H", h:`
<p class="why">Three questions sort every patient, and the last one (function) is what separates MCI from dementia.</p>
<table class="tbl"><tr><th></th><th>Subjective change?</th><th>Objective change (on testing)?</th><th>Daily function affected?</th></tr>
<tr><td><b>Normal aging</b></td><td>Maybe</td><td><span class="k">No</span></td><td>No</td></tr>
<tr><td><b>MCI</b> (minor NCD)</td><td>Yes</td><td>Yes</td><td><span class="k">No</span></td></tr>
<tr><td><b>Dementia</b> (major NCD)</td><td>Yes</td><td>Yes</td><td><span class="k">Yes</span></td></tr></table>
<p><b>Normal aging:</b> slight slowing of <span class="k">processing speed, attention and learning new information</span>.</p>
<div class="cmp"><div><h5>MCI: diagnosis</h5><ol><li>Concern about a change in cognition</li><li>Impairment in ≥1 cognitive domain</li><li><b>Independence in function preserved</b></li><li>Not demented</li></ol><p><b>Prognosis:</b> <span class="k">10% per year</span> progress to dementia (vs 1–3% in the general population); <span class="k">&gt;50% stay stable or return to normal</span>.</p></div><div><h5>Dementia: DSM-5 criteria</h5><ul><li>Significant decline from previous level in ≥1 domain</li><li>Deficits <span class="k">interfere with independence</span> in everyday activities (ADLs or IADLs)</li><li><span class="k">Not only during delirium</span></li><li>Not better explained by another mental disorder (e.g. MDD)</li></ul></div></div>
<p>"Daily functioning" = BADLs (DEATH) and IADLs (SHAFT). Always ask <b>why</b> a task is lost: pain, mobility and poor hearing or vision can also take it away.</p>
`},
{t:"Risk factors for dementia", lo:[2], y:"H", h:`
<p class="why">Nearly half of dementia could be prevented; these risk factors are the basis of prevention advice and of exam lists.</p>
<p><b>Non-modifiable:</b> <span class="k">age</span> and <span class="k">family history (genes)</span>.</p>
<p><b>Modifiable</b> (Lancet Commission 2024): 14 factors across the life course; removing them all could prevent or delay up to <span class="k">45%</span> of dementia.</p>
<table class="tbl"><tr><th>Early life</th><th>Midlife</th><th>Late life</th></tr>
<tr><td>Less education (5%)</td><td><span class="k">Hearing loss (7%)</span>, <span class="k">high LDL (7%)</span>, depression (3%), traumatic brain injury (3%), physical inactivity (2%), diabetes (2%), smoking (2%), hypertension (2%), obesity (1%), excess alcohol (1%)</td><td><span class="k">Social isolation (5%)</span>, air pollution (3%), vision loss (2%)</td></tr></table>
<p class="small">Percentages = share of dementia cases removed if that factor were eliminated. High LDL and vision loss were added in 2024. The notes' reference list cites the 2017 Commission; the figure is the 2024 update.</p>
`},
{t:"History, screening and the great mimickers", lo:[1,4], y:"H", h:`
<p class="why">Before calling it dementia, you must rule out the reversible look-alikes; the Canadian lab panel is a classic list question.</p>
<p><b>The great mimickers</b> (the differential other than dementia):</p>
<ul><li><b>Delirium</b></li><li><b>Depression</b></li><li><b>Drugs</b>: <span class="k">anticholinergics</span>, sedatives (opioids, benzodiazepines), alcohol</li><li><b>Metabolic</b>: vitamin B12 deficiency, liver or thyroid dysfunction</li></ul>
<p><b>History:</b> when was memory last normal? What came first? Is it worsening? Functional history (BADLs, IADLs). Rule out the other two Ds. Medications that cause confusion. Other risk factors (family history, brain injury, toxins). <span class="k">Always get a collateral history.</span></p>
<table class="tbl"><tr><th>Question</th><th>Screening tool</th></tr>
<tr><td>Objective cognitive change?</td><td>MoCA, MMSE</td></tr>
<tr><td>Delirium?</td><td>4-AT</td></tr>
<tr><td>Depression?</td><td>PHQ-9, GDS, Cornell (if dementia)</td></tr></table>
<p>No single tool diagnoses dementia; MoCA and MMSE only show whether there is an objective change.</p>
<p><b>Labs (Canadian Consensus Conference on Dementia):</b></p>
<div class="mn"><span class="k">CBC, TSH, electrolytes, calcium, glucose, vitamin B12</span>. If any is abnormal, investigate that first before diagnosing dementia.</div>
`},
{t:"Who needs neuroimaging: BRAIN", lo:[5], y:"H", h:`
<p class="why">Not every patient with dementia needs a scan; BRAIN lists the ones who do.</p>
<table class="tbl"><tr><th>Letter</th><th>Indications</th></tr>
<tr><td><b>B</b>leeding risk</td><td>Head trauma; anticoagulation or bleeding disorder</td></tr>
<tr><td><b>R</b>apid / unusual (abnormal presentation)</td><td><span class="k">Age &lt;60</span>; rapid unexplained decline (over 1–2 months); short duration (&lt;2 years)</td></tr>
<tr><td><b>A</b>typical</td><td>Unusual or atypical cognitive presentation</td></tr>
<tr><td><b>I</b>ntracranial lesion</td><td>History of cancer; unexplained focal neurological sign or symptom; significant stroke risk factors</td></tr>
<tr><td><b>N</b>ormal pressure hydrocephalus</td><td><span class="k">Gait disturbance, urinary incontinence</span></td></tr></table>
<p><b>MRI</b> is the "best" test (shows more vascular change) but <b>CT</b> is more available, so it is often done first.</p>
<p class="small">The notes group the indications under B (bleeding), A (abnormal presentation: young, rapid, short), I (intracranial lesion, including atypical presentation) and N (NPH); the table splits them to fit the five letters.</p>
<div class="case">Doris: 4 years of decline: misplaced keys, then forgot her grandchildren's names, now repeats conversations, struggles to cook traditional Ukrainian dishes, scraped her car bumper and paid the hydro bill twice. MoCA abnormal. <b>Subjective + objective + functional (IADL) change = dementia.</b> With her age and family history, Alzheimer dementia (the commonest type) is likely; subtypes come in Principles of Medicine II.</div>
`},
{t:"Managing MCI, dementia and BPSD", lo:[6], y:"H", h:`
<p class="why">Management is mostly safety, support and planning; drugs have a small role, and antipsychotics are a last resort.</p>
<p><b>MCI:</b> <span class="k">no evidence for medications</span> (cholinesterase inhibitors) or supplements (ginkgo). Do <b>vascular risk factor control</b> (blood pressure) and lifestyle change (aerobic exercise, Mediterranean diet).</p>
<p><b>Dementia safety issues</b> (all types carry high risk):</p>
<ul><li><b>Driving</b>: moderate to severe dementia raises crash risk</li>
<li><b>Wandering</b>: door alarms, GPS in shoes, ID bracelets</li>
<li><b>Home safety</b> (fires, falls) and managing meals, medications, finances, self-care; may need retirement home or LTC</li>
<li>Vulnerability to crime, fraud and <b>elder abuse</b></li></ul>
<div class="cmp"><div><h5>Non-drug management</h5><ul><li>Exercise, Mediterranean diet, mental stimulation</li><li>Treat hypertension and diabetes</li><li>Caregiver education (Alzheimer Society)</li><li>Home supports, adult day programs, respite</li><li><b>Plan ahead</b>: advance directives, power of attorney, apply for LTC early (lists 2–3 years)</li></ul></div><div><h5>Drugs</h5><ul><li>No disease-modifying agent approved in Canada (evolving)</li><li>Two classes may slow progression and keep people home longer: <span class="k">cholinesterase inhibitors</span> and <span class="k">NMDA receptor antagonists</span> (details in Principles II)</li></ul></div></div>
<p><b>BPSD</b> (behavioural and psychological symptoms of dementia): agitation, aggression, hallucinations, delusions. They increase as dementia advances and may be a reaction to a stimulus or discomfort.</p>
<ul><li><b>Non-drug first</b>: distraction (music, activities); look for triggers (<span class="k">pain, medications, constipation, urinary retention</span>). <span class="k">DICE</span>: Describe, Investigate, Create a plan, Evaluate.</li>
<li><b>Drugs</b>: SSRIs (citalopram, escitalopram). <span class="k">Antipsychotics only as a last resort</span>: risk of confusion, agitation, falls, stroke and death; only moderate benefit, not for all symptoms (they won't stop wandering).</li></ul>
`},
{t:"Choosing Wisely: five things in geriatrics", lo:[6], y:"M", h:`
<p class="why">Canadian Geriatrics Society's top 5 (2017): each is a common harmful habit and a favourite exam item.</p>
<table class="tbl"><tr><th>#</th><th>Don't</th><th>Why</th></tr>
<tr><td>1</td><td>Treat <span class="k">asymptomatic bacteriuria</span> with antimicrobials</td><td>No benefit, more adverse effects. Exception: before urologic procedures with expected mucosal bleeding</td></tr>
<tr><td>2</td><td>Use <span class="k">benzodiazepines or sedative-hypnotics first</span> for insomnia, agitation or delirium</td><td>Crashes, falls, hip fractures can more than double. <span class="k">NNT for sleep 13, NNH 6</span>. Reserve for alcohol withdrawal or severe refractory GAD; CBT and tapering work</td></tr>
<tr><td>3</td><td>Recommend <span class="k">feeding tubes in advanced dementia</span></td><td>Careful hand-feeding is at least as good for death, aspiration, function and comfort; tubes bring agitation, restraints and pressure ulcers</td></tr>
<tr><td>4</td><td>Use <span class="k">antipsychotics first</span> for BPSD</td><td>Limited benefit, serious harm including death; only if non-drug measures fail and there is imminent risk</td></tr>
<tr><td>5</td><td>Use hypoglycemia-causing drugs to get <span class="k">A1c &lt;7.5%</span> in most adults 65+</td><td>Intense control causes hypoglycemia; benefit takes ~8 years. Targets: 7.0–7.5% healthy; 7.5–8.0% moderate comorbidity; 8.0–8.5% multimorbid, short life expectancy</td></tr></table>
`}
],
rr:["Memory concern → 3 Ds: delirium (acute, fluctuating, attention), depression (attention + SIGECAPS), dementia (progressive).","Normal aging: subjective only. MCI: subjective + objective, function intact. Dementia: subjective + objective + function lost.","MCI: 10%/year to dementia (vs 1–3%); >50% stable or back to normal; no drugs, treat vascular risk, exercise, diet.","DSM-5 dementia: decline in ≥1 domain, loss of independence, not only in delirium, not another mental disorder.","Lancet 2024: 14 modifiable factors, up to 45% preventable; biggest: hearing loss and high LDL (7% each), less education and social isolation (5%).","Mimickers: delirium, depression, drugs (anticholinergics, sedatives, alcohol), metabolic (B12, liver, thyroid).","CCCD labs: CBC, TSH, electrolytes, calcium, glucose, B12.","Imaging (BRAIN): bleeding risk, age <60, rapid decline, <2 years, cancer, focal signs, atypical, stroke risk, NPH (gait + incontinence). MRI best, CT first.","BPSD: triggers first (pain, drugs, constipation, retention), DICE; SSRIs; antipsychotics last.","Choosing Wisely: no treating asymptomatic bacteriuria, no benzos first, no feeding tubes in advanced dementia, no antipsychotics first, no A1c <7.5% with hypoglycemic drugs."],
cards:[["What are the 3 Ds of cognitive change?","Delirium, depression, dementia."],["Three questions to place someone on the cognitive spectrum?","Subjective change? Objective change on testing? Change in daily function?"],["Normal cognitive changes of aging?","Slight decreases in processing speed, attention and ability to learn new information; no objective impairment."],["What separates MCI from dementia?","Whether daily functioning (ADLs/IADLs) is affected."],["Annual progression rate of MCI to dementia?","About 10% per year (vs 1–3% in the general population)."],["What fraction of MCI stays stable or returns to normal?","More than 50%."],["Medications for MCI?","No evidence for cholinesterase inhibitors or supplements such as ginkgo."],["DSM-5 criteria for major neurocognitive disorder?","Significant decline in ≥1 domain, interfering with independence, not only during delirium, not better explained by another mental disorder."],["Non-modifiable dementia risk factors?","Age and family history (genes)."],["Two biggest modifiable midlife risk factors (Lancet 2024)?","Hearing loss and high LDL cholesterol (7% each)."],["Late-life modifiable dementia risk factors?","Social isolation, air pollution, vision loss."],["Share of dementia potentially preventable by the 14 factors?","Up to 45%."],["Drug classes that mimic dementia?","Anticholinergics, sedatives (opioids, benzodiazepines), alcohol."],["Canadian Consensus lab panel for dementia?","CBC, TSH, electrolytes, calcium, glucose, vitamin B12."],["Screen for delirium named in this module?","4-AT."],["Mnemonic for neuroimaging indications?","BRAIN: bleeding risk, abnormal/rapid presentation, atypical/intracranial lesion, normal pressure hydrocephalus."],["Age cut-off that triggers imaging?","Onset under 60."],["NPH features that trigger imaging?","Gait disturbance and urinary incontinence."],["MRI or CT for dementia?","MRI is best (more vascular change); CT is more accessible so often done first."],["Three wandering safety measures?","Door alarms, GPS devices in shoes, ID bracelets."],["Two drug classes that may slow dementia progression?","Cholinesterase inhibitors and NMDA receptor antagonists."],["What does DICE stand for?","Describe, Investigate, Create a plan, Evaluate."],["Common triggers of BPSD to check first?","Pain, medications, constipation, urinary retention."],["Risks of antipsychotics in dementia?","Confusion, agitation, falls, stroke and death; only moderate benefit."],["NNT vs NNH for sedative-hypnotics in older adults?","NNT 13 for better sleep; NNH 6."],["Reasonable A1c target in a healthy older adult with long life expectancy?","7.0–7.5%."],["Alternative to feeding tubes in advanced dementia?","Careful hand-feeding (oral feeding)."]]}
,
{id:"w7-delirium", title:"Introduction to Delirium", who:"Drs. Alishya Burrell & Laura Diachun", y:3, mins:8,
big:"Delirium is an acute, fluctuating disturbance of attention and awareness caused by a medical trigger; it is common, often quiet (hypoactive), easily missed without a screen like the 4-AT, and dangerous, so find and treat every trigger and lean on non-drug care.",
los:["Define delirium","Identify an appropriate screening tool for delirium","Identify risk factors and precipitants of delirium","Identify adverse outcomes associated with delirium"],
secs:[
{t:"Defining delirium (DSM-5)", lo:[1], y:"H", h:`
<p class="why">Attention plus acute onset plus fluctuation is the triad that separates delirium from dementia and depression.</p>
<table class="tbl"><tr><th></th><th>DSM-5 criterion</th></tr>
<tr><td>A</td><td>Disturbance in <span class="k">attention</span> (direct, focus, sustain, shift) and <b>awareness</b> (orientation to the environment)</td></tr>
<tr><td>B</td><td>Develops over a <span class="k">short period (hours to days)</span>, is a change from baseline, and <span class="k">fluctuates</span> during the day</td></tr>
<tr><td>C</td><td>An additional cognitive disturbance (memory, disorientation, language, visuospatial, perception)</td></tr>
<tr><td>D</td><td>Not better explained by an existing neurocognitive disorder, and not in a severely reduced level of arousal such as coma</td></tr>
<tr><td>E</td><td>Evidence it is a direct consequence of a <span class="k">medical condition, substance intoxication or withdrawal, toxin, or several causes</span></td></tr></table>
<p><b>Types:</b></p>
<ul><li><b>Hyperactive</b>: agitation, restlessness. Only <span class="k">about 25% of cases</span>, but the ones you get paged about.</li>
<li><b>Hypoactive</b>: drowsiness; <span class="k">under-recognized</span>.</li>
<li><b>Mixed</b>: fluctuates between the two.</li></ul>
<div class="case">Doris (Case of the Week) calls her daughter at night saying there are animals and people in her house. She is very upset, her speech is rambling and she can't focus on a conversation; she slept through the day and is agitated overnight. Acute, fluctuating, inattentive, perceptual disturbance: delirium.</div>
`},
{t:"How common it is and why it matters", lo:[4], y:"H", h:`
<p class="why">Delirium is common, frightening and linked to death and loss of independence, which is why prevention and recognition matter.</p>
<table class="tbl"><tr><th>Setting (older patients)</th><th>Delirium when screened</th></tr>
<tr><td>Medical wards</td><td><span class="k">30%</span></td></tr>
<tr><td>Surgical wards</td><td>10–50%</td></tr>
<tr><td>ICU</td><td><span class="k">70%</span></td></tr></table>
<p><b>Adverse outcomes:</b> higher risk of <span class="k">death, institutionalization and dementia</span>. Many improve quickly once triggers are treated, but some have signs for <b>up to 12 months</b> and some never return to baseline. Patients can be left with horrible memories and post-traumatic stress symptoms.</p>
<p>Families wonder whether this is dementia and the new baseline, especially if no one names it "delirium" and explains it.</p>
`},
{t:"Risk factors vs triggers", lo:[3], y:"H", h:`
<p class="why">Risk factors make the brain vulnerable; triggers tip it over. Questions ask you to sort a list into the two.</p>
<div class="cmp"><div><h5>Risk factors (predisposing)</h5><ul><li><span class="k">Cognitive impairment</span></li><li>Comorbidity burden</li><li>Age &gt;75</li><li>Male</li><li>Living in an institution (LTC)</li><li>Functional impairment</li><li>History of delirium</li><li>History of depression</li><li>Hearing and visual impairment</li><li>Alcohol misuse</li></ul></div><div><h5>Triggers (precipitants): <span class="k">DIMES and 3Ps</span></h5><ul><li><b>D</b>rugs</li><li><b>I</b>nfection</li><li><b>M</b>etabolic</li><li><b>E</b>nvironment</li><li><b>S</b>tructural (e.g. stroke, MI)</li><li><b>P</b>ain</li><li><b>P</b>ee (urinary retention)</li><li><b>P</b>oop (constipation)</li></ul></div></div>
<p class="small">The source names the mnemonic but the meaning of each letter sat in an interactive panel that wasn't captured. The expansion shown is the usual one and fits the notes' own examples (skin wounds, last bowel movement, pain, an MI presenting as delirium).</p>
<p><b>Pro tip:</b> a delirious patient's answers about pain, wounds or bowels are unreliable. <span class="k">Get collateral (caregiver, PSW, nursing) and examine thoroughly</span> even if they deny symptoms. Older adults present atypically: an MI may show up as delirium with no chest pain. <span class="k">Delirium is a sign that something is going on.</span></p>
`},
{t:"Screening: the 4-AT", lo:[2], y:"H", h:`
<p class="why">Without a screen, delirium (especially hypoactive) is under-diagnosed; know which tool and why.</p>
<ul><li>The <span class="k">4-AT</span> is the lecturers' favourite: <span class="k">quick (&lt;2 minutes) and needs no special training</span>. You'll practise it in the DSSG.</li>
<li>On the CGA template: <b>Months of the Year Backwards</b>; if the patient can't get back to January with ≤1 error, do the <b>CAM</b>.</li>
<li>MoCA or MMSE are <span class="k">not helpful during delirium</span> (repeat near discharge if needed).</li>
<li>Diagnosing delirium needs a <b>collateral history</b> to establish the change from baseline.</li></ul>
`},
{t:"Management: treat triggers, care without drugs", lo:[3,4], y:"M", h:`
<p class="why">Most of delirium care is things a medical student can "prescribe".</p>
<p><b>Treat the trigger(s):</b> investigate thoroughly and treat each one; keep looking if it is slow to resolve, because <span class="k">new triggers can appear in hospital</span>.</p>
<p><b>Non-pharmacologic prevention and treatment</b> (the mainstay):</p>
<ul><li>Reorientation; therapeutic activities</li><li><span class="k">Fewer and lower-dose psychoactive drugs</span>; stop offending drugs</li><li>Minimize restraints</li><li>Early mobilization</li><li>Sleep: less noise, light and interruption; ear plugs</li><li>Hydration and nutrition</li><li><span class="k">Glasses and hearing aids</span></li><li>Involve family: a phone call or, better, a visit</li></ul>
<p><b>Drugs</b> for delirium are <span class="k">not evidence based</span> (later in Principles II and Transition to Clerkship). Choosing Wisely: don't use benzodiazepines or sedative-hypnotics as first choice for delirium.</p>
`}
],
rr:["Delirium: acute (hours–days), fluctuating disturbance of attention and awareness + another cognitive change, caused by a medical condition, drug or toxin.","Hyperactive only ~25%; hypoactive (drowsy) is under-recognized; mixed fluctuates.","Prevalence when screened: 30% medical, 10–50% surgical, 70% ICU.","Outcomes: death, institutionalization, dementia; may last up to 12 months or never fully resolve; PTSD symptoms.","Risk factors: cognitive impairment, comorbidity, age >75, male, LTC, functional impairment, past delirium or depression, sensory loss, alcohol.","Triggers: DIMES + 3Ps (pain, pee, poop); get collateral and examine fully.","Screen with the 4-AT (<2 min, no training); MOTYB then CAM on the CGA; no MoCA during delirium.","Treat every trigger; non-drug care (reorient, mobilize, sleep, hydration, glasses and hearing aids, family); drugs not evidence based."],
cards:[["Core feature of delirium (DSM-5 criterion A)?","Disturbance in attention and awareness."],["Time course of delirium?","Develops over hours to a few days and fluctuates during the day."],["Can delirium be diagnosed in coma?","No: criterion D excludes a severely reduced level of arousal."],["What percentage of delirium is hyperactive?","About 25%."],["Which delirium type is most often missed?","Hypoactive (drowsy) delirium."],["Delirium prevalence in older medical, surgical and ICU patients?","30%; 10–50%; 70%."],["Adverse outcomes of delirium?","Death, institutionalization, dementia; prolonged symptoms (up to 12 months); PTSD-like memories."],["Risk factor vs trigger?","Risk factors make a patient vulnerable; triggers (precipitants) set off the delirium."],["Name six risk factors for delirium.","Cognitive impairment, comorbidity, age over 75, male, LTC residence, sensory impairment (also functional impairment, past delirium/depression, alcohol)."],["Mnemonic for delirium triggers in the module?","DIMES and 3Ps."],["Why get a collateral history in delirium?","The patient's own report of symptoms (pain, bowels, wounds) is unreliable, and diagnosis needs the change from baseline."],["How can an MI present in an older adult?","With delirium alone, without chest pain."],["Preferred delirium screening tool and why?","4-AT: under 2 minutes, no special training."],["CGA bedside delirium check?","Months of the Year Backwards; if ≥2 errors, do the CAM."],["Six non-drug measures for delirium.","Reorientation, early mobilization, sleep promotion, hydration and nutrition, glasses and hearing aids, minimize restraints (and stop offending drugs, involve family)."],["Is drug treatment of delirium evidence based?","No."]]}
]},
{name:"3 · Frailty, falls and the care team", lectures:[
{id:"w7-frailty", title:"Frailty and Falls", who:"Dr. Alishya Burrell", y:3, mins:11,
big:"Frailty is a syndrome of low reserve and poor resistance to stressors (not the same as age, comorbidity or disability); frail older adults present atypically, often as a 'geriatric syndrome' like a fall, and a fall is almost always multifactorial, so search for intrinsic and extrinsic causes.",
los:["Describe how frailty differs from comorbidity and disability","Identify frailty using a frailty screening tool","Determine the severity of frailty and conduct an assessment of function","Describe the common outcomes associated with frailty","Discuss ways to prevent frailty in an older adult","Discuss how diseases can present in an atypical way in frail older adults","Identify the morbidity and mortality associated with falls and that they are often multifactorial in etiology","Describe an approach to the assessment of falls"],
secs:[
{t:"Frailty is a syndrome, not an age", lo:[1], y:"H", h:`
<p class="why">Frailty predicts who will do badly with any stressor, and the exam wants the definition and how it differs from comorbidity.</p>
<div class="cmp"><div><h5>Frailty</h5><ul><li>Complex biological syndrome of <span class="k">decreased reserve and resistance to stressors</span></li><li>Increased vulnerability to adverse outcomes</li><li><span class="k">Not synonymous with comorbidity, disability or aging</span></li></ul></div><div><h5>Comorbidity</h5><ul><li>Co-occurrence of <span class="k">two or more</span> conditions or diseases</li></ul></div></div>
<p>Some people never become frail as they age, and a younger adult with many conditions can be frail. Treat frailty as a <b>medical syndrome, not an inevitability</b>.</p>
<div class="case">Mrs. Chan, 79, lives alone with moderate dementia and <b>no other conditions</b> (no comorbidity). She uses a wheelchair more because she tires easily, has 2 months of unintentional weight loss and growing weakness, needs home care for bathing and dressing, and her daughter does all her IADLs. One disease, yet clearly frail.</div>
`},
{t:"Spotting frailty and grading it", lo:[2,3], y:"H", h:`
<p class="why">You need to recognize the frail phenotype, screen with the Canadian tool and back it up with a functional assessment.</p>
<div class="cmp"><div><h5>Symptoms</h5><ul><li>Weakness</li><li>Weight loss</li><li>Fatigue</li><li>Inactivity</li><li>Less food intake, anorexia</li></ul></div><div><h5>Signs</h5><ul><li><b>Sarcopenia</b>: loss of muscle tissue</li><li><b>Osteopenia</b>: loss of bone mass</li><li>Balance and gait problems</li><li><b>Deconditioning</b>: less muscle mass and strength, common after hospitalization</li><li>Malnutrition</li><li><span class="k">Slow gait speed: &lt;1 m/s</span></li></ul></div></div>
<p class="mn">"-penia" = deficiency.</p>
<p><b>Screening and severity:</b> the <span class="k">Clinical Frailty Scale (CFS)</span>, a practical Canadian-made tool that both screens for frailty and grades its severity. On the CGA template it is scored <b>1–9</b> (higher = frailer).</p>
<p><b>Assess function</b> with BADLs (DEATH) and IADLs (SHAFT), rating each as independent, assisted or dependent. Mrs. Chan needs help with two BADLs (bathing, dressing) and all IADLs.</p>
<p class="small">The CFS itself was introduced by audio clip and its level descriptions are not in the notes; the 1–9 range comes from the CGA template.</p>
`},
{t:"Causes, risk factors and outcomes", lo:[4], y:"H", h:`
<p class="why">Frailty is why two 80-year-olds with the same illness have very different outcomes.</p>
<p><b>Causes:</b> debated. Likely contributors are sarcopenia, chronic inflammation, malnutrition and endocrine dysfunction. You don't need to memorize mechanisms; know it is complex and multi-causal.</p>
<div class="cmp"><div><h5>Risk factors</h5><ul><li>Medical illness: stroke, diabetes, arthritis, COPD, cognitive impairment</li><li>Female sex</li><li>Low socioeconomic status</li><li>Depression</li><li>Disability needing ADL help</li></ul></div><div><h5>Consequences</h5><ul><li><span class="k">Falls</span></li><li>Hospitalization, longer stays, worse in-hospital outcomes</li><li>Dependency</li><li><span class="k">Death</span></li><li>Poor outcomes after <span class="k">surgery</span></li></ul></div></div>
`},
{t:"Preventing frailty", lo:[5], y:"M", h:`
<p class="why">Frailty can be prevented and softened, mostly without drugs and through a team.</p>
<ul><li><span class="k">Exercise</span> and preventing immobility</li><li>Mediterranean diet</li><li><span class="k">Protein supplementation</span></li><li>Medical assessment through a <b>Comprehensive Geriatric Assessment</b></li></ul>
<p>Non-drug management usually needs the interdisciplinary team (PT, OT, dietitian and others; see Interdisciplinary Teams and Community Resources).</p>
`},
{t:"Atypical presentation of disease", lo:[6], y:"H", h:`
<p class="why">Frail older adults often don't read the textbook; missing an MI or sepsis because the only sign was a fall or confusion is the classic error.</p>
<p>When sick, frail older adults often present with a <b>geriatric syndrome</b>: <span class="k">weakness or fatigue, falls, delirium, incontinence, functional decline, weight loss</span>.</p>
<table class="tbl"><tr><th>Disease</th><th>Classic</th><th>Atypical in older adults</th></tr>
<tr><td>Rapid atrial fibrillation</td><td>Palpitations, chest pain</td><td>Anorexia, fatigue, falls</td></tr>
<tr><td>Acute MI</td><td>Chest pain, diaphoresis</td><td>Abdominal pain, nausea, acute functional decline, <span class="k">delirium</span></td></tr>
<tr><td>Hyperthyroidism</td><td>Heat intolerance, weight loss with big appetite, palpitations, irritability</td><td>New AF, weakness, <span class="k">apathy</span>, fatigue, delirium</td></tr>
<tr><td>Appendicitis</td><td>RLQ pain, acute abdomen, fever</td><td>Diffuse abdominal pain, dysuria, tachypnea, delirium</td></tr>
<tr><td>Depression</td><td>Sadness, anhedonia, guilt</td><td><span class="k">Lack of sadness</span>, appetite change, sleep disturbance</td></tr></table>
<p class="k">With a geriatric syndrome or vague symptoms, keep an open mind for sepsis, stroke and MI.</p>
<p class="small">The table is for illustration; the notes say it need not be memorized.</p>
`},
{t:"Falls: common and costly", lo:[7], y:"H", h:`
<p class="why">The numbers make the point: falls are frequent, deadly and expensive.</p>
<p><b>Fall</b> (WHO 2021): an event that results in a person <span class="k">coming to rest inadvertently on the ground or floor</span>.</p>
<table class="tbl"><tr><th>Group</th><th>Fall in a year</th></tr>
<tr><td>Community-dwelling, &gt;65</td><td><span class="k">30–40%</span></td></tr>
<tr><td>Community-dwelling, &gt;80</td><td><span class="k">50%</span></td></tr>
<tr><td>Long-term care</td><td>50%</td></tr></table>
<ul><li><span class="k">Leading cause of injury</span> in older adults; <span class="k">5th leading cause of death</span> over 65</li>
<li>Linked to injuries (fractures, brain injury, bruises), disability (<b>fear of falling</b>, loss of mobility), LTC admission, longer hospital stays, death</li>
<li>Cost to Canada: <span class="k">$2 billion a year</span></li></ul>
`},
{t:"Approach to a fall: intrinsic and extrinsic", lo:[7,8], y:"H", h:`
<p class="why">Falls are almost never one thing, which is why "mechanical fall" should never be written. Sort causes into intrinsic and extrinsic.</p>
<div class="cmp"><div><h5>Intrinsic (the person)</h5><ul><li>Poor balance</li><li>Weakness</li><li>Chronic illness</li><li>Visual impairment</li><li>Cognitive impairment</li></ul></div><div><h5>Extrinsic (outside the person)</h5><ul><li><span class="k">Medications</span></li><li>Alcohol</li><li>Poor lighting, loose carpets</li><li>Uneven ground, stairs</li><li>Pets, weather</li></ul></div></div>
<div class="case"><b>Mr. Fall</b>, 83, found at the curb beside his garbage cans. What to ask:<br><b>Intrinsic:</b> PMH (vision, cognition, past falls); preceding symptoms (collateral matters); functional history.<br><b>Extrinsic:</b> medications; alcohol; gait aid use; the environment.</div>
<p>From the CGA template, also ask: number of falls in 12 months; circumstances before, during and after; location; injuries and fractures; <b>syncope</b>; recent new medications. Examine <span class="k">orthostatic vitals</span> and gait (TUG).</p>
<p class="small">Normal aging adds to intrinsic risk (orthostatic hypotension, nocturia, weaker muscles, poor night vision; see Growing Older).</p>
`}
],
rr:["Frailty = complex syndrome of low reserve and resistance to stressors; not the same as comorbidity (≥2 diseases), disability or aging.","Frail phenotype: weakness, weight loss, fatigue, inactivity, anorexia; sarcopenia, osteopenia, deconditioning, gait speed <1 m/s.","Clinical Frailty Scale: Canadian, screens and grades severity (1–9); pair with BADL/IADL assessment.","Risk: stroke, diabetes, arthritis, COPD, cognitive impairment, female, low SES, depression, ADL disability.","Outcomes: falls, hospitalization, longer stays, dependency, death, poor surgical outcomes.","Prevent: exercise, avoid immobility, Mediterranean diet, protein, CGA.","Atypical presentation: geriatric syndromes (falls, delirium, weakness, incontinence, decline, weight loss); MI as delirium; think sepsis, stroke, MI.","Falls: 30–40% over 65, 50% over 80 and in LTC; leading cause of injury, 5th cause of death; $2 billion/yr.","Never 'mechanical fall': intrinsic (balance, weakness, illness, vision, cognition) + extrinsic (meds, alcohol, lighting, carpets, stairs, pets, weather)."],
cards:[["Define frailty.","A complex biological syndrome of decreased reserve and resistance to stressors, increasing vulnerability to adverse outcomes."],["Define comorbidity.","Co-occurrence of two or more conditions or diseases."],["Is frailty the same as aging?","No: some people never become frail, and younger adults with many comorbidities can be frail."],["Five symptoms of frailty.","Weakness, weight loss, fatigue, inactivity, decreased food intake/anorexia."],["Define sarcopenia.","Loss of muscle tissue."],["Gait speed that defines slow gait?","Less than 1 metre per second."],["Canadian tool to screen and grade frailty?","The Clinical Frailty Scale (CFS), scored 1–9."],["Proposed contributors to frailty?","Sarcopenia, chronic inflammation, malnutrition, endocrine dysfunction."],["Risk factors for frailty?","Stroke, diabetes, arthritis, COPD, cognitive impairment, female sex, low SES, depression, ADL disability."],["Consequences of frailty?","Falls, hospitalization, longer stays, worse in-hospital outcomes, dependency, death; poor surgical outcomes."],["Ways to prevent frailty?","Exercise, preventing immobility, Mediterranean diet, protein supplementation, CGA."],["Name the geriatric syndromes listed as atypical presentations.","Weakness/fatigue, falls, delirium, incontinence, functional decline, weight loss."],["Atypical presentations of acute MI in older adults?","Abdominal pain, nausea, acute functional decline, delirium."],["Atypical presentation of hyperthyroidism in older adults?","New AF, generalized weakness, apathy, fatigue, delirium."],["WHO definition of a fall?","An event that results in a person coming to rest inadvertently on the ground or floor."],["Annual fall rate in community-dwelling adults over 65 and over 80?","30–40% and 50%."],["Falls' rank among causes of death over 65?","5th leading cause."],["Annual cost of falls in Canada?","$2 billion."],["Why never write 'mechanical fall'?","Falls are almost always multifactorial (intrinsic and extrinsic causes)."],["Intrinsic fall risk factors?","Poor balance, weakness, chronic illness, visual impairment, cognitive impairment."],["Extrinsic fall risk factors?","Medications, alcohol, poor lighting, loose carpets, uneven ground, stairs, pets, weather."],["Fall history questions from the CGA?","Number in 12 months, circumstances before/during/after, location, injuries/fractures, syncope, recent new medications."]]}
,
{id:"w7-teams", title:"Interdisciplinary Teams and Community Resources for Older Adults", who:"Dr. Alishya Burrell", y:1, mins:9,
big:"Keeping an older adult safely at home takes a team: OT (function, safety, driving), PT (falls, gait aids), pharmacist (medication review, aids), dietitian (nutrition), social worker (caregiver burden, planning, levels of care) and SLP (communication, swallowing), plus community services such as Home Care, the Alzheimer Society, day programs and driving assessment.",
los:["Describe the roles of interdisciplinary team members in caring for an older adult","Create a plan for collaborating with other health professions in order to provide comprehensive and inclusive care to older adults","Recommend appropriate community resources to older adults taking into account the unique needs of the older individual and the mandate, cost and entry criteria of the agency"],
secs:[
{t:"What an interdisciplinary team is", lo:[1], y:"M", h:`
<p class="why">You can't care for older adults alone; the lesson's goal is role clarification: who to call for what.</p>
<p><b>Interdisciplinary teamwork</b>: different types of staff work together, sharing expertise, knowledge and skills to affect patient care (Nancarrow).</p>
<p class="small">"Interprofessional", "interdisciplinary" and "multidisciplinary" are used interchangeably in the curriculum. Here they mean a physician working with other professions (OT, social work and so on), not two physicians from different specialties.</p>
<div class="case">Doris, 83, mildly frail, newly diagnosed with Alzheimer dementia, recently in hospital with delirium, lives at home supported by her daughter Maria. Issues for the team: <b>swallowing, word-finding, falls, frailty, weight loss, driving safety, home safety, caregiver burden</b>.</div>
`},
{t:"Who does what on the team", lo:[1,2], y:"H", h:`
<p class="why">Matching a problem to the right professional is the skill tested here.</p>
<table class="tbl"><tr><th>Team member</th><th>Role</th><th>Doris's issues</th></tr>
<tr><td><b>Occupational therapist</b></td><td>Assesses and manages <span class="k">function, mobility, cognition and safety</span> to keep people living independently at home; knows community resources</td><td>Home safety, driving safety</td></tr>
<tr><td><b>Physiotherapist</b></td><td>Full assessment of <span class="k">fall risk, need for a gait aid and fear of falling</span>; education and tools for mobility in hospital and at home</td><td>Falls, frailty</td></tr>
<tr><td><b>Pharmacist</b></td><td>Reviews medications for <span class="k">indication, renal dosing and drug interactions</span>; sets up aids (dosette, blister packs) for adherence</td><td>Medication safety</td></tr>
<tr><td><b>Registered dietitian</b></td><td>Uses diet history, exam and labs to assess nutrition and risk; calculates <b>protein needs</b> and recommends supplements</td><td>Weight loss, frailty, swallowing (with SLP)</td></tr>
<tr><td><b>Social worker</b></td><td>Optimizes safety, <span class="k">relieves caregiver burden</span>, helps with <b>future planning</b>; explains levels of care</td><td>Caregiver burden</td></tr>
<tr><td><b>Speech-language pathologist</b></td><td><b>Word-finding</b> difficulty (a symptom of dementia): hearing and communication techniques. <span class="k">Swallowing</span> worsens with dementia: aspiration plan with the dietitian</td><td>Word-finding, swallowing</td></tr></table>
<p class="small">The module's matching exercise has no answer key; the right-hand column follows each role's key points.</p>
<p><b>Levels of care</b> (social work clears up common misconceptions; always respect the patient's wishes):</p>
<table class="tbl"><tr><th>Option</th><th>What you get</th><th>Cost</th></tr>
<tr><td>Seniors' apartment</td><td>Independent unit; own meals, laundry, cleaning; activities and someone to call</td><td>Private pay</td></tr>
<tr><td>Retirement home</td><td>Own unit; meals, laundry and cleaning may be provided; paid add-ons (medications, dressing, escort to meals)</td><td>Private pay, expensive</td></tr>
<tr><td>Long-term care (nursing home)</td><td>Shared or private room; <b>full care</b>: transfers, mobility, feeding, toileting, bathing</td><td>Depends on finances; can be subsidized by Ontario</td></tr></table>
`},
{t:"Community resources", lo:[3], y:"H", h:`
<p class="why">Recommending a resource means knowing its mandate, cost and how to get in; these are the London and region examples.</p>
<table class="tbl"><tr><th>Resource</th><th>What it does</th><th>Access and cost</th></tr>
<tr><td><b>Parkwood Institute Driving Program</b> (London; serves Windsor to Guelph and north to Owen Sound)</td><td>OT skilled in driver assessment + certified driving instructor. <b>DriveAble</b>: older adults with <span class="k">cognitive change</span>. <b>Driving Rehabilitation</b>: any age with physical, medical or vision changes</td><td>Barriers: <span class="k">cost and geography</span></td></tr>
<tr><td><b>Alzheimer Society First Link</b></td><td>Education series, memory strategies, support groups and recreation for people with any dementia and their caregivers</td><td><span class="k">Almost all free</span>; any physician can fax a referral or call the local society</td></tr>
<tr><td><b>Home Care</b> (also called CCAC, LHIN, now <b>Ontario Health atHome</b>)</td><td><span class="k">OHIP-funded</span> nursing, OT, PT, social work and personal support at home; coordinates pay-per-service help (homemaking, day programs, meals, transport) and <span class="k">long-term care admission</span></td><td>Referral by <span class="k">physician, patient or caregiver</span>; PSW shortage and long waits</td></tr>
<tr><td><b>Adult day programs</b></td><td>Windsor: Alzheimer Society of Windsor Essex program. London: McCormick Dementia Services, with caregiver support groups</td><td>Windsor: via the Alzheimer Society, formal dementia diagnosis, <b>$10–20/day</b>. London: <span class="k">via Home Care</span>, minimal cost; waits of many months</td></tr></table>
`},
{t:"Putting it together: Mr. K", lo:[2,3], y:"H", h:`
<p class="why">A typical case question: name the team members and the resources, with a reason for each.</p>
<div class="case">Mr. K, 92, moderate dementia, MMSE 11/30 (down from before). His wife is overwhelmed and can't leave him alone. He has twice wandered and been walked home by a neighbour at night without a coat, needs help dressing and reminders for medications, and has fallen twice outside using his cane. No children; his wife has never driven.</div>
<div class="cmp"><div><h5>Team members</h5><ul><li><b>Social worker</b>: caregiver stress, future planning, respite</li><li><b>Physiotherapist</b>: fall risk</li><li><b>Occupational therapist</b>: kitchen safety, gait aid</li></ul></div><div><h5>Community resources</h5><ul><li><b>Home and community care</b>: help with ADLs (dressing, bathing), day program application, respite</li><li><b>Alzheimer Society</b>: education, recreation therapy at home</li></ul></div></div>
`}
],
rr:["Interdisciplinary = physician + other professions (not two physicians); goal is role clarification.","OT: function, mobility, cognition, home and driving safety; knows community resources.","PT: fall risk, gait aid, fear of falling.","Pharmacist: indications, renal dosing, interactions; dosette or blister packs.","Dietitian: nutrition risk, protein needs, supplements. SLP: word-finding and swallowing (aspiration plan with dietitian).","Social worker: caregiver burden, future planning, levels of care.","Seniors' apartment and retirement home are private pay; LTC gives full care and can be subsidized.","Home Care (CCAC/LHIN/Ontario Health atHome): referral by anyone; OHIP-funded nursing, OT, PT, SW, PSW; LTC applications.","Alzheimer Society First Link: mostly free; Parkwood DriveAble: cognitive driving assessment (cost, geography); day programs: Windsor $10–20/day, London via Home Care."],
cards:[["What does 'interdisciplinary' mean in this curriculum?","A physician working with other health professions, not two physicians of different specialties."],["Which team member assesses home safety and driving?","Occupational therapist."],["Which team member assesses fall risk and gait aids?","Physiotherapist."],["Three things a pharmacist reviews?","Appropriate indications, renal dosing, drug-drug interactions."],["Who calculates protein requirements?","Registered dietitian."],["Who addresses caregiver burden and future planning?","Social worker."],["Who manages word-finding difficulty and swallowing in dementia?","Speech-language pathologist (swallowing plan with the dietitian)."],["Retirement home vs long-term care?","Retirement home: own unit, optional paid services, private pay. LTC: full care (transfers, feeding, toileting, bathing), cost can be subsidized by Ontario."],["Who can refer to Home Care?","The physician, the patient or the caregiver."],["Current name for Ontario's home care (formerly CCAC/LHIN)?","Ontario Health atHome."],["What does Home Care provide?","OHIP-funded nursing, OT, PT, social work and personal support at home, and coordination of community services and LTC admission."],["What does the Alzheimer Society First Link offer, and at what cost?","Education, memory strategies, support groups and recreation; almost all free."],["What is DriveAble?","Parkwood's driving assessment for older adults with cognitive change."],["Barriers to the Parkwood driving program?","Cost and geography."],["How do you refer to a London adult day program?","Through Home Care."],["Mr. K: which team members?","Social worker (caregiver stress, planning, respite), physiotherapist (falls), occupational therapist (kitchen safety, gait aid)."],["Mr. K: which community resources?","Home and community care (ADL help, day program, respite) and the Alzheimer Society (education, recreation therapy)."]]}
]},
{name:"4 · Localizing in the nervous system", lectures:[
{id:"w7-neuro", title:"Introduction to Neurofunction", who:"Dr. Christen Shoesmith", y:3, mins:14,
big:"Neurology runs in four steps: describe, localize, build a differential, then investigate; UMN signs mean the brain or cord, LMN signs mean the anterior horn cell outward, the pattern of weakness narrows the level, and the speed of onset points to the cause.",
los:["Discuss organization of the nervous system","Describe the basic motor, sensory and visual pathways within the nervous system","Distinguish between upper motor neuron vs lower motor neuron signs","Develop an approach to localization of lesions in the nervous system","Apply an approach to differential diagnosis of lesions within the nervous system in case scenarios"],
secs:[
{t:"Building blocks: neurons, CNS and PNS", lo:[1], y:"M", h:`
<p class="why">Localization is just asking which of these parts is broken, so you need the parts list first.</p>
<ul><li><b>Neuron</b>: cell body (nucleus), dendrites (projections), and a long <b>axon</b> that carries action potentials to other neurons or muscle via the terminal and synapse. <b>Myelin</b> insulates the axon.</li></ul>
<div class="cmp"><div><h5>Central nervous system</h5><p><span class="k">Brain and spinal cord</span></p></div><div><h5>Peripheral nervous system</h5><p><span class="k">Cranial nerves, nerve roots, plexus, nerves, neuromuscular junction, muscle</span>, sensory receptors</p></div></div>
<table class="tbl"><tr><th>CNS tissue</th><th>Made of</th><th>Examples</th></tr>
<tr><td><b>Grey matter</b></td><td>Neuron cell bodies</td><td>Cortex (folded outer layer); basal ganglia and thalamus (deep); nuclei such as cranial nerve nuclei</td></tr>
<tr><td><b>White matter</b></td><td>Axon tracts; myelin makes it white</td><td>Tracts linking one CNS area to another</td></tr></table>
`},
{t:"What each part of the brain and cord does", lo:[1], y:"H", h:`
<p class="why">Matching a deficit to a lobe or structure is the first layer of localization.</p>
<table class="tbl"><tr><th>Region</th><th>Functions</th></tr>
<tr><td><b>Frontal lobe</b></td><td><span class="k">Motor</span>, <span class="k">speech production</span>, executive function (planning, problem solving)</td></tr>
<tr><td><b>Parietal lobe</b></td><td><span class="k">Sensation</span>, orienting attention in time and space</td></tr>
<tr><td><b>Temporal lobe</b></td><td>Auditory processing, <span class="k">language understanding</span>, memory</td></tr>
<tr><td><b>Occipital lobe</b></td><td><span class="k">Vision</span></td></tr>
<tr><td>Basal ganglia</td><td>Deep nuclei that integrate cortical activity into one movement; <b>speed of movement</b></td></tr>
<tr><td>Thalamus</td><td>Relay centre; most sensory input relays here</td></tr>
<tr><td>Limbic system</td><td>Emotion and memory (hippocampus, amygdala, cingulate)</td></tr>
<tr><td>Cerebellum</td><td><span class="k">Coordination</span>: fine-tunes limb, gait, speech and swallowing</td></tr>
<tr><td>Brainstem (midbrain, pons, medulla)</td><td>Cranial nerve nuclei; sensory tracts in and motor tracts out</td></tr></table>
<p><b>Language</b> lives in the <b>dominant hemisphere</b>: almost always the <span class="k">left in right-handers</span>; in left-handers still mostly left, but <b>27% right</b>.</p>
<p><b>Spinal cord:</b> cervical (C1–C8), thoracic (T1–T12), lumbar and sacral segments. The cord <span class="k">ends at about the L1 vertebral body</span>; below it lies the <b>cauda equina</b> (lumbar roots). Sensory tracts ascend, motor tracts descend.</p>
<p class="small">One slide groups the lower cord as "lumbosacral (L1–S1)", another lists lumbar L1–L5 and sacral S1–S4. Standard anatomy counts five sacral segments (S1–S5).</p>
`},
{t:"The motor pathway and where weakness can arise", lo:[2], y:"H", h:`
<p class="why">Weakness can come from any of eight levels along one chain; walking the chain is how you localize.</p>
<ol class="steps"><li><b>Motor cortex</b> plans movement for the <span class="k">opposite</span> side of the body</li><li>Axons descend in <b>white matter</b> to the brainstem, where they <span class="k">cross</span> (now on the same side as the movement) and continue down the cord</li><li><b>Anterior horn cell</b> (motor neuron in the cord)</li><li>Its axon leaves via the <b>nerve root</b> → <b>peripheral nerve</b> → <b>neuromuscular junction</b> → <b>muscle</b></li></ol>
<p><b>Possible localizations of weakness:</b> brain, brainstem, spinal cord, anterior horn cells, roots, peripheral nerves, neuromuscular junction, muscle.</p>
<p><b>Refining loops</b> feed back to the motor cortex:</p>
<div class="cmp"><div><h5>Cerebellum</h5><p>Improves <b>accuracy</b>. Lesions cause <span class="k">incoordination, not weakness</span>.</p></div><div><h5>Basal ganglia</h5><p>Control, integration and <b>timing</b>. Lesions cause <span class="k">no weakness</span> but either difficulty starting, slow movement and rigidity (<b>parkinsonism</b>) or excess movement (chorea, dystonia, athetosis, hemiballismus).</p></div></div>
`},
{t:"Upper vs lower motor neuron signs", lo:[3], y:"H", h:`
<p class="why">This one table decides CNS vs PNS, the first fork of every localization.</p>
<table class="tbl"><tr><th></th><th>Upper motor neuron (UMN)</th><th>Lower motor neuron (LMN)</th></tr>
<tr><td>Where</td><td><span class="k">CNS</span>: brain or spinal cord</td><td><span class="k">PNS</span>: anterior horn cell, root, plexus, nerve, NMJ, muscle</td></tr>
<tr><td>Tone</td><td><span class="k">Spasticity</span></td><td>Normal</td></tr>
<tr><td>Tendon reflexes</td><td><span class="k">Hyperactive</span></td><td>Reduced or absent</td></tr>
<tr><td>Plantar response</td><td><span class="k">Extensor (Babinski)</span></td><td>Flexor or absent</td></tr>
<tr><td>Atrophy</td><td>No significant atrophy</td><td><span class="k">Muscle atrophy</span></td></tr>
<tr><td>Fasciculations</td><td>None</td><td>May be present</td></tr></table>
<p class="mn">UMN = "up": tone up, reflexes up, toes up. LMN = "less": less muscle (atrophy), fewer reflexes, plus twitching (fasciculations).</p>
`},
{t:"Sensory and visual pathways", lo:[2], y:"H", h:`
<p class="why">Sensory and visual findings help pin the level; the crossing points explain which side is affected.</p>
<p><b>Sensory chain:</b> peripheral nerve → root → spinal cord → brainstem → <span class="k">thalamus</span> → subcortical white matter → primary sensory cortex.</p>
<table class="tbl"><tr><th></th><th>Dorsal columns</th><th>Spinothalamic tract</th></tr>
<tr><td>Carries</td><td><span class="k">Vibration and proprioception</span></td><td><span class="k">Pain and temperature</span></td></tr>
<tr><td>Position in cord</td><td>Dorsal (back) of the cord</td><td>Lateral cord</td></tr>
<tr><td>Crosses</td><td>In the <span class="k">medulla</span> (ipsilateral in the cord)</td><td><span class="k">On entering the cord</span> (contralateral in the cord)</td></tr></table>
<p class="small">The slides mark the two sensory tracts "nice to know only".</p>
<p><b>Visual pathway:</b> the image lands inverted and flipped on the retina → optic nerves → <b>optic chiasm</b>, where the information about the <span class="k">left half of the visual field from each eye travels to the right optic tract</span> (and vice versa) → eventually the <b>occipital pole</b>. So a lesion behind the chiasm on one side affects the opposite half of the visual field in both eyes.</p>
`},
{t:"Localizing a lesion", lo:[4], y:"H", h:`
<p class="why">This is the method you'll apply in every neuro case for the rest of medical school.</p>
<ol class="steps"><li><b>Describe</b> the problem: summarize symptoms and signs</li><li><b>Localize</b> the lesion using logic</li><li><b>Differential</b>: from tempo, demographics and associated symptoms</li><li><b>Plan</b> investigations and management</li></ol>
<p><b>How to localize:</b> first, <span class="k">CNS or PNS?</span> (UMN features → CNS; LMN features → PNS). Then refine: cortical features (<b>language or neglect</b>)? Is sensation affected or spared? Distribution of symptoms? <b>Bladder</b> symptoms?</p>
<table class="tbl"><tr><th>Pattern of weakness</th><th>Likely site</th></tr>
<tr><td>Hemibody <span class="k">with face or cranial nerves</span></td><td>Brain</td></tr>
<tr><td>Hemibody, <span class="k">no face or cranial nerves</span></td><td>Spinal cord</td></tr>
<tr><td>Quadriparesis (all 4 limbs)</td><td><span class="k">Cervical cord</span></td></tr>
<tr><td>Paraparesis (both legs)</td><td>Thoracic cord or lumbar roots</td></tr>
<tr><td>Single myotome</td><td>One root</td></tr>
<tr><td>Single nerve / several nerves</td><td>Peripheral nerve(s)</td></tr>
<tr><td><span class="k">Eyes and swallowing</span></td><td>Neuromuscular junction</td></tr>
<tr><td><span class="k">Generalized proximal</span></td><td>Muscle</td></tr></table>
<p>Because the cord ends at L1: lesions at <span class="k">L1 and above give a UMN pattern; below L1, an LMN pattern</span> (roots).</p>
<p><b>Why localize?</b> To know what to image, or whether it can be imaged. <span class="k">Don't order a CT head for a spinal cord problem.</span></p>
`},
{t:"Time course and the differential", lo:[5], y:"H", h:`
<p class="why">Once you know where, how fast it came on tells you what.</p>
<table class="tbl"><tr><th>Onset</th><th>Think of</th></tr>
<tr><td><b>Hyperacute</b> (seconds to minutes)</td><td><span class="k">Stroke</span> (ischemic or hemorrhagic), migraine aura (resolves over minutes), trauma</td></tr>
<tr><td><b>Acute</b> (hours to a couple of days)</td><td>Inflammation, infection</td></tr>
<tr><td><b>Subacute</b> (days to weeks)</td><td>Inflammation, infection, <span class="k">tumour</span>, toxic</td></tr>
<tr><td><b>Chronic</b> (months to years)</td><td><span class="k">Degenerative</span>, hereditary</td></tr></table>
<p><b>Lesion differential (VITAMINS + C, D):</b></p>
<table class="tbl"><tr><td><b>V</b>ascular</td><td><b>I</b>nfectious</td><td><b>T</b>rauma</td><td><b>A</b>utoimmune</td><td><b>M</b>etabolic / medication</td></tr>
<tr><td><b>I</b>nflammation / iatrogenic</td><td><b>N</b>eoplastic</td><td><b>S</b>eizure / psychogenic</td><td><b>C</b>ongenital</td><td><b>D</b>egenerative</td></tr></table>
`},
{t:"Practice cases", lo:[4,5], y:"M", h:`
<p class="why">The four slide cases; try each before opening the reasoning.</p>
<p class="small">The slides pose these without answers; the reasoning below applies the lecture's own localization and tempo rules.</p>
<details><summary><b>Case 1</b>: 44-year-old physician, sudden flashes of light on the right while studying; distorted vision in the right side of each eye when either eye is closed; otherwise well.</summary>
<p><b>Localize:</b> the same (right) half of the field in <i>both</i> eyes = behind the chiasm on the <b>left</b>, most likely the left occipital lobe. <b>Tempo:</b> hyperacute. <b>DDx:</b> migraine aura (positive phenomena such as flashes, resolves over minutes) vs stroke.</p></details>
<details><summary><b>Case 2</b>: 75-year-old man; over 2 months trouble naming objects, then wrong words, now sentences make no sense. Slight right facial droop, poor naming and repetition, follows commands, reflexes normal.</summary>
<p><b>Localize:</b> language = <b>dominant (left) hemisphere cortex</b>; right face involved fits the left brain. <b>Tempo:</b> progressive over weeks to months (subacute). <b>DDx:</b> tumour, inflammation, infection; a degenerative process if it keeps creeping on.</p></details>
<details><summary><b>Case 3</b>: 68-year-old woman; 3 weeks of worsening gait, falls, clumsy hands, urinary frequency and urgency. Mild bilateral hip flexor weakness, very brisk reflexes in arms and legs, both toes up, poor vibration at both great toes, wide unsteady gait.</summary>
<p><b>Localize:</b> UMN signs in all four limbs + dorsal column loss + bladder symptoms, no face involved = <b>cervical spinal cord</b>. <b>Tempo:</b> subacute. <b>DDx:</b> tumour or other compression, inflammation, infection, toxic/metabolic. Image the cervical spine, not the head.</p></details>
<details><summary><b>Case 4</b>: 59-year-old woman; 6 months of low energy, stiffness, slowing. No sensory, bladder or weight change. Reduced blinking, soft speech, normal power and reflexes, slow finger taps on both sides, reduced arm swing.</summary>
<p><b>Localize:</b> slow movement and rigidity with normal strength and reflexes = <b>basal ganglia</b> (parkinsonism). <b>Tempo:</b> chronic. <b>DDx:</b> degenerative (e.g. Parkinson disease).</p></details>
`}
],
rr:["CNS = brain + cord; PNS = cranial nerves, roots, plexus, nerves, NMJ, muscle.","Frontal: motor, speech production, executive. Parietal: sensation, spatial attention. Temporal: hearing, language comprehension, memory. Occipital: vision.","Language is in the dominant hemisphere: left in almost all right-handers; 27% of left-handers are right-dominant.","Cord ends at L1; below is the cauda equina. L1 and above → UMN pattern; below L1 → LMN.","Motor chain: cortex → white matter → cross in brainstem → cord → AHC → root → nerve → NMJ → muscle.","UMN: spasticity, hyperreflexia, Babinski, no atrophy or fasciculations. LMN: atrophy, normal tone, low/absent reflexes, fasciculations.","Cerebellum and basal ganglia cause no weakness: incoordination; parkinsonism or chorea.","Dorsal columns (vibration, proprioception) cross in the medulla; spinothalamic (pain, temperature) cross on entry.","Weakness patterns: hemi + face = brain; hemi no face = cord; 4 limbs = cervical cord; legs = thoracic cord/lumbar roots; eyes + swallowing = NMJ; proximal = muscle.","Approach: describe → localize → DDx by tempo (hyperacute stroke; acute/subacute inflammation, infection, tumour; chronic degenerative) → investigate."],
cards:[["What makes up the CNS? The PNS?","CNS: brain and spinal cord. PNS: cranial nerves, roots, plexus, nerves, NMJ, muscle, sensory receptors."],["Grey vs white matter?","Grey: neuron cell bodies (cortex, deep nuclei). White: myelinated axon tracts."],["Functions of the frontal lobe?","Motor function, speech production, executive function."],["Functions of the temporal lobe?","Auditory processing, language understanding, memory."],["Function of the parietal lobe?","Sensation and orienting attention in time and space."],["Dominant hemisphere in right-handers? In left-handers?","Almost always left; left-handers mostly left, 27% right."],["Main role of the basal ganglia?","Integrate cortical activity into a single movement; speed of movement."],["Role of the thalamus?","Relay centre for most sensory input."],["Where does the spinal cord end?","At about the L1 vertebral body; below is the cauda equina."],["Where do the motor tracts cross?","In the brainstem."],["Eight possible localizations of weakness?","Brain, brainstem, spinal cord, anterior horn cells, roots, peripheral nerves, NMJ, muscle."],["UMN signs?","Spasticity, hyperactive reflexes, extensor plantars (Babinski), no significant atrophy, no fasciculations."],["LMN signs?","Atrophy, normal tone, reduced or absent reflexes, flexor or absent plantars, possible fasciculations."],["Do cerebellar lesions cause weakness?","No: they cause incoordination."],["Basal ganglia dysfunction causes?","No weakness; parkinsonism (slow, rigid, hard to start) or excess movements (chorea, dystonia, athetosis, hemiballismus)."],["What does the dorsal column carry, and where does it cross?","Vibration and proprioception; crosses in the medulla."],["What does the spinothalamic tract carry, and where does it cross?","Pain and temperature; crosses on entering the spinal cord."],["What happens at the optic chiasm?","Left visual hemifield information from each eye goes to the right optic tract, and vice versa."],["Four steps of the neurological approach?","Describe, localize, differential diagnosis, plan investigations and management."],["Hemiparesis with facial weakness localizes to?","The brain."],["Weakness of eyes and swallowing localizes to?","The neuromuscular junction."],["Generalized proximal weakness localizes to?","Muscle."],["Quadriparesis localizes to?","The cervical spinal cord."],["Lesion above vs below L1?","L1 and above: UMN pattern. Below L1: LMN pattern (roots)."],["Hyperacute onset suggests?","Stroke, migraine aura, trauma."],["Chronic onset over months to years suggests?","Degenerative or hereditary disease."],["Why localize before imaging?","To image the right place (e.g. don't CT the head for a cord problem)."]]}
]}
]});

// Week 8 · Pharmacology & Prescribing (Oct 19–22, 2026)
BK.weeks.push({n:8, title:"Pharmacology & Prescribing", blurb:"How drugs bind their targets and why dose and response are curved, how the body absorbs, spreads, changes and removes them, how half-life sets dosing, and how to prescribe safely for real patients: adverse reactions, interactions, genes, age and adherence.", groups:[
{name:"1 · What a drug is and how to prescribe one", lectures:[
{id:"w8-intro", title:"Introduction to Basic and Clinical Pharmacology", who:"Dr. Fabiana Caetano Crowley", y:1, mins:35,
big:"Prescribing errors are common and mostly preventable; pharmacology (how drugs act and move) and clinical pharmacology (drug action in people) are the science that makes prescribing rational, starting with the right words: drug vs medicine, generic vs trade names, and abbreviations that can't be misread.",
los:["Explain why prescribing errors matter and why they happen","Define pharmacology, drug, medicine, clinical pharmacology and therapeutics","Describe how an active ingredient becomes a medicine and the kinds of molecules used as drugs","Distinguish chemical, generic and trade names","Read common prescribing abbreviations and explain why some should not be used"],
secs:[
{t:"Why prescribing needs a science", lo:[1], y:"M", h:`
<p class="why">Sets the stakes for the whole week: most of what follows exists to stop the errors on this slide.</p>
<ul><li>Over <b>500 million</b> prescriptions dispensed in Canada (2009 survey); over <b>$20 billion</b> spent on medications in 2024 (CIHI).</li>
<li>Prescribing errors are <span class="k">common, preventable and dangerous</span>: 2 to 514 errors per 1,000 items (2009 review of 24 studies, prescribers below consultant grade); an 8.9% error rate in a large multi-hospital study; errors in 23% to 92% of prescribed drugs (2023 outpatient review).</li>
<li><span class="k">Dosing errors are the most common type.</span></li></ul>
<p><b>Why they happen</b>: knowledge deficit, dosing errors, abbreviation misuse, lack of practice.</p>
<p><b>The goal is prescribing competence</b>, built from foundational knowledge, therapeutic reasoning, decision-making, evaluation of information, attitudes of safe and rational prescribing, analytical skills, experience and legal knowledge.</p>
`},
{t:"Core definitions", lo:[2], y:"H", h:`
<p class="why">These terms are used precisely all week; "pharmacology" and "therapeutics" are not the same thing.</p>
<table class="tbl"><tr><th>Term</th><th>Definition on the slides</th></tr>
<tr><td><b>Pharmacology</b></td><td>The science of any substance that interacts with living systems and changes them: its chemical, physical and biological properties, its beneficial effects and its toxicity.</td></tr>
<tr><td><b>Drug</b></td><td>A medicine or other substance that produces a physiological effect when introduced into the body. Used for <span class="k">diagnosis</span> (contrast agent), <span class="k">treatment</span> (proton pump inhibitor for a gastric ulcer) or <span class="k">prevention</span> (calcium and vitamin D for osteoporosis).</td></tr>
<tr><td><b>Clinical pharmacology</b></td><td>"The study of drug action in man, providing the scientific basis for rational, safe and effective prescribing" (IUPHAR).</td></tr>
<tr><td><b>Therapeutics</b></td><td>The use of drugs as medicines to cure, control or prevent disease: basic and clinical pharmacology applied to relieve suffering.</td></tr></table>
<p>Basic and clinical pharmacology underpin the <b>WHO 6-step approach to rational prescribing</b> (problem → objective → treatment choice → start → inform → monitor), covered in Prescribing 1.</p>
`},
{t:"From molecule to medicine", lo:[3], y:"M", h:`
<p class="why">Explains why two products with the same active ingredient can behave differently (excipients and formulation change absorption: see Pharmacokinetics).</p>
<ol class="steps"><li><b>Active pharmaceutical ingredient (API)</b>: the compound that produces the therapeutic and potentially harmful effects.</li>
<li><b>Excipients</b>: inert ingredients added for stability, longer action and other reasons.</li>
<li><b>Drug formulation</b>: the final product the patient actually receives.</li>
<li><b>Drug delivery system</b>: capsules, intrauterine devices, inhalers.</li></ol>
<div class="cmp"><div><h5>Drug</h5><p>A single molecule.</p></div><div><h5>Medicine</h5><p>A mixture of substances formulated for therapeutic use.</p></div></div>
<p><b>Kinds of molecules used as drugs</b>: small chemical molecules (<span class="k">the majority</span>), elements and vitamins (iron, B12), plant-derived products (cannabis, valerian, ginseng), peptides (teriparatide, from parathyroid hormone), full proteins (enzymes) and oligonucleotides (mRNA vaccines).</p>
<p><b>Biologics</b>: vaccines, blood components, allergenics, cells, gene therapy, tissues and recombinant proteins, from human, animal or microbial sources. Unlike most chemically synthesised drugs of known structure, they are <span class="k">complex mixtures, heat-sensitive and prone to microbial contamination</span>, so they need aseptic manufacture.</p>
`},
{t:"Drug names", lo:[4], y:"M", h:`
<p class="why">Prescribe and learn by generic name; trade names multiply and differ between countries.</p>
<table class="tbl"><tr><th>Name</th><th>Example</th></tr>
<tr><td>Chemical name</td><td>(2S,5R,6R)-6-{[(2R)-2-amino-2-(4-hydroxyphenyl)acetyl]amino}-3,3-dimethyl-7-oxo-4-thia-1-azabicyclo[3.2.0]heptane-2-carboxylic acid</td></tr>
<tr><td><span class="k">Generic name</span></td><td>Amoxicillin</td></tr>
<tr><td>Proprietary (trade) name</td><td>Amoxil (Canada), Apo-Amoxi, Gen-Amoxicillin, Novamoxin, Nu-Amoxi</td></tr></table>
<p>One generic drug, many trade names.</p>
`},
{t:"Prescribing abbreviations", lo:[5], y:"H", h:`
<p class="why">Abbreviation misuse is one of the listed causes of prescribing errors; know what they mean, and know which ones not to write.</p>
<div class="cmp"><div><h5>Route and site</h5><ul><li>p.o.: orally</li><li>I.M.: intramuscularly</li><li>Subq.: subcutaneous</li><li>I.V.: intravenous</li><li>O.D.: <span class="k">right eye</span></li><li>O.S.: left eye</li><li>O.U.: both eyes</li></ul></div>
<div><h5>Frequency</h5><ul><li>q.d.: once a day</li><li>b.i.d.: twice a day</li><li>t.i.d.: three times a day</li><li>q.i.d.: four times a day</li><li>q.h.s.: before bed</li><li>q.4h / q.6h: every 4 / 6 hours</li><li>q.o.d.: every other day</li><li>prn: as needed</li></ul></div></div>
<div class="warn">Several of these are on the <b>ISMP Canada "Do Not Use" list</b>. qd, qid and qod are easily confused with each other; write "daily", "four times daily", "every other day" in full. Instead of "prn", write the indication: "as needed for severe back pain" (Prescribing 4).</div>
`}
],
rr:["Prescribing errors: common, preventable, dangerous; dosing errors are the most common type.","Causes: knowledge deficit, dosing errors, abbreviation misuse, lack of practice.","Pharmacology = any substance that changes a living system (properties, benefits, toxicity); therapeutics = using drugs to cure, control or prevent disease.","Clinical pharmacology = drug action in humans, the basis of rational, safe, effective prescribing.","Drugs are used for diagnosis, treatment and prevention.","API (active) + excipients (inert) → formulation → delivery system. Drug = one molecule; medicine = formulated mixture.","Most drugs are small molecules; biologics are complex, heat-sensitive mixtures needing aseptic manufacture.","Chemical name → generic name (amoxicillin) → many trade names.","O.D. = right eye; qd, qid, qod are on the do-not-use list: write them out."],
cards:[["Most common type of prescribing error?","Dosing errors."],["Four reasons prescribing errors happen (slide)?","Knowledge deficit, dosing errors, abbreviation misuse, lack of practice."],["Define pharmacology.","The science of any substance that interacts with a living system and changes it, including its properties, beneficial effects and toxicity."],["Define clinical pharmacology.","The study of drug action in humans, giving the scientific basis for rational, safe and effective prescribing."],["Define therapeutics.","Using drugs as medicines to cure, control or prevent disease."],["Three uses of drugs, with the slide's examples?","Diagnosis (contrast agent), treatment (PPI for ulcer), prevention (calcium + vitamin D for osteoporosis)."],["What is the API?","Active pharmaceutical ingredient: the compound producing therapeutic and harmful effects."],["What are excipients?","Inert ingredients added for stability, longer action and other reasons."],["Drug vs medicine?","Drug = a single molecule; medicine = a mixture formulated for therapeutic use."],["Most drugs are what kind of molecule?","Small chemical molecules."],["Example of a peptide drug on the slide?","Teriparatide (from parathyroid hormone)."],["How do biologics differ from conventional drugs?","Complex, poorly characterised mixtures; heat-sensitive and prone to contamination, so need aseptic manufacture."],["Generic and one trade name for the slide's example?","Amoxicillin; Amoxil (also Apo-Amoxi, Novamoxin...)."],["What does O.D. mean on the abbreviation table?","In the right eye (O.S. left, O.U. both)."],["q.o.d.? q.h.s.?","Every other day; before bed."],["Which list says not to use qd, qid, qod?","ISMP Canada's Do Not Use list (write them out in full)."]]}
,
{id:"w8-rx1", title:"Prescribing 1: Patient-Centered Management Planning", who:"Dr. Cody Jackson", y:2, mins:60,
big:"Rational prescribing follows the WHO six steps (define the problem, set an objective with the patient, choose a standard treatment and check it suits this patient, start, inform, monitor), and almost everything that makes a choice safe comes from a good history, especially the medication history.",
los:["Outline the 6 steps of the World Health Organization's (WHO) framework to rational prescribing","Explore the personal, cultural and ethnic perspective of the patient, their family and/or caregivers and impact of these perspectives on the therapeutic options","Explain how therapeutic goals are developed","Explain treatment plans based on available evidence","Outline the process of collecting a medication history, identifying risk factors for adverse effects"],
secs:[
{t:"The WHO 6-step framework", lo:[1], y:"H", h:`
<p class="why">This is the structure for every prescribing question in the course; Prescribing 4 adds two more steps to it.</p>
<table class="tbl"><tr><th>Step</th><th>What you do</th></tr>
<tr><td>1. Define the patient's problem</td><td>Symptoms, diagnosis, patient characteristics</td></tr>
<tr><td>2. Specify the therapeutic objective</td><td>Curative, symptomatic or preventive</td></tr>
<tr><td>3a. Choose your standard treatment</td><td>Based on available evidence</td></tr>
<tr><td>3b. Verify suitability for this patient</td><td>Contraindications, interactions, comedications</td></tr>
<tr><td>4. Start treatment</td><td>Write the prescription</td></tr>
<tr><td>5. Give information, instructions and warnings</td><td></td></tr>
<tr><td>6. Monitor (and stop?) treatment</td><td>Continue, adjust or stop based on effect</td></tr></table>
<p class="mn">Problem, Purpose, Pick, Prove it fits, Prescribe, Prepare the patient, Progress check.</p>
`},
{t:"Step 1: define the problem", lo:[1], y:"M", h:`
<p class="why">Treating the wrong problem is the first physician-related cause of adverse reactions (Prescribing 2).</p>
<ul><li>Identify the target of treatment: physical, mental health, social, or (commonly) mixed.</li>
<li>Use the Week 1 diagnostic pathway: is the patient stable? → history → physical exam → investigations → differential → treat.</li>
<li>High-yield history: change over time, alleviating and aggravating factors. General rule: bad things (infections) almost always get worse over time.</li>
<li>Open with the patient's agenda: "How can I help you today?", "What is your goal for this visit?"</li></ul>
`},
{t:"Step 2: the therapeutic objective, set with the patient", lo:[2,3], y:"H", h:`
<p class="why">A goal the patient doesn't share won't be met; this is where culture, beliefs and caregivers enter the plan.</p>
<ul><li><b>Patient-centered</b>: ask the patient their goals of care; they are <span class="k">not always aligned with yours</span>.</li>
<li>The patient's perspective is heavily shaped by <b>cultural and religious beliefs</b>.</li>
<li><b>Caregivers</b> are an extension of your "patient" and affect which options are realistic.</li></ul>
<div class="cmp"><div><h5>Curative</h5><p>Aim to cure the disease.</p></div><div><h5>Palliative / symptomatic</h5><p>Focus on managing symptoms. <span class="k">Palliative does not mean "dying."</span> Many conditions are transient (the common cold): the goal is to make the patient feel better, not to cure.</p></div></div>
<p>The WHO framework also lists <b>preventive</b> objectives. Good objectives are specific and measurable (e.g. a blood pressure target: see Prescribing 4).</p>
`},
{t:"Step 3a: choosing a standard treatment", lo:[4], y:"H", h:`
<p class="why">First-line choices come from evidence, not habit, but you don't need to memorise every drug in a class.</p>
<p>Two primary factors decide which treatments are first-line: <span class="k">efficacy and safety</span>, both from medical research.</p>
<ul><li>How well does it shorten the disease course or improve quality of life? Does it cause side effects? What are the <b>NNT</b> (number needed to treat) and <b>NNH</b> (number needed to harm)?</li>
<li>How to use the research: reading primary literature (unlikely day to day); <b>summary tools</b> (guidelines, journals, electronic decision tools such as DynaMed, Micromedex and RxTx through Western Libraries, Toronto Notes); asking seniors and supervisors.</li></ul>
<p>Most physicians keep a list of <b>"go-to" drugs</b> for common conditions (the WHO "P-drugs" in Prescribing 4).</p>
`},
{t:"Step 3b: is it right for this patient?", lo:[2,5], y:"H", h:`
<p class="why">The standard choice becomes the wrong choice when it meets this patient's kidneys, other drugs, budget or beliefs.</p>
<table class="tbl"><tr><th>Factor</th><th>What to think about</th></tr>
<tr><td>Other medications</td><td>Drug-drug interactions</td></tr>
<tr><td>Allergies</td><td>What happened? Anaphylaxis?</td></tr>
<tr><td>Past medical history</td><td>Diseases that interact with the plan; prior drug reactions</td></tr>
<tr><td><span class="k">Kidney / liver disease</span></td><td>Alters metabolism and clearance: dose adjustment or monitoring</td></tr>
<tr><td>Age</td><td>Healthy adults: same doses. Children: dosed by age/weight. Older adults: occasional adjustment, may start lower</td></tr>
<tr><td>Sex</td><td>Usually minimal impact for sex-unrelated conditions</td></tr>
<tr><td>Race</td><td>Most drug studies were done in middle-aged white men; keep this in mind</td></tr>
<tr><td>Contraindications</td><td>Some drugs need specific questions (oral contraceptives, tPA)</td></tr>
<tr><td>Cost</td><td>Insurance? Disability? Can they afford it? Ontario EAP and LU codes (special funding routes)</td></tr>
<tr><td>Access</td><td>Do pharmacies carry it? In time? Specialist needed?</td></tr></table>
<p>Also: does the patient <b>agree</b> with the plan? Treatment ≠ medication; there is always a <b>non-pharmacologic</b> component.</p>
<div class="box"><b>Taking a medication history</b><ul><li>All medications: prescriptions, tablets, creams, inhalers, over-the-counter products and supplements; dose, frequency and what each is for.</li>
<li>Allergies: what happened, was it anaphylaxis?</li>
<li>Any significant side effect from a medication before?</li>
<li>What has been tried for this condition, at what dose?</li>
<li>Pharmacists can supply the dispensing list; watch for drug-drug interactions.</li></ul></div>
`},
{t:"Steps 4 to 6: start, inform, monitor and stop", lo:[3,4,5], y:"H", h:`
<p class="why">Most side effects are found by asking, so the follow-up plan is part of the prescription.</p>
<p><b>Step 4, start</b>: check the patient understands why this treatment, what the end-goal is, how to pick up the prescription, and any concerns. Discuss side effects: outline <span class="k">the common and the dangerous</span>, not all of them.</p>
<p><b>Step 5, instructions</b>: initiation, frequency, whether it is PRN (and for what indication), what to watch for (side effects, complications), and when to stop (after a set time, or on symptoms or side effects).</p>
<p><b>Step 6, monitor</b>: schedule follow-up; give reasons to call back (no improvement by a set time, intolerable side effects, complications). <span class="k">Most side effects are detected on history</span>, rarely on exam or tests; exceptions are rashes, weight change, neuromuscular signs and liver, kidney or blood changes.</p>
<p><b>Stopping</b>: chronic or temporary? Some drugs the patient never "feels" working (antihypertensives, diabetes drugs) but still needs. What are the reasons to stop a well-tolerated drug? Deprescribing is part of prescribing.</p>
`}
],
rr:["WHO 6 steps: define problem → therapeutic objective → choose standard treatment (3a) and verify suitability (3b) → start → inform → monitor/stop.","Step 1 uses the diagnostic pathway: stable? history, exam, investigations, differential.","Step 2: the patient's goals (shaped by culture, religion, caregivers) may differ from yours. Palliative ≠ dying.","Step 3a: first-line = efficacy + safety from evidence (NNT, NNH); use guidelines and decision tools.","Step 3b: meds, allergies, PMH, kidney/liver, age, sex, race (trials mostly middle-aged white men), contraindications, cost, access.","Medication history: everything incl. OTC and supplements, dose, frequency, indication; allergy details; past side effects; pharmacist list.","Treatment always has a non-pharmacologic component.","Discuss the common and the dangerous side effects; most side effects are found on history.","Plan when and why to stop; some needed drugs are never 'felt'."],
cards:[["List the WHO 6 steps of rational prescribing.","1 Define problem; 2 specify therapeutic objective; 3a choose standard treatment, 3b verify suitability; 4 start; 5 give information, instructions, warnings; 6 monitor (and stop)."],["Three kinds of therapeutic objective in the WHO framework?","Curative, symptomatic, preventive."],["Does 'palliative' mean the patient is dying?","No: it describes an approach focused on managing symptoms."],["Who is an 'extension of your patient' in planning treatment?","Caregivers."],["What shapes the patient's perspective on treatment, per the slides?","Cultural and religious beliefs (and family/caregivers)."],["Two primary factors that make a treatment first-line?","Efficacy and safety."],["What are NNT and NNH?","Number needed to treat (for one to benefit) and number needed to harm (for one to be harmed)."],["Name three summary tools for evidence.","Guidelines, electronic decision tools (DynaMed, Micromedex, RxTx), Toronto Notes, journals."],["Why might kidney or liver disease change your plan?","They alter drug metabolism/clearance, requiring dose adjustment or monitoring."],["How are pediatric doses usually determined?","By age/weight."],["Why does race matter in interpreting drug evidence?","Most drug studies were done in middle-aged white men."],["Two drugs with specific contraindications to ask about (slide)?","Birth control pills and tPA."],["Four core questions in a medication history?","All meds incl. OTC/supplements with dose, frequency, indication; allergies and reaction; prior significant side effects; what has been tried before."],["Who can help confirm a medication list?","The pharmacist (call the pharmacy)."],["Which side effects should you discuss when starting a drug?","The common ones and the dangerous ones."],["What belongs in step 5 instructions?","Initiation, frequency, PRN indication, what to watch for, when to stop."],["How are most side effects detected?","On history (rarely on exam or investigations)."],["Exceptions where side effects show on exam or tests?","Rashes, weight change, neuromuscular signs, liver/kidney/hematologic changes."],["Give an example of a drug the patient won't 'feel' working.","Antihypertensives or diabetes medications."]]}
]},
{name:"2 · Pharmacodynamics: what the drug does to the body", lectures:[
{id:"w8-pd", title:"Pharmacodynamics: How Drugs Work", who:"Dr. Fabiana Caetano Crowley", y:3, mins:135,
big:"Most drugs bind a target; affinity decides how little drug you need (potency, EC50) and intrinsic activity decides how big the effect can get (efficacy, Emax). Agonists activate, antagonists block (competitive ones shift the curve right, non-competitive ones lower its ceiling), and the receptor family sets how fast the response comes and how it fades.",
los:["Describe what a drug target is providing examples of targets","Define a receptor and describe its basic characteristics","Explain the relationship between drug concentration or dose – receptor occupancy and effect","Outline the key differences between graded and quantal dose response curves, describing the relevant parameters that can be obtained from these curves","Define the potency, affinity and efficacy of drugs","Compare and contrast the actions of agonists (full, partial and inverse) and antagonists (competitive and noncompetitive)","List the four main types of receptors that mediate the effects of drugs describing their key characteristics","Explain how a response to a drug is regulated or terminated","Define the terms drug tolerance and tachyphylaxis"],
secs:[
{t:"Drug targets and receptors", lo:[1,2], y:"H", h:`
<p class="why">Every mechanism question starts here: what does the drug bind, and what does binding do?</p>
<p><b>Pharmacodynamics (PD)</b> is the quantitative description of a drug's effect on the body: <span class="k">what the drug does to the body</span>. (Pharmacokinetics is what the body does to the drug.)</p>
<p>A <b>drug target</b> is a molecule whose function a drug modulates to produce an effect:</p>
<table class="tbl"><tr><th>Target</th><th>Examples</th></tr>
<tr><td><span class="k">Receptors</span> (most drugs)</td><td>GPCRs (antihypertensives, antipsychotics), enzyme-linked (insulin, cancer drugs), ion channels (benzodiazepines), intracellular (corticosteroids)</td></tr>
<tr><td><span class="k">Enzymes</span></td><td>NSAIDs, carbonic anhydrase inhibitors, renin and ACE inhibitors</td></tr>
<tr><td>Transport proteins</td><td>SGLT2 inhibitors (kidney glucose transporter)</td></tr>
<tr><td>Structural proteins</td><td>Tubulin: colchicine, vinca alkaloids</td></tr>
<tr><td>Nucleic acids</td><td>Antineoplastics (phosphoramide, from cyclophosphamide, breaks DNA strands)</td></tr></table>
<p>Not every drug binds a cellular target: <b>antacids</b> simply neutralise stomach acid; some drugs act on pathogens or change body-fluid osmolarity.</p>
<ul><li>A <b>receptor</b> is a macromolecule that recognises a signalling molecule (ligand or drug) and <span class="k">translates that recognition into a measurable effect</span>. A <b>ligand</b> is anything that binds it, endogenous or exogenous. Drugs work by mimicking or blocking endogenous ligands.</li>
<li>Binding sites: <b>orthosteric</b> (same site as the endogenous ligand) or <b>allosteric</b> (a different site).</li>
<li>Binding uses a combination of intermolecular forces: ionic, hydrogen, van der Waals and covalent bonds.</li>
<li><b>Affinity</b> = strength of binding; <b>selectivity</b> = preference for one receptor over others.</li></ul>
`},
{t:"Occupancy and the dose-response curve", lo:[3,4], y:"H", h:`
<p class="why">The S-shaped curve is the picture you will draw for every potency, efficacy and antagonist question.</p>
<p style="text-align:center"><b>D + R ⇌ DR → RESPONSE</b></p>
<ul><li>More drug → more drug-receptor complexes. In many (not all) cases, the <span class="k">response is proportional to the number of receptors occupied</span>.</li>
<li>Receptors are finite, so binding is <b>saturable</b>; the maximal effect usually occurs when all receptors are occupied (exception: <b>spare receptors</b>, where full effect comes before full occupancy).</li></ul>
<div class="cmp"><div><h5>Simple occupancy theory</h5><p>Response ∝ receptors occupied; maximum when all are occupied. Predicts that two drugs at the same receptor give the same effect, which is <b>not true</b>.</p></div>
<div><h5>Modified occupancy theory</h5><p>Adds that two drugs at the same receptor can differ in <b>affinity</b> (binding strength) and <b>intrinsic activity</b> (ability to activate it).</p></div></div>
<p><b>Graded dose-response curve</b> (one individual, continuous effect), plotted on a <b>log dose</b> axis to make it S-shaped:</p>
<ol class="steps"><li>Phase 1: dose too low to produce a response.</li><li>Phase 2: graded, nearly linear rise.</li><li>Phase 3: maximal response the system allows; more drug adds nothing but may add toxicity.</li></ol>
<p>Why the curve matters: it shows the minimal dose that works, the maximal response (so drugs can be compared), how much a dose change will do, and the type of interaction (agonist, antagonist).</p>
<p class="small">The curves are monotonic but not linear: <span class="k">doubling the dose does not double the effect</span> (see the clinical cases below).</p>
`},
{t:"Potency, efficacy and affinity", lo:[4,5], y:"H", h:`
<p class="why">The classic exam trap: the more potent drug is not necessarily the better drug.</p>
<div class="cmp"><div><h5>Efficacy (Emax)</h5><p>The ability of a drug to produce a response once bound. <span class="k">Emax = the maximal response</span>, read from the curve's height. Set by <b>intrinsic activity</b>. Influences <b>therapeutic decisions</b>.</p></div>
<div><h5>Potency (EC50 / ED50)</h5><p>The amount of drug needed for an effect of a given size. <span class="k">EC50 = concentration giving 50% of Emax</span>. <span class="k">Lower EC50 = more potent.</span> Set mainly by <b>affinity</b>. Influences the <b>dose</b>.</p></div></div>
<ul><li>Drugs with higher <b>efficacy</b> are generally more therapeutically useful than drugs with higher potency. In extreme pain, choose the drug with the higher ceiling (oxycodone is more efficacious than tramadol).</li>
<li>Potency can only be compared between drugs producing the <b>same effect</b> (not a painkiller vs an antihypertensive).</li>
<li>We don't always pick the most efficacious drug: we pick the drug and dose that work with the fewest side effects, often by <b>titrating</b> (start low, increase while monitoring).</li></ul>
<p class="mn">Potency = Position (left-right on the x-axis). Efficacy = Elevation (height of the plateau).</p>
`},
{t:"Quantal curves, therapeutic index and window", lo:[4], y:"H", h:`
<p class="why">This is how standard doses are set and how "narrow therapeutic index" drugs (warfarin, digoxin, phenytoin) are identified.</p>
<div class="cmp"><div><h5>Graded</h5><p>Continuous effect in <b>one individual</b> as dose rises; gives Emax and EC50.</p></div>
<div><h5>Quantal</h5><p>A frequency distribution: the <b>% of a population</b> showing a defined all-or-none effect at each dose. Shows interpatient variability and relative safety.</p></div></div>
<ul><li><b>ED50</b>: dose producing the therapeutic response in 50% of the population. <b>TD50</b>: toxic effect in 50%. <b>LD50</b>: lethal in 50%.</li>
<li><span class="k">Therapeutic index (TI) = TD50 / ED50</span> (or LD50/ED50). <span class="k">The larger the TI, the safer the drug.</span> Penicillin: large TI. Warfarin: small TI (anticoagulation curve sits close to the hemorrhage curve).</li>
<li><b>Therapeutic window</b>: the range between the minimum effective concentration (MEC) and the minimum toxic concentration (MTC): efficacy with minimal toxicity.</li>
<li><span class="k">Monitor narrow-window drugs carefully: phenytoin, warfarin, digoxin.</span></li></ul>
<p>Other determinants of response besides dose: route, timing, individual variation.</p>
<p><b>Why drugs cause adverse effects at all</b>: receptors mediate several processes (an antihistamine relieves allergy and causes drowsiness); drugs bind more than one receptor ("off-target": some D2 antagonists block histamine receptors → weight gain); selectivity falls as concentration rises; and too much of the intended effect harms (opioid respiratory depression, hypotension). <span class="k">No drug is 100% safe.</span></p>
`},
{t:"Agonists: full, partial and inverse", lo:[6], y:"H", h:`
<p class="why">Explains why buprenorphine can both relieve pain and block morphine, and why naloxone does nothing on its own.</p>
<p>Receptors exist in inactive (R<sub>i</sub>) and active (R<sub>a</sub>) states. Even without ligand, a fraction is active: <b>constitutive (basal) activity</b>. Drugs stabilise one state or the other.</p>
<table class="tbl"><tr><th>Ligand</th><th>Affinity</th><th>Intrinsic activity</th><th>Effect</th></tr>
<tr><td><b>Full agonist</b></td><td>Yes</td><td>High</td><td>Maximal response (morphine)</td></tr>
<tr><td><b>Partial agonist</b></td><td>Yes</td><td>Less than full</td><td><span class="k">Submaximal response even with all receptors bound</span> (buprenorphine)</td></tr>
<tr><td><b>Inverse agonist</b></td><td>Yes</td><td>Negative</td><td>Reduces constitutive activity (fewer active receptors)</td></tr>
<tr><td><b>Antagonist</b></td><td>Yes</td><td>None</td><td>No effect alone; blocks agonists (naloxone)</td></tr></table>
<div class="case"><b>Morphine vs buprenorphine vs naloxone.</b> Morphine is more <b>efficacious</b> (higher ceiling); buprenorphine is more <b>potent</b> (works at lower doses) but hits a ceiling. Alone or with little endorphin, buprenorphine acts as an <b>agonist</b> (pain relief). With morphine present, it occupies the receptors and prevents full activation, so it acts as an <span class="k">antagonist</span>. Naloxone has no effect without an agonist.</div>
<p>Agonists don't always <i>increase</i> a physiological response: the effect depends on the receptor (dopamine acts on different receptors at different doses).</p>
<p class="small">Slide 21 labels the ligand-free active fraction "(Ri)"; by its own legend Ri is inactive and <b>Ra is active</b>, so the constitutively active fraction is Ra.</p>
`},
{t:"Antagonists: competitive and non-competitive", lo:[6], y:"H", h:`
<p class="why">The two antagonist curve shapes (shift right vs lower ceiling) are among the most testable pictures in pharmacology.</p>
<p>Antagonists have <b>affinity but no intrinsic activity</b>: no effect without an agonist, no "pharmacological efficacy", but real therapeutic efficacy (used to reverse overdoses). Their effect depends on how much agonist is present.</p>
<div class="cmp"><div><h5>Competitive (reversible, same site)</h5><ul><li><span class="k">↑ EC50, Emax unchanged</span>: curve shifts right.</li><li>Surmountable: more agonist wins back the full effect.</li><li>Equal affinity → whichever is more concentrated occupies the site.</li><li>Slide examples: β blockers (also acetaminophen and statins, listed as acting competitively).</li></ul></div>
<div><h5>Non-competitive</h5><ul><li><b>Irreversible</b>: same site, permanent binding; lasts until new receptors are made; rarely used.</li><li><b>Allosteric</b>: different site, reversible, changes the receptor so the agonist can't bind or activate it.</li><li><span class="k">↓ Emax</span>: like removing receptors. Not overcome by more agonist.</li></ul></div></div>
<p><span class="k">Allosteric modulators</span>: negative (NAMs = allosteric antagonists) prevent activation; positive (PAMs, "allosteric agonists") change the agonist site to enhance agonist binding.</p>
<p><b>Non-receptor antagonists</b> neutralise the agonist before it binds (chemical) or produce the opposite physiological effect (physiological).</p>
<div class="case">Picrotoxin alone has no sedative effect even at high dose, but with it diazepam is less efficacious at every dose. → Picrotoxin is a <b>non-competitive antagonist</b> (Emax falls).</div>
<p class="small">The slide's examples need care: statins inhibit an enzyme (HMG-CoA reductase) competitively and acetaminophen is not a receptor antagonist, so they illustrate competitive inhibition rather than receptor antagonism. Flumazenil (the slide's allosteric example) binds the benzodiazepine site, which is allosteric to GABA, and there it competitively blocks benzodiazepines.</p>
`},
{t:"The four receptor families", lo:[7], y:"H", h:`
<p class="why">The family predicts the speed of onset: milliseconds for a benzodiazepine, days for a corticosteroid.</p>
<table class="tbl"><tr><th>Family</th><th>How it works</th><th>Speed</th><th>Drug examples</th></tr>
<tr><td><b>Ligand-gated ion channels</b></td><td>Ligand opens a channel → ion flow changes membrane potential (GABA-A: Cl⁻ in → sedation, muscle relaxation)</td><td><span class="k">Fastest (milliseconds)</span></td><td>Benzodiazepines, anticonvulsants</td></tr>
<tr><td><b>G protein-coupled receptors</b></td><td>7-transmembrane receptor + G protein (α, β, γ) + effector (enzyme, channel) → second messengers (cAMP, IP3, cGMP)</td><td>Seconds to minutes</td><td><span class="k">~50% of all drugs</span>: β blockers, D2 antagonists, antihistamines, opioids</td></tr>
<tr><td><b>Enzyme-linked receptors</b></td><td>Extracellular binding activates an intracellular enzyme domain, mostly adding/removing phosphate (5 classes, e.g. receptor tyrosine kinases)</td><td>Rapid (seconds, per the notes)</td><td>Insulin receptor; antineoplastics</td></tr>
<tr><td><b>Intracellular receptors</b></td><td>Lipid-soluble drug (or transporter substrate) enters the cell; DR complex moves to the nucleus and alters gene transcription</td><td><span class="k">Hours to days</span></td><td>Steroids/corticosteroids, some anticancer drugs, statins</td></tr></table>
<div class="case">A corticosteroid takes days to help an inflammatory flare while a benzodiazepine calms within minutes: corticosteroids act on <b>intracellular receptors</b> that alter gene transcription, needing new protein synthesis.</div>
<p class="small">Notes slips: GABA-A lets in chloride (not "chlorine"), and insulin moves glucose <i>transporters</i> (not "receptors") to the membrane. Many references describe enzyme-linked responses as minutes to hours because they often end in gene changes; the notes say seconds.</p>
`},
{t:"Ending the response: desensitization, tolerance, tachyphylaxis", lo:[8,9], y:"H", h:`
<p class="why">Explains why an opioid dose stops working over months and an H2 blocker over a few doses.</p>
<p>A response is terminated or regulated by (1) <b>removal of the drug</b> (elimination: see Pharmacokinetics) and (2) <b>receptor desensitization</b>:</p>
<ol class="steps"><li><b>Phosphorylation</b>: partial or total inactivation (β-arrestin binding prevents G protein coupling).</li>
<li><b>Sequestration</b>: receptors pulled into endosomes; temporary.</li>
<li><b>Down-regulation</b>: fewer receptors (degradation or less synthesis).</li>
<li><b>Refractory period</b>: some receptors enter a temporary inactive state.</li></ol>
<div class="cmp"><div><h5>Tolerance</h5><p>Reduced response after <b>repeated or prolonged</b> exposure; higher doses needed, and eventually the drug may fail. Example: <span class="k">opioids over months</span>.</p></div>
<div><h5>Tachyphylaxis</h5><p>Tolerance that develops <span class="k">rapidly</span>. Example: H2 receptor blockers for heartburn after a few doses. Some drugs need a drug-free period to prevent it.</p></div></div>
<p>The notes list three types of tolerance: <b>desensitization</b> (receptors internalised or destroyed), <b>metabolic tolerance</b> (the drug induces its own metabolizing enzymes, lowering plasma levels) and <b>tachyphylaxis</b>.</p>
<p><b>Up-regulation</b>: continuous exposure to an <span class="k">antagonist</span> makes the cell synthesise more receptors → hypersensitivity (supersensitivity).</p>
`},
{t:"Dose-response in the clinic: three cases", lo:[3], y:"M", h:`
<p class="why">The cases show why you can't simply double a dose and expect double the effect.</p>
<table class="tbl"><tr><th>Case</th><th>Start</th><th>Target</th><th>Answer from the curve</th></tr>
<tr><td>John, hypertension, metoprolol</td><td>6.25 mg BID: SBP 150 → 142</td><td>SBP 120</td><td><span class="k">50 mg</span> (12.5 → 135, 25 → 125, 50 → 120, 100 → 117): curve flattens</td></tr>
<tr><td>Joanna, type 2 diabetes, metformin</td><td>500 mg daily: A1c 8.5 → 7.6%</td><td>A1c ~7%</td><td><span class="k">1350 mg/day</span> (500 a.m. + 850 p.m.): roughly linear over the dose range</td></tr>
<tr><td>Two patients, warfarin 2.5 mg</td><td>INR 1.5 (A) and 1.8 (B), baseline 1.0</td><td>INR 2.5</td><td><span class="k">A: 5.0 mg; B: 3.5 mg</span>: steep, near-exponential, individual curves</td></tr></table>
<p>Lessons: doubling the dose doesn't double the effect; drugs have different dose-response shapes (saturating, roughly linear, near-exponential); individuals vary; so <b>monitor the response</b>. Concentration at the site of action relates to effect better than dose.</p>
<p>One drug, several effects at different doses: <b>trazodone</b> promotes sleep at low doses but needs much higher doses to improve mood. One drug, several indications: <b>nifedipine</b> for hypertension (monitor BP) or angina (monitor chest pain).</p>
`}
],
rr:["PD = what the drug does to the body; targets: receptors (most), enzymes, transporters, structural proteins, nucleic acids; antacids bind no target.","Receptor = recognises a ligand and translates it into an effect; orthosteric vs allosteric sites; affinity = strength, selectivity = preference.","D + R ⇌ DR → response; binding saturable; spare receptors are the exception to max effect = full occupancy.","Graded curve (individual): Emax = efficacy (intrinsic activity); EC50 = potency (affinity); lower EC50 = more potent.","Efficacy matters more clinically than potency; compare potency only for the same effect.","Quantal curve (population): ED50, TD50, LD50; TI = TD50/ED50, larger = safer; narrow window: warfarin, digoxin, phenytoin.","Full agonist (max), partial (submaximal; can antagonise a full agonist), inverse (↓ constitutive activity), antagonist (affinity, no intrinsic activity).","Competitive antagonist: ↑EC50, same Emax, surmountable. Non-competitive (irreversible or allosteric): ↓Emax, not surmountable.","Ion channels ms (benzodiazepines) → GPCRs s–min (~50% of drugs) → enzyme-linked → intracellular hours–days (steroids).","Desensitization: phosphorylation, sequestration, down-regulation, refractory. Tolerance = slow (opioids); tachyphylaxis = fast (H2 blockers). Antagonists up-regulate receptors."],
cards:[["Define pharmacodynamics.","The quantitative description of a drug's effect on the body: how drugs work."],["Five kinds of drug target with an example each.","Receptors (benzodiazepines), enzymes (NSAIDs, ACE inhibitors), transporters (SGLT2 inhibitors), structural proteins (colchicine on tubulin), nucleic acids (cyclophosphamide)."],["Example of a drug that acts without a cellular target?","Antacids (neutralise stomach acid)."],["Define a receptor.","A macromolecule that recognises a ligand/drug and translates that recognition into a measurable effect."],["Orthosteric vs allosteric site?","Orthosteric = same site as the endogenous ligand; allosteric = a different site."],["Affinity vs selectivity?","Affinity = strength of binding; selectivity = preference for one receptor over others."],["What does the simple occupancy theory fail to explain?","That two drugs fully occupying the same receptor can give different effects (different affinity and intrinsic activity)."],["What are spare receptors?","The exception where maximal effect is reached before all receptors are occupied."],["Three phases of a log dose-response curve?","1 too low to respond; 2 graded, near-linear rise; 3 plateau at maximal response."],["Emax reflects what?","Efficacy (maximal response), set by intrinsic activity."],["EC50 reflects what?","Potency: the concentration giving 50% of Emax; lower EC50 = more potent; set mainly by affinity."],["Patient in extreme pain: choose the more potent or more efficacious drug?","The more efficacious drug (higher ceiling)."],["Graded vs quantal dose-response curves?","Graded: continuous effect in one individual. Quantal: % of a population showing an all-or-none effect at each dose."],["Define ED50, TD50, LD50.","Dose giving the therapeutic effect, a toxic effect, or death in 50% of the population."],["Therapeutic index formula?","TD50 / ED50 (or LD50/ED50); larger = safer."],["Three narrow therapeutic window drugs on the slides?","Phenytoin, warfarin, digoxin."],["Define therapeutic window.","The range between the minimum effective and minimum toxic concentration/dose."],["What is constitutive activity?","Receptor activity in the absence of any ligand (a fraction of receptors are spontaneously active)."],["What is an inverse agonist?","A ligand that binds and reduces a receptor's constitutive activity."],["How can buprenorphine act as an antagonist?","As a partial agonist, it occupies opioid receptors and prevents full activation by morphine or high endorphin levels."],["Effect of a competitive antagonist on the curve?","Shifts it right (↑EC50) with no change in Emax; surmountable with more agonist."],["Effect of a non-competitive antagonist on the curve?","Lowers Emax; not overcome by more agonist."],["Two kinds of non-competitive antagonist?","Irreversible (same site, permanent) and allosteric (different site)."],["Allosteric antagonist example on the slide?","Flumazenil (reverses benzodiazepines at the GABA-A receptor)."],["Picrotoxin lowers diazepam's maximal sedation at every dose and does nothing alone. What is it?","A non-competitive antagonist."],["Four receptor families, fastest to slowest?","Ligand-gated ion channels (ms), GPCRs (s–min), enzyme-linked, intracellular (hours–days)."],["Three components of a GPCR system?","7-transmembrane receptor, heterotrimeric G protein (α, β, γ), effector (enzyme or channel)."],["What fraction of drugs target GPCRs?","About 50%."],["Why do corticosteroids take days to work?","They act on intracellular receptors that alter gene transcription, requiring new protein synthesis."],["Four mechanisms of receptor desensitization?","Phosphorylation, sequestration in endosomes, down-regulation, refractory state."],["Tolerance vs tachyphylaxis?","Tolerance: reduced response after repeated/prolonged exposure (opioids). Tachyphylaxis: tolerance that develops rapidly (H2 blockers after a few doses)."],["What is metabolic tolerance?","The drug induces its own metabolizing enzymes, lowering its plasma concentration."],["What happens with prolonged antagonist exposure?","Receptor up-regulation → hypersensitivity."],["Metoprolol 6.25 mg dropped SBP 150 → 142. Dose for 120?","50 mg (the curve flattens: doubling dose doesn't double effect)."],["Why does trazodone come at different doses for sleep and depression?","Different effects need different doses: low doses promote sleep, much higher doses improve mood."]]}
]},
{name:"3 · Pharmacokinetics: what the body does to the drug", lectures:[
{id:"w8-pk", title:"Pharmacokinetics: How Our Body Deals with Drugs", who:"Dr. Fabiana Caetano Crowley", y:3, mins:90,
big:"Four processes (ADME) set how much free drug reaches its target and for how long: route and first-pass set bioavailability, perfusion and protein binding set where the drug goes, liver enzymes make it water-soluble, and the kidney filters, secretes and reabsorbs it.",
los:["Describe the four basic processes of pharmacokinetics: drug absorption, distribution, metabolism and excretion","List factors that affect the rate and extent of drug absorption, distribution, metabolism and excretion","Compare the different routes of administration with regards to their main advantages and disadvantages"],
secs:[
{t:"ADME and bioavailability", lo:[1,2], y:"H", h:`
<p class="why">A correct drug can fail because it never reaches its target, or harm because it never leaves; PK is the study of both.</p>
<p><b>Pharmacokinetics (PK)</b> describes drug concentration in the body over time: <span class="k">what the body does to the drug</span>. It has four processes: absorption, distribution, metabolism, excretion (ADME).</p>
<p><b>Absorption</b> moves drug from where it was given into the systemic circulation. <span class="k">Rate of absorption → onset of action. Amount absorbed → size of the effect.</span> The concentration gradient drives it, by simple diffusion, facilitated or active transport, or between cells (paracellular).</p>
<p><b>Bioavailability (F)</b>: the <span class="k">fraction of a dose that reaches the systemic circulation unchanged</span>. IV is 100% by definition. Oral is lower, chiefly from the <b>first-pass effect</b>: drug absorbed from the gut travels in the portal vein to the liver, which metabolises part of it before it reaches the rest of the body.</p>
<p>What changes F: the drug's own properties, decomposition, first-pass metabolism, drug-drug and drug-food interactions, formulation and route.</p>
`},
{t:"What controls absorption", lo:[2], y:"H", h:`
<p class="why">Explains why most oral drugs are absorbed in the small intestine and why coatings and gut speed change onset.</p>
<table class="tbl"><tr><th>Factor</th><th>How it matters</th></tr>
<tr><td>Dissolution</td><td>Must dissolve first; faster dissolving → faster onset</td></tr>
<tr><td>Surface area</td><td>Bigger is faster: intestinal villi give the <span class="k">small intestine</span> far more area than the stomach</td></tr>
<tr><td>Blood flow</td><td>Keeps the gradient steep. Raised by exercise; lowered in heart failure, hypotension, hypothermia, shock</td></tr>
<tr><td>Lipid solubility</td><td>Lipophilic drugs cross membranes more easily than hydrophilic ones</td></tr>
<tr><td>pH partitioning</td><td>Faster when the pH gradient makes the drug ionise (and stay) on the plasma side</td></tr>
<tr><td>Transporters</td><td>Uptake carriers (OATs) increase absorption; efflux pumps (P-glycoprotein) reduce it</td></tr></table>
<p><b>Stomach or intestine?</b> A weak acid is un-ionised in gastric acid, yet the stomach's small mucus-covered surface means <span class="k">the intestine still absorbs most drugs, ionised or not</span>. So anything speeding <b>gastric emptying</b> speeds absorption.</p>
<p><b>Formulation</b>: immediate release vs modified release (extended release, i.e. controlled or sustained; or delayed release). An <b>enteric coat</b> resists stomach acid and dissolves in the more alkaline duodenum.</p>
`},
{t:"Routes of administration", lo:[3], y:"H", h:`
<p class="why">Choosing a route is choosing a bioavailability, an onset and who has to give the drug.</p>
<p>The choice rests on the goal (local or systemic, acute or chronic), the patient (ability, preference, cost) and the forms available. <b>Enteral</b> routes use the GI tract; <b>parenteral</b> routes do not.</p>
<table class="tbl"><tr><th></th><th>Oral</th><th>IM / SC</th><th>IV</th></tr>
<tr><td>Absorption</td><td>Variable, incomplete</td><td>Variable</td><td>None needed</td></tr>
<tr><td>Pros</td><td>Convenient, safe, cheap, painless, no infection</td><td>IM: oily and <b>depot</b> preparations. SC: poorly soluble drugs, peptides, antibodies</td><td><span class="k">Fast onset, 100% bioavailable</span>, titrate to response, irritant or poorly soluble drugs</td></tr>
<tr><td>Cons</td><td>Limited absorption, <span class="k">first pass</span>, slower onset, adherence</td><td>Pain, invasive, tissue or nerve injury, needs skill, infection</td><td>Needs a professional, <span class="k">can't be taken back</span>, costly, infection, fluid overload</td></tr></table>
<ul><li><b>IM</b>: rate follows blood flow and water solubility; <span class="k">deltoid &gt; vastus lateralis &gt; gluteal</span>. <b>SC</b>: the capillary wall is the only barrier; irritants must not go SC.</li>
<li><b>Sublingual</b>: venous drainage to the superior vena cava <span class="k">skips first-pass metabolism</span>; needs a lipophilic, uncharged drug.</li>
<li><b>Transdermal</b>: small molecules (under 600 Da) that are partly lipophilic and partly hydrophilic; smooth levels; tolerance can develop without a daily patch-free interval (often 6 to 10 hours). Thin, hydrated, hairy, large or damaged skin absorbs more.</li>
<li><b>Rectal</b>: useful if unconscious or vomiting; roughly half avoids the liver; absorption incomplete.</li>
<li><b>Pulmonary</b>: near-instant (large area); puts asthma drugs at their site of action; used for general anesthetics.</li></ul>
<div class="case">Brianna, 21, has been vomiting all night after a bar tuna sandwich and is getting IV fluids. Route for the antiemetic? Oral is unreliable while she vomits; the IV already in place gives fast, complete delivery.</div>
`},
{t:"Distribution", lo:[1,2], y:"H", h:`
<p class="why">Only unbound drug that reaches the tissue acts, so low albumin, poor perfusion or a barrier changes what a normal dose does.</p>
<p><b>Distribution</b> is the reversible movement of drug between blood and tissues. Three things decide it:</p>
<ol class="steps"><li><b>Blood flow</b>: fast to liver, kidney, brain and heart; slow to skin, muscle, fat, bone. Hard targets: the centre of a <span class="k">solid tumour</span> (perfusion falls toward the middle) and an <span class="k">abscess</span> (no blood supply, so drain it).</li>
<li><b>Leaving the capillary</b> through fenestrations: easy except in the <b>brain</b>, where the blood-brain barrier admits mainly lipid-soluble, low-polarity drugs.</li>
<li><b>Entering cells</b>: needs lipophilicity or an uptake transporter; efflux transporters push drug back out.</li></ol>
<p><b>P-glycoprotein</b> (remember "P for <b>P</b>rotective"): an ATP-using efflux pump that moves drug into bile, back into the gut lumen, into urine, and out of the brain.</p>
<p><b>Protein binding</b> is reversible, and <span class="k">only free drug is active</span>; bound drug can't leave the capillary.</p>
<div class="cmp"><div><h5>Albumin</h5><p>Binds lipophilic, <b>weakly acidic</b> drugs (most binding). Falls with malnutrition, trauma, ageing, liver or kidney disease → <span class="k">more free drug, risk of toxicity</span>.</p></div>
<div><h5>α1-acid glycoprotein</h5><p>Binds <b>weakly basic</b> and very hydrophilic drugs. Rises with ageing, trauma, hepatitis → less free drug, risk of treatment failure.</p></div></div>
<p><b>Age</b> (20 vs 65–80 years): <span class="k">body fat up 35%</span>; plasma volume down 8%, total body water down 17%, extracellular fluid down 40%. Fat-soluble drugs are stored in fat and released slowly (longer effect; also in obesity). Heart, liver and kidney failure also alter distribution.</p>
<div class="case">Large solid tumour: which factor most limits treatment? The <b>low blood flow</b> to its inner regions.</div>
`},
{t:"Metabolism: why and where", lo:[1], y:"H", h:`
<p class="why">Metabolism sets oral bioavailability and duration, and decides whether a prodrug ever works.</p>
<p><b>Metabolism</b> (biotransformation) is enzyme-driven chemical change of a drug. Main aim: <span class="k">convert lipophilic drug into polar, water-soluble products</span> for the kidney or bile. Not every drug is metabolised.</p>
<p>It can speed excretion, inactivate a drug, make it more active, <b>activate a prodrug</b>, or create a toxic product.</p>
<p>Where: <span class="k">liver (main site)</span>, intestinal enterocytes, stomach (alcohol), kidney, and gut bacteria. Oral drugs meet these on the <b>first pass</b>.</p>
<div class="cmp"><div><h5>High extraction ratio</h5><p>Oral F only 1–20%, so oral doses far exceed IV doses; small changes in enzyme activity swing F widely; <span class="k">prone to interactions</span>.</p></div>
<div><h5>Low extraction ratio</h5><p>Oral F above 80%, oral ≈ IV dose; enzyme changes matter little; few interactions; cleared over many passes.</p></div></div>
<table class="tbl"><tr><th></th><th>Phase I</th><th>Phase II</th></tr>
<tr><td>Reactions</td><td>Oxidation, reduction, hydrolysis (add or expose -OH, -NH₂)</td><td><span class="k">Conjugation</span> with glucuronic acid, sulfate, acetate, amino acids</td></tr>
<tr><td>Enzymes</td><td><span class="k">CYP450</span>, esterases, dehydrogenases</td><td>Transferases: UGT, SULT, GST, NAT, TPMT</td></tr>
<tr><td>Where in the cell</td><td>Smooth ER</td><td>Mostly cytosol (glucuronidation in smooth ER)</td></tr>
<tr><td>Product</td><td>More, less or equally active</td><td>Usually less active (exception: <b>morphine-6-glucuronide</b> is a stronger analgesic)</td></tr></table>
<div class="case">Which is metabolism? Acetaminophen glucuronidation by enterocytes. (Digoxin pumped into bile, ethanol into alveoli and renal filtration are excretion.) Metabolism usually yields a product <b>less lipid-soluble</b> than the parent.</div>
`},
{t:"CYP enzymes and what changes metabolism", lo:[2], y:"H", h:`
<p class="why">Induction, inhibition and inherited variants of these enzymes underlie most important interactions and surprising responses.</p>
<p>CYPs are the main Phase I enzymes, mostly in the liver: drug + O₂ + NADPH + H⁺ → oxidised drug + H₂O + NADP⁺. Twelve families, three doing most of the work; <span class="k">CYP3A4 handles the largest share of drugs</span>. They need dietary protein, iron, folate and zinc, so malnutrition lowers activity.</p>
<table class="tbl"><tr><th>Factor</th><th>Effect</th></tr>
<tr><td>Age</td><td>Infants: almost no CYP activity; reasonable by about 1 year, adult levels by about 2 (notes)</td></tr>
<tr><td>Inducers</td><td>More enzyme made → faster metabolism → <span class="k">lower levels</span></td></tr>
<tr><td>Inhibitors</td><td>Slower metabolism → <span class="k">higher levels</span>, more effect and toxicity</td></tr>
<tr><td>Disease</td><td>Liver, kidney and inflammatory disease and infection lower CYP activity</td></tr>
<tr><td>Food, herbs</td><td>Grapefruit juice, St John's wort (Prescribing 2 and 3)</td></tr></table>
<p class="mn">Induction lowers levels, inhibition raises them; <b>reverse both for a prodrug</b>.</p>
<table class="tbl"><tr><th>Gene</th><th>Drug</th><th>Variant effect</th></tr>
<tr><td>CYP2C9</td><td>Warfarin</td><td>Less activity → needs a <span class="k">lower dose</span> or bleeds</td></tr>
<tr><td>CYP2D6</td><td>Codeine (activated to morphine)</td><td>Poor, intermediate, extensive (normal) or <b>ultra-rapid</b> metabolisers (extra gene copies)</td></tr>
<tr><td>UGT1A1</td><td>Irinotecan (active SN-38)</td><td>Diarrhea and dose-limiting marrow suppression</td></tr>
<tr><td>NAT2</td><td>Isoniazid</td><td><span class="k">Slow acetylators</span>: neuropathy and hepatotoxicity</td></tr></table>
`},
{t:"First-order vs zero-order kinetics", lo:[1], y:"M", h:`
<p class="why">Most drugs leave by a constant fraction, which is why half-life is a constant; a few saturate their enzymes.</p>
<div class="cmp"><div><h5>First order (most drugs)</h5><p>Plenty of enzyme. Rate proportional to free concentration: a <span class="k">constant fraction</span> per unit time; steep fall at high levels, gentle at low.</p></div>
<div><h5>Zero order</h5><p>Enzymes saturated. A <span class="k">constant amount</span> per unit time, regardless of level: a straight-line fall. Classic example: <b>ethanol</b>.</p></div></div>
`},
{t:"Excretion", lo:[1,2], y:"H", h:`
<p class="why">Kidney function is the commonest reason to change a dose, and each renal step responds to different drug properties.</p>
<p><b>Elimination</b> is irreversible removal from the body. <b>Clearance</b> measures how efficiently the body does it: elimination rate relative to plasma concentration. Healthy kidneys limit how long and how strongly a drug acts; poor kidneys prolong and intensify it.</p>
<ol class="steps"><li><b>Glomerular filtration</b>: pressure pushes <span class="k">free (unbound), low-molecular-weight</span> drug into the tubule. GFR about 120 mL/min/1.73 m², roughly 20% of renal plasma flow. <span class="k">Lipid solubility and pH do not affect filtration.</span></li>
<li><b>Tubular secretion</b>: in the proximal tubule, two carrier systems (one for weak acids, one for weak bases) move drug from blood into the lumen.</li>
<li><b>Tubular reabsorption</b>: the loop of Henle concentrates tubular fluid, so in the distal tubule <span class="k">uncharged, lipid-soluble drug diffuses back into blood</span>, while water-soluble drug stays and is excreted.</li></ol>
<p><b>Age</b>: newborn GFR about 40 mL/min/1.73 m², reaching adult values by about 2 years; with ageing, renal plasma flow, GFR and the number of working glomeruli all fall, so check renal function before dosing.</p>
<p><b>Bile</b>: drugs over 300 Da, amphipathic or glucuronidated, carried by P-gp and MRP2 into bile and on to the intestine, then excreted in feces or recycled. <b>Enterohepatic recycling</b>: gut bacteria cleave the conjugate, free drug is reabsorbed (estradiol is the slide's example), so the drug <span class="k">persists much longer</span>.</p>
<p><b>Lungs</b>: gaseous and volatile drugs such as anesthetics; faster with higher respiratory rate and cardiac output and <i>low</i> blood solubility. <b>Breast milk</b>: favours drugs with low protein binding, low molecular weight and high lipophilicity (milk is more acidic and more lipid-rich than plasma; the BCRP transporter contributes). Few drugs pose a real risk to the infant, but ask a pediatrician. Minor routes: saliva, sweat, hair (about 1 cm/month, useful in forensics).</p>
<div class="case">A renally excreted antibiotic: which factor affects elimination least? <b>Lipid solubility</b> has little effect on glomerular filtration (unlike GFR, renal plasma flow or protein binding).</div>
`}
],
rr:["PK = what the body does to the drug: absorption, distribution, metabolism, excretion.","Rate of absorption sets onset; amount absorbed sets magnitude. Bioavailability = fraction reaching circulation unchanged (IV 100%).","Absorption: dissolution, surface area, blood flow, lipid solubility, pH partitioning, transporters; the intestine beats the stomach, so faster gastric emptying means faster absorption.","Sublingual and (about half of) rectal dosing skip first pass; IV has no absorption step; IM order of blood flow: deltoid > vastus lateralis > gluteal.","Distribution: blood flow, capillary escape (BBB), cell entry; P-gp pumps drug out of cells, gut, brain.","Only free drug acts: albumin binds acidic drugs (falls in malnutrition, liver/kidney disease), α1-acid glycoprotein binds basic drugs (rises in trauma, ageing).","Metabolism makes polar products; liver is the main site; it can inactivate, activate a prodrug, or create toxicity.","Phase I (CYP450, smooth ER): oxidation/reduction/hydrolysis; Phase II (transferases, cytosol): conjugation, usually inactivating (exception morphine-6-glucuronide).","CYP3A4 metabolises the most drugs; inducers lower levels, inhibitors raise them, reversed for prodrugs.","Variants: CYP2C9 (warfarin), CYP2D6 (codeine, with ultra-rapid metabolisers), UGT1A1 (irinotecan), NAT2 slow acetylators (isoniazid).","First order = constant fraction removed (most drugs); zero order = constant amount (ethanol).","Renal: filtration (free, small, pH-independent), secretion (acid and base carriers), reabsorption (uncharged, lipid-soluble drug returns).","Biliary excretion (>300 Da, amphipathic, glucuronidated) can lead to enterohepatic recycling, prolonging the drug."],
cards:[["Define pharmacokinetics.","The quantitative description of drug concentration in the body over time: what the body does to the drug."],["What do ADME stand for?","Absorption, distribution, metabolism, excretion."],["Rate vs amount of absorption: what does each determine?","Rate sets the onset of action; amount sets the magnitude of the effect."],["Define bioavailability.","The fraction of an administered dose reaching the systemic circulation unchanged."],["Why is oral bioavailability below 100%?","Incomplete absorption and the first-pass effect (gut wall and liver metabolism before systemic circulation)."],["Six factors affecting absorption?","Dissolution rate, surface area, blood flow, lipid solubility, pH partitioning, transport proteins."],["Why is the intestine the main absorption site even for weak acids?","Its surface area is vastly greater; the stomach is small and mucus-covered."],["What does faster gastric emptying do to absorption?","Speeds it, because absorption is greatest in the intestine."],["What does an enteric coating do?","Prevents dissolution in stomach acid; dissolves in the alkaline duodenum."],["Which routes avoid first-pass metabolism?","IV, IM, SC, sublingual, transdermal, pulmonary; about 50% of a rectal dose."],["Requirements for a sublingual drug?","Lipophilic and uncharged."],["Order of IM absorption by blood flow?","Deltoid > vastus lateralis > gluteal."],["Properties of an ideal transdermal drug?","Small (<600 Da) with both lipophilic and hydrophilic character."],["Why are patches removed for part of the day?","To avoid tolerance (typically 6-10 drug-free hours)."],["Advantages of IV administration?","100% bioavailability, fast onset, precise dose control, allows poorly soluble or irritant drugs."],["Main disadvantages of IV?","Invasive, expensive, needs a professional, irreversible once injected, infection and fluid overload risk."],["Three determinants of distribution?","Blood flow to tissue, ability to leave capillaries, ability to enter cells."],["Why are solid tumours and abscesses hard to treat?","Low (tumour core) or absent (abscess) blood flow; abscesses are often drained first."],["What does P-glycoprotein do, and where?","ATP-driven efflux: liver into bile, intestine into lumen, kidney into urine, brain capillary back into blood."],["Which drug fraction is pharmacologically active?","Only the free (unbound) fraction."],["Which plasma protein binds acidic drugs? Basic drugs?","Albumin (acidic/lipophilic); α1-acid glycoprotein (basic, hydrophilic)."],["Effect of low albumin on free drug?","Free drug concentration rises, risking toxicity (malnutrition, trauma, ageing, liver and kidney disease)."],["Body composition change from 20 to 65-80 years?","Body fat +35%; plasma volume -8%, total body water -17%, extracellular fluid -40%."],["Main purpose of drug metabolism?","Convert lipophilic drugs into hydrophilic metabolites that can be excreted."],["Five possible consequences of metabolism?","Promote excretion, inactivate, increase activity, activate a prodrug, increase toxicity."],["Main site of drug metabolism, and four others?","Liver; intestinal enterocytes, stomach, kidney, gut bacteria."],["High vs low extraction ratio drugs?","High ER: oral F 1-20%, oral doses >> IV, very interaction-prone. Low ER: F >80%, oral ≈ IV, few interactions."],["Phase I reactions and enzymes?","Oxidation, reduction, hydrolysis by CYP450, esterases, dehydrogenases in the smooth ER."],["Phase II reactions and enzymes?","Conjugation (glucuronide, sulfate, acetate, amino acid) by UGTs, SULTs, GSTs, NATs, TPMT, mostly cytosolic."],["Which Phase II metabolite is more potent than its parent?","Morphine-6-glucuronide."],["Which CYP metabolises the largest fraction of drugs?","CYP3A4."],["Enzyme induction vs inhibition on drug levels?","Induction lowers levels; inhibition raises them. The opposite for prodrugs."],["Four factors altering drug metabolism?","Age, drug interactions (inducers/inhibitors), disease state, genetic polymorphisms."],["CYP2D6 phenotypes?","Poor, intermediate, extensive (normal) and ultra-rapid metabolisers (multiple gene copies)."],["Why do slow NAT2 acetylators matter?","Greater isoniazid toxicity (neuropathy, hepatotoxicity)."],["First-order vs zero-order kinetics?","First order: constant fraction eliminated per unit time (most drugs). Zero order: constant amount per unit time once enzymes are saturated (ethanol)."],["Three renal processes handling drugs?","Glomerular filtration, tubular secretion, tubular reabsorption."],["Which drug is filtered at the glomerulus?","Free (unbound), low-molecular-weight drug; lipid solubility and pH do not matter here."],["Which drugs get reabsorbed in the distal tubule?","Uncharged, lipid-soluble ones (water-soluble drug stays in the tubule)."],["Typical adult GFR? Newborn?","About 120 mL/min/1.73 m²; about 40 in a newborn, reaching adult values by about 2 years."],["Three features of drugs excreted in bile?","Molecular weight over 300 Da, amphipathic, glucuronidated."],["What is enterohepatic recycling and why does it matter?","Gut bacteria cleave biliary conjugates, the free drug is reabsorbed, so the drug persists far longer."],["Which drugs are excreted by the lungs?","Gaseous and volatile drugs, especially general anesthetics; favoured by low blood solubility."],["Features of drugs excreted in breast milk?","Low protein binding, low molecular weight, high lipophilicity."]]}
]},
{name:"4 · Clinical pharmacology: dosing in time", lectures:[
{id:"w8-clinpk", title:"Principles of Clinical Pharmacology", who:"Dr. Fabiana Caetano Crowley", y:3, mins:68,
big:"Four parameters (bioavailability, volume of distribution, clearance and half-life) turn a dose into a plasma concentration over time: half-life sets how long to steady state (3 to 5) and how often to dose, a loading dose gets there sooner, and the width of the therapeutic window decides whether you can start at a standard dose or must titrate and monitor.",
los:["Define half-life of a drug, therapeutic range, steady-state concentration and loading/maintenance doses","Describe the clinical relevance of the therapeutic window of a drug","Describe how the therapeutic window of a drug can affect its dosing interval","Explain the effects of pharmacokinetics on drug dose regimen","Explain how the interplay between pharmacokinetics and pharmacodynamics affects drug response"],
secs:[
{t:"Why we measure plasma concentrations", lo:[4], y:"M", h:`
<p class="why">All of clinical PK rests on one assumption: plasma concentration tracks the effect, even though the drug acts elsewhere.</p>
<p>Clinical pharmacokinetics links <b>dose to effect</b> and interprets measured drug concentrations to guide therapy. Measuring at the site of action is rarely feasible (you can't sample the brain to check an antipsychotic), so we measure <b>plasma</b>: relatively non-invasive, and for most drugs it correlates well with therapeutic and toxic effects.</p>
<p>Only free drug acts, but measuring free drug is difficult, so labs usually report <b>total</b> (free + protein-bound) concentration, which is enough to guide dosing for most drugs.</p>
<p>The four parameters that matter most: <span class="k">clearance</span> (efficiency of elimination), <span class="k">volume of distribution</span> (apparent space the drug occupies), <span class="k">half-life</span> (rate of removal) and <span class="k">bioavailability</span> (fraction reaching the circulation).</p>
`},
{t:"The concentration-time curve", lo:[1,4], y:"H", h:`
<p class="why">The shape of this curve is the picture behind MEC, duration, peaks and troughs, and every "when do I take the level?" question.</p>
<p><b>After an oral dose</b>: at first absorption outruns elimination so the level rises; when the two are equal the curve peaks (<b>Cmax</b>); after that elimination dominates and the level falls.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Minimum effective concentration (MEC)</b></td><td>Below it there is no therapeutic effect</td></tr>
<tr><td><b>Onset of action</b></td><td>The lag before the level reaches the MEC; set by rate and extent of absorption</td></tr>
<tr><td><b>Duration</b></td><td>Time the level stays above the MEC</td></tr>
<tr><td><b>Toxic concentration (MTC)</b></td><td>Above it, toxic effects appear</td></tr>
<tr><td><span class="k">Therapeutic range (window)</span></td><td>Above MEC, below MTC: the target of therapy</td></tr></table>
<p><b>Other shapes</b>: a <b>continuous IV infusion</b> has no absorption step and rises to a plateau where elimination equals the infusion rate (<span class="k">steady state</span>); an <b>IV bolus</b> peaks immediately, distributes, then falls by first-order elimination.</p>
`},
{t:"Half-life, clearance and volume of distribution", lo:[1,4], y:"H", h:`
<p class="why">These three are linked by one equation, and half-life is what you actually use at the bedside.</p>
<ul><li><b>Clearance (CL)</b>: volume of blood cleared of drug per unit time (mL/min or L/h). Total CL is the sum over all routes. It sets the dose rate needed to hold a concentration: <span class="k">dosing rate = target plasma concentration × clearance</span>.</li>
<li><b>Volume of distribution (Vd)</b>: the <span class="k">apparent</span> volume the drug occupies, <b>Vd = amount in body / plasma concentration</b>. Not a real anatomical space; extensive tissue binding can make Vd exceed body volume.</li>
<li><b>Half-life (t½)</b>: time for the plasma concentration to fall by half. <span class="k">t½ = 0.693 × Vd / CL</span>, so it is <span class="k">independent of dose</span> and changes only with Vd or clearance.</li></ul>
<table class="tbl"><tr><th>Half-lives elapsed</th><th>% of dose remaining</th></tr>
<tr><td>1</td><td>50</td></tr><tr><td>2</td><td>25</td></tr><tr><td>3</td><td>12.5</td></tr><tr><td>4</td><td>6.25</td></tr><tr><td>5</td><td><span class="k">3.125 (about 97% gone)</span></td></tr><tr><td>6</td><td>1.56</td></tr></table>
<p>It takes about <b>9 half-lives</b> to remove essentially every molecule, which matters when waiting out an allergic reaction.</p>
<div class="cmp"><div><h5>Small Vd (≈0.057 L/kg, ~4 L)</h5><p>Highly protein bound or large: stays in <b>plasma</b>.</p></div>
<div><h5>Intermediate Vd (≈0.2 L/kg, ~14 L)</h5><p>Small, very hydrophilic: plasma + <b>interstitial</b> fluid, can't enter cells.</p></div>
<div><h5>Large Vd (&gt;0.2 L/kg)</h5><p>Small, lipophilic, minimally bound: enters cells, fat, bone, muscle.</p></div></div>
<p><b>Protein displacement</b>: if one drug displaces another, the consequence depends on Vd. With a <b>small Vd</b> the displaced drug stays in plasma, so free concentration rises. With a <b>large Vd</b> it redistributes into tissues, so total plasma concentration falls and apparent Vd rises further.</p>
<p>Ageing and obesity raise the fat fraction (bigger Vd for fat-soluble drugs) and lower muscle mass (smaller Vd for drugs stored in muscle).</p>
`},
{t:"Steady state, loading and maintenance doses", lo:[1,3,4], y:"H", h:`
<p class="why">This is the arithmetic behind "why isn't it working yet?" and "why did you give a big first dose?".</p>
<p>With repeated dosing, drug accumulates until it plateaus: at <b>steady state</b> the rate in equals the rate out, and peak and trough repeat identically between doses.</p>
<ul><li><span class="k">Steady state takes about 3 to 5 half-lives</span> and the time is <span class="k">independent of dose</span>: a 3 mg and a 1 mg dose of the same drug take equally long, but the 3 mg regimen plateaus higher.</li>
<li>Falling from steady state after stopping also takes about 5 half-lives (97% gone), again independent of dose.</li>
<li>After any dose change, reaching the <b>new</b> steady state takes another 3 to 5 half-lives.</li>
<li><b>Therapeutic drug monitoring</b> for narrow-range drugs is done on a <span class="k">trough</span> sample.</li></ul>
<div class="box"><b>Loading dose = target plasma concentration × Vd</b> (assuming 100% bioavailability). It fills the volume of distribution at once, so therapeutic levels arrive quickly instead of after 3 to 5 half-lives; smaller <b>maintenance doses</b> then keep the level in range, with peaks below the toxic concentration and troughs above the MEC.</div>
<p><b>Reducing peak-trough swings</b>: continuous IV infusion (rarely feasible), depot preparations, or giving the same daily dose more often (shorter interval, smaller doses).</p>
<div class="case"><b>Elizabeth and amiodarone.</b> 800 mg/day for 7 days, then 100 mg/day. Amiodarone has about 50% bioavailability, a <b>high Vd</b> and hepatic clearance, so a <b>long half-life</b> (average about 60 days) and a long duration of action. Steady state without a loading dose would take <span class="k">180 to 300 days</span>, which is why the high dose comes first; a dose adjustment later would again take 3 to 5 half-lives. Halving the interval while keeping 800 mg/day (400 mg twice daily) lowers the peaks and raises the troughs, so the risk is a higher trough and more accumulation between doses rather than a change in the average level.</div>
`},
{t:"The therapeutic window in practice", lo:[2,3], y:"H", h:`
<p class="why">Window width decides whether you can start at a standard dose or must titrate, monitor levels and watch for interactions.</p>
<div class="cmp"><div><h5>Wide range (aspirin, penicillin)</h5><p>Start at the standard dose; toxicity usually needs an overdose or inappropriate prescribing.</p></div>
<div><h5>Narrow range (heparin, warfarin, digoxin, phenytoin)</h5><p><span class="k">Titrate</span> and monitor levels or effect (e.g. INR, aPTT); adverse reactions can happen at ordinary doses.</p></div></div>
<ul><li>Dosing regimens should avoid toxicity and lack of efficacy and, where possible, use convenient intervals to support adherence.</li>
<li>A graph where the beneficial and toxic response curves sit close together means a <span class="k">small window of desired effect</span>, and dose-related adverse events are likely.</li>
<li>Morphine illustrates the window directly: the concentration relieving severe pain approaches the concentration causing respiratory depression and apnea.</li></ul>
<div class="case">Mr. McGavin, after a myocardial infarction, was given tPA and <b>heparin</b> (monitored with repeated PTT) and discharged on atorvastatin, <b>aspirin</b>, atenolol, lisinopril and clopidogrel. Why monitor heparin and not aspirin? Heparin has a narrow therapeutic range, aspirin a wide one.</div>
`},
{t:"PK and PD together", lo:[5], y:"H", h:`
<p class="why">The two halves of the week meet here: PK decides the concentration, PD decides what that concentration does.</p>
<p>From a 10 mg dose: <b>bioavailability</b>, <b>volume of distribution</b> and <b>clearance</b> (modified by physiological and pathological processes) set the plasma concentration; the <b>dose interval</b> sets how it varies; the concentration then produces pharmacological and toxic effects.</p>
<ul><li>Therapeutic and toxic effects relate to dose, but <span class="k">concentration at the site of action relates to effect better than dose does</span>.</li>
<li>Effects also depend on <b>how long</b> the drug persists in blood or tissue.</li>
<li>So anything raising bioavailability (for instance an interaction) can push a drug from effective to toxic without any change in the prescribed dose.</li></ul>
<p>Sources of variability between patients: body weight and composition, genetics, sex, race, kidney disease, liver disease, environment. These are the subject of Prescribing 3.</p>
`}
],
rr:["Clinical PK links dose to effect; plasma (total) concentration is the practical measurement.","Oral curve: level rises while absorption > elimination, peaks at Cmax, then falls. Onset = time to MEC; duration = time above MEC.","Therapeutic range = above MEC, below toxic concentration.","Clearance = volume cleared per time; dosing rate = target concentration × clearance.","Vd = amount in body / plasma concentration; apparent, not anatomical; small Vd = plasma (bound or large), large Vd = lipophilic, tissue-bound.","t½ = 0.693 × Vd / CL; independent of dose; 5 half-lives remove about 97%, 9 remove essentially all.","Steady state takes 3-5 half-lives, independent of dose; dose size sets the plateau height, not the time.","Loading dose = target concentration × Vd; maintenance keeps peaks below toxic and troughs above MEC.","Reduce peak-trough swings: continuous infusion, depot preparation, or shorter dosing interval.","Amiodarone: t½ about 60 days, so steady state would take 180-300 days without a loading dose.","Narrow window (heparin, warfarin, digoxin, phenytoin): titrate and monitor. Wide window (aspirin, penicillin): standard dose.","Concentration at the site of action predicts effect better than dose; duration in the body matters too."],
cards:[["Why is plasma used to measure drug concentrations?","It is relatively non-invasive and, for most drugs, correlates well with therapeutic and toxic effects."],["Why is total rather than free drug concentration reported?","Measuring free drug is difficult and tedious; total concentration guides dosing adequately for most drugs."],["Four key pharmacokinetic parameters?","Clearance, volume of distribution, elimination half-life, bioavailability."],["What is Cmax?","The peak concentration, where the rate of absorption equals the rate of elimination."],["Define minimum effective concentration.","The lowest concentration producing a therapeutic effect."],["What is duration of action on a concentration-time curve?","The time the concentration stays above the MEC."],["Define therapeutic range.","Concentrations above the MEC but below the toxic concentration."],["Define clearance.","The volume of blood cleared of drug per unit time; total clearance is the sum of all routes."],["Equation linking dosing rate and clearance?","Dosing rate = plasma concentration × clearance."],["Define volume of distribution.","Vd = amount of drug in the body / plasma concentration; an apparent, calculated volume, not a real space."],["Half-life equation?","t½ = 0.693 × Vd / clearance."],["Is half-life dependent on dose?","No; it depends on volume of distribution and clearance."],["How much drug remains after 5 half-lives? How many to remove essentially all?","About 3% remains (97% gone); about 9 half-lives to clear every molecule."],["Characteristics of a drug with a small Vd?","Highly protein bound or large molecular weight; stays in plasma (~0.057 L/kg, ~4 L)."],["Characteristics of a drug with a large Vd?","Low molecular weight, lipophilic, minimally protein bound; distributes into fat, muscle, bone (>0.2 L/kg)."],["Displacement from protein in a drug with small Vd?","Free plasma concentration rises (the drug cannot move into tissue)."],["Define steady state.","The plasma concentration at which rate of drug delivery equals rate of elimination; peaks and troughs repeat."],["How long to reach steady state?","About 3 to 5 half-lives, independent of the dose."],["Does a larger dose reach steady state faster?","No: same time, higher plateau."],["When is a trough level drawn?","Just before the next dose, for therapeutic drug monitoring of narrow-range drugs."],["Loading dose formula?","Loading dose = target plasma concentration × Vd (assuming 100% bioavailability)."],["Why give a loading dose?","To reach therapeutic concentrations quickly when the half-life is long."],["Goal of a maintenance dose?","Keep the peak below the toxic concentration and the trough above the minimum effective concentration."],["Three ways to reduce peak-trough fluctuation?","Continuous IV infusion, depot preparations, shorter dosing interval (same daily dose split)."],["Amiodarone has a half-life around 60 days: time to steady state?","About 180 to 300 days (3 to 5 half-lives)."],["Which PK properties give amiodarone its long half-life?","High volume of distribution with hepatic clearance (bioavailability about 50%)."],["Two narrow and two wide therapeutic range drugs from the slides?","Narrow: heparin, warfarin (also digoxin, phenytoin). Wide: aspirin, penicillin."],["How does window width change your dosing approach?","Wide: start at a standard dose. Narrow: titrate and monitor efficacy and toxicity."],["Why is heparin monitored but aspirin not?","Heparin has a narrow therapeutic range; aspirin's is wide."],["Which relates better to drug effect: dose or concentration at the site of action?","Concentration at the site of action."],["Seven sources of variability in drug response listed at the end of the module?","Body weight and composition, genetics, sex, race, kidney disease, liver disease, environment."]]}
]},
{name:"5 · Safety, variability and adherence", lectures:[
{id:"w8-rx2", title:"Prescribing 2: Adverse Drug Events and Patient Safety", who:"Dr. Fabiana Caetano Crowley", y:3, mins:75,
big:"Most adverse drug reactions (Type A, 85 to 90%) are predictable extensions of known pharmacology and are dose-dependent, while Type B reactions are unpredictable and usually immunologic; interactions are a major cause of Type A reactions and act either on concentration (pharmacokinetic) or on effect (pharmacodynamic).",
los:["Define commonly used patient safety incident terms such as adverse drug event, adverse drug reaction, and side effect","List and explain the common causes of adverse drug reactions (physician-, patient-, pharmacological-, and drug-related factors)","Differentiate between Type A and Type B adverse drug reactions and provide clinical examples of each","Distinguish between on-target and off-target adverse effects","Explain the pharmacological basis of adverse drug reactions, including pharmacokinetic and pharmacodynamic mechanisms","Describe potential outcomes of pharmacokinetic and pharmacodynamic drug interactions, including both harmful and beneficial effects","Summarize the phases of drug development and identify how adverse drug reactions are studied and detected at each stage","Describe how adverse drug reactions are monitored in Canada, with reference to systems such as the Canada Vigilance Program"],
secs:[
{t:"Causes of adverse drug reactions", lo:[1,2], y:"H", h:`
<p class="why">Sorting causes by who or what contributed is how you prevent the next one; in reality the categories overlap.</p>
<p>An <b>adverse drug reaction (ADR)</b> is a noxious or unintended response to a drug. A <b>side effect</b> is a secondary (off-target) pharmacological effect, which may or may not be harmful. (An <b>adverse drug event</b> is the broader patient-safety term for harm associated with medication use.)</p>
<table class="tbl"><tr><th>Category</th><th>Examples</th></tr>
<tr><td><b>Physician-related</b></td><td>Incorrect diagnosis → wrong drug; prescribing an inappropriate drug; <span class="k">wrong dose</span> of an appropriate drug</td></tr>
<tr><td><b>Patient-related</b></td><td>Not following instructions; taking extra pills, leftover drugs or others' drugs; self-medicating with prescription drugs; an undetected medical or allergic condition; a genetic variant in a PK/PD pathway</td></tr>
<tr><td><b>Pharmacological</b></td><td><span class="k">Drug-drug and drug-food interactions</span> (including traditional medicines); secondary pharmacological effects</td></tr>
<tr><td><b>Drug-related</b></td><td>Substandard or poor-quality products; <span class="k">counterfeit medicines</span> with no or wrong active ingredient; contamination (Health Canada has recalled products contaminated with NDMA)</td></tr></table>
<p>These interconnect: a physician may overlook an interaction that a patient then creates by combining drugs.</p>
`},
{t:"Type A vs Type B", lo:[3], y:"H", h:`
<p class="why">This split tells you whether the reaction was predictable (and so preventable by dosing) or not.</p>
<div class="cmp"><div><h5>Type A (Augmented)</h5><ul><li><span class="k">85 to 90% of ADRs</span></li><li>Result from the drug's <b>known pharmacology</b></li><li><span class="k">Predictable and dose-dependent</span></li><li>Often from inappropriate dosage</li><li>Example: diarrhea after antibiotics (disrupted gut microbiota)</li></ul></div>
<div><h5>Type B (Bizarre)</h5><ul><li>Unexpected, not explained by known pharmacology</li><li><span class="k">Unpredictable</span>, often immunologic</li><li>Includes idiosyncratic reactions</li><li>Example: anaphylaxis or angioedema after penicillin</li></ul></div></div>
<div class="box"><b>Margin of safety.</b> Judge "inappropriate dosage" against the drug's therapeutic index or window. <span class="k">Wide margin</span>: ADRs usually mean an overdose or poor prescribing. <span class="k">Narrow margin</span>: ADRs can occur at standard therapeutic doses.</div>
<table class="tbl"><tr><th>Type A subtype</th><th>Example</th></tr>
<tr><td>Side effect (secondary pharmacological effect)</td><td>Bronchoconstriction from beta blockers</td></tr>
<tr><td>Drug overdose</td><td>Bleeding after a warfarin overdose</td></tr>
<tr><td>Changes in PK/PD</td><td>Lactic acidosis with metformin</td></tr>
<tr><td>Drug and food interactions</td><td>Hypoglycemia from combining two glucose-lowering drugs</td></tr>
<tr><td>Drug toxicity</td><td>Hepatotoxicity from acetaminophen</td></tr></table>
<table class="tbl"><tr><th>Type B subtype</th><th>Mechanism</th></tr>
<tr><td><b>Hypersensitivity</b></td><td>Immune response. <span class="k">Type I (IgE)</span>: true allergy, IgE cross-linking causes mast cell degranulation; rare, serious, immediate (penicillin anaphylaxis); <b>must be documented</b>. Types II to IV: antibodies, complement or T cells; not true allergies, often delayed days to weeks, commonly rashes</td></tr>
<tr><td><b>Pseudoallergic</b></td><td>Direct activation of immune/inflammatory cells; no pre-formed antibodies, no memory cells</td></tr>
<tr><td><b>Idiosyncratic</b></td><td>Unknown mechanism; susceptible people can't be identified in advance (hemolytic anemia after primaquine)</td></tr></table>
`},
{t:"On-target and off-target effects", lo:[4], y:"H", h:`
<p class="why">A one-line way to explain why an adverse effect happened, and whether a more selective drug would help.</p>
<div class="cmp"><div><h5>On-target</h5><p>An <b>augmented</b> response from binding the <span class="k">intended</span> target. Warfarin blocks vitamin K recycling to anticoagulate; at high doses the same action causes uncontrolled bleeding.</p></div>
<div><h5>Off-target</h5><p>Binding a <span class="k">secondary, unintended</span> target. Beta blockers treat hypertension via β1 receptors, but blocking β2 receptors causes bronchoconstriction.</p></div></div>
<p class="mn">"All substances are poison; there is none which is not a poison. The right dose differentiates a poison and a remedy." (Paracelsus)</p>
`},
{t:"Pharmacokinetic drug-drug interactions", lo:[5,6], y:"H", h:`
<p class="why">PK interactions change the drug's concentration, so they cause toxicity or silent treatment failure.</p>
<p>A <b>PK DDI</b> occurs when a <b>perpetrator</b> drug alters the disposition of a <b>victim</b> drug (absorption, distribution, metabolism, elimination) and so its plasma concentration.</p>
<table class="tbl"><tr><th>Step</th><th>Mechanism</th><th>Example</th></tr>
<tr><td rowspan="3"><b>Absorption</b></td><td>Altered gastric pH</td><td>PPIs (pantoprazole) reduce ketoconazole absorption</td></tr>
<tr><td>Altered GI motility</td><td>Metoclopramide reduces digoxin absorption</td></tr>
<tr><td>Chemical complexes (chelation)</td><td>Bisphosphonates bind calcium carbonate; levothyroxine binds colesevelam</td></tr>
<tr><td rowspan="4"><b>Elimination</b></td><td><span class="k">Enzyme inhibition</span></td><td>CYP inhibitors slow metabolism → accumulation and toxicity</td></tr>
<tr><td><span class="k">Enzyme induction</span></td><td>Rifampin speeds metabolism → oral contraceptives fail</td></tr>
<tr><td>Transporters</td><td>P-glycoprotein inhibition → accumulation</td></tr>
<tr><td>Organ failure</td><td>Renal or hepatic failure reduces clearance → accumulation</td></tr></table>
<p class="mn">Decreased clearance is a common cause of ADRs (accumulation, toxicity); increased clearance causes <b>therapeutic failure</b>.</p>
<p><b>Not all interactions are harmful.</b> Ritonavir deliberately raises nirmatrelvir concentrations into the therapeutic range for treating COVID-19.</p>
`},
{t:"Pharmacodynamic interactions, food and herbs", lo:[5,6], y:"H", h:`
<p class="why">PD interactions change the response without changing the concentration, so a drug level won't reveal them.</p>
<table class="tbl"><tr><th>Type</th><th>Definition</th><th>Example</th></tr>
<tr><td><b>Additive</b></td><td>Combined effect = sum of the two</td><td>Thiazide + beta blocker: roughly double the BP drop of either alone</td></tr>
<tr><td><b>Synergistic</b></td><td>Combined effect <span class="k">&gt;</span> sum of the two</td><td>β-lactam (ampicillin) + aminoglycoside (gentamicin) for enterococcal endocarditis</td></tr>
<tr><td><b>Antagonistic</b></td><td>Combined effect <span class="k">&lt;</span> sum of the two</td><td>Useful: naloxone for opioid overdose. Harmful: haloperidol (D2 antagonist) worsens Parkinson's in a patient on levodopa</td></tr></table>
<ul><li><b>Drug-food</b>: grapefruit juice inhibits CYP enzymes → higher statin levels → risk of myopathy; it also affects some antihypertensives.</li>
<li><b>Drug-herb</b>: <span class="k">St John's wort (<i>Hypericum perforatum</i>) is a potent CYP3A4 inducer</span>, speeding metabolism of warfarin, contraceptives and many others. Always ask about herbal products.</li></ul>
<div class="box"><b>Risk factors to keep in mind</b>: the number of drugs prescribed (polypharmacy); narrow therapeutic range drugs; prodrugs needing metabolism for activation; known potent inhibitors or inducers on the list; several drugs with the same mechanism; the patient's comorbidities (beta blockers in asthma).</div>
`},
{t:"Where adverse reactions are detected", lo:[7,8], y:"L", h:`
<p class="why">The last two objectives ask where in a drug's life its harms are found, which matters because the rare ones are only found after marketing.</p>
<p class="small">Flag: the slides and notes provided for this lecture do not cover the phases of drug development or Canadian monitoring, so the outline below is background only. Check the course materials before relying on it, and treat the earlier sections as the examinable content.</p>
<ul><li><b>Before marketing</b>: preclinical work, then phase I (small numbers, mainly safety and tolerability), phase II (efficacy and dose-finding), phase III (larger comparative trials). Common, dose-related <b>Type A</b> reactions usually appear here.</li>
<li><b>After marketing</b>: phase IV surveillance in the whole treated population. <span class="k">Rare Type B reactions are generally only detected after marketing</span>, because trials are too small and too short to show them.</li>
<li><b>In Canada</b>: suspected reactions are reported to Health Canada's <b>Canada Vigilance Program</b>, which collects reports from health professionals, consumers and manufacturers and feeds safety reviews, label changes and recalls.</li></ul>
`}
],
rr:["ADR = noxious or unintended response; side effect = secondary pharmacological effect.","Causes: physician (wrong diagnosis, drug or dose), patient (non-adherence, self-medication, undetected condition, genetics), pharmacological (DDIs, DFIs), drug-related (counterfeit, substandard, contaminated).","Type A: 85-90%, known pharmacology, predictable, dose-dependent (antibiotic diarrhea). Type B: bizarre, unpredictable, often immune (penicillin anaphylaxis).","Judge dose against the margin of safety: narrow-window drugs cause ADRs at normal doses.","Type A subtypes: side effect, overdose, PK/PD change, drug-food interaction, toxicity.","Type B subtypes: hypersensitivity (Type I IgE = true allergy, document it; II-IV delayed, often rashes), pseudoallergic (direct cell activation), idiosyncratic (primaquine hemolysis).","On-target = augmented intended action (warfarin bleeding); off-target = secondary target (beta blocker bronchoconstriction).","PK DDI: perpetrator alters victim's concentration. Absorption (pH, motility, chelation) or elimination (inhibition, induction, transporters, organ failure).","Inhibition and reduced clearance cause toxicity; induction and raised clearance cause treatment failure (reversed for prodrugs).","PD DDI: additive (thiazide + beta blocker), synergistic (ampicillin + gentamicin), antagonistic (naloxone; haloperidol vs levodopa).","Grapefruit juice inhibits CYP (statin myopathy); St John's wort induces CYP3A4.","Ritonavir boosting nirmatrelvir shows an interaction used on purpose."],
cards:[["Define an adverse drug reaction.","A noxious or unintended response to a drug."],["Four categories of ADR cause?","Physician-related, patient-related, pharmacological, drug-related."],["Two physician-related causes?","Incorrect diagnosis leading to the wrong drug, and prescribing the wrong dose."],["Two drug-related causes?","Substandard or poor-quality medicines and counterfeit medicines."],["What proportion of ADRs are Type A?","85 to 90%."],["Define a Type A reaction with an example.","Predictable, dose-dependent reaction from the drug's known pharmacology; e.g. diarrhea after antibiotics."],["Define a Type B reaction with an example.","Unpredictable, bizarre reaction unrelated to known pharmacology, often immunologic; e.g. penicillin anaphylaxis."],["What is the margin of safety and why does it matter here?","The gap between effective and harmful doses; with a narrow margin, ADRs occur even at standard doses."],["Five pharmacological causes of Type A reactions?","Secondary (off-target) effects, overdose, changes in PK/PD, drug and food interactions, drug toxicity."],["Three categories of Type B reaction?","Hypersensitivity, pseudoallergic, idiosyncratic."],["Which hypersensitivity type is a true allergy, and what happens?","Type I: IgE cross-linking causes mast cell degranulation; immediate and serious; must be documented."],["How do Type II-IV reactions differ from Type I?","Mediated by antibodies, complement or T cells; not true allergies; often delayed days to weeks, commonly rashes."],["What is a pseudoallergic reaction?","Direct activation of immune/inflammatory cells by the drug, without pre-formed antibodies or memory cells."],["Example of an idiosyncratic reaction?","Hemolytic anemia after primaquine."],["On-target vs off-target adverse effect?","On-target: augmented effect at the intended target (warfarin bleeding). Off-target: binding a secondary target (beta blocker bronchoconstriction)."],["Define a pharmacokinetic drug-drug interaction.","A perpetrator drug alters the disposition (and so the concentration) of a victim drug."],["Three absorption-level PK interactions with examples?","Altered gastric pH (PPI and ketoconazole), altered GI motility (metoclopramide and digoxin), chelation (bisphosphonate and calcium carbonate)."],["Consequence of enzyme inhibition vs induction in a DDI?","Inhibition: accumulation and toxicity. Induction: lower levels and therapeutic failure (e.g. rifampin and oral contraceptives)."],["Give an intentionally beneficial drug interaction.","Ritonavir raises nirmatrelvir concentrations into the therapeutic range for COVID-19."],["Define a pharmacodynamic drug-drug interaction.","One drug changes another's effect directly, without altering either concentration."],["Additive vs synergistic interaction, with examples?","Additive = sum of effects (thiazide + beta blocker on BP); synergistic = greater than the sum (ampicillin + gentamicin in endocarditis)."],["A helpful and a harmful antagonistic interaction?","Helpful: naloxone in opioid overdose. Harmful: haloperidol worsening Parkinson's in a patient on levodopa."],["What does grapefruit juice do, and which drugs matter?","Inhibits CYP enzymes, raising statin levels (myopathy risk) and affecting some antihypertensives."],["What does St John's wort do?","Potent CYP3A4 inducer: speeds metabolism of warfarin, contraceptives and others, reducing their effect."],["Six risk factors for clinically significant interactions?","Polypharmacy, narrow therapeutic range drugs, prodrugs, potent inhibitors or inducers on the list, drugs with similar mechanisms, comorbidities."]]}
,
{id:"w8-rx3", title:"Prescribing 3: Individual Variability in Drug Response", who:"Dr. Rommel Tirona", y:3, mins:39,
big:"Patients differ in response because of genetics, race (an imprecise proxy for genotype), sex, age, kidney and liver disease and drug interactions, and most of those differences act through pharmacokinetics; warfarin is the prototype, with 16-fold dose variation explained partly by VKORC1 and CYP2C9.",
los:["List the causes of variable drug response and distinguish pharmacokinetic from pharmacodynamic mechanisms","Explain how genetic variation alters drug response, using warfarin as the prototype","Discuss racial and ethnic differences in drug response and race-based prescribing","Describe sex differences in pharmacokinetics, effectiveness and adverse drug events","Explain how advanced age, kidney disease and liver disease alter drug response and dosing","Describe pharmacokinetic and pharmacodynamic drug-drug interactions and their risk factors"],
secs:[
{t:"Six causes, two mechanisms", lo:[1], y:"H", h:`
<p class="why">Everything in this lecture hangs on one question: does the factor change the concentration (PK) or the response to that concentration (PD)?</p>
<p>Causes of variable drug response: <span class="k">1 genetics, 2 race, 3 sex, 4 age (elderly), 5 kidney/liver disease, 6 drug-drug interactions</span>.</p>
<p>Dose → blood concentration → target site concentration → desired or unwanted effects. <b>Pharmacokinetic</b> mechanisms change the first arrows (how much drug arrives); <b>pharmacodynamic</b> mechanisms change the last (what the target does with it).</p>
<p>Human genetic variation is large: 3 billion base pairs, about 23,000 genes, 15 million SNPs, 20,000 structural variants, plus <b>copy number variation</b> (gene deletion or duplication). <span class="k">Most people carry at least one variant affecting drug effectiveness or harm.</span></p>
<p>CYP2D6 activity in a population is <b>multiphasic</b> (distinct clusters of poor, intermediate, normal and ultra-rapid metabolisers), which points strongly to a genetic cause rather than smooth environmental variation.</p>
<p class="small">Examples of pharmacogenes: PK side CYP2C19 (clopidogrel, PPIs), CYP2C9 (phenytoin, warfarin), CYP2D6 (codeine, tamoxifen), CYP3A5 (tacrolimus), TPMT (azathioprine); PD side VKORC1 (warfarin), G6PD (rasburicase), HLA-B (abacavir, allopurinol, carbamazepine), CFTR (ivacaftor), RYR1 (inhaled anesthetics).</p>
`},
{t:"Warfarin: the prototype", lo:[2], y:"H", h:`
<p class="why">One drug shows genetics, race, monitoring and narrow windows all at once; it is the week's recurring example.</p>
<ul><li>Anticoagulant, heavily prescribed in Canada, with <span class="k">16-fold variability in dose</span> and a <b>narrow therapeutic window</b>.</li>
<li>The safe, effective dose for an individual is not known in advance: it is found empirically by titrating to an INR (clotting time) 2 to 3 times normal, and stable anticoagulation can take months.</li>
<li>Reported as the <span class="k">most common cause of adverse drug events in older adults needing emergency assessment</span>.</li></ul>
<div class="box"><b>Two genes.</b> Warfarin is given as two enantiomers but only <b>S-warfarin</b> is active against its target, <b>vitamin K epoxide reductase (VKOR)</b>. Variation in <b>VKORC1</b> (the target) sets sensitivity: a <span class="k">pharmacodynamic</span> mechanism. <b>CYP2C9*2 and *3</b> are reduced-function metabolism variants present in up to 18% of the population: a <span class="k">pharmacokinetic</span> mechanism.</div>
<p>Genotype-guided dosing has been shown prospectively to reduce interpatient variation in response; a web-based warfarin dose calculator is in use at LHSC.</p>
`},
{t:"Race and ethnicity", lo:[3], y:"M", h:`
<p class="why">Race appears in guidelines, but you need to know what it is standing in for and how weak a proxy it is.</p>
<ul><li><b>Race</b>: a group sharing common biological characteristics. <b>Ethnicity</b>: a social group with shared history, heritage, identity and culture, which can cross racial lines.</li>
<li>Race is not entirely genetic and is shaped by environment: <span class="k">an imprecise proxy for genotype</span>, though it may be a consideration in prescribing.</li></ul>
<table class="tbl"><tr><th>Drug</th><th>Difference</th><th>Cause</th></tr>
<tr><td>Warfarin</td><td>Dose: African American &gt; Caucasian &gt; Asian</td><td><span class="k">Known</span>: frequencies of VKORC1 and CYP2C9 variants</td></tr>
<tr><td>Tacrolimus</td><td>African Americans need about twice the daily dose</td><td><span class="k">Known</span>: CYP3A5 variant frequency</td></tr>
<tr><td>Rosuvastatin</td><td>Asians reach 2x higher plasma concentrations at the same dose; <span class="k">40 mg is contraindicated</span> (rhabdomyolysis risk); a 5 mg pill was made</td><td><b>Unknown</b></td></tr></table>
<p><b>Race-based prescribing</b>: Hypertension Canada advises caution using ACE inhibitors as monotherapy in Black Canadians (ALLHAT, SOLVD). <b>BiDil</b> (isosorbide dinitrate + hydralazine) is approved for self-identified African Americans with congestive heart failure, added to other heart failure drugs, based on the A-HeFT trial.</p>
`},
{t:"Sex differences", lo:[4], y:"H", h:`
<p class="why">Women experience twice the risk of adverse drug events, and the zolpidem story shows how long that can take to reach a label.</p>
<p><b>Sex</b> is biologically determined (reproductive organs and functions); <b>gender</b> is how people perceive themselves and expect others to behave, socially and culturally determined.</p>
<table class="tbl"><tr><th>Process</th><th>Difference in females</th><th>Impact</th></tr>
<tr><td>Absorption</td><td>Higher gastric pH, lower GI transit times</td><td>Different rate and extent of oral absorption</td></tr>
<tr><td>Distribution</td><td>Lower body weight, higher proportion of body fat</td><td>Different half-life, especially for fat-stored drugs</td></tr>
<tr><td>Metabolism</td><td>Few differences overall; <span class="k">higher CYP3A4 activity</span></td><td>Slightly more efficient elimination of some metabolised drugs</td></tr>
<tr><td>Excretion</td><td>Lower renal blood flow and GFR than males</td><td>Less efficient elimination of some renally excreted drugs</td></tr></table>
<p><b>Effectiveness (PD)</b>: greater opioid analgesia in women; higher dependence risk with cannabinoids, alcohol, opioids and cocaine; greater glycemic response to antidiabetics in obese women; possibly better antidepressant efficacy (controversial).</p>
<p><b>Adverse events</b>: <span class="k">women are at 2x greater risk of adverse drug events, and theirs are more serious</span>. ACE inhibitor cough; rash with HIV medications; <span class="k">QT prolongation</span> (antiarrhythmics, anti-infectives, antipsychotics, gastrokinetic stimulants, antihistamines); fractures with antidiabetics; metabolic syndrome with antipsychotics; muscle side effects with statins.</p>
<div class="case"><b>Zolpidem.</b> About 20 years after marketing, Health Canada issued dosage advice: women were at higher risk of next-day sedation and impaired driving. Not explained by weight; thought to reflect slower metabolism in women. Recommended starting dose 5 mg for women, 5 or 10 mg for men. Controversial, with a risk of <b>underdosing women</b>.</div>
`},
{t:"Age, kidney and liver disease", lo:[5], y:"H", h:`
<p class="why">These are the three everyday reasons to lower a dose, and the lecture gives the physiology behind each.</p>
<p><b>Advanced age</b> brings physiological change, pathophysiology, polypharmacy and medication complexity, and susceptibility to adverse events.</p>
<table class="tbl"><tr><th>Change with age</th><th>Effect on PK</th></tr>
<tr><td>↓ gastric emptying</td><td>Delayed oral absorption</td></tr>
<tr><td>↓ stomach acidity</td><td>Altered absorption of iron, ketoconazole, dabigatran</td></tr>
<tr><td>↓ weight</td><td>Smaller volume of distribution for some drugs</td></tr>
<tr><td>↑ fat</td><td>Larger volume of distribution for some drugs</td></tr>
<tr><td>↓ kidney blood flow and GFR</td><td><span class="k">Decreased elimination</span></td></tr>
<tr><td>↓ liver blood flow and function</td><td><span class="k">Decreased metabolism</span></td></tr></table>
<ul><li>Kidney mass is lost at about <span class="k">10% per decade</span>; renal plasma flow and GFR decline normally with age; <span class="k">by 70, 30% of people have stage 3 kidney disease</span>; diabetes accelerates the decline.</li>
<li><b>Diazepam</b>: metabolised by many CYPs to active metabolites; its half-life in hours roughly equals the patient's age in years, from decreased clearance <i>and</i> increased volume of distribution.</li>
<li><b>PD changes with age</b>: more sensitivity to benzodiazepine sedation and psychomotor impairment; greater and longer opioid analgesia; <b>decreased</b> heart rate response to beta blockers; more orthostatic hypotension with alpha-1 blockers; more cardiac sensitivity to digoxin; more sensitivity to anticholinergics.</li>
<li><b>Dosing</b>: <span class="k">start low, go slow</span>; monitor renal function routinely; use guidelines incorporating age; remember interactions compound the age effects.</li></ul>
<p><b>Chronic kidney disease</b>: progressive, irreversible loss of nephrons, staged by GFR (1 &gt;90, 2 60-89, 3 30-59, 4 15-29, 5 &lt;15 mL/min). Risk factors: hypertension, diabetes, autoimmune disease, older age, family history, episodes of acute kidney injury. <b>Penicillin</b> is cleared entirely in urine (filtered and secreted), and its clearance is directly proportional to creatinine clearance and GFR.</p>
<p><b>Liver disease</b> (acute: hepatitis A/B/C, drug toxicity, alcohol; chronic: hepatitis B/C, alcoholic liver disease, MASLD, autoimmune hepatitis, primary biliary cholangitis). Severe disease reduces liver blood flow, shunts blood around the liver, causes fibrosis and endothelial capillarization and reduces enzyme activity (all <span class="k">reducing hepatic elimination</span>); lower albumin increases distribution to tissues; ascites and edema increase distribution or storage of some drugs. Dosing is <span class="k">imprecise and mostly guided by response</span>, with severity graded by the Child-Turcotte-Pugh system and published guidelines.</p>
`},
{t:"Drug-drug interactions in practice", lo:[6], y:"H", h:`
<p class="why">The numbers here are the ones to quote, and the local grapefruit discovery is a Western story.</p>
<p>A DDI is "the pharmacologic or clinical response to a drug combination different from that anticipated from the known effects of the two agents alone". <span class="k">30% of adverse drug events are due to DDIs</span>, and DDIs cause <span class="k">1 in 20 hospital admissions in older adults</span>. Risk factors: polypharmacy, number of prescribers and pharmacies, advanced age, narrow therapeutic window drugs, female sex.</p>
<p><b>Absorption</b>: drugs that change GI pH (affecting ketoconazole, digoxin); ions (calcium, magnesium, iron) that chelate drugs; changes in gut bacteria affecting metabolism and enterohepatic cycling; food.</p>
<div class="box"><b>Grapefruit juice, a local discovery</b> by Dr. David Bailey and colleagues at LHSC. It affects <span class="k">only orally administered drugs</span>, works after a <b>single serving</b>, lasts up to <b>3 days</b>, and acts by destroying intestinal <span class="k">CYP3A4</span>.</div>
<ul><li><b>Inhibition</b>: felodipine concentrations rise 2.5-fold (AUC up 250%) with erythromycin, which inhibits intestinal and hepatic metabolism; associated with hospital admission for hypotension. <span class="k">Not all antibiotics in the class do this.</span></li>
<li><b>Induction</b>: simvastatin concentrations fall dramatically with rifampin (AUC down 87%) because rifampin induces drug-metabolizing enzymes, so simvastatin is less effective.</li></ul>
<p><b>Four risk factors for clinically relevant metabolic DDIs</b>: narrow therapeutic range; elimination by few (one) major pathways; prodrugs needing activation; a potent inhibitor or inducer (perpetrator) on board.</p>
<table class="tbl"><tr><th>Enzyme</th><th>Potent inhibitors</th><th>Potent inducers</th></tr>
<tr><td>CYP1A2</td><td>Ciprofloxacin, fluvoxamine</td><td>Cigarette smoke</td></tr>
<tr><td>CYP2C8</td><td>Gemfibrozil</td><td></td></tr>
<tr><td>CYP2C9</td><td>Fluconazole, amiodarone</td><td>Rifampin, phenytoin</td></tr>
<tr><td>CYP2C19</td><td>Omeprazole</td><td></td></tr>
<tr><td>CYP2D6</td><td>Fluoxetine, bupropion</td><td>Corticosteroids</td></tr>
<tr><td><span class="k">CYP3A4</span></td><td>Ketoconazole, itraconazole, erythromycin, clarithromycin, HIV and HCV protease inhibitors</td><td>Phenytoin, carbamazepine, rifampin, St John's wort</td></tr></table>
<p><b>Pharmacodynamic DDIs</b>: K⁺-sparing diuretics + ACE inhibitors → hyperkalemia; warfarin + green leafy vegetables → blunted anticoagulation; TCAs, neuroleptics and antihistamines → anticholinergic effects and delirium; MAO inhibitors + over-the-counter cold medicines or cheese → hypertension. Combining <b>antithrombotics</b> (warfarin, ASA, clopidogrel, NSAIDs) gives <span class="k">more than additive</span> increases in gastrointestinal bleeding risk.</p>
`}
],
rr:["Six causes of variable response: genetics, race, sex, age, kidney/liver disease, drug-drug interactions; each acts by a PK or PD mechanism.","CYP2D6 activity is multiphasic in the population, implying genetic control; most people carry at least one clinically relevant variant.","Warfarin: 16-fold dose variation, narrow window, INR-titrated, top cause of ADRs in older adults needing emergency care.","Only S-warfarin is active; VKORC1 variation (PD) sets sensitivity, CYP2C9*2/*3 (PK, up to 18%) reduce metabolism.","Race is an imprecise proxy for genotype: warfarin and tacrolimus differences have known genetic causes, rosuvastatin's does not (40 mg contraindicated in Asians).","Race-based prescribing: caution with ACE inhibitor monotherapy in Black Canadians; BiDil for self-identified African Americans with heart failure.","Female PK: higher gastric pH, lower transit time, more body fat, higher CYP3A4, lower GFR.","Women have 2x the risk of adverse drug events, and more serious ones: ACE inhibitor cough, QT prolongation, statin myopathy.","Zolpidem: 5 mg starting dose for women (next-day sedation, impaired driving), a controversial recommendation risking underdosing.","Ageing: ↓gastric emptying and acidity, ↓weight, ↑fat, ↓renal and hepatic clearance; kidney mass falls 10% per decade; 30% of 70-year-olds have stage 3 CKD.","Diazepam half-life in hours roughly equals age in years (lower clearance plus higher Vd).","Start low, go slow; monitor renal function; CKD stages by GFR; penicillin clearance tracks creatinine clearance.","Severe liver disease: less blood flow, shunting, fibrosis, less enzyme activity, low albumin; dose by response, grade with Child-Turcotte-Pugh.","DDIs cause 30% of adverse drug events and 1 in 20 elderly hospital admissions.","Grapefruit juice (Bailey, LHSC): oral drugs only, one serving, up to 3 days, destroys intestinal CYP3A4.","Erythromycin raises felodipine AUC 250% (hypotension); rifampin lowers simvastatin AUC 87% (failure).","Antithrombotic combinations raise GI bleeding more than additively."],
cards:[["Six causes of variable drug response?","Genetics, race, sex, age (elderly), kidney/liver disease, drug-drug interactions."],["PK vs PD mechanism of variability?","PK changes the concentration reaching the target; PD changes the response to that concentration."],["What does a multiphasic distribution of CYP2D6 activity suggest?","A strong genetic contribution (discrete metaboliser phenotypes)."],["How much does warfarin dose vary between people?","16-fold."],["Which warfarin enantiomer is active, and against what target?","S-warfarin, against vitamin K epoxide reductase (VKOR)."],["VKORC1 and CYP2C9 variants: which mechanism is which?","VKORC1 (target) = pharmacodynamic; CYP2C9*2/*3 (metabolism) = pharmacokinetic."],["How common are the reduced-function CYP2C9 variants?","Present in up to 18% of the population."],["Which drug is the most common cause of ADRs in older adults needing emergency assessment?","Warfarin."],["Race vs ethnicity?","Race: shared biological characteristics. Ethnicity: shared history, heritage, identity and culture, which can cross racial lines."],["Why is race called an imprecise proxy?","It is not entirely genetic and is shaped by environment and social factors."],["Racial difference in warfarin dose and its cause?","African American > Caucasian > Asian, from differing VKORC1 and CYP2C9 variant frequencies."],["Why do African Americans need about double the tacrolimus dose?","Differing frequency of CYP3A5 variants."],["What is the rosuvastatin issue in Asian patients?","Twice the plasma concentration at the same dose, so the 40 mg dose is contraindicated (rhabdomyolysis risk); cause unknown."],["Two examples of race-based prescribing?","Caution with ACE inhibitor monotherapy in Black Canadians (Hypertension Canada); BiDil for self-identified African Americans with heart failure (A-HeFT)."],["Sex vs gender?","Sex is biological (reproductive organs and function); gender is self-perception and social expectation."],["Four sex differences in pharmacokinetics?","Higher gastric pH and lower GI transit (absorption), lower weight and more body fat (distribution), higher CYP3A4 (metabolism), lower renal blood flow and GFR (excretion)."],["Relative risk of adverse drug events in women?","Twice that of men, and the events are more serious."],["Name three sex-linked adverse effect risks.","ACE inhibitor cough, QT prolongation, statin muscle side effects (also antidiabetic fractures, antipsychotic metabolic syndrome, HIV drug rash)."],["What happened with zolpidem?","Health Canada advised a 5 mg starting dose for women after findings of next-day sedation and impaired driving, attributed to slower metabolism; controversial, with underdosing risk."],["Four aspects of altered drug response in advanced age?","Physiological changes, pathophysiology, polypharmacy and complexity, susceptibility to adverse events."],["Two age changes affecting absorption?","Reduced gastric emptying rate and reduced stomach acidity."],["Rate of kidney mass loss with age, and stage 3 CKD prevalence at 70?","About 10% per decade; 30% of people."],["Why does diazepam half-life rise with age?","Decreased clearance (metabolism) and increased volume of distribution; the half-life in hours roughly matches age in years."],["Four pharmacodynamic changes with age?","More benzodiazepine sedation, greater/longer opioid analgesia, decreased heart rate response to beta blockers, more orthostatic hypotension with alpha-1 blockers (also digoxin and anticholinergic sensitivity)."],["Prescribing rule of thumb in older adults?","Start low, go slow, and monitor renal function."],["CKD stages by GFR?","1 >90, 2 60-89, 3 30-59, 4 15-29, 5 <15 mL/min."],["What does penicillin clearance track?","Creatinine clearance and GFR (it is filtered and secreted, cleared entirely in urine)."],["Five changes in severe liver disease affecting PK?","Reduced liver blood flow, shunting, fibrosis/capillarization, reduced enzyme activity, reduced albumin (plus ascites/edema)."],["How is liver disease severity graded for dosing?","Child-Turcotte-Pugh classification; dosing is imprecise and mostly guided by response."],["What fraction of adverse drug events are from DDIs?","30% (and DDIs cause 1 in 20 hospital admissions in older adults)."],["Five risk factors for adverse DDIs?","Polypharmacy, several prescribers/pharmacies, advanced age, narrow therapeutic window drugs, female sex."],["Four facts about grapefruit juice interactions?","Affects only oral drugs, works after one serving, lasts up to 3 days, destroys intestinal CYP3A4 (discovered by Bailey at LHSC)."],["Effect of erythromycin on felodipine?","Concentrations rise 2.5-fold (AUC +250%), risking hospital admission for hypotension."],["Effect of rifampin on simvastatin?","AUC falls 87% through enzyme induction, so simvastatin is less effective."],["Four risk factors for clinically relevant metabolic DDIs?","Narrow therapeutic range, elimination by one major pathway, prodrugs, a potent inhibitor or inducer on board."],["Name two potent CYP3A4 inhibitors and two inducers.","Inhibitors: ketoconazole, itraconazole, erythromycin, clarithromycin. Inducers: rifampin, carbamazepine, phenytoin, St John's wort."],["Four pharmacodynamic DDIs from the table?","K+-sparing diuretic + ACE inhibitor (hyperkalemia); warfarin + green leafy vegetables (blunted anticoagulation); TCAs/neuroleptics/antihistamines (anticholinergic delirium); MAOIs + cold medicines or cheese (hypertension)."],["What happens when antithrombotics are combined?","More than additive increase in gastrointestinal bleeding risk."]]}
,
{id:"w8-life", title:"Therapeutics Across the Lifespan", who:"Drs. Alishya Burrell & Facundo Garcia-Bournissen", y:3, mins:78,
big:"At both ends of life the body handles drugs differently: older adults accumulate drugs and sensitivity while carrying polypharmacy, and children are not small adults, because absorption, body composition and the maturation of metabolising enzymes and kidneys all change with age.",
los:["Describe how ageing changes pharmacokinetics and pharmacodynamics, and apply prescribing rules of thumb including deprescribing","Explain why children cannot be dosed as scaled-down adults, using the ontogeny of absorption, distribution, metabolism and excretion","Recognise adverse drug reactions characteristic of neonates and children and their mechanisms"],
secs:[
{t:"Polypharmacy in older adults", lo:[1], y:"H", h:`
<p class="why">Most prescribing errors in older adults are errors of accumulation: nobody decided to give ten drugs, it just happened.</p>
<p><b>Polypharmacy</b> is commonly defined as taking <span class="k">5 or more (sometimes 10 or more) medications</span>. The number alone is not the problem:</p>
<div class="cmp"><div><h5>Appropriate polypharmacy</h5><p>Each drug has a current indication, the benefit outweighs the risk for this patient, and the regimen is as simple as it can be.</p></div>
<div><h5>Problematic polypharmacy</h5><p>Drugs without a current indication, duplicates, drugs treating another drug's side effect, drugs the patient cannot manage, or a combination whose risks now outweigh benefits.</p></div></div>
<p>Factors raising adverse drug reaction risk in older adults: number of medications, number of prescribers and pharmacies, altered pharmacokinetics and pharmacodynamics, multiple comorbidities, cognitive or sensory impairment, limited dexterity, frailty and reduced physiological reserve.</p>
`},
{t:"Ageing pharmacokinetics and pharmacodynamics", lo:[1], y:"H", h:`
<p class="why">You need the physiology in order to predict which drug will accumulate, rather than memorising lists.</p>
<table class="tbl"><tr><th>Process</th><th>Change with ageing</th><th>Consequence</th></tr>
<tr><td>Absorption</td><td>Slower gastric emptying, reduced acidity, reduced splanchnic blood flow</td><td>Mostly a slower rate, not a lower extent</td></tr>
<tr><td>Distribution</td><td>↓ lean mass and total body water, ↑ body fat, ↓ serum albumin</td><td>Water-soluble drugs: higher concentrations. Fat-soluble drugs: larger Vd and longer half-life</td></tr>
<tr><td>Metabolism</td><td>↓ liver mass and blood flow; phase I oxidation most affected</td><td>Reduced first-pass metabolism and slower clearance</td></tr>
<tr><td>Excretion</td><td>↓ GFR and tubular secretion</td><td><span class="k">Accumulation of renally cleared drugs</span></td></tr></table>
<div class="warn"><b>A normal creatinine does not mean a normal GFR.</b> Muscle mass falls with age, so less creatinine is produced; estimate GFR rather than reading creatinine alone.</div>
<p><b>Pharmacodynamic changes</b>: increased sensitivity to central depressants (benzodiazepines, opioids, antipsychotics: sedation, falls, delirium), blunted baroreceptor reflexes (orthostatic hypotension), reduced beta receptor responsiveness, and greater sensitivity to anticholinergic burden.</p>
<div class="case"><b>Doris, 82.</b> Her list: ramipril, alendronate, cholecalciferol, donepezil, <b>ibuprofen TID</b>, paroxetine, Tums as needed, <b>codeine as needed</b>, metformin and sitagliptin. Things to notice: a regular NSAID with an ACE inhibitor in an older kidney; an anticholinergic-burdened antidepressant alongside a cholinesterase inhibitor (donepezil) working in the opposite direction; codeine, a prodrug needing CYP2D6; calcium carbonate taken with alendronate, which it chelates; and two glucose-lowering drugs to check against her targets.</div>
`},
{t:"Rules of thumb and deprescribing", lo:[1], y:"H", h:`
<p class="why">This is the practical algorithm for a medication review, and the one you will actually use on the ward.</p>
<ul><li><span class="k">Start low, go slow</span>, but go: undertreatment is also harm.</li>
<li>One change at a time, so you can attribute the effect.</li>
<li>Review the whole list at every visit, including over-the-counter drugs, herbals and creams.</li>
<li>Treat a new symptom as a possible adverse drug effect before adding a drug for it (the <b>prescribing cascade</b>).</li>
<li>Simplify: fewer doses per day, fewer pills, dosettes or blister packs where needed.</li></ul>
<p><b>Questions to ask about any new medication</b>: what is the indication and is it still valid? What is the treatment goal and how will I measure it? Is there a non-drug option? What is the lowest effective dose? What interactions and monitoring does it need? What is the planned stop date or review date?</p>
<p><b>Deprescribing</b> is the planned, supervised reduction or withdrawal of a drug that is no longer of benefit or may be causing harm. Prioritise drugs with no current indication, no evidence of benefit for this patient, high adverse-effect risk, or that the patient no longer wants. Taper where withdrawal effects are expected, monitor, and document the reason so the next prescriber does not simply restart it.</p>
`},
{t:"Children are not small adults", lo:[2], y:"H", h:`
<p class="why">Scaling an adult dose by weight is the classic paediatric error; maturation, not just size, sets the dose.</p>
<table class="tbl"><tr><th>Group</th><th>Age</th></tr>
<tr><td>Preterm newborn</td><td>Born before 37 weeks</td></tr>
<tr><td>Term newborn (neonate)</td><td>0 to 27 days</td></tr>
<tr><td>Infant</td><td>28 days to 23 months</td></tr>
<tr><td>Child</td><td>2 to 11 years</td></tr>
<tr><td>Adolescent</td><td>12 to 16 or 18 years</td></tr></table>
<ul><li><b>Oral absorption</b>: higher gastric pH in neonates (less acid-labile drug destroyed, less absorption of drugs needing acid), slower and irregular gastric emptying, immature biliary function.</li>
<li><b>Skin</b>: a thin stratum corneum and a <span class="k">high surface area to body weight ratio</span> mean topical drugs are absorbed far more, with systemic toxicity possible from creams.</li>
<li><b>Body composition</b>: neonates have more total body water and less fat, so water-soluble drugs have a larger Vd per kg; low albumin and competition from bilirubin raise free drug.</li>
<li><b>Formulations</b>: adult tablets cannot always be split or crushed; liquids need accurate devices; excipients (alcohol, benzyl alcohol, propylene glycol) matter at small weights; palatability determines adherence.</li></ul>
`},
{t:"Ontogeny of metabolism and excretion", lo:[2], y:"H", h:`
<p class="why">The quantitative core of paediatric dosing: the same drug can need a lower dose in a neonate and a higher one in a toddler.</p>
<ul><li><b>Phase I and II enzymes mature at different rates.</b> Neonates are <span class="k">slow metabolisers</span>; several pathways (notably glucuronidation by UGTs) are immature at birth.</li>
<li>In early childhood, <span class="k">CYP activity per kilogram can exceed adult values</span> (reported around 3 to 6 years), so clearance per kg is higher and weight-based doses are proportionally larger than an adult's.</li>
<li><b>Renal function</b>: GFR in a term newborn is very low and rises steeply over the first months, reaching adult values (corrected for size) within the first year or two, then exceeding adult clearance per kg in early childhood.</li>
<li>The practical result is a <b>U-shape</b>: low clearance in the neonate, a peak in early childhood, then a fall towards adult values after puberty.</li></ul>
<p class="small">Flag: the pharmacokinetics module gives adult enzyme activity by about 2 years and newborn GFR as roughly 40% of adult, while this module gives a term newborn GFR of 10 to 15 mL/min/m² reaching about 70 by 6 to 12 months and exceeding adult values at 2 to 6 years. The figures differ between the two sets of slides; the direction of change (immature, then supra-adult per kg, then adult) is the examinable point.</p>
<div class="box"><b>Chloramphenicol and the grey baby.</b> Chloramphenicol is cleared by glucuronidation (<b>UGT2B7</b>). Neonates cannot conjugate it, so it accumulates and causes grey baby syndrome: cardiovascular collapse, hypotension and ashen-grey skin. The archetype of an adverse reaction created purely by immature metabolism.</div>
`},
{t:"Paediatric adverse drug reactions", lo:[3], y:"H", h:`
<p class="why">These are exam staples and each one has a mechanism you can give in one line.</p>
<table class="tbl"><tr><th>Drug</th><th>Reaction in children</th><th>Mechanism</th></tr>
<tr><td>Aspirin</td><td><span class="k">Reye syndrome</span> (encephalopathy and liver failure)</td><td>Mitochondrial injury, especially after viral illness</td></tr>
<tr><td>Benzyl alcohol (excipient)</td><td><span class="k">Gasping syndrome</span></td><td>Accumulation of benzoic acid; immature conjugation</td></tr>
<tr><td>Chloramphenicol</td><td>Grey baby syndrome</td><td>Immature UGT2B7 glucuronidation</td></tr>
<tr><td>Digoxin</td><td><b>Resistance</b>: higher doses needed</td><td>Age-related differences in handling and sensitivity</td></tr>
<tr><td>Ethanol (in preparations)</td><td><span class="k">Increased</span> toxicity</td><td>Immature alcohol metabolism</td></tr>
<tr><td>Gentamicin</td><td><span class="k">Decreased</span> nephrotoxicity</td><td>Age-related renal differences (an exception worth remembering)</td></tr>
<tr><td>Sulfonamides</td><td>Kernicterus</td><td>Displace bilirubin from albumin in the neonate</td></tr>
<tr><td>Tetracyclines</td><td>Dental staining and enamel damage</td><td>Chelate calcium in developing teeth and bone</td></tr>
<tr><td>Valproate</td><td>Hepatotoxicity, worst <span class="k">under 4 years</span></td><td>Immature metabolic pathways, mitochondrial toxicity</td></tr></table>
<p>Codeine deserves its own note: it is a prodrug needing CYP2D6 to become morphine, and ultra-rapid metabolisers (including breastfeeding mothers) have caused fatal opioid toxicity in infants.</p>
`}
],
rr:["Polypharmacy = 5 or more (or 10 or more) drugs; judge appropriateness, not the count.","ADR risk in older adults: drug count, prescribers and pharmacies, altered PK/PD, comorbidities, cognitive and sensory impairment, frailty.","Ageing PK: slower absorption rate, less lean mass and water, more fat, lower albumin, less phase I metabolism, lower GFR.","A normal creatinine can hide a low GFR because muscle mass falls with age: estimate GFR.","Ageing PD: more sensitivity to CNS depressants and anticholinergics, blunted baroreflex, less beta receptor response.","Rules of thumb: start low go slow, one change at a time, review the whole list, suspect a drug before adding one, simplify.","Deprescribing: planned, supervised withdrawal of drugs without indication, benefit or patient agreement; taper, monitor and document why.","Paediatric groups: preterm, term newborn 0-27 d, infant 28 d-23 mo, child 2-11 y, adolescent 12-16/18 y.","Neonates: higher gastric pH, slower emptying, thin skin with high surface-area-to-weight ratio (topical toxicity), more body water, low albumin with bilirubin competition.","Enzyme ontogeny: neonates are slow metabolisers; CYP activity per kg peaks above adult values in early childhood; GFR rises steeply in the first year.","Chloramphenicol grey baby syndrome = immature UGT2B7 glucuronidation.","Classic paediatric ADRs: aspirin-Reye, benzyl alcohol-gasping, sulfonamide-kernicterus, tetracycline-dental staining, valproate hepatotoxicity under 4, digoxin resistance, decreased gentamicin nephrotoxicity, increased ethanol toxicity.","Codeine needs CYP2D6: ultra-rapid metabolism has killed infants."],
cards:[["Common definition of polypharmacy?","Taking 5 or more (sometimes 10 or more) medications."],["Appropriate vs problematic polypharmacy?","Appropriate: every drug has a current indication with benefit outweighing risk. Problematic: no indication, duplicates, treating a side effect, unmanageable, or risks now outweigh benefits."],["Five factors raising ADR risk in older adults?","Number of medications, several prescribers and pharmacies, altered PK/PD, multiple comorbidities, cognitive/sensory or functional impairment and frailty."],["How does ageing change absorption?","Slower gastric emptying, less acid, less splanchnic blood flow: mainly a slower rate, not a lower extent."],["How does ageing change distribution?","Less lean mass and body water, more fat, lower albumin: higher concentrations of water-soluble drugs, longer half-life for fat-soluble drugs."],["Which metabolic phase declines most with age?","Phase I oxidation (with reduced liver mass and blood flow)."],["Why can a normal serum creatinine mislead in an older adult?","Lower muscle mass means less creatinine production, so GFR can be low despite a normal creatinine."],["Four pharmacodynamic changes with ageing?","More sensitivity to CNS depressants, blunted baroreceptor reflex (orthostatic hypotension), reduced beta receptor responsiveness, greater anticholinergic sensitivity."],["Name four problems on Doris's list.","Regular ibuprofen with an ACE inhibitor, paroxetine's anticholinergic burden against donepezil, codeine (CYP2D6 prodrug), and calcium carbonate chelating alendronate."],["Five prescribing rules of thumb in older adults?","Start low and go slow, one change at a time, review the whole list including OTC and herbals, suspect a drug before adding one, simplify the regimen."],["What is a prescribing cascade?","Treating an adverse drug effect as a new disease by adding another drug."],["Define deprescribing.","Planned, supervised reduction or withdrawal of a medication that is no longer beneficial or may be causing harm."],["Which drugs are deprescribing priorities?","Those with no current indication, no benefit for this patient, high adverse-effect risk, or that the patient no longer wishes to take."],["Give the paediatric age groups.","Preterm (<37 weeks), term newborn 0-27 days, infant 28 days to 23 months, child 2-11 years, adolescent 12-16/18 years."],["Two ways neonatal gastric physiology changes oral absorption?","Higher gastric pH (less destruction of acid-labile drugs, poorer absorption of acid-dependent ones) and slower, irregular gastric emptying."],["Why are topical drugs riskier in neonates?","Thin stratum corneum plus a high surface area to body weight ratio, so systemic absorption and toxicity are much greater."],["Two distribution differences in neonates?","More total body water with less fat (larger Vd per kg for water-soluble drugs), and low albumin with bilirubin competing for binding sites (more free drug)."],["Why can't adult formulations simply be scaled down?","Tablets may not be divisible, liquids need accurate devices, excipients like benzyl alcohol or propylene glycol are toxic at small weights, and palatability drives adherence."],["Describe the U-shape of drug clearance across childhood.","Low in the neonate (immature enzymes and GFR), above adult values per kg in early childhood, then falling to adult values after puberty."],["Which enzyme fails in grey baby syndrome, and what are the features?","UGT2B7 glucuronidation of chloramphenicol; cardiovascular collapse, hypotension and ashen-grey skin."],["Aspirin in children: which reaction and why avoid it?","Reye syndrome (encephalopathy and liver failure), especially after viral illness."],["Which excipient causes gasping syndrome?","Benzyl alcohol, through accumulation of benzoic acid with immature conjugation."],["Why do sulfonamides cause kernicterus in neonates?","They displace bilirubin from albumin, allowing free bilirubin to reach the brain."],["Why are tetracyclines avoided in young children?","They chelate calcium in developing teeth and bone, causing staining and enamel damage."],["In which age group is valproate hepatotoxicity worst?","Children under 4 years."],["Two paediatric reactions that go the opposite way to expectation?","Digoxin resistance (higher doses needed) and decreased gentamicin nephrotoxicity."],["Why is codeine dangerous in infants?","It is a prodrug requiring CYP2D6 to form morphine; ultra-rapid metabolism (including in a breastfeeding mother) has caused fatal opioid toxicity."]]}
,
{id:"w8-rx4", title:"Prescribing 4: Putting it Together, Cost and Adherence", who:"Dr. Alishya Burrell", y:3, mins:60,
big:"Good prescribing is a repeatable process: define the problem, pick a personal drug you know well, check it against this patient, write it unambiguously, explain the risk in absolute numbers, consider cost, and then follow up, because about half of medication is not taken as prescribed.",
los:["Apply a stepwise prescribing process to a clinical scenario and write a complete, unambiguous prescription","Select a personal formulary (P-drugs) using safety, tolerability, effectiveness, price and simplicity","Communicate risk and benefit to patients in absolute terms and recognise the prescribing cascade","Account for cost and for the limits of evidence on newly marketed drugs","Identify candidates for deprescribing and the barriers to it","Describe barriers to and facilitators of medication adherence and the roles of the physician and pharmacist"],
secs:[
{t:"The stepwise process, extended", lo:[1], y:"H", h:`
<p class="why">This is the WHO sequence with two additions for modern practice; the scenarios in the lecture each break one step.</p>
<ol class="steps"><li>Evaluate and clearly define the patient's problem</li>
<li>Specify the therapeutic objective</li>
<li>Select the drug and regimen (consider non-drug therapy)</li>
<li>Verify suitability for this patient (comorbidities, other drugs, pregnancy, organ function)</li>
<li>Write the prescription accurately and completely</li>
<li>Give information, instructions and warnings</li>
<li><span class="k">Consider the cost</span> to the patient and the system</li>
<li><span class="k">Use computers and other tools</span> (interaction checkers, guidelines, calculators) rather than memory alone</li></ol>
<p>Then <b>evaluate and monitor</b>: set a return interval and the measure you will use.</p>
<p><b>Writing it unambiguously</b>: drug, strength, dose, route, frequency, duration or quantity, refills, and indication where it helps. <span class="k">Avoid abbreviations</span> that can be misread, write units out, and be explicit about formulations with more than one release profile (metoprolol tartrate versus metoprolol succinate is the lecture's example of a name that must be specified in full).</p>
`},
{t:"Personal drugs and the STEPS filter", lo:[2,4], y:"H", h:`
<p class="why">You cannot know 20,000 products; you can know a handful very well, which is what makes prescribing safe at speed.</p>
<p>A <b>P-drug</b> (personal drug) is a drug you have chosen in advance for a common indication, whose dose, adverse effects, interactions and monitoring you know without looking up. Build the list from guidelines, then apply <span class="k">STEPS</span>:</p>
<table class="tbl"><tr><th>STEPS</th><th>Question</th></tr>
<tr><td><b>S</b>afety</td><td>Serious harms, contraindications, monitoring burden</td></tr>
<tr><td><b>T</b>olerability</td><td>Everyday side effects that make people stop</td></tr>
<tr><td><b>E</b>ffectiveness</td><td>Benefit in patients like mine, not just in trials</td></tr>
<tr><td><b>P</b>rice</td><td>Cost to the patient and coverage</td></tr>
<tr><td><b>S</b>implicity</td><td>Once daily beats three times daily; fewer steps, better adherence</td></tr></table>
<p>Worked examples in the lecture include hydrochlorothiazide, lisinopril and metoprolol (tartrate versus succinate) compared across these five columns.</p>
<div class="warn"><b>New drugs deserve caution.</b> More than <span class="k">10% of newly marketed drugs later acquire a black box warning or are withdrawn</span>, because rare harms only appear after large numbers of people are exposed. Being new is not being better.</div>
`},
{t:"Talking about risk, and the prescribing cascade", lo:[3], y:"H", h:`
<p class="why">Relative risk persuades; absolute risk informs. Patients can only consent to what they can picture.</p>
<ul><li>Give risk as <span class="k">absolute numbers</span>: "about 1 in 15 people get a dry cough with lisinopril" rather than "cough is common". Name the rare but serious one too (angioedema) and what to do about it.</li>
<li>Say what the benefit is in the same units, over the same time, and for someone like them.</li>
<li>Agree the plan: when to expect an effect, what to do about a side effect, and a <b>sick-day plan</b> for drugs that need pausing during vomiting, diarrhoea or dehydration.</li></ul>
<div class="case"><b>The cascade, from the lecture's scenario.</b> An NSAID is started for joint pain → blood pressure rises → a calcium channel blocker is added → ankle oedema appears → a diuretic is considered. Each step is a reasonable response to the last drug's effect, and the patient ends on three drugs for one problem. The fix is to question the first drug.</div>
`},
{t:"Cost and coverage", lo:[4], y:"M", h:`
<p class="why">A prescription the patient cannot afford is not a treatment; cost is a clinical variable.</p>
<ul><li><span class="k">Cost-related underuse</span> is common: roughly two thirds of people who report not taking a medication for cost reasons do not tell their physician.</li>
<li>Ask directly about coverage and cost. Options: generics, larger tablet strengths split where appropriate, longer prescription intervals to reduce dispensing fees, therapeutic substitution within a class, public or private programme coverage and special authorisation.</li>
<li>Remember indirect costs: monitoring bloodwork, devices, travel and time off work.</li></ul>
`},
{t:"Deprescribing and its barriers", lo:[5], y:"H", h:`
<p class="why">Stopping a drug takes more work than starting one, and the obstacles are predictable.</p>
<p>Candidates: drugs with no current indication, drugs whose harms now outweigh benefits in a frail or short-horizon patient, duplicates, drugs treating another drug's effect, sedatives and anticholinergics in older adults, and drugs the patient has stopped taking anyway.</p>
<table class="tbl"><tr><th>Barrier</th><th>What it looks like</th></tr>
<tr><td><span class="k">Awareness</span></td><td>Not noticing the drug is no longer indicated, or that a symptom is a drug effect</td></tr>
<tr><td><span class="k">Inertia</span></td><td>Someone else started it; reluctance to change another prescriber's plan</td></tr>
<tr><td><span class="k">Self-efficacy</span></td><td>Not feeling confident in how to taper and monitor</td></tr>
<tr><td><span class="k">Feasibility</span></td><td>No time, no follow-up appointment, no agreement from the patient or family</td></tr></table>
<p>Practical approach: one drug at a time, taper where withdrawal is expected, tell the patient what to watch for, book the follow-up, and document the reasoning so it is not restarted by default.</p>
`},
{t:"Adherence", lo:[6], y:"H", h:`
<p class="why">About half of long-term medication is not taken as prescribed, which outweighs most differences between drugs.</p>
<p>Adherence to long-term therapy averages around <span class="k">50%</span>. Non-adherence may be <b>intentional</b> (a decision, often about side effects, beliefs or cost) or <b>unintentional</b> (forgetting, complexity, dexterity, cost of dispensing).</p>
<table class="tbl"><tr><th>Source</th><th>Barriers</th><th>Facilitators</th></tr>
<tr><td><b>Patient</b></td><td>Beliefs about the illness and the drug, fear of side effects or dependence, forgetting, cost, feeling well without it</td><td>Understanding the reason, seeing a benefit, routines and reminders, family support, involvement in the decision</td></tr>
<tr><td><b>Physician</b></td><td>Little time, one-way information, not asking about adherence, no continuity</td><td>Shared decision-making, plain language, asking non-judgementally, written plans, continuity of care</td></tr>
<tr><td><b>Drug or regimen</b></td><td>Many doses a day, many drugs, side effects, difficult formulations</td><td>Simplification, once-daily dosing, combination products, tolerable alternatives</td></tr>
<tr><td><b>System</b></td><td>Access, cost and coverage, fragmented records, pharmacy access</td><td>Coverage programmes, blister packs and dosettes, pharmacist review and follow-up, reminders</td></tr></table>
<p><b>Roles</b>: the physician diagnoses, sets the objective with the patient, prescribes and reviews; the <b>pharmacist</b> checks interactions and doses, counsels on administration and side effects, flags adherence from refill records, and can simplify packaging. Asking "how many days in the last week did you miss a dose?" surfaces far more than "are you taking your medications?".</p>
`}
],
rr:["Eight steps: define the problem, set the objective, select drug and regimen, verify suitability, write accurately, inform and warn, consider cost, use tools; then monitor.","Write drug, strength, dose, route, frequency, duration or quantity and refills; avoid abbreviations; name the exact formulation (metoprolol tartrate vs succinate).","P-drugs are a small personal formulary chosen in advance and known thoroughly.","STEPS: Safety, Tolerability, Effectiveness, Price, Simplicity.","More than 10% of newly marketed drugs later get a black box warning or are withdrawn.","Communicate risk in absolute numbers (lisinopril cough about 1 in 15; name angioedema) and agree a monitoring and sick-day plan.","Prescribing cascade: NSAID raises BP, a CCB is added, oedema follows, a diuretic is considered; question the first drug instead.","Cost-related underuse is common and usually unreported: about two thirds do not tell their physician.","Deprescribing candidates: no indication, harms outweighing benefit, duplicates, treating a drug effect, sedatives and anticholinergics.","Deprescribing barriers: awareness, inertia, self-efficacy, feasibility.","Adherence to long-term therapy averages about 50%; non-adherence is intentional or unintentional.","Barriers and facilitators sit with the patient, the physician, the drug or regimen and the system.","Pharmacists check interactions and doses, counsel, detect non-adherence from refills and simplify packaging."],
cards:[["List the eight steps of the extended prescribing process.","Define the problem, specify the therapeutic objective, select drug and regimen, verify suitability for the patient, write the prescription accurately, give information and warnings, consider cost, use computers and tools."],["What comes after the eight steps?","Evaluation and monitoring: a defined follow-up interval and outcome measure."],["Which elements must a complete prescription contain?","Drug, strength, dose, route, frequency, duration or quantity, refills, and the indication where helpful."],["Why avoid abbreviations in prescriptions?","They are easily misread and cause medication errors; write units and instructions out."],["Give an example of a drug name that must be specified fully.","Metoprolol: tartrate (immediate release) versus succinate (extended release)."],["What is a P-drug?","A personal drug chosen in advance for a common indication, whose dose, adverse effects, interactions and monitoring you know thoroughly."],["What does STEPS stand for?","Safety, Tolerability, Effectiveness, Price, Simplicity."],["What proportion of newly marketed drugs acquire a black box warning or are withdrawn?","More than 10%."],["Why is a new drug not automatically a better drug?","Rare harms only emerge after large populations are exposed, so early safety data are incomplete."],["How should risk be communicated?","In absolute numbers over a stated time for patients like this one, naming rare but serious risks."],["Frequency of cough with lisinopril, and the serious reaction to name?","About 1 in 15; angioedema."],["Give the prescribing cascade example.","NSAID for joint pain raises blood pressure, a calcium channel blocker is added, ankle oedema follows, and a diuretic is considered."],["How do you break a prescribing cascade?","Question whether the first drug is causing the new problem, and stop or change it rather than adding another drug."],["What is a sick-day plan?","Instructions on which drugs to pause during vomiting, diarrhoea or dehydration, and when to seek help."],["How often is cost-related underuse reported to the physician?","Rarely: about two thirds of patients who skip medication for cost do not tell their physician."],["Five ways to reduce medication cost?","Generics, appropriate tablet splitting, longer dispensing intervals, therapeutic substitution, coverage programmes and special authorisation."],["Name four categories of deprescribing candidate.","No current indication, harms outweighing benefits, duplicates or drugs treating another drug's effect, and sedatives or anticholinergics in older adults."],["Four barriers to deprescribing?","Awareness, inertia, self-efficacy, feasibility."],["What is the average adherence to long-term medication?","About 50%."],["Intentional vs unintentional non-adherence?","Intentional: a decision based on side effects, beliefs or cost. Unintentional: forgetting, complexity, dexterity or access problems."],["Name four patient-level barriers to adherence.","Beliefs about illness or drug, fear of side effects or dependence, forgetting, cost (also feeling well without it)."],["Name three physician-level facilitators of adherence.","Shared decision-making, plain language with written plans, asking about adherence non-judgementally with continuity of care."],["Two regimen changes that improve adherence?","Simplify to once-daily dosing and use combination products or fewer drugs."],["What does the pharmacist contribute to adherence?","Checking interactions and doses, counselling on administration and side effects, detecting non-adherence from refill records, and simplifying packaging."],["How should you ask about adherence?","Non-judgementally and specifically, e.g. how many days in the last week a dose was missed."]]}
]}
]});

// Week 5 · exam calibration (built from each lecture's objectives and summary slides, not from past papers; there is no Block 2 QBank or past exam)
Object.assign(BK.cal,{
"w5-fluids":{exam:{ask:"Likely as a short pathway question: a dehydrated patient, and which sensors and hormones respond, or the steps of RAAS in order.",know:["Sweat and breath are hypo-osmotic, so dehydration makes body fluid hyperosmotic","Osmoreceptors sense concentration; stretch receptors sense volume","ADH from the pituitary: kidney keeps water; triggered by high osmolality and low volume or BP","RAAS order: angiotensinogen (liver) → renin (JG cells) → angiotensin I → ACE (lungs) → angiotensin II → aldosterone (adrenal)","Angiotensin II targets: adrenal, kidney, arterioles, brain (ADH, thirst)","ANP/BNP respond to cardiac stretch and cause natriuresis, diuresis and vasodilation"],recog:["Renin triggers: low renal perfusion, low serum Na+, high urine Na+","Coffee and alcohol block water reabsorption","The kidney prevents further loss but cannot replace volume"],skip:"Receptor subtypes and molecular signalling of each hormone."}},
"w5-bp":{exam:{ask:"Likely as a calculation (MAP from a BP reading) or a prediction: what happens to MAP when HR, SV or TPR changes, or when sympathetic firing rises or falls.",know:["MAP = DP + 1/3 (SP − DP); 120/80 gives 93 mmHg","MAP = CO × TPR; CO = HR × SV","Largest pressure drop across the arterioles (resistance vessels); veins hold ~70% of blood","Baroreceptors in the aortic arch and carotid sinus adjust HR and TPR","Sympathetic tone ~1 AP/s; more firing constricts (↑MAP), less dilates (↓MAP)","Epinephrine: α constricts, β2 dilates muscle, heart and liver vessels; angiotensin II is the most potent constrictor"],recog:["Heart and Stroke categories: 120/80 low, 121-134/80-84 medium, 135+/85+ high","Symptoms of low vs high BP","Vasopressin made in the hypothalamus; ANF dilates"],skip:"Detailed cardiac cycle mechanics."}},
"w5-systems":{exam:{ask:"Likely as anatomy-physiology links: name a vessel layer, trace lymph or portal blood, or explain why glomerular filtration happens.",know:["Intima (endothelium), media (circular smooth muscle, thicker in arteries), externa (connective tissue)","Coronary circulation ~5% of CO; drains via coronary sinus to the right atrium; occlusion causes MI","Lymph returns leaked protein to keep oncotic pressure; blockage causes edema","Thoracic duct drains 3/4 of the body to the left subclavian/internal jugular junction","All gut venous blood goes through the portal system to the liver","Afferent arteriole wider than efferent; 1% of filtrate becomes urine; RBCs live 100-120 days, removed in red pulp"],recog:["Liver functions list","Pulmonary circuit order","Endocrine glands richly vascular"],skip:"Fine histology of each organ."}},
"w5-nervous":{exam:{ask:"Likely as pathway tracing (sympathetic route to a target, where it synapses) or a referred pain question (which dermatomes for which organ; above or below the pelvic pain line).",know:["Spinal nerve: dorsal root sensory (DRG), ventral root motor; dorsal vs ventral rami","Sympathetic T1-L2/3, short pre / long post; white rami only T1-L2/3, grey at all levels","Four sympathetic pathways; abdominopelvic splanchnics pass the chain without synapsing","Parasympathetic CN III, VII, IX, X and S2-S4; long pre / short post; none in spinal nerves","Visceral pain travels back along the sympathetic path and is referred to matching dermatomes (kidney T10-L1)","Pelvic pain line: above → sympathetic T11/12-L2; below → parasympathetic S2-S4"],recog:["Four head parasympathetic ganglia","Stellate ganglion","Reflex arc bypasses the brain"],skip:"Individual cranial nerve nuclei and detailed plexus anatomy."}},
"w5-injury":{exam:{ask:"Likely as matching (adaptation to example), compare-contrast (necrosis vs apoptosis; regeneration vs repair) and a short sequence (atherosclerosis or scar formation).",know:["Stress → adaptation; injury reversible or irreversible → necrosis or apoptosis","Hypertrophy, hyperplasia, atrophy, metaplasia with the slide examples","Necrosis: membrane loss, leakage, inflammation; apoptosis: programmed, no inflammation","5 Rs: recognition, recruitment, removal, regulation, resolution; rubor, calor, dolor, tumor, functio laesa","Regeneration needs dividing cells and intact scaffold; permanent cells (cardiac myocytes, neurons) scar","Scar: angiogenesis → granulation tissue → remodelling","Atherosclerosis: endothelial dysfunction (hemodynamics, cholesterol) → foam cells → fatty streak → atheroma → MI, stroke, aneurysm, PVD"],recog:["Warburg effect and FDG-PET","Causes of cell injury list","Factors impairing repair","Hypertension complications"],skip:"Molecular detail of apoptosis pathways and cell cycle proteins."}},
"w5-phe":{exam:{ask:"Likely as a case (a well adult like Lincoln): which risk factors, which screening tests, and what to do with a given 10-year risk or glucose/A1C value.",know:["PHE replaces the annual physical: targeted screening by risk factors","Pathway: ABCs → history (RFs, ROS) → BMI and vitals → differential → targeted tests","Lipids: men ≥40, women ≥50/postmenopausal; non-fasting; every 5 years; Framingham","10-year risk <10% lifestyle; 10-19% moderate statin; ≥20% high-potency statin ± ASA","Diabetes: screen every 3 y from 40; diabetes FPG ≥7.0 or A1C ≥6.5%; prediabetes 6.1-6.9 / 6.0-6.4%","Smoking 5 As; sedentary lifestyle is always a risk factor","Lincoln: CBC, creatinine, lipids, HbA1c; no routine TSH or imaging"],recog:["Poverty and substance screening questions","No CK/ALT or lipid monitoring on statins","Micro- vs macrovascular complications"],skip:"Statin pharmacology and cancer screening (week 6)."}},
"w5-anxiety":{exam:{ask:"Likely as a case: build a 4 Ps formulation, pick the right screening tool, interpret a PHQ-9 or GAD-7 score, or decide if stress is normal or a disorder.",know:["4 Ps (predisposing, precipitating, perpetuating, protective) × bio, social, psych","Mental health screen contents, including risk to self and others","PHQ-9 depression 0-27; GAD-7 anxiety 0-21; both past 2 weeks","Severity table: PHQ-9 5-9 mild, 10-14 moderate, 15-19 mod-severe, 20+ severe","CAGE ≥2 high suspicion; AUDIT 20+ addiction likely; DAST-10 for drugs","MDD 2 weeks; anxiety disorder usually 6 months; judge by duration, distress, interference"],recog:["Four symptom spheres and the anxiety vs depression clusters","7 anxiety disorders defined by their cognitions","Hammock hypothesis"],skip:"Full psychiatric assessment and DSM criteria for each disorder."}},
"w5-sdoh":{exam:{ask:"Likely as definitions (SDH, inequality vs inequity, horizontal vs vertical equity) or a short answer on how the health system widens gaps.",know:["SDH: conditions in which people are born, grow, work, live and age, and the forces shaping them","Health care contributes a minority (~20%) of health; socioeconomic factors ~40%","Inequity = unfair, avoidable inequality","Horizontal equity: equal treatment of equals; vertical: unequal treatment of unequals","Poorest Canadians: less screening, fewer specialists, longer waits, more emergency admissions, more avoidable deaths"],recog:["11-year healthy life expectancy gap by income","COVID-19 as an inequality virus","Seven points of inequality on the patient pathway","Amenable mortality gap persisted in Ontario"],skip:"Exact study figures beyond the headline gaps."}},
"w5-prevention":{exam:{ask:"Likely as a short answer on screening principles (why/who/how/when, consequences, cost-effectiveness quadrant) or applying the poverty tool to a patient.",know:["Screening definition: simple tests, apparently healthy population, before symptoms","Overcome barriers: discuss at every encounter; bring screening to people","Sequential screening (Whooley then EPDS/PHQ-9)","Cost-effectiveness plane: cheaper and better = clear winner; dearer and worse = reject","Poverty tool: screen everyone (sens 98%, spec 40%), treat poverty as a risk factor, intervene (taxes, benefits)"],recog:["High-risk groups for poverty","Benefits by group (OAS/GIS, CCB, NIHB, ODSP, DTC)","Hypertension Canada 'What's your number?'"],skip:"Exact benefit dollar amounts and modelling methods."}},
"w5-labmed":{exam:{ask:"Likely as calculations from a 2×2 table (sensitivity, specificity, PPV, NPV), the effect of prevalence or cut-off, and definitions (accuracy, precision, reference interval, screening test).",know:["Pre-analytical errors >66% of lab errors; examples","Tubes: EDTA lavender for CBC (not Ca/Mg); citrate first; fluoride for glucose","Accuracy vs precision","Sensitivity, specificity, PPV, NPV formulas","PPV falls with prevalence (16% at 1% vs 89% at 30% for a 95/95 test)","Lower cut-off: sensitivity ↑, specificity ↓; screen sensitive, diagnose specific","Reference interval = central 95% of healthy; 5% of healthy outside; ≥120 per partition"],recog:["ROC curve and AUC (troponin I best)","Order of draw","Populations poorly served by RIs","Uses of lab tests"],skip:"Statistical methods for building RIs."}},
"w5-wisely":{exam:{ask:"Likely as a short answer: what Choosing Wisely is, harms of unnecessary testing, or how to implement it in an institution.",know:["Patient-centred, multidisciplinary; prevent harm and steward resources; not rationing","Overuse (not indicated, too frequent) vs underuse","PPV falls with pretest probability","Cascades from incidental findings cause harm","Routine inpatient bloodwork causes hospital-acquired anemia; cutting it is safe","Six principles: clinician-led, patient-focused, multi-professional, evidence-based, openness, executive-supported"],recog:["CIHI examples of unnecessary care","Drivers of overuse by system, lab, physician, patient","Toolkit names"],skip:"Exact dollar figures."}},
"w5-results":{exam:{ask:"Likely as true/false or short scenario on consent (essentials, capacity) and confidentiality (who can be told), or naming the ABCDE steps.",know:["Valid consent: capacity, informed (including special risks), voluntary; a signed form is not essential","No fixed age of consent in Ontario; capacity decides","Results shared only with the patient's consent","ABCDE: Advance preparation, Build environment, Communicate, Deal with reactions, Encourage emotions"],recog:["Home BP 135/85 threshold","Framingham to explain risk"],skip:"Legal statutes and forms."}},
"w5-labresults":{exam:{ask:"Likely as a discordant-result scenario: which phase and which error, and what to do next.",know:["Error share: pre-analytical 60-70%, analytical 5-15%, post-analytical 15-25%","Seven steps: define problem → check pre-, analytical, post-analytical → consult lab → retest wisely → result may be real","Pre-analytical: misidentification, infusion-arm draw, hemolysis, clotting, delays","Analytical interference: hemolysis, lipemia, icterus, heterophilic antibodies","Diabetes Canada: FPG ≥7.0, OGTT ≥11.1, A1C ≥6.5%","Never diagnose from a single test"],recog:["Brain-to-brain loop steps","70% of decisions involve the lab","Minimum retesting intervals"],skip:"Accreditation body details."}}
});

// Week 6 · exam calibration (built from each lecture's objectives and summary slides, not from past papers)
Object.assign(BK.cal,{
"w6-pathway":{exam:{ask:"A breast-mass vignette: which history or exam finding raises concern for malignancy, which benign lesion fits (cyst, fibrocystic change, abscess, fibroadenoma, fat necrosis), or which item is a cancer emergency.",know:["Pathway order: stable/ABCs → history → exam → investigations","Breast history and exam headings (where, what, nodes, other breast)","VITAMIN C & D and the four filters (age/sex, common vs zebra, danger, treatable)","Features of cyst, fibrocystic change, abscess, fibroadenoma","Clues favouring malignancy: enlarging, painless, firm, irregular, fixed, no cyclic change, family history","B symptoms and the cancer emergencies list"],recog:["Peau d'orange / inflammatory cancer as urgent","Gynecomastia in males","~1/3 of cancer deaths from 5 lifestyle risks"],skip:"The individual paraneoplastic syndromes (marked FYI on the slides)."}},
"w6-lumps":{exam:{ask:"Which word to use with a patient for a lump, or which descriptor framework to apply to a lesion.",know:["Tumor = Latin for swelling; patients hear cancer","Neutral words: lump, mass, swelling, lesion","Size, shape, surface/borders, colour, consistency"],recog:["Mass may be cyst, abscess, blood or fluid"],skip:"Nothing beyond the framework; the class cases (hemangioma, breast cancer) are for discussion."}},
"w6-diag2":{exam:{ask:"Choose the first imaging test or the right biopsy for a given patient, or spot the test that breaks Choosing Wisely (e.g. CT for a palpable lump).",know:["Screening vs diagnostic imaging","Ultrasound first for a palpable lump and in women under 30","Roles of mammography, MRI (high-risk screening, local staging), CT (staging after biopsy only)","High-risk criteria (carrier, FDR of carrier, ≥25% lifetime, chest RT <30 and ≥8 y ago)","FNAB vs core: cells vs tissue, ≤22 G vs ≥21 G, alcohol vs formalin; core for breast cancer, FNA for neck or very ill","Choosing Wisely: least invasive first, only tests that change management"],recog:["Approximate doses: mammogram 0.4 mSv, chest CT 7 mSv, PET/CT 25 mSv","Contrast risks: allergic-like, contrast-associated AKI, extravasation","ALARA, Image Gently"],skip:"Exact background-equivalent times for every exam and the EPA exposure pie."}},
"w6-neoplasia":{exam:{ask:"Name a tumour from its cell of origin, place a lesion on the dysplasia → CIS → invasive ladder, separate grade from stage, or choose the route of spread.",know:["Carcinoma (squamous, adeno), sarcoma, lymphoma/leukemia, melanoma","Dysplasia cannot spread until the basement membrane is breached; CIS = high-grade dysplasia","Spread/invasion is the one benign-vs-malignant criterion","Grade = differentiation; stage = extent (exam + imaging + pathology)","Five reasons to stage","Colon to lung = hematogenous"],recog:["WHO definition of cancer","Lay phrasing: carcinoma = a growth that can spread; mass ≠ always cancer"],skip:"Names and sites of the patient resource websites."}},
"w6-macro":{exam:{ask:"Match a virus or microbe to its cancer, name a hallmark from a mechanism, classify a gene as oncogene or tumour suppressor, or pick local vs systemic therapy.",know:["1 in 2 develop, 1 in 4 die; Canada top-5 incidence and mortality","High-income: higher incidence, lower mortality; stomach, liver, cervix matter globally","Three carcinogen types and the virus/microbe table","Six hallmarks with mechanisms (p53, telomerase, angiogenic switch, seed and soil)","Proto-oncogene one hit (Ras, myc, HER2, EGFR) vs tumour suppressor two hits (p53, Rb, PTEN, BRCA)","Local (surgery, ablation, radiation) vs systemic (chemo, endocrine, targeted, immunotherapy)"],recog:["Initiation, promotion, transformation, progression","Breast ER+ vs ER− precursor pathways; HPV → precancer ≥10 y","CML t(9;22) BCR-ABL1 → imatinib; PD-1/PD-L1 checkpoint inhibitors","2011 emerging and enabling hallmarks"],skip:"Exact case and death counts for a given year and Ontario spending figures."}},
"w6-genetics":{exam:{ask:"A pedigree or family history: identify red flags, choose who to test first, interpret a report line (pathogenic vs VUS), or decide on surveillance and disclosure.",know:["Sporadic vs familial vs hereditary (~10%)","Proto-oncogene gain of function one allele vs tumour suppressor loss of function two alleles; Knudson two-hit","BRCA1 chr 17, BRCA2 chr 13, AD, DNA double-strand break repair; breast ~70%, ovarian 44% vs 17%","Five red flags incl. breast <50, ovarian <60, Ashkenazi 1 in 40","ACMG five classes; VUS doesn't change management","Test affected relative first; avoid testing minors for adult-onset (except FAP)","Patient decides who is told; family letter"],recog:["BRCA surveillance: mammogram + MRI from 30; RRSO by 35/40; men PSA + DRE from 45","Frameshift vs missense in HGVS notation","Penetrance definition"],skip:"Exact percentages for prostate, pancreatic and melanoma risk, and the testing technology resolution limits."}},
"w6-screen":{exam:{ask:"Build a screening plan for a patient of given age, sex, anatomy and risk, or choose the next step after a screening result (abnormal FIT, HPV 16 positive).",know:["Screening principles (Wilson and Jungner) and harms incl. overdiagnosis","Breast: mammogram q2y 40–74; high risk yearly mammogram ± MRI 30–69 and criteria","CRC: FIT q2y 45–74; abnormal → colonoscopy within 8 weeks; increased risk → colonoscopy at 40 or 10 y earlier; symptoms → no FIT","Cervical: HPV test from 25, q5y (q3y immunocompromised); 16/18/45 → colposcopy; stop at 65–69 if negative","Prostate: no routine PSA; shared decision from 40 if increased risk; avoid >70 or <15 y life expectancy"],recog:["200 mammograms → 18 recalls, 1 cancer","ERSPC 1000 men: 178 false positives, 33 overdiagnosed, 1 death averted","Risk ratios: FDR 2.53, Black men 1.63","Equity gaps in breast cancer outcomes"],skip:"Exact cytology category abbreviations and the per-1000 numbers for each decade beyond the headline."}},
"w6-pathrep":{exam:{ask:"What belongs on a requisition, rank or interpret an uncertainty phrase, list when to call the pathologist, or explain stage, grade, margins or treatment intent to a patient.",know:["Clinical Information: clinical/imaging info, reason, differential, pitfalls, ancillary tests, prior cancer","Read Diagnosis + Comment/synoptic","Certainty ladder positive → suspicious → atypia cannot exclude → atypia favour reactive → negative","Five triggers for direct communication","TNM; breast 5-year OS by stage I 100, II 93, III 72, IV 22","Neoadjuvant/adjuvant curative vs palliative not curative","Lay language: high grade = aggressive, fast growing; 'spread' not 'metastasized'"],recog:["Cautionary tale: lung vs metastatic cervical SCC","ER/PR/HER2 as molecular pathology; small triple-negative or HER2+ still risky","Positive or close margin → re-excision and/or radiation"],skip:"Requisition form field layout and timing boxes."}}
});

// Week 7 · exam calibration (built from each lecture's objectives and summary slides, not from past papers)
Object.assign(BK.cal,{
"w7-aging":{exam:{ask:"Given a finding in an older adult, decide whether it is normal aging, usual aging or disease using Strehler's five criteria, and explain how age changes raise fall risk.",know:["Strehler's 5 criteria: cumulative, progressive, universal, intrinsic, deleterious","Normal vs not: presbycusis, osteopenia, diastolic dysfunction, nocturia normal; hypertension, osteoporosis, incontinence, COPD, neuropathy, macular degeneration not","Homeostenosis = shrinking functional reserve","Life span (maximum, 122 y) vs life expectancy (average)","Healthy aging behaviours incl. BMI 24–30 in later life and 150 min/week exercise","How ageism leads to under-reporting and under-treatment"],recog:["Centenarian facts: 5:1 female, genetics matter after mid-80s","Children:older adults 4:1 → 1:1 → 1:2 by 2050","Growth hormone and caloric restriction don't help humans"],skip:"Exact centenarian survival percentages and the offspring mortality figures."}},
"w7-cga":{exam:{ask:"What a geriatric history adds beyond the usual history: the 5Ms, social vs functional history, BADLs/IADLs, the parts of a medication history and the geriatric review of systems.",know:["5Ms: Mind, Mobility, Medications, Multicomplexity, Matters most","Social = who helps; functional = what they need help with","BADLs (DEATH) and IADLs (SHAFT); ask about change from baseline","Medication history: adherence, Rx/OTC, immunizations, allergy vs intolerance, coverage (ODB under 25, over 65, LTC, home care)","When to get collateral history","Geriatric ROS items patients don't volunteer: incontinence, nocturia, sexual dysfunction"],recog:["Hearing loss over 75: 48% men, 37% women","Living alone → nursing home; stairs → longer stay","CGA template: orthostatics 0/1/3 min, CFS 1–9, TUG, MOTYB then CAM","Pill-count adherence arithmetic"],skip:"The full layout of the CGA template form."}},
"w7-mood":{exam:{ask:"Risk factors for late-life depression and suicide, which screening tool fits which patient (PHQ-9, GDS, Cornell), and how depression presents differently in older adults.",know:["Bereavement is the strongest precipitant; nursing home move in first year","Depressogenic drugs: beta blockers, CCBs, steroids, benzodiazepines, digitalis, interferon","Suicide risk factors: older white male, alone, prior attempt, alcohol, pain, illness, recent loss","GDS: self-rated yes/no, for those without significant dementia; GDS-15 cut-off 6","Cornell: 19 items, caregiver + patient, for dementia","Atypical presentation: cognitive and somatic complaints, no sadness, functional decline"],recog:["Erikson late adulthood: integrity vs despair","PHQ-9 cut-off 10 (88/88); GDS-30 bands 0–9/10–19/20–30","Comorbidity rates: heart disease 20–25%, stroke 20–25%, PD 15–20%, AD 10–15%","40% with depression + cognitive impairment develop dementia in 3–5 years; 50% pseudodementia → dementia in 5 years"],skip:"BASDEC, CES-D, GMSS, DMAS, CIE (slides say for reference only) and the genetics (5-HTTLPR)."}},
"w7-cogtest":{exam:{ask:"Choose the right cognitive screen for a patient and score a completed MoCA correctly, item by item.",know:["MMSE /30, <24, insensitive to MCI","MoCA /30, ≥26 normal, +1 if ≤12 years education, tests executive and language","Mini-Cog: 3-word recall + clock; 0 = abnormal, 3 = normal, 1–2 → clock","RUDAS: least cultural and language bias","MoCA scoring rules: serial 7s judged independently, letter tap ≤1 error, fluency ≥11, recall uncued only, exact orientation"],recog:["MoCA section points (5/3/6/3/2/5/6)","Cued recall: retrieval vs encoding","MMSE section points"],skip:"Test copyright histories and version numbers."}},
"w7-cogdecline":{exam:{ask:"Place a patient on the spectrum (normal aging, MCI, dementia) using subjective, objective and functional change, rule out mimics with labs and BRAIN imaging criteria, and outline management including Choosing Wisely.",know:["Three questions: subjective, objective, function","MCI 10%/year to dementia; >50% stable or revert; no drugs","DSM-5 dementia criteria (not only in delirium)","CCCD labs: CBC, TSH, electrolytes, calcium, glucose, B12","Imaging indications: bleeding risk, <60, rapid decline, <2 years, cancer, focal signs, stroke risk, NPH","BPSD: triggers first, DICE; antipsychotics last","Choosing Wisely 5 (bacteriuria, benzodiazepines, feeding tubes, antipsychotics, A1c <7.5%)"],recog:["Lancet 2024: 14 factors, 45%, hearing loss and LDL 7%","Mimickers: drugs (anticholinergics), B12, thyroid, liver","Cholinesterase inhibitors and NMDA antagonists","Wandering measures; LTC wait 2–3 years"],skip:"Specific dementia subtypes and drug details (Principles of Medicine II)."}},
"w7-delirium":{exam:{ask:"Define delirium and separate it from dementia, list its risk factors and triggers, name the screening tool, and list its adverse outcomes and non-drug management.",know:["DSM-5: acute, fluctuating disturbance of attention and awareness + another cognitive change, due to a medical cause","Hyperactive ~25%; hypoactive under-recognized","Risk factors: cognitive impairment, comorbidity, >75, male, LTC, sensory loss, prior delirium/depression, alcohol","4-AT: <2 min, no training","Outcomes: death, institutionalization, dementia; may last up to 12 months","Non-drug measures; drugs not evidence based"],recog:["Prevalence 30% medical, 10–50% surgical, 70% ICU","DIMES and 3Ps triggers; MI presenting as delirium","MOTYB then CAM on the CGA"],skip:"Drug treatment of delirium (later courses)."}},
"w7-frailty":{exam:{ask:"Define frailty and distinguish it from comorbidity, disability and aging; list its features, outcomes and prevention; recognize atypical presentations; and approach a fall as multifactorial.",know:["Frailty definition (low reserve and resistance to stressors)","Comorbidity = ≥2 conditions","Symptoms and signs incl. gait speed <1 m/s, sarcopenia","Clinical Frailty Scale screens and grades","Outcomes: falls, hospitalization, dependency, death, poor surgery outcomes","Geriatric syndromes as atypical presentation","Falls: 30–40% >65, 50% >80; intrinsic vs extrinsic; never 'mechanical fall'"],recog:["Frailty risk factors","Atypical MI, AF, hyperthyroidism, appendicitis","Falls 5th leading cause of death >65; $2 billion/yr","WHO fall definition"],skip:"The atypical presentation table in detail (notes say not to memorize) and frailty mechanisms."}},
"w7-teams":{exam:{ask:"Match a problem in an older adult to the right team member and community resource, with access route and cost.",know:["OT: function, home and driving safety","PT: falls, gait aid","Pharmacist: indication, renal dosing, interactions, adherence aids","Dietitian: nutrition, protein; SLP: word-finding and swallowing","Social worker: caregiver burden, planning, levels of care","Home Care (Ontario Health atHome): referral by anyone, OHIP-funded services, LTC applications"],recog:["Retirement home private pay vs LTC subsidized","Alzheimer Society First Link mostly free","Parkwood DriveAble (cost, geography)","Day programs: Windsor $10–20/day; London via Home Care"],skip:"Local program contact details and geography."}},
"w7-neuro":{exam:{ask:"Use UMN vs LMN signs and the pattern of weakness to localize a lesion, then use the time course to build a differential in a short case.",know:["UMN vs LMN signs table","Patterns of weakness → site (hemi+face brain, hemi no face cord, quadriparesis cervical cord, eyes+swallowing NMJ, proximal muscle)","Cord ends at L1; above UMN, below LMN","Lobe functions; language in dominant (left) hemisphere","Time course → cause (hyperacute stroke, subacute tumour/inflammation/infection, chronic degenerative)","Four-step approach: describe, localize, DDx, investigate"],recog:["Motor pathway crosses in brainstem","Dorsal column vs spinothalamic crossing","Optic chiasm crossing","Cerebellum and basal ganglia lesions cause no weakness"],skip:"Detailed tract anatomy (slides mark sensory tracts 'nice to know')."}}
});

// Week 8 · exam calibration (built from each lecture's stated objectives, summary slides and the 2024 Prescribing 4 answer key; no past papers)
Object.assign(BK.cal,{
"w8-intro":{exam:{ask:"Define the vocabulary of pharmacology (drug, pharmacology, pharmacodynamics, pharmacokinetics, pharmacotherapeutics, toxicology), tell generic from trade from chemical names, and read a prescription's abbreviations.",know:["Pharmacodynamics = what the drug does to the body; pharmacokinetics = what the body does to the drug","Drug, agonist, antagonist, ligand, receptor, target","Generic (non-proprietary, lower case) vs trade/brand (proprietary, capitalised) vs chemical name","Common abbreviations: po, IV, IM, SC, prn, bid, tid, qid, qhs, stat, ac/pc","Why prescribing error matters: medication error is a leading avoidable harm"],recog:["Phases of drug development in outline","Error frequency figures quoted in the slides (2 to 514 errors per 1000 items; 8.9%; 23 to 92% depending on definition)","Where a drug's monograph and interaction checkers live"],skip:"Regulatory history and the detail of patent and naming law."}},
"w8-rx1":{exam:{ask:"Apply the WHO 6-step model to a short case: state the problem, agree an objective, choose a standard treatment, check it suits this patient, then write, inform and monitor.",know:["The six steps in order, and that step 4 is writing the prescription accurately","Step 1 is a problem, not a drug request; treat the diagnosis you can defend","Objectives are set with the patient and must be measurable","Checking suitability: comorbidity, other drugs, pregnancy, renal and hepatic function, allergy","Information and warnings are part of the prescription, not an extra","Monitoring: what measure, what interval, and when to stop"],recog:["Non-drug therapy as a legitimate step 3 answer","Examples of safe, effective, suitable and economical as the four criteria","The place of guidelines and a personal formulary"],skip:"Local formulary and billing detail."}},
"w8-pd":{exam:{ask:"Read any dose-response curve: identify potency, efficacy and affinity, predict the shift caused by a competitive or non-competitive antagonist, classify an agonist as full, partial or inverse, and calculate or compare a therapeutic index.",know:["Receptor occupancy and the hyperbolic to sigmoid (log) dose-response curve","EC50 = potency; Emax = efficacy; Kd = affinity (lower Kd = higher affinity)","Quantal curves: ED50, TD50, LD50; therapeutic index = TD50/ED50; therapeutic window","Full vs partial vs inverse agonist, and why a partial agonist acts as an antagonist when a full agonist is present","Competitive (surmountable) antagonist shifts EC50 right, Emax unchanged; non-competitive lowers Emax","The four receptor families and their time scales: ligand-gated ion channels (milliseconds), GPCRs (seconds), enzyme-linked/kinase (seconds to minutes per the notes), nuclear receptors (hours)","Desensitization, down-regulation, tolerance and tachyphylaxis"],recog:["Spare receptors and why occupancy and response curves can differ","Constitutive activity and the two-state receptor model","The three dosing cases (metoprolol 50 mg, metformin 1350 mg, warfarin 5.0 and 3.5 mg) as curve-reading exercises"],skip:"Full signal transduction cascades (covered in cell biology) and exact Kd values."}},
"w8-pk":{exam:{ask:"Follow a drug through ADME: predict bioavailability from the route and first-pass metabolism, explain what changes absorption and distribution, name the phase I and II reactions and the CYPs involved, and distinguish first-order from zero-order elimination.",know:["ADME and the definition of bioavailability (F); IV F = 100%","First-pass metabolism and which routes avoid it (IV, sublingual, rectal in part, transdermal, inhaled)","Determinants of absorption: surface area, blood flow, pH and ionisation (weak acids and bases), lipid solubility, formulation, food, transporters","Distribution: protein binding (albumin, alpha-1 acid glycoprotein), tissue binding, barriers (blood-brain, placenta), Vd","Phase I (oxidation, reduction, hydrolysis; mostly CYPs) makes a drug more polar; phase II (glucuronidation, sulfation, acetylation, glutathione, methylation) conjugates","CYP3A4 handles the largest share of drugs; inducers and inhibitors and their consequences","Prodrugs need metabolism to become active","First-order (constant fraction, half-life defined) vs zero-order (constant amount, saturated; ethanol, phenytoin, high-dose aspirin)","Renal excretion: filtration, secretion, reabsorption; urine pH and ion trapping; biliary excretion and enterohepatic recycling"],recog:["Routes table with a worked advantage and disadvantage each","Specific transporters (P-glycoprotein, OATs, OCTs)","The Brianna case as a route-selection exercise"],skip:"Memorising every CYP substrate list and exact enzyme kinetics equations."}},
"w8-clinpk":{exam:{ask:"Use clearance, volume of distribution and half-life quantitatively: read a concentration-time curve, calculate a loading dose, say how long steady state takes, and decide which drugs need monitoring.",know:["Why plasma total concentration is measured and when it correlates with effect","Curve landmarks: Cmax, Tmax, MEC, toxic concentration, onset, duration, therapeutic range","Clearance definition and dosing rate = target concentration × clearance","Vd = amount in body / plasma concentration; small vs large Vd and what each implies","t½ = 0.693 × Vd / CL; independent of dose; 5 half-lives ≈ 97% eliminated","Steady state in 3 to 5 half-lives (the notes say about 5), independent of dose; dose sets the plateau height","Loading dose = target concentration × Vd; maintenance keeps peak below toxic and trough above MEC","Narrow (heparin, warfarin, digoxin, phenytoin) vs wide (aspirin, penicillin) therapeutic range and what each means for monitoring"],recog:["Amiodarone's 60-day half-life and the 180 to 300 days to steady state without loading","Ways to flatten peak-trough swings: infusion, depot, shorter interval","The McGavin heparin and aspirin case"],skip:"Compartmental modelling mathematics and the arithmetic of area under the curve."}},
"w8-rx2":{exam:{ask:"Classify an adverse drug reaction (Type A or B, on-target or off-target), name its cause category, and work out the mechanism of a given drug interaction and whether it causes toxicity or treatment failure.",know:["ADR, side effect and adverse drug event as terms","Four cause categories: physician-, patient-, pharmacological- and drug-related, with examples","Type A: 85 to 90%, known pharmacology, predictable, dose-dependent; Type B: unpredictable, often immune","Type B subtypes: hypersensitivity (Type I IgE true allergy, document it; II to IV delayed), pseudoallergic, idiosyncratic","On-target (warfarin bleeding) vs off-target (beta blocker bronchoconstriction); margin of safety","PK interactions: absorption (pH, motility, chelation), elimination (inhibition, induction, transporters, organ failure)","PD interactions: additive, synergistic, antagonistic, each with an example","Grapefruit (CYP inhibitor) and St John's wort (CYP3A4 inducer)","Risk factors: polypharmacy, narrow therapeutic range, prodrugs, potent perpetrators, similar mechanisms, comorbidity"],recog:["Beneficial interaction: ritonavir boosting nirmatrelvir","Primaquine haemolysis as the idiosyncratic example","NDMA contamination recalls","The Paracelsus dose-poison quotation"],skip:"Phases of drug development and the Canada Vigilance reporting programme, which appear in the objectives but not in the provided materials."}},
"w8-rx3":{exam:{ask:"Given a patient's genotype, race, sex, age or organ function, predict the direction of the change in drug response and name the mechanism as pharmacokinetic or pharmacodynamic.",know:["Six causes of variability and the PK/PD split","Warfarin: 16-fold dose range, narrow window, INR 2 to 3 times normal; S-warfarin active; VKORC1 (PD) and CYP2C9*2/*3 (PK, up to 18%)","Race as an imprecise proxy: warfarin dose order, tacrolimus (CYP3A5), rosuvastatin in Asian patients (40 mg contraindicated)","Race-based prescribing: ACE inhibitor monotherapy caution in Black Canadians; BiDil","Female PK differences and the 2x adverse event risk; zolpidem 5 mg","Ageing PK table, kidney mass 10% per decade, 30% with stage 3 CKD at 70, diazepam half-life ≈ age in hours","Ageing PD changes and start low go slow","CKD stages by GFR; penicillin clearance proportional to creatinine clearance","Liver disease mechanisms and Child-Turcotte-Pugh","DDIs cause 30% of ADEs and 1 in 20 elderly admissions; four metabolic DDI risk factors"],recog:["Grapefruit juice facts: oral only, one serving, 3 days, intestinal CYP3A4","Felodipine + erythromycin AUC +250%; simvastatin + rifampin AUC −87%","Named potent CYP3A4 inhibitors and inducers","Antithrombotic combinations are more than additive"],skip:"Genome-wide variant counts and the full pharmacogene tables."}},
"w8-life":{exam:{ask:"Adjust therapy at both ends of life: predict the PK and PD changes of ageing and of childhood maturation, spot problematic polypharmacy, and name the mechanism of a classic paediatric adverse reaction.",know:["Polypharmacy definition and appropriate vs problematic","Ageing PK (absorption rate, body composition, albumin, phase I, GFR) and PD (CNS depressants, baroreflex, anticholinergics)","A normal creatinine can hide a low GFR","Rules of thumb and the definition and priorities of deprescribing","Paediatric age groups and why children are not small adults (gastric pH, skin surface area to weight, body water, albumin and bilirubin, formulations)","Ontogeny: neonates are slow metabolisers, CYP activity per kg exceeds adult in early childhood, GFR rises steeply in the first year","Classic ADRs and mechanisms: aspirin-Reye, benzyl alcohol-gasping, chloramphenicol-grey baby (UGT2B7), sulfonamide-kernicterus, tetracycline-dental staining, valproate under 4, digoxin resistance, decreased gentamicin nephrotoxicity, increased ethanol toxicity","Codeine as a CYP2D6 prodrug and infant deaths"],recog:["The Kearns and CYP ontogeny figures","Doris's medication list as a review exercise","Exact GFR figures, which differ between the pharmacokinetics and lifespan slide sets"],skip:"Reconciling the two slide sets' exact maturation numbers; know the direction of change."}},
"w8-rx4":{exam:{ask:"Write a complete prescription for a scenario and justify the choice with STEPS, explain a risk in absolute numbers, identify a prescribing cascade, pick a deprescribing candidate, and name adherence barriers and who addresses them.",know:["The eight-step process (WHO six plus cost and tools) and then monitoring","What a complete, unambiguous prescription contains; avoid abbreviations; name the exact formulation","P-drugs and STEPS (Safety, Tolerability, Effectiveness, Price, Simplicity)","Risk in absolute numbers (lisinopril cough about 1 in 15; angioedema named); sick-day plan","Prescribing cascade: NSAID → raised BP → CCB → oedema → diuretic","Cost-related underuse is usually unreported (about two thirds)","Deprescribing candidates and the four barriers: awareness, inertia, self-efficacy, feasibility","Adherence about 50%; intentional vs unintentional; patient, physician, drug and system barriers and facilitators; the pharmacist's role"],recog:["The answer key for the hypertension scenario: target below 140/90, first-line thiazide, beta blocker under 60, ACE inhibitor, ARB or long-acting CCB, follow-up at 2 to 4 weeks, written action and sick-day plan","More than 10% of newly marketed drugs get a black box warning or are withdrawn","The STEPS comparison of hydrochlorothiazide, lisinopril and metoprolol"],skip:"Exact drug prices and provincial formulary codes."}}
});

// Week 5 · plain-English primers
Object.assign(BK.story,{
"w5-fluids":`<p>Your body keeps watch on two different things about its water: how concentrated it is, and how much of it there is. Each has its own sensors. Cells in the brain shrink when the blood gets too salty, and stretch sensors in the heart and vessels notice when there is less blood filling them.</p>
<p>When you sweat on a hot day, you lose more water than salt, so your blood gets more concentrated. The brain answers by releasing ADH (vasopressin) from the pituitary. ADH tells the kidney to hold on to water, so you make less urine. The brain also makes you thirsty, because the kidney can save water but cannot make new water.</p>
<p>Volume is controlled through sodium, because water follows sodium wherever it goes. When volume and blood pressure fall, the kidney releases renin. Renin starts a relay: angiotensinogen from the liver becomes angiotensin I, an enzyme in the lungs (ACE) turns it into angiotensin II, and angiotensin II makes the adrenal gland release aldosterone. Aldosterone tells the kidney to keep sodium, and water follows.</p>
<p>Angiotensin II also squeezes blood vessels, releases ADH and makes you thirsty, so one hormone pulls several levers at once.</p>
<p>The brake on this system is a set of hormones from the heart itself. When the heart is overstretched by too much volume, it releases natriuretic peptides (ANP and BNP), which make the kidney dump sodium and water and relax the vessels.</p>`,
"w5-bp":`<p>Blood pressure is the push of blood against the vessel walls, and it is what keeps blood flowing from the heart to the tissues. We usually measure it in the arm and write it as two numbers: systolic (during a heartbeat) over diastolic (between beats).</p>
<p>Pressure is highest in the aorta and falls as blood moves into smaller vessels. The biggest drop happens in the arterioles, the small muscular arteries that act like adjustable taps. Most of the blood actually sits in the veins, which act as a reservoir.</p>
<p>Because the heart spends more time relaxing than contracting, the average pressure (mean arterial pressure, MAP) is closer to the diastolic number: diastolic plus one third of the difference. For 120/80 that is about 93.</p>
<p>MAP depends on two things: how much blood the heart pumps per minute (cardiac output, which is heart rate times stroke volume) and how hard the vessels resist (total peripheral resistance). Squeeze the arterioles and resistance and pressure rise; relax them and both fall.</p>
<p>The body checks pressure constantly with sensors in the aorta and the carotid arteries. If pressure drops, the brain speeds the heart and increases sympathetic nerve firing to the arterioles to tighten them. Hormones help over a longer time: epinephrine, angiotensin II and vasopressin tighten vessels, while epinephrine in muscle and a hormone from stretched atria relax them.</p>`,
"w5-systems":`<p>The heart and vessels are the delivery service for every organ. Arteries carry blood out under pressure, capillaries are where the actual exchange happens, and veins bring blood home.</p>
<p>A vessel wall has three layers: a smooth inner lining (endothelium), a muscular middle that tightens or relaxes the vessel, and a tough outer coat of connective tissue. Arteries have a thicker muscle layer because they carry higher pressure.</p>
<p>Some fluid always leaks out of capillaries into the tissues, along with a little protein. The lymphatic vessels collect this fluid and protein and return it to the veins near the neck. Without this return, blood would lose its protein and fluid would pile up in the tissues as swelling (edema).</p>
<p>Blood from the gut does not go straight back to the heart. It goes first to the liver through the portal vein, so the liver can store sugar, process fats and proteins, and neutralise drugs and toxins before they reach the rest of the body.</p>
<p>In the kidney, blood is forced through a tiny tuft of capillaries (the glomerulus) because the vessel leading in is wider than the one leading out. That pressure pushes out a large volume of filtrate, and the tubules reclaim about 99% of it. Old red cells, after about 100-120 days, are eaten by macrophages in the spleen.</p>`,
"w5-nervous":`<p>The nervous system has a central part (brain and spinal cord) and a peripheral part (the nerves). At each spinal level, a sensory root brings information in and a motor root sends commands out; they join into one spinal nerve.</p>
<p>The somatic system is the one you control: it moves skeletal muscle and feels touch, pain and position from the skin and body wall. Some responses, the reflexes, are handled entirely in the spinal cord without asking the brain.</p>
<p>The autonomic system runs the organs without your thinking about it. Its sympathetic half (fight or flight) leaves the spinal cord only from the chest and upper lumbar levels, then spreads up and down a chain of ganglia beside the spine so it can still reach the head, limbs and gut. Its parasympathetic half (rest and digest) leaves only from the brainstem (cranial nerves, especially the vagus) and the sacral cord.</p>
<p>Pain from an organ travels back to the spinal cord along the same route the sympathetic nerves used to get there. The brain is not used to hearing from organs, so it mistakes the signal for pain from the skin supplied by the same spinal level. That is referred pain: a kidney problem felt in the flank and groin, for example.</p>
<p>In the pelvis there is a dividing line at the bottom edge of the peritoneum. Organs above it send pain up the sympathetic route to the lower thoracic and upper lumbar cord; organs below it send pain along the parasympathetic route to S2-S4.</p>`,
"w5-injury":`<p>Cells are constantly under stress, and their first response is to adapt: grow bigger, multiply, shrink, or switch to a tougher cell type. A heart pumping against high blood pressure grows thicker muscle; a smoker's airway swaps delicate lining cells for tougher flat ones.</p>
<p>If the stress is too much, the cell is injured. Mild injury can be undone. Severe or ongoing injury kills the cell, in one of two ways. Necrosis is messy: the cell bursts, spills its contents and triggers inflammation. Apoptosis is tidy: the cell dismantles itself and is eaten without fuss.</p>
<p>Inflammation is the body's emergency response to injury or infection. Vessels widen and leak, so the area turns red, hot, swollen and painful, and white cells pour in to clear the damage. Normally it switches itself off once the cause is gone.</p>
<p>Then comes healing. Tissues whose cells can divide, like skin, gut lining and liver, can regenerate and look normal again, as long as the supporting framework survives. Tissues that cannot divide, like heart muscle and brain, or any tissue with badly damaged framework, heal with a scar: new vessels, then granulation tissue, then tough fibrous tissue that holds but does not work like the original.</p>
<p>Atherosclerosis is this whole story happening inside an artery wall. High blood pressure and high cholesterol injure the lining, white cells move in and fill with fat, muscle cells and scar tissue build a plaque, and when a plaque ruptures it can cause a heart attack or stroke.</p>`,
"w5-phe":`<p>The yearly head-to-toe physical turns out not to make people healthier, so family doctors now do a periodic health encounter instead: a visit that targets the screening each person needs based on their own risks.</p>
<p>The approach is the familiar one, aimed at risk. Take a history that asks about age, family history, mood and stress, smoking, money, alcohol and drugs, exercise and diet. Do a short exam: weight, height and above all blood pressure. Then decide which tests are worth doing.</p>
<p>For cholesterol, test men from 40 and women from 50 (or after menopause) with a non-fasting blood test, then use a calculator to estimate their 10-year risk of heart disease. That risk decides whether lifestyle advice is enough or a statin should be discussed.</p>
<p>For diabetes, screen every 3 years from age 40 with fasting glucose or A1C. A fasting glucose of 7.0 or an A1C of 6.5% or more means diabetes; values just below that mean prediabetes. For smoking, use the 5 As: ask, advise, assess readiness, assist, arrange follow-up.</p>
<p>Before ordering any test, ask whether it will change what you do. For a well adult like Lincoln, that means a blood count, kidney function, lipids and A1C, but no routine thyroid test or imaging unless something points to it.</p>`,
"w5-anxiety":`<p>Everyone has stress; illness comes when stress outweighs the things holding us up. A useful picture is a hammock: health hangs between supports, and enough weight makes it sag into symptoms.</p>
<p>To understand a patient's distress, sort their story into a grid. Down the side: what made them vulnerable (predisposing), what set this off (precipitating), what keeps it going (perpetuating) and what helps (protective). Across the top: biological, social and psychological. This works for any illness, not just mental health.</p>
<p>Symptoms show up in four areas: feelings, behaviour, thinking and the body. Depression leans toward sadness, hopelessness, loss of interest and guilt; anxiety leans toward worry, avoidance and a long list of physical symptoms like a racing heart, tight muscles and shortness of breath.</p>
<p>Every doctor should screen for mental health, ideally a few questions at every visit: mood, worry, sleep and appetite, alcohol and drugs, relationships, stressors, and always safety. There are no blood tests here; the questions are the test. Short questionnaires help: PHQ-9 for depression, GAD-7 for anxiety, CAGE and AUDIT for alcohol, DAST-10 for drugs.</p>
<p>Stress becomes a disorder when it lasts long enough and gets in the way of work, relationships or self-care: about 2 weeks for major depression, usually 6 months for an anxiety disorder. Grief after a loss is an expected response, not a disorder.</p>`,
"w5-sdoh":`<p>Most of what makes us healthy happens outside the doctor's office. Income, education, work, housing and community shape health more than health care does. These are the social determinants of health: the conditions in which people are born, grow, work, live and age.</p>
<p>In Canada the poorest fifth of people can expect about 11 fewer years of healthy life than the richest fifth. The gap in poor mental health between rich and poor has been widening, and COVID-19 hit poorer and racialised communities hardest.</p>
<p>A difference in health is an inequality. When that difference is unfair and could be avoided, it is an inequity. Treating everyone exactly the same (equality) does not fix inequity; giving people what they need to reach the same outcome (equity) does.</p>
<p>Equity has two forms: people with the same need should get the same care (horizontal), and people with more need should get more care (vertical).</p>
<p>The health system can make gaps worse. At every step, from finding a family doctor to waiting for surgery to dying of something treatable, poorer Canadians do worse. Recognising this is the first step to designing care that narrows the gap instead.</p>`,
"w5-prevention":`<p>Screening means using a simple test on people who feel well to find a risk factor or an early disease before it causes symptoms. Knowing your blood pressure number is a classic example.</p>
<p>Screening is only worth doing if finding the problem changes what we do, and if the benefit is worth the cost. Programmes often work in steps: a quick, cheap test for everyone, then a more accurate test only for those who screen positive.</p>
<p>Every screening programme produces false positives (people treated who didn't need it) and false negatives (people missed). Health economists weigh these against the illness prevented. On a cost-effectiveness plane, a strategy that is cheaper and works better is a clear winner; one that is dearer and works worse is rejected; the rest need a judgement about value.</p>
<p>The people who most need screening are often the least likely to get it. To reach them, raise screening at every visit and take it into the community.</p>
<p>Poverty is itself a health risk, linked to more diabetes, heart disease, cancer and depression. Ontario's poverty tool asks doctors to screen everyone with one question about making ends meet, to treat poverty like any other risk factor, and to help patients file their taxes and claim the benefits they are entitled to.</p>`,
"w5-labmed":`<p>A lab result goes through many hands before it reaches you, and most mistakes happen before the sample is even tested: the wrong tube, tubes drawn in the wrong order, a sample that sat too long or broke down.</p>
<p>Good tests are accurate (close to the true value) and precise (give the same answer each time). For diagnosis we also ask how often the test is positive in people who have the disease (sensitivity) and negative in people who don't (specificity).</p>
<p>Because sick and healthy people's results overlap, where you set the cut-off matters. A lower cut-off catches more disease but also flags more healthy people. That is why we screen with a sensitive test and confirm with a specific one.</p>
<p>The chance that a positive result is real (positive predictive value) depends on how common the disease is. The same very good test can be right most of the time in a specialist clinic and wrong most of the time when used on a whole healthy population.</p>
<p>A "normal range" is really a reference interval: the middle 95% of results from healthy people. By definition, 1 in 20 healthy people will fall outside it, and the range may not fit children, older adults, pregnant people or other groups well.</p>`,
"w5-wisely":`<p>More testing feels safer, but it often isn't. Unnecessary tests and treatments cost money, take time and can hurt patients through side effects, false alarms and further procedures.</p>
<p>Choosing Wisely is a campaign led by clinicians to cut care that doesn't help. It is not about rationing; it is about not doing things that bring no benefit.</p>
<p>In Canada over a million tests and treatments a year are probably unnecessary: scans for simple back pain, routine pre-operative blood tests before minor surgery, daily bloodwork in stable hospital patients. Ordering lots of tests at once finds fewer real problems per test, and when a condition is rare most positive results are false.</p>
<p>One unexpected finding can start a cascade of more tests and worry. In hospital, routine daily blood draws add up to enough blood loss to make patients anemic, and cutting them back has been shown to be safe.</p>
<p>Overuse comes from payment systems, habits, fear of missing something and patient expectations. Changing it works best when it is led by clinicians, focused on patients, based on evidence, open, and supported by leadership.</p>`,
"w5-results":`<p>Before ordering a test, the patient needs to agree to it, and agreement only counts if they understand the good and the bad: why the test, what it involves, and what could happen.</p>
<p>Valid consent needs three things: the patient must be capable of deciding, must be properly informed, and must agree freely. A signed form is just a record; it is not what makes consent valid.</p>
<p>In Ontario there is no fixed age for consenting to health care. If a teenager understands the decision, they can consent, and their information stays private from their parents.</p>
<p>Test results belong to the patient. Even a spouse or former spouse cannot be told without the patient's permission.</p>
<p>When a result is abnormal, prepare first, find a private and calm setting, explain in plain words, respond to the person's reaction, and acknowledge their feelings: the ABCDE approach.</p>`,
"w5-labresults":`<p>Sometimes a lab result just doesn't fit: it clashes with how the patient looks, with their previous results, or with other tests. Before believing it, suspect the testing process.</p>
<p>Testing is a loop that starts in the doctor's head (ordering) and ends there (interpreting). Most errors happen in the first part: the wrong patient's label, blood drawn from the arm with an IV running, a sample that broke down or clotted, or one that sat too long before processing.</p>
<p>Some errors happen in the analyser itself, especially when something in the blood interferes with the test (broken red cells, fat, bilirubin, unusual antibodies). Others happen after the test: a typo in the result, the wrong reference range, or a critical result that wasn't called through.</p>
<p>When in doubt, call the lab. They can tell you whether the result is trustworthy, check for interference, or run it another way. Repeat a test only when it makes sense, not by reflex.</p>
<p>And remember the result might be real: the patient may have stopped their medication or genuinely changed. Never make a diagnosis from a single test.</p>`
});

// Week 6 · plain-English primers
Object.assign(BK.story,{
"w6-pathway":`<p>Kiaria is 34 and has found a lump in her right breast. Before deciding what it is, you follow the same route every time: is she stable, then history, then exam, then tests.</p>
<p>To make sure you don't forget a whole kind of cause, you run a checklist called VITAMIN C &amp; D over the breast's tissues. For a breast lump it leaves four real options: an infection (abscess), an old injury (fat necrosis), a growth (benign fibroadenoma or a cancer), or fluid (a cyst or fibrocystic change).</p>
<p>Then you sort them. Young people mostly have benign lumps; cancer becomes more likely with age. Lumps that hurt and change with periods are usually fibrocystic. A red, hot lump in a breastfeeding mother is usually an abscess.</p>
<p>Kiaria's lump is growing, painless, firm, slightly irregular and stuck to the breast tissue, it doesn't change with her cycle, and her mother and aunt had breast and ovarian cancer. Each clue pushes cancer to the top of the list.</p>
<p>Finally, some cancer presentations can't wait: spinal cord compression, high calcium, a blocked superior vena cava, infection with no white cells. Knowing these means you act quickly when you see them.</p>`,
"w6-lumps":`<p>"Tumour" just means swelling in Latin, so technically any lump is one. But most patients hear "tumour" and think "cancer".</p>
<p>So in your notes, your letters and especially in the room, use calmer words: lump, mass, swelling, lesion. They are just as accurate and they don't jump ahead of the evidence.</p>
<p>Then describe what you find in a fixed order: size, shape, surface or borders, colour and consistency. A smooth, round, soft lump paints a different picture from a firm, irregular one, and the next clinician should be able to picture it from your words alone.</p>`,
"w6-diag2":`<p>Once you suspect what a lump might be, you choose tests. The rule is simple: start with the safest, least invasive test that will actually change what you do next.</p>
<p>For a breast lump you can feel, that's ultrasound first. It uses no radiation and is the best first look in women under 30. A mammogram (a low-dose x-ray of the breast) comes next. MRI is kept for screening women at very high risk and for mapping a known cancer, and CT is only used later to check whether a proven cancer has spread.</p>
<p>Every test has costs. X-ray tests give radiation (a mammogram is about seven weeks of natural background; a PET/CT about eight years), and contrast dyes can cause allergic reactions or kidney injury.</p>
<p>Blood tests can't tell you what a breast lump is: you need a piece of it. A fine needle collects loose cells; a thicker core needle collects a sliver of tissue that shows whether cancer has broken through its boundaries. For the breast you want the core; for a lymph node or the neck, the fine needle is often enough and safer.</p>
<p>Kiaria's core biopsy showed an invasive breast cancer, grade 2. The fine needle sample from her armpit node looked clear (later, at surgery, the node turned out to have cancer after all).</p>`,
"w6-neoplasia":`<p>Every cell type can grow out of control. The name of the cancer tells you where it came from: carcinoma from lining cells (squamous from skin-like linings, adenocarcinoma from glands), sarcoma from muscle, bone or fat, lymphoma and leukemia from blood cells, melanoma from pigment cells.</p>
<p>Cancers often start slowly. Cells first look a little odd (dysplasia), then very odd through the whole lining (carcinoma in situ). As long as they stay above the thin floor called the basement membrane, they cannot spread.</p>
<p>The moment they break through that floor, the growth is invasive: it can enter vessels and lymph channels and travel. That ability to invade and spread is the one thing that makes a growth malignant rather than benign.</p>
<p>Two words describe a cancer: grade is how abnormal the cells look (closer to normal usually means slower), and stage is how far it has spread. Stage is pieced together from the exam, the scans and the pathology report.</p>
<p>When you talk to a patient, keep it simple: a carcinoma is a growth that can spread, and a mass is not always cancer. Point them to reliable patient sites run by pathologists, oncologists or cancer agencies.</p>`,
"w6-macro":`<p>Half of all Canadians will get cancer at some point, and a quarter will die of it. Lung, breast, colorectal and prostate cancers are the big four; lung cancer kills the most.</p>
<p>Some risks you can't change (age, sex, genes, where you live). Others you can: smoking, weight, exercise, diet, alcohol and sun beds. Some infections cause cancer too: HPV in the cervix and throat, hepatitis B and C in the liver, H. pylori in the stomach.</p>
<p>Cancer doesn't appear in one step. A cell collects mistakes in its DNA over years, often passing through a visible early stage (a precursor) that screening can catch. Usually several mistakes are needed: one switches a growth gene permanently on, another knocks out the brakes.</p>
<p>The result is a cell with a set of "hallmarks": it grows without being told, ignores stop signals, refuses to die, divides forever, builds its own blood supply and invades. Each hallmark is a possible drug target.</p>
<p>Treatment either acts on one place (surgery, radiation, freezing or burning the tumour) or on the whole body (chemotherapy, hormone drugs, targeted drugs and immunotherapy). Imatinib, which blocks the single faulty enzyme in chronic myeloid leukemia, showed how well targeted drugs can work, but most cancers have many mutations and learn to resist.</p>`,
"w6-genetics":`<p>Most cancers happen by chance in one cell. About one in ten, though, run in families because a faulty gene is passed down and sits in every cell of the body from birth.</p>
<p>Our cells have two kinds of cancer-related genes: accelerators (a single faulty copy can jam them on) and brakes, called tumour suppressors (both copies must fail). If you inherit one broken brake, every cell already has the first failure, so cancer tends to come earlier and in more than one place.</p>
<p>BRCA1 and BRCA2 are brakes that repair broken DNA. A woman with a faulty copy has about a 70% lifetime risk of breast cancer and a much higher risk of ovarian cancer.</p>
<p>Warning signs in a family are cancer at a young age, more than one cancer in one person, many relatives on the same side, a recognisable pattern (breast plus ovarian), and certain ancestries such as Ashkenazi Jewish. Kiaria's family has several.</p>
<p>Her genetic test found one clearly harmful BRCA1 change and one "uncertain" change in another gene. Uncertain means nobody knows yet, so it does not change her care. Genetic counselling explains this, and Kiaria decides herself which relatives to tell, using a letter the clinic provides.</p>`,
"w6-screen":`<p>Screening means testing people who feel fine to find cancer early or catch changes before they become cancer. If someone has a symptom, that's not screening any more: it's a diagnostic work-up.</p>
<p>A good screening test is accurate, safe, affordable and proven to save lives. Every program also has costs: false alarms, extra biopsies, worry, and finding "cancers" that would never have caused harm (overdiagnosis).</p>
<p>In Ontario, breast screening is a mammogram every 2 years from 40 to 74, or every year with an MRI from 30 to 69 for people at high risk. Colon screening is a home stool test (FIT) every 2 years from 45 to 74, with a colonoscopy if it's positive.</p>
<p>Cervical screening is now an HPV test every 5 years from age 25 for anyone with a cervix who has ever been sexually active. A positive result for the riskiest HPV types sends you straight for a closer look (colposcopy).</p>
<p>There is no routine prostate screening program: the PSA blood test finds many slow cancers that would never have caused harm. Men at higher risk can decide with their doctor whether to test.</p>`,
"w6-pathrep":`<p>The form you send with a biopsy is a question to a colleague. If you leave out the history (for example, a cancer treated years ago), the pathologist may reach the wrong answer.</p>
<p>Pathologists speak in a graded code: positive, suspicious, "atypia, cannot exclude cancer", "atypia, probably reactive", negative. Each step down means less chance of cancer, and the words matter when you explain them.</p>
<p>Sometimes the report and the patient don't add up, the finding is rare, or it's urgent. That's when you pick up the phone or bring the case to the team meeting.</p>
<p>Kiaria's report: a 2 cm grade 2 cancer, one of two nodes with cancer, a close edge at the back, and hormone receptors positive with HER2 negative. That is stage II, with about 93% of people alive at five years.</p>
<p>When you explain it, start with what she already knows, avoid jargon ("the cancer has spread to one gland", not "metastasized"), and be honest that numbers are averages. Treatment before surgery to shrink a tumour (neoadjuvant) or after it to mop up stray cells (adjuvant) aims to cure; palliative treatment aims to control the disease and help her live well.</p>`
});

// Week 7 · plain-English primers
Object.assign(BK.story,{
"w7-aging":`<p>Picture two 81-year-olds. One walks to the market every day; the other has fallen three times this year. Is the second one "just old"? This lecture says no, and gives you a test for it.</p>
<p>Every body changes with time: hearing fades at high pitches, bones thin a little, the heart stiffens slightly, the bladder holds less. These changes happen to everyone, they build up, and they shrink the body's spare capacity. That shrinking reserve has a name: homeostenosis.</p>
<p>But many things we see in older people are not universal. Hypertension, osteoporosis, incontinence and memory loss are common, not inevitable. Strehler's five criteria (cumulative, progressive, universal, intrinsic, deleterious) let you sort aging from disease. If a change fails any one, look for a cause you can treat.</p>
<p>The stakes are high because of ageism: patients and doctors alike shrug off symptoms as "old age". With Canada heading toward two older adults for every child, most of your patients will be older, so this sorting skill will matter every day.</p>`,
"w7-cga":`<p>Imagine you take a perfect "standard" history from Doris, 79: three diagnoses, two medications, widowed, non-smoker. It looks complete, yet you don't know whether she takes her pills, can cook, hears you, or what she wants from her care.</p>
<p>The geriatric history fills those gaps, organized by the 5Ms: Mind, Mobility, Medications, Multicomplexity and Matters most. You ask who helps her (social history) and what she needs help with (functional history: basic ADLs like dressing and bathing, instrumental ADLs like shopping and finances).</p>
<p>Medications get special attention. Ask her to bring every bottle; counting pills shows she has taken about half her ramipril. Then ask why, and fix the reason.</p>
<p>Finally, you ask about things older adults rarely volunteer: falls, incontinence, weight loss, hearing and vision. A full Comprehensive Geriatric Assessment takes longer, but it prevents deaths and nursing home admissions.</p>`,
"w7-mood":`<p>Most older adults are emotionally steady, often steadier than the young. Aging alone doesn't bring more depression or anxiety. So when an older person starts withdrawing, sleeping badly or complaining of memory problems, something has changed.</p>
<p>Late-life depression often comes after loss: the death of a spouse (the strongest trigger), a move to a nursing home, illness, money trouble. Some drugs, like beta blockers or steroids, can cause it too, and it often travels with heart disease, stroke and dementia.</p>
<p>The trap is that it often doesn't look like sadness. The patient talks about bowels, pain or memory, or just slows down and stops doing things. That's why you screen: the PHQ-9 or the Geriatric Depression Scale for most people, the Cornell scale (which also asks a caregiver) for someone with dementia.</p>
<p>It matters because untreated depression shortens life, worsens other illness and can end in suicide, which is most common, and most lethal, in older men. Many saw a doctor in the weeks before.</p>`,
"w7-cogtest":`<p>A daughter says her mother is "getting forgetful." Before you can say anything useful, you need an objective measure. That's what cognitive screens are: quick tests that show whether there is a measurable change. They never make the diagnosis on their own.</p>
<p>Each test has a niche. The MMSE is quick but misses mild problems. The MoCA takes about 10 minutes and catches mild impairment because it tests planning and language. The Mini-Cog (three words and a clock) is the fastest. The RUDAS is fairest across cultures and languages.</p>
<p>The MoCA is the one you'll score most, and it has strict rules: each serial-7 subtraction is judged on its own, sentences must be word-perfect, only uncued recall counts, and people with 12 or fewer years of school get an extra point. Score of 26 or more is normal.</p>
<p>Scoring carefully matters because a one-point slip can move a patient across the cut-off.</p>`,
"w7-cogdecline":`<p>"Is this dementia?" is one of the commonest questions families bring. Your first step is to remember the three Ds: delirium (sudden, fluctuating), depression (which blunts attention) and dementia (slow and progressive). They can look alike.</p>
<p>Then ask three questions. Does the person notice a change? Does testing show one? Has daily life been affected? A "yes" only to the first is usually normal aging. Yes to the first two is mild cognitive impairment, where function is still intact. Yes to all three is dementia.</p>
<p>Before you name it, rule out look-alikes: drugs, low B12, thyroid problems. Order the standard blood tests, and a scan if the picture is young, fast, unusual or comes with falls and incontinence.</p>
<p>Care is mostly about safety (driving, wandering, money, fraud), support for caregivers and planning ahead. Almost half of dementia is linked to modifiable risks like hearing loss, high cholesterol and isolation, so prevention counts too.</p>`,
"w7-delirium":`<p>Doris, normally sharp, calls her daughter at midnight saying there are animals in the house. She slept all day and can't follow a conversation. Over two days, her brain has failed. This is delirium.</p>
<p>Delirium is a sudden, fluctuating loss of attention and awareness caused by something going on in the body: an infection, a new drug, dehydration, pain, urinary retention, constipation, even a heart attack with no chest pain. It is common in hospital, up to 70% of ICU patients.</p>
<p>The loud, agitated kind gets noticed, but most delirium is quiet: a drowsy patient who seems "just tired." That's why a quick screen like the 4-AT matters.</p>
<p>Delirium is a warning sign, linked to death, nursing home admission and later dementia. Treat every trigger, and protect the brain with simple measures: glasses and hearing aids, sleep, getting up early, family visits and as few sedating drugs as possible.</p>`,
"w7-frailty":`<p>Two people of the same age get the same pneumonia. One is home in a week; the other falls, becomes confused and never goes home. The difference is often frailty: too little reserve to absorb a stressor.</p>
<p>Frailty isn't age and isn't the number of diseases. It shows up as weakness, weight loss, tiredness, slow walking and muscle loss. The Clinical Frailty Scale gives it a number. Frail people fall more, stay in hospital longer, do worse after surgery and die sooner. Exercise, protein and a good diet help prevent it.</p>
<p>Frail patients also hide disease: a heart attack can look like confusion, an overactive thyroid like apathy. A fall, new incontinence or a sudden decline in function may be the only sign that something serious is going on.</p>
<p>Falls deserve their own approach. A third or more of people over 65 fall each year. There is rarely one cause, so look at the person (balance, strength, vision, cognition) and the surroundings (medications, alcohol, lighting, rugs, stairs).</p>`,
"w7-teams":`<p>Doris has dementia, has lost weight, trips at home, struggles to find words and still drives. Her daughter is exhausted. No single doctor can fix all of this.</p>
<p>Each team member owns part of it. The occupational therapist checks home and driving safety. The physiotherapist looks at falls and walking aids. The pharmacist tidies up medications. The dietitian works on weight and protein. The speech-language pathologist helps with words and swallowing. The social worker supports the caregiver and plans for the future.</p>
<p>Outside the clinic, community services keep people at home. Home Care sends nurses, therapists and personal support workers, and handles long-term care applications. The Alzheimer Society runs free education and support. Day programs give caregivers a break, and driving programs test whether someone can still drive safely.</p>
<p>Knowing who does what, how to refer and what it costs lets you build a plan around what matters to the patient.</p>`,
"w7-neuro":`<p>A patient can't lift her arm. Before you can say why, you need to know where. Neurology is about finding the broken link in a chain.</p>
<p>The motor chain runs from the brain's surface, down through the brainstem (where it crosses sides), along the spinal cord, out through a nerve root and nerve, across the junction with the muscle, into the muscle itself. Damage anywhere can cause weakness.</p>
<p>Two families of signs split the chain in half. Upper motor neuron signs (stiffness, brisk reflexes, upgoing toes) mean the brain or cord. Lower motor neuron signs (wasting, floppy limbs, weak reflexes, twitching) mean the nerve side. The pattern narrows it further: face and arm on one side means the brain; all four limbs without the face means the neck part of the cord; eyes and swallowing means the nerve-muscle junction.</p>
<p>Then timing points to the cause: seconds suggests a stroke, weeks suggests a tumour or inflammation, years suggests degeneration. Where plus when gives you a short list and tells you what to scan.</p>`
});

// Week 8 · plain-English primers
Object.assign(BK.story,{
"w8-intro":`<p>A drug is a strange kind of treatment. You cannot see it work, you cannot aim it, and once it is swallowed you have given up control of it. Everything that happens next depends on chemistry you set in motion a moment earlier.</p>
<p>So pharmacology splits the question in two. What does the drug do to the body? That is pharmacodynamics: binding, receptors, dose and response. What does the body do to the drug? That is pharmacokinetics: absorbing, distributing, breaking down, getting rid of. Almost every exam question in this week is really asking which of those two halves you are in.</p>
<p>Around that core sit the other words. Pharmacotherapeutics is using drugs to treat disease. Toxicology is what happens when the dose is wrong. A ligand is anything that binds; a receptor is what it binds to; an agonist switches it on and an antagonist blocks it.</p>
<p>Then there is the mundane layer that causes real harm: names and abbreviations. Every drug has three names (chemical, generic and trade), and prescriptions are written in a shorthand that is easy to misread. The slides open with error statistics for a reason. Most medication harm is not exotic pharmacology; it is a decimal point, a wrong formulation, or a name that looks like another name.</p>
<p>This lecture is the vocabulary list for the rest of the week. Learn the definitions cold, because every later lecture assumes them.</p>`,
"w8-rx1":`<p>Imagine a patient in front of you saying "my knee hurts, can I have something for it?" The temptation is to reach for a drug name. The WHO framework exists to stop you doing that, because the drug is step three, not step one.</p>
<p>First you define the problem. Not "knee pain" as a request, but a diagnosis you can defend: osteoarthritis, gout, a septic joint, referred hip pain. The treatments diverge completely, and the commonest prescribing error is treating a symptom you have not explained.</p>
<p>Second you agree a therapeutic objective, and you agree it with the patient. "Walk to the shop without stopping" is an objective; "treat the arthritis" is not. It tells you what success looks like and when to stop.</p>
<p>Third you choose a treatment, including the option of no drug at all, and then you ask a second question that students often skip: is this standard treatment right for <i>this</i> person? Their kidneys, their other drugs, their pregnancy, their allergies, their ability to afford it and take it.</p>
<p>Only then do you write the prescription, and writing it is a skill in itself: everything spelled out, nothing ambiguous. Then you inform and warn, which is part of the treatment rather than an afterthought, and finally you monitor, with a measure and a date, and a plan for stopping.</p>
<p>Six steps looks bureaucratic on a slide. In practice it is the difference between prescribing and guessing.</p>`,
"w8-pd":`<p>Everything in pharmacodynamics comes from one picture: a curve with dose along the bottom and response up the side. Learn to read that curve and you can answer most of what this lecture asks.</p>
<p>Start with binding. A drug meets a receptor, occupies it, and the receptor does something. How tightly it binds is affinity. How many receptors you need to occupy to get an effect, and how much drug that takes, gives you the position of the curve. How big an effect you can get at all gives you its height.</p>
<p>Those two features have names you must not mix up. Potency is how far left the curve sits, measured by EC50: a potent drug needs a small dose. Efficacy is how high the curve goes, measured by Emax: an efficacious drug produces a big effect. A very potent drug can be feeble, and a weak-looking drug can be the more useful one.</p>
<p>Now add the other molecules. A full agonist gives the maximum response. A partial agonist cannot, no matter the dose, and in the presence of a full agonist it actually gets in the way. An inverse agonist pushes a receptor that is quietly active on its own below baseline. A competitive antagonist competes for the same site, so more agonist overcomes it: the curve slides right, same height. A non-competitive antagonist does not compete, so no amount of agonist rescues it: the curve stays put and gets shorter. That one sentence pair is worth more marks than any list of drug names.</p>
<p>Then the population view. Instead of one person's response, count how many people respond at each dose: a quantal curve, with ED50 for effect and TD50 for toxicity. The ratio of the two is the therapeutic index, and the gap between them is the therapeutic window. A wide window means you can prescribe a standard dose; a narrow one means warfarin, digoxin, phenytoin, and monitoring.</p>
<p>Finally, where the receptors are and how fast they work: ion channels in milliseconds, G-protein coupled receptors in seconds, enzyme-linked receptors over seconds to minutes, nuclear receptors over hours. That ordering explains why an inhaled bronchodilator works before you have put the device down and a steroid does not.</p>`,
"w8-pk":`<p>Pharmacokinetics is the drug's journey, and it has four stages whose initials you will use for the rest of your career: absorption, distribution, metabolism, excretion.</p>
<p>Absorption answers a blunt question: how much of what you gave actually reaches the bloodstream? That fraction is bioavailability. Give it intravenously and the answer is all of it. Give it by mouth and it must survive the stomach, cross the gut wall, and then pass through the liver, which may destroy most of it before it has done anything. That is first-pass metabolism, and it is why some drugs are useless orally and others are given under the tongue.</p>
<p>Distribution asks where it goes. Blood flow takes it everywhere, but protein binding holds some of it hostage in the plasma, fat stores the lipid-loving ones, and barriers (blood-brain, placenta) keep some of it out. Only free drug acts.</p>
<p>Metabolism is the body treating the drug as a foreign chemical to be made water-soluble and thrown away. Phase I reactions, mostly cytochrome P450 enzymes in the liver, oxidise it. Phase II reactions bolt something on, usually a sugar, to make it easy to excrete. Sometimes metabolism makes a drug active rather than inactive: that is a prodrug, and it explains why codeine does nothing without CYP2D6.</p>
<p>Excretion is mostly kidneys: filter, secrete, and reabsorb whatever is lipid-soluble enough to drift back. Some goes out in bile, and some of that is reabsorbed from the gut and goes round again.</p>
<p>Underneath all of it sits one piece of arithmetic worth learning properly. Most drugs are eliminated at a constant <i>fraction</i> per unit time, which is first-order kinetics, and that is what gives a drug a half-life. A few are eliminated at a constant <i>amount</i> per unit time because the enzyme is saturated: zero-order, as with ethanol and phenytoin, where a small dose rise can produce a large and dangerous jump in concentration.</p>`,
"w8-clinpk":`<p>Clinical pharmacology is pharmacokinetics with a patient attached. The question stops being "what happens to the drug" and becomes "what should I write on the prescription, and how long until it works?"</p>
<p>Draw the concentration in the blood against time after a single oral dose. It climbs while absorption beats elimination, peaks when they are equal, then falls. Mark two lines across it: the lowest concentration that does anything, and the concentration at which it starts doing harm. The time until the curve crosses the first line is the onset; the time it spends above it is the duration; the band between the lines is the therapeutic range. That single diagram contains most of what you need.</p>
<p>Three numbers move the curve. Clearance is how fast the body removes the drug, and it sets the dosing rate. Volume of distribution is an invented volume that tells you how much drug it takes to reach a given concentration, and it sets the loading dose. Half-life is built out of the other two, and it tells you about time: how long to clear the drug, and how long to reach a plateau.</p>
<p>That plateau is steady state, and it has a counter-intuitive property. Give repeated doses and the level rises until what you put in each interval equals what the body takes out. It takes three to five half-lives to get there, and <b>doubling the dose does not get you there any faster</b>, it just makes the plateau twice as high. If the half-life is long, as with amiodarone at about sixty days, waiting is not an option: you give a loading dose to fill the volume of distribution, then a maintenance dose to keep it topped up.</p>
<p>The last piece is clinical judgement about width. With a wide window you can write a standard dose and move on. With a narrow one, heparin or warfarin or digoxin, you titrate, measure troughs, and expect to be wrong at first.</p>`
});
Object.assign(BK.story,{
"w8-rx2":`<p>Nearly nine out of ten adverse drug reactions are not mysteries. They are the drug doing exactly what it was designed to do, somewhere you did not want it, or at a dose that was too high. That is the single most useful fact in this lecture.</p>
<p>Those are Type A reactions: augmented, predictable, dose-dependent. Warfarin thins blood, so too much warfarin causes bleeding. Beta blockers block beta receptors, and the ones in the lungs do not know they were meant to be left alone. Because they are predictable, they are largely preventable, by dosing, checking and monitoring.</p>
<p>The remaining tenth are Type B: bizarre. They have nothing to do with the dose or the known pharmacology, and you usually cannot see them coming. Most are immune: a true allergy (IgE, immediate, dangerous, and worth documenting properly, because most "penicillin allergy" in charts is not this), or a slower antibody or T-cell reaction that shows up as a rash a week later. A few are idiosyncratic, which is an honest way of saying nobody knows.</p>
<p>A second cut through the same material asks <i>where</i> the drug bound. On-target means the intended receptor, pushed too far. Off-target means another receptor entirely. That distinction tells you whether a more selective drug would help, or whether you simply need less.</p>
<p>Then interactions, which cause a large share of the Type A reactions. There are only two mechanisms to understand. A pharmacokinetic interaction changes the <i>concentration</i>: one drug blocks absorption, inhibits a metabolising enzyme so the other accumulates, or induces the enzyme so the other disappears. A pharmacodynamic interaction changes the <i>effect</i> without touching the level, and it can add, multiply or cancel.</p>
<p>Two consequences are worth separating in your head. Inhibition causes toxicity, which gets noticed. Induction causes treatment failure, which does not: the contraceptive stops working, the transplant rejects, and nothing on a blood test looks wrong. Grapefruit juice inhibits; St John's wort induces. Ask about both.</p>`,
"w8-rx3":`<p>Give the same dose of the same drug to a hundred people and you get a hundred different concentrations and a range of effects. This lecture is a list of six reasons why, and one question to ask about each: does it change how much drug arrives, or what the body does with it once it is there?</p>
<p>Genetics comes first, and warfarin is the teaching case. The dose people need varies sixteen-fold, the window between too little and too much is narrow, and getting it right traditionally takes weeks of INR testing. Two genes explain a good part of it: VKORC1, the drug's target, which sets sensitivity, and CYP2C9, which breaks the drug down. One is pharmacodynamic, the other pharmacokinetic, and the same drug demonstrates both.</p>
<p>Race appears next, and the lecture is careful. Race is a poor proxy for genotype, because it is social as well as biological. Sometimes the mechanism is known: tacrolimus doses differ because CYP3A5 variants differ in frequency. Sometimes it is not: Asian patients reach twice the rosuvastatin concentration at the same dose and nobody can say why, so the highest dose is simply contraindicated. Guidelines do make race-based recommendations, and you should know them and know what they rest on.</p>
<p>Sex is the factor most often overlooked. Women absorb, distribute and clear many drugs differently, and they suffer roughly twice the rate of adverse drug events, with more serious ones. It took about twenty years after marketing for the recommended starting dose of zolpidem to be halved for women after reports of next-day sedation and impaired driving.</p>
<p>Then age and organ failure, which are the everyday reasons to lower a dose. Kidneys lose about ten per cent of their mass per decade, so by seventy a third of people have stage 3 kidney disease; diazepam's half-life in hours roughly tracks a patient's age in years. The liver is harder to quantify, so dosing in liver disease is guided by response and a severity score rather than a formula.</p>
<p>Interactions close the list, with numbers worth quoting: they account for about a third of adverse drug events and one in twenty hospital admissions in older adults. The grapefruit story was discovered in London, Ontario, and has a satisfyingly precise set of facts: oral drugs only, one glass is enough, the effect lasts three days, and it works by destroying CYP3A4 in the gut wall.</p>`,
"w8-life":`<p>At the two ends of life the same dose means two different things, for opposite reasons. Older adults clear drugs slowly and feel them more strongly. Children handle them in a way that changes month by month.</p>
<p>Start with the old. Lean mass and body water fall, fat rises, albumin drops, phase I metabolism slows and the kidneys filter less. So water-soluble drugs reach higher concentrations and fat-soluble ones hang around far longer. One trap deserves memorising: a normal serum creatinine in a frail eighty-year-old does not mean a normal GFR, because there is not much muscle left to produce creatinine.</p>
<p>On top of that, the brain is more sensitive. The same benzodiazepine dose that makes a forty-year-old drowsy makes an eighty-year-old fall, and the baroreceptor reflexes that used to stop a dizzy spell no longer work well. Add the five, ten or fifteen drugs that have accumulated over decades, each started for a good reason by someone who is no longer in the room, and you get the ordinary geriatric problem.</p>
<p>Hence deprescribing, which takes more effort than prescribing. The barriers are predictable: not noticing, not wanting to undo someone else's decision, not being sure how to taper, and not having the time or the follow-up visit. The approach is one drug at a time, a taper where withdrawal is likely, a plan for what to watch, and a written reason so the next person does not simply restart it.</p>
<p>Now children, where the slogan is that they are not small adults. A neonate has less stomach acid, slower emptying, skin so thin and with such a high surface area for its weight that a cream can poison it, more body water, and less albumin with bilirubin competing for what there is. Its enzymes are immature, so it is a slow metaboliser: this is why chloramphenicol, which needs glucuronidation, accumulates and causes grey baby syndrome.</p>
<p>Then the curve turns around. Over the first months the kidneys mature fast, and in early childhood metabolic capacity per kilogram overshoots adult values, so a toddler may need proportionally <i>more</i> drug per kilogram than you do. That U-shape is the examinable idea, and it is also why the classic paediatric adverse reactions (aspirin and Reye, sulfonamides and kernicterus, tetracyclines and teeth, valproate under four) each come with their own age window.</p>`,
"w8-rx4":`<p>The last prescribing lecture is about what happens after you decide which drug. It turns out that the deciding was the easy part.</p>
<p>First, the process becomes eight steps rather than six, with two additions that reflect how medicine is actually practised: consider the cost, and use the tools rather than your memory. Interaction checkers, guidelines and dose calculators are not a confession of ignorance. Then comes the prescription itself, written so that nobody downstream has to guess: full drug name, strength, dose, route, frequency, duration, quantity, refills, no risky abbreviations, and the exact formulation, because metoprolol tartrate and metoprolol succinate are not interchangeable.</p>
<p>Second, the idea of a personal formulary. There are tens of thousands of products and you cannot know them. You can know six or eight thoroughly, chosen in advance for the conditions you see most, which is what a P-drug is. The filter is STEPS: safety, tolerability, effectiveness, price, simplicity. New drugs do not automatically pass it; more than one in ten newly marketed drugs later acquires a black box warning or is withdrawn, because rare harms only appear once large numbers of people have been exposed.</p>
<p>Third, how you describe it. Relative risk persuades, absolute risk informs. "About one person in fifteen gets a dry cough" is something a patient can weigh; "cough is a common side effect" is not. Name the rare serious one, say when to expect benefit, and give a plan for sick days.</p>
<p>Fourth, the cascade. An NSAID raises blood pressure, so a calcium channel blocker is added, which causes ankle swelling, so a diuretic is considered. Every step was a sensible response to the step before, and the patient now takes three drugs for one problem. The way out is to suspect the first drug rather than add a fourth.</p>
<p>And finally the humbling part: about half of long-term medication is not taken as prescribed. That single figure outweighs most of the differences between the drugs you were agonising over. Some of it is a decision (side effects, beliefs, cost) and some is not (forgetting, complexity, dexterity). Asking "how many days last week did you miss a dose?" finds far more of it than asking whether someone takes their pills, and the pharmacist, who sees the refill records, often knows before you do.</p>`
});

// Week 5 · glossary
BK.gloss.push(...[
["Osmolality","Concentration of dissolved particles in body fluid, measured in mOsmol/kg; rises in dehydration.",["osmolarity"]],
["Osmoreceptor","Brain cell that shrinks when body fluid becomes more concentrated, triggering ADH release and thirst.",[]],
["Antidiuretic hormone","Pituitary hormone that makes the kidney reabsorb water; also a vasoconstrictor at high levels.",["ADH","vasopressin","AVP","arginine vasopressin"]],
["Volume contraction","Loss of extracellular fluid volume, which lowers blood pressure and activates RAAS.",[]],
["Extracellular fluid","Fluid outside cells (plasma and tissue fluid); its volume is set by sodium.",["ECF"]],
["Renin","Enzyme released by kidney juxtaglomerular cells that converts angiotensinogen to angiotensin I.",[]],
["Juxtaglomerular cells","Kidney cells near the glomerulus that sense low perfusion and release renin.",["JG cells"]],
["Angiotensinogen","Precursor protein made by the liver; cleaved by renin to angiotensin I.",[]],
["Angiotensin-converting enzyme","Enzyme, mainly in the lungs, that converts angiotensin I to angiotensin II.",["ACE"]],
["Angiotensin II","Potent vasoconstrictor that also releases aldosterone and ADH and triggers thirst.",["Ang II","ANG II"]],
["Aldosterone","Adrenal cortex hormone that makes the kidney retain sodium (and water); final product of RAAS.",[]],
["Renin-angiotensin-aldosterone system","Hormone cascade that raises volume and blood pressure when renal perfusion falls.",["RAAS"]],
["Natriuretic peptides","Hormones (ANP, BNP) released by stretched heart chambers that cause sodium and water loss and vasodilation.",["ANP","BNP","ANF","atrial natriuretic factor"]],
["Lusitropy","The heart muscle's ability to relax; increased by natriuretic peptides.",[]],
["Mean arterial pressure","Average arterial pressure over a cardiac cycle: DP + 1/3(SP − DP), or CO × TPR.",["MAP"]],
["Cardiac output","Blood pumped by the heart per minute: heart rate × stroke volume.",["CO"]],
["Total peripheral resistance","Overall resistance of the systemic vessels to flow, set mainly by arteriole diameter.",["TPR","systemic vascular resistance"]],
["Resistance vessels","Arterioles; the site of the largest pressure drop and of blood pressure control.",[]],
["Capacitance vessels","Veins, which hold about 70% of the blood volume.",[]],
["Baroreceptor","Stretch sensor in the aortic arch and carotid sinus that reports blood pressure to the brain.",["baroreflex"]],
["Sympathetic tone","Baseline sympathetic firing (about 1 impulse per second) that keeps arterioles partly constricted.",[]],
["Alpha receptor","Adrenergic receptor that causes vasoconstriction when epinephrine binds.",["α receptor"]],
["Beta-2 receptor","Adrenergic receptor that causes vasodilation in skeletal muscle, heart and liver.",["β2 receptor"]],
["Tunica intima","Inner layer of a vessel wall: the endothelium.",[]],
["Tunica media","Middle vessel layer of circular smooth muscle and elastin; contracts to constrict the vessel.",[]],
["Tunica externa","Outer vessel layer of connective tissue that protects and anchors.",["tunica adventitia","adventitia"]],
["Endothelium","Single layer of flat cells lining vessels; controls tone, clotting and inflammation.",[]],
["Coronary sinus","Vein that collects blood from the heart muscle and empties into the right atrium.",[]],
["Lymph","Excess tissue fluid and leaked protein collected by lymphatic vessels.",[]],
["Oncotic pressure","Pull of plasma proteins that keeps fluid inside vessels.",["colloid osmotic pressure"]],
["Thoracic duct","Main lymph vessel; drains about three quarters of the body into the left subclavian/internal jugular junction.",[]],
["Edema","Swelling from excess fluid in the tissues.",["oedema"]],
["Hepatic portal system","Veins carrying all blood from the gut to the liver before it returns to the heart.",["portal vein"]],
["Nephron","Functional unit of the kidney: renal corpuscle plus tubule.",[]],
["Glomerulus","Tuft of porous capillaries in the renal corpuscle where blood is filtered.",[]],
["Afferent arteriole","Vessel bringing blood into the glomerulus; wider than the efferent, so pressure builds.",[]],
["Efferent arteriole","Vessel leaving the glomerulus; gives rise to the peritubular capillaries.",[]],
["Peritubular capillaries","Low-pressure capillaries around the tubules that reabsorb about 99% of filtrate.",[]],
["Red pulp","Part of the spleen where macrophages remove aged or damaged red cells.",[]],
["Central nervous system","Brain and spinal cord.",["CNS"]],
["Peripheral nervous system","12 pairs of cranial nerves and 31 pairs of spinal nerves.",["PNS"]],
["Dorsal root ganglion","Swelling on the dorsal root holding the cell bodies of sensory neurons.",["DRG"]],
["Ventral horn","Part of the spinal cord grey matter holding motor neuron cell bodies.",[]],
["Intermediolateral horn","Lateral grey horn (T1-L2/3) holding pre-synaptic sympathetic cell bodies.",["lateral horn","IML"]],
["Dorsal ramus","Smaller branch of a spinal nerve supplying back skin and deep back muscles.",[]],
["Ventral ramus","Larger branch of a spinal nerve supplying limbs and front of the trunk; forms plexuses.",[]],
["Dermatome","Area of skin supplied by one spinal nerve.",[]],
["Myotome","Group of muscles supplied by one spinal nerve.",[]],
["Reflex arc","Sensory to motor circuit in the spinal cord that produces a response without the brain.",[]],
["Somatic nervous system","Voluntary division supplying skeletal muscle and body wall sensation.",[]],
["Autonomic nervous system","Involuntary division supplying smooth muscle, cardiac muscle and glands.",["ANS"]],
["Sympathetic nervous system","Thoracolumbar (T1-L2/3) fight-or-flight division.",["SNS"]],
["Parasympathetic nervous system","Craniosacral (CN III, VII, IX, X; S2-S4) rest-and-digest division.",[]],
["Sympathetic chain","Row of ganglia beside the spine where many sympathetic fibres synapse.",["sympathetic trunk"]],
["White ramus communicans","Connection carrying pre-synaptic sympathetic fibres into the chain; only at T1-L2/3.",["white rami"]],
["Grey ramus communicans","Connection returning post-synaptic sympathetic fibres to every spinal nerve.",["grey rami","gray rami"]],
["Stellate ganglion","Fused inferior cervical and first thoracic sympathetic ganglia.",[]],
["Splanchnic nerves","Nerves carrying autonomic fibres to the viscera (cardiopulmonary, abdominopelvic, pelvic).",["splanchnics"]],
["Pelvic splanchnic nerves","Parasympathetic nerves from S2-S4 to the distal gut and pelvic organs.",[]],
["Vagus nerve","Cranial nerve X; carries parasympathetic fibres to thoracic and most abdominal organs.",["CN X"]],
["Visceral afferent","Sensory fibre carrying signals (including pain) from an organ.",[]],
["Referred pain","Organ pain felt on the body wall in the dermatomes of the same spinal levels.",[]],
["Pelvic pain line","Lower edge of the peritoneum; above it visceral pain follows sympathetics, below it parasympathetics.",[]],
["Adaptation","Reversible change in a cell's size, number, type or function in response to stress.",[]],
["Hypertrophy","Increase in cell size, e.g. left ventricle in hypertension.",[]],
["Hyperplasia","Increase in cell number, e.g. liver regrowth or estrogen-driven endometrium.",[]],
["Atrophy","Decrease in cell size, e.g. muscle in a cast.",[]],
["Metaplasia","Replacement of one cell type by another, e.g. squamous cells in a smoker's bronchus.",[]],
["Warburg effect","Shift to glycolysis with high glucose uptake in proliferating cells, fixed in cancer; seen on FDG-PET.",[]],
["Stem cell","Cell that can self-renew and divide asymmetrically to make specialised cells.",[]],
["Cyclin-dependent kinase","Enzyme that, with cyclins, drives the cell through the cell cycle.",["CDK","cyclins"]],
["Necrosis","Pathologic cell death with membrane breakdown, leakage and inflammation.",[]],
["Apoptosis","Programmed, regulated cell death without leakage or inflammation.",[]],
["Inflammation","Protective vascular and leukocyte response to infection or tissue damage.",[]],
["Cardinal signs of inflammation","Rubor, calor, dolor, tumor and functio laesa.",["rubor","calor","dolor","tumor","functio laesa"]],
["Abscess","Collection of neutrophils, liquefied debris and edema fluid.",[]],
["Regeneration","Restoration of normal tissue by proliferation of surviving cells.",[]],
["Repair","Healing by connective tissue (scar) when regeneration is not possible.",["scar formation","fibrosis"]],
["Granulation tissue","Early healing tissue of new capillaries, fibroblasts, leukocytes and loose matrix.",[]],
["Angiogenesis","Formation of new blood vessels; the first step of scar formation.",[]],
["Endothelial dysfunction","Activated endothelium that is pro-inflammatory and prothrombotic; the start of atherosclerosis.",[]],
["Neointima","Thickened intima formed by smooth muscle cells and matrix after vessel injury.",["intimal thickening"]],
["Foam cell","Macrophage or smooth muscle cell filled with lipid in an atherosclerotic lesion.",[]],
["Fatty streak","Earliest visible atherosclerotic lesion: lipid-filled foam cells in the intima.",[]],
["Atheroma","Plaque of lipid, smooth muscle, collagen and inflammatory cells in the arterial intima.",["fibrofatty plaque","plaque"]],
["Essential hypertension","High blood pressure with no single identifiable cause; the most common type.",["idiopathic hypertension"]],
["Periodic health encounter","Targeted preventive visit based on a patient's risk factors, replacing the annual physical.",["PHE"]],
["Framingham risk score","Calculator estimating 10-year cardiovascular risk from age, sex, lipids, BP, smoking and diabetes.",["Framingham"]],
["Non-HDL cholesterol","Total cholesterol minus HDL; part of the non-fasting lipid panel.",["non-HDL-C"]],
["Statin","Cholesterol-lowering drug discussed when 10-year CV risk is 10% or more.",[]],
["Hemoglobin A1C","Glycated hemoglobin reflecting average glucose; ≥6.5% diagnoses diabetes.",["HbA1c","A1C","A1c"]],
["Fasting plasma glucose","Blood glucose after fasting; ≥7.0 mmol/L diagnoses diabetes.",["FPG"]],
["Prediabetes","FPG 6.1-6.9 mmol/L or A1C 6.0-6.4%.",[]],
["Body mass index","Weight in kg divided by height in metres squared; a rough measure.",["BMI"]],
["5 As","Smoking cessation approach: Ask, Advise, Assess, Assist, Arrange.",[]],
["Biopsychosocial model","Understanding illness through biological, psychological and social factors.",[]],
["4 Ps formulation","Predisposing, precipitating, perpetuating and protective factors.",["formulation"]],
["Hammock hypothesis","Model in which health hangs between supports and sags into symptoms under stressors.",[]],
["PHQ-9","Nine-item depression questionnaire over the past 2 weeks, scored 0-27.",["Patient Health Questionnaire-9"]],
["GAD-7","Seven-item anxiety questionnaire over the past 2 weeks, scored 0-21.",["Generalized Anxiety Disorder-7"]],
["CAGE","Four-question alcohol screen: Cut down, Annoyed, Guilty, Eye-opener.",[]],
["AUDIT","Alcohol Use Disorders Identification Test; 20+ suggests addiction.",[]],
["DAST-10","Ten-item Drug Abuse Screening Test over the past 12 months.",["DAST"]],
["Generalized anxiety disorder","Anxiety disorder defined by excessive worry about many topics.",["GAD"]],
["Social anxiety disorder","Anxiety disorder defined by excessive worry about negative evaluation.",[]],
["Major depressive disorder","Sustained depressive symptoms for at least 2 weeks that are excessive and interfere with function.",["MDD"]],
["Social determinants of health","Conditions in which people are born, grow, work, live and age, and the forces shaping them.",["SDH","SDOH"]],
["Health inequity","A health difference that is unfair and avoidable.",["inequity"]],
["Horizontal equity","Equal treatment of people with equal need.",[]],
["Vertical equity","Unequal treatment of people with unequal need (more for those who need more).",[]],
["Amenable mortality","Deaths that timely, effective health care should have prevented.",[]],
["Health-adjusted life expectancy","Expected years of life in good health.",["quality-adjusted life expectancy","QALE"]],
["Screening","Simple tests across an apparently healthy population to find risk factors or early disease before symptoms.",[]],
["Sequential screening","Cheap test for all, followed by a more accurate test for those who screen positive.",[]],
["Whooley questions","Two brief questions used as the first step in screening for depression.",[]],
["Cost-effectiveness plane","Graph of extra cost against extra effect used to judge a new strategy.",[]],
["Poverty tool","Ontario clinical tool: screen everyone for poverty, treat it as a risk factor, intervene with benefits.",[]],
["Disability Tax Credit","Federal tax credit for people with disabilities (form T2201); unlocks RDSP grants.",["DTC"]],
["Pre-analytical phase","Testing steps before analysis: ordering, collection, identification, transport, preparation; 60-70% of errors.",["pre-analytical"]],
["Analytical phase","The measurement step in the lab; 5-15% of errors.",[]],
["Post-analytical phase","Reporting and interpretation steps after analysis; 15-25% of errors.",["post-analytical"]],
["Serum","Fluid left after blood clots; from red or gold tubes.",[]],
["Plasma","Fluid part of anticoagulated blood; from heparin, citrate or EDTA tubes.",[]],
["EDTA","Anticoagulant in lavender tubes that preserves cells for a CBC; binds calcium and magnesium.",[]],
["Order of draw","Set sequence of filling blood tubes to avoid additive carry-over; citrate first, fluoride last.",[]],
["Hemolysis","Breakdown of red cells in a sample, releasing contents that distort results.",["hemolyzed"]],
["Accuracy","Closeness of a result to the true value.",[]],
["Precision","Closeness of repeated results to each other.",[]],
["Sensitivity","Proportion of people with the disease who test positive: TP/(TP+FN).",[]],
["Specificity","Proportion of people without the disease who test negative: TN/(TN+FP).",[]],
["Positive predictive value","Proportion of positive results that are true positives: TP/(TP+FP); falls with prevalence.",["PPV"]],
["Negative predictive value","Proportion of negative results that are true negatives: TN/(TN+FN).",["NPV"]],
["Prevalence","Proportion of a population that has the condition; sets the pretest probability.",["pretest probability"]],
["Decision threshold","Cut-off value separating positive from negative results.",["cut-off","cutoff"]],
["ROC curve","Plot of sensitivity against 1 − specificity across all thresholds.",["receiver operating characteristic"]],
["Area under the curve","Summary of a ROC curve: 0.5 useless, 1.0 perfect.",["AUC"]],
["Reference interval","Central 95% of results from a healthy reference population.",["RI","reference range","normal range"]],
["Choosing Wisely","Clinician-led campaign to reduce unnecessary tests and treatments.",["Choosing Wisely Canada"]],
["Overuse","Testing or treating when not indicated, or repeating too often.",[]],
["Testing cascade","Chain of further tests and treatments triggered by an initial, often incidental, finding.",["cascade"]],
["Hospital-acquired anemia","Anemia caused partly by blood drawn for tests during an admission.",[]],
["Informed consent","Agreement to a test or treatment given by a capable, informed patient, freely.",["consent"]],
["Capacity","Ability to understand information and appreciate the consequences of a decision.",[]],
["Confidentiality","Duty to share a patient's information only with their consent or as law requires.",[]],
["ABCDE (results)","Advance preparation, Build environment, Communicate well, Deal with reactions, Encourage and validate emotions.",[]],
["Brain-to-brain loop","The full testing cycle from the physician's order to the physician's interpretation and action.",[]],
["Interference","Substance in a sample (hemolysis, lipemia, bilirubin, antibodies) that distorts an assay.",["lipemia","icterus","heterophilic antibodies"]],
["Critical value","Result so abnormal it must be reported to the clinician immediately.",["panic value"]]
]);

// Week 6 · glossary
BK.gloss.push(...[
["Diagnostic pathway","Ordered approach to a presenting problem: check stability, then history, physical exam and investigations.",[]],
["VITAMIN C & D","Differential diagnosis template: vascular, infection/inflammation, trauma, autoimmune, metabolic, iatrogenic, neoplasm, congenital/cyst, degenerative.",["VITAMIN CD"]],
["Iatrogenic","Caused by a medical examination or treatment.",[]],
["Breast cyst","Fluid-filled sac in the breast, well circumscribed with smooth margins; collapses when drained.",["cyst"]],
["Fibrocystic change","Non-neoplastic lumpy, nodular breast change (fibrous tissue, cysts, epithelial change) with cyclical tenderness.",["fibrocystic breast"]],
["Breast abscess","Collection of pus in the breast; red, hot, swollen, tender, typically during breastfeeding.",["abscess"]],
["Fibroadenoma","Common benign neoplasm of the breast, usually a single mobile nodule.",["FA"]],
["Fat necrosis","Death of fat tissue after trauma, which can form a firm breast lump.",[]],
["Gynecomastia","Benign enlargement of male breast tissue; not cancer.",["gynaecomastia"]],
["Inflammatory breast cancer","Breast cancer involving skin lymphatics, giving a red, swollen breast; urgent.",[]],
["Peau d'orange","Orange-peel dimpling of breast skin from lymphatic blockage by cancer.",[]],
["B symptoms","Constitutional symptoms of cancer: fevers, night sweats, weight loss.",["constitutional symptoms"]],
["Paraneoplastic syndrome","Rare disorder caused by a tumour's hormones or an immune response to it, at a site away from the tumour.",[]],
["Febrile neutropenia","Fever with a very low neutrophil count, often after chemotherapy; an oncologic emergency.",[]],
["Spinal cord compression","Pressure on the cord, often from vertebral metastases; an oncologic emergency.",[]],
["Superior vena cava obstruction","Blockage of the SVC, often by a chest tumour, causing facial and arm swelling.",["SVC obstruction","SVC syndrome"]],
["Tumour lysis syndrome","Metabolic crisis (high potassium, phosphate, uric acid) when many tumour cells die at once.",["TLS"]],
["Hypercalcemia of malignancy","High calcium from bone metastases or tumour PTHrP.",[]],
["Disseminated intravascular coagulation","Widespread clotting and bleeding from consumption of clotting factors; can complicate cancer.",["DIC"]],
["Mass","General descriptor for a palpable lesion or marginated area on imaging; not always a neoplasm.",[]],
["Tumour","Latin for swelling; often used for a neoplasm and heard by patients as cancer.",["tumor"]],
["Screening imaging","Routine imaging of asymptomatic people at a set interval to detect cancer early.",[]],
["Diagnostic imaging","Imaging to work up symptoms or an abnormal screening result.",[]],
["Mammography","Low-energy x-ray of the breast used for screening and diagnosis.",["mammogram"]],
["Tomosynthesis","3D form of diagnostic mammography built from multiple low-dose images.",["3D mammography","DBT"]],
["Contrast-enhanced mammography","Diagnostic mammography with iodinated contrast to show enhancing lesions.",["CEM"]],
["Breast ultrasound","First imaging test for a palpable lump and in women under 30; screening alternative to MRI in high-risk women.",[]],
["Breast MRI","Used for high-risk screening and local staging of breast cancer.",[]],
["Localization wire","Wire or radioactive seed placed in a breast lesion to guide the surgeon.",["radioactive seed","bracketing"]],
["High risk (breast)","Gene carrier, first-degree relative of a carrier, ≥25% lifetime risk by a genetics clinic, or chest radiation before 30 and ≥8 years ago.",[]],
["IBIS","Risk model (Tyrer-Cuzick) estimating lifetime breast cancer risk from family and personal history.",["Tyrer-Cuzick"]],
["BOADICEA","Risk model for breast and ovarian cancer based on family history and genetics.",["CanRisk"]],
["ALARA","As Low As Reasonably Achievable: principle for keeping radiation dose minimal.",[]],
["Choosing Wisely","Campaign to reduce unnecessary tests and treatments.",[]],
["Image Gently","Campaign to reduce radiation dose in children's imaging.",[]],
["Millisievert","Unit of effective radiation dose.",["mSv"]],
["Contrast-associated acute kidney injury","Kidney injury following iodinated or gadolinium contrast.",["CA-AKI","contrast nephropathy"]],
["Nephrogenic systemic fibrosis","Rare fibrosing disease of skin and organs linked to gadolinium in kidney failure.",["NSF"]],
["Extravasation","Leak of injected contrast or drug into the soft tissues outside the vein.",[]],
["Fine needle aspiration biopsy","Sampling cells with a thin (22 G or smaller) needle; alcohol fixative.",["FNAB","FNA"]],
["Needle core biopsy","Sampling a core of tissue with a 21 G or larger needle; formalin fixed; preferred for breast cancer.",["NCB","core biopsy"]],
["Punch biopsy","Circular blade biopsy of skin.",[]],
["Excisional biopsy","Surgical removal of a whole lesion for diagnosis.",["incisional biopsy"]],
["SBR grade","Scarff-Bloom-Richardson (Nottingham) grade of breast cancer from tubules, nuclei and mitoses.",["Nottingham grade"]],
["Metaplasia","Replacement of one mature cell type by another.",[]],
["Dysplasia","Disordered, abnormal growth of cells within an epithelium; graded mild to severe; not invasive.",[]],
["Neoplasia","New, autonomous growth of tissue.",["neoplasm"]],
["Carcinoma in situ","High-grade dysplasia through the full epithelium with an intact basement membrane.",["CIS"]],
["Basement membrane","Thin layer under epithelium; cancer must breach it to invade.",[]],
["Invasive carcinoma","Carcinoma that has broken through the basement membrane into underlying tissue.",[]],
["Carcinoma","Malignant neoplasm of epithelium.",[]],
["Squamous cell carcinoma","Carcinoma of squamous (skin-type) epithelium.",["SCC"]],
["Adenocarcinoma","Carcinoma of glandular epithelium.",[]],
["Sarcoma","Malignant neoplasm of connective tissue, nerve or muscle.",[]],
["Lymphoma","Malignant neoplasm of lymphocytes, usually forming masses in nodes.",[]],
["Leukemia","Malignant neoplasm of blood-forming cells, mainly in blood and marrow.",["leukaemia"]],
["Melanoma","Malignant neoplasm of melanocytes.",[]],
["Benign","Neoplasm that does not invade or spread.",[]],
["Malignant","Neoplasm that invades and can spread to other sites.",[]],
["Metastasis","Spread of cancer to a distant site.",["metastases"]],
["Hematogenous spread","Spread of cancer through blood vessels.",[]],
["Lymphatic spread","Spread of cancer through lymphatic channels to lymph nodes.",[]],
["Grade","How abnormal tumour cells look compared with normal; indicates likely behaviour.",["differentiation"]],
["Well differentiated","Tumour cells resemble normal tissue; low grade.",[]],
["Poorly differentiated","Tumour cells barely resemble normal tissue; high grade.",[]],
["Stage","Extent of a cancer's spread, from exam, imaging and pathology.",[]],
["TNM","Staging system: tumour size, node status, metastasis.",[]],
["Carcinogen","An agent that causes cancer: chemical, radiation or viral/microbial.",[]],
["Human papillomavirus","Virus causing cervical, anal and oropharyngeal cancers; high-risk types 16, 18, 45.",["HPV"]],
["Epstein-Barr virus","Herpesvirus linked to nasopharyngeal cancer, Burkitt and Hodgkin lymphoma, PTLD.",["EBV"]],
["HHV8","Herpesvirus causing Kaposi sarcoma, usually with HIV.",["KSHV"]],
["HTLV-1","Retrovirus causing adult T-cell lymphoma.",[]],
["Helicobacter pylori","Stomach bacterium causing gastric cancer.",["H. pylori"]],
["Precursor lesion","Premalignant change that can progress to cancer; a target for screening.",[]],
["Atypical hyperplasia","Proliferation of abnormal-looking cells in breast ducts or lobules; a precursor lesion.",[]],
["Ductal carcinoma in situ","Carcinoma in situ of the breast ducts.",["DCIS"]],
["Carcinogenesis","Multistep process by which a normal cell becomes a cancer.",[]],
["Hallmarks of cancer","Capabilities cancer cells acquire (Hanahan and Weinberg): growth signals, anti-growth insensitivity, apoptosis evasion, limitless replication, angiogenesis, invasion.",[]],
["Apoptosis","Programmed, orderly cell death.",[]],
["Hayflick limit","Number of divisions (~60–70) a normal cell can make before stopping.",[]],
["Telomerase","Enzyme that rebuilds telomeres, letting cancer cells divide indefinitely.",["telomeres"]],
["Angiogenesis","Formation of new blood vessels.",["angiogenic switch"]],
["Seed and soil","Paget's idea that metastasis depends on cancer cell and host organ together.",[]],
["Proto-oncogene","Normal gene promoting growth; gain-of-function mutation turns it into an oncogene.",[]],
["Oncogene","Mutated growth-promoting gene that can transform a cell; one hit suffices.",[]],
["Tumour suppressor gene","Gene that restrains growth or repairs DNA; both copies must be lost.",["TSG","tumor suppressor"]],
["Two-hit hypothesis","Knudson: both alleles of a tumour suppressor must be inactivated; hereditary cases inherit the first.",["Knudson"]],
["p53","Tumour suppressor guarding the genome; the commonest route to apoptosis evasion.",["TP53"]],
["Philadelphia chromosome","t(9;22) creating the BCR-ABL1 fusion in CML.",["BCR-ABL1"]],
["Imatinib","Tyrosine kinase inhibitor targeting BCR-ABL1 in CML.",["Gleevec"]],
["Immune checkpoint inhibitor","Drug that blocks PD-1 or PD-L1 (or CTLA-4) so T cells can attack tumour.",["PD-1","PD-L1"]],
["Targeted therapy","Drug aimed at a specific gene, protein or tumour environment.",[]],
["Endocrine therapy","Hormone-blocking treatment for hormone-sensitive cancers.",["hormonal therapy"]],
["Sporadic cancer","Cancer from somatic mutations, not inherited.",[]],
["Familial cancer","Clustering of cancer in a family from shared genes and environment.",[]],
["Hereditary cancer","Cancer due to a germline mutation, inherited in Mendelian fashion.",[]],
["Germline mutation","Mutation present in every cell, including eggs or sperm.",[]],
["Somatic mutation","Mutation acquired in a body cell; not inherited.",[]],
["BRCA1","Tumour suppressor on chromosome 17 repairing double-strand DNA breaks.",[]],
["BRCA2","Tumour suppressor on chromosome 13 repairing double-strand DNA breaks.",[]],
["HBOC","Hereditary breast and ovarian cancer syndrome (BRCA1/2).",[]],
["PALB2","Breast cancer gene that partners with BRCA2.",[]],
["RET","Proto-oncogene; germline mutation causes familial medullary thyroid carcinoma.",[]],
["Risk-reducing salpingo-oophorectomy","Removal of tubes and ovaries to lower cancer risk; by 35 (BRCA1) or 40 (BRCA2).",["RRSO","BSO"]],
["Prophylactic mastectomy","Removal of the breasts to reduce cancer risk.",[]],
["Penetrance","Proportion of carriers of a variant who express the trait.",[]],
["Founder mutation","Variant common in a population descended from a small group of ancestors.",[]],
["Ashkenazi Jewish","Ancestry in which about 1 in 40 carry a BRCA1 or BRCA2 founder mutation.",[]],
["Pedigree","Family tree recording disease across generations.",["family tree"]],
["Panel testing","Sequencing many cancer genes at once.",["multigene panel"]],
["Frameshift","Insertion or deletion not divisible by 3 that shifts the reading frame.",[]],
["Missense variant","Single-base change substituting one amino acid.",[]],
["Variant of uncertain significance","Variant whose effect on disease is unknown; does not change management.",["VUS"]],
["ACMG classification","Five-tier variant classes: pathogenic, likely pathogenic, VUS, likely benign, benign.",[]],
["ClinVar","Public database of variant interpretations.",[]],
["Presymptomatic testing","Genetic testing of an unaffected at-risk relative.",["predictive testing"]],
["Genetic counselling","Process of risk assessment, education and consent around genetic testing.",[]],
["Familial adenomatous polyposis","APC syndrome with hundreds of colon polyps; sigmoidoscopy from age 10.",["FAP"]],
["Screening","Testing asymptomatic people to detect early disease or precancer.",[]],
["Wilson and Jungner criteria","1968 WHO principles for screening programs.",[]],
["Sensitivity","Proportion of people with disease who test positive.",[]],
["Specificity","Proportion of people without disease who test negative.",[]],
["Overdiagnosis","Diagnosis of a cancer that would never have caused symptoms or death.",[]],
["OBSP","Ontario Breast Screening Program.",[]],
["FIT","Fecal immunochemical test for blood in stool; CRC screening every 2 years at 45–74.",["fecal immunochemical test"]],
["Colposcopy","Magnified exam of the cervix with biopsy of abnormal areas.",[]],
["Reflex cytology","Lab automatically examines cervical cells when HPV is positive for non-16/18/45 types.",[]],
["PSA","Prostate-specific antigen blood test.",["prostate-specific antigen"]],
["Shared decision-making","Clinician and patient decide together after discussing benefits and harms.",[]],
["ERSPC","European Randomized Study of Screening for Prostate Cancer.",[]],
["Pathology requisition","Consultation form sent with a specimen, including clinical information.",["requisition"]],
["GIGO","Garbage in, garbage out: report quality depends on information given.",[]],
["Synoptic report","Standardized checklist-format pathology report.",[]],
["Suspicious for malignancy","Report phrase: probably cancer but not definite.",[]],
["Atypia","Cells that look abnormal but not definitely malignant.",[]],
["Multidisciplinary team meeting","Meeting of specialists to review complex cases.",["MDT","tumour board"]],
["Clinicopathological non-concordance","Pathology result that doesn't fit the clinical picture.",[]],
["Margin","Edge of a resected specimen; positive or close margins need more treatment.",[]],
["Sentinel lymph node","First node draining a tumour; biopsied to stage.",[]],
["Estrogen receptor","Hormone receptor on breast cancer cells; predicts response to endocrine therapy.",["ER"]],
["Progesterone receptor","Hormone receptor on breast cancer cells.",["PR"]],
["HER2","Growth factor receptor amplified in some breast cancers; target of trastuzumab.",["HER2/neu","Herceptin"]],
["Triple-negative breast cancer","ER-, PR- and HER2-negative breast cancer; aggressive even when small.",[]],
["Neoadjuvant therapy","Treatment before surgery to shrink a tumour; curative intent.",[]],
["Adjuvant therapy","Treatment after surgery to treat micrometastases; curative intent.",[]],
["Palliative therapy","Treatment to control disease and symptoms, not to cure.",[]],
["Oligometastases","A small number of metastases that may be treated with curative intent.",[]]
]);

// Week 7 · glossary
BK.gloss.push(...[
["Ageism","Negative or positive stereotypes, prejudice or discrimination toward older people based on age or being seen as old.",[]],
["Healthy aging","A life-long process of optimizing opportunities to preserve health, wellness, independence and quality of life (Health Canada).",[]],
["Life span","The maximum age a species can reach, set by its oldest documented member; 122 years in humans.",["lifespan"]],
["Life expectancy","The average number of years a person can expect to live, based on year of birth and current age.",[]],
["Centenarian","A person aged 100 or older; about 1 in 10,000 in Western populations, mostly women.",["centenarians"]],
["Strehler's criteria","The five features a change must have to count as normal aging: cumulative, progressive, universal, intrinsic, deleterious.",["Strehler criteria"]],
["Age related change","A change that occurs universally in a species as individuals age.",["age-related change","age related changes"]],
["Usual aging","The rise in susceptibility to and prevalence of certain diseases with advanced age.",[]],
["Disease related change","A change caused by disease rather than by growing older; not universal.",["disease-related change"]],
["Homeostenosis","Age-related narrowing of homeostatic ability because functional reserve shrinks.",[]],
["Presbycusis","Age-related high-frequency hearing loss; a normal age change.",[]],
["Osteopenia","Lower than normal bone mass; a normal age change, unlike osteoporosis.",[]],
["Sarcopenia","Loss of muscle tissue; a sign of frailty.",[]],
["Orthostatic hypotension","A fall in blood pressure on standing; more common with age because baroreceptors respond less.",[]],
["Nocturia","Waking at night to pass urine; age changes in ADH and urine concentration contribute.",[]],
["Diastolic dysfunction","Stiffer, slower-relaxing ventricles; a normal cardiovascular age change.",[]],
["Geriatric 5Ms","Framework for assessing older adults: Mind, Mobility, Medications, Multicomplexity, Matters most.",["5Ms"]],
["Multicomplexity","The burden and interaction of multiple conditions and their control in an older adult.",[]],
["Comprehensive Geriatric Assessment","A structured multidomain assessment of an older adult, shown to reduce deaths and nursing home admission.",["CGA"]],
["Collateral history","History taken from someone who knows the patient well, essential when assessing cognition.",[]],
["Basic activities of daily living","Self-care tasks: dressing, eating, ambulating, toileting, hygiene (DEATH).",["BADLs","BADL","ADLs"]],
["Instrumental activities of daily living","Complex tasks needing higher cognition: shopping, housekeeping, accounting, food preparation, telephone (SHAFT), plus driving and medications.",["IADLs","IADL"]],
["Adherence","The extent to which a patient takes medication as prescribed.",[]],
["Pill count","Comparing pills dispensed with pills left to estimate adherence.",[]],
["Dosette","A compartment box that organizes pills by day and time.",["dosette box"]],
["Blister pack","Pharmacy-sealed packaging of doses by day and time to aid adherence.",["blister packs"]],
["Drug allergy","An abnormal immune reaction to a drug, usually type 1 hypersensitivity, from rash to anaphylaxis.",[]],
["Drug intolerance","A non-immune adverse effect such as nausea, diarrhea or delirium.",[]],
["Ontario Drug Benefit","Ontario's public drug plan for people under 25 or over 65, in long-term care or on home care.",["ODB"]],
["Power of attorney","A person legally appointed to make decisions (personal care or property) if the patient cannot.",["POA"]],
["Advance care planning","Discussing and recording a person's wishes for future care.",["advance directive","advance directives"]],
["Clinical Frailty Scale","Canadian tool that screens for frailty and grades its severity from 1 to 9.",["CFS"]],
["Timed Up and Go","Gait and balance test timing a patient rising from a chair, walking and sitting back down.",["TUG"]],
["Months of the Year Backwards","Bedside attention test; more than one error before January prompts a delirium assessment.",["MOTYB"]],
["Confusion Assessment Method","A structured tool for diagnosing delirium.",["CAM"]],
["Erikson's psychosocial stages","Theory that personality develops through a series of crises across life; late adulthood is integrity vs despair.",[]],
["Integrity vs despair","Erikson's late-adulthood crisis; resolved by satisfaction with a life well lived.",[]],
["Emotional control model","Idea that older adults are better at damping negative emotions and maintaining positive ones.",[]],
["Resilience","Maintaining adaptive behaviour and positive emotion under stress and recovering from adversity.",[]],
["Selective optimization","Rescaling one's goals to match limitations and the demands of the environment.",[]],
["Neuroticism","A personality trait marked by anger, anxiety, irritability and low mood; a risk factor for depression.",[]],
["Rumination","Repetitive dwelling on distress; a psychological risk factor for late-life depression.",[]],
["Late-life depression","Depression in older adults; often presents with cognitive or somatic complaints rather than sadness.",["LLD"]],
["Bereavement","Loss of a loved one through death; more than triples the risk of late-life depression.",[]],
["Depression-executive dysfunction syndrome","Late-life depression with poor executive function linked to frontal and subcortical lesions.",[]],
["Pseudodementia","Cognitive impairment due to depression; about half progress to dementia within 5 years.",[]],
["Somatization","Expressing distress as physical symptoms, such as bowel or pain complaints.",[]],
["SIGECAPS","Mnemonic for depressive symptoms: sleep, interest, guilt, energy, concentration, appetite, psychomotor, suicidality.",[]],
["PHQ-9","Nine-item self-report depression screen; cut-off 10 gives 88% sensitivity and specificity.",["PHQ-2","Patient Health Questionnaire"]],
["Geriatric Depression Scale","Self-rated yes/no depression screen for older adults without significant dementia (GDS-30, GDS-15).",["GDS","GDS-15","GDS-30"]],
["Cornell Scale for Depression in Dementia","19-item depression scale using caregiver and patient interviews, for people with dementia.",["Cornell scale","Cornell"]],
["USPSTF","US Preventive Services Task Force; advises periodic depression screening of adults over 60.",[]],
["Cognitive screening test","A brief test that detects objective cognitive change; not diagnostic.",[]],
["MMSE","Mini-Mental State Examination: ~7 minutes, out of 30, below 24 suggests impairment; insensitive to MCI.",["Mini-Mental State Examination"]],
["MoCA","Montreal Cognitive Assessment: ~10 minutes, out of 30, 26 or more normal; sensitive to MCI.",["Montreal Cognitive Assessment"]],
["Mini-Cog","Screen combining uncued recall of three words with a clock draw.",[]],
["RUDAS","Rowland Universal Dementia Assessment Scale: out of 30, based on life skills, least culturally biased.",[]],
["Serial 7s","Subtracting 7 repeatedly from 100; each subtraction is scored independently on the MoCA.",["serial sevens"]],
["Verbal fluency","Naming as many words as possible starting with a letter in 60 seconds; 11 or more earns the MoCA point.",["fluency"]],
["Abstraction","Identifying the category two items share, such as train and bicycle as transport.",[]],
["Delayed recall","Recalling learned words after a delay; on the MoCA only uncued recall scores.",[]],
["Retrieval deficit","Memory problem where information is stored but hard to access; improves with cues.",[]],
["Encoding deficit","Memory problem where information is not stored; cues do not help.",[]],
["Three Ds","Delirium, depression and dementia: the differential for cognitive change in older adults.",["3 Ds"]],
["Mild cognitive impairment","Subjective and objective cognitive decline with function preserved; minor neurocognitive disorder.",["MCI","minor neurocognitive disorder"]],
["Dementia","Umbrella term for diseases causing progressive cognitive decline that interferes with independence; major neurocognitive disorder.",["major neurocognitive disorder"]],
["Neurocognitive disorder","DSM-5 term for dementia (major) and MCI (minor).",["NCD"]],
["Alzheimer dementia","The most common type of dementia.",["Alzheimer disease","AD"]],
["Lancet Commission","Expert group whose 2024 report lists 14 modifiable dementia risk factors accounting for up to 45% of cases.",[]],
["Great mimickers","Conditions that imitate dementia: delirium, depression, drugs, metabolic disorders.",[]],
["Anticholinergic","Drug that blocks acetylcholine; can cause confusion that mimics dementia.",["anticholinergics"]],
["Canadian Consensus Conference on Dementia","Guidelines recommending CBC, TSH, electrolytes, calcium, glucose and B12 in a dementia workup.",["CCCD"]],
["Normal pressure hydrocephalus","Enlarged ventricles causing gait disturbance, urinary incontinence and cognitive change; an indication for imaging.",["NPH"]],
["BRAIN","Mnemonic for neuroimaging indications in dementia: bleeding risk, abnormal presentation, intracranial lesion, NPH.",[]],
["BPSD","Behavioural and psychological symptoms of dementia, such as agitation, aggression, hallucinations and delusions.",[]],
["DICE","Approach to BPSD: Describe, Investigate, Create a plan, Evaluate.",[]],
["Cholinesterase inhibitor","Drug class that may slow dementia progression by raising acetylcholine.",["cholinesterase inhibitors"]],
["NMDA receptor antagonist","Drug class that may slow dementia progression.",["NMDA antagonist"]],
["Antipsychotic","Drug class reserved as a last resort for BPSD because of falls, stroke and death.",["antipsychotics"]],
["Asymptomatic bacteriuria","Bacteria in the urine without symptoms; should not be treated with antibiotics in older adults.",[]],
["Choosing Wisely Canada","Campaign listing tests and treatments to question; the geriatrics list has five items.",["Choosing Wisely"]],
["Respite","Short-term care that gives a caregiver a break.",[]],
["Elder abuse","Harm or exploitation of an older adult, including financial fraud.",[]],
["Delirium","Acute, fluctuating disturbance of attention and awareness caused by a medical condition, drug or toxin.",[]],
["Hyperactive delirium","Agitated, restless delirium; about 25% of cases.",[]],
["Hypoactive delirium","Drowsy, quiet delirium; under-recognized.",[]],
["Mixed delirium","Delirium that fluctuates between hyperactive and hypoactive.",[]],
["4-AT","Delirium screen that takes under 2 minutes and needs no special training.",["4AT"]],
["Precipitant","A trigger that sets off a condition such as delirium in a vulnerable person.",["trigger"]],
["DIMES","Mnemonic for delirium triggers, used with the 3Ps (pain, pee, poop).",["3Ps"]],
["Frailty","Complex biological syndrome of decreased reserve and resistance to stressors, raising vulnerability to adverse outcomes.",[]],
["Comorbidity","Co-occurrence of two or more conditions or diseases.",[]],
["Deconditioning","Loss of muscle mass and strength from inactivity, common after hospitalization.",[]],
["Gait speed","Walking speed; below 1 metre per second is slow and a sign of frailty.",[]],
["Geriatric syndrome","A common non-specific presentation in older adults, such as falls, delirium, incontinence, weakness, functional decline or weight loss.",["geriatric syndromes"]],
["Atypical presentation","Disease presenting without its classic features, common in frail older adults.",[]],
["Fall","An event in which a person comes to rest inadvertently on the ground or floor (WHO).",["falls"]],
["Intrinsic fall risk factor","A factor within the person, such as poor balance, weakness, chronic illness, vision or cognitive impairment.",[]],
["Extrinsic fall risk factor","A factor outside the person, such as medications, alcohol, lighting, carpets, stairs, pets or weather.",[]],
["Interdisciplinary team","Different professions working together, sharing expertise to provide care.",["interprofessional team","multidisciplinary team"]],
["Occupational therapist","Assesses function, mobility, cognition and home and driving safety.",["OT"]],
["Physiotherapist","Assesses fall risk, gait aids and fear of falling.",["PT"]],
["Registered dietitian","Assesses nutrition risk, protein needs and supplements.",["RD","dietitian"]],
["Speech-language pathologist","Manages communication (word-finding) and swallowing problems.",["SLP"]],
["Personal support worker","Provides hands-on help with daily activities at home or in care.",["PSW"]],
["Retirement home","Privately paid housing with optional services such as meals and medication help.",[]],
["Long-term care","Nursing home giving full care; cost can be subsidized by Ontario.",["LTC","nursing home"]],
["Ontario Health atHome","Ontario's home care agency (formerly CCAC, then LHIN) providing nursing, therapy and personal support.",["Home Care","CCAC","LHIN"]],
["First Link","Alzheimer Society referral program offering education and support, mostly free.",[]],
["DriveAble","Parkwood Institute driving assessment for older adults with cognitive change.",[]],
["Adult day program","Daytime supervised program for people with dementia that gives caregivers respite.",["day program"]],
["Central nervous system","The brain and spinal cord.",["CNS"]],
["Peripheral nervous system","Cranial nerves, roots, plexus, nerves, neuromuscular junction and muscle.",["PNS"]],
["Grey matter","CNS tissue made of neuron cell bodies, such as the cortex and deep nuclei.",[]],
["White matter","CNS tissue made of myelinated axon tracts.",[]],
["Myelin","Insulating sheath around axons that speeds conduction and makes white matter white.",[]],
["Basal ganglia","Deep nuclei that integrate cortical activity into smooth movement and set its speed.",[]],
["Thalamus","Deep relay centre for most sensory input.",[]],
["Limbic system","Structures for emotion and memory: hippocampus, amygdala, cingulate.",[]],
["Cerebellum","Structure that coordinates limb movement, gait, speech and swallowing.",[]],
["Dominant hemisphere","The hemisphere holding language; the left in almost all right-handers.",[]],
["Cauda equina","Bundle of lumbar and sacral nerve roots below the end of the spinal cord (about L1).",[]],
["Anterior horn cell","Motor neuron in the spinal cord whose axon runs to muscle.",["AHC"]],
["Neuromuscular junction","Synapse between motor nerve and muscle; lesions cause eye and swallowing weakness.",["NMJ"]],
["Upper motor neuron","Motor pathway in the brain or cord; lesions cause spasticity, hyperreflexia and Babinski sign.",["UMN"]],
["Lower motor neuron","Motor pathway from anterior horn cell to muscle; lesions cause atrophy, hyporeflexia and fasciculations.",["LMN"]],
["Spasticity","Increased muscle tone; an upper motor neuron sign.",[]],
["Babinski sign","Upgoing (extensor) plantar response; an upper motor neuron sign.",["extensor plantar"]],
["Fasciculations","Visible muscle twitches; a lower motor neuron sign.",[]],
["Parkinsonism","Slow movement, rigidity and difficulty starting movement from basal ganglia dysfunction, without weakness.",[]],
["Dorsal columns","Spinal tracts for vibration and proprioception, crossing in the medulla.",["dorsal column"]],
["Spinothalamic tract","Spinal tract for pain and temperature, crossing on entering the cord.",[]],
["Optic chiasm","Where fibres from the nasal half of each retina cross, so each optic tract carries the opposite visual field.",[]],
["Hemiparesis","Weakness of one side of the body.",[]],
["Quadriparesis","Weakness of all four limbs; suggests a cervical cord lesion.",[]],
["Paraparesis","Weakness of both legs; suggests thoracic cord or lumbar roots.",[]],
["Myotome","Group of muscles supplied by one nerve root.",[]],
["Localization","Using symptoms and signs to work out where in the nervous system a lesion lies.",[]]
]);

// Week 8 · glossary
BK.gloss.push(...[
["Drug","Any substance that changes a physiological or biochemical function in the body.",["medication"]],
["Pharmacology","The study of how drugs interact with living systems.",[]],
["Pharmacodynamics","What the drug does to the body: binding to targets, and the relationship between dose and response.",["PD"]],
["Pharmacokinetics","What the body does to the drug: absorption, distribution, metabolism and excretion.",["PK"]],
["Pharmacotherapeutics","The use of drugs to prevent, treat or diagnose disease.",["therapeutics"]],
["Toxicology","The study of the harmful effects of chemicals, including drugs at excessive doses.",[]],
["Clinical pharmacology","The study of drugs in people, linking dose and plasma concentration to effect in order to guide dosing.",[]],
["Ligand","Any molecule that binds to a receptor or other target.",["ligands"]],
["Receptor","A macromolecule, usually a protein, whose binding by a ligand produces a cellular response.",["receptors"]],
["Drug target","The molecule a drug binds to produce its effect: a receptor, enzyme, ion channel or transporter.",["target"]],
["Agonist","A drug that binds a receptor and activates it, producing a response.",["agonists"]],
["Antagonist","A drug that binds a receptor without activating it, blocking the action of an agonist.",["antagonists"]],
["Full agonist","An agonist that produces the maximum possible response of the system.",[]],
["Partial agonist","An agonist that cannot produce the maximum response however high the dose; it reduces the response when a full agonist is present.",["partial agonists"]],
["Inverse agonist","A drug that reduces the constitutive (baseline) activity of a receptor below its unstimulated level.",[]],
["Competitive antagonist","An antagonist binding reversibly at the agonist site; it shifts the dose-response curve to the right without lowering Emax, and is surmountable by more agonist.",["surmountable antagonist"]],
["Non-competitive antagonist","An antagonist acting at another site or irreversibly; it lowers Emax and cannot be overcome by more agonist.",["noncompetitive antagonist","insurmountable antagonist"]],
["Affinity","How tightly a drug binds its receptor, quantified by Kd; a lower Kd means higher affinity.",[]],
["Kd","The dissociation constant: the concentration of drug occupying half the receptors; an index of affinity.",["dissociation constant"]],
["Efficacy","The maximum effect a drug can produce, read as Emax on a dose-response curve.",[]],
["Emax","The plateau of a dose-response curve: the maximal response achievable.",[]],
["Potency","The dose or concentration needed to produce a given effect, read as EC50; a potent drug works at a small dose.",[]],
["EC50","The concentration producing 50% of the maximal response; the standard measure of potency.",[]],
["Dose-response curve","A plot of effect against dose; usually sigmoid when dose is plotted on a logarithmic scale.",["dose response curve","concentration-response curve"]],
["Graded dose-response","A curve showing the increasing magnitude of response in one individual or tissue as dose rises.",[]],
["Quantal dose-response","A curve showing the proportion of a population responding (or showing toxicity) at each dose.",["quantal curve"]],
["ED50","The dose producing the desired effect in 50% of a population.",[]],
["TD50","The dose producing a defined toxic effect in 50% of a population.",[]],
["LD50","The dose that is lethal in 50% of a test population.",[]],
["Therapeutic index","TD50 divided by ED50; a larger value means a safer margin between effect and toxicity.",["TI"]],
["Therapeutic window","The range of doses or concentrations that are effective without being toxic.",["therapeutic range"]],
["Margin of safety","The gap between the effective and harmful dose for a drug; narrow margins mean toxicity at ordinary doses.",[]],
["Receptor occupancy","The fraction of receptors bound by drug at a given concentration.",["occupancy"]],
["Spare receptors","Receptors in excess of the number needed for a maximal response, so the response curve lies left of the occupancy curve.",["receptor reserve"]],
["Constitutive activity","Receptor signalling that occurs without any agonist bound.",[]],
["Ligand-gated ion channel","A receptor that is itself an ion channel, opening within milliseconds of ligand binding (e.g. nicotinic, GABA-A).",["ionotropic receptor"]],
["G-protein coupled receptor","A seven-transmembrane receptor signalling through G proteins and second messengers over seconds.",["GPCR"]],
["Enzyme-linked receptor","A receptor with intrinsic or associated enzyme (often kinase) activity, signalling over seconds to minutes.",["kinase-linked receptor","receptor tyrosine kinase"]],
["Nuclear receptor","An intracellular receptor that alters gene transcription, producing effects over hours to days.",["intracellular receptor"]],
["Desensitization","A reduced response to continued or repeated stimulation of a receptor.",["desensitisation"]],
["Down-regulation","A reduction in receptor number after prolonged agonist exposure.",["downregulation"]],
["Up-regulation","An increase in receptor number after prolonged blockade or absence of agonist.",["upregulation"]],
["Tolerance","A diminished effect of a drug after repeated administration, requiring a higher dose.",[]],
["Tachyphylaxis","Rapid loss of response after a few doses given in quick succession.",[]],
["ADME","Absorption, distribution, metabolism and excretion: the four stages of a drug's passage through the body.",[]],
["Absorption","Movement of a drug from its site of administration into the bloodstream.",[]],
["Bioavailability","The fraction of an administered dose reaching the systemic circulation unchanged; 100% for intravenous dosing.",["F"]],
["First-pass metabolism","Metabolism of an orally absorbed drug by gut wall and liver before it reaches the systemic circulation.",["first pass effect","presystemic metabolism"]],
["Enteral route","Administration via the gastrointestinal tract (oral, sublingual, rectal).",[]],
["Parenteral route","Administration bypassing the gastrointestinal tract (intravenous, intramuscular, subcutaneous and others).",[]],
["Sublingual administration","Placing a drug under the tongue for rapid absorption that avoids first-pass metabolism.",[]],
["Transdermal administration","Delivery through intact skin, usually by patch, giving slow sustained absorption without first pass.",[]],
["Ion trapping","Accumulation of an ionised drug on the side of a membrane where the pH favours its charged form.",[]],
["Distribution","Movement of a drug from the blood into tissues and body compartments.",[]],
["Volume of distribution","The apparent volume needed to contain the amount of drug in the body at the measured plasma concentration (Vd = amount / concentration).",["Vd","apparent volume of distribution"]],
["Protein binding","Reversible binding of a drug to plasma proteins such as albumin or alpha-1 acid glycoprotein; only free drug is active.",[]],
["Free drug","The unbound fraction of a drug in plasma, which is the part able to act and be eliminated.",["unbound drug"]],
["Blood-brain barrier","Tight endothelial junctions and transporters that restrict entry of drugs into the central nervous system.",["BBB"]],
["Metabolism","Chemical alteration of a drug, usually to a more water-soluble form for excretion; also called biotransformation.",["biotransformation"]],
["Phase I reaction","Oxidation, reduction or hydrolysis, largely by cytochrome P450 enzymes, making a drug more polar and often inactive.",["phase 1 metabolism"]],
["Phase II reaction","Conjugation (glucuronidation, sulfation, acetylation, glutathione or methyl transfer) that adds a polar group to aid excretion.",["phase 2 metabolism","conjugation"]],
["Cytochrome P450","A family of hepatic and intestinal enzymes carrying out most phase I drug oxidation; CYP3A4 handles the largest share of drugs.",["CYP","P450"]],
["CYP3A4","The most abundant drug-metabolising CYP, in liver and gut wall; the target of grapefruit juice, azole antifungals, macrolides and rifampin.",[]],
["CYP2D6","A highly polymorphic CYP with poor, intermediate, normal and ultra-rapid metaboliser phenotypes; activates codeine and metabolises tamoxifen.",[]],
["CYP2C9","A CYP metabolising S-warfarin and phenytoin; the *2 and *3 reduced-function variants occur in up to 18% of people.",[]],
["Enzyme induction","An increase in drug-metabolising enzyme amount or activity, lowering drug concentration and causing therapeutic failure (reversed for prodrugs).",["inducer"]],
["Enzyme inhibition","A decrease in drug-metabolising enzyme activity, raising drug concentration and causing toxicity (reversed for prodrugs).",["inhibitor"]],
["Prodrug","An inactive compound that must be metabolised to produce the active drug, e.g. codeine to morphine.",["prodrugs"]],
["Glucuronidation","A phase II conjugation by UGT enzymes; immature in neonates, which underlies chloramphenicol grey baby syndrome.",["UGT"]],
["P-glycoprotein","An efflux transporter in gut, blood-brain barrier and kidney that pumps drugs out of cells; inhibition raises drug levels.",["P-gp"]],
["Excretion","Removal of drug and metabolites from the body, mainly in urine and bile.",[]],
["Glomerular filtration","Passive filtration of free drug at the glomerulus; one of the three renal handling processes.",[]],
["Tubular secretion","Active transport of drug from blood into the renal tubule, allowing clearance faster than filtration alone.",[]],
["Tubular reabsorption","Passive return of lipid-soluble, un-ionised drug from tubular fluid back into blood.",[]],
["Enterohepatic recycling","Biliary excretion of a drug or conjugate that is reabsorbed from the gut, prolonging its presence in the body.",["enterohepatic circulation"]],
["Clearance","The volume of plasma cleared of drug per unit time; total clearance is the sum of all routes.",["CL"]],
["First-order kinetics","Elimination of a constant fraction of drug per unit time, giving a defined half-life; the usual pattern.",["first order elimination"]],
["Zero-order kinetics","Elimination of a constant amount per unit time because the eliminating enzyme is saturated, as with ethanol, phenytoin and high-dose aspirin.",["zero order elimination","saturation kinetics"]],
["Half-life","The time for the plasma concentration to fall by half; t½ = 0.693 × Vd / CL, and independent of dose in first-order kinetics.",["t1/2","elimination half-life"]],
["Cmax","The peak plasma concentration after a dose, where absorption rate equals elimination rate.",["peak concentration"]],
["Tmax","The time at which the peak plasma concentration occurs.",[]],
["Minimum effective concentration","The lowest plasma concentration producing a therapeutic effect.",["MEC"]],
["Toxic concentration","The plasma concentration above which unacceptable adverse effects occur.",[]],
["Onset of action","The time from administration until the concentration reaches the minimum effective level.",[]],
["Duration of action","The time the plasma concentration remains above the minimum effective concentration.",[]],
["Steady state","The state where the rate of drug administration equals the rate of elimination, reached after three to five half-lives regardless of dose.",["Css"]],
["Loading dose","An initial larger dose calculated as target concentration × Vd, used to reach therapeutic levels quickly when the half-life is long.",[]],
["Maintenance dose","The repeated dose that keeps peaks below the toxic concentration and troughs above the minimum effective concentration.",[]],
["Trough concentration","The concentration measured just before the next dose, used in therapeutic drug monitoring.",["trough level"]],
["Therapeutic drug monitoring","Measuring plasma concentrations to guide dosing of narrow therapeutic range drugs.",["TDM"]],
["Depot preparation","A formulation releasing drug slowly from an injection site to flatten peak-trough fluctuation.",["depot injection"]],
["Adverse drug reaction","A noxious or unintended response to a drug.",["ADR"]],
["Adverse drug event","Harm associated with the use of a medication, whether or not the drug is proven to be the cause.",["ADE"]],
["Side effect","A secondary, off-target pharmacological effect of a drug, which may or may not be harmful.",[]],
["Type A reaction","An augmented reaction arising from the drug's known pharmacology: predictable, dose-dependent, and 85 to 90% of all adverse drug reactions.",["type A ADR"]],
["Type B reaction","A bizarre reaction unrelated to known pharmacology: unpredictable, often immunologic or idiosyncratic.",["type B ADR"]],
["Hypersensitivity reaction","An immune-mediated adverse reaction; Type I is IgE-mediated true allergy, Types II to IV involve antibodies, complement or T cells and are often delayed.",["drug allergy"]],
["Pseudoallergic reaction","Direct activation of immune or inflammatory cells by a drug, without pre-formed antibodies or memory cells.",[]],
["Idiosyncratic reaction","An adverse reaction of unknown mechanism in a susceptible individual who cannot be identified in advance.",[]],
["On-target adverse effect","Harm from an augmented response at the drug's intended target, such as bleeding from warfarin.",["on target effect"]],
["Off-target adverse effect","Harm from binding a secondary, unintended target, such as beta-2 mediated bronchoconstriction from a beta blocker.",["off target effect"]],
["Drug-drug interaction","A clinical or pharmacological response to a drug combination that differs from the expected effects of the drugs alone.",["DDI","drug interaction"]],
["Perpetrator drug","In an interaction, the drug that alters the handling or effect of the other.",["precipitant drug"]],
["Victim drug","In an interaction, the drug whose concentration or effect is altered.",[]],
["Additive interaction","A combined effect equal to the sum of the individual effects.",[]],
["Synergistic interaction","A combined effect greater than the sum of the individual effects.",["synergy"]],
["Antagonistic interaction","A combined effect less than the sum of the individual effects, whether useful or harmful.",[]],
["Polypharmacy","The use of five or more (sometimes ten or more) medications; judged as appropriate or problematic rather than by number alone.",[]],
["Deprescribing","Planned, supervised reduction or withdrawal of a medication that is no longer beneficial or may be causing harm.",[]],
["Prescribing cascade","Treating an adverse drug effect as a new condition by adding another drug.",[]],
["P-drug","A personal drug, chosen in advance for a common indication and known thoroughly by the prescriber.",["P-drugs","personal formulary"]],
["STEPS","A filter for choosing a drug: Safety, Tolerability, Effectiveness, Price, Simplicity.",[]],
["Adherence","The extent to which a patient takes medication as agreed; averages about 50% for long-term therapy.",["compliance"]],
["Intentional non-adherence","A deliberate decision not to take a medication, often based on side effects, beliefs or cost.",[]],
["Unintentional non-adherence","Failure to take medication as prescribed through forgetting, complexity, dexterity or access problems.",[]],
["Homeostenosis","The progressive narrowing of physiological reserve with age, which makes adverse drug effects more likely.",[]],
["Pharmacogenomics","The study of how inherited variation alters drug response.",["pharmacogenetics"]],
["VKORC1","The gene for vitamin K epoxide reductase, warfarin's target; variants change sensitivity (a pharmacodynamic mechanism).",[]],
["Child-Turcotte-Pugh score","A grading system for the severity of liver disease, used to guide dose adjustment.",["Child-Pugh"]],
["Chronic kidney disease","Progressive, irreversible loss of nephrons, staged by GFR from 1 (>90) to 5 (<15 mL/min); reduces clearance of renally excreted drugs.",["CKD"]],
["Grey baby syndrome","Chloramphenicol toxicity in neonates from immature UGT2B7 glucuronidation, with cardiovascular collapse, hypotension and ashen-grey skin.",["gray baby syndrome"]],
["Kernicterus","Bilirubin brain injury in a neonate, which sulfonamides can precipitate by displacing bilirubin from albumin.",[]],
["Reye syndrome","Encephalopathy with liver failure in children, associated with aspirin use especially after viral illness.",["Reye's syndrome"]],
["Gasping syndrome","Neonatal toxicity from the excipient benzyl alcohol, through accumulation of benzoic acid.",[]],
["Ontogeny","The maturation of physiological processes with age, including the differing rates at which drug-metabolising enzymes and renal function develop.",[]],
["Generic name","The non-proprietary name of a drug, written in lower case and the same worldwide.",["non-proprietary name"]],
["Trade name","The proprietary, manufacturer-owned name of a product, written with a capital letter.",["brand name","proprietary name"]],
["Therapeutic objective","The measurable goal of treatment, agreed with the patient, against which the drug is judged and stopped.",[]]
]);

// Week 5 · study sheet (organised by idea, not by lecture)
BK.sheets[5]={center:"The well adult",sub:"How does the body hold pressure and volume steady, what happens when cells are injured, whom do we screen and for what, and how far can we trust and explain a test result?",
branches:[
{t:"Pressure and volume",q:"What sets blood pressure, and how do the brain, heart, kidney and hormones keep it and body water steady?",img:"img/w5-fluids-01_p7.jpg",cap:"RAAS: liver, kidney, lungs and adrenal working together",n:[
["Concentration","Dehydration → ↑ osmolality → brain osmoreceptors → <span class='k'>ADH</span> (kidney keeps water) + thirst. ADH also rises with low volume or BP."],
["Volume","Water follows <span class='k'>sodium</span>. Low BP and GFR → renin (JG cells) → angiotensin I → ACE (lungs) → <span class='k'>angiotensin II</span> → aldosterone (adrenal) → Na+ and water kept. Kidney prevents loss; it cannot replace volume."],
["The brake","Stretched atria and ventricles release <span class='k'>ANP/BNP</span>: natriuresis, diuresis, vasodilation, less sympathetic tone."],
["MAP","<span class='k'>MAP = DP + 1/3(SP − DP)</span> (120/80 → 93). MAP = CO × TPR; CO = HR × SV. Biggest drop across arterioles; veins hold 70% of blood."],
["Fast control","Baroreceptors (aortic arch, carotid sinus) → brain → HR and TPR. Sympathetic tone ~1 AP/s: more firing constricts (↑MAP), less dilates (↓MAP). Epinephrine α constricts, β2 dilates muscle, heart, liver."],
["Targets","Heart and Stroke: 120/80 low risk; 121-134/80-84 medium; <span class='k'>135+/85+ high</span> (also the home BP threshold)."]],
x:"Angiotensin II, vasopressin and epinephrine (α) constrict; ANF and epinephrine (β2) dilate."},
{t:"Body systems and nerve wiring",q:"How does the circulation serve every organ, and how do autonomic and pain pathways reach and return from them?",img:"img/w5-nervous-04_p30.jpg",cap:"Kidney pain referred to T10-L1",n:[
["Vessel wall","Intima (endothelium), <span class='k'>media (smooth muscle, thicker in arteries)</span>, externa (connective tissue). Coronary flow ≈ 5% of CO; occlusion = MI."],
["Fluid return","Lymph returns leaked protein (oncotic pressure); blockage → <span class='k'>edema</span>. Thoracic duct drains 3/4 of the body. All gut venous blood → portal system → liver."],
["Kidney and spleen","Afferent arteriole wider than efferent → filtration; <span class='k'>1% of filtrate becomes urine</span>. Red cells live 100-120 days; red pulp macrophages remove them."],
["Sympathetic","T1-L2/3; short pre, long post; white rami only T1-L2/3. Pathways: body wall, head and limbs, thorax (cardiopulmonary splanchnics), abdomen and pelvis (<span class='k'>pre-synaptic splanchnics, no chain synapse</span>)."],
["Parasympathetic","CN III, VII, IX, X and <span class='k'>S2-S4</span>; long pre, short post; none in spinal nerves (no skin or limb supply)."],
["Referred pain","Visceral pain runs back along the sympathetic path to the DRG and is felt in matching dermatomes (kidney T10-L1). Pelvic pain line: above → T11/12-L2; below → S2-S4."]]},
{t:"Cell injury, inflammation and repair",q:"How do cells respond to stress and injury, and how does tissue heal?",img:"img/w5-injury-05_p5.jpg",cap:"Adaptation, reversible injury, irreversible injury, death",n:[
["Adaptation","Hypertrophy (LVH), hyperplasia (liver regrowth), atrophy (cast), <span class='k'>metaplasia</span> (smoker's bronchus). Neurons and cardiac myocytes don't divide."],
["Death","<span class='k'>Necrosis</span>: membrane lost, leakage, inflammation. <span class='k'>Apoptosis</span>: programmed, tidy, no inflammation."],
["Inflammation","5 Rs: recognition, recruitment, removal, regulation, resolution. Vessels dilate and leak. Rubor, calor, dolor, tumor, functio laesa."],
["Healing","Regeneration needs dividing cells + intact scaffold; otherwise <span class='k'>scar</span>: angiogenesis → granulation tissue → remodelling. Diabetes, infection, steroids, poor supply slow repair."],
["Atherosclerosis","Endothelial dysfunction (<span class='k'>hemodynamic stress, hypercholesterolemia</span>) → foam cells → fatty streak → fibrofatty atheroma → rupture, thrombosis → MI, stroke, aneurysm, PVD."]]},
{t:"Screening the well adult",q:"Whom do we screen, for what, how often, and what do we do with the result?",img:"img/w5-phe-06_p29.jpg",cap:"Lipid screening and statin algorithm",n:[
["Approach","Periodic health encounter = <span class='k'>targeted by risk factors</span>. History, BMI and BP/HR, then only tests that change management."],
["Lipids","Men ≥40, women ≥50; non-fasting; every 5 y; Framingham. <span class='k'>&lt;10% lifestyle; 10-19% moderate statin; ≥20% high-potency statin ± ASA</span>."],
["Diabetes","Every 3 y from 40. <span class='k'>FPG ≥7.0 or A1C ≥6.5% = diabetes</span>; 6.1-6.9 / 6.0-6.4% = prediabetes."],
["Lifestyle","Sedentary is always a risk factor; BMI is rough. Smoking: 5 As. Poverty: 'making ends meet?' (sens 98%, spec 40%)."],
["Mental health","Ask at every visit; always ask about safety. <span class='k'>PHQ-9</span> (depression, 0-27), <span class='k'>GAD-7</span> (anxiety, 0-21), CAGE/AUDIT (alcohol), DAST-10 (drugs)."],
["Normal or disorder","4 Ps × bio/social/psych. Disorder = duration + distress/interference: MDD 2 weeks; anxiety disorder usually 6 months."]]},
{t:"Lab tests: performance and errors",q:"How good is this test, how likely is a positive to be real, and where could the result have gone wrong?",img:"img/w5-labmed-07_p18.jpg",cap:"The decision threshold trades sensitivity for specificity",n:[
["2×2","Sensitivity TP/(TP+FN); specificity TN/(TN+FP); PPV TP/(TP+FP); NPV TN/(TN+FN). Accuracy = near truth; precision = repeatable."],
["Prevalence","<span class='k'>PPV falls with prevalence</span>: 95/95 test → 16% at 1%, 89% at 30%. Screen sensitive, confirm specific."],
["Reference interval","Central 95% of healthy people; <span class='k'>5% of healthy fall outside</span>; ≥120 per partition; poor fit for children, elderly, pregnancy."],
["Errors","<span class='k'>Pre-analytical 60-70%</span> (ID, tube, order of draw, hemolysis, delay); analytical 5-15% (interference); post-analytical 15-25% (transcription, critical values)."],
["Discordant result","Define it → check each phase → call the lab → retest within intervals → maybe it's real. <span class='k'>Never diagnose from one test.</span>"],
["Choosing Wisely","Not rationing. Overuse and cascades harm; 50 mL drawn raises hospital anemia risk 20%. Clinician-led, evidence-based, executive-supported."]]},
{t:"Equity, value and explaining results",q:"Who misses out on care, is a screening programme worth it, and how do we share results fairly and safely?",img:"img/w5-prevention-13_p25.jpg",cap:"The cost-effectiveness plane",n:[
["Determinants","Born, grow, work, live, age. Health care ≈ 20% of health; socioeconomic factors ≈ 40%. Poorest fifth: ~11 fewer healthy years."],
["Equity","Inequity = unfair, avoidable. <span class='k'>Horizontal: equal for equals; vertical: more for greater need.</span> Seven pathway points, ending in amenable mortality."],
["Screening value","Change management? Who? Sequential tests. Count FP, FN, harms, events prevented. <span class='k'>Cheaper + better = clear winner; dearer + worse = reject.</span>"],
["Poverty tool","Screen everyone, treat poverty as a risk factor (raises pretest probability), intervene: tax filing unlocks benefits."],
["Consent","<span class='k'>Capacity, information, voluntariness</span>; form not essential; no fixed age in Ontario."],
["Results","Confidential: share only with consent. ABCDE: Advance preparation, Build environment, Communicate, Deal with reactions, Encourage emotions."]]}
]};

// Week 6 · study sheet (organised by idea, not by lecture)
BK.sheets[6]={center:"Cancer: from a lump to a diagnosis",sub:"What could the lump be, which test first, what makes a cell malignant, who is at inherited risk, who gets screened, and how do you read and share the report?",
branches:[
{t:"Working up a breast lump",q:"Is she stable, what do history and exam say, and what goes on the differential?",img:"img/w6-pathway-15_p26.jpg",cap:"A simple cyst: smooth, well circumscribed",n:[
["Pathway","Stable? (vitals, ABCs) → <span class='k'>history</span> (onset, change, pain, skin/nipple, cycle, family history) → <span class='k'>exam</span> (where, what, mobility, nodes, other breast) → investigations."],
["Template","<span class='k'>VITAMIN C &amp; D</span>; for the breast: abscess (I), fat necrosis (T), fibroadenoma or cancer (N), cyst/fibrocystic change (C)."],
["Filters","Young → benign more likely; <span class='k'>cancer risk rises with age</span>. Men: gynecomastia, rarely cancer. Breastfeeding: abscess. Common: cysts and fibrocystic change."],
["Benign clues","Cyst: smooth, collapses when drained. Fibrocystic: lumpy, <span class='k'>cyclical tenderness</span>. Abscess: red, hot, tender. Fibroadenoma: single benign nodule."],
["Worrying clues","Enlarging, painless, <span class='k'>firm, irregular, fixed</span>, no cyclical change, family history of breast/ovarian cancer, B symptoms. Urgent: peau d'orange, cord compression, SVC obstruction, hypercalcemia."],
["Words","Say lump, mass, swelling or lesion, not 'tumour'. Describe size, shape, surface/borders, colour, consistency."]],
x:"Kiaria, 34: 2 cm firm, irregular, fixed mass + maternal breast and ovarian cancer → malignancy #1."},
{t:"Choosing tests wisely",q:"Which imaging first, which needle, and what does each test cost?",img:"img/w6-diag2-14_p30.jpg",cap:"Effective dose vs natural background",n:[
["Screening vs diagnostic","Screening: asymptomatic, set interval. Diagnostic: <span class='k'>symptom or abnormal screen</span>."],
["Imaging order","Palpable lump or age &lt;30 → <span class='k'>ultrasound first</span> → mammography ± contrast or tomosynthesis. MRI: high-risk screening, local staging. <span class='k'>CT only to stage after biopsy</span>."],
["High risk","Gene carrier, FDR of carrier, <span class='k'>≥25% lifetime risk</span> (IBIS/BOADICEA), chest RT before 30 and ≥8 years ago."],
["Cost","Mammogram 0.4 mSv (7 weeks), chest CT 7 mSv (2 years), PET/CT 25 mSv (8 years). Contrast: allergy, <span class='k'>AKI</span>, extravasation. ALARA."],
["Needles","No blood test types a breast mass. <span class='k'>FNAB</span>: cells, ≤22 G, alcohol; neck or very ill. <span class='k'>Core</span>: tissue, ≥21 G, formalin; breast cancer (shows invasion)."],
["Choosing Wisely","Least invasive first; only tests that <span class='k'>change management</span>; no tests for learning or to please preceptors."]],
x:"Kiaria: US → mammogram; core of breast (invasive mammary carcinoma, SBR 2); FNAB of node negative (later a false negative)."},
{t:"What makes it cancer",q:"How does a normal cell become an invasive cancer, and what words describe it?",img:"img/w6-neoplasia-17_p15.jpg",cap:"Dysplasia → carcinoma in situ → invasion",n:[
["Names","Epithelium: <span class='k'>carcinoma</span> (squamous, adeno). Connective tissue: <span class='k'>sarcoma</span>. Blood: lymphoma, leukemia. Melanocytes: melanoma."],
["Ladder","Dysplasia (mild → severe) → <span class='k'>carcinoma in situ</span> (high-grade, intact basement membrane) → invasive. Only invasion allows spread."],
["Benign vs malignant","The one criterion: <span class='k'>invasion and spread</span>. Routes: local, lymphatic, hematogenous (colon → liver → lung)."],
["Grade vs stage","Grade = how abnormal cells look (well differentiated = low grade). Stage = extent (<span class='k'>TNM</span>), from exam + imaging + pathology."],
["Hallmarks","Own growth signals, ignore stop signals, <span class='k'>evade apoptosis (p53)</span>, immortality (telomerase), angiogenesis, invasion/metastasis."],
["Genes","Proto-oncogene → oncogene: one hit (Ras, myc, HER2, EGFR). <span class='k'>Tumour suppressor: two hits</span> (p53, Rb, PTEN, BRCA)."]],
x:"Carcinogenesis: initiation → promotion → transformation → progression, usually over years."},
{t:"Causes and burden",q:"How common is cancer, and what drives it?",img:"img/w6-macro-20_p17.jpg",cap:"Viral and microbial carcinogens",n:[
["Burden","<span class='k'>1 in 2</span> Canadians develop cancer, 1 in 4 die. Incidence: lung, breast, colorectum, prostate. <span class='k'>Lung kills most</span>."],
["Global","Stomach, liver and cervix matter more worldwide. High-income: <span class='k'>more incidence, less mortality</span>."],
["Risk factors","Non-modifiable: genetics, geography, reproductive history, age, precursors, ethnicity, sex. Modifiable: smoking, obesity, inactivity, diet, alcohol, tanning beds."],
["Carcinogens","Chemical, radiation, viral/microbial. <span class='k'>HPV</span> cervix/anus/oropharynx; HBV/HCV liver; EBV nasopharynx and lymphomas; <span class='k'>H. pylori</span> stomach."],
["Precursors","Breast: atypical hyperplasia → DCIS → invasive (ER+ low grade vs ER− high grade). Cervix: HPV → precancer (≥10 years) → SCC."],
["Treatment","Local: surgery, ablation, radiation. Systemic: chemo, endocrine, <span class='k'>targeted (imatinib for BCR-ABL1)</span>, immunotherapy (PD-1/PD-L1)."]],
x:"Precursor lesions are the window for prevention (HPV vaccine) and screening."},
{t:"Inherited risk",q:"Does this family carry a cancer gene, and what happens if it does?",img:"img/w6-genetics-16_p15.jpg",cap:"Knudson's two hits: sporadic vs hereditary",n:[
["Categories","Sporadic (most), familial (2–3× risk), <span class='k'>hereditary ~10%</span> (germline, Mendelian). Breast: 5–10% hereditary."],
["BRCA","BRCA1 (chr 17), BRCA2 (chr 13): AD tumour suppressors repairing DNA breaks. Breast ~70%; <span class='k'>ovarian 44% vs 17%</span>."],
["Red flags","<span class='k'>Breast &lt;50, ovarian &lt;60</span>, multiple primaries, many relatives on one side, a syndrome pattern, Ashkenazi ancestry (1 in 40)."],
["Report","ACMG: pathogenic, likely pathogenic, <span class='k'>VUS</span>, likely benign, benign. Frameshift → loss of function; a VUS does not change care."],
["Management","Mammogram + MRI from 30, consider mastectomy, <span class='k'>tubes and ovaries out by 35 (BRCA1) / 40 (BRCA2)</span>. Men: PSA + DRE from 45."],
["Ethics","Test the affected relative first; avoid testing minors for adult-onset disease (except FAP). <span class='k'>The patient decides who is told</span>; family letter."]],
x:"Kiaria: BRCA1 c.68_69del frameshift (pathogenic, Ashkenazi founder) + PALB2 missense VUS."},
{t:"Screening and the pathology report",q:"Who gets screened, and how do you read and share a result?",img:"img/w6-screen-19_p54.jpg",cap:"Ontario cervical screening pathway",n:[
["Breast","Mammogram <span class='k'>q2y 40–74</span>; high risk yearly mammogram ± MRI 30–69. 200 mammograms → 18 recalls, 1 cancer."],
["Colorectal","<span class='k'>FIT q2y 45–74</span>; abnormal → colonoscopy within 8 weeks. FDR &lt;60 or ≥2 FDR → colonoscopy at 40. Symptoms → refer, no FIT."],
["Cervix and prostate","<span class='k'>HPV test q5y from 25</span> (q3y immunocompromised); 16/18/45 → colposcopy. No routine PSA; shared decision if increased risk."],
["Requisition","Clinical and imaging info, reason, differential, pitfalls, ancillary tests, <span class='k'>past cancer</span>. Garbage in, garbage out."],
["Certainty code","Positive → suspicious → atypia, cannot exclude → atypia, favour reactive → negative. <span class='k'>Call</span> for ambiguous, discordant, missing, rare or urgent."],
["At the bedside","Ask what they know; plain words ('spread'); approximate prognosis. <span class='k'>Neoadjuvant and adjuvant are curative</span>; palliative is not."]],
x:"Kiaria: 2 cm, grade 2, 1/2 nodes, close margin, ER+ PR+ HER2− → stage II, 5-year survival 93%."}
]};

// Week 7 · study sheet (organised by idea, not by lecture)
BK.sheets[7]={center:"The older adult",sub:"Is it aging or disease, what does a geriatric history add, is it delirium, depression or dementia, who is frail and why did they fall, who on the team helps, and where in the nervous system is the lesion?",
branches:[
{t:"Aging or disease?",q:"Which changes are just growing older, and which should you treat?",img:"img/w7-aging-22_p4.jpg",cap:"Canada's pyramid becomes a rectangle",n:[
["Strehler","Normal aging is <span class='k'>cumulative, progressive, universal, intrinsic, deleterious</span>. Fails one criterion → look for disease."],
["Normal","Presbycusis (high-frequency), osteopenia, diastolic dysfunction, cataracts, small pupils, nocturia, lower max HR, weaker vaccine response, more residual urine."],
["Not normal","<span class='k'>Hypertension, osteoporosis, incontinence</span>, macular degeneration, COPD, peripheral neuropathy, memory loss."],
["Homeostenosis","Shrinking functional reserve. Aging raises fall risk a little (orthostatic hypotension, nocturia, weak muscles, poor night vision); disease on top raises it a lot."],
["Healthy aging","No smoking, Mediterranean diet, <span class='k'>BMI 24–30</span> in later life, 7–8 h sleep, 150 min/week aerobic + resistance 2×/week, social engagement. GH and caloric restriction: no human benefit."],
["Numbers","Life span 122 y (maximum) vs life expectancy (average). Children:older adults 4:1 (1950s) → 1:1 → <span class='k'>1:2 by 2050</span>. Ageism → under-reporting and under-treatment."]],
x:"Centenarians: women 5:1; lifestyle to the mid-80s, genetics after that."},
{t:"The geriatric history",q:"What does an older adult's history need beyond the usual one?",img:"img/w7-cga-25_p1.jpg",cap:"The Geriatric 5Ms",n:[
["5Ms","<span class='k'>Mind, Mobility, Medications, Multicomplexity, Matters most</span>. A full CGA prevents deaths and nursing home admission."],
["Social vs functional","Social = <span class='k'>who</span> helps (living alone → nursing home; stairs → longer stay; POA, advance care plan). Functional = <span class='k'>what</span> they need help with."],
["ADLs","BADLs = DEATH (dressing, eating, ambulating, toileting, hygiene). IADLs = SHAFT (shopping, housekeeping, accounting, food, telephone). Change from baseline? Why?"],
["Medications","Adherence (bring all bottles, pill count), Rx + OTC, immunizations, allergy (immune) vs intolerance (GI, delirium), ODB coverage (&lt;25, &gt;65, LTC, home care)."],
["Communication","Hearing loss &gt;75: 48% men, 37% women: lower pitch, face them, check aid. Clean glasses. Collateral history for cognition or poor insight."],
["Geriatric ROS","Mood, memory, vision, hearing, falls, teeth, appetite, weight, bowels, <span class='k'>incontinence, nocturia, sexual dysfunction</span>. CGA: orthostatics 0/1/3 min, CFS, TUG, MOTYB → CAM."]]},
{t:"Delirium, depression or dementia?",q:"How do you sort a cognitive change in an older adult?",n:[
["Three questions","Subjective change? Objective change on testing? Function affected? Normal aging = subjective only; <span class='k'>MCI</span> = subjective + objective; <span class='k'>dementia</span> = all three."],
["Delirium","<span class='k'>Acute, fluctuating</span> disturbance of attention and awareness from a medical cause. Hyperactive only ~25%; hypoactive missed. 30% medical, 70% ICU. Screen with <span class='k'>4-AT</span>."],
["Delirium triggers","DIMES + 3Ps (pain, pee, poop). Risk: cognitive impairment, &gt;75, male, LTC, sensory loss, prior delirium. Outcomes: death, institution, dementia."],
["MCI","Function preserved. <span class='k'>10%/year</span> to dementia; &gt;50% stable or revert. No drugs: control BP, exercise, Mediterranean diet."],
["Dementia workup","Mimickers: drugs (anticholinergics, sedatives, alcohol), B12, thyroid, liver. Labs: <span class='k'>CBC, TSH, lytes, Ca, glucose, B12</span>. Image (BRAIN): bleeding risk, &lt;60, rapid, &lt;2 y, cancer, focal signs, NPH."],
["Management","Safety (driving, wandering, finances, abuse), caregiver support, plan early. ChEIs, NMDA antagonists. BPSD: triggers, DICE, SSRIs; <span class='k'>antipsychotics last</span>."]],
x:"Choosing Wisely: don't treat asymptomatic bacteriuria, no benzodiazepines first, no feeding tubes in advanced dementia, no antipsychotics first, no A1c &lt;7.5% with hypoglycemic drugs."},
{t:"Testing mood and cognition",q:"Which screen, which cut-off, and how do you score the MoCA?",img:"img/w7-cogtest-26_p7.jpg",cap:"The MoCA form",n:[
["MMSE","~7 min, /30, <span class='k'>&lt;24</span> abnormal; misses MCI; education-biased."],
["MoCA","~10 min, /30, <span class='k'>≥26 normal</span>, +1 if ≤12 y education; executive and language. Serial 7s scored independently; tap ≤1 error; fluency ≥11; uncued recall only."],
["Mini-Cog and RUDAS","Mini-Cog: 3 words + clock (0 recalled abnormal, 3 normal, 1–2 → clock). RUDAS: least culture and language bias."],
["Depression screens","PHQ-9 cut-off 10 (88/88). <span class='k'>GDS</span> self-rated yes/no, GDS-15 cut-off 6 (94/85), no significant dementia. <span class='k'>Cornell</span> (19 items, caregiver + patient) if dementia."],
["Depression looks different","Cognitive and somatic complaints, no sadness (SIGECAPS, no M), withdrawal, functional decline. 50% pseudodementia → dementia in 5 y."],
["Depression risks","<span class='k'>Bereavement</span> (×3), nursing home move, illness, female, prior depression, drugs (beta blockers, steroids, benzodiazepines). Suicide: older white men, alone, prior attempt, alcohol, pain."]]},
{t:"Frailty and falls",q:"Who is frail, how do frail patients present, and why did they fall?",n:[
["Frailty","Syndrome of <span class='k'>decreased reserve and resistance to stressors</span>; not aging, not comorbidity (≥2 diseases), not disability."],
["Features","Weakness, weight loss, fatigue, inactivity, anorexia; sarcopenia, osteopenia, deconditioning, <span class='k'>gait &lt;1 m/s</span>. Grade with the Clinical Frailty Scale."],
["Outcomes and prevention","Falls, hospitalization, dependency, death, poor surgery outcomes. Prevent: exercise, avoid immobility, Mediterranean diet, protein, CGA."],
["Atypical presentation","Geriatric syndromes: falls, delirium, weakness, incontinence, functional decline, weight loss. MI as delirium; hyperthyroidism as apathy. Think sepsis, stroke, MI."],
["Falls","<span class='k'>30–40% over 65, 50% over 80</span> and in LTC each year; 5th cause of death &gt;65; $2 billion/yr."],
["Approach","Never 'mechanical fall'. Intrinsic: balance, weakness, illness, vision, cognition. Extrinsic: <span class='k'>medications</span>, alcohol, lighting, carpets, stairs, pets, weather."]],
x:"Team: OT (home, driving), PT (falls), pharmacist (meds), dietitian (protein), SLP (words, swallowing), social worker (caregiver, planning). Home Care, Alzheimer Society, day programs."},
{t:"Where is the lesion?",q:"How do you localize a neurological problem and narrow the cause?",img:"img/w7-neuro-31_p12.jpg",cap:"The motor pathway crosses in the brainstem",n:[
["UMN vs LMN","UMN (brain, cord): <span class='k'>spasticity, hyperreflexia, Babinski</span>, no atrophy. LMN (AHC to muscle): <span class='k'>atrophy, low reflexes, fasciculations</span>."],
["Pattern","Hemi + face → brain; hemi, no face → cord; 4 limbs → cervical cord; legs → thoracic cord or lumbar roots; eyes + swallowing → NMJ; proximal → muscle."],
["Lobes","Frontal: motor, speech production, executive. Parietal: sensation, attention. Temporal: hearing, language understanding, memory. Occipital: vision. Language: left in right-handers."],
["No weakness","Cerebellum: incoordination. Basal ganglia: parkinsonism or chorea."],
["Cord","Ends at <span class='k'>L1</span>: above → UMN, below → LMN. Dorsal columns cross in medulla; spinothalamic on entry."],
["Time course","Hyperacute: stroke, migraine, trauma. Acute: inflammation, infection. Subacute: + tumour, toxic. Chronic: degenerative, hereditary. Describe → localize → DDx → investigate."]]}
]};

// Week 8 · study sheet (organised by idea, not by lecture)
BK.sheets[8]={center:"Pharmacology and prescribing",sub:"What the drug does to the body, what the body does to the drug, how to turn that into a dose and a prescription, what goes wrong, and why the patient in front of you is not the average patient.",
branches:[
{t:"Words and the 6 steps",q:"What is the vocabulary, and what is the order of operations when you prescribe?",img:"img/w8-rx1-32_p14.jpg",cap:"The WHO 6-step model of rational prescribing",n:[
["The split","<span class='k'>Pharmacodynamics</span> = what the drug does to the body. <span class='k'>Pharmacokinetics</span> = what the body does to the drug. Pharmacotherapeutics = using drugs to treat; toxicology = harm."],
["Terms","Ligand binds; receptor responds; agonist activates; antagonist blocks. Target = receptor, enzyme, ion channel or transporter."],
["Names","Chemical, <span class='k'>generic</span> (lower case, worldwide) and <span class='k'>trade</span> (capitalised, owned). Name the exact salt and release form (metoprolol tartrate vs succinate)."],
["6 steps","1 define the problem, 2 set the objective with the patient, 3 choose the treatment (non-drug counts), then check it suits <i>this</i> patient, 4 write it accurately, 5 inform and warn, 6 monitor and stop."],
["Prescription","Drug, strength, dose, route, frequency, duration or quantity, refills. <span class='k'>Avoid risky abbreviations</span>; write units out."],
["Four tests","Safe, effective, suitable, economical. A standard treatment still has to fit the kidneys, the other drugs, the pregnancy and the budget."]],
x:"Prescribing 4 adds two steps: consider the cost, and use interaction checkers, guidelines and calculators rather than memory."},
{t:"Dose and response",q:"How do you read a dose-response curve, and what moves it?",img:"img/w8-pd-34_p69.jpg",cap:"Morphine (full), buprenorphine (partial) and naloxone (antagonist)",n:[
["Two axes","<span class='k'>Potency = EC50</span> = how far left the curve sits. <span class='k'>Efficacy = Emax</span> = how high it goes. Affinity = Kd (lower Kd, tighter binding). A potent drug is not necessarily a useful one."],
["Agonists","Full = maximum response. <span class='k'>Partial</span> = ceiling below maximum, and acts as an antagonist when a full agonist is present. Inverse = pushes constitutive activity below baseline."],
["Antagonists","<span class='k'>Competitive</span>: curve shifts right, Emax unchanged, surmountable by more agonist. <span class='k'>Non-competitive</span>: Emax falls, cannot be overcome."],
["Population view","Quantal curves count responders: ED50, TD50, LD50. <span class='k'>Therapeutic index = TD50/ED50</span>; the therapeutic window is the usable gap."],
["Receptor families","Ion channels (milliseconds) → GPCRs (seconds) → enzyme-linked (seconds to minutes) → nuclear (hours). The family predicts the onset."],
["Fading response","Desensitization and down-regulation → <span class='k'>tolerance</span> (gradual) or <span class='k'>tachyphylaxis</span> (within a few doses)."]],
x:"Spare receptors explain why a maximal response can occur with only a fraction of receptors occupied."},
{t:"The drug's journey",q:"What happens between swallowing it and excreting it?",img:"img/w8-pk-35_p6.jpg",cap:"Absorption, free and bound drug, metabolism and excretion",n:[
["ADME","Absorption → distribution → metabolism → excretion. <span class='k'>Bioavailability (F)</span> = fraction reaching the circulation unchanged; IV = 100%."],
["First pass","Oral drugs cross the gut wall and pass through the liver first. Sublingual, transdermal, inhaled and IV routes avoid it."],
["Absorption","Surface area, blood flow, lipid solubility, pH and ionisation (ion trapping), formulation, food, transporters."],
["Distribution","Only <span class='k'>free drug</span> acts. Albumin and alpha-1 acid glycoprotein bind it; fat stores lipophilic drugs; blood-brain and placental barriers exclude others."],
["Metabolism","Phase I (oxidation by <span class='k'>CYPs</span>, reduction, hydrolysis) makes it polar; phase II conjugates it (glucuronidation, sulfation, acetylation, glutathione, methylation). <span class='k'>Prodrugs</span> need it to become active."],
["Elimination","Kidney: filter, secrete, reabsorb; urine pH traps ions. Bile and <span class='k'>enterohepatic recycling</span> prolong exposure. <span class='k'>First-order</span> = constant fraction (half-life); <span class='k'>zero-order</span> = constant amount, saturated (ethanol, phenytoin, high-dose aspirin)."]],
x:"Induction lowers levels and causes treatment failure; inhibition raises them and causes toxicity. Both reverse for prodrugs."},
{t:"Dosing in time",q:"How much, how often, and how long until it works?",img:"img/w8-clinpk-36_p30.jpg",cap:"Repeated dosing with and without a loading dose",n:[
["The curve","Rises while absorption beats elimination, peaks at <span class='k'>Cmax</span>, then falls. Onset = time to cross the MEC; duration = time above it; therapeutic range = between MEC and toxic concentration."],
["Clearance","Volume cleared per unit time. <span class='k'>Dosing rate = target concentration × clearance</span>."],
["Volume of distribution","Vd = amount in body / plasma concentration. Small Vd = protein-bound or large molecule, stays in plasma. Large Vd = lipophilic, tissue-bound."],
["Half-life","<span class='k'>t½ = 0.693 × Vd / CL</span>, independent of dose. 5 half-lives remove about 97%."],
["Steady state","Reached in <span class='k'>3 to 5 half-lives whatever the dose</span>; a bigger dose gives a higher plateau, not a faster one. <span class='k'>Loading dose = target concentration × Vd</span>; maintenance keeps peak below toxic and trough above MEC."],
["Window","Narrow (heparin, warfarin, digoxin, phenytoin) → titrate and monitor troughs. Wide (aspirin, penicillin) → standard dose."]],
x:"Amiodarone's half-life is about 60 days, so steady state would take 180 to 300 days without loading."},
{t:"When it goes wrong",q:"Was it predictable, where did it bind, and did another drug cause it?",n:[
["Type A vs B","<span class='k'>Type A: 85 to 90%</span>, known pharmacology, predictable, dose-dependent. <span class='k'>Type B</span>: bizarre, unpredictable, usually immune or idiosyncratic."],
["Type B subtypes","Hypersensitivity (<span class='k'>Type I IgE = true allergy</span>, immediate, document it; II to IV delayed, often rashes), pseudoallergic (direct cell activation), idiosyncratic (primaquine haemolysis)."],
["Where it bound","<span class='k'>On-target</span> = too much of the intended action (warfarin bleeding). <span class='k'>Off-target</span> = another receptor (beta blocker bronchoconstriction). Judge the dose against the margin of safety."],
["Causes","Physician (diagnosis, drug, dose), patient (adherence, self-medication, genetics), pharmacological (interactions), drug-related (counterfeit, substandard, contaminated)."],
["PK interactions","Absorption (pH, motility, chelation) or elimination (inhibition, induction, transporters, organ failure). <span class='k'>Grapefruit inhibits CYP3A4; St John's wort induces it.</span>"],
["PD interactions","Additive (thiazide + beta blocker), synergistic (ampicillin + gentamicin), antagonistic (naloxone; haloperidol vs levodopa). Antithrombotic combinations are <span class='k'>more than additive</span> for GI bleeding."]],
x:"Not all interactions are harmful: ritonavir is added to raise nirmatrelvir into its therapeutic range."},
{t:"Who is in front of you",q:"Why does this patient need a different dose, and will they take it?",img:"img/w8-life-39_p29.jpg",cap:"Enzyme maturation: each CYP and UGT reaches adult activity at its own rate",n:[
["Six causes","Genetics, race, sex, age, kidney or liver disease, interactions. For each, ask: does it change the concentration (PK) or the response (PD)?"],
["Warfarin","<span class='k'>16-fold dose range</span>, narrow window, INR-guided. <span class='k'>VKORC1 = PD</span> (target sensitivity); <span class='k'>CYP2C9*2/*3 = PK</span> (up to 18% of people)."],
["Race and sex","Race is an imprecise proxy: tacrolimus (CYP3A5) known, rosuvastatin in Asian patients unknown (40 mg contraindicated). Women: 2x adverse event risk; zolpidem 5 mg."],
["Older adults","Less water and lean mass, more fat, lower albumin, less phase I, lower GFR. <span class='k'>A normal creatinine can hide a low GFR.</span> More CNS and anticholinergic sensitivity. Start low, go slow."],
["Children","Neonates: higher gastric pH, thin skin with high surface area to weight, more body water, low albumin, <span class='k'>slow metabolisers</span> (chloramphenicol → grey baby, UGT2B7). Early childhood clearance per kg exceeds adult: a <span class='k'>U-shape</span>."],
["Adherence","About <span class='k'>50%</span> of long-term medication is not taken as prescribed. Simplify, ask specifically how many doses were missed last week, use the pharmacist's refill records, and deprescribe what has no indication."]],
x:"The prescribing cascade: NSAID raises BP → add a CCB → oedema → consider a diuretic. Suspect the first drug instead."}
]};

/* ============ DECISION FLOWCHARTS ============
   Seven charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = key fact from the objectives and summary slides.          */
BK.charts=[
{id:"wellvisit",title:"A well adult at a periodic health visit",q:"What does this person's risk call for, which tests would change management, and is the screen worth doing?",
sum:["<b>No one-size physical:</b> the <span class='k'>periodic health encounter is targeted by risk factors</span>: history, BMI, BP and HR, then only tests that change management.",
"<b>Screening</b> = simple tests in an apparently healthy population, before symptoms. It helps only if it changes management at a cost worth paying.",
"<b>Ask everyone</b> about mood, safety and substances, and whether they can <span class='k'>make ends meet</span>.",
"<b>Bring screening to people:</b> discuss it at every encounter; the poorest are screened least."],
br:[
{n:"Heart and vessels",tell:"Lipids, blood pressure, smoking: Lincoln's visit",l:["w5-phe","w5-bp","w5-injury"],r:[
["test","Lipids: <span class='k'>men ≥40, women ≥50</span> or postmenopausal; non-fasting; every 5 years; Framingham 10-year risk"],
["do","<span class='k'>&lt;10% lifestyle · 10–19% moderate statin · ≥20% high-potency statin ± ASA</span>. No routine CK/ALT or lipid monitoring on a statin"],
["test","BP: <span class='k'>MAP = DP + 1/3(SP − DP)</span> (120/80 → 93). Home readings <span class='k'>135+/85+ = high risk</span>; 121–134/80–84 medium"],
["tell","Why it matters: endothelial dysfunction (<span class='k'>hemodynamic stress, hypercholesterolemia</span>) → foam cells → fatty streak → atheroma → rupture → MI, stroke, aneurysm, PVD"],
["do","Smoking: the 5 As. A sedentary lifestyle is always a risk factor; BMI is only rough"]]},
{n:"Diabetes",tell:"Age 40 or more, or risk factors",l:["w5-phe","w5-labresults"],r:[
["test","Screen <span class='k'>every 3 years from 40</span>"],
["tell","Diabetes: <span class='k'>FPG ≥7.0, 2-h OGTT ≥11.1 or A1C ≥6.5%</span>. Prediabetes: FPG 6.1–6.9 or A1C 6.0–6.4%"],
["trap","HbA1c 6.7% with a random glucose of 3.3 looked discordant; repeated, it was real (metabolic syndrome). <span class='k'>Never diagnose from a single test</span>"]]},
{n:"Cancer screening",tell:"Average risk, no symptoms",l:["w6-screen"],r:[
["test","Breast: <span class='k'>mammogram q2y 40–74</span>"],
["test","Colorectal: <span class='k'>FIT q2y 45–74</span>; FDR &lt;60 or ≥2 FDRs → colonoscopy at 40 (or 10 years earlier)"],
["test","Cervix: <span class='k'>HPV test q5y from 25</span> (q3y if immunocompromised); stop at 65–69 if negative"],
["trap","Prostate: <span class='k'>no routine PSA</span>; shared decision from 40 if increased risk; avoid &gt;70 or life expectancy &lt;15 years"],
["watch","<span class='k'>Symptoms get a diagnostic work-up, not a screen</span>: refer, don't send a FIT"]]},
{n:"Higher than average risk",tell:"Family history, a known gene, chest radiation",l:["w6-diag2","w6-genetics","w6-screen"],r:[
["tell","High risk (breast): <span class='k'>gene carrier, FDR of a carrier, ≥25% lifetime risk</span> (IBIS/BOADICEA), chest RT before 30 and ≥8 years ago"],
["do","Yearly mammogram ± MRI 30–69"],
["watch","Hereditary red flags: <span class='k'>breast &lt;50, ovarian &lt;60</span>, multiple primaries, many relatives on one side, Ashkenazi ancestry (1 in 40)"],
["do","BRCA carrier: mammogram + MRI from 30, consider mastectomy, <span class='k'>tubes and ovaries out by 35 (BRCA1) / 40 (BRCA2)</span>; men PSA + DRE from 45"]]},
{n:"Mood, substances and safety",tell:"Ask some questions at every visit",l:["w5-anxiety","w5-prevention"],r:[
["do","Open questions on mood, anxiety, sleep, substances, stressors, and <span class='k'>always safety</span> (risk to self and others). The questions are the test"],
["test","<span class='k'>PHQ-9</span> (0–27; 10–14 moderate, 20+ severe) · <span class='k'>GAD-7</span> (0–21) · CAGE ≥2 · AUDIT 20+ · DAST-10"],
["tell","Formulate with the <span class='k'>4 Ps</span> (predisposing, precipitating, perpetuating, protective) × bio, psych, social"],
["trap","Normal stress or a disorder? <span class='k'>Duration, distress, interference</span>: MDD 2 weeks; anxiety disorder usually 6 months"]]},
{n:"Poverty and equity",tell:"Income, housing, work: most of health happens outside the clinic",l:["w5-prevention","w5-sdoh"],r:[
["test","Ask everyone: 'Do you ever have difficulty making ends meet?' (<span class='k'>sensitivity 98%, specificity 40%</span>)"],
["do","<span class='k'>Treat poverty as a risk factor</span> (it raises pretest probability) and intervene: tax filing unlocks benefits (OAS/GIS, CCB, ODSP, DTC)"],
["tell","Health care ≈ 20% of health; socioeconomic factors ≈ 40%. The poorest fifth live ~11 fewer healthy years"],
["tell","Inequity = unfair and avoidable. <span class='k'>Horizontal: equal for equals; vertical: more for greater need</span>"],
["watch","The poorest get less screening, fewer specialists, longer waits, more emergency admissions, more avoidable deaths"]]},
{n:"Is the screen worth it?",tell:"Deciding on a programme, or a test for this person",l:["w5-prevention","w6-screen","w5-wisely"],r:[
["tell","Wilson and Jungner principles; harms include false positives and <span class='k'>overdiagnosis</span>"],
["tell","ERSPC, 1000 men screened with PSA: 178 false positives, 33 overdiagnosed, 1 death averted"],
["tell","Cost-effectiveness plane: <span class='k'>cheaper + better = clear winner; dearer + worse = reject</span>"],
["trap","Choosing Wisely is <span class='k'>not rationing</span>: clinician-led, evidence-based, doing less of what doesn't help"]]}
],foot:"Lincoln's targeted tests: CBC, creatinine, lipids and HbA1c; no routine TSH or imaging. A result that comes back off moves you to 'A test result comes back abnormal'."},

{id:"abnormal",title:"A test result comes back abnormal",q:"Was the test right to order, is the result real, and how do you tell the patient?",
sum:["<b>A result is only as good as</b> the sample, the test's accuracy and the population it's applied to.",
"<b>Suspect the testing cycle before the patient:</b> <span class='k'>pre-analytical 60–70%</span> of errors, analytical 5–15%, post-analytical 15–25%.",
"<b>Never diagnose from a single test</b>; read it in clinical context; the lab is a consultant.",
"<b>The result belongs to the patient:</b> consent before, <span class='k'>confidentiality</span> after."],
br:[
{n:"Before you order",tell:"Will it change management, and has the patient agreed?",l:["w5-results","w5-wisely"],r:[
["do","Valid consent: <span class='k'>capacity, information (including special risks), voluntariness</span>; a signed form isn't essential; no fixed age in Ontario"],
["test","Order only what changes management. <span class='k'>Overuse</span> = not indicated or too frequent; underuse is a harm too"],
["watch","Incidental findings start <span class='k'>cascades</span> of tests and harm"],
["watch","Routine inpatient bloodwork causes hospital-acquired anemia (<span class='k'>50 mL drawn raises the risk 20%</span>); cutting it is safe"]]},
{n:"How good is the test?",tell:"A positive result in a low-risk person",l:["w5-labmed","w5-wisely"],r:[
["tell","Sensitivity TP/(TP+FN) · specificity TN/(TN+FP) · PPV TP/(TP+FP) · NPV TN/(TN+FN). Accuracy = near the truth; precision = repeatable"],
["tell","<span class='k'>PPV falls with prevalence</span>: a 95/95 test gives PPV 16% at 1%, 89% at 30%"],
["test","Lower the cut-off: sensitivity ↑, specificity ↓. <span class='k'>Screen sensitive, confirm specific</span>; ROC area compares tests (troponin I best)"],
["trap","Reference interval = central 95% of healthy people, so <span class='k'>5% of healthy people fall outside</span>; poor fit for children, the elderly, pregnancy"]]},
{n:"A positive screen",tell:"Recall after a mammogram, abnormal FIT, HPV positive",l:["w6-screen","w6-diag2","w5-prevention"],r:[
["tell","An abnormal screen makes the next test <span class='k'>diagnostic</span>: the screen found risk, not disease"],
["tell","Most recalls are false positives: <span class='k'>200 mammograms → 18 recalls → 1 cancer</span>"],
["do","Abnormal FIT → <span class='k'>colonoscopy within 8 weeks</span>; HPV 16/18/45 → colposcopy; breast recall → diagnostic imaging"],
["tell","Sequential screening: a simple first question, then a fuller tool (Whooley, then EPDS or PHQ-9)"]]},
{n:"It doesn't fit",tell:"Disagrees with the presentation, earlier results or other tests",l:["w5-labresults","w5-labmed"],r:[
["do","Seven steps: define the discrepancy → check <span class='k'>pre-analytical → analytical → post-analytical</span> → call the lab → retest wisely → it may be real"],
["bug","Pre-analytical: misidentification, <span class='k'>drawn from the infusion arm</span>, hemolysis, clotting, delay, wrong tube or order of draw"],
["bug","Tubes: <span class='k'>EDTA (lavender) for CBC, never for Ca or Mg</span>; citrate first; fluoride for glucose"],
["bug","Analytical interference: hemolysis, lipemia, icterus, heterophilic antibodies. Post-analytical: transcription, missed critical values"],
["do","Retest following Choosing Wisely and <span class='k'>minimum retesting intervals</span>, not by reflex. A real result may mean non-adherence or a true change"]]},
{n:"It's real: share it",tell:"Confirmed: Lincoln's home BP 150–160/90–93 over two months",l:["w5-results","w5-phe"],r:[
["do","<span class='k'>ABCDE</span>: Advance preparation, Build a therapeutic environment, Communicate well, Deal with reactions, Encourage and validate emotions"],
["tell","Explain what the numbers mean, the risk and what happens next; a <span class='k'>Framingham score</span> shows overall risk"],
["trap","The ex-wife calls for his results: <span class='k'>not without his consent</span>"],
["watch","A capable 15-year-old asking for contraception is owed confidentiality: <span class='k'>capacity, not age</span>"]]}
],foot:"A result you can't explain is a question for the lab, not a diagnosis. A tissue result moves you to 'A lump that might be cancer'."},

{id:"lump",title:"A lump that might be cancer",q:"What could it be, which test first, what does the report say, and how do you tell her?",
sum:["<b>Same pathway every time:</b> stable? → history → exam → differential (<span class='k'>VITAMIN C &amp; D</span>, filtered by age and sex, common vs zebra, danger, treatable) → investigations.",
"<b>Least invasive test that changes management first</b>; <span class='k'>CT only stages a proven cancer</span>.",
"<b>Malignant means one thing:</b> <span class='k'>invasion and spread</span>.",
"<b>Words matter:</b> say lump, mass, swelling or lesion, not 'tumour': patients hear cancer."],
br:[
{n:"History, exam, differential",tell:"A new breast lump",l:["w6-pathway","w6-lumps"],r:[
["do","Stable first (vitals, ABCs). <span class='k'>Urgent</span>: peau d'orange, spinal cord compression, SVC obstruction, hypercalcemia"],
["do","History: onset, change, pain, skin or nipple, cycle, family history. Exam: where, what, mobility, <span class='k'>nodes, the other breast</span>"],
["tell","Describe it: <span class='k'>size, shape, surface/borders, colour, consistency</span>"],
["tell","Breast VITAMIN C &amp; D: abscess (I), fat necrosis (T), fibroadenoma or cancer (N), cyst or fibrocystic change (C). Men: gynecomastia, rarely cancer"]]},
{n:"Benign or worrying?",tell:"Let the clues narrow the list",l:["w6-pathway"],r:[
["tell","Cyst: smooth, collapses when drained · fibrocystic: lumpy, <span class='k'>cyclical tenderness</span> · abscess: red, hot, tender, breastfeeding · fibroadenoma: single benign nodule"],
["watch","Enlarging, painless, <span class='k'>firm, irregular, fixed</span>, no cyclical change, breast or ovarian cancer in the family, B symptoms"],
["trap","<span class='k'>Cancer risk rises with age</span>, but young isn't safe: Kiaria, 34, 2 cm firm, irregular, fixed mass + maternal breast and ovarian cancer → malignancy first"]]},
{n:"Image it",tell:"Which scan, in which order?",l:["w6-diag2"],r:[
["test","Palpable lump or age &lt;30 → <span class='k'>ultrasound first</span> → mammography ± contrast or tomosynthesis"],
["test","MRI: high-risk screening and local staging. <span class='k'>CT only to stage after biopsy</span>"],
["watch","Dose: mammogram 0.4 mSv (7 weeks of background), chest CT 7 mSv (2 years), PET/CT 25 mSv (8 years). Contrast: allergic-like reaction, <span class='k'>AKI</span>, extravasation. ALARA"],
["trap","<span class='k'>No blood test types a breast mass</span>"]]},
{n:"Get tissue",tell:"Imaging is suspicious: which needle, and what to write",l:["w6-diag2","w6-pathrep"],r:[
["test","<span class='k'>Core</span>: tissue, ≥21 G, formalin; for breast cancer (shows invasion). <span class='k'>FNAB</span>: cells, ≤22 G, alcohol; nodes, the neck, a very ill patient"],
["do","The requisition is a <span class='k'>consultation</span>: clinical and imaging info, reason, differential, pitfalls, ancillary tests, <span class='k'>past cancer</span>. Garbage in, garbage out"],
["trap","Kiaria's node FNAB was negative but her sentinel node was positive: <span class='k'>a false negative</span>"]]},
{n:"Read the report",tell:"Diagnosis line, comment and synoptic report",l:["w6-neoplasia","w6-pathrep","w5-injury"],r:[
["tell","Cell of origin: <span class='k'>carcinoma</span> (squamous, adeno) · <span class='k'>sarcoma</span> · lymphoma, leukemia · melanoma"],
["tell","Ladder: metaplasia → dysplasia → <span class='k'>carcinoma in situ</span> (basement membrane intact) → invasive. Only invasion allows spread: local, lymphatic, hematogenous"],
["tell","<span class='k'>Grade</span> = how abnormal the cells look; <span class='k'>stage</span> = extent (TNM), from exam + imaging + pathology"],
["tell","Certainty code: <span class='k'>positive → suspicious → atypia, cannot exclude → atypia, favour reactive → negative</span>"],
["do","Phone the pathologist or take it to tumour board when the result is unusual or ambiguous, discordant, missing information, rare or urgent"],
["tell","ER, PR and HER2 are molecular pathology; a positive or close margin → re-excision and/or radiation"]]},
{n:"Is it inherited?",tell:"Young, a strong family history, Ashkenazi ancestry",l:["w6-genetics","w6-macro"],r:[
["tell","Sporadic (most) · familial (2–3× risk) · <span class='k'>hereditary ~10%</span>: a germline first hit in every cell, so cancers come early, multiply and cluster on one side"],
["tell","Proto-oncogene → oncogene: <span class='k'>one hit</span> (Ras, myc, HER2, EGFR). Tumour suppressor: <span class='k'>two hits</span> (p53, Rb, PTEN, BRCA)"],
["tell","BRCA1 (chr 17), BRCA2 (chr 13): AD, repair DNA breaks; breast ~70%, <span class='k'>ovarian 44% vs 17%</span>"],
["test","Report: pathogenic, likely pathogenic, <span class='k'>VUS</span>, likely benign, benign; a VUS doesn't change care. Kiaria: BRCA1 frameshift (pathogenic) + PALB2 VUS"],
["do","Counsel; test the affected relative first; don't test minors for adult-onset disease (except FAP); <span class='k'>the patient decides who is told</span> (family letter)"]]},
{n:"Tell her and plan",tell:"Diagnosis and stage in hand",l:["w6-pathrep","w6-neoplasia","w6-macro"],r:[
["do","Ask what she knows in her own words; gauge how much she wants; be honest; give an <span class='k'>approximate</span> prognosis (days, months, years)"],
["do","Plain words: high grade = aggressive, fast growing; say <span class='k'>'spread'</span>, not 'metastasized'"],
["tell","<span class='k'>Neoadjuvant and adjuvant are curative</span>; palliative improves symptoms, quality of life and survival but isn't"],
["tell","Local (surgery, ablation, radiation) or systemic (chemo, endocrine, <span class='k'>targeted</span> such as imatinib for BCR-ABL1, immunotherapy for PD-1/PD-L1)"],
["tell","Kiaria: 2 cm, grade 2, 1/2 nodes, ER+ PR+ HER2− → <span class='k'>stage II, 5-year survival 93%</span> (I 100, III 72, IV 22)"]]}
],foot:"Why it happened: 1 in 2 Canadians develop cancer; carcinogens are chemical, radiation and viral or microbial (HPV, HBV/HCV, EBV, H. pylori), and precursor lesions are the window for prevention and screening."},

{id:"confusion",title:"An older adult with confusion or memory change",q:"Is it delirium, depression or dementia, and what do you do while you find out?",
sum:["<b>'Memory problems' aren't dementia:</b> <span class='k'>think of the 3 Ds</span> (delirium, depression, dementia) first.",
"<b>Three questions:</b> subjective change? objective change on testing? function affected? <span class='k'>Subjective only = normal aging · + objective = MCI · + function = dementia</span>.",
"<b>Get collateral</b> when cognition or insight is poor; fix hearing (lower pitch, face them) and glasses first.",
"<b>Not just getting old:</b> memory loss fails Strehler's criteria, so look for disease."],
br:[
{n:"Delirium",tell:"Acute and fluctuating, inattentive: often in hospital",l:["w7-delirium","w7-cga"],r:[
["tell","DSM-5: <span class='k'>acute, fluctuating disturbance of attention and awareness</span> + another cognitive change, from a medical cause"],
["watch","Hyperactive only ~25%; <span class='k'>hypoactive is missed</span>. 30% of medical, 70% of ICU patients"],
["test","<span class='k'>4-AT</span>: &lt;2 minutes, no training (CGA template: MOTYB, then CAM)"],
["tell","Risk factors make the brain vulnerable (cognitive impairment, &gt;75, male, LTC, sensory loss, prior delirium); triggers tip it: <span class='k'>DIMES + 3 Ps</span> (pain, pee, poop)"],
["do","Treat every trigger; non-drug care is the mainstay: reorient, glasses and hearing aids, sleep, mobilize, hydrate, family, fewer psychoactive drugs"],
["trap","<span class='k'>No benzodiazepines first</span>; drugs for delirium aren't evidence based. Outcomes: death, institution, dementia"]]},
{n:"Depression",tell:"Slowed, withdrawn, somatic complaints, no sadness",l:["w7-mood","w5-anxiety"],r:[
["tell","Late-life depression hides: <span class='k'>cognitive and somatic complaints without sadness</span>, functional decline"],
["watch","Risks: <span class='k'>bereavement</span> (strongest), nursing home move, illness, prior depression, drugs (beta blockers, CCBs, steroids, benzodiazepines)"],
["test","PHQ-9 (cut-off 10) or <span class='k'>GDS</span> (self-rated yes/no; GDS-15 cut-off 6); <span class='k'>Cornell</span> (caregiver + patient) if dementia"],
["watch","Suicide: older white men, alone, prior attempt, alcohol, pain, illness, recent loss. <span class='k'>Always ask about safety</span>"],
["tell","Pseudodementia: 50% develop dementia within 5 years"]]},
{n:"Test cognition",tell:"Is there an objective change? Pick the test that fits",l:["w7-cogtest"],r:[
["test","<span class='k'>MoCA</span> /30, ~10 min, <span class='k'>≥26 normal</span>, +1 if ≤12 years of education; tests executive function and language, picks up MCI"],
["test","MMSE /30, &lt;24 abnormal, misses MCI · Mini-Cog: 3 words + clock (0 abnormal, 3 normal, 1–2 → clock) · RUDAS: least culture and language bias"],
["trap","MoCA rules: serial 7s scored independently; letter tap ≤1 error; fluency ≥11; <span class='k'>uncued recall only</span>"],
["trap","A screen shows an objective change; <span class='k'>it isn't a diagnosis</span>"]]},
{n:"MCI or dementia",tell:"Gradual decline over months to years: Doris, 83",l:["w7-cogdecline","w7-cga"],r:[
["tell","<span class='k'>MCI</span>: function preserved; 10%/year to dementia, &gt;50% stable or revert; no drugs: control BP, exercise, Mediterranean diet"],
["test","Labs for mimics: <span class='k'>CBC, TSH, electrolytes, calcium, glucose, B12</span>; review drugs (anticholinergics, sedatives, alcohol)"],
["test","Image if <span class='k'>BRAIN</span>: bleeding risk, rapid or young (&lt;60, &lt;2 years), atypical, intracranial lesion (cancer, focal signs), NPH (gait, incontinence)"],
["test","Function: BADLs (DEATH) and IADLs (SHAFT), change from baseline. Doris scraped her car and paid the hydro bill twice"],
["tell","Lancet 2024: 14 modifiable factors, ~45% of dementia; hearing loss and LDL 7% each"]]},
{n:"Living with dementia",tell:"Diagnosis made: safety, caregiver, behaviour",l:["w7-cogdecline","w7-teams","w7-cga"],r:[
["do","Safety: driving, wandering, finances, abuse. Support the caregiver; plan early (POA, advance care plan)"],
["do","Drugs: cholinesterase inhibitors, NMDA antagonists"],
["do","BPSD: look for triggers, DICE, SSRIs; <span class='k'>antipsychotics last</span>"],
["do","Social worker (caregiver burden, respite), OT, Home Care, <span class='k'>Alzheimer Society</span> (First Link), day programs"],
["trap","Choosing Wisely: no feeding tubes in advanced dementia; no A1c &lt;7.5% with hypoglycemic drugs; don't treat asymptomatic bacteriuria"]]}
],foot:"Delirium is a sign that something is going on: an MI can present as confusion with no chest pain."},

{id:"falls",title:"An older adult who falls or is frail",q:"Is it aging or disease, why did they fall, and what keeps them safely at home?",
sum:["<b>Aging or disease?</b> Normal aging is <span class='k'>cumulative, progressive, universal, intrinsic, deleterious</span> (Strehler); fail one → look for disease.",
"<b>Homeostenosis:</b> reserve shrinks; aging raises fall risk a little, <span class='k'>disease on top raises it a lot</span>.",
"<b>Never write 'mechanical fall':</b> falls are multifactorial, intrinsic and extrinsic.",
"<b>Geriatric 5Ms:</b> Mind, Mobility, Medications, Multicomplexity, <span class='k'>Matters most</span>."],
br:[
{n:"Normal aging or not?",tell:"A finding in an older adult",l:["w7-aging"],r:[
["tell","Normal: presbycusis, osteopenia, diastolic dysfunction, cataracts, nocturia, lower maximum HR, weaker vaccine response"],
["trap","<span class='k'>Not normal: hypertension, osteoporosis, incontinence</span>, macular degeneration, COPD, peripheral neuropathy, memory loss"],
["watch","Ageism → under-reporting and under-treatment"],
["do","Healthy aging: no smoking, Mediterranean diet, <span class='k'>BMI 24–30</span>, 150 min/week aerobic + resistance twice a week, 7–8 h sleep, social engagement"]]},
{n:"Frail",tell:"Weak, slow, losing weight: low reserve",l:["w7-frailty","w7-cga"],r:[
["tell","Frailty = <span class='k'>decreased reserve and resistance to stressors</span>; not age, not comorbidity (≥2 diseases), not disability"],
["test","Weakness, weight loss, fatigue, inactivity, sarcopenia, <span class='k'>gait &lt;1 m/s</span>. Clinical Frailty Scale (1–9) screens and grades"],
["test","BADLs (DEATH) and IADLs (SHAFT): independent, assisted or dependent? Changed from baseline?"],
["do","Prevent: exercise, avoid immobility, Mediterranean diet, protein, CGA"],
["watch","Outcomes: falls, hospitalization, dependency, death, poor surgical outcomes"]]},
{n:"Sick but atypical",tell:"A fall, delirium, incontinence or functional decline",l:["w7-frailty","w7-aging"],r:[
["watch","Frail patients present with a <span class='k'>geriatric syndrome</span>: falls, delirium, weakness, incontinence, functional decline, weight loss"],
["watch","MI → abdominal pain, delirium, functional decline · rapid AF → falls, fatigue · hyperthyroidism → <span class='k'>apathy</span>"],
["do","Keep an open mind for <span class='k'>sepsis, stroke and MI</span>"],
["trap","Infection can come without fever or pus; <span class='k'>fever is always serious</span>"]]},
{n:"The fall",tell:"Mr. Fall, 83, found at the curb",l:["w7-frailty","w7-cga"],r:[
["tell","<span class='k'>30–40% over 65, 50% over 80</span> and in LTC fall each year; 5th cause of death over 65"],
["do","Intrinsic: balance, weakness, chronic illness, vision, cognition. Extrinsic: <span class='k'>medications</span>, alcohol, lighting, carpets, stairs, pets, weather"],
["do","Ask: falls in 12 months, before/during/after, injuries, <span class='k'>syncope</span>, new medications, gait aid; get collateral"],
["test","Examine <span class='k'>orthostatic vitals (0, 1, 3 min)</span> and gait (TUG)"]]},
{n:"Dizzy on standing",tell:"Orthostatic drop, dehydration, nocturia",l:["w7-aging","w5-bp","w5-fluids","w8-life"],r:[
["tell","<span class='k'>Baroreceptors</span> (aortic arch, carotid sinus) adjust HR and TPR to hold MAP = CO × TPR"],
["watch","With age: baroreceptors less responsive, <span class='k'>less thirst</span>, less ADH sensitivity, poorer urine concentration → dehydration, orthostatic hypotension, nocturia"],
["tell","Low volume calls on ADH and thirst, and renin → angiotensin II → aldosterone; the kidney <span class='k'>prevents further loss but cannot replace volume</span>"],
["bug","Older adults are more sensitive to central depressants (benzodiazepines, opioids, antipsychotics): <span class='k'>sedation, falls, delirium</span>"]]},
{n:"New weakness",tell:"A side, or both legs, gave out",l:["w7-neuro","w5-nervous"],r:[
["do","Describe → <span class='k'>localize</span> → differential → investigate"],
["test","<span class='k'>UMN</span> (brain, cord): spasticity, hyperreflexia, Babinski. <span class='k'>LMN</span> (anterior horn cell outward): atrophy, low reflexes, fasciculations"],
["tell","Hemi + face → brain · hemi, no face → cord · 4 limbs → cervical cord · eyes + swallowing → NMJ · proximal → muscle. Cord ends at <span class='k'>L1</span>"],
["tell","The reflex arc runs through the spinal nerve (dorsal root sensory, ventral root motor) and bypasses the brain"],
["tell","Incoordination without weakness → cerebellum; parkinsonism or chorea → basal ganglia"],
["tell","Time course: <span class='k'>hyperacute = stroke</span>, migraine, trauma; subacute adds tumour and toxic; chronic = degenerative, hereditary"]]},
{n:"Keep them at home",tell:"Who helps, and what matters most",l:["w7-teams","w7-cga"],r:[
["do","Social history = <span class='k'>who</span> helps (living alone → nursing home; stairs → longer stay); functional history = <span class='k'>what</span> they need help with"],
["do","OT (home, driving) · PT (falls, gait aid) · pharmacist (medication review) · dietitian (protein) · SLP (words, swallowing) · social worker (caregiver, planning)"],
["do","Home Care (Ontario Health atHome): <span class='k'>referral by anyone</span>, OHIP-funded services, LTC applications; day programs; driving assessment"],
["tell","A full CGA prevents deaths and nursing home admission"]]}
],foot:"Medications are the extrinsic cause you can change most easily: review the list as in 'A drug problem'."},

{id:"prescribe",title:"Choosing and dosing a drug",q:"What's the problem, which drug suits this patient, how much, how often, and how will you know it works?",
sum:["<b>Pharmacodynamics</b> = what the drug does to the body; <b>pharmacokinetics</b> = what the body does to the drug.",
"<b>WHO 6 steps:</b> define the problem → objective with the patient → choose a standard treatment and check it suits <i>this</i> patient → write it → inform and warn → monitor and stop. Prescribing 4 adds cost and tools.",
"<b>Four tests:</b> <span class='k'>safe, effective, suitable, economical</span>.",
"<b>Patients aren't average:</b> genetics, race, sex, age, kidney and liver disease and interactions, mostly acting through PK."],
br:[
{n:"Choose and write it",tell:"A defensible diagnosis and a measurable objective",l:["w8-rx1","w8-rx4","w8-intro"],r:[
["do","Step 1 is a <span class='k'>problem, not a drug request</span>; the objective is set with the patient and measurable; non-drug therapy counts"],
["do","Personal drugs (P-drugs) filtered by <span class='k'>STEPS</span>: safety, tolerability, effectiveness, price, simplicity"],
["test","Does it suit this patient? Comorbidity, other drugs, pregnancy, kidney and liver function, allergy"],
["do","Drug, strength, dose, route, frequency, duration or quantity, refills. <span class='k'>Generic name</span> plus the exact salt and release form (metoprolol tartrate vs succinate); <span class='k'>no risky abbreviations</span>, units written out"],
["do","Use interaction checkers, guidelines and calculators rather than memory"]]},
{n:"Read the dose-response",tell:"How little drug, and how big an effect?",l:["w8-pd"],r:[
["tell","<span class='k'>Potency = EC50</span> (how far left); <span class='k'>efficacy = Emax</span> (how high); affinity = Kd (lower = tighter). Potent isn't necessarily useful"],
["tell","Full agonist = maximum. <span class='k'>Partial</span>: lower ceiling, and an antagonist when a full agonist is present (buprenorphine vs morphine)"],
["tell","<span class='k'>Competitive</span> antagonist: curve shifts right, Emax unchanged, surmountable. <span class='k'>Non-competitive</span>: Emax falls"],
["tell","<span class='k'>Therapeutic index = TD50/ED50</span>. Onset by receptor family: ion channel ms → GPCR s → enzyme-linked s–min → nuclear h"],
["watch","Repeated dosing can fade the response: <span class='k'>tolerance</span> (gradual) or <span class='k'>tachyphylaxis</span> (within a few doses)"]]},
{n:"Pick the route",tell:"Will enough free drug reach the target?",l:["w8-pk","w5-systems"],r:[
["tell","<span class='k'>Bioavailability (F)</span> = fraction reaching the circulation unchanged; IV = 100%"],
["tell","All gut venous blood goes through the <span class='k'>portal system to the liver</span>, so oral drugs meet first-pass metabolism; IV, sublingual, transdermal and inhaled routes avoid it"],
["tell","Absorption: surface area, blood flow, lipid solubility, pH and ionisation, formulation, food, transporters"],
["tell","Only <span class='k'>free drug</span> acts: albumin and alpha-1 acid glycoprotein bind it; fat stores lipophilic drugs; blood-brain and placental barriers exclude others"],
["tell","Phase I (CYPs; <span class='k'>CYP3A4 the largest share</span>) then phase II conjugation; <span class='k'>prodrugs</span> need it. Kidney filters, secretes, reabsorbs; enterohepatic recycling prolongs exposure"]]},
{n:"Dose in time",tell:"How much, how often, how long until it works",l:["w8-clinpk","w8-pk"],r:[
["tell","Curve: Cmax, Tmax; onset = crossing the MEC; therapeutic range between the MEC and the toxic concentration"],
["tell","<span class='k'>t½ = 0.693 × Vd / CL</span>, independent of dose; 5 half-lives remove ~97%. <span class='k'>Dosing rate = target concentration × CL</span>"],
["do","<span class='k'>Steady state in 3–5 half-lives whatever the dose</span>; a bigger dose gives a higher plateau, not a faster one. Need it sooner: <span class='k'>loading dose = target concentration × Vd</span> (amiodarone t½ ~60 days)"],
["test","Narrow window (heparin, warfarin, digoxin, phenytoin) → titrate and monitor troughs. Wide (aspirin, penicillin) → standard dose"],
["watch","First-order = constant fraction (a half-life); <span class='k'>zero-order</span> = constant amount, saturated (ethanol, phenytoin, high-dose aspirin)"]]},
{n:"Adjust for this patient",tell:"Kidney, liver, genes, sex, race",l:["w8-rx3"],r:[
["tell","Six causes, two mechanisms: does it change the concentration (PK) or the response (PD)?"],
["tell","Warfarin: <span class='k'>16-fold dose range</span>, INR 2–3; <span class='k'>VKORC1 = PD</span>, <span class='k'>CYP2C9*2/*3 = PK</span> (up to 18% of people)"],
["tell","Kidney: stage CKD by GFR; penicillin clearance is proportional to creatinine clearance. Liver: Child-Turcotte-Pugh"],
["trap","Race is an imprecise proxy: tacrolimus (CYP3A5) known; rosuvastatin 40 mg contraindicated in Asian patients"],
["tell","Women: <span class='k'>2× adverse event risk</span>; zolpidem 5 mg"]]},
{n:"Old or very young",tell:"Either end of life",l:["w8-life","w8-rx3"],r:[
["tell","Older: less water and lean mass, more fat, lower albumin, less phase I, lower GFR; <span class='k'>a normal creatinine can hide a low GFR</span>. Diazepam t½ ≈ age in hours"],
["do","<span class='k'>Start low, go slow, but go</span>; one change at a time; review the whole list, including OTC drugs, herbals and creams"],
["tell","Children aren't small adults: higher gastric pH, high skin surface area to weight, more body water, low albumin; <span class='k'>neonates are slow metabolisers</span>; early-childhood clearance per kg exceeds adult (U-shape)"],
["watch","Chloramphenicol → grey baby (UGT2B7) · aspirin → Reye · tetracycline → dental staining · <span class='k'>codeine (CYP2D6 prodrug) → infant deaths</span>"]]}
],foot:"Information and warnings are part of the prescription: risk in absolute numbers, when to expect an effect, a sick-day plan, and when you'll follow up."},

{id:"adverse",title:"A drug problem: harm, interaction or not taking it",q:"Was the harm predictable, did another drug cause it, is the list itself the problem, or is the patient not taking it?",
sum:["<b>Type A (85–90%):</b> known pharmacology, predictable, <span class='k'>dose-dependent</span>. <b>Type B:</b> unpredictable, usually immune or idiosyncratic.",
"<b>A new symptom may be a drug effect</b>: suspect the first drug before adding another.",
"<b>About 50%</b> of long-term medication is <span class='k'>not taken as prescribed</span>.",
"<b>Causes:</b> physician (diagnosis, drug, dose), patient (adherence, self-medication, genetics), pharmacological (interactions), drug-related (counterfeit, substandard, contaminated)."],
br:[
{n:"Predictable harm",tell:"Too much of a known effect: bleeding on warfarin",l:["w8-rx2","w8-pd"],r:[
["tell","<span class='k'>On-target</span> = too much of the intended action (warfarin bleeding). <span class='k'>Off-target</span> = another receptor (beta blocker bronchoconstriction)"],
["test","Judge the dose against the margin of safety (therapeutic index)"],
["watch","Dose-dependent, so ask what raised the level: an interaction, or kidney or liver disease"]]},
{n:"Unpredictable reaction",tell:"Rash, anaphylaxis or haemolysis out of proportion to the dose",l:["w8-rx2","w7-cga"],r:[
["tell","Hypersensitivity: <span class='k'>Type I IgE = true allergy</span>, immediate; document it. Types II–IV are delayed, often rashes"],
["tell","Pseudoallergic (direct cell activation); idiosyncratic (primaquine haemolysis)"],
["trap","<span class='k'>Allergy (immune) vs intolerance</span> (GI upset, delirium): record which it is"]]},
{n:"Another drug or food did it",tell:"Something was started, stopped or added",l:["w8-rx2","w8-rx3","w8-pk"],r:[
["tell","PK: absorption (pH, motility, <span class='k'>chelation</span>) or elimination (inhibition, induction, transporters, organ failure)"],
["watch","<span class='k'>Inhibition raises levels → toxicity; induction lowers them → failure</span>; both reverse for prodrugs"],
["bug","<span class='k'>Grapefruit inhibits intestinal CYP3A4</span> (oral drugs only, one serving, 3 days); St John's wort induces it. Felodipine + erythromycin AUC +250%; simvastatin + rifampin −87%"],
["tell","PD: additive (thiazide + beta blocker), synergistic (ampicillin + gentamicin), antagonistic (naloxone; haloperidol vs levodopa); antithrombotics <span class='k'>more than additive</span> for GI bleeding"],
["tell","DDIs cause <span class='k'>30% of ADEs</span> and 1 in 20 elderly admissions. Not all are harmful: ritonavir boosts nirmatrelvir"]]},
{n:"The list is the problem",tell:"An older adult on many drugs: Doris, 82",l:["w8-life","w8-rx4"],r:[
["tell","Polypharmacy = 5+ drugs; <span class='k'>problematic</span> when drugs lack an indication, duplicate, treat another drug's effect, or now carry more risk than benefit"],
["watch","<span class='k'>Prescribing cascade</span>: NSAID → BP rises → CCB → oedema → diuretic. Question the first drug"],
["bug","Doris: an NSAID with an ACE inhibitor in an older kidney; paroxetine (anticholinergic) against donepezil; codeine (CYP2D6 prodrug); calcium carbonate chelates alendronate"],
["do","<span class='k'>Deprescribe</span>: one drug at a time, taper where withdrawal is expected, monitor, document why so it isn't restarted"],
["trap","Barriers: awareness, inertia, self-efficacy, feasibility"]]},
{n:"Not taking it",tell:"BP still high, refills late",l:["w8-rx4","w7-cga"],r:[
["tell","<span class='k'>Intentional</span> (side effects, beliefs, cost) or <span class='k'>unintentional</span> (forgetting, complexity, dexterity)"],
["test","Ask 'How many days in the last week did you miss a dose?'; bring all bottles and count pills; check the pharmacist's refill records"],
["watch","Cost-related underuse usually goes <span class='k'>unreported (about two thirds)</span>; check coverage (ODB under 25, over 65, LTC, home care)"],
["do","Simplify (once daily, combination products, blister packs), share decisions, use plain language and written plans, keep continuity"],
["do","Give risk in <span class='k'>absolute numbers</span>: about 1 in 15 get a dry cough on lisinopril; name angioedema and what to do"]]}
],foot:"New drugs carry unknowns: more than 10% of newly marketed drugs later get a black box warning or are withdrawn, so prefer a personal drug you know well."}
];

/* Lecture-slide figures (generated by figs_extract.py) */
BK.figs={
"w5-fluids": {
"The RAAS pathway": [
{
"f": "img/w5-fluids-01_p7.jpg",
"c": "RAAS: liver angiotensinogen, kidney renin, lung ACE and adrenal aldosterone combine to raise sodium and water retention, ECF and blood pressure.",
"s": "Module 1: An Introduction to Body Fluids Regulation, slide 7"
}
]
},
"w5-bp": {
"Pressure along the circulation": [
{
"f": "img/w5-bp-02_p8.jpg",
"c": "Pressure falls most across the arterioles and is near zero at the vena cava; right, Heart and Stroke BP risk categories.",
"s": "Module 2: An Introduction to Blood Pressure Regulation, slide 8"
}
]
},
"w5-systems": {
"Vessel walls and capillaries": [
{
"f": "img/w5-systems-03_p4.jpg",
"c": "Arteriole, capillary network and venule with the three tunics. The slide labels the tunica externa 'smooth muscle'; it is connective tissue.",
"s": "Module 3: Body Systems Integration, slide 4"
}
],
"Muscle, lymph and edema": [
{
"f": "img/w5-systems-03_p21.jpg",
"c": "Lymph drainage: the right lymphatic duct drains the right upper quadrant; the thoracic duct (from the cisterna chyli) drains the rest.",
"s": "Module 3: Body Systems Integration, slide 21"
}
],
"Kidney, endocrine glands and spleen": [
{
"f": "img/w5-systems-03_p31.jpg",
"c": "The nephron: renal corpuscle (glomerulus in its capsule) and tubule (PCT, loop of Henle, DCT, collecting duct).",
"s": "Module 3: Body Systems Integration, slide 31"
}
]
},
"w5-nervous": {
"Sympathetic division: four pathways": [
{
"f": "img/w5-nervous-04_p21.jpg",
"c": "The four sympathetic pathways: body wall, head and limbs, thoracic viscera, and abdominopelvic viscera via pre-synaptic splanchnics.",
"s": "Module 4: Introduction to the Nervous System, slide 21"
}
],
"Visceral afferents and referred pain": [
{
"f": "img/w5-nervous-04_p30.jpg",
"c": "Kidney pain travels back along the T10-L1 splanchnics and chain to the DRG; the brain feels it in the T10-L1 dermatomes.",
"s": "Module 4: Introduction to the Nervous System, slide 30"
},
{
"f": "img/w5-nervous-04_p31.jpg",
"c": "Pelvic pain line at the lower edge of the peritoneum: above it pain follows sympathetics (T11/12-L2), below it parasympathetics (S2-S4).",
"s": "Module 4: Introduction to the Nervous System, slide 31"
}
]
},
"w5-injury": {
"Adaptation, injury and death: the big map": [
{
"f": "img/w5-injury-05_p5.jpg",
"c": "From normal cell to adaptation, reversible injury, or irreversible injury ending in necrosis or apoptosis.",
"s": "Module 5: Cellular Stress Inflammation and Repair, slide 5"
}
],
"Regeneration vs scar": [
{
"f": "img/w5-injury-05_p42.jpg",
"c": "Mild superficial injury heals by regeneration; severe injury heals with a scar.",
"s": "Module 5: Cellular Stress Inflammation and Repair, slide 42"
}
],
"Endothelium, hypertension and atherosclerosis": [
{
"f": "img/w5-injury-05_p66.jpg",
"c": "Atherosclerosis as a response to chronic endothelial injury: dysfunction, macrophages and smooth muscle, fatty streak, fibrofatty atheroma.",
"s": "Module 5: Cellular Stress Inflammation and Repair, slide 66"
}
]
},
"w5-phe": {
"Lipids and cardiovascular risk": [
{
"f": "img/w5-phe-06_p29.jpg",
"c": "Lipid screening algorithm: non-fasting lipids and 10-year risk, then lifestyle or statin by risk band.",
"s": "Module 6: Adult Screening Diagnostic Pathway, slide 29"
}
],
"Diabetes, weight, diet and smoking": [
{
"f": "img/w5-phe-06_p34.jpg",
"c": "Diabetes screening: every 3 years from 40; FPG and A1C cut-offs for normal, at risk, prediabetes and diabetes.",
"s": "Module 6: Adult Screening Diagnostic Pathway, slide 34"
},
{
"f": "img/w5-phe-06_p36.jpg",
"c": "The 5 As of smoking cessation: Ask, Advise, Assess, Assist, Arrange.",
"s": "Module 6: Adult Screening Diagnostic Pathway, slide 36"
}
]
},
"w5-anxiety": {
"Four spheres of symptoms": [
{
"f": "img/w5-anxiety-09_p21.jpg",
"c": "Symptom spheres with the anxiety cluster in red: worry, avoidance, reassurance seeking, catastrophising and all ten physical symptoms.",
"s": "Module 9: Approach to Anxiety and Stress, slide 21"
}
],
"Screening tools and scores": [
{
"f": "img/w5-anxiety-09_p34.jpg",
"c": "PHQ-9 and GAD-7 severity bands with proposed treatment actions.",
"s": "Module 9: Approach to Anxiety and Stress, slide 34"
}
]
},
"w5-sdoh": {
"What social determinants are": [
{
"f": "img/w5-sdoh-12_p2.jpg",
"c": "Contribution to health: socioeconomic factors 40%, behaviours 30%, health care 20%, physical environment 10%.",
"s": "Module 12: Social Determinants of Health and Health Equity, slide 2"
}
],
"Equality, equity and the two kinds of equity": [
{
"f": "img/w5-sdoh-12_p14.jpg",
"c": "Equality gives everyone the same box; equity gives each what they need; reality often favours those who need least.",
"s": "Module 12: Social Determinants of Health and Health Equity, slide 14"
}
],
"Where the health system widens the gap": [
{
"f": "img/w5-sdoh-12_p16.jpg",
"c": "Seven points of inequality along the patient pathway, from primary care supply to amenable mortality.",
"s": "Module 12: Social Determinants of Health and Health Equity, slide 16"
}
]
},
"w5-prevention": {
"Why, who, how and when to screen": [
{
"f": "img/w5-prevention-13_p22.jpg",
"c": "Sequential screening for post-natal depression: Whooley questions then EPDS/PHQ-9, giving TP, FN, FP and TN.",
"s": "Module 13: Adult Screening and Preventative Care Principles, slide 22"
}
],
"Value for money and the cost-effectiveness plane": [
{
"f": "img/w5-prevention-13_p25.jpg",
"c": "Cost-effectiveness plane: cheaper and more effective is a clear winner; dearer and less effective is rejected.",
"s": "Module 13: Adult Screening and Preventative Care Principles, slide 25"
}
]
},
"w5-labmed": {
"Specimens, tubes and pre-analytical error": [
{
"f": "img/w5-labmed-07_p7.jpg",
"c": "Order of draw: tube, cap colour, additive and the tests each is used for.",
"s": "Module 7: Introduction to Laboratory Medicine, slide 7"
}
],
"Accuracy, precision, sensitivity and specificity": [
{
"f": "img/w5-labmed-07_p14.jpg",
"c": "Accuracy (on target) vs precision (tight grouping): the four combinations.",
"s": "Module 7: Introduction to Laboratory Medicine, slide 14"
},
{
"f": "img/w5-labmed-07_p18.jpg",
"c": "Overlapping healthy and diseased results: moving the threshold trades sensitivity against specificity.",
"s": "Module 7: Introduction to Laboratory Medicine, slide 18"
}
]
},
"w5-wisely": {
"Overuse, underuse and the cost of testing": [
{
"f": "img/w5-wisely-08_p10.jpg",
"c": "PPV falls as pretest probability falls: about 6% at 1% vs 41% at 10%.",
"s": "Module 8: Diagnostics and Choosing Wisely, slide 10"
}
],
"Why overuse happens and how to change it": [
{
"f": "img/w5-wisely-08_p17.jpg",
"c": "Six principles for Choosing Wisely in an institution.",
"s": "Module 8: Diagnostics and Choosing Wisely, slide 17"
}
]
},
"w5-labresults": {
"The brain-to-brain loop and where errors happen": [
{
"f": "img/w5-labresults-11_p5.jpg",
"c": "The brain-to-brain loop of lab testing, with pre-analytical, analytical and post-analytical phases.",
"s": "Module 11: Approach to Abnormal Tests Lab, slide 5"
},
{
"f": "img/w5-labresults-11_p6.jpg",
"c": "Share of lab errors: pre-analytical 60-70%, post-analytical 15-25%, analytical 5-15%.",
"s": "Module 11: Approach to Abnormal Tests Lab, slide 6"
}
]
},
"w6-diag2": {
"Radiation and contrast: the cost of a test": [
{
"f": "img/w6-diag2-14_p30.jpg",
"c": "Typical adult effective doses compared with natural background radiation: mammography 0.4 mSv (7 weeks), chest CT 7 mSv (2 years), PET/CT 25 mSv (8 years).",
"s": "Module 14: Approach to Diagnostics Part 2, slide 30"
}
]
},
"w6-pathway": {
"The common benign masses": [
{
"f": "img/w6-pathway-15_p26.jpg",
"c": "Cyst: a sac of fluid, well circumscribed with smooth margins, which collapses when drained.",
"s": "Module 15: Approach to Diagnostic Pathway, slide 26"
},
{
"f": "img/w6-pathway-15_p29.jpg",
"c": "Abscess: a collection of pus (neutrophils) presenting as a red, hot, swollen, tender mass.",
"s": "Module 15: Approach to Diagnostic Pathway, slide 29"
},
{
"f": "img/w6-pathway-15_p30.jpg",
"c": "Fibroadenoma: a benign neoplasm forming a single, well-defined breast nodule.",
"s": "Module 15: Approach to Diagnostic Pathway, slide 30"
}
]
},
"w6-genetics": {
"Proto-oncogenes, oncogenes and tumour suppressors": [
{
"f": "img/w6-genetics-16_p15.jpg",
"c": "Knudson's two-hit hypothesis: sporadic cancer needs two acquired hits in one cell; hereditary cancer starts with the first hit in every cell.",
"s": "Module 16: Cancer Genetics, slide 15"
}
],
"Sporadic, familial and hereditary cancer": [
{
"f": "img/w6-genetics-16_p17.jpg",
"c": "Breast cancer: 70–85% sporadic, 10–20% familial, 5–10% hereditary (mostly BRCA1/2).",
"s": "Module 16: Cancer Genetics, slide 17"
}
],
"Reading a cancer genetics report": [
{
"f": "img/w6-genetics-16_p50.jpg",
"c": "Sample report interpretation: a BRCA2 frameshift classed pathogenic (ACMG 1) alongside a PMS2 missense VUS (ACMG 3).",
"s": "Module 16: Cancer Genetics, slide 50"
}
]
},
"w6-neoplasia": {
"Dysplasia, carcinoma in situ and invasive carcinoma": [
{
"f": "img/w6-neoplasia-17_p15.jpg",
"c": "From normal epithelium through dysplasia and carcinoma in situ to invasive carcinoma: the basement membrane is the line cancer must cross.",
"s": "Module 17: Approach to Neoplasia, slide 15"
}
]
},
"w6-screen": {
"Prostate cancer screening": [
{
"f": "img/w6-screen-19_p23.jpg",
"c": "ERSPC: 1000 men aged 55–69 screened with PSA for 13 years: 178 false positives, 102 diagnosed (33 overdiagnosed), 1 prostate cancer death averted.",
"s": "Module 19: Well Person Care and Screening for Cancer, slide 23"
}
],
"Colorectal cancer screening": [
{
"f": "img/w6-screen-19_p45.jpg",
"c": "Ontario average-risk pathway: FIT every 2 years; abnormal FIT → colonoscopy within 8 weeks; normal colonoscopy → FIT in 10 years.",
"s": "Module 19: Well Person Care and Screening for Cancer, slide 45"
}
],
"Cervical cancer screening": [
{
"f": "img/w6-screen-19_p54.jpg",
"c": "Ontario cervical screening pathway: HPV 16/18/45 → colposcopy; other high-risk types → reflex cytology; negative → routine rescreen.",
"s": "Module 19: Well Person Care and Screening for Cancer, slide 54"
}
]
},
"w6-macro": {
"Risk factors and carcinogens": [
{
"f": "img/w6-macro-20_p17.jpg",
"c": "Viral and microbial carcinogens and the cancers they cause.",
"s": "Module 20: Cancer From Macro to Molecular, slide 17"
}
],
"Precursor lesions": [
{
"f": "img/w6-macro-20_p22.jpg",
"c": "Breast precursor pathways: atypical hyperplasia and low-grade DCIS lead to ER-positive cancer; high-grade DCIS to ER-negative cancer.",
"s": "Module 20: Cancer From Macro to Molecular, slide 22"
}
],
"The hallmarks of cancer": [
{
"f": "img/w6-macro-20_p40.jpg",
"c": "The six original hallmarks of cancer (Hanahan and Weinberg, 2000).",
"s": "Module 20: Cancer From Macro to Molecular, slide 40"
}
]
},
"w6-pathrep": {
"The pathology requisition is a consultation": [
{
"f": "img/w6-pathrep-21_p5.jpg",
"c": "Anatomical pathology requisition: the Clinical Information box is where the clinician's question and history go.",
"s": "Module 21: Communication of Pathology Report to Patient, slide 5"
}
]
},
"w7-aging": {
"Life span, life expectancy and Canada's aging population": [
{
"f": "img/w7-aging-22_p4.jpg",
"c": "Canada's population pyramids for 1921 and 2001 and the projection for 2050: the pyramid turns into a rectangle",
"s": "Module 22: Growing Older Normal Aging to Disease, slide 4"
}
]
},
"w7-cga": {
"The Geriatric 5Ms and the CGA": [
{
"f": "img/w7-cga-25_p1.jpg",
"c": "The Geriatric 5Ms on one hand: Matters most, Mind, Mobility, Medications, Multicomplexity",
"s": "Module 25: Comprehensive Geriatric History Explained, slide 1"
}
]
},
"w7-mood": {
"Risk factors for late-life depression": [
{
"f": "img/w7-mood-24_p22.jpg",
"c": "Life-span model: vulnerabilities, stressful events and health changes limit activities, cutting positive outcomes and leading to depression, with self-critical thinking feeding back",
"s": "Module 24: Mental Health Through Aging, slide 22"
}
]
},
"w7-cogtest": {
"MoCA: the domains and points": [
{
"f": "img/w7-cogtest-26_p7.jpg",
"c": "The MoCA (version 7.1): 30 points across visuospatial/executive, naming, attention, language, abstraction, delayed recall and orientation; normal is 26 or more",
"s": "Module 26: Approach to Cognitive Testing, slide 7"
}
]
},
"w7-cogdecline": {
"Risk factors for dementia": [
{
"f": "img/w7-cogdecline-27_p6.jpg",
"c": "Lancet Commission 2024: 14 modifiable risk factors across early, mid and late life, together up to 45% of dementia",
"s": "Module 27: Approach to Cognitive Decline, slide 6"
}
]
},
"w7-neuro": {
"What each part of the brain and cord does": [
{
"f": "img/w7-neuro-31_p6.jpg",
"c": "The four lobes and their main jobs: frontal (motor, speech production, executive), parietal (sensation, attention), temporal (hearing, language understanding, memory), occipital (vision)",
"s": "Module 31: Introduction to Neurofunction, slide 6"
}
],
"The motor pathway and where weakness can arise": [
{
"f": "img/w7-neuro-31_p12.jpg",
"c": "Corticospinal pathway from motor cortex through the internal capsule, crossing at the decussation of the pyramids, down to the anterior nerve roots",
"s": "Module 31: Introduction to Neurofunction, slide 12"
}
],
"Sensory and visual pathways": [
{
"f": "img/w7-neuro-31_p20.jpg",
"c": "Visual pathway: optic nerves, chiasm (nasal fibres cross), optic tracts, lateral geniculate nucleus and optic radiations to the visual cortex",
"s": "Module 31: Introduction to Neurofunction, slide 20"
}
]
},
"w8-intro": {
"Prescribing abbreviations": [
{
"f": "img/w8-intro-32_p16.jpg",
"c": "Common prescription abbreviations and their meanings: routes (po, IM, SC, IV, rectally, OD, OS, OU) and frequencies (qd, bid, tid, qid, qhs, 5X a day, q4h, q6h, qod, prn)",
"s": "Module 32: Introduction to Basic and Clinical Pharmacology, slide 16"
}
]
},
"w8-rx1": {
"The WHO 6-step framework": [
{
"f": "img/w8-rx1-32_p14.jpg",
"c": "The WHO 6-step model of rational prescribing: define the patient's problem, specify the therapeutic objective, select the treatment, write the prescription, give information and instructions, then monitor and stop",
"s": "Module 32: Introduction to Basic and Clinical Pharmacology, slide 14"
}
]
},
"w8-pd": {
"Quantal curves, therapeutic index and window": [
{
"f": "img/w8-pd-34_p15.jpg",
"c": "Quantal dose-response curves for therapeutic, toxic and lethal effects, with ED50, TD50 and LD50 marked and the therapeutic window between the effective and toxic curves",
"s": "Module 34: Pharmacodynamics How Drugs Work, slide 15"
}
],
"Agonists: full, partial and inverse": [
{
"f": "img/w8-pd-34_p69.jpg",
"c": "Graded dose-response curves for morphine (full agonist), buprenorphine (partial agonist, with its ceiling effect) and naloxone (antagonist): morphine is more efficacious, buprenorphine more potent",
"s": "Module 34: Pharmacodynamics How Drugs Work, slide 69"
}
],
"The four receptor families": [
{
"f": "img/w8-pd-34_p75.jpg",
"c": "The four major receptor families side by side: ligand-gated ion channels, G-protein coupled receptors, enzyme-linked receptors and intracellular (nuclear) receptors, with an example drug class and the intracellular effect of each",
"s": "Module 34: Pharmacodynamics How Drugs Work, slide 75"
}
],
"Ending the response: desensitization, tolerance, tachyphylaxis": [
{
"f": "img/w8-pd-34_p79.jpg",
"c": "Mechanisms that end a receptor's response: phosphorylation by PKA or beta-ARK with beta-arrestin binding that prevents G-protein coupling, then sequestration into endosomes and either recycling or lysosomal degradation",
"s": "Module 34: Pharmacodynamics How Drugs Work, slide 79"
}
],
"Dose-response in the clinic: three cases": [
{
"f": "img/w8-pd-34_p39.jpg",
"c": "Warfarin dose-response curves for two patients: at the same S-warfarin concentration patient A and patient B reach different INRs, giving new doses of 5.0 mg and 3.5 mg daily",
"s": "Module 34: Pharmacodynamics How Drugs Work, slide 39"
}
]
},
"w8-pk": {
"ADME and bioavailability": [
{
"f": "img/w8-pk-35_p6.jpg",
"c": "Absorption into the systemic circulation, where free drug equilibrates with protein-bound drug, receptors and tissue reservoirs before metabolism and excretion: the rate of absorption sets the onset and the amount absorbed sets the magnitude of effect",
"s": "Module 35: Pharmacokinetics How Our Body Deals with Drugs, slide 6"
}
],
"Routes of administration": [
{
"f": "img/w8-pk-35_p13.jpg",
"c": "Enteral and parenteral routes compared: absorption pattern and key advantages of oral, intramuscular, subcutaneous and intravenous administration",
"s": "Module 35: Pharmacokinetics How Our Body Deals with Drugs, slide 13"
}
],
"Distribution": [
{
"f": "img/w8-pk-35_p19.jpg",
"c": "Age-dependent changes in body composition between 20 and 65 to 80 years: body fat up 35%, plasma volume down 8%, total body water down 17% and extracellular fluid down 40%",
"s": "Module 35: Pharmacokinetics How Our Body Deals with Drugs, slide 19"
}
],
"CYP enzymes and what changes metabolism": [
{
"f": "img/w8-pk-35_p26.jpg",
"c": "Food and herbal substances acting on intestinal and hepatic metabolism, with the rule that enzyme induction lowers drug levels and enzyme inhibition raises them, and the opposite for prodrugs",
"s": "Module 35: Pharmacokinetics How Our Body Deals with Drugs, slide 26"
}
],
"Excretion": [
{
"f": "img/w8-pk-35_p32.jpg",
"c": "Enterohepatic recycling: conjugates excreted in bile are processed by intestinal bacteria, the freed drug re-enters the systemic circulation, and the rest leaves in the feces",
"s": "Module 35: Pharmacokinetics How Our Body Deals with Drugs, slide 32"
}
]
},
"w8-clinpk": {
"Steady state, loading and maintenance doses": [
{
"f": "img/w8-clinpk-36_p30.jpg",
"c": "Plasma concentration during repeated dosing with and without a loading dose: the loading dose reaches the plateau at once, while without it the concentration climbs over several elimination half-lives to the same steady state",
"s": "Module 36: Principles of Clinical Pharmacology, slide 30"
}
],
"The therapeutic window in practice": [
{
"f": "img/w8-clinpk-36_p38.jpg",
"c": "Narrow versus wide therapeutic range: heparin's concentration-time curve rises close to the toxic band, while aspirin's sits far below it",
"s": "Module 36: Principles of Clinical Pharmacology, slide 38"
}
]
},
"w8-rx3": {
"Six causes, two mechanisms": [
{
"f": "img/w8-rx3-38_p3.jpg",
"c": "Where variability acts: dose to blood concentration to target site concentration is pharmacokinetics, and target site concentration to desired or unwanted effects is pharmacodynamics",
"s": "Module 38: Prescribing 3 Individual Variability in Drug Response, slide 3"
},
{
"f": "img/w8-rx3-38_p5.jpg",
"c": "Population distribution of CYP2D6 drug metabolism activity: a multiphasic curve with poor, intermediate, normal and ultra-rapid metaboliser peaks, indicating a strong genetic contribution",
"s": "Module 38: Prescribing 3 Individual Variability in Drug Response, slide 5"
}
],
"Age, kidney and liver disease": [
{
"f": "img/w8-rx3-38_p22.jpg",
"c": "Diazepam half-life plotted against age: the half-life in hours rises roughly in line with age in years, from decreased clearance and increased volume of distribution",
"s": "Module 38: Prescribing 3 Individual Variability in Drug Response, slide 22"
}
],
"Drug-drug interactions in practice": [
{
"f": "img/w8-rx3-38_p33.jpg",
"c": "Felodipine concentration over 24 hours with water, erythromycin and grapefruit juice: erythromycin raises the area under the curve by 250%, and the table shows the odds of hospital admission for hypotension with each macrolide",
"s": "Module 38: Prescribing 3 Individual Variability in Drug Response, slide 33"
},
{
"f": "img/w8-rx3-38_p37.jpg",
"c": "Odds ratios for gastrointestinal bleeding with antithrombotic drugs alone and in combination: the combinations sit well to the right of the single agents, showing a more than additive risk",
"s": "Module 38: Prescribing 3 Individual Variability in Drug Response, slide 37"
}
]
},
"w8-life": {
"Children are not small adults": [
{
"f": "img/w8-life-39_p19.jpg",
"c": "Developmental changes from birth to adulthood: metabolic capacity of CYP3A4, CYP1A2, CYP2D6 and UGT2B7, body water and fat, gastrointestinal function, renal function and skin, all changing on different timescales",
"s": "Module 39: Therapeutics Across Lifespan Paeds Geriatrics Adult, slide 19"
}
],
"Ontogeny of metabolism and excretion": [
{
"f": "img/w8-life-39_p29.jpg",
"c": "Percentage of adult activity for CYP3A4, CYP1A2, CYP2D6 and UGT2B7 from under 24 hours to 1 to 10 years: each enzyme matures at its own rate and some exceed adult activity in childhood",
"s": "Module 39: Therapeutics Across Lifespan Paeds Geriatrics Adult, slide 29"
},
{
"f": "img/w8-life-39_p30.jpg",
"c": "Clearance maturation against postmenstrual age for several drugs and for GFR: clearance is very low at birth and reaches adult values at different times, with the 2 to 4 year band marked",
"s": "Module 39: Therapeutics Across Lifespan Paeds Geriatrics Adult, slide 30"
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


/* ================= WEEK 5 VISUALS: the well adult ================= */
Object.assign(VTXT,{
w5map:['Mean arterial pressure from a BP reading','Drag the systolic and diastolic sliders to see MAP on the pressure wave. Then pick a sympathetic firing rate and watch the arteriole, TPR and MAP respond.','MAP = DP + 1/3 (SP − DP), so it sits closer to diastolic (120/80 gives 93). MAP = CO × TPR: more sympathetic firing narrows arterioles, raising TPR and MAP; less firing dilates them and lowers MAP.'],
w5thresh:['Moving the cut-off: sensitivity vs specificity','Drag the decision threshold across the overlapping healthy (green) and diseased (red) results. The shaded areas are the false positives and false negatives.','Because healthy and diseased results overlap, no cut-off is perfect. A lower cut-off catches more disease (sensitivity up) but flags more healthy people (specificity down): good for screening, while a high cut-off confirms.'],
w5ppv:['Same test, different prevalence: predictive value','Pick one of the slide examples, or drag prevalence, sensitivity and specificity. The 2×2 table and the PPV and NPV bars update.','Sensitivity and specificity belong to the test, but PPV depends on prevalence. A 95/95 test has a PPV of 16% at 1% prevalence and 89% at 30%: in a mostly healthy population, most positives are false.'],
w5phq:['Reading a PHQ-9, GAD-7 or CAGE score','Choose a tool, then drag the score. The band lights up with the severity and, for PHQ-9 and GAD-7, the action the slides propose.','PHQ-9 (depression, 0-27) and GAD-7 (anxiety, 0-21) both cover the past 2 weeks. Mild means watchful waiting; moderate, consider CBT and medication; severe, treat and consider referral. CAGE 2-3 raises high suspicion of an alcohol problem.']
});
SIDE.add('w5phq');

const w5cl=(v,a,z)=>Math.min(z,Math.max(a,isNaN(v)?a:v));

/* ---- MAP calculator and sympathetic tone ---- */
V.w5map=el=>{
 const b=frame(el,{t:'Mean arterial pressure from a BP reading'});
 const FIRE=[{n:'0 AP/s',r:30,tpr:'↓ TPR',map:'↓ MAP',c:'var(--sky)',tx:'No sympathetic firing: smooth muscle relaxes, the arteriole dilates, resistance falls and MAP falls.'},
  {n:'1 AP/s (tone)',r:22,tpr:'normal TPR',map:'normal MAP',c:'var(--ok)',tx:'Resting sympathetic tone (about 1 impulse per second) keeps arterioles partly constricted.'},
  {n:'10 AP/s',r:12,tpr:'↑ TPR',map:'↑ MAP',c:'var(--bad)',tx:'High firing: the arteriole constricts, resistance rises and MAP rises (CO × TPR).'}];
 let sp=120,dp=80,f=1;
 b.innerHTML=`<svg viewBox="0 0 480 210" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Systolic: <b class="spv"></b> mmHg</label><input type="range" min="90" max="200" step="1" value="${sp}" class="rng2 rsp" aria-label="Systolic pressure"><label class="small" style="display:block">Diastolic: <b class="dpv"></b> mmHg</label><input type="range" min="50" max="120" step="1" value="${dp}" class="rng2 rdp" aria-label="Diastolic pressure"></div>
 <div class="vctl"><span class="small">Sympathetic firing to arterioles:</span>${pills(FIRE.map(x=>x.n),f,'pf')}</div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const Y=v=>190-(v-40)/(210-40)*170;
 const draw=()=>{
  if(dp>=sp-10)dp=sp-10;
  b.querySelector('.rdp').value=dp;
  b.querySelector('.spv').textContent=sp;b.querySelector('.dpv').textContent=dp;
  const map=Math.round(dp+(sp-dp)/3);
  const cat=(sp>=135||dp>=85)?['High risk','var(--bad)']:(sp>120||dp>80)?['Medium risk','var(--iod)']:['Low risk','var(--ok)'];
  // pressure wave: two beats, fast systolic rise then diastolic run-off
  let d='';const x0=40,w=280;
  for(let i=0;i<=120;i++){const t=i/120*2,ph=t%1;const v=ph<0.15?dp+(sp-dp)*Math.sin(ph/0.15*Math.PI/2):dp+(sp-dp)*Math.pow(1-(ph-0.15)/0.85,1.5);d+=(i?'L':'M')+(x0+i/120*w).toFixed(1)+' '+Y(v).toFixed(1);}
  let g=T(40,14,'Arterial pressure (mmHg)',{s:12,w:700});
  [60,100,140,180].forEach(v=>{g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(x0-6,Y(v)+4,v,{a:'end',s:10,c:'var(--mute)'});});
  g+=`<path d="${d}" fill="none" stroke="var(--vio)" stroke-width="2.5"/>`;
  g+=`<line x1="${x0}" x2="${x0+w}" y1="${Y(map)}" y2="${Y(map)}" stroke="var(--saf)" stroke-width="2" stroke-dasharray="6 4"/>`+T(x0+w+4,Y(map)+4,'MAP '+map,{s:12,w:800,c:'var(--saf)'});
  g+=T(x0+w+4,Y(sp)+4,'SP '+sp,{s:11,c:'var(--mute)'})+T(x0+w+4,Y(dp)+12,'DP '+dp,{s:11,c:'var(--mute)'});
  const F=FIRE[f],cx=420,cy=95;
  g+=T(cx,14,'Arteriole',{a:'middle',s:12,w:700});
  g+=`<circle cx="${cx}" cy="${cy}" r="36" fill="var(--rose-bg)" stroke="var(--rose)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${F.r}" fill="var(--bad-bg)" stroke="var(--bad)" class="tr" style="transition:r .5s ease"/>`;
  g+=T(cx,150,F.tpr,{a:'middle',s:12.5,w:800,c:F.c})+T(cx,170,F.map,{a:'middle',s:12.5,w:800,c:F.c});
  sv.innerHTML=g;
  info.innerHTML=`<b>${sp}/${dp}: MAP = ${dp} + 1/3 × (${sp} − ${dp}) = ${map} mmHg.</b> Heart and Stroke category: <b style="color:${cat[1]}">${cat[0]}</b>.<div class="rx">${F.n}: ${F.tx}</div>`;
 };
 b.querySelector('.rsp').oninput=e=>{sp=w5cl(+e.target.value,90,200);draw();};
 b.querySelector('.rdp').oninput=e=>{dp=w5cl(+e.target.value,50,120);draw();};
 b.querySelectorAll('.pf .pill').forEach(p=>p.onclick=()=>{f=+p.dataset.i;setPills(b.querySelector('.pf'),f);draw();});
 draw();
};

/* ---- threshold over overlapping distributions ---- */
const w5erf=x=>{const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+0.3275911*x);const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return s*y;};
const w5cdf=(x,m,s)=>0.5*(1+w5erf((x-m)/(s*Math.SQRT2)));
V.w5thresh=el=>{
 const b=frame(el,{t:'Moving the cut-off: sensitivity vs specificity'});
 const H={m:40,s:10},D={m:70,s:12};let th=55;
 b.innerHTML=`<svg viewBox="0 0 480 200" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Decision threshold: <b class="thv"></b> (positive if above)</label><input type="range" min="15" max="100" step="1" value="${th}" class="rng2 rth" aria-label="Decision threshold"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X=v=>30+(v-10)/(105-10)*430,pdf=(x,m,s)=>Math.exp(-0.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
 const peak=pdf(40,40,10),Yp=p=>160-p/peak*125;
 const path=(m,s,lo,hi,close)=>{let d='';for(let x=lo;x<=hi+0.001;x+=0.5){d+=(d?'L':'M')+X(x).toFixed(1)+' '+Yp(pdf(x,m,s)).toFixed(1);}return close?d+`L${X(hi).toFixed(1)} 160L${X(lo).toFixed(1)} 160Z`:d;};
 const draw=()=>{
  b.querySelector('.thv').textContent=th;
  const sens=1-w5cdf(th,D.m,D.s),spec=w5cdf(th,H.m,H.s);
  let g=`<line x1="30" x2="460" y1="160" y2="160" stroke="var(--ink)"/>`+T(245,192,'Test result →',{a:'middle',s:11,c:'var(--mute)'});
  g+=`<path d="${path(H.m,H.s,10,105,1)}" fill="var(--ok-bg)" stroke="none"/><path d="${path(D.m,D.s,10,105,1)}" fill="var(--bad-bg)" stroke="none" opacity=".85"/>`;
  g+=`<path d="${path(H.m,H.s,th,105,1)}" fill="var(--ok)" opacity=".55" class="tr"/><path d="${path(D.m,D.s,10,th,1)}" fill="var(--bad)" opacity=".55" class="tr"/>`;
  g+=`<path d="${path(H.m,H.s,10,105,0)}" fill="none" stroke="var(--ok)" stroke-width="2"/><path d="${path(D.m,D.s,10,105,0)}" fill="none" stroke="var(--bad)" stroke-width="2"/>`;
  g+=T(X(40),Yp(peak)-6,'Healthy',{a:'middle',s:12,w:700,c:'var(--ok)'})+T(X(78),Yp(pdf(70,70,12))-6,'Disease',{a:'middle',s:12,w:700,c:'var(--bad)'});
  g+=`<line x1="${X(th)}" x2="${X(th)}" y1="18" y2="168" stroke="var(--ink)" stroke-width="2.5"/>`+T(X(th),14,'threshold',{a:'middle',s:11,w:700});
  g+=T(X(th)-6,178,'← negative',{a:'end',s:11,c:'var(--mute)'})+T(X(th)+6,178,'positive →',{s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>Sensitivity ${Math.round(sens*100)}%</b> (diseased above the line) · <b>Specificity ${Math.round(spec*100)}%</b> (healthy below the line).<br>Dark red = <b>false negatives</b> (disease called negative); dark green = <b>false positives</b> (healthy called positive).<div class="rx">${th<50?'Low cut-off: few false negatives, many false positives. This is an exclusion limit, the kind of setting used to screen or rule out.':th>65?'High cut-off: few false positives, many false negatives. This is a confirmation limit, used to rule in.':'Middle cut-off: a trade-off; both kinds of error occur.'}</div>`;
 };
 b.querySelector('.rth').oninput=e=>{th=w5cl(+e.target.value,15,100);draw();};
 draw();
};

/* ---- prevalence and predictive value ---- */
V.w5ppv=el=>{
 const b=frame(el,{t:'Same test, different prevalence: predictive value'});
 const PRE=[{n:'1% prevalence (95/95)',p:1,se:95,sp:95,N:10000},{n:'30% prevalence (95/95)',p:30,se:95,sp:95,N:1000},{n:'CK-MB at 5%',p:5,se:90,sp:90,N:1000},{n:'CK-MB at 50%',p:50,se:90,sp:90,N:1000}];
 let k=0,p=1,se=95,sp=95,N=10000;
 b.innerHTML=pills(PRE.map(x=>x.n),k,'pp')+`<svg viewBox="0 0 480 170" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Prevalence: <b class="pv"></b>%</label><input type="range" min="0.5" max="60" step="0.5" value="${p}" class="rng2 rp" aria-label="Prevalence"><label class="small" style="display:block">Sensitivity: <b class="sev"></b>%</label><input type="range" min="50" max="99" step="1" value="${se}" class="rng2 rse" aria-label="Sensitivity"><label class="small" style="display:block">Specificity: <b class="spv"></b>%</label><input type="range" min="50" max="99" step="1" value="${sp}" class="rng2 rsp" aria-label="Specificity"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const fmt=n=>Math.round(n).toLocaleString('en-CA');
 const draw=()=>{
  b.querySelector('.pv').textContent=p;b.querySelector('.sev').textContent=se;b.querySelector('.spv').textContent=sp;
  b.querySelector('.rp').value=p;b.querySelector('.rse').value=se;b.querySelector('.rsp').value=sp;
  const dis=N*p/100,hea=N-dis,TP=dis*se/100,FN=dis-TP,TN=hea*sp/100,FP=hea-TN;
  const ppv=TP/(TP+FP)*100,npv=TN/(TN+FN)*100;
  let g=T(10,16,`Population ${fmt(N)}`,{s:12,w:700});
  const cx=[150,250],cy=[50,95],cw=96,ch=40;
  g+=T(cx[0]+cw/2,34,'Disease',{a:'middle',s:11.5,w:700,c:'var(--bad)'})+T(cx[1]+cw/2,34,'No disease',{a:'middle',s:11.5,w:700,c:'var(--ok)'});
  g+=T(140,cy[0]+25,'Test +',{a:'end',s:11.5,w:700})+T(140,cy[1]+25,'Test −',{a:'end',s:11.5,w:700});
  [[TP,'TP',0,0,'var(--bad-bg)'],[FP,'FP',1,0,'var(--iod-bg)'],[FN,'FN',0,1,'var(--iod-bg)'],[TN,'TN',1,1,'var(--ok-bg)']].forEach(([v,l,i,j,c])=>{g+=`<rect x="${cx[i]}" y="${cy[j]}" width="${cw}" height="${ch}" rx="6" fill="${c}" stroke="var(--line)"/>`+T(cx[i]+cw/2,cy[j]+17,l,{a:'middle',s:10.5,c:'var(--mute)'})+T(cx[i]+cw/2,cy[j]+33,fmt(v),{a:'middle',s:14,w:800});});
  const bar=(y,lab,val,col)=>`<rect x="360" y="${y}" width="110" height="14" rx="7" fill="var(--panel)" stroke="var(--line)"/><rect x="360" y="${y}" width="${Math.max(3,val*1.1)}" height="14" rx="7" fill="${col}" class="tr"/>`+T(360,y-4,`${lab} ${val.toFixed(1)}%`,{s:12,w:800,c:col});
  g+=bar(62,'PPV',ppv,'var(--vio)')+bar(110,'NPV',npv,'var(--sky)');
  g+=T(150,158,`PPV = TP/(TP+FP) = ${fmt(TP)}/${fmt(TP+FP)}`,{s:11,c:'var(--mute)'});
  sv.innerHTML=g;
  info.innerHTML=`<b>At ${p}% prevalence, ${ppv.toFixed(1)}% of positive results are true.</b> ${ppv<50?`Most positives (${fmt(FP)} of ${fmt(TP+FP)}) are false: the healthy majority supplies them even at ${sp}% specificity.`:'Most positives are now real because the disease is common in this group.'}<div class="rx">Sensitivity and specificity stayed at ${se}% and ${sp}%; only prevalence decides how much a positive result means.</div>`;
 };
 b.querySelectorAll('.pp .pill').forEach(x=>x.onclick=()=>{k=+x.dataset.i;const P=PRE[k];p=P.p;se=P.se;sp=P.sp;N=P.N;setPills(b.querySelector('.pp'),k);draw();});
 const off=()=>{setPills(b.querySelector('.pp'),-1);};
 b.querySelector('.rp').oninput=e=>{p=w5cl(+e.target.value,0.5,60);off();draw();};
 b.querySelector('.rse').oninput=e=>{se=w5cl(+e.target.value,50,99);off();draw();};
 b.querySelector('.rsp').oninput=e=>{sp=w5cl(+e.target.value,50,99);off();draw();};
 draw();
};

/* ---- PHQ-9 / GAD-7 / CAGE score reader ---- */
V.w5phq=el=>{
 const b=frame(el,{t:'Reading a PHQ-9, GAD-7 or CAGE score'});
 const TOOLS=[
  {n:'PHQ-9',what:'Depression, past 2 weeks',max:27,bands:[[0,4,'None','None','var(--ok)'],[5,9,'Mild','Watchful waiting; repeat at follow-up','var(--sky)'],[10,14,'Moderate','Consider CBT and pharmacotherapy','var(--iod)'],[15,19,'Moderately severe','Start pharmacotherapy and CBT now','var(--saf)'],[20,27,'Severe','Pharmacotherapy and CBT; consider psychiatry referral','var(--bad)']],note:'Item 9 asks about thoughts of being better off dead or of self-harm: always follow up a positive answer, whatever the total.'},
  {n:'GAD-7',what:'Anxiety, past 2 weeks',max:21,bands:[[0,5,'None','None','var(--ok)'],[6,10,'Mild','Watchful waiting; repeat at follow-up','var(--sky)'],[11,15,'Moderate','Consider CBT and pharmacotherapy','var(--iod)'],[16,21,'Severe','Pharmacotherapy and CBT; consider psychiatry referral','var(--bad)']],note:'Bands from the slide table. Another slide uses cut-offs of 5, 10 and 15 (mild, moderate, severe), with 10 or more prompting further evaluation.'},
  {n:'CAGE',what:'Alcohol: Cut down, Annoyed, Guilty, Eye-opener',max:4,bands:[[0,1,'Low risk','','var(--ok)'],[2,3,'High suspicion','','var(--iod)'],[4,4,'Virtually diagnostic','','var(--bad)']],note:'One point for each yes. Pair with AUDIT (20+ suggests addiction) for a fuller picture.'}];
 let t=0,sc=[7,7,1];
 b.innerHTML=pills(TOOLS.map(x=>x.n),t,'pt')+`<svg viewBox="0 0 480 120" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Score: <b class="scv"></b></label><input type="range" min="0" max="27" step="1" value="${sc[0]}" class="rng2 rsc" aria-label="Score"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rg=b.querySelector('.rsc');
 const draw=()=>{
  const Tl=TOOLS[t],s=sc[t];rg.max=Tl.max;rg.value=s;b.querySelector('.scv').textContent=`${s} / ${Tl.max}`;
  const X=v=>20+v/(Tl.max+1)*440;
  let g=T(20,18,`${Tl.n}: ${Tl.what}`,{s:12.5,w:700});
  const cur=Tl.bands.find(B=>s>=B[0]&&s<=B[1]);
  Tl.bands.forEach(B=>{const on=B===cur;g+=`<rect x="${X(B[0])}" y="34" width="${X(B[1]+1)-X(B[0])-2}" height="30" rx="6" fill="${B[4]}" opacity="${on?.9:.22}" class="tr"/>`+T((X(B[0])+X(B[1]+1))/2-1,53,B[0]===B[1]?B[0]:`${B[0]}-${B[1]}`,{a:'middle',s:11,w:700,c:on?'#fff':'var(--ink)'});});
  g+=`<path d="M${X(s+0.5)} 32 l-6 -9 h12 z" fill="var(--ink)"/>`;
  g+=T(X(s+0.5),88,cur[2],{a:'middle',s:13,w:800,c:cur[4],h:1});
  sv.innerHTML=g;
  info.innerHTML=`<b>${Tl.n} ${s}: ${cur[2]}.</b>${cur[3]?` Proposed action: ${cur[3]}.`:' (The slides give an interpretation for CAGE, not a treatment action.)'}<div class="rx">${Tl.note}</div>`;
 };
 b.querySelectorAll('.pt .pill').forEach(x=>x.onclick=()=>{t=+x.dataset.i;setPills(b.querySelector('.pt'),t);draw();});
 rg.oninput=e=>{sc[t]=w5cl(+e.target.value,0,TOOLS[t].max);draw();};
 draw();
};

VMAPX['w5-bp']=Object.assign(VMAPX['w5-bp']||{},{'Mean arterial pressure: the equations':['w5map']});
VMAPX['w5-labmed']=Object.assign(VMAPX['w5-labmed']||{},{'Accuracy, precision, sensitivity and specificity':['w5thresh'],'Prevalence and predictive value':['w5ppv']});
VMAPX['w5-anxiety']=Object.assign(VMAPX['w5-anxiety']||{},{'Screening tools and scores':['w5phq']});

/* ================= WEEK 6 VISUALS: cancer, from a lump to a diagnosis ================= */
Object.assign(VTXT,{
w6imaging:['Which breast imaging test first?','Pick a patient. The top shows the tests in order; the chart below shows each test\'s radiation dose on a log scale, with the ones in this plan lit.','Start with the safest test that changes management: ultrasound for a palpable lump or anyone under 30, mammography next, MRI for high-risk screening and local staging, and CT only to stage a proven cancer.'],
w6hits:['Two hits: why inherited cancers come early','Choose sporadic or hereditary, then watch 48 cells age (or drag the age slider). Each cell has two copies of a tumour suppressor gene; a cell turns red when both copies are hit.','In sporadic cancer one cell must collect two independent hits, so it is rare and late. A hereditary mutation gives every cell its first hit at conception, so one more hit is enough: tumours come earlier, more often and in more than one place.'],
w6plan:['Build a screening plan (Ontario, 2026)','Set the age with the slider, choose the anatomy, then switch on any risk factors. Each row gives the program that applies.','Screening is for people without symptoms. Average risk: mammogram every 2 years at 40–74, FIT every 2 years at 45–74, HPV test every 5 years from 25, and no routine PSA. Risk factors change the test, the start age or the interval.'],
w6ladder:['The pathologist\'s certainty code','Tap a rung of the ladder to see what the phrase means, how you might say it to a patient, and what usually happens next.','The phrases are a ranked scale of risk, not synonyms. Only "positive" means cancer is confirmed; the middle rungs need correlation with the clinical picture and often a conversation with the pathologist.']
});
SIDE.add('w6ladder');

/* ---- Breast imaging chooser ---- */
V.w6imaging=el=>{
 const b=frame(el,{t:'Which breast imaging test first?'});
 const EX=[['Ultrasound',0,'no radiation'],['MRI',0,'no radiation'],['Chest x-ray',0.1,'10 days'],['Mammogram',0.4,'7 weeks'],['Chest CT',7,'2 years'],['CT abdo/pelvis',10,'3 years'],['PET/CT',25,'8 years']];
 const SC=[
  {n:'Lump, age 25',k:'Diagnostic',s:[['Ultrasound','First test for a palpable lump, and the first test in women under 30.'],['US-guided core biopsy','If the lump needs tissue: core shows architecture and invasion.']],u:['Ultrasound']},
  {n:'Lump, age 34 (Kiaria)',k:'Diagnostic',s:[['Ultrasound','First test for a palpable lump.'],['Mammogram ± contrast','Diagnostic mammography, with contrast enhancement or tomosynthesis as needed.'],['US-guided core biopsy','Breast mass; FNAB or core of the axillary node.']],u:['Ultrasound','Mammogram']},
  {n:'Pain or discharge',k:'Diagnostic',s:[['Ultrasound','Also the first test for pain, tenderness or nipple discharge.']],u:['Ultrasound']},
  {n:'BRCA carrier, 35, well',k:'High-risk screening',s:[['Mammogram every year','High-risk track, ages 30–69.'],['Breast MRI every year','MRI is the high-risk screening adjunct; ultrasound is the alternative when MRI isn\'t possible.']],u:['Mammogram','MRI']},
  {n:'Average risk, 52, well',k:'Screening',s:[['Mammogram every 2 years','Average-risk OBSP, ages 40–74.']],u:['Mammogram']},
  {n:'Biopsy-proven cancer',k:'Staging',s:[['Breast MRI','Local staging of the cancer.'],['CT ± PET/CT','Whole-body staging after biopsy, when indicated. Never for work-up or screening.']],u:['MRI','Chest CT','CT abdo/pelvis','PET/CT']}];
 let cur=1;
 b.innerHTML=pills(SC.map(s=>s.n),cur)+'<svg viewBox="0 0 480 290" class="vz"></svg><div class="vinfo"></div>';
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const S=SC[cur];let g=T(10,18,S.k.toUpperCase(),{s:11,w:800,c:'var(--w6)'});
  const n=S.s.length,w=(460-(n-1)*22)/n;
  S.s.forEach((st,i)=>{const x=10+i*(w+22);
   g+=`<rect x="${x}" y="28" width="${w}" height="44" rx="10" fill="var(--w6-bg)" stroke="var(--w6)" class="tr"/>`+T(x+w/2,48,(i+1)+'. '+st[0],{a:'middle',s:12,w:700})+T(x+w/2,63,i===0?'first':'then',{a:'middle',s:10.5,c:'var(--mute)'});
   if(i<n-1)g+=`<path d="M${x+w+4} 50 h12 l-5 -5 M${x+w+16} 50 l-5 5" stroke="var(--mute)" stroke-width="2" fill="none"/>`;});
  g+=T(10,100,'Effective dose (mSv, log scale) and natural-background equivalent',{s:11.5,w:700});
  const L=v=>130+(Math.log10(v)+1.2)/(Math.log10(25)+1.2)*230;
  [0.1,1,10].forEach(v=>{g+=`<line x1="${L(v)}" x2="${L(v)}" y1="108" y2="282" stroke="var(--line)" stroke-dasharray="3 3"/>`+T(L(v),288,v,{a:'middle',s:10,c:'var(--mute)'});});
  EX.forEach((e,i)=>{const y=112+i*24,on=S.u.includes(e[0]);
   g+=T(122,y+12,e[0],{a:'end',s:11.5,w:on?800:500,c:on?'var(--ink)':'var(--mute)'});
   if(e[1]>0)g+=`<rect x="130" y="${y}" width="${L(e[1])-130}" height="16" rx="4" fill="${e[1]>=7?'var(--bad)':'var(--iod)'}" opacity="${on?1:.25}" class="tr"/>`+T(L(e[1])+6,y+12,e[1]+' mSv · '+e[2],{s:11,w:on?700:400,c:on?'var(--ink)':'var(--mute)'});
   else g+=`<rect x="130" y="${y}" width="6" height="16" rx="3" fill="var(--ok)" opacity="${on?1:.3}"/>`+T(142,y+12,e[2],{s:11,w:on?700:400,c:on?'var(--ok)':'var(--mute)'});});
  sv.innerHTML=g;
  info.innerHTML=`<b>${S.n}</b> (${S.k.toLowerCase()})`+S.s.map((st,i)=>`<div class="rx"><b>${i+1}. ${st[0]}</b>: ${st[1]}</div>`).join('');
 };
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{cur=+p.dataset.i;setPills(b.querySelector('.pills'),cur);draw();});
 draw();
};

/* ---- Knudson two-hit simulation ---- */
V.w6hits=el=>{
 const b=frame(el,{t:'Two hits: why inherited cancers come early'});
 let mode=0,age=0,manual=false;
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
 const M=330,N=48;
 const H=[...Array(N)].map(()=>[-M*Math.log(1-rnd()),-M*Math.log(1-rnd())]);
 b.innerHTML=pills(['Sporadic','Hereditary (first hit inborn)'],mode)+`<svg viewBox="0 0 480 250" class="vz"></svg>
 <div><label class="small" style="display:block;margin-top:4px">Age: <b class="agv"></b> years</label><input type="range" min="0" max="80" step="1" value="0" class="rng2 rage" aria-label="Age"></div><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rg=b.querySelector('.rage');
 const hitAt=(c,k)=>mode===1&&k===0?0:H[c][k];
 const draw=()=>{
  let g=`<rect x="20" y="12" width="440" height="10" rx="5" fill="var(--panel)" stroke="var(--line)"/><rect x="20" y="12" width="${Math.max(2,age/80*440)}" height="10" rx="5" fill="var(--w6)"/>`;
  [0,20,40,60,80].forEach(v=>{g+=T(20+v/80*440,36,v,{a:'middle',s:10,c:'var(--mute)'});});
  let one=0,two=0,first=null;
  for(let c=0;c<N;c++){
   const h0=hitAt(c,0)<=age,h1=hitAt(c,1)<=age,both=h0&&h1;
   if(both)two++;else if(h0||h1)one++;
   const t2=Math.max(hitAt(c,0),hitAt(c,1));if(t2<=80&&(first===null||t2<first))first=t2;
   const x=40+(c%12)*36,y=62+Math.floor(c/12)*44;
   g+=`<circle cx="${x}" cy="${y}" r="16" fill="${both?'var(--bad)':'var(--panel)'}" stroke="${both?'var(--bad)':'var(--line)'}" stroke-width="1.5" class="tr"/>`;
   g+=`<rect x="${x-8}" y="${y-9}" width="5" height="18" rx="2" fill="${h0?(both?'#fff':'var(--bad)'):'var(--ok)'}"/><rect x="${x+3}" y="${y-9}" width="5" height="18" rx="2" fill="${h1?(both?'#fff':'var(--bad)'):'var(--ok)'}"/>`;
  }
  g+=`<rect x="40" y="236" width="10" height="10" rx="2" fill="var(--ok)"/>`+T(56,245,'working copy',{s:11,c:'var(--mute)'})+`<rect x="150" y="236" width="10" height="10" rx="2" fill="var(--bad)"/>`+T(166,245,'hit copy',{s:11,c:'var(--mute)'})+`<circle cx="250" cy="241" r="6" fill="var(--bad)"/>`+T(262,245,'both copies lost: tumour can start',{s:11,c:'var(--mute)'});
  sv.innerHTML=g;b.querySelector('.agv').textContent=Math.round(age);if(!manual)rg.value=Math.round(age);
  info.innerHTML=`<b>Age ${Math.round(age)}</b> (${mode?'hereditary':'sporadic'}): <b>${two}</b> of ${N} cells have lost both copies; ${one} carry one hit.`+
   `<div class="rx">${first===null?'No cell loses both copies by age 80 in this run.':'First cell with two hits: age <b>'+Math.round(first)+'</b>.'} ${mode?'Every cell started with one hit at conception, so a single further event is enough.':'Two independent rare events must strike the same cell, so this happens late, if at all.'}</div>`;
 };
 const lp=loop(el,t=>{if(manual)return;age=Math.min(80,(t*9)%100);draw();});
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{mode=+p.dataset.i;setPills(b.querySelector('.pills'),mode);manual=false;lp.reset();age=0;draw();});
 rg.oninput=e=>{manual=true;age=+e.target.value;draw();};
 draw();
};

/* ---- Screening planner ---- */
V.w6plan=el=>{
 const b=frame(el,{t:'Build a screening plan (Ontario, 2026)'});
 let anat=0,age=45;const on={brca:false,crc:false,imm:false,pro:false,sym:false};
 const TG=()=>[['brca',anat?'BRCA carrier':'High breast risk (BRCA, ≥25%, chest RT)'],['crc','FDR with CRC <60, or ≥2 FDRs'],anat?['pro','Higher prostate risk (FDR or Black)']:['imm','Immunocompromised'],['sym','Has symptoms']];
 b.innerHTML=pills(['Cervix and breasts','Prostate'],anat)+`<div class="vctl"><div class="pills tgl"></div></div>
 <div><label class="small" style="display:block;margin-top:4px">Age: <b class="agv"></b></label><input type="range" min="20" max="85" step="1" value="${age}" class="rng2 rage" aria-label="Age"></div>
 <div class="rows" style="display:grid;gap:6px;margin-top:8px"></div><div class="vinfo"></div>`;
 const rows=b.querySelector('.rows'),tg=b.querySelector('.tgl'),info=b.querySelector('.vinfo');
 const rowH=(name,col,txt,st)=>`<div style="display:grid;grid-template-columns:96px 1fr;gap:8px;align-items:start;padding:7px 9px;border:1px solid var(--line);border-left:4px solid ${col};border-radius:8px;background:var(--soft)"><b style="color:${col}">${name}</b><span>${txt}${st?` <span class="small" style="color:${st==='yes'?'var(--ok)':st==='hi'?'var(--bad)':'var(--mute)'};font-weight:700">· ${st==='yes'?'screen':st==='hi'?'enhanced':'no routine screen'}</span>`:''}</span></div>`;
 const draw=()=>{
  b.querySelector('.agv').textContent=age;
  tg.innerHTML=TG().map(([k,l])=>`<button class="pill ${on[k]?'on':''}" data-k="${k}">${l}</button>`).join('');
  tg.querySelectorAll('button').forEach(x=>x.onclick=()=>{on[x.dataset.k]=!on[x.dataset.k];draw();});
  let h='';
  if(on.sym){rows.innerHTML=rowH('All','var(--bad)','Symptoms mean a <b>diagnostic work-up</b>, not screening. Investigate the symptom; do not use FIT for bowel symptoms or anemia, and refer.','');info.innerHTML='<b>Screening is only for people without symptoms.</b>';return;}
  let br,cr,cx,pr;
  if(anat===0){
   if(on.brca)br=age<30?['Specialist and genetics follow-up; the high-risk program starts at 30.','']:age<=69?['<b>Mammogram every year ± breast MRI ± ultrasound</b> (high-risk OBSP, 30–69).','hi']:age<=74?['Past the 30–69 high-risk window; the average-risk mammogram program runs to 74.','yes']:['Past program age (74); individual decision.',''];
   else br=age<40?['Not yet: average-risk mammograms start at 40.','']:age<=74?['<b>Mammogram every 2 years</b> (OBSP, 40–74).','yes']:['Past program age (74).',''];
   cx=age<25?['Not yet: starts at 25 (if ever sexually active).','']:age<=64?[`<b>HPV test every ${on.imm?3:5} years</b>${on.imm?' (immunocompromised)':''}.`,on.imm?'hi':'yes']:age<=69?[on.imm?'<b>Continue HPV testing every 3 years to 74</b> (immunocompromised).':'Stop after <b>one negative HPV test</b> at 65–69; if never screened at 65–69, screen to 74.',on.imm?'hi':'yes']:age<=74?['Only if not screened at 65–69 or immunocompromised: continue to 74.','']:['<b>Not recommended</b> at 75+; still investigate symptoms or a visible abnormality.',''];
  }else{
   br=on.brca?['<b>Clinical breast exam every 6–12 months</b> (BRCA carrier).','hi']:['Not part of the OBSP.',''];
   if(on.brca&&age>=45)pr=['<b>DRE and PSA every year from 45</b> (BRCA carrier).','hi'];
   else if(age>70)pr=['<b>Avoid PSA testing</b> over 70 (or life expectancy under 15 years).',''];
   else if(on.pro&&age>=40)pr=['<b>Shared decision about PSA</b>: CUA/AUA, from 40 at increased risk (FDR RR 2.53; Black men RR 1.63).','hi'];
   else pr=['<b>No routine PSA screening</b> (Cancer Care Ontario, Canadian Task Force).',''];
  }
  cr=on.crc?(age<40?['Colonoscopy from <b>40, or 10 years before the relative\'s diagnosis</b> (whichever is first).','hi']:age<=74?['<b>Colonoscopy</b> instead of FIT (increased risk).','hi']:['Past program age (74).','']):age<45?['Not yet: FIT starts at 45.','']:age<=74?['<b>FIT every 2 years</b> (45–74); abnormal → colonoscopy within 8 weeks.','yes']:['Past program age (74).',''];
  h+=rowH('Breast','var(--rose)',br[0],br[1]||'no');
  h+=rowH('Colorectal','var(--iod)',cr[0],cr[1]||'no');
  if(anat===0)h+=rowH('Cervix','var(--vio)',cx[0],cx[1]||'no');else h+=rowH('Prostate','var(--sky)',pr[0],pr[1]||'no');
  rows.innerHTML=h;
  info.innerHTML=`<b>Age ${age}, ${anat?'prostate':'cervix and breasts'}</b>${Object.keys(on).filter(k=>on[k]).length?' with risk factors on':' at average risk'}.<div class="rx">Ontario program ages and intervals as taught (updated August 2026). Guidelines change; check the current program before advising a patient.</div>`;
 };
 b.querySelector('.pills').querySelectorAll('.pill').forEach(p=>p.onclick=()=>{anat=+p.dataset.i;setPills(b.querySelector('.pills'),anat);draw();});
 b.querySelector('.rage').oninput=e=>{age=+e.target.value;draw();};
 draw();
};

/* ---- Uncertainty ladder ---- */
V.w6ladder=el=>{
 const b=frame(el,{t:'The pathologist\'s certainty code'});
 const R=[
  ['Positive for malignancy','var(--bad)',1,'Cancer is present in the sample.','"The biopsy shows a cancer."','Stage it and plan treatment (e.g. Kiaria\'s core biopsy: invasive mammary carcinoma).'],
  ['Suspicious for malignancy','var(--saf)',.8,'Features strongly suggest cancer, but not enough for a firm diagnosis.','"The cells look very worrying for cancer, but we can\'t be certain yet."','Usually more tissue or tests to confirm; discuss with the pathologist and correlate with imaging.'],
  ['Atypia, cannot exclude malignancy','var(--iod)',.55,'Abnormal cells are present and cancer has not been ruled out.','"Some cells look abnormal, and we can\'t rule out cancer from this sample."','Correlate with the clinical and imaging picture; repeat or larger sampling is often needed.'],
  ['Atypia, favour reactive','var(--sky)',.3,'Abnormal-looking cells, most likely a reaction (e.g. inflammation or repair).','"Some cells look unusual, most likely from irritation or healing rather than cancer."','Correlate; follow up or re-sample if the clinical picture does not settle.'],
  ['Negative for malignancy','var(--ok)',.08,'No cancer seen in the sample.','"We didn\'t find cancer in the sample we took."','A negative is only as good as the sample: if it does not fit the clinical picture (non-concordance), call the pathologist. Kiaria\'s negative node FNAB later proved a false negative.']];
 let cur=0;
 b.innerHTML='<svg viewBox="0 0 400 270" class="vz"></svg><div class="vinfo"></div>';
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  let g=`<line x1="30" y1="20" x2="30" y2="250" stroke="var(--mute)" stroke-width="2"/><path d="M30 14 l-6 10 h12 z" fill="var(--mute)"/>`+T(22,140,'risk of malignancy',{a:'middle',s:11,c:'var(--mute)'}).replace('<text','<text transform="rotate(-90 22 140)"');
  R.forEach((r,i)=>{const y=24+i*46,on=i===cur;
   g+=`<g data-i="${i}" style="cursor:pointer"><rect x="44" y="${y}" width="340" height="38" rx="9" fill="${on?r[1]:'var(--panel)'}" stroke="${r[1]}" stroke-width="${on?2.5:1.5}" class="tr"/>`;
   g+=`<rect x="54" y="${y+29}" width="${r[2]*120}" height="4" rx="2" fill="${on?'#fff':r[1]}" opacity=".9"/>`;
   g+=T(54,y+22,(i+1)+'. '+r[0],{s:13,w:700,c:on?'#fff':'var(--ink)'})+'</g>';});
  sv.innerHTML=g;
  sv.querySelectorAll('g[data-i]').forEach(x=>x.onclick=()=>{cur=+x.dataset.i;draw();});
  const r=R[cur];
  info.innerHTML=`<b style="color:${r[1]}">${r[0]}</b><div>${r[3]}</div><div class="rx"><b>To the patient:</b> ${r[4]}</div><div class="rx"><b>Usually next:</b> ${r[5]}</div>`;
 };
 draw();
};

VMAPX['w6-diag2']=Object.assign(VMAPX['w6-diag2']||{},{'The breast imaging toolkit':['w6imaging']});
VMAPX['w6-genetics']=Object.assign(VMAPX['w6-genetics']||{},{'Proto-oncogenes, oncogenes and tumour suppressors':['w6hits']});
VMAPX['w6-screen']=Object.assign(VMAPX['w6-screen']||{},{'Building a screening plan':['w6plan']});
VMAPX['w6-pathrep']=Object.assign(VMAPX['w6-pathrep']||{},{'Reading the report and the uncertainty code':['w6ladder']});

/* ================= WEEK 7 VISUALS: the older adult ================= */
Object.assign(VTXT,{
w7moca:['Score a MoCA','Set each item as the patient did it. Serial 7s takes the number of correct subtractions and fluency the number of F words; the scorer converts them to points. Then set the education.','The MoCA is out of 30 and 26 or more is normal. Add 1 point for 12 or fewer years of education (total still capped at 30). Memory trials earn nothing; only uncued delayed recall scores.'],
w7spectrum:['Normal aging, MCI, dementia or delirium?','Answer the questions for your patient. The verdict on the right changes as you go.','Subjective change alone is normal aging; add an objective change and it is MCI; add a loss of daily function and it is dementia. An acute, fluctuating change in attention is delirium, which you must rule out first.'],
w7risk:['How much dementia could be prevented?','Tap a risk factor to remove it from the population. The bar adds up the share of dementia cases that would go, using the Lancet Commission 2024 figures.','Fourteen modifiable risk factors together account for up to 45% of dementia. The biggest single ones are midlife hearing loss and high LDL (7% each), then less education and late-life social isolation (5% each).'],
w7gds:['Geriatric Depression Scale (GDS-15)','Answer each question yes or no as a patient might. Answers that point to depression light up and are counted.','Each answer in the depressive direction scores 1. The slide gives a cut-off of 6 (sensitivity 94%, specificity 85% in community-dwelling adults). Note that five items score on a No, so read the direction of every question.'],
w7localize:['Where is the weakness coming from?','First pick the signs (UMN or LMN), then the pattern of weakness. The level along the motor chain lights up.','UMN signs (spasticity, brisk reflexes, Babinski) mean the brain or spinal cord; LMN signs (atrophy, low reflexes, fasciculations) mean the anterior horn cell outward. The distribution of weakness then narrows the level.']
});
SIDE.add('w7spectrum');SIDE.add('w7localize');

/* ---- MoCA scorer ---- */
V.w7moca=el=>{
 const b=frame(el,{t:'Score a MoCA'});
 const R=[
  {s:'Visuospatial / executive',n:'Trail (1-A-2-B…, no crossing)',max:1},
  {s:'',n:'Cube copy',max:1},
  {s:'',n:'Clock: contour, numbers, hands',max:3},
  {s:'Naming',n:'Lion, rhinoceros, camel',max:3},
  {s:'Attention',n:'Digits forward + backward',max:2},
  {s:'',n:'Letter tapping (points if ≤1 error)',max:1},
  {s:'',n:'Serial 7s: correct subtractions',max:5,raw:1,f:v=>v>=4?3:v>=2?2:v},
  {s:'Language',n:'Sentence repetition (exact)',max:2},
  {s:'',n:'Fluency: F words in 60 s',max:20,raw:1,f:v=>v>=11?1:0},
  {s:'Abstraction',n:'Train–bicycle, watch–ruler',max:2},
  {s:'Delayed recall',n:'Words recalled with no cue',max:5},
  {s:'Orientation',n:'Date, month, year, day, place, city',max:6}];
 const val=R.map(r=>r.raw?(r.max===5?5:12):r.max);let edu=1;
 b.innerHTML=pills(['More than 12 years of education','12 years or fewer'],0)+`<div class="mrows" style="display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:3px 8px;align-items:center;margin-top:8px"></div>
 <svg viewBox="0 0 480 64" class="vz" style="margin-top:8px"></svg><div class="vinfo"></div>`;
 const rows=b.querySelector('.mrows'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 rows.innerHTML=R.map((r,i)=>`<div class="small">${r.s?`<b>${r.s}</b><br>`:''}${r.n}</div><div><button class="pill" data-d="-1" data-i="${i}" aria-label="less">−</button> <b class="mv${i}" style="display:inline-block;min-width:1.6em;text-align:center"></b> <button class="pill" data-d="1" data-i="${i}" aria-label="more">+</button></div><div class="small mp${i}" style="min-width:3.2em;text-align:right"></div>`).join('');
 const pts=i=>R[i].raw?R[i].f(val[i]):val[i];
 const draw=()=>{
  R.forEach((r,i)=>{b.querySelector('.mv'+i).textContent=val[i];b.querySelector('.mp'+i).textContent=r.raw?pts(i)+' pt'+(pts(i)===1?'':'s'):'/'+r.max;});
  const raw=R.reduce((a,_,i)=>a+pts(i),0),bonus=edu===2&&raw<30?1:0,tot=raw+bonus,ok=tot>=26;
  const x=v=>20+v*14.6;
  sv.innerHTML=`<rect x="20" y="22" width="438" height="16" rx="4" fill="var(--soft)"/><rect x="20" y="22" width="${x(tot)-20}" height="16" rx="4" fill="${ok?'var(--ok)':'var(--bad)'}" class="tr"/>`+
   `<line x1="${x(26)}" y1="16" x2="${x(26)}" y2="44" stroke="var(--ink)" stroke-dasharray="3 2"/>`+T(x(26),12,'26 = normal',{a:'middle',s:11,c:'var(--mute)'})+
   [0,10,20,30].map(v=>T(x(v),58,v,{a:'middle',s:10,c:'var(--mute)'})).join('');
  info.innerHTML=`<div class="rx">Total <b>${tot}/30</b>${bonus?' (includes +1 for education)':''}: ${ok?'normal range (26 or more).':'below 26, suggests cognitive impairment.'}</div><p class="small">A screen, not a diagnosis. Next questions: is daily function affected (MCI vs dementia), and could this be delirium or depression?</p>`;
 };
 rows.addEventListener('click',e=>{const t=e.target.closest('[data-d]');if(!t)return;const i=+t.dataset.i;val[i]=Math.max(0,Math.min(R[i].max,val[i]+ +t.dataset.d));draw();});
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;edu=+t.dataset.i+1;setPills(b.querySelector('.pills'),+t.dataset.i);draw();});
 draw();
};

/* ---- cognitive spectrum ---- */
V.w7spectrum=el=>{
 const b=frame(el,{t:'Normal aging, MCI, dementia or delirium?'});
 const Q=[['acute','Did it start over hours to days, fluctuate, and impair attention?'],['subj','Does the patient or family report a change in cognition?'],['obj','Does a test (MoCA, MMSE) show an objective change?'],['fn','Is daily function (BADLs or IADLs) affected by the cognitive change?']];
 const a={acute:0,subj:1,obj:0,fn:0};
 b.innerHTML=`<div class="qs"></div><svg viewBox="0 0 480 120" class="vz" style="margin-top:6px"></svg><div class="vinfo"></div>`;
 const qs=b.querySelector('.qs'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const D=[
  {k:'Normal aging',c:'var(--ok)',t:'Subjective concern only. Expected: slight slowing of processing speed, attention and learning new information.'},
  {k:'MCI',c:'var(--saf)',t:'Subjective and objective change, function preserved. About 10% a year progress to dementia; more than half stay stable or return to normal. Control vascular risk, exercise, Mediterranean diet; no drugs.'},
  {k:'Dementia',c:'var(--bad)',t:'Subjective, objective and functional change (DSM-5 major neurocognitive disorder). Rule out mimickers: send CBC, TSH, electrolytes, calcium, glucose, B12; image if BRAIN criteria apply.'},
  {k:'Delirium',c:'var(--vio)',t:'Acute, fluctuating disturbance of attention: think delirium first. Screen with the 4-AT, find and treat the triggers. Don\'t label dementia during delirium.'}];
 const draw=()=>{
  qs.innerHTML=Q.map(([k,q])=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;margin:3px 0"><span class="small">${q}</span><span style="white-space:nowrap"><button class="pill ${a[k]?'on':''}" data-k="${k}" data-v="1">Yes</button><button class="pill ${a[k]?'':'on'}" data-k="${k}" data-v="0">No</button></span></div>`).join('');
  const v=a.acute?3:a.subj&&a.obj&&a.fn?2:a.subj&&a.obj?1:0;
  const odd=!a.acute&&((a.obj&&!a.subj)||(a.fn&&!a.obj));
  sv.innerHTML=D.map((d,i)=>{const x=8+i*118,on=i===v;return `<g class="tr" opacity="${on?1:.35}"><rect x="${x}" y="20" width="110" height="60" rx="8" fill="${on?d.c:'var(--soft)'}" stroke="${d.c}" stroke-width="2"/>${T(x+55,55,d.k,{a:'middle',s:14,w:700,c:on?'var(--panel)':'var(--ink)'})}</g>`;}).join('')+
   T(126,104,'subjective → + objective → + function',{a:'start',s:11,c:'var(--mute)'});
  info.innerHTML=`<div class="rx"><b>${D[v].k}.</b> ${D[v].t}</div>`+(odd?'<p class="small">This combination doesn\'t fit the usual sequence. Recheck: a loss of function without an objective change may come from pain, mobility, hearing or vision rather than cognition; get a collateral history.</p>':'');
 };
 qs.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;a[t.dataset.k]=+t.dataset.v;draw();});
 draw();
};

/* ---- Lancet 2024 modifiable risk factors ---- */
V.w7risk=el=>{
 const b=frame(el,{t:'How much dementia could be prevented?'});
 const F=[['Less education',5,0],['Hearing loss',7,1],['High LDL cholesterol',7,1],['Depression',3,1],['Traumatic brain injury',3,1],['Physical inactivity',2,1],['Diabetes',2,1],['Smoking',2,1],['Hypertension',2,1],['Obesity',1,1],['Excessive alcohol',1,1],['Social isolation',5,2],['Air pollution',3,2],['Visual loss',2,2]];
 const L=['Early life','Midlife','Late life'],C=['var(--mint)','var(--saf)','var(--sky)'];
 const off=F.map(()=>0);
 b.innerHTML=`<div class="fx"></div><svg viewBox="0 0 480 70" class="vz" style="margin-top:8px"></svg><div style="margin-top:4px"><button class="pill all">Remove all</button> <button class="pill none">Reset</button></div><div class="vinfo"></div>`;
 const fx=b.querySelector('.fx'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  fx.innerHTML=L.map((l,g)=>`<div style="margin:4px 0"><b class="small">${l}</b><br>`+F.map((f,i)=>f[2]===g?`<button class="pill ${off[i]?'on':''}" data-i="${i}">${f[0]} ${f[1]}%</button>`:'').join(' ')+'</div>').join('');
  let x=20,s='';const k=438/45;
  F.forEach((f,i)=>{if(off[i]){const w=f[1]*k;s+=`<rect x="${x}" y="20" width="${w-1}" height="20" fill="${C[f[2]]}" class="tr"><title>${f[0]}</title></rect>`;x+=w;}});
  const tot=F.reduce((a,f,i)=>a+(off[i]?f[1]:0),0);
  sv.innerHTML=`<rect x="20" y="20" width="438" height="20" rx="3" fill="none" stroke="var(--line)"/>`+s+T(20,14,'0%',{s:10,c:'var(--mute)'})+T(458,14,'45% (all 14)',{a:'end',s:10,c:'var(--mute)'})+T(20,60,`Removed: ${tot}% of dementia cases`,{s:13,w:700});
  const n=off.filter(Boolean).length;
  info.innerHTML=`<div class="rx">${n} of 14 factors removed: about <b>${tot}%</b> of dementia could be prevented or delayed.</div><p class="small">Added in 2024: high LDL cholesterol and visual loss. Non-modifiable risks (age, family history) are not on this chart. The slide's percentages are rounded and are shown here as simple sums.</p>`;
 };
 fx.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;off[+t.dataset.i]^=1;draw();});
 b.querySelector('.all').onclick=()=>{off.fill(1);draw();};b.querySelector('.none').onclick=()=>{off.fill(0);draw();};
 draw();
};

/* ---- GDS-15 ---- */
V.w7gds=el=>{
 const b=frame(el,{t:'Geriatric Depression Scale (GDS-15)'});
 const G=[['Are you basically satisfied with your life?',0],['Have you dropped many of your activities and interests?',1],['Do you feel that your life is empty?',1],['Do you often get bored?',1],['Are you in good spirits most of the time?',0],['Are you afraid that something bad is going to happen to you?',1],['Do you feel happy most of the time?',0],['Do you often feel helpless?',1],['Do you prefer to stay at home, rather than going out and doing new things?',1],['Do you feel you have more problems with memory than most?',1],['Do you think it is wonderful to be alive now?',0],['Do you feel pretty worthless the way you are now?',1],['Do you feel full of energy?',0],['Do you feel that your situation is hopeless?',1],['Do you think that most people are better off than you are?',1]];
 const ans=G.map(g=>1-g[1]);
 b.innerHTML=`<div class="gq"></div><svg viewBox="0 0 480 56" class="vz" style="margin-top:6px"></svg><div class="vinfo"></div>`;
 const gq=b.querySelector('.gq'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  gq.innerHTML=G.map((g,i)=>{const dep=ans[i]===g[1];return `<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:2px 6px;border-radius:6px;${dep?'background:var(--rose-bg)':''}"><span class="small">${i+1}. ${g[0]}</span><span style="white-space:nowrap"><button class="pill ${ans[i]===1?'on':''}" data-i="${i}" data-v="1">Yes</button><button class="pill ${ans[i]===0?'on':''}" data-i="${i}" data-v="0">No</button></span></div>`;}).join('');
  const sc=G.reduce((a,g,i)=>a+(ans[i]===g[1]?1:0),0),pos=sc>=6,x=v=>20+v*29.2;
  sv.innerHTML=`<rect x="20" y="16" width="438" height="16" rx="4" fill="var(--soft)"/><rect x="20" y="16" width="${x(sc)-20}" height="16" rx="4" fill="${pos?'var(--bad)':'var(--ok)'}" class="tr"/><line x1="${x(6)}" y1="10" x2="${x(6)}" y2="38" stroke="var(--ink)" stroke-dasharray="3 2"/>`+T(x(6),50,'cut-off 6',{a:'middle',s:11,c:'var(--mute)'})+T(458,50,'15',{a:'end',s:10,c:'var(--mute)'});
  info.innerHTML=`<div class="rx">Score <b>${sc}/15</b>: ${pos?'at or above the cut-off of 6, screen positive; assess for depression.':'below the cut-off of 6.'}</div><p class="small">Self-rated, for older adults without significant dementia. With dementia, use the Cornell scale (caregiver and patient interviews).</p>`;
 };
 gq.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;ans[+t.dataset.i]=+t.dataset.v;draw();});
 draw();
};

/* ---- localization along the motor chain ---- */
V.w7localize=el=>{
 const b=frame(el,{t:'Where is the weakness coming from?'});
 const LV=['Brain','Brainstem','Spinal cord','Anterior horn cell','Root','Peripheral nerve','NMJ','Muscle'];
 const P=[
  {n:'One side of body + face',u:1,h:[0],t:'Hemibody weakness with face or cranial nerve involvement: the brain (contralateral hemisphere). Look for cortical features such as language loss or neglect.'},
  {n:'One side of body, face spared',u:1,h:[2],t:'Hemibody weakness without face or cranial nerves: the spinal cord.'},
  {n:'All four limbs',u:1,h:[2],t:'Quadriparesis: the cervical spinal cord. Ask about bladder symptoms too. Image the cervical spine, not the head.'},
  {n:'Both legs',u:2,h:[2,4],t:'Paraparesis: thoracic cord (UMN signs) or lumbar roots (LMN signs). The cord ends at L1: above it UMN, below it LMN.'},
  {n:'One myotome',u:0,h:[4],t:'Weakness in the muscles of one root: a radiculopathy.'},
  {n:'One or several nerves',u:0,h:[5],t:'Weakness in a single nerve territory (mononeuropathy) or several nerves.'},
  {n:'Eyes and swallowing',u:0,h:[6],t:'Weakness of the eye and swallowing muscles: the neuromuscular junction.'},
  {n:'Generalized, proximal',u:0,h:[7],t:'Symmetric proximal weakness: muscle (myopathy).'}];
 let sg=0,pi=0;
 b.innerHTML=pills(['UMN signs','LMN signs'],sg)+`<div class="pp" style="margin-top:6px"></div><svg viewBox="0 0 480 150" class="vz"></svg><div class="vinfo"></div>`;
 const pp=b.querySelector('.pp'),sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const draw=()=>{
  const ok=P.map(p=>p.u===2||(p.u===1)===(sg===0));
  if(!ok[pi])pi=ok.indexOf(true);
  pp.innerHTML=P.map((p,i)=>`<button class="pill ${i===pi?'on':''}" data-i="${i}" ${ok[i]?'':'disabled style="opacity:.35"'}>${p.n}</button>`).join(' ');
  let h=P[pi].h;if(pi===3)h=sg===0?[2]:[4];
  sv.innerHTML=`<rect x="4" y="44" width="${3*58+4}" height="60" rx="8" fill="var(--sky-bg)"/><rect x="${4+3*58+6}" y="44" width="${5*58-8}" height="60" rx="8" fill="var(--saf-bg)"/>`+
   T(90,36,'CNS: UMN signs',{a:'middle',s:12,w:700,c:'var(--sky)'})+T(330,36,'PNS: LMN signs',{a:'middle',s:12,w:700,c:'var(--saf)'})+
   LV.map((l,i)=>{const x=10+i*58,on=h.includes(i);const w=l.split(' ');return `<g class="tr"><rect x="${x}" y="54" width="52" height="40" rx="6" fill="${on?'var(--bad)':'var(--panel)'}" stroke="var(--line)"/>${w.map((s,j)=>T(x+26,72+j*12-(w.length-1)*6,s,{a:'middle',s:10,w:on?700:400,c:on?'var(--panel)':'var(--ink)'})).join('')}</g>`+(i<7?`<line x1="${x+52}" y1="74" x2="${x+58}" y2="74" stroke="var(--mute)"/>`:'');}).join('')+
   T(240,128,sg===0?'Spasticity · brisk reflexes · Babinski · no atrophy':'Atrophy · normal tone · low or absent reflexes · fasciculations',{a:'middle',s:11,c:'var(--mute)'});
  info.innerHTML=`<div class="rx">${P[pi].t}</div><p class="small">No weakness at all but slow, stiff movement or incoordination points to the basal ganglia or cerebellum. Then use the time course: hyperacute (stroke), subacute (tumour, inflammation, infection), chronic (degenerative).</p>`;
 };
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;sg=+t.dataset.i;setPills(b.querySelector('.pills'),sg);draw();});
 pp.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t||t.disabled)return;pi=+t.dataset.i;draw();});
 draw();
};

VMAPX['w7-cogtest']=Object.assign(VMAPX['w7-cogtest']||{},{'MoCA: the domains and points':['w7moca']});
VMAPX['w7-cogdecline']=Object.assign(VMAPX['w7-cogdecline']||{},{'The spectrum: normal aging, MCI and dementia':['w7spectrum'],'Risk factors for dementia':['w7risk']});
VMAPX['w7-mood']=Object.assign(VMAPX['w7-mood']||{},{'Screening: PHQ-9, GDS and Cornell':['w7gds']});
VMAPX['w7-neuro']=Object.assign(VMAPX['w7-neuro']||{},{'Localizing a lesion':['w7localize']});

/* ================= WEEK 8 VISUALS: pharmacology and prescribing ================= */
Object.assign(VTXT,{
w8dr:['Agonists and antagonists on one curve','Pick the drug at the receptor, then add an antagonist and slide its concentration up. Watch which way the curve moves.','A competitive antagonist shifts the curve to the right (EC50 rises, Emax unchanged) and is overcome by more agonist. A non-competitive antagonist lowers Emax and no amount of agonist rescues it. A partial agonist has a ceiling however high the dose.'],
w8ti:['Therapeutic index and window','Drag the two curves apart or together, or pick a real drug. The shaded band is the window you can prescribe in.','Therapeutic index = TD50 / ED50. A wide window (penicillin, aspirin) means a standard dose is safe; a narrow one (warfarin, digoxin, phenytoin) means titrating and monitoring, because the dose that works is close to the dose that harms.'],
w8conc:['Steady state, half-life and the loading dose','Change the dose, the interval and the half-life, and switch the loading dose on. The dashed lines are the minimum effective and toxic concentrations.','Steady state arrives after 3 to 5 half-lives whatever the dose: a bigger dose raises the plateau, it does not get there sooner. A loading dose (target concentration × Vd) fills the volume of distribution at once. Shorter intervals flatten the peak-to-trough swing.'],
w8order:['First-order or zero-order elimination','Raise the dose and compare the two curves. First-order clears a constant fraction; zero-order clears a constant amount because the enzyme is saturated.','First-order elimination gives a straight line on a log scale and a half-life that does not change with dose. Zero-order (ethanol, phenytoin, high-dose aspirin) has no fixed half-life: once the enzyme saturates, a small dose increase produces a large, dangerous rise in concentration.'],
w8ddi:['What an inhibitor or inducer does','Add a perpetrator drug and watch the victim drug\'s curve. Switch the victim to a prodrug to reverse everything.','Inhibition raises the concentration and causes toxicity: erythromycin raises felodipine exposure by 250%. Induction lowers it and causes silent treatment failure: rifampin cuts simvastatin exposure by 87%. For a prodrug the consequences swap, because the drug needs metabolism to work.']
});
SIDE.add('w8dr');SIDE.add('w8conc');

/* ---- graded dose-response with antagonists ---- */
V.w8dr=el=>{
 const b=frame(el,{t:'Agonists and antagonists on one curve'});
 const AG=[['Full agonist',1],['Partial agonist',0.55]];
 const AN=[['No antagonist','none'],['Competitive','comp'],['Non-competitive','non']];
 let ag=0,an=0,conc=0;
 b.innerHTML=pills(AG.map(a=>a[0]),0,'ag')+pills(AN.map(a=>a[0]),0,'an')+
  `<div class="vctl"><label class="small">Antagonist concentration <input type="range" class="rng2" min="0" max="100" value="0"></label></div>
   <svg viewBox="0 0 480 250" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rng=b.querySelector('input');
 const X0=52,X1=452,Y0=36,Y1=206;
 const px=l=>X0+(l+1)/4*(X1-X0), py=r=>Y1-r/100*(Y1-Y0);
 const draw=()=>{
  const emaxBase=AG[ag][1]*100, k=AN[an][1], f=conc/100;
  const shift=k==='comp'?1+9*f:1;            // dose ratio up to 10
  const emax=k==='non'?emaxBase*(1-0.7*f):emaxBase;
  const ec50=1*shift;                         // in arbitrary units, log10 = 0 at baseline
  const pts=[],base=[];
  for(let l=-1;l<=3;l+=0.05){
   const c=Math.pow(10,l);
   pts.push(`${px(l).toFixed(1)},${py(emax*c/(c+ec50)).toFixed(1)}`);
   base.push(`${px(l).toFixed(1)},${py(emaxBase*c/(c+1)).toFixed(1)}`);
  }
  const half=emax/2, lec=Math.log10(ec50);
  sv.innerHTML=
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   [0,25,50,75,100].map(r=>`<line x1="${X0}" y1="${py(r)}" x2="${X1}" y2="${py(r)}" stroke="var(--line)" stroke-dasharray="2 4" opacity=".5"/>`+T(X0-6,py(r)+4,r,{a:'end',s:10,c:'var(--mute)'})).join('')+
   [-1,0,1,2,3].map(l=>T(px(l),Y1+16,l===-1?'0.1':l===0?'1':l===1?'10':l===2?'100':'1000',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Agonist concentration (log scale, arbitrary units)',{a:'middle',s:11,c:'var(--mute)'})+
   T(14,120,'Response (% of maximum)',{a:'middle',s:11,c:'var(--mute)',cl:'',w:''}).replace('<text','<text transform="rotate(-90 14 120)"')+
   (conc>0?`<polyline points="${base.join(' ')}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3" opacity=".7"/>`:'')+
   `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2.5" class="tr"/>`+
   `<line x1="${X0}" y1="${py(emax)}" x2="${X1}" y2="${py(emax)}" stroke="var(--rose)" stroke-dasharray="3 3"/>`+
   T(X1-2,py(emax)-6,'Emax '+Math.round(emax)+'%',{a:'end',s:11,c:'var(--rose)',h:1})+
   `<line x1="${px(lec)}" y1="${py(half)}" x2="${px(lec)}" y2="${Y1}" stroke="var(--vio)" stroke-dasharray="3 3"/><circle cx="${px(lec)}" cy="${py(half)}" r="4" fill="var(--vio)"/>`+
   T(px(lec)+6,py(half)-6,'EC50',{s:11,c:'var(--vio)',h:1});
  const msg=AN[an][1]==='none'?(ag?'A partial agonist cannot reach the full maximum however much you give. In the presence of a full agonist it competes for the same receptors and <b>reduces</b> the response.':'A full agonist reaches the maximum response of the system.')
   :AN[an][1]==='comp'?`Competitive antagonist: EC50 has risen <b>${shift.toFixed(1)}-fold</b> while Emax is unchanged. The curve moves right in parallel and more agonist still gets you all the way (surmountable). Naloxone in opioid overdose works this way.`
   :`Non-competitive antagonist: Emax has fallen to <b>${Math.round(emax)}%</b> while EC50 is unchanged. No amount of agonist restores the maximum (insurmountable).`;
  info.innerHTML=`<div class="rx">${msg}</div><p class="small">Potency is read sideways (EC50) and efficacy upwards (Emax). Mixing them up is the commonest error on this curve: a potent drug works at a small dose, an efficacious one produces a big effect.</p>`;
 };
 b.querySelector('.pills.ag').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;ag=+t.dataset.i;setPills(b.querySelector('.pills.ag'),ag);draw();});
 b.querySelector('.pills.an').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;an=+t.dataset.i;setPills(b.querySelector('.pills.an'),an);draw();});
 rng.addEventListener('input',()=>{conc=+rng.value;draw();});
 draw();
};

/* ---- quantal curves, therapeutic index and window ---- */
V.w8ti=el=>{
 const b=frame(el,{t:'Therapeutic index and window'});
 const D=[['Set it yourself',null],['Penicillin',40],['Aspirin',16],['Digoxin',2.4],['Warfarin',2.0]];
 let di=0,sep=46;
 b.innerHTML=pills(D.map(d=>d[0]),0)+
  `<div class="vctl"><label class="small">Separation of the toxic curve <input type="range" class="rng2" min="12" max="90" value="46"></label></div>
   <svg viewBox="0 0 480 240" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rng=b.querySelector('input');
 const X0=52,X1=452,Y0=30,Y1=190;
 const px=l=>X0+(l+0.5)/3*(X1-X0), py=p=>Y1-p/100*(Y1-Y0);
 const curve=(mid,col,w)=>{const p=[];for(let l=-0.5;l<=2.5;l+=0.03){p.push(`${px(l).toFixed(1)},${py(100/(1+Math.pow(10,-(l-mid)*2.2))).toFixed(1)}`);}return `<polyline points="${p.join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" class="tr"/>`;};
 const draw=()=>{
  const ti=D[di][1]!==null?D[di][1]:Math.pow(10,(sep-12)/78*1.9+0.08);
  const ed=0.1, td=ed+Math.log10(ti);
  sv.innerHTML=
   `<rect x="${px(ed)}" y="${Y0}" width="${Math.max(0,px(td)-px(ed))}" height="${Y1-Y0}" fill="var(--mint-bg)"/>`+
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   [0,50,100].map(p=>T(X0-6,py(p)+4,p,{a:'end',s:10,c:'var(--mute)'})).join('')+
   curve(ed,'var(--ok)',2.5)+curve(td,'var(--bad)',2.5)+
   `<line x1="${px(ed)}" y1="${py(50)}" x2="${px(ed)}" y2="${Y1}" stroke="var(--ok)" stroke-dasharray="3 3"/><circle cx="${px(ed)}" cy="${py(50)}" r="4" fill="var(--ok)"/>`+
   `<line x1="${px(td)}" y1="${py(50)}" x2="${px(td)}" y2="${Y1}" stroke="var(--bad)" stroke-dasharray="3 3"/><circle cx="${px(td)}" cy="${py(50)}" r="4" fill="var(--bad)"/>`+
   T(px(ed),Y1+16,'ED50',{a:'middle',s:11,c:'var(--ok)'})+T(px(td),Y1+16,'TD50',{a:'middle',s:11,c:'var(--bad)'})+
   T(240,Y1+34,'Dose (log scale) · curves show the % of the population responding',{a:'middle',s:11,c:'var(--mute)'})+
   T(px(ed)+6,Y0+14,'therapeutic',{s:10,c:'var(--mute)'})+T(px(ed)+6,Y0+26,'window',{s:10,c:'var(--mute)'})+
   T(X1,Y0+14,'TI = '+(ti>=10?Math.round(ti):ti.toFixed(1)),{a:'end',s:13,c:'var(--ink)',w:600});
  const narrow=ti<10;
  info.innerHTML=`<div class="rx">Therapeutic index <b>${ti>=10?Math.round(ti):ti.toFixed(1)}</b>: ${narrow?'a <b>narrow</b> window. Start low, titrate to effect, and monitor concentrations or a marker of effect (INR for warfarin, levels for digoxin and phenytoin).':'a <b>wide</b> window. A standard dose is safe for most people and routine monitoring is not needed.'}</div><p class="small">These are quantal curves: the vertical axis counts the proportion of a population responding, not the size of one person's response. LD50 would sit further right again. Being inside the window still does not guarantee an effect in a given patient.</p>`;
 };
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;di=+t.dataset.i;setPills(b.querySelector('.pills'),di);rng.disabled=di>0;draw();});
 rng.addEventListener('input',()=>{sep=+rng.value;di=0;setPills(b.querySelector('.pills'),0);rng.disabled=false;draw();});
 draw();
};

/* ---- repeated dosing, steady state and the loading dose ---- */
V.w8conc=el=>{
 const b=frame(el,{t:'Steady state, half-life and the loading dose'});
 let dose=50,ivl=8,thalf=8,load=0;
 b.innerHTML=`<div class="vctl">
   <label class="small">Dose <input type="range" class="rng2" data-k="dose" min="20" max="100" step="5" value="50"></label>
   <label class="small">Interval <input type="range" class="rng2" data-k="ivl" min="4" max="24" step="2" value="8"></label>
   <label class="small">Half-life <input type="range" class="rng2" data-k="thalf" min="2" max="24" step="1" value="8"></label>
   <button class="pill" data-k="load">Loading dose: off</button></div>
  <svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X0=46,X1=462,Y0=26,Y1=186,TMAX=96;
 const px=t=>X0+t/TMAX*(X1-X0), py=c=>Y1-Math.min(c,200)/200*(Y1-Y0);
 const draw=()=>{
  const k=Math.LN2/thalf, ss=dose/(1-Math.exp(-k*ivl)); // peak at steady state
  const pts=[],STEP=0.25,per=Math.round(ivl/STEP);
  let conc=load?ss:dose;
  for(let i=0;i*STEP<=TMAX;i++){
   if(i>0&&i%per===0) conc+=dose;
   pts.push(`${px(i*STEP).toFixed(1)},${py(conc).toFixed(1)}`);
   conc*=Math.exp(-k*STEP);
  }
  const MEC=40,MTC=150,avg=ss*(1-Math.exp(-k*ivl))/(k*ivl);
  const t95=Math.round(4.3*thalf);
  sv.innerHTML=
   `<rect x="${X0}" y="${py(MTC)}" width="${X1-X0}" height="${py(MEC)-py(MTC)}" fill="var(--mint-bg)"/>`+
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   `<line x1="${X0}" y1="${py(MTC)}" x2="${X1}" y2="${py(MTC)}" stroke="var(--bad)" stroke-dasharray="4 3"/>`+
   `<line x1="${X0}" y1="${py(MEC)}" x2="${X1}" y2="${py(MEC)}" stroke="var(--ok)" stroke-dasharray="4 3"/>`+
   T(X1-2,py(MTC)-5,'toxic concentration',{a:'end',s:10,c:'var(--bad)',h:1})+
   T(X1-2,py(MEC)+13,'minimum effective concentration',{a:'end',s:10,c:'var(--ok)',h:1})+
   `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2" class="tr"/>`+
   (load?'':`<line x1="${px(Math.min(t95,TMAX))}" y1="${Y0}" x2="${px(Math.min(t95,TMAX))}" y2="${Y1}" stroke="var(--vio)" stroke-dasharray="3 3"/>`+T(px(Math.min(t95,TMAX))+5,Y0+12,'~5 half-lives',{s:10,c:'var(--vio)',h:1}))+
   [0,24,48,72,96].map(t=>T(px(t),Y1+16,t+' h',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Time after the first dose',{a:'middle',s:11,c:'var(--mute)'});
  const high=ss>MTC,low=ss*Math.exp(-k*ivl)<MEC;
  info.innerHTML=`<div class="rx">Half-life ${thalf} h → steady state in about <b>${Math.round(3*thalf)} to ${Math.round(5*thalf)} h</b>. Peak at steady state <b>${Math.round(ss)}</b>, trough <b>${Math.round(ss*Math.exp(-k*ivl))}</b>, average <b>${Math.round(avg)}</b>. ${high?'The peak is above the toxic line: lower the dose or shorten nothing, because a bigger dose only raises the plateau.':low?'The trough falls below the minimum effective concentration: shorten the interval rather than raising the dose.':'Both peak and trough sit inside the therapeutic window.'}</div><p class="small">Raising the dose raises the plateau but <b>not</b> the time to reach it, which depends only on half-life. Splitting the same daily amount into more frequent doses flattens the swing; a loading dose fills the volume of distribution so you start at the plateau.</p>`;
 };
 b.querySelector('.vctl').addEventListener('input',e=>{const t=e.target;if(t.dataset.k==='dose')dose=+t.value;if(t.dataset.k==='ivl')ivl=+t.value;if(t.dataset.k==='thalf')thalf=+t.value;draw();});
 b.querySelector('[data-k="load"]').addEventListener('click',e=>{load=load?0:1;e.target.textContent='Loading dose: '+(load?'on':'off');e.target.classList.toggle('on',!!load);draw();});
 draw();
};

/* ---- first-order vs zero-order elimination ---- */
V.w8order=el=>{
 const b=frame(el,{t:'First-order or zero-order elimination'});
 let dose=60,logy=0;
 b.innerHTML=pills(['Linear scale','Log scale'],0)+
  `<div class="vctl"><label class="small">Dose given <input type="range" class="rng2" min="20" max="160" step="10" value="60"></label></div>
   <svg viewBox="0 0 480 230" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo'),rng=b.querySelector('input');
 const X0=46,X1=462,Y0=26,Y1=186,TMAX=24,CMAX=180,RATE=6,THALF=4;
 const px=t=>X0+t/TMAX*(X1-X0);
 const py=c=>logy?Y1-(Math.log10(Math.max(c,1))/Math.log10(CMAX))*(Y1-Y0):Y1-Math.min(c,CMAX)/CMAX*(Y1-Y0);
 const draw=()=>{
  const k=Math.LN2/THALF,f=[],z=[];
  for(let t=0;t<=TMAX;t+=0.1){
   f.push(`${px(t).toFixed(1)},${py(dose*Math.exp(-k*t)).toFixed(1)}`);
   const c=Math.max(0,dose-RATE*t); z.push(`${px(t).toFixed(1)},${py(c).toFixed(1)}`);
  }
  const zt=dose/RATE;
  sv.innerHTML=
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   `<polyline points="${f.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2.5" class="tr"/>`+
   `<polyline points="${z.join(' ')}" fill="none" stroke="var(--rose)" stroke-width="2.5" class="tr"/>`+
   T(X0+8,Y0+14,'First order: constant fraction per hour',{s:11,c:'var(--sky)',w:600})+
   T(X0+8,Y0+30,'Zero order: constant amount per hour',{s:11,c:'var(--rose)',w:600})+
   [0,6,12,18,24].map(t=>T(px(t),Y1+16,t+' h',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Time after a single dose'+(logy?' · concentration on a log scale':''),{a:'middle',s:11,c:'var(--mute)'});
  info.innerHTML=`<div class="rx">After a dose of <b>${dose}</b>: first order halves every ${THALF} h whatever the dose, so it is at <b>${Math.round(dose/8)}</b> by 12 h. Zero order removes ${RATE} units an hour and is empty only at <b>${zt.toFixed(1)} h</b>: doubling the dose doubles that time.</div><p class="small">${logy?'On a log scale the first-order curve is a straight line, which is how you recognise it from real data. ':''}Zero-order kinetics means the eliminating enzyme is saturated: ethanol, phenytoin and high-dose aspirin. There is no half-life to quote, and a small dose increase can push the concentration into the toxic range.</p>`;
 };
 b.querySelector('.pills').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;logy=+t.dataset.i;setPills(b.querySelector('.pills'),logy);draw();});
 rng.addEventListener('input',()=>{dose=+rng.value;draw();});
 draw();
};

/* ---- inhibitors, inducers and prodrugs ---- */
V.w8ddi=el=>{
 const b=frame(el,{t:'What an inhibitor or inducer does'});
 const P=[['No perpetrator',1,''],['Erythromycin (inhibitor)',3.5,'Inhibits intestinal and hepatic CYP3A4. Felodipine exposure rises 2.5-fold (AUC +250%), with admissions for hypotension.'],['Rifampin (inducer)',0.13,'Induces CYP enzymes. Simvastatin exposure falls by 87% (AUC −87%), so the statin stops working.'],['Grapefruit juice (inhibitor)',2.2,'Destroys CYP3A4 in the gut wall. Oral drugs only, one serving is enough, and the effect lasts up to 3 days.'],['St John\'s wort (inducer)',0.3,'A potent CYP3A4 inducer: warfarin, contraceptives and transplant drugs all lose effect.']];
 let pi=0,pro=0;
 b.innerHTML=pills(P.map(p=>p[0]),0,'pp')+pills(['Ordinary drug','Prodrug'],0,'kind')+
  `<svg viewBox="0 0 480 220" class="vz"></svg><div class="vinfo"></div>`;
 const sv=b.querySelector('svg'),info=b.querySelector('.vinfo');
 const X0=46,X1=462,Y0=26,Y1=180,TMAX=24;
 const px=t=>X0+t/TMAX*(X1-X0), py=c=>Y1-Math.min(c,260)/260*(Y1-Y0);
 const draw=()=>{
  let r=P[pi][1]; if(pro&&r!==1) r=1/r;
  const ka=1.2, base=t=>80*(Math.exp(-0.18*t)-Math.exp(-ka*t))/(1-0.18/ka);
  const a=[],bl=[];
  for(let t=0;t<=TMAX;t+=0.1){a.push(`${px(t).toFixed(1)},${py(base(t)*r).toFixed(1)}`);bl.push(`${px(t).toFixed(1)},${py(base(t)).toFixed(1)}`);}
  const MEC=25,MTC=140;
  sv.innerHTML=
   `<rect x="${X0}" y="${py(MTC)}" width="${X1-X0}" height="${py(MEC)-py(MTC)}" fill="var(--mint-bg)"/>`+
   `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="var(--line)"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="var(--line)"/>`+
   `<line x1="${X0}" y1="${py(MTC)}" x2="${X1}" y2="${py(MTC)}" stroke="var(--bad)" stroke-dasharray="4 3"/>`+
   `<line x1="${X0}" y1="${py(MEC)}" x2="${X1}" y2="${py(MEC)}" stroke="var(--ok)" stroke-dasharray="4 3"/>`+
   T(X1-2,py(MTC)-5,'toxic',{a:'end',s:10,c:'var(--bad)',h:1})+T(X1-2,py(MEC)+13,'minimum effective',{a:'end',s:10,c:'var(--ok)',h:1})+
   (pi?`<polyline points="${bl.join(' ')}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3" opacity=".7"/>`:'')+
   `<polyline points="${a.join(' ')}" fill="none" stroke="var(--sky)" stroke-width="2.5" class="tr"/>`+
   [0,6,12,18,24].map(t=>T(px(t),Y1+16,t+' h',{a:'middle',s:10,c:'var(--mute)'})).join('')+
   T(240,Y1+34,'Plasma concentration of the victim drug after one dose',{a:'middle',s:11,c:'var(--mute)'});
  const up=r>1.05,down=r<0.95;
  info.innerHTML=`<div class="rx">${P[pi][2]||'Baseline: the victim drug alone, sitting inside its therapeutic window.'}${pi?`<br>Exposure is now <b>${r>=1?('×'+r.toFixed(1)):('×'+r.toFixed(2))}</b> of baseline${pro?' <i>(reversed, because this is a prodrug)</i>':''}: ${up?'accumulation and <b>toxicity</b>.':down?'subtherapeutic levels and <b>treatment failure</b>, which nothing on a blood test flags.':''}`:''}</div><p class="small">${pro?'A prodrug must be metabolised to become active, so an inhibitor causes treatment failure and an inducer causes toxicity: codeine is the standard example, needing CYP2D6 to become morphine.':'For an ordinary drug, inhibition means toxicity and induction means silent treatment failure.'} Highest risk: narrow therapeutic range, one major elimination pathway, a prodrug, or a potent perpetrator on the list.</p>`;
 };
 b.querySelector('.pills.pp').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;pi=+t.dataset.i;setPills(b.querySelector('.pills.pp'),pi);draw();});
 b.querySelector('.pills.kind').addEventListener('click',e=>{const t=e.target.closest('.pill');if(!t)return;pro=+t.dataset.i;setPills(b.querySelector('.pills.kind'),pro);draw();});
 draw();
};

VMAPX['w8-pd']=Object.assign(VMAPX['w8-pd']||{},{'Antagonists: competitive and non-competitive':['w8dr'],'Quantal curves, therapeutic index and window':['w8ti']});
VMAPX['w8-pk']=Object.assign(VMAPX['w8-pk']||{},{'First-order vs zero-order kinetics':['w8order']});
VMAPX['w8-clinpk']=Object.assign(VMAPX['w8-clinpk']||{},{'Steady state, loading and maintenance doses':['w8conc']});
VMAPX['w8-rx2']=Object.assign(VMAPX['w8-rx2']||{},{'Pharmacokinetic drug-drug interactions':['w8ddi']});

const VM = (typeof VMAPX !== 'undefined' ? VMAPX : {});
GM_MED_REGISTER("fom-block-2", { BK, V: typeof V !== "undefined" ? V : {}, VM, mountViz: typeof mountViz === "function" ? mountViz : () => {}, stopAllViz: typeof stopAllViz === "function" ? stopAllViz : () => {} });
})();
