/* Block 4: Immunity & Infection. Copied from MedNotes blocks/fom-block-4 by tools/import_mednotes.js. Do not edit here. */
(function () {
"use strict";
const BK = {weeks:[],cal:{},story:{},gloss:[],sheets:{},charts:[],figs:{}}; const B4 = BK;
/* ============ WEEK 13 — MICROBIOLOGY FOUNDATIONS ============ */
B4.weeks.push({
n:13, title:"Microbes, Transmission & Antimicrobials",
blurb:"Who the bugs are, how they spread, how the lab finds them, and what kills them.",
groups:[
{name:"1 · The microbes", lectures:[
{id:"w13-class", title:"Classifying Microbes", who:"Drs. AlMutawa, Troyer & Devlin", y:3, mins:13,
big:"Classify the bug (bacteria → Gram/shape/O₂; virus → genome; fungus → yeast/mould) and you already know how to test for it and treat it.",
los:["Describe the classification and basic biology of bacteria; differentiate important Gram-positive vs Gram-negative bacteria","Describe virus structure, genome classification (Baltimore) and the replication cycle","Describe the classification and biology of fungi, mycobacteria, parasites (and prions)","Use microbe classification to build a differential, choose diagnostics and therapy"],
secs:[
{t:"Gram-positive vs Gram-negative", lo:[1], y:"H", h:`
<p class="why">You won't recite a family tree. You'll get a lab result or a patient and name the bug and the next step.</p><table class="tbl"><tr><th></th><th>Gram-positive (purple)</th><th>Gram-negative (pink)</th></tr><tr><td>Wall</td><td>Thick peptidoglycan holds the violet stain</td><td>Thin peptidoglycan + <span class="k">outer membrane with LPS</span></td></tr><tr><td>Why it matters</td><td>No outer membrane, so most β-lactams and vancomycin get in</td><td><span class="k">Outer membrane keeps out penicillin G and vancomycin</span>; LPS drives septic shock</td></tr></table>
<p class="small">Some organisms don't show up on Gram stain at all: <span class="k"><i>Mycoplasma</i> (no cell wall)</span>, <i>Chlamydia</i> (lives inside cells), spirochetes like <i>Treponema</i>, and mycobacteria (need an acid-fast stain).</p>
`},
{t:"The lab calls with a Gram stain: what is it, and what do you do?", lo:[1,4], y:"H", h:`
<p class="why">The most-tested idea in this lecture.</p><table class="tbl"><tr><th>The stain shows</th><th>Think</th><th>Clinical move</th></tr>
<tr><td><b>Gram-positive cocci in clusters</b></td><td>Staphylococcus. Coagulase splits it: <span class="k">coagulase + = <i>S. aureus</i></span>; coagulase − = CoNS (e.g. <i>S. epidermidis</i>)</td><td><i>S. aureus</i> in blood is always real; treat it. <span class="k">CoNS in 1 of several blood culture sets = contaminant</span>. PWID with GPC in clusters in blood → <span class="k">vancomycin</span> until susceptibilities are back (cover MRSA).</td></tr>
<tr><td><b>Gram-positive cocci in chains or pairs</b></td><td>Streptococcus or Enterococcus (strep are <span class="k">catalase −</span>, staph are catalase +)</td><td>See the strep table below. Each one has a classic setting.</td></tr>
<tr><td><b>Gram-positive bacilli</b></td><td><i>Clostridium</i> (anaerobic, forms spores), <i>Listeria</i></td><td><i>Listeria</i>: meningitis in newborns, pregnancy, elderly, immunocompromised. <i>Clostridium</i>: see the toxin table below.</td></tr>
<tr><td><b>Gram-negative cocci</b></td><td><i>Neisseria meningitidis</i> / <i>gonorrhoeae</i></td><td>Fever + petechial rash + meningism = meningococcus, an emergency.</td></tr>
<tr><td><b>Gram-negative bacilli</b></td><td><span class="k"><i>E. coli</i></span>, <i>Klebsiella</i> (both lactose +), <i>Proteus</i>, <span class="k"><i>Pseudomonas</i></span></td><td><i>E. coli</i> = #1 cause of UTI. <i>Pseudomonas</i>: think hospital, burns, CF, neutropenia. It is resistant to many drugs.</td></tr>
<tr><td><b>Gram-negative anaerobes</b></td><td><i>Bacteroides</i> (gut)</td><td>Any intra-abdominal infection needs anaerobe cover (<b>metronidazole</b>).</td></tr></table>
`},
{t:"The strep and enterococci you'll actually meet", lo:[1], y:"H", h:`
<table class="tbl"><tr><th>Organism</th><th>Classic patient</th><th>Worth knowing</th></tr>
<tr><td><b>Group A strep</b> (<i>S. pyogenes</i>)</td><td>Strep throat, cellulitis, necrotising fasciitis, toxic shock</td><td><span class="k">Always penicillin-susceptible</span>, so the lab doesn't test it. Later complications: rheumatic fever, glomerulonephritis.</td></tr>
<tr><td><b>Group B strep</b> (<i>S. agalactiae</i>)</td><td>Newborn, pregnant patient</td><td><span class="k">Top cause of neonatal sepsis and meningitis</span>. Mothers are screened in pregnancy.</td></tr>
<tr><td><b><i>S. pneumoniae</i></b> (pairs, "diplococci")</td><td>Lobar pneumonia, meningitis, otitis, sinusitis</td><td><span class="k">#1 cause of community-acquired pneumonia</span></td></tr>
<tr><td><b>Viridans strep</b></td><td>Mouth flora; endocarditis after dental work</td><td>A commensal that causes disease when it ends up in the wrong place</td></tr>
<tr><td><b><i>Enterococcus</i></b></td><td>UTI, intra-abdominal, hospital infections</td><td><b>Cephalosporins don't cover it</b>; amoxicillin does (for <i>E. faecalis</i>). VRE resist vancomycin through D-Ala-D-Lac.</td></tr></table>
<p class="small">Lab detail (recognise, don't memorise): strep are sub-sorted by hemolysis on blood agar. β = complete (GAS, GBS), α = partial/green (<i>S. pneumoniae</i>, viridans), γ = none (Enterococcus).</p>
`},
{t:"S. aureus vs Group A strep: the two skin bugs", lo:[1], y:"H", h:`
<p class="why">Both cause cellulitis, so exams compare them.</p><table class="tbl"><tr><th></th><th><i>S. aureus</i></th><th><i>S. pyogenes</i> (GAS)</th></tr>
<tr><td>Gram stain / lab</td><td>GPC in <b>clusters</b>, <b>catalase +, coagulase +</b></td><td>GPC in <b>chains</b>, <b>catalase −</b>, β-hemolytic</td></tr>
<tr><td>Skin</td><td><b>Abscess</b> (pus that needs draining), cellulitis</td><td>Cellulitis, impetigo, erysipelas, <span class="k"><b>necrotising fasciitis</b></span></td></tr>
<tr><td>Invasive</td><td>Bacteremia, <b>endocarditis</b>, septic arthritis, osteomyelitis, surgical-site infection</td><td>Bacteremia, toxic shock, nec fasc</td></tr>
<tr><td>After the infection</td><td>—</td><td><span class="k">Rheumatic fever (M-protein antibodies cross-react with heart), post-strep glomerulonephritis</span></td></tr>
<tr><td>Lives in</td><td>Nostrils, armpits, groin; forms biofilms on devices</td><td>Nasopharynx</td></tr>
<tr><td>Treat</td><td>MSSA: cefazolin / cloxacillin / cephalexin. MRSA: vancomycin (IV), TMP-SMX or doxycycline (PO)</td><td><span class="k">Penicillin (no resistance)</span></td></tr></table>
<p class="small">Virulence factors (recognise only): <i>S. aureus</i> has coagulase, clumping factor and Protein A (binds IgG the wrong way round so phagocytes can't grab it). GAS has M-protein (blocks phagocytosis) and SpyCEP (degrades chemokines).</p>
`},
{t:"Clostridium: four species, four diseases", lo:[1], y:"M", h:`
<p class="why">Gram-positive, anaerobic, spore-forming toxin makers. Exams match species to disease.</p><table class="tbl"><tr><th>Species</th><th>Disease</th><th>One-line hook</th></tr>
<tr><td><i>C. difficile</i></td><td><span class="k">Diarrhea → pseudomembranous colitis</span></td><td>After antibiotics. Spores survive alcohol, so use <b>soap and water</b> plus contact precautions. Treat with <b>oral vancomycin</b>.</td></tr>
<tr><td><i>C. tetani</i></td><td><span class="k">Tetanus = spastic paralysis</span></td><td>Lockjaw. The toxin blocks inhibitory GABA/glycine release.</td></tr>
<tr><td><i>C. botulinum</i></td><td><span class="k">Botulism = flaccid paralysis</span></td><td>The toxin blocks ACh release. Infants: <b>no honey under 1 year</b>. Adults: home-canned food.</td></tr>
<tr><td><i>C. perfringens</i></td><td>Gas gangrene</td><td>Dead tissue that turns greenish-black</td></tr></table>
`},
{t:"Bacterial syndromes: who causes what", lo:[1,4], y:"M", h:`
<p class="why">Vignettes give the syndrome first; the usual suspects decide what your empiric antibiotic must cover.</p><table class="tbl"><tr><th>Syndrome</th><th>Usual suspects</th></tr>
<tr><td>Meningitis</td><td>Adults: <i>S. pneumoniae</i>, <i>N. meningitidis</i>. Newborns: GBS, <i>E. coli</i>, <i>Listeria</i></td></tr>
<tr><td>Community pneumonia</td><td><i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>S. aureus</i>; atypicals: <i>Mycoplasma</i>, <i>Chlamydia</i>, <i>Legionella</i></td></tr>
<tr><td>Pharyngitis</td><td>Mostly viral; bacterial = GAS</td></tr>
<tr><td>Skin and soft tissue</td><td><i>S. aureus</i>, GAS</td></tr>
<tr><td>UTI</td><td>KEEPS: <i>Klebsiella</i>, <i>E. coli</i> (most), Enterococcus, <i>Proteus</i>, <i>S. saprophyticus</i> (young women)</td></tr>
<tr><td>Intra-abdominal</td><td>Gut GNB + anaerobes (<i>Bacteroides</i>) + Enterococcus</td></tr>
<tr><td>STI</td><td><i>C. trachomatis</i>, <i>N. gonorrhoeae</i>, <i>T. pallidum</i> (syphilis)</td></tr></table>
`},
{t:"Virus structure", lo:[2], y:"H", h:`
<ul><li>A virus is an <span class="k">obligate intracellular parasite</span>: a DNA <i>or</i> RNA genome in a protein capsid (capsid + genome = nucleocapsid).</li>
<li><b>Enveloped</b> viruses wrap themselves in host membrane when they bud out. That envelope dries out easily, so alcohol kills them.</li>
<li><b>Naked</b> viruses (<span class="k">norovirus, rotavirus</span>) are <span class="k">much harder to kill</span>. That's why norovirus spreads through wards and needs soap and water.</li>
<li>Envelope <b>glycoproteins</b> are what the virus attaches with, and they are the <span class="k">targets of antibodies and vaccines</span> (e.g. the influenza HA).</li></ul>
`},
{t:"Viral genomes: Baltimore classification", lo:[2], y:"H", h:`
<p class="why">Don't memorise all seven groups. Know the handful of viruses below, and know that <span class="k">mRNA is always the (+) strand</span>.</p>
<table class="tbl"><tr><th>Genome</th><th>Examples you'll see</th><th>Why it matters</th></tr>
<tr><td>dsDNA</td><td><span class="k">Herpesviruses (HSV, VZV, CMV, EBV)</span></td><td>Viral DNA polymerase = acyclovir target</td></tr>
<tr><td>(+) ssRNA</td><td>SARS-CoV-2, HCV, enteroviruses</td><td>Genome can be read directly like mRNA</td></tr>
<tr><td>(−) ssRNA</td><td><span class="k">Influenza, measles, RSV</span></td><td>Must bring its own RNA polymerase</td></tr>
<tr><td>dsRNA</td><td>Rotavirus</td><td>—</td></tr>
<tr><td>Retrovirus (RNA → DNA)</td><td><b>HIV</b></td><td>Reverse transcriptase = drug target</td></tr>
<tr><td>dsDNA-RT</td><td>Hepatitis B</td><td>—</td></tr></table>
`},
{t:"Viral replication cycle (7 steps)", lo:[2], y:"M", h:`
<p class="why">Learn the cycle so you can hang drug targets on it.</p>
<p class="flow">Attachment → entry → uncoating → protein synthesis → genome replication → assembly → release</p>
<ul><li><b>Influenza</b> attaches to sialic acid and needs neuraminidase to get out → <b>oseltamivir</b> blocks release.</li>
<li><b>HIV</b> attaches to CD4 + a co-receptor. Every step is a drug class: fusion, co-receptor, reverse transcriptase, integrase, protease inhibitors.</li></ul>
`},
{t:"Fungi", lo:[3], y:"H", h:`
<ul><li>The membrane contains <span class="k">ergosterol</span> and the wall contains β-glucan and chitin. Both are <b>drug targets</b>; β-glucan and galactomannan are also <b>blood tests</b>.</li></ul>
<table class="tbl"><tr><th>Form</th><th>Looks like</th><th>Clinical examples</th></tr>
<tr><td><b>Yeast</b></td><td>Single budding cells</td><td><i>Candida</i> (thrush, line infections); <i>Cryptococcus</i> (meningitis in HIV)</td></tr>
<tr><td><b>Mould</b></td><td><span class="k">Hyphae</span></td><td><i>Aspergillus</i> (lung infection in neutropenia); dermatophytes (tinea)</td></tr>
<tr><td><b>Dimorphic</b></td><td>Mould in soil, yeast in the body</td><td><i>Histoplasma</i>, <i>Blastomyces</i></td></tr></table>
<p>Superficial infections are diagnosed by looking (± skin scraping). Invasive infections need tissue culture.</p>
`},
{t:"Mycobacteria", lo:[3], y:"H", h:`
<ul><li>Mycolic acid in the wall → <span class="k">acid-fast bacilli (AFB)</span>. They don't show up on Gram stain, so you have to order an AFB stain (Ziehl-Neelsen, auramine).</li>
<li>They grow <b>slowly</b> (weeks), cause <b>chronic</b> disease (TB), and need <b>months</b> of combination therapy.</li>
<li>Tests: AFB smear → mycobacterial culture → susceptibility; TB PCR for speed.</li>
<li>TB complex (<i>M. tuberculosis</i>) vs non-tuberculous mycobacteria (MAC, <i>M. abscessus</i>).</li></ul>
`},
{t:"Parasites & prions", lo:[3], y:"M", h:`
<ul><li>Protozoa (malaria, <i>Giardia</i>), helminths (worms), ectoparasites (scabies).</li>
<li><span class="k">Parasites can't be cultured</span>. Diagnose malaria with <b>thick and thin blood smears</b>, rapid antigen test, or PCR; gut parasites with stool ova and parasites.</li>
<li><b>Prions</b> are misfolded proteins, not microbes (CJD).</li></ul>
`},
{t:"Using classification for a differential", lo:[4], y:"M", h:`
<p class="why">Use the patient's risk factors to decide which groups of microbes to add to your differential.</p>
<table class="tbl"><tr><th>Patient</th><th>Add to your differential</th></tr>
<tr><td>Anyone</td><td>Typical bacteria (GP and GN), viruses, non-infectious causes</td></tr>
<tr><td>Immunocompromised</td><td>+ <b>fungi, mycobacteria</b></td></tr>
<tr><td>Travel, immigration, exposures</td><td>+ <b>parasites, mycobacteria, fungi</b></td></tr>
<tr><td>Rash on palms and soles</td><td>Atypicals: <b>syphilis</b>, rickettsia; HIV</td></tr></table>
<div class="case">88-year-old with fever and <b>lobar</b> consolidation → typical bacteria, above all <b><i>S. pneumoniae</i></b>. Atypicals and viruses rarely cause a lobar pattern; fungi only if immunocompromised.</div>
`}
],
rr:["Gram + = thick peptidoglycan, purple. Gram − = thin peptidoglycan + LPS outer membrane, pink.","GPC clusters = Staph: coagulase + = S. aureus (always real in blood); CoNS in 1 of several sets = contaminant. PWID + GPC clusters in blood → vancomycin.","Strep are catalase −. GAS: throat/skin/nec fasc, always penicillin-sensitive. GBS: neonatal sepsis/meningitis. S. pneumoniae: #1 CAP. Enterococcus: cephalosporins miss it.","GNB: E. coli = #1 UTI; Klebsiella lactose +; Pseudomonas = resistant hospital bug. Intra-abdominal = add anaerobe cover (metronidazole for Bacteroides).","Clostridium: difficile → colitis (oral vanco, soap & water); tetani → spastic; botulinum → flaccid (no honey <1 y); perfringens → gangrene.","Not on Gram stain: Mycoplasma (no wall → β-lactams useless), Chlamydia (intracellular), Treponema, mycobacteria (acid-fast).","Virus = obligate intracellular parasite; envelope from host membrane by budding; naked viruses (norovirus, rotavirus) survive harsh conditions; glycoproteins = vaccine targets.","Baltimore: I dsDNA HSV · II ssDNA parvo B19 · III dsRNA rotavirus · IV +RNA HCV · V −RNA influenza · VI RT HIV · VII dsDNA-RT HBV.","Replication: attach → enter → uncoat → translate → replicate genome → assemble → release.","Fungi: ergosterol membrane + chitin/β-glucan wall. Yeast (Candida, Crypto), mould (Aspergillus), dimorphic (Histo, Blasto).","Mycobacteria: acid-fast (mycolic acid), ZN/auramine, slow, chronic, months-years of Rx.","Parasites: diagnose by microscopy, PCR, antigen — not culture."],
cards:[["Why do Gram-positive bacteria stain purple?","Thick peptidoglycan wall retains crystal violet."],["What structure do Gram-negatives have that Gram-positives lack?","Outer membrane containing lipopolysaccharide (LPS)."],["GPC in clusters, catalase +, coagulase + = ?","Staphylococcus aureus"],["Coagulase-negative staph grows in 1 of 4 blood culture bottles. Meaning?","Probable skin contaminant — not a true bacteremia."],["Which test separates S. aureus from S. epidermidis?","Coagulase (S. aureus +)."],["Catalase separates which two genera?","Staphylococcus (+) vs Streptococcus (−)."],["Top cause of neonatal meningitis?","Group B strep (S. agalactiae); also E. coli, Listeria."],["Why doesn't the lab test GAS susceptibility to penicillin?","GAS is universally penicillin-susceptible."],["Which common GPC do cephalosporins NOT cover?","Enterococcus"],["Motile, non-lactose-fermenting GNB with blue-green pigment, highly resistant?","Pseudomonas aeruginosa"],["Lactose-fermenting GNB besides E. coli?","Klebsiella"],["Match: C. tetani / C. botulinum / C. perfringens / C. difficile","Spastic paralysis / flaccid paralysis / gas gangrene / pseudomembranous colitis."],["Why don't β-lactams work on Mycoplasma?","No cell wall (no peptidoglycan)."],["What is a nucleocapsid?","Capsid (protein shell) + viral genome."],["Where does a viral envelope come from?","Host cell membrane, acquired by budding."],["Why are norovirus and rotavirus hardy?","They are naked (non-enveloped) — more resistant to harsh conditions."],["Baltimore group of HIV? Of HBV?","HIV = VI (ssRNA-RT). HBV = VII (dsDNA-RT)."],["Influenza genome type?","Negative-sense ssRNA (Group V) — needs RNA-dependent RNA polymerase."],["7 steps of viral replication","Attachment, entry, uncoating, protein synthesis, genome replication, assembly, release."],["Influenza cellular receptor?","Sialic acid"],["Fungal membrane sterol (drug target)?","Ergosterol"],["Yeast vs mould?","Yeast = unicellular budding (Candida). Mould = multicellular with hyphae (Aspergillus)."],["Why are mycobacteria acid-fast?","Mycolic acid in the cell wall; seen with Ziehl-Neelsen or auramine."],["How are parasites usually diagnosed?","Microscopy (blood smears, stool O&P), PCR, antigen tests — culture usually not possible."]]},

{id:"w13-microbiome", title:"The Human Microbiome", who:"Dr. Megan Devlin", y:2, mins:4,
big:"Each body compartment has its own normal flora. Disease = a microbe in the wrong place (breach), an outsider invading, or the community shifting (dysbiosis).",
los:["Recognise that different body compartments have different microbiomes","Define commensal vs colonisation vs infection vs dysbiosis","Explain how normal flora cause disease when outside their usual compartment","Distinguish sterile vs non-sterile sites (and that this is evolving)"],
secs:[
{t:"Definitions", lo:[2], y:"H", h:`
<p class="why">These four words decide whether you treat. You'll get a short scenario and have to label it.</p>
<table class="tbl"><tr><th>Term</th><th>What it means</th><th>Example</th><th>Treat?</th></tr>
<tr><td><b>Commensal</b></td><td>Normal resident in its usual place</td><td><i>Staph</i> in the nose</td><td>No</td></tr>
<tr><td><b>Coloniser</b></td><td>Living somewhere unusual, but causing no disease</td><td><i>Pseudomonas</i> on a chronic wound; E. coli in the urine of an elderly woman with no symptoms</td><td><span class="k">No: colonisation isn't treated</span></td></tr>
<tr><td><b>Infection</b></td><td>Causing disease: a commensal in the wrong place, or an outsider invading</td><td><i>S. aureus</i> through broken skin → cellulitis</td><td>Yes</td></tr>
<tr><td><b>Dysbiosis</b></td><td>The whole community shifts toward a disease pattern</td><td>Bacterial vaginosis, <i>C. difficile</i> after antibiotics, eczema</td><td>Depends</td></tr></table>
<p class="small">Microbiota = the organisms; microbiome = their collective genomes. Studied by 16S rRNA or metagenomic sequencing (recognise only).</p>
`},
{t:"Compartments: normal flora → disease", lo:[1,3], y:"H", h:`
<p class="why">Know the main resident of each site and how it causes disease when it ends up somewhere else. That predicts the organisms in a vignette.</p>
<table class="tbl"><tr><th>Site</th><th>Main residents</th><th>When it goes wrong</th></tr>
<tr><td><b>Skin</b></td><td>CoNS, <i>S. aureus</i>, strep</td><td>Skin is breached → cellulitis, impetigo, erysipelas, abscess (<i>S. aureus</i>, GAS)</td></tr>
<tr><td><b>Gut</b></td><td>GN rods (<i>E. coli</i>, <i>Klebsiella</i>), anaerobes (<i>Bacteroides</i>), Enterococcus</td><td>Perforation → peritonitis (GN + anaerobes, so cover both). Antibiotics → <i>C. difficile</i></td></tr>
<tr><td><b>Mouth</b></td><td>Viridans strep, oral anaerobes</td><td><span class="k">Viridans strep → endocarditis</span> after dental work; dental abscess</td></tr>
<tr><td><b>Nasopharynx</b></td><td>Can carry <i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>Moraxella</i></td><td>Otitis, sinusitis, pneumonia</td></tr>
<tr><td><b>Vagina</b></td><td><span class="k"><i>Lactobacillus</i></span> (keeps pH low)</td><td>Lactobacilli drop → bacterial vaginosis, candidiasis. Outsiders: gonorrhea, chlamydia</td></tr></table>
`},
{t:"Sterile vs non-sterile sites", lo:[4], y:"H", h:`
<p class="why">Growth from a sterile site is taken seriously; growth from a non-sterile site needs context before you act.</p>
<p>Sterile: <span class="k">blood, CSF, lower airways, bladder</span>. An organism there usually means infection (bacteremia, meningitis, pneumonia). The exceptions are the skin contaminant in one blood culture bottle and asymptomatic bacteriuria.</p>
<p class="small">"Urobiome" research suggests the bladder may not be truly sterile.</p>
`},
{t:"Why microbiome research matters", lo:[1], y:"L", h:`
<p>Fecal microbiota transplant is proven for <b>recurrent <i>C. difficile</i></b>. Other uses (IBD, obesity, melanoma) are still being studied.</p>
`}
],
rr:["Commensal = usual site. Coloniser = unusual site, no disease. Infection = disease. Dysbiosis = community shift toward disease.","Skin: CoNS, Corynebacterium, Cutibacterium, S. aureus → breach gives cellulitis/abscess (S. aureus, GAS).","Gut: E. coli, Klebsiella, Bacteroides, Enterococcus → perforation gives polymicrobial peritonitis.","Mouth: viridans strep (endocarditis), oral anaerobes. Vagina: Lactobacillus; BV & candidiasis = dysbiosis.","Sterile sites: blood, CSF, lower airway, bladder (bladder now debated)."],
cards:[["Microbiome vs microbiota?","Microbiota = the organisms. Microbiome = their collective genomes."],["Define colonisation (with example).","Microbe in an unusual habitat without causing disease — Pseudomonas in a chronic wound."],["Define dysbiosis (2 examples).","Change in microbiome composition/diversity toward a disease pattern — bacterial vaginosis, eczema."],["Dominant vaginal flora?","Lactobacillus"],["Which mouth flora cause infective endocarditis?","Viridans group streptococci"],["Organisms in peritonitis after bowel perforation?","Gram-negatives (E. coli, Klebsiella, Enterobacter) + anaerobes (Bacteroides)."],["Name the classic sterile sites.","Blood, CSF, lower respiratory tract/alveoli, bladder (debated)."],["Proven indication for fecal transplant?","Recurrent C. difficile infection."]]}
]},
{name:"2 · Transmission & prevention", lectures:[
{id:"w13-transmission", title:"Principles of Transmission", who:"Dr. Fatimah AlMutawa", y:3, mins:4,
big:"Infection needs all 6 links of the chain. Break any one link (usually the mode of transmission) and you stop spread.",
los:["Understand the chain of infection","List the routes of transmission of infectious agents","Describe the outcomes of transmission of an infectious agent"],
secs:[
{t:"Chain of infection (6 links)", lo:[1], y:"H", h:`
<p class="why">Questions name an intervention and ask which link it breaks. Learn the links in order, with one intervention for each.</p>
<table class="tbl"><tr><th>Link</th><th>Example</th><th>How you break it</th></tr>
<tr><td>1. Infectious agent</td><td>The bug</td><td>Antimicrobials, sterilisation</td></tr>
<tr><td>2. Reservoir</td><td>Patients, animals, water, equipment</td><td>Environmental cleaning, treat carriers</td></tr>
<tr><td>3. Portal of exit</td><td>Cough (TB), feces (cholera), skin lesions</td><td>Masking the patient, covering wounds</td></tr>
<tr><td>4. Mode of transmission</td><td>Hands, droplets, air</td><td><span class="k">Hand hygiene</span>, PPE, isolation</td></tr>
<tr><td>5. Portal of entry</td><td>Lines, catheters, broken skin</td><td>Aseptic technique, remove devices early</td></tr>
<tr><td>6. Susceptible host</td><td>Unvaccinated, immunocompromised</td><td><span class="k">Vaccination</span></td></tr></table>
<div class="mn"><b>Mnemonic:</b> "<b>A</b>ll <b>R</b>oads <b>E</b>xit <b>M</b>any <b>E</b>ntries to <b>S</b>usceptibles."</div>
`},
{t:"Modes of transmission", lo:[2], y:"H", h:`
<p class="why">The route decides the precautions. Exams name a disease and ask which PPE or room it needs.</p>
<table class="tbl"><tr><th>Route</th><th>How to recognise it</th><th>Classic diseases</th></tr>
<tr><td><b>Contact</b> (most common)</td><td>Hands, surfaces, equipment</td><td><i>C. difficile</i>, MRSA, norovirus, RSV</td></tr>
<tr><td><b>Droplet</b></td><td><span class="k">Large particles (≥5 µm), fall within 2 m</span></td><td>Influenza, pertussis, meningococcus, mumps</td></tr>
<tr><td><b>Airborne</b></td><td><span class="k">Small particles (&lt;5 µm), stay suspended</span>; need N95 + negative-pressure room</td><td><span class="k">TB, measles, varicella</span></td></tr>
<tr><td><b>Common vehicle</b></td><td>One contaminated source → many people at once</td><td>Food, IV fluid, medication</td></tr>
<tr><td><b>Vector</b></td><td>Insects or ticks</td><td>West Nile, Lyme, malaria</td></tr></table>
<p class="small">Measles can still infect people up to 90 minutes after the patient has left the room.</p>

<p>Intubation, CPR, bronchoscopy, nebulisers and CPAP/BiPAP turn droplets into aerosols, so staff need an <b>N95</b> even for droplet diseases.</p>
`},
{t:"Outcomes: will exposure become infection?", lo:[2,3], y:"H", h:`
<p class="why">Definition questions: these terms sound alike but mean different things.</p><table class="tbl"><tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Pathogenicity</b></td><td>Whether a bug <i>can</i> cause disease</td></tr>
<tr><td><b>Virulence</b></td><td>How <i>severe</i> the disease is (toxins, capsule, adherence)</td></tr>
<tr><td><b>Invasiveness</b></td><td>Ability to enter and spread through tissue</td></tr>
<tr><td><b>Colonisation</b></td><td>Growth <span class="k">without tissue invasion or injury</span></td></tr>
<tr><td><b>Herd immunity</b></td><td>Enough people are immune that the bug can't reach the few who aren't</td></tr></table>

<p>Not every exposure infects. The odds depend on <b>host susceptibility, dose (inoculum), how virulent the bug is, and whether control measures were used</b>. Devices (lines, catheters, tubes) and broken skin open portals of entry.</p>
`}
],
rr:["Chain: agent → reservoir → portal of exit → mode → portal of entry → susceptible host.","Droplet ≥5 µm, <2 m (pertussis, meningococcus). Airborne <5 µm, suspended (TB, measles, varicella).","Contact is the most common mode (C. diff, MRSA, CPE, GI & resp viruses).","Common vehicle → large outbreaks (food, IV fluid). Vector-borne not seen in Canadian hospitals.","Colonisation = growth without invasion/injury. Virulence: toxin, invasion, capsule, adherence, intracellular survival."],
cards:[["List the 6 links of the chain of infection.","Agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host."],["Droplet particle size and distance?","≥5 µm; travel <2 m."],["Airborne particle size?","<5 µm; remain suspended and spread on air currents."],["3 classic airborne infections?","Tuberculosis, measles, varicella (chickenpox)."],["2 classic droplet infections from this lecture?","Pertussis and meningococcal infection."],["How long can measles linger after the patient leaves?","Up to 90 minutes."],["Most common mode of transmission?","Contact (direct and indirect)."],["Define colonisation.","Microbes grow and multiply on/in host without tissue invasion or cellular injury."],["Portal of exit for cholera? Schistosomes?","Cholera: feces. Schistosomes: urine."],["Name 4 AGMPs.","Intubation, CPR, bronchoscopy, nebulised therapy (also sputum induction, autopsy, CPAP/BiPAP)."]]},

{id:"w13-ipac", title:"Introduction to Infection Control", who:"Dr. Michael Payne", y:3, mins:6,
big:"Routine practices for everyone (risk assessment + hand hygiene), additional precautions matched to the route, and a hospital IPAC team that watches for outbreaks.",
los:["Understand the structure and function of a hospital infection control (IPAC) program","Describe the tiered approach to IPAC control measures","Describe routes of transmission and their associated additional precautions"],
secs:[
{t:"Background: hospital infections & the IPAC team", lo:[1], y:"L", h:`
<p>About 1 in 31 hospital patients has a hospital-acquired infection on any given day, and 35–55% are preventable. Line infections (CLABSI) and catheter infections (CAUTI) are the most preventable.</p>

<p>A hospital IPAC team (physician, infection control practitioners, epidemiologist) runs surveillance, hand-hygiene audits, education and outbreak response. Recognise only.</p>
`},
{t:"Tiered (hierarchy of) controls", lo:[2], y:"M", h:`
<p class="why">If asked which control is most or least effective: engineering controls are the most effective, and PPE is the last line of defence.</p>
<div class="pyr"><div class="p1"><b>PPE</b>: last line, least effective</div><div class="p2"><b>Administrative</b>: staff vaccination, policies, screening at triage, education</div><div class="p3"><b>Engineering</b>: most effective. Single rooms, sinks and hand-rub dispensers, ventilation, safety syringes</div></div>
`},
{t:"Routine practices (every patient, every time)", lo:[2], y:"H", h:`
<p class="why">Before every patient interaction, do a quick risk check. Choose PPE by what could touch you, not by the diagnosis.</p>
<table class="tbl"><tr><th>Ask yourself</th><th>Then wear</th></tr>
<tr><td>Could my <b>hands</b> touch blood, secretions or broken skin?</td><td>Gloves (+ hand hygiene)</td></tr>
<tr><td>Could my <b>face</b> be splashed or coughed on?</td><td>Mask + eye protection</td></tr>
<tr><td>Could my <b>clothes</b> be splashed?</td><td>Gown</td></tr></table>
`},
{t:"Hand hygiene", lo:[2], y:"H", h:`
<p><span class="k">Hand hygiene is the single most important IPAC measure.</span></p>
<table class="tbl"><tr><th>Use</th><th>When</th></tr>
<tr><td><b>Alcohol hand rub</b> (default)</td><td>Hands not visibly dirty. It kills organisms and is faster and gentler.</td></tr>
<tr><td><b>Soap and water</b></td><td>Hands visibly soiled or contaminated with body fluids, and <span class="k"><i>C. difficile</i> or norovirus</span> (alcohol doesn't kill spores or naked viruses).</td></tr></table>
<p><b>4 moments:</b> before touching the patient, before a clean/aseptic procedure, after body-fluid exposure, after touching the patient or their surroundings.</p>
`},
{t:"Donning & doffing order", lo:[2], y:"H", h:`
<p class="flow"><b>On:</b> hand hygiene → gown → mask/respirator → eye protection → gloves</p><p class="flow"><b>Off:</b> gloves → gown → hand hygiene → eye protection → mask/respirator → hand hygiene</p>
<div class="mn"><span class="k">Gloves on last, off first</span> (they're the dirtiest). The mask comes off last because it protects your airway.</div>
`},
{t:"Additional precautions by route", lo:[3], y:"H", h:`
<p class="why">The most common question in this lecture: "a patient has X, which precautions?"</p>
<table class="tbl"><tr><th>Patient has</th><th>Precautions</th><th>What you wear</th></tr>
<tr><td>MRSA, <i>C. difficile</i>, diarrhea, draining wounds</td><td><b>Contact</b></td><td>Gloves + gown</td></tr>
<tr><td>Mumps, pertussis, meningococcal meningitis, rubella</td><td><b>Droplet</b></td><td><span class="k">Mask + eye protection within 2 m</span></td></tr>
<tr><td>Influenza or undiagnosed respiratory illness</td><td><b>Droplet + contact</b></td><td>Gloves, gown, mask, eye protection</td></tr>
<tr><td>COVID-19 <b>during an AGMP</b> (e.g. intubation)</td><td>Enhanced droplet/contact</td><td><b>N95</b>, face shield, gown, gloves</td></tr>
<tr><td><span class="k">TB, measles, chickenpox</span></td><td><b>Airborne</b></td><td><b>N95</b> + negative-pressure room</td></tr></table>
`},
{t:"Case: C. difficile on the ward", lo:[3], y:"H", h:`
<div class="case">An 88-year-old, 10 days after hip surgery, got cefazolin and now has 6 loose stools a day.</div>
<ul><li>Think <b><i>C. diff</i></b>: older, in hospital, <b>recent antibiotics</b>.</li>
<li>Start <span class="k">contact precautions as soon as the test is ordered</span>. Clean hands with <b>soap and water</b>.</li>
<li>Test: GDH antigen + toxin. Treat with <span class="k">oral vancomycin</span>.</li>
<li>Precautions stop after <b>48 h without diarrhea</b>. Don't give loperamide before excluding <i>C. diff</i>.</li></ul>
`},
{t:"Case: Norovirus outbreak & outbreak levels", lo:[3], y:"M", h:`
<div class="case">A ward patient starts vomiting; the next day 3 contacts and 2 staff are sick.</div>
<ul><li>Norovirus: incubation 24–48 h, very infectious, lots of vomiting, staff get sick. Use <b>soap and water</b>.</li>
<li><b>GI outbreak = ≥3 cases in 4 days.</b> Contact precautions, call IPAC, stop group activities, clean aggressively.</li>
<li>Sick staff stay off until 48 h after symptoms stop. The outbreak is over 48 h after the last case resolves.</li></ul>
<p class="small">Alert levels (recognise): Level 1 = suspected; Level 2 = confirmed outbreak, public health involved, admissions usually stopped.</p>
`}
],
rr:["Hierarchy: engineering (most effective) > administrative > PPE (least).","Hand hygiene = most important measure. ABHR unless hands visibly soiled or blood/body fluid → soap & water.","Don: HH, gown, mask, eyes, gloves. Doff: gloves, gown, HH, eyes, mask, HH.","Contact = gloves+gown (MRSA, C. diff). Droplet = mask+eyes (meningitis, pertussis, rubella). Airborne = N95 + negative pressure (TB, measles, varicella). COVID + AGMP = N95 + face shield + gown + gloves.","C. diff: contact precautions when test ordered; GDH + toxin; PO vanco 125 mg q6h ×10 d; off precautions after 48 h without diarrhea.","GI outbreak = ≥3 cases in 4 days. Over 48 h after last case resolves; ill staff off 48 h after resolution."],
cards:[["Single most important infection-control measure?","Hand hygiene."],["When must you use soap & water instead of ABHR?","Hands visibly soiled or contaminated with blood/body fluids."],["Order for donning PPE?","Hand hygiene → gown → mask/respirator → eye protection → gloves."],["Order for doffing PPE?","Gloves → gown → hand hygiene → eye protection → mask → hand hygiene."],["Which control tier is most effective?","Engineering controls (PPE is least)."],["PPE for contact precautions? Indications?","Gloves + gown. MRSA, MDROs, C. difficile, uncontained drainage/diarrhea."],["PPE for droplet precautions? Indications?","Mask + eye protection within 2 m. Meningitis, pertussis, rubella."],["PPE for airborne precautions? Indications?","N95 + negative-pressure room. TB, measles, chickenpox."],["When is enhanced droplet/contact used?","Suspected/confirmed COVID-19 undergoing an AGMP: N95, face shield, gown, gloves."],["C. difficile test used here?","GDH antigen + toxin EIA."],["When can C. diff contact precautions stop?","After 48 h without diarrhea (back to baseline)."],["Threshold for a level 2 GI outbreak?","≥3 cases of GI illness within a 4-day period."],["When is a norovirus outbreak declared over?","48 h after symptoms resolve in the last case."],["Which HAIs are most preventable?","CLABSI and CAUTI."]]},

{id:"w13-outbreak", title:"Outbreak Management & Epi Terms", who:"Dr. Alex Summers (MLHU)", y:2, mins:4,
big:"Know the words (endemic vs epidemic, isolation vs quarantine), the 10-step outbreak approach, why reportable diseases matter, and how to read an epi curve.",
los:["Define important epidemiologic terms in outbreak management","Describe an approach to outbreak management","Define a reportable disease and give examples","List components of an effective public-health infection control strategy"],
secs:[
{t:"Levels of disease", lo:[1], y:"H", h:`
<p class="why">You'll get a scenario and have to label it. The key is comparing the number of cases with what's <i>expected</i>.</p>
<table class="tbl"><tr><th>Term</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Sporadic</b></td><td>Occasional, irregular cases</td><td>Occasional <i>Salmonella</i></td></tr>
<tr><td><b>Endemic</b></td><td>Always present at the usual level, even if that level is high</td><td>Seasonal influenza; persistently high TB on a reserve</td></tr>
<tr><td><b>Epidemic / outbreak</b></td><td><span class="k">More cases than expected</span> (outbreak = smaller area)</td><td>SARS (2003); a ward norovirus cluster</td></tr>
<tr><td><b>Pandemic</b></td><td>Epidemic across countries or continents</td><td>COVID-19</td></tr></table>
`},
{t:"Time words & separation words", lo:[1], y:"H", h:`
<p><span class="k"><b>Isolation</b> separates people who are <b>sick</b>. <b>Quarantine</b> restricts people who were <b>exposed but are well</b></span>, until the incubation period passes.</p>
<p><span class="k"><b>Incubation period</b> = exposure → symptoms</span>. <b>Period of communicability</b> = the time someone can spread it (for COVID: 48 h before symptoms to 10 days after).</p>
`},
{t:"Epidemic curves", lo:[1,2], y:"H", h:`
<p class="why">Questions show a curve and ask which kind of outbreak it is. Look at the shape.</p>
<table class="tbl"><tr><th>Curve looks like</th><th>Means</th><th>Example</th></tr>
<tr><td>One sharp peak, all cases within one incubation period</td><td><span class="k">Point common source</span></td><td>Wedding buffet</td></tr>
<tr><td>Wide plateau</td><td>Continuous common source</td><td>Contaminated water supply</td></tr>
<tr><td>Irregular spikes</td><td>Intermittent common source</td><td><i>Legionella</i> from a cooling tower</td></tr>
<tr><td>Rising successive waves over several incubation periods</td><td><span class="k">Propagated</span> (person to person)</td><td>London hepatitis A outbreak 2018–19</td></tr></table>
`},
{t:"10 steps of outbreak management", lo:[2], y:"H", h:`
<p class="why">Know the order loosely, and know what a case definition and a line list are.</p>
<p class="flow">Verify the outbreak → confirm the diagnosis → assemble the team → define and find cases → describe by person, place, time → generate hypotheses → test them → control and prevent → communicate → debrief</p>
<ul><li><span class="k"><b>Case definition</b> = the clinical and lab criteria that make someone count as a case.</span></li>
<li><span class="k"><b>Line list</b> = running table of cases, updated daily.</span> It shows whether the outbreak is under control.</li></ul>
`},
{t:"Reporting & public-health control", lo:[3,4], y:"M", h:`
<p><span class="k">Diseases the <b>law requires</b> clinicians and labs to report to public health</span> (e.g. hepatitis A, measles, TB). Reporting allows contact tracing and gives the Medical Officer of Health legal authority to act.</p>

<p>Tools: isolation and quarantine, enhanced precautions, cleaning, prophylaxis for exposed people, vector control. Epidemics happen when the agent becomes more abundant or virulent, enters a new setting, spreads more easily, or the population becomes more susceptible.</p>
`},
{t:"Case study: Hepatitis A in London", lo:[2,4], y:"L", h:`
<p>Hep A spreads by the fecal-oral route. The 2018–19 London outbreak was propagated among people experiencing homelessness, people who use drugs and MSM. The response was vaccination, outreach and harm reduction. The vaccine is publicly funded for people who inject drugs, people with chronic liver disease, and MSM. Post-exposure: vaccine ± immunoglobulin.</p>
`}
],
rr:["Endemic = usual level. Epidemic/outbreak = above expected. Pandemic = multi-country.","Incubation = exposure → symptoms. Communicability = time you can transmit.","Isolation = separate the SICK. Quarantine = restrict the EXPOSED.","10 steps: verify, confirm, team, define/find cases, person-place-time, hypothesise, test, control, communicate, debrief.","Reportable disease = legally required report; enables contact tracing and triggers MOH authority.","Point source = one sharp peak within one incubation period. Propagated = person-to-person waves over >1 incubation period."],
cards:[["Endemic vs epidemic?","Endemic = constant/usual presence. Epidemic = increase above what is expected."],["Isolation vs quarantine?","Isolation separates sick people; quarantine restricts movement of exposed, well people."],["Incubation period definition?","Time from exposure to the first symptoms."],["Period of communicability (definition + SARS-CoV-2)?","Time a person can transmit; COVID: 48 h before symptoms to 10 days after."],["First 2 steps of outbreak management?","Verify the outbreak, confirm the diagnosis."],["What is a line list?","Daily-updated list of cases in an outbreak."],["What is a reportable disease?","A disease that legislation requires clinicians/labs/institutions to report to public health."],["Epi curve of a point common-source outbreak?","Single sharp peak, all cases within one incubation period."],["Epi curve of a propagated outbreak?","Successive waves over more than one incubation period (person-to-person)."],["Intermittent common-source example?","Legionella from a cooling tower."],["Hepatitis A transmission route?","Fecal-oral."],["Who gets publicly funded Hep A vaccine in Ontario?","IV drug users, chronic liver disease (incl. HBV/HCV), MSM."]]}
]},
{name:"3 · Diagnosis: the micro lab", lectures:[
{id:"w13-lab", title:"Utilizing the Microbiology Lab", who:"Dr. Fatimah AlMutawa", y:2, mins:4,
big:"The right specimen, collected before antibiotics, decides the result. Choose microscopy, culture, molecular or serology by what each can and can't tell you.",
los:["Understand the role of the micro lab in the healthcare system","Identify appropriate specimens for common suspected infections","Explain the role of microscopy","Explain how culture and antimicrobial susceptibility testing are used","Explain molecular testing and its advantages/disadvantages","Explain the principle of serologic testing"],
secs:[
{t:"Specimen rules & rejection criteria", lo:[2], y:"H", h:`
<p class="why">Most lab errors happen before the test is run: wrong label, poor specimen, or taken after antibiotics. Exams ask why a specimen was rejected.</p><div class="cmp"><div><h5>A good specimen</h5><ul><li>Comes from the <b>actual site</b> of infection</li><li>Is collected <span class="k">before antibiotics</span> (when that won't delay urgent treatment)</li><li>Has enough volume</li><li>Avoids normal flora: <span class="k">tissue or aspirate, not a superficial swab</span></li><li>Is labelled with <span class="k">2 patient identifiers</span></li></ul></div>
<div><h5>The lab rejects it if</h5><ul><li>Unlabelled or mislabelled</li><li>Too little volume</li><li>Wrong container or transport medium</li><li>Leaking</li><li>Delayed or stored wrongly</li></ul></div></div>
<table class="tbl"><tr><th>Suspect</th><th>Send</th></tr>
<tr><td>Bacteremia</td><td>2 sets of blood cultures</td></tr><tr><td>Meningitis</td><td>CSF (LP) + blood cultures</td></tr>
<tr><td>Pneumonia</td><td>Sputum (or BAL); NP swab for viruses</td></tr><tr><td>Diarrhea</td><td>Stool</td></tr>
<tr><td>UTI</td><td>Midstream or catheter urine</td></tr><tr><td>Deep wound or osteomyelitis</td><td>Tissue or bone</td></tr></table>
`},
{t:"Microscopy & stains", lo:[3], y:"M", h:`
<table class="tbl"><tr><th>Looking for</th><th>Stain</th></tr>
<tr><td>Bacteria; is the specimen good quality?</td><td><b>Gram</b> (positive = purple, negative = pink)</td></tr>
<tr><td>TB and other mycobacteria</td><td><span class="k">Acid-fast</span> (Ziehl-Neelsen: red rods)</td></tr>
<tr><td>Fungi</td><td>Calcofluor white / KOH</td></tr>
<tr><td>Malaria</td><td><span class="k">Thick and thin blood smears</span> (Giemsa)</td></tr></table>
`},
{t:"Culture vs PCR vs serology", lo:[3,4,5,6], y:"H", h:`
<p class="why">Pick the test by the question: what is it and what kills it (culture), is it there fast (PCR), has the patient met it (serology). Direct tests find the bug; serology finds the patient's antibodies.</p>
<table class="tbl"><tr><th></th><th>Culture</th><th>Serology</th><th>PCR</th></tr>
<tr><td>Detects</td><td>Living bug</td><td>Your antibodies</td><td>Bug DNA/RNA</td></tr>
<tr><td>Speed</td><td>Slow</td><td>Moderate</td><td>Fast</td></tr>
<tr><td>Susceptibility?</td><td><b>Yes</b></td><td>No</td><td>No</td></tr>
<tr><td>Main pitfall</td><td>Poor specimen</td><td>Timing</td><td>Only finds its target</td></tr></table>

<p><b>Direct</b> tests find the bug itself: microscopy, culture, PCR, antigen. <b>Indirect</b> tests find the patient's antibody response: <b>serology</b>.</p>
<p>Most bacteria grow by 24–48 h; ID by MALDI-TOF. <span class="k">Parasites can't be cultured</span>, and mycobacteria take weeks.</p>
<p class="small">Media types (selective, differential, enrichment) and incubation conditions: recognise only.</p>

<div class="cmp"><div><h5>Use PCR when</h5><ul><li>The bug is slow or hard to grow</li><li>You need it fast</li><li>Antibiotics already given (detects dead organisms)</li><li>You need a viral load</li></ul></div>
<div><h5>Limits</h5><ul><li>Only finds what it's designed to look for</li><li><span class="k"><b>No isolate, so no susceptibilities</b></span></li><li>A positive result can come from dead organisms</li></ul></div></div>
`},
{t:"Serology & antigen detection", lo:[6], y:"H", h:`<p>IgM rises first (acute); IgG comes later and stays (past infection or immunity). The full IgM/IgG table is in <i>Interpreting Micro Test Results</i>.</p>
<p>If you only have IgG: take <b>acute and convalescent sera</b> 2–4 weeks apart. A <span class="k">fourfold rise</span> = recent infection. Too early → false negative; cross-reacting antibodies → false positive.</p>
<p><span class="k"><b>Antigen tests</b> (ELISA, rapid antigen)</span> detect parts of the bug, e.g. malaria rapid antigen, <i>C. diff</i> GDH.</p>
`}
],
rr:["Collect from the infection site, enough volume, BEFORE antibiotics, labelled with 2 identifiers, delivered ASAP.","Rejected: unlabelled/mislabelled, too little, wrong medium/swab, wrong temp/time, leaking.","Direct = microscopy, culture, PCR, antigen. Indirect = serology.","Only culture gives susceptibility and proves a living organism.","PCR: fast, detects dead or unculturable organisms, quantifies — but only finds targeted organisms and gives no isolate.","Serology: fourfold rise between acute & convalescent sera; cross-reactions cause false positives."],
cards:[["Most important timing rule for culture specimens?","Collect before antibiotics are given."],["List 4 specimen rejection criteria.","Unlabelled/mislabelled, insufficient quantity, wrong transport medium/swab, leaking (also wrong temp/timing, wrong site)."],["Which test types are direct vs indirect?","Direct: microscopy, culture, molecular, antigen. Indirect: serology."],["Which method gives antimicrobial susceptibility?","Culture."],["2 advantages of PCR.","Detects non-viable/unculturable organisms; rapid; can quantify load."],["2 disadvantages of PCR.","Finds only targeted organisms; no isolate for susceptibility testing."],["What serologic change confirms acute infection?","Fourfold rise in titre between acute and convalescent sera (e.g. 1:8 → 1:32)."],["Stain for mycobacteria? For fungi? For malaria?","Acid-fast (ZN, auramine-rhodamine); calcofluor white/KOH; Wright-Giemsa."],["What is MALDI-TOF used for?","Rapid identification of cultured organisms by mass spectrometry."]]},

{id:"w13-interp", title:"Interpreting Micro Test Results", who:"Dr. Fatimah AlMutawa", y:3, mins:7,
big:"Every result is interpreted against normal flora and the clinical picture: is this a true pathogen, a contaminant, or a coloniser?",
los:["Interpret a Gram stain","Decide if blood culture isolates are true pathogens or probable contaminants","List common causes of meningitis by age group","List the most prevalent cause of CAP in adults and interpret respiratory cultures","Name organisms that colonise the urethra (normal flora)","Correlate symptoms with lab results to diagnose UTI","List common gastroenteritis organisms and how each is detected","Define susceptible, intermediate and resistant (AST)","Interpret PCR and serology"],
secs:[
{t:"Ground rules (and wounds)", lo:[1], y:"M", h:`
<p class="why">Don't treat normal flora. Before acting on a result, ask: was the specimen good, and does this organism belong at this site?</p>
<ul><li>Send <b>tissue or fluid, not a swab</b>, when you can. Collect <b>before antibiotics</b>.</li>
<li>Susceptibilities are only run on clinically significant isolates.</li>
<li>Usually flora (don't over-call): CoNS and diphtheroids on skin; viridans strep and <i>Candida</i> in sputum; <i>Lactobacillus</i> in the genital tract.</li></ul>

<p>Cellulitis and impetigo are <b>clinical diagnoses</b> (<i>S. aureus</i> ± GAS), so swabs usually aren't needed. If sampling, take tissue from the advancing margin. Superficial swabs of chronic wounds grow colonisers.</p>
`},
{t:"Gram stain: the extra clues", lo:[1], y:"H", h:`
<p>The full stain → bug table is in <i>Classifying Microbes</i>. This lecture adds three clues:</p>
<ul><li><span class="k"><b>Lancet-shaped Gram-positive pairs</b> = <i>S. pneumoniae</i></span></li><li><b>Budding yeast</b> = <i>Candida</i></li><li><b>Lots of squamous epithelial cells</b> = saliva, a poor specimen → the lab rejects it</li></ul>
`},
{t:"Blood cultures: pathogen or contaminant?", lo:[2], y:"H", h:`
<p class="why">Classic question: one bottle grows skin flora. Do you treat?</p><p>Collection: <span class="k">volume matters most</span>, take ≥2 sets from separate venipunctures, disinfect the skin, draw before antibiotics. Never send a catheter tip without a peripheral blood culture.</p>
<div class="cmp"><div><h5>Probably a CONTAMINANT</h5><ul><li><span class="k">Skin flora (CoNS, <i>Corynebacterium</i>, <i>Cutibacterium</i>, <i>Bacillus</i>) in only ONE of several sets</span></li><li>Patient doesn't look septic</li><li>Long time to positivity</li></ul></div>
<div><h5>Probably REAL</h5><ul><li><span class="k">Same organism in repeated sets</span></li><li>Organisms that are never contaminants: <i>S. aureus</i>, <i>E. coli</i> and other GN rods, <i>S. pneumoniae</i></li><li>Skin flora in several sets in a patient with a prosthetic valve, line or immunocompromise</li></ul></div></div>
`},
{t:"CSF & meningitis", lo:[3], y:"H", h:`
<p class="why">Two exam skills: read the CSF pattern, and name the likely bug for the patient's age.</p>
<table class="tbl"><tr><th></th><th>WBC</th><th>Cells</th><th>Glucose</th><th>Protein</th></tr>
<tr><td><b>Bacterial</b></td><td>Very high (1000s)</td><td><b>Neutrophils</b></td><td><b>Low</b></td><td><b>High</b></td></tr>
<tr><td>Viral</td><td>Moderate</td><td>Lymphocytes</td><td>Normal</td><td>Mildly ↑</td></tr>
<tr><td>TB / fungal</td><td>Moderate</td><td>Lymphocytes</td><td>Low</td><td>High</td></tr></table>
<table class="tbl"><tr><th>Patient</th><th>Likely bacteria</th></tr>
<tr><td>Newborn (&lt;1 month)</td><td><span class="k">GBS, <i>E. coli</i>, <i>Listeria</i></span></td></tr>
<tr><td>Child or adult</td><td><span class="k"><i>S. pneumoniae</i>, <i>N. meningitidis</i></span></td></tr>
<tr><td>&gt;50, or immunocompromised</td><td>Add <i>Listeria</i> (and GN rods)</td></tr>
<tr><td>After neurosurgery or head trauma</td><td><i>S. aureus</i>, CoNS, GN rods incl. <i>Pseudomonas</i></td></tr></table>
<p class="small">Send tube #2 or #3 for culture, plus blood cultures. Viral: enterovirus, HSV (PCR). Fungal: <i>Cryptococcus</i> (CSF antigen).</p>
`},
{t:"Respiratory: CAP, HAP & sputum", lo:[4], y:"M", h:`
<table class="tbl"><tr><th></th><th>Community-acquired (CAP)</th><th>Hospital-acquired (HAP)</th></tr>
<tr><td>Main bugs</td><td><span class="k"><i>S. pneumoniae</i> (#1)</span>, <i>H. influenzae</i>, <i>Moraxella</i>, atypicals (<i>Mycoplasma</i>, <i>Legionella</i>, <i>Chlamydia</i>), viruses</td><td><b>GN rods</b> (incl. <i>Pseudomonas</i>) and <i>S. aureus</i></td></tr>
<tr><td>Risk</td><td>Age, chronic lung/heart disease, recent flu, alcohol</td><td>ICU, ventilation, aspiration</td></tr></table>
<p><b>Sputum quality:</b> many squamous cells = saliva, so the lab rejects it. Neutrophils with few squamous cells = a good sample. <i>Candida</i> and viridans strep in sputum are flora.</p>
`},
{t:"Urine & UTI", lo:[5,6], y:"H", h:`
<p class="why">Most commonly tested: asymptomatic bacteriuria. Don't treat it unless the patient is in an exception group.</p>
<p><span class="k">Asymptomatic bacteriuria → NOT treated</span>, <b>except</b>: <span class="k">pregnancy</span>, before an invasive urologic procedure, children with reflux. This is common in elderly and catheterised patients.</p>
<p><b>Real uropathogens</b> (KEEPS): <i>Klebsiella</i>, <i>E. coli</i>, Enterococcus, <i>Proteus</i>, <span class="k"><i>S. saprophyticus</i></span> (the one CoNS that counts in urine).</p>
<p>Collect midstream or by catheter; <span class="k">never from the collection bag</span>. Always interpret with symptoms.</p>
`},
{t:"Gastroenteritis", lo:[7], y:"H", h:`
<p class="why">Most diarrhea needs no test and no antibiotics. Test when it's bloody, severe, prolonged, or follows antibiotics.</p>
<table class="tbl"><tr><th>Scenario</th><th>Do</th></tr>
<tr><td>Mild watery diarrhea, incl. traveller's</td><td>Supportive care (fluids)</td></tr>
<tr><td>Diarrhea after antibiotics or in hospital</td><td><i>C. difficile</i>: GDH antigen + toxin</td></tr>
<tr><td>Bloody or severe</td><td>Stool culture (<i>Salmonella</i>, <i>Shigella</i>, <i>Campylobacter</i>, <i>E. coli</i> O157)</td></tr>
<tr><td>Outbreak, vomiting</td><td>Viral PCR (norovirus)</td></tr>
<tr><td>Prolonged, travel</td><td>Ova and parasites (<i>Giardia</i>)</td></tr></table>
`},
{t:"Susceptibility: S, I, R", lo:[8], y:"H", h:`
<p><span class="k"><b>MIC</b> = the lowest drug concentration that stops growth</span>. <span class="k"><b>Breakpoint</b> = the MIC (or zone size) cut-off used to call the result S, I or R</span>.</p>
<table class="tbl"><tr><th>Result</th><th>What to do</th></tr>
<tr><td><b>Susceptible</b></td><td>Normal dosing works</td></tr>
<tr><td><b>Intermediate</b></td><td><span class="k">May work at higher doses or where the drug concentrates (e.g. urine)</span></td></tr>
<tr><td><b>Resistant</b></td><td>Don't use</td></tr></table>
<div class="mn">MIC: <b>lower = more susceptible</b>. Disk diffusion: <b>bigger zone = more susceptible</b>.</div>
`},
{t:"Serology & PCR interpretation", lo:[9], y:"H", h:`
<table class="tbl"><tr><th>IgM</th><th>IgG</th><th>Meaning</th></tr>
<tr><td>−</td><td>+</td><td><span class="k">Immune</span> (past infection or vaccine)</td></tr>
<tr><td>+</td><td>+</td><td>Acute or recent infection</td></tr>
<tr><td>+</td><td>−</td><td>Very early infection, or a false positive</td></tr></table>
<div class="mn"><b>IgM = "iMmediate"</b> · <b>IgG = "Gone / Got it"</b>.</div>
<p>A positive PCR shows DNA/RNA is present, not that the bug is alive or causing the illness.</p>
`}
],
rr:["Blood cultures: volume is most critical. Skin flora (CoNS, Bacillus, Corynebacterium, Cutibacterium) in 1 of several sets = likely contaminant; same organism in repeated sets = true pathogen.","Never send a catheter tip without a peripheral blood culture.","CSF tube #2 or #3 for culture. Bacterial: neutrophils 1000–5000, glucose <40, protein 100–500.","Meningitis <1 mo: GBS, E. coli, Listeria. 2–50 y: S. pneumoniae, N. meningitidis. >50 y: add Listeria + GNB.","Most common CAP cause in adults: S. pneumoniae. HAP: Gram-negatives. Sputum with many SECs = saliva → reject.","Uropathogens: GNB, S. aureus, S. saprophyticus, Enterococcus, large-colony β-hemolytic strep. CoNS (except saprophyticus), Lactobacillus, diphtheroids = flora.","Treat asymptomatic bacteriuria only in pregnancy, before urologic procedures, kids with VUR. Never culture from the bag.","GI: culture for Salmonella/Shigella/Campylobacter/Yersinia/E. coli O157; GDH+toxin for C. diff; PCR for noro/rota/adeno; O&P for Giardia/Crypto.","S = works at usual doses; I = works if concentrated at site or higher dose; R = won't work. Bigger zone/lower MIC = more susceptible.","IgM+ = acute. IgG+ IgM− = immune."],
cards:[["Most critical factor in blood culture collection?","Volume of blood collected."],["CoNS in 1 of 4 blood culture sets — interpretation?","Probable contaminant (skin flora in one of several sets)."],["4 skin organisms that are typical blood-culture contaminants?","CoNS, Bacillus (not anthracis), Corynebacterium, Cutibacterium (P. acnes)."],["Rule for catheter tips?","Never submit a catheter tip without an accompanying peripheral (venipuncture) blood culture."],["Which CSF tube goes for bacterial culture?","Tube #2 or #3, not #1."],["Classic bacterial meningitis CSF?","WBC 1000–5000 neutrophils, glucose <40 mg/dL, protein 100–500 mg/dL."],["Neonatal (<1 month) meningitis causes?","GBS, E. coli, Listeria monocytogenes."],["Meningitis causes ages 2–50?","S. pneumoniae, N. meningitidis."],["What organism is added to empiric thinking for meningitis >50 y?","Listeria monocytogenes (+ aerobic GNB)."],["Most prevalent cause of CAP in adults?","Streptococcus pneumoniae."],["Main HAP organisms?","Gram-negative bacilli (± S. aureus)."],["Sputum with many squamous epithelial cells means?","Saliva contamination → reject."],["Is Candida in sputum usually significant?","No — classified as a non-pathogen (flora) in sputum."],["Which CoNS is a uropathogen?","Staphylococcus saprophyticus."],["3 situations to treat asymptomatic bacteriuria?","Pregnancy, before invasive urologic procedure, children with vesicoureteral reflux."],["Where should you NEVER collect urine from?","The catheter collection bag."],["How is C. difficile detected?","GDH antigen + toxin test."],["How are norovirus/rotavirus detected?","Viral PCR."],["Best specimen for a skin/soft tissue infection?","Biopsy of the advancing margin."],["Define 'intermediate' susceptibility.","MIC near attainable levels; may work where the drug concentrates or with higher-than-normal doses."],["Hep A IgM −, IgG + means?","Immunity (past infection or vaccination)."]]}
]},
{name:"4 · Treatment", lectures:[
{id:"w13-abx", title:"Choosing Antibiotics Wisely", who:"Dr. Mahshid Mohammadi", y:3, mins:7,
big:"Is it bacterial? → start empiric therapy aimed at the likely bug → culture → de-escalate to the narrowest drug. Know each class by target, spectrum and signature toxicity.",
los:["Describe the principles of appropriate antibiotic selection and use","Recognise major antibiotic classes: mechanism, spectrum and important adverse effects","Explain common mechanisms of antimicrobial resistance","Apply antibiotic principles to common clinical scenarios","Explain how stewardship protects patients and the community"],
secs:[
{t:"The 4 principles", lo:[1], y:"H", h:`
<p class="why">Every antibiotic question follows this sequence: is it bacterial, what's the likely bug, what's the narrowest drug that covers it, and can you narrow it later?</p>
<ol class="steps"><li><b>Are antibiotics indicated?</b> Is this bacterial at all?</li><li><b>Pick the empiric drug</b> for the likely bug, the severity and the patient</li><li><b>Right dose, route and duration</b></li><li><b>Reassess:</b> check cultures, then <b>narrow or stop</b></li></ol>
<table class="tbl"><tr><th>Syndrome</th><th>Antibiotics?</th></tr>
<tr><td>Cold, flu, COVID, viral sore throat, bronchitis in a healthy adult</td><td><b>No</b></td></tr>
<tr><td>Strep throat (GAS)</td><td><b>Yes</b></td></tr>
<tr><td>Otitis media, sinusitis</td><td>Sometimes</td></tr></table>
`},
{t:"Choosing & timing", lo:[1,4], y:"H", h:`
<p class="why">Timing questions come as cases. The patient's stability decides whether you culture first or treat first.</p>
<table class="tbl"><tr><th>Situation</th><th>Example</th><th>Timing</th></tr>
<tr><td><b>Urgent</b></td><td>Septic shock, meningitis, febrile neutropenia</td><td><span class="k">Treat immediately</span>, at the same time as cultures</td></tr>
<tr><td><b>Subacute and stable</b></td><td>Osteomyelitis, discitis, subacute endocarditis</td><td><span class="k">Get cultures/biopsy first</span>, then treat</td></tr>
<tr><td><b>Mild, healthy patient</b></td><td>Probably viral infection</td><td>Hold off unless you're confident it's bacterial</td></tr></table>
<p>Also weigh: allergy, pregnancy (<span class="k"><b>β-lactams are safest</b></span>), kidney/liver function, whether the drug reaches the site (CSF, bone), interactions.</p>
`},
{t:"Empiric choices that get asked", lo:[4], y:"H", h:`
<p class="why">This table was bolded on last year's exam, and the QBank keeps testing it. Know the first-line drug for each row.</p>
<table class="tbl"><tr><th>Infection</th><th>Bugs to cover</th><th>Choose</th></tr>
<tr><td><b>Cellulitis, no MRSA risk</b></td><td>GAS, MSSA</td><td>Oral: <span class="k">cephalexin</span> or cloxacillin. IV: <span class="k">cefazolin</span></td></tr>
<tr><td><b>Skin infection with MRSA risk</b> (PWID, prior MRSA)</td><td>+ MRSA</td><td>Oral: TMP-SMX or doxycycline. IV: <span class="k">vancomycin</span></td></tr>
<tr><td><b>Cystitis</b></td><td>KEEPS (mostly <i>E. coli</i>)</td><td>Nitrofurantoin, TMP-SMX, amoxicillin if susceptible. Avoid ciprofloxacin when possible</td></tr>
<tr><td><b>Intra-abdominal</b></td><td>Gut GN rods + <b>anaerobes</b></td><td><span class="k">Ceftriaxone + metronidazole</span> (or pip-tazo)</td></tr>
<tr><td><b>CAP, admitted</b></td><td><i>S. pneumoniae</i>, <i>H. flu</i>, atypicals</td><td><span class="k">Ceftriaxone + azithromycin</span></td></tr>
<tr><td><b><i>C. difficile</i></b></td><td><i>C. diff</i></td><td><span class="k">Oral vancomycin</span></td></tr>
<tr><td><b>MRSA bacteremia</b></td><td>MRSA</td><td>IV vancomycin</td></tr></table>
`},
{t:"Classes by target", lo:[2], y:"H", h:`
<p class="why">Mechanism questions are one-liners: drug → target.</p>
<table class="tbl"><tr><th>Target</th><th>Drugs</th><th>One line</th></tr>
<tr><td><b>Cell wall</b></td><td>β-lactams; vancomycin</td><td>β-lactams <span class="k">bind PBPs</span> and block cross-linking. Vancomycin binds D-Ala-D-Ala.</td></tr>
<tr><td><b>Ribosome 30S</b></td><td>Aminoglycosides, tetracyclines (doxycycline)</td><td>"buy AT 30"</td></tr>
<tr><td><b>Ribosome 50S</b></td><td>Macrolides (azithromycin), clindamycin, linezolid</td><td>"CELL at 50"</td></tr>
<tr><td><b>DNA</b></td><td>Fluoroquinolones (cipro); metronidazole</td><td>FQ inhibit <span class="k">DNA gyrase</span>. Metronidazole damages DNA (anaerobes).</td></tr>
<tr><td><b>Folate</b></td><td>TMP-SMX</td><td>Blocks folate synthesis</td></tr></table>
`},
{t:"β-lactam spectrum ladder", lo:[2,4], y:"H", h:`
<p class="why">The QBank asks this backwards: "which drug does NOT cover X?" Learn the gaps.</p>
<table class="tbl"><tr><th>Drug</th><th>Covers</th><th>Gap to remember</th></tr>
<tr><td>Penicillin G</td><td>Strep (GAS, GBS, viridans), syphilis</td><td><span class="k">Not <i>S. aureus</i></span></td></tr>
<tr><td>Amoxicillin</td><td>Strep, Enterococcus, some GN</td><td>Not <i>Pseudomonas</i>, not most <i>S. aureus</i></td></tr>
<tr><td>Cloxacillin; cefazolin / cephalexin</td><td><b>MSSA</b> + strep</td><td>Not MRSA, not Enterococcus</td></tr>
<tr><td>Ceftriaxone</td><td><i>S. pneumoniae</i> + most GN</td><td><span class="k">Not <i>Pseudomonas</i>, not Enterococcus</span>, not anaerobes</td></tr>
<tr><td>Ceftazidime</td><td>GN <b>incl. <i>Pseudomonas</i></b></td><td>Weak on gram-positives</td></tr>
<tr><td>Amox-clavulanate</td><td>+ anaerobes</td><td>Not <i>Pseudomonas</i></td></tr>
<tr><td>Pip-tazo</td><td>Broad + <i>Pseudomonas</i> + anaerobes</td><td>Not MRSA</td></tr>
<tr><td>Meropenem</td><td><b>Broadest</b>: + <i>Pseudomonas</i> + anaerobes</td><td>Not MRSA. <b>Reserve</b> for serious or resistant infections</td></tr></table>
<p class="small">Ertapenem lacks <i>Pseudomonas</i>; aztreonam is GN-only. Neither is a priority.</p>
`},
{t:"Spectrum, de-escalation & combinations", lo:[1,5], y:"H", h:`
<ul><li>Start <b>broad</b> when the patient is sick and the bug is unknown, then <b>de-escalate</b> to the narrowest drug once cultures are back (e.g. MSSA → cefazolin/cloxacillin).</li>
<li><span class="k"><b>Bactericidal</b> drugs kill (β-lactams, aminoglycosides, FQs)</span>. <span class="k"><b>Bacteriostatic</b> drugs stop growth (macrolides, clindamycin, tetracyclines)</span>.</li>
<li>Combinations prevent resistance or widen coverage. Example: TB is treated with RIPE (rifampin, isoniazid, pyrazinamide, ethambutol).</li>
<li>Overuse → resistance, side effects, <span class="k"><i>C. difficile</i></span>.</li></ul>
`},
{t:"Resistance", lo:[3], y:"H", h:`
<p class="why">Expect matching questions: organism ↔ mechanism.</p>
<table class="tbl"><tr><th>Organism</th><th>Mechanism</th><th>Consequence</th></tr>
<tr><td><b>MRSA</b></td><td><span class="k"><i>mecA</i> → altered PBP2a</span></td><td>Cloxacillin/cefazolin fail → vancomycin</td></tr>
<tr><td><b>ESBL</b> <i>E. coli</i>, <i>Klebsiella</i></td><td><span class="k">Plasmid β-lactamase</span> that destroys ceftriaxone</td><td>Use a carbapenem</td></tr>
<tr><td><b>VRE</b></td><td><span class="k">D-Ala-D-Ala → D-Ala-D-Lac</span></td><td>Vancomycin can't bind</td></tr>
<tr><td><b><i>Pseudomonas</i></b></td><td><span class="k">Porin loss, efflux pumps</span></td><td>Intrinsically resistant to many drugs</td></tr>
<tr><td><i>S. pneumoniae</i></td><td>Mutated PBP (PBP2x)</td><td>Penicillin resistance</td></tr>
<tr><td>CPE</td><td>Carbapenemase</td><td>Very few options left</td></tr></table>
<p class="small">GAS has never become penicillin-resistant, so its susceptibility isn't tested. Resistance genes on plasmids spread between bacteria.</p>
`},
{t:"Adverse effects (signature toxicities)", lo:[2], y:"H", h:`
<table class="tbl"><tr><th>Drug</th><th>Signature toxicity</th></tr>
<tr><td><b>Aminoglycosides</b> (gentamicin, tobramycin)</td><td><span class="k">Nephrotoxicity + ototoxicity</span></td></tr>
<tr><td><b>Vancomycin</b></td><td>Nephrotoxicity</td></tr>
<tr><td><b>Fluoroquinolones</b></td><td><span class="k">Tendon rupture</span>, QT prolongation, CNS effects, <i>C. diff</i>. "Avoid if other options exist"</td></tr>
<tr><td><b>Clindamycin</b></td><td><i>C. difficile</i>. Avoid if other options exist</td></tr>
<tr><td>TMP-SMX</td><td>Hyperkalemia, rash/SJS, ↑ creatinine</td></tr>
<tr><td>β-lactams</td><td>Allergy, interstitial nephritis, seizures at high levels</td></tr>
<tr><td>Any antibiotic</td><td><i>C. difficile</i>, allergy</td></tr></table>
`}
],
rr:["No antibiotics for colds, flu, COVID, viral pharyngitis, most bronchitis. Yes for strep pharyngitis.","Sick + unknown bug → broad empiric now. Stable subacute (osteo, discitis, subacute IE) → culture first.","De-escalate to the narrowest effective drug once cultures return.","β-lactams bind PBPs → block cross-linking. Doxy/aminoglycosides 30S; macrolides/clinda 50S; FQ DNA gyrase; TMP-SMX folate; metronidazole DNA damage.","Anti-Pseudomonal: pip-tazo, ceftazidime, mero/imipenem, aztreonam. NOT ceftriaxone, NOT ertapenem.","Cloxacillin/cefazolin = MSSA. Aztreonam = aerobic GN only.","ESBL (E. coli/Klebsiella) destroys 3rd-gen cephalosporins; plasmid-borne. MRSA = altered PBP.","Aminoglycoside = nephro + ototoxic. FQ = tendon, QT, CNS. TMP-SMX = SJS, ↑K. β-lactam = AIN, seizures."],
cards:[["4 principles of anti-infective therapy?","Confirm indication; choose empiric drug; right dose/route/duration; reassess & de-escalate."],["When should cultures be taken before antibiotics in a stable patient?","Subacute infections — osteomyelitis, discitis, subacute endocarditis."],["What is de-escalation?","Switching to the narrowest effective antibiotic once culture/susceptibility results return."],["Mechanism of β-lactams?","Bind penicillin-binding proteins → inhibit transpeptidase → prevent peptidoglycan cross-linking."],["Mechanism of doxycycline?","Binds 30S ribosomal subunit, blocking aminoacyl-tRNA attachment."],["Which classes bind the 50S subunit?","Macrolides and clindamycin."],["Fluoroquinolone target?","DNA gyrase (DNA synthesis)."],["Drug for MSSA (narrow)?","Cloxacillin (or cefazolin)."],["Does ceftriaxone cover Pseudomonas?","No. Ceftazidime does."],["Does ertapenem cover Pseudomonas?","No (meropenem/imipenem do)."],["Aztreonam spectrum?","Aerobic Gram-negatives only (incl. some Pseudomonas); no GP or anaerobes."],["4 antipseudomonal β-lactam options?","Piperacillin-tazobactam, ceftazidime, meropenem/imipenem, aztreonam."],["What is ESBL and which bugs?","Plasmid-encoded β-lactamases (mainly E. coli, Klebsiella) inactivating 3rd-gen cephalosporins."],["Aminoglycoside toxicities?","Nephrotoxicity and ototoxicity."],["Fluoroquinolone toxicities?","Tendinopathy/rupture, QT prolongation, CNS effects."],["TMP-SMX toxicities?","Rash, SJS, hyperkalemia, ↑ creatinine."],["β-lactam toxicities?","Rash/allergy, interstitial nephritis, neutropenia, seizures at high levels."],["Standard initial 4-drug TB regimen?","Isoniazid, rifampin, pyrazinamide, ethambutol."]]},

{id:"w13-afav", title:"Antifungals & Antivirals", who:"Dr. Mahshid Mohammadi", y:3, mins:3,
big:"Antifungals hit what humans lack: ergosterol (azoles, polyenes, terbinafine) and β-glucan (echinocandins). Antivirals hit viral enzymes: DNA polymerase (acyclovir) and neuraminidase (oseltamivir).",
los:["Describe the targets of antifungal and antiviral therapy","Recognise common agents and their main clinical uses","Explain mechanisms and important adverse effects","Relate fungal and viral biology to drug targets","Apply principles to common cases"],
secs:[
{t:"Antifungals: target, use, toxicity", lo:[1,2,3,4,5], y:"H", h:`
<p class="why">Fungi have ergosterol (not cholesterol) in their membrane and β-glucan in their wall. Every antifungal hits one of these.</p>
<table class="tbl"><tr><th>Drug</th><th>Target</th><th>Use it for</th><th>Watch for</th></tr>
<tr><td><b>Fluconazole</b> (azole)</td><td>Blocks ergosterol synthesis</td><td><i>Candida</i> (thrush, vaginal)</td><td><span class="k">CYP450 interactions: ↑ warfarin → bleeding</span>; liver</td></tr>
<tr><td><b>Terbinafine</b></td><td>Blocks ergosterol synthesis earlier (squalene epoxidase)</td><td>Dermatophytes: skin and nails</td><td>Liver</td></tr>
<tr><td><b>Amphotericin B</b></td><td>Binds ergosterol → holes in the membrane</td><td>Severe invasive infection (cryptococcal meningitis)</td><td><span class="k">Nephrotoxic</span> ("ampho-terrible")</td></tr>
<tr><td><b>Micafungin</b> (echinocandin)</td><td>Blocks β-glucan wall synthesis</td><td>Invasive <i>Candida</i>, candidemia</td><td><span class="k">Can't reach the eye, brain or urine</span></td></tr></table>
`},
{t:"Antivirals", lo:[2,3,4,5], y:"H", h:`
<table class="tbl"><tr><th>Virus</th><th>Drug</th><th>Key fact</th></tr>
<tr><td><b>HSV, VZV</b></td><td>Acyclovir; valacyclovir</td><td>Guanosine analogue → <span class="k">inhibits viral DNA polymerase</span>. IV acyclovir → <span class="k">nephrotoxicity</span> (hydrate). <span class="k">Valacyclovir = prodrug with better oral absorption</span></td></tr>
<tr><td><b>CMV</b></td><td>Ganciclovir (IV); valganciclovir (oral)</td><td><span class="k">Valganciclovir = oral option for CMV</span>. Foscarnet if resistant (nephrotoxic)</td></tr>
<tr><td><b>Influenza</b></td><td><span class="k">Oseltamivir</span> (or zanamivir); baloxavir</td><td>Neuraminidase inhibitors stop virions from <b>budding/release</b>. Start early</td></tr></table>
<p class="small">HIV drugs map onto the replication cycle (fusion, RT, integrase, protease). Covered later.</p>
`}
],
rr:["Azoles (fluconazole) block ergosterol synthesis → hepatotoxic, many interactions; used for Candida/thrush.","Amphotericin B binds ergosterol → nephrotoxic; for severe invasive fungal infection.","Echinocandins (micafungin) block β-D-glucan synthesis → invasive Candida; well tolerated.","Terbinafine → dermatophytes (skin/nails), hepatotoxic. Flucytosine → marrow suppression.","Acyclovir/valacyclovir: HSV/VZV, inhibit viral DNA polymerase; acyclovir nephrotoxic; valacyclovir = oral prodrug.","Oseltamivir: influenza A/B neuraminidase inhibitor; start early; N/V."],
cards:[["Fluconazole target?","Fungal ergosterol synthesis."],["Amphotericin B mechanism + key toxicity?","Binds ergosterol; nephrotoxicity."],["Echinocandin target? Example?","β-D-glucan synthesis (cell wall); micafungin."],["Terbinafine is used for?","Dermatophyte skin and nail infections (hepatotoxic)."],["Flucytosine key adverse effect?","Bone marrow suppression."],["Acyclovir mechanism?","Inhibits viral DNA polymerase (activated preferentially in infected cells)."],["Why use valacyclovir over acyclovir orally?","Prodrug with better oral bioavailability → less frequent dosing."],["Acyclovir key toxicity?","Nephrotoxicity (especially IV/high exposure)."],["Oseltamivir mechanism?","Neuraminidase inhibitor — prevents release of new influenza virions."],["When is oseltamivir most beneficial?","When started early."]]}
]}
]});

/* ============ WEEK 14 — INFLAMMATION, FEVER, SEPSIS & THE HOST ============ */
B4.weeks.push({
n:14, title:"Inflammation, Fever, Sepsis & the Host",
blurb:"How the body responds (inflammation, fever), when it goes wrong (sepsis, immunodeficiency), and how to describe what you see on skin.",
groups:[
{name:"1 · Inflammation", lectures:[
{id:"w14-acute", title:"Pathology of Acute Inflammation", who:"Dr. Joanna Walsh", y:2, mins:3,
big:"Acute inflammation = neutrophils + edema + vasodilation. Name the pattern: purulent, fibrinous, serous, or ulcer.",
los:["Describe the macroscopic and microscopic features of acute inflammation","List the pathologic types of acute inflammation and give clinical examples of each"],
secs:[
{t:"Cardinal signs & why they happen", lo:[1], y:"H", h:`
<p class="why">You should be able to explain each sign from the vessel changes. Exams ask for the cause of a sign, not just its name.</p>
<table class="tbl"><tr><th>Sign</th><th>Why it happens</th></tr>
<tr><td><b>Redness</b> (rubor)</td><td>Vasodilation → more blood flow</td></tr>
<tr><td><b>Heat</b> (calor)</td><td>Warm core blood reaching the skin</td></tr>
<tr><td><b>Swelling</b> (tumor)</td><td>Leaky vessels → fluid in tissue (edema)</td></tr>
<tr><td><b>Pain</b> (dolor)</td><td>Mediators (prostaglandins, bradykinin) stimulate nerve endings</td></tr>
<tr><td><b>Loss of function</b></td><td>Pain and swelling stop the part working</td></tr></table>

<p><b>What you see.</b> To the eye: swelling, redness, pus. Under the microscope: <span class="k">neutrophils</span> (multilobed nuclei), neutrophils lining vessel walls (margination), and edema. Neutrophils = <b>acute</b>.</p>
`},
{t:"The 4 pathologic types", lo:[1,2], y:"H", h:`
<p class="why">Exams give an example and ask for the type. Learn one example per row.</p>
<table class="tbl"><tr><th>Type</th><th>What you see</th><th>Example to remember</th></tr>
<tr><td><b>Purulent (suppurative)</b></td><td>Pus = neutrophils from pyogenic bacteria (<i>Staph</i>). Walled-off pus = <b>abscess</b></td><td><span class="k">Acute appendicitis</span>; skin abscess</td></tr>
<tr><td><b>Fibrinous</b></td><td>Very leaky vessels → fibrin coats a serosal surface</td><td><span class="k">Pericarditis after MI</span>; uremia; lupus</td></tr>
<tr><td><b>Serous</b></td><td>Watery, cell-poor fluid</td><td><span class="k">Blister, pleural effusion, ascites</span></td></tr>
<tr><td><b>Ulcer</b></td><td>A hole through skin or mucosa</td><td>Peptic ulcer, diabetic foot ulcer</td></tr></table>
<div class="warn"><b>Why an abscess needs draining:</b> <span class="k">its centre has no blood supply, so antibiotics can't get in → incision and drainage</span>.</div>

<div class="case">26 F: periumbilical pain moving to the RLQ, rebound tenderness, WBC 15 → appendectomy. Pathology = acute <b>purulent</b> inflammation.</div>
`}
],
rr:["Rubor = vasodilation; calor = warm core blood; dolor = mediators on nerves; tumor = edema; functio laesa = loss of function.","Microscopic hallmark = neutrophils (multilobed nuclei) + margination + edema.","Purulent = pus, pyogenic bacteria, liquefactive necrosis, abscess (appendicitis).","Fibrinous = fibrin from big permeability ↑ (post-MI pericarditis, uremia, SLE).","Serous = cell-poor fluid (blister, effusion, ascites). Ulcer = mucosal defect (peptic, IBD, diabetic).","Abscess → incision & drainage (antibiotics can't penetrate)."],
cards:[["Cause of rubor?","Vasodilation and increased blood flow."],["Cause of tumor (swelling)?","Fluid accumulation (edema) in tissue."],["Microscopic hallmark cell of acute inflammation?","Neutrophil (multilobed nucleus)."],["Purulent inflammation is caused by? Causes which necrosis?","Pyogenic bacteria (e.g. Staph); liquefactive necrosis."],["Why are abscesses treated with incision & drainage?","Walled off with avascular necrotic centre → antibiotics can't reach."],["Fibrinous inflammation — mechanism + example?","Marked ↑ permeability lets fibrinogen leak → fibrin; pericarditis after MI (Dressler)."],["Serous inflammation examples?","Skin blister, pleural effusion, ascites."],["Ulcer vs erosion?","Ulcer = defect through the mucosa/epidermis; erosion = superficial loss only."]]},

{id:"w14-chronic", title:"Pathology of Chronic Inflammation", who:"Dr. Joanna Walsh", y:3, mins:3,
big:"Chronic = weeks–months with macrophages, lymphocytes, plasma cells (± eosinophils) and repair. Granuloma = activated macrophages walled by T cells — think TB first.",
los:["Identify potential causes of chronic inflammation","Describe the pathology of granuloma formation","Create a differential for granulomas on a pathology report","List the major inflammatory cells of chronic inflammation"],
secs:[
{t:"Definition & causes", lo:[1], y:"H", h:`
<p>Inflammation lasting <b>weeks to months</b>, with tissue damage and repair happening at the same time. Causes: <span class="k">a persistent infection (<b>TB</b>)</span>, autoimmune or allergic disease (RA, asthma, IBD), or <span class="k">chronic toxins (silica, atherosclerosis)</span>.</p>
`},
{t:"Chronic inflammatory cells", lo:[4], y:"H", h:`
<p class="why">Name the cell type and you know whether the inflammation is acute, chronic or allergic.</p>
<table class="tbl"><tr><th>Cell</th><th>Means</th><th>How to spot it</th></tr>
<tr><td><b>Macrophages</b></td><td><span class="k">Main cell of chronic inflammation</span></td><td>—</td></tr>
<tr><td><b>Lymphocytes</b></td><td>Chronic and immune-driven</td><td>Small, mostly nucleus</td></tr>
<tr><td><b>Plasma cells</b></td><td>Antibody-making B cells</td><td><span class="k">Off-centre "clock-face" nucleus</span></td></tr>
<tr><td><b>Eosinophils</b></td><td><span class="k">Allergy and parasites</span></td><td>Bright red granules, two-lobed nucleus</td></tr>
<tr><td>Neutrophils</td><td>Acute (not typical of chronic)</td><td>Multilobed nucleus</td></tr></table>
`},
{t:"Granulomas", lo:[2,3], y:"H", h:`
<p class="why">Exams ask what a granuloma is made of and what it's for.</p>
<ul><li><b>Structure:</b> <span class="k">activated macrophages (epithelioid histiocytes)</span>, often fused into <span class="k"><b>Langhans giant cells</b></span>, surrounded by a <span class="k">rim of T lymphocytes</span>.</li>
<li><b>Purpose:</b> to <b>wall off</b> something the body can't clear (TB, foreign material).</li>
<li><b>Caseating</b> (cheesy necrotic centre) = <span class="k">classic for TB</span>.</li></ul>

<p><b>Differential.</b> Infectious: <b>TB</b>, fungal (histoplasmosis), cat-scratch disease. Non-infectious: <b>sarcoidosis</b>, <b>Crohn's</b>, foreign body, vasculitis.</p>
<div class="warn"><span class="k">Rule out TB before starting immunosuppression</span> for a granulomatous disease (e.g. before anti-TNF therapy).</div>
`},
{t:"Case: nasal polyps (allergic chronic inflammation)", lo:[1,4], y:"M", h:`
<div class="case">28 M with long-standing allergic rhinitis (type I) develops nasal polyps.</div>
<p>Histology: pale, swollen (edematous) stroma with <b>lots of eosinophils</b> and plasma cells.</p>
`}
],
rr:["Chronic = weeks–months + repair. Causes: persistent infection (TB), hypersensitivity (RA, asthma, IBD), toxins (silicosis, atherosclerosis).","Cells: macrophages (dominant), lymphocytes, plasma cells (clock-face), eosinophils (allergy/parasites). Not neutrophils.","Granuloma = epithelioid macrophages ± Langhans giant cells + rim of T cells.","Caseating = TB classic.","Granuloma DDx: TB, fungal, cat-scratch | sarcoid, vasculitis, Crohn's, foreign body, malignancy.","Exclude TB before immunosuppression."],
cards:[["Dominant cell of chronic inflammation?","Macrophage."],["What is an epithelioid histiocyte?","Activated macrophage with abundant cytoplasm resembling an epithelial cell."],["What are Langhans giant cells?","Multinucleate giant cells formed by fused macrophages in granulomas."],["What surrounds the macrophages in a granuloma?","A rim of T lymphocytes."],["Caseating granuloma classically = ?","Tuberculosis."],["Infectious causes of granulomas?","Mycobacteria (TB), fungi (histoplasmosis), bacteria (cat-scratch)."],["Non-infectious causes of granulomas?","Sarcoidosis, vasculitis, Crohn's, foreign body, malignancy."],["What must you exclude before immunosuppressing a granulomatous disease?","Tuberculosis."],["How do you recognise a plasma cell?","Eccentric 'clock-face' nucleus."],["Eosinophils are seen in…? Key granule protein?","Allergy and parasitic infection; major basic protein."]]}
]},
{name:"2 · Fever", lectures:[
{id:"w14-thermo", title:"Thermoregulation", who:"Physiology module", y:2, mins:3,
big:"Set point (37 °C) → thermoreceptors → hypothalamus → effectors (vessels, muscle, brown fat, sweat glands) — a classic negative-feedback loop.",
los:["List the organs and tissues involved in thermal regulation","Explain the role of skin, skeletal muscle, blood flow, adipose tissue and lungs in heat production and loss","Summarise the homeostatic responses to temperature changes"],
secs:[
{t:"The feedback loop", lo:[1,3], y:"H", h:`
<p class="why">Mostly here as background: fever is this same loop with the set point moved up.</p>
<p>A negative-feedback loop. <span class="k"><b>Thermoreceptors</b> (skin, spinal cord, viscera, brain)</span> report the temperature to the <b>hypothalamus</b>, which compares it with the set point (~37 °C) and drives the <b>effectors</b> to correct it: blood vessels, muscle (shivering), brown fat and sweat glands.</p>
<p class="small">Feed-forward (acting before the temperature changes) and behaviour (clothes, shade) also help.</p>

<p>Core temperature ~<span class="k"><b>37 °C</b> (normal range 35.5–37.7)</span>. It varies between people and across the day.</p>
`},
{t:"Heat production vs heat loss", lo:[2], y:"M", h:`
<table class="tbl"><tr><th>Too cold → keep and make heat</th><th>Too hot → lose heat</th></tr>
<tr><td>Vasoconstriction, shivering, brown-fat (non-shivering) thermogenesis, seek warmth</td><td>Vasodilation, sweating (evaporation), radiation, conduction, convection, seek cool</td></tr></table>
`}
],
rr:["Core 37 °C (35.5–37.7). Hypothalamus integrates; thermoreceptors sense (skin, cord, viscera, brain); feed-forward acts before the temperature changes.","Make heat: metabolism, exercise, shivering, brown fat. Lose heat: radiation, conduction, convection, evaporation.","Cold → vasoconstrict + shiver. Hot → vasodilate + sweat."],
cards:[["Thermoregulatory integrating centre?","Hypothalamus (preoptic area)."],["Name the 4 effectors of thermoregulation.","Blood vessels, skeletal muscle, brown adipose tissue, sweat glands."],["Two ways muscle generates heat?","Exercise and shivering."],["What is non-shivering thermogenesis?","Heat generated by brown adipose tissue."],["4 routes of heat loss?","Radiation, conduction, convection, evaporation."],["Normal core temperature range?","35.5–37.7 °C (core ~37 °C)."]]},

{id:"w14-fever", title:"Fever & Hyperthermia: Approach", who:"Dr. Mahshid Mohammadi", y:3, mins:4,
big:"Fever = raised hypothalamic set point (PGE₂); hyperthermia = set point unchanged but heat overwhelms loss. Approach every febrile patient: safety → stable? (sepsis screen) → focused history/exam → targeted tests → treat.",
los:["Differentiate fever from hyperthermia by mechanism","Describe the pathophysiology of fever and how antipyretics work","Identify infectious and non-infectious causes of fever, incl. factitious","Apply a systematic approach: history, exposures, exam, sepsis screen, investigations, initial management","Recognise red flags/life-threatening causes (sepsis, meningitis) needing urgent action","Apply these to cases to build a differential"],
secs:[
{t:"Fever vs hyperthermia", lo:[1], y:"H", h:`
<p class="why">Commonly tested because it changes management: antipyretics treat fever, but you have to cool someone with hyperthermia.</p>
<table class="tbl"><tr><th></th><th>Fever</th><th>Hyperthermia</th></tr>
<tr><td>Set point</td><td><span class="k">Raised</span> (by PGE₂)</td><td><span class="k">Unchanged</span>: heat gain outpaces heat loss</td></tr>
<tr><td>Causes</td><td>Infection, inflammation, cancer, drugs</td><td>Heat stroke, exertion, some drugs</td></tr>
<tr><td>Antipyretics</td><td><b>Work</b></td><td><b>Don't work</b> → cool the patient</td></tr></table>
<p>Fever ≈ <b>≥38 °C</b>. The number alone can't tell fever from hyperthermia; the history does. <span class="k">Older adults may have a serious infection with little or no fever.</span></p>
`},
{t:"Why fever happens & how antipyretics work", lo:[2], y:"H", h:`
<p class="why">PGE₂ is the direct mediator, which is why COX inhibitors bring fever down.</p>
<p class="flow">Infection or inflammation → cytokines (<span class="k"><b>IL-1, IL-6, TNF</b></span>) → COX-2 makes <span class="k">PGE₂</span> in the hypothalamus → set point rises → vasoconstriction + shivering → fever</p>
<div class="mn">PGE₂ is the <b>direct</b> mediator, which is why COX inhibitors bring fever down.</div>

<table class="tbl"><tr><th>Drug</th><th>How</th><th>Main risk</th></tr>
<tr><td><b>Acetaminophen</b></td><td>↓ prostaglandins in the brain</td><td>Liver toxicity in overdose</td></tr>
<tr><td><b>Ibuprofen</b> (NSAID)</td><td>Blocks COX → ↓ PGE₂ (also anti-inflammatory)</td><td>GI irritation, bleeding</td></tr></table>
<p>Treat for <b>comfort</b>, and always look for the cause. Don't routinely alternate drugs (dosing errors). Steroids aren't used for fever.</p>
`},
{t:"Causes & differential by pattern", lo:[3,6], y:"H", h:`
<p><span class="k">Infection (most common)</span>, inflammatory disease (SLE), malignancy (lymphoma), drugs, heat stroke, and factitious (made-up) fever.</p>

<div class="warn"><b>Fever + rash emergencies:</b> <span class="k">meningococcemia, necrotising fasciitis, toxic shock syndrome, endocarditis</span> (also RMSF). These can't wait.</div>
<table class="tbl"><tr><th>Fever +</th><th>Think</th></tr>
<tr><td>Travel</td><td><b>Malaria</b> first, then dengue, typhoid</td></tr>
<tr><td>Line, catheter or prosthesis</td><td>Line infection, CAUTI, prosthetic joint infection, endocarditis</td></tr>
<tr><td>Immunocompromised</td><td>Neutropenic fever, CMV, PJP, <i>Candida</i></td></tr>
<tr><td>No source for weeks (FUO)</td><td>Hidden infection, lymphoma/leukemia, connective tissue disease</td></tr></table>
`},
{t:"Systematic approach", lo:[4,5], y:"H", h:`
<p class="why">Questions ask what to do <i>first</i>. Work through the steps in this order.</p>
<ol class="steps">
<li><span class="k"><b>Safety:</b> PPE for the likely pathogen; ABCs</span></li>
<li><b>Stable?</b> Full vitals + <span class="k">qSOFA (RR &gt;22, SBP &lt;100, altered mentation)</span>. If unstable: fluids, lactate, cultures, antibiotics</li>
<li><b>History:</b> localising symptoms; host factors (immunocompromise, splenectomy, devices/lines); <b>exposures</b> (travel → malaria, sex, work, animals, sick contacts); <b>MRSA risks</b> (prior MRSA, PWID, recent hospitalisation, dialysis)</li>
<li><b>Exam head to toe:</b> skin (rash, <b>petechiae</b>), meningism, murmur, lungs, abdomen, joints, line sites</li>
<li><b>Tests:</b> CBC, creatinine, LFTs, CRP, lactate, <span class="k">2 sets of blood cultures</span>, urinalysis + culture, CXR if respiratory</li>
<li><b>Targeted:</b> LP if altered mentation or meningism; imaging for a focus</li>
<li><b>Treat:</b> if septic, fluids + empiric antibiotics after cultures; narrow once a source is found</li></ol>
`},
{t:"Red flag case: meningitis", lo:[5,6], y:"H", h:`
<div class="case">13 M, a week of fever and frontal headache, not better on amoxicillin for "sinusitis". T 38.4 °C, <b>positive jolt sign</b>.</div>
<p>Suspect <b>meningitis</b> → LP (CT first if indicated), blood cultures, and <b>start empiric meningitis antibiotics without delay</b>.</p>
`}
],
rr:["Fever = ↑ set point via IL-1/IL-6/TNF → COX-2 → PGE₂. PGE₂ is the direct mediator.","Hyperthermia = set point unchanged; antipyretics don't work → cool.","Acetaminophen: hepatotoxic in overdose. NSAIDs: GI bleed. Don't routinely alternate. Sponge only after meds.","Causes: infection, inflammatory/malignant, drugs (bleomycin, interferon), heat stroke, ↓ dissipation, factitious.","Approach: safety/PPE → ABCs → qSOFA (RR >22, SBP <100, ↓LOC) → history/exposures → exam → CBC, Cr, LFT, CRP, lactate, BC×2, UA/UC, CXR → LP if meningismus/↓LOC.","Septic → fluids + empiric antibiotics after cultures.","Older adults can be seriously infected without a high temperature."],
cards:[["Mediator that directly raises the hypothalamic set point?","Prostaglandin E₂ (PGE₂)."],["Pyrogenic cytokines upstream of PGE₂?","IL-1, IL-6, TNF."],["Fever vs hyperthermia mechanism?","Fever: ↑ set point (PGE₂). Hyperthermia: set point unchanged, heat gain > heat loss."],["Do antipyretics help hyperthermia?","No — cooling is needed."],["How do NSAIDs lower fever?","Inhibit COX → ↓ PGE₂."],["Acetaminophen key toxicity?","Hepatotoxicity in overdose."],["qSOFA criteria (per slides)?","RR >22, SBP <100, altered mental status."],["Basic fever investigations?","CBC, Cr, LFTs, CRP/ESR, lactate, blood cultures ×2, UA + culture, CXR if respiratory."],["Indication for LP in a febrile patient?","Altered level of consciousness or meningismus."],["Drugs that cause fever (slide examples)?","Bleomycin, interferon."],["Fever + travel: top diagnosis not to miss?","Malaria (also dengue, typhoid)."],["Initial management of septic febrile patient?","IV fluids + empiric antibiotics after cultures."]]},

{id:"w14-peds", title:"Paediatric Fever", who:"Dr. Natalie Sirizzotti", y:3, mins:5,
big:"Kids are not little adults: safety check, age-based vitals, a history that includes birth and vaccines, and a low threshold for a full septic work-up in infants (think LEG: Listeria, E. coli, GBS).",
los:["Perform a safety assessment for myself and the patient","Perform an appropriate history and physical for a child with fever","Formulate a differential diagnosis for a child with fever","Select appropriate investigations for a child with fever"],
secs:[
{t:"Fever basics & the safety check", lo:[1,2], y:"H", h:`
<ul><li>Fever = <span class="k">≥38.0 °C</span>. It's a symptom, not a diagnosis. Rectal is the gold standard, so ask parents how they measured it.</li>
<li><span class="k">Antipyretics only if the child is uncomfortable</span>. They don't prevent febrile seizures.</li></ul>
<div class="warn"><b>Worry if:</b> looks septic · <b>young infant</b> · neutropenic or immunocompromised · <b>fever ≥5 days</b> (think Kawasaki).</div>

<ol class="steps"><li><b>Safe for staff?</b> PPE for measles, varicella, TB, COVID.</li><li><b>Stable?</b> Use age-specific vitals. If septic → cultures, antibiotics, fluids now.</li></ol>
`},
{t:"History & exam", lo:[2], y:"H", h:`
<p class="why">The history points to a source. In infants, the birth history raises or lowers the risk of GBS.</p>
<ul><li><b>Fever:</b> how high, how measured, how long, responds to antipyretics?</li>
<li><b>Localising symptoms:</b> cough, ear tugging, vomiting/diarrhea, rash, limp, neck stiffness.</li>
<li><span class="k"><b>Exposures:</b> daycare, travel, animals, unpasteurised milk, MRSA risks.</span></li>
<li><b>Birth (infants):</b> <span class="k">maternal fever, rupture of membranes &gt;18 h, chorioamnionitis, GBS status</span>.</li>
<li><b>Immunisations</b>; immunocompromised children get no live vaccines; asplenia/sickle cell → at risk from encapsulated bacteria.</li></ul>

<p>Vitals vary by age, and fever itself raises heart rate. Observe from a distance first, listen to the heart while the child is quiet, and do the ears last. Reassess after an antipyretic.</p>
`},
{t:"Differential diagnosis", lo:[3], y:"M", h:`
<p>Infection is most common: viral illness, otitis, pharyngitis, pneumonia, <b>UTI/pyelonephritis</b>, bacteremia, meningitis, septic arthritis, osteomyelitis. If the fever is prolonged, also consider Kawasaki, MIS-C, JIA, leukemia or lymphoma.</p>
`},
{t:"Kawasaki disease & MIS-C", lo:[3], y:"H", h:`
<p class="why">A favourite multiple-choice question: four criteria plus one distractor that isn't a criterion.</p>
<p><span class="k"><b>Fever ≥5 days + 4 of 5:</b></span></p>
<div class="mn"><b>CRASH & Burn</b>: <b>C</b>onjunctivitis (bilateral, no pus) · <b>R</b>ash · <b>A</b>denopathy (cervical) · <b>S</b>trawberry tongue / cracked lips · <b>H</b>ands and feet red and swollen · <b>Burn</b> = fever</div>
<p><span class="k">Hepatosplenomegaly is NOT a criterion.</span> The danger is <span class="k"><b>coronary artery aneurysm</b></span>.</p>
<p class="small">MIS-C: an inflammatory syndrome after COVID. Fever is the hallmark; it can look like Kawasaki or present as shock.</p>
`},
{t:"Investigations & full septic work-up", lo:[1,2,3,4], y:"H", h:`
<p>Young infants can't localise infection, so the threshold for a <b>full septic work-up</b> is low.</p>
<div class="box"><span class="k"><b>Full septic work-up</b> = <b>blood</b> culture + CBC, <b>urine</b> culture + urinalysis, <b>CSF</b> (LP), ± CXR.</span> Not a throat swab.<br>Then empiric antibiotics for <span class="k">LEG: <i>Listeria</i>, <i>E. coli</i>, Group B strep</span>.</div>
<p class="small">Risk scores (Rochester, AAP) use age, appearance, urinalysis, WBC, CRP and procalcitonin to decide on the LP.</p>

<div class="case">Febrile infant who looks well; mother GBS-positive. Full septic work-up → blood and CSF grow <b>GBS</b>.<br>Lesson: <b>a well-looking infant can still have invasive bacterial infection.</b></div>
`},
{t:"UTI in children", lo:[4], y:"H", h:`
<ul><li><span class="k">A febrile UTI = pyelonephritis.</span></li>
<li>Check urine in any child under 3 with fever and no source.</li>
<li>Not toilet-trained → <b>catheter or suprapubic aspiration</b> (bags contaminate).</li></ul>
`}
],
rr:["Fever ≥38.0 °C; rectal = gold standard; ask how it was measured.","Worry: septic-looking, infant, neutropenic/immunocompromised, constitutional sx, fever ≥5 days.","Safety check: PPE for me, stability (age-based vitals) for patient.","Infant history: maternal fever, ROM >18 h, chorioamnionitis, GBS status. Immunocompromised = no live vaccines; asplenia/sickle cell = encapsulated coverage.","Kawasaki: fever ≥5 d + 4/5 CRASH → coronary aneurysm risk.","FSWU = blood (culture + CBC), CSF (culture, cells, glucose, protein ± HSV/entero PCR), urine (UA + culture) ± CXR → empiric antibiotics for Listeria, E. coli, GBS.","Febrile UTI = pyelonephritis; UA + culture in <3 y with no source; catheter/SPA if not toilet-trained."],
cards:[["Gold-standard temperature route in children?","Rectal."],["General fever threshold?","38.0 °C."],["List 4 'when to worry' features of paediatric fever.","Septic-looking, infant, neutropenic/immunocompromised, constitutional symptoms, fever ≥5 days."],["Birth-history risk factors for neonatal sepsis?","Maternal fever, ROM >18 h, chorioamnionitis, GBS status."],["Kawasaki criteria?","Fever ≥5 days + 4 of 5: conjunctivitis, rash, adenopathy, strawberry tongue/oral changes, hand/foot changes."],["Major complication of Kawasaki?","Coronary artery aneurysm."],["Components of a full septic work-up?","Blood culture + CBC; CSF culture/cells/glucose/protein ± viral PCR; urine culture + UA; ± CXR."],["Empiric antibiotics in infants cover which organisms?","LEG: Listeria, E. coli, Group B Strep."],["Febrile UTI in a child = ?","Pyelonephritis."],["Urine collection in a non-toilet-trained child?","Urethral catheterisation or suprapubic aspiration."],["Vaccine rule in immunocompromised children?","No live vaccines."],["Why do asplenic/sickle cell children need extra vaccines?","Higher risk from encapsulated bacteria."],["Exam order tip for a crying child?","Observe from afar; listen to heart first; ears last."]]},

{id:"w14-older", title:"Fever in Older Adults", who:"Drs. Diachun & Burrell", y:1, mins:3,
big:"Older adults get more infections and show fewer signs — a ‘normal’ temperature does not rule out serious infection.",
los:["Explain why older adults are at higher risk of infection","Recognise that fever and infection present differently in older adults"],
secs:[
{t:"Why older adults are at higher risk", lo:[1], y:"M", h:`
<p>Weaker barriers (skin, lungs, gut), fewer cytokines, poorer antibody and vaccine responses, plus a shorter urethra and vaginal atrophy, which make UTIs common.</p>
`},
{t:"Different presentation", lo:[2], y:"H", h:`
<p class="why">Exams test the atypical presentation: an older patient with confusion and no fever can still have sepsis.</p>
<ul><li><span class="k">Lower baseline temperature and a blunted fever response</span>, so serious infection can occur without a high temperature.</li>
<li>Infection may show up as <b>delirium, falls or a drop in function</b>.</li>
<li>Asymptomatic bacteriuria is common: don't blame confusion on a positive urine culture without looking for another cause.</li></ul>
`}
],
rr:["Aging: weaker barriers, ↓ cytokines, ↓ vaccine response, impaired Ig, urethral shortening/vaginal atrophy.","Lower baseline temp + blunted fever → serious infection without high fever."],
cards:[["Why can older adults be seriously infected without fever?","Lower baseline temperature and reduced ability to mount a fever (↓ cytokine production)."],["Two GU changes that raise UTI risk in older adults?","Urethral shortening and vaginal mucosal atrophy."],["Effect of aging on vaccines?","Decreased antibody response."]]},

{id:"w14-immcomp", title:"Fever in the Immunocompromised Host", who:"Dr. Mahshid Mohammadi", y:3, mins:3,
big:"Neutropenic fever is an emergency: draw cultures and give broad IV antipseudomonal antibiotics immediately. The immune defect predicts the bugs.",
los:["Diagnose the cause, severity and complications of fever in immunocompromised patients","Initiate appropriate management","Identify the immune defect and likely pathogens","Order relevant investigations","Tailor management to the severity of immunosuppression"],
secs:[
{t:"Immune defect → cause", lo:[3,5], y:"H", h:`
<p class="why">Name the immune defect and you can predict the organisms. That's how these questions are built.</p>
<table class="tbl"><tr><th>Defect</th><th>Typical cause</th><th>Think of</th></tr>
<tr><td><b>Neutropenia</b></td><td>Chemotherapy, drugs</td><td>GN rods incl. <i>Pseudomonas</i>, <i>S. aureus</i>; <i>Candida</i>, <i>Aspergillus</i></td></tr>
<tr><td><b>T-cell</b></td><td>HIV, steroids, transplant drugs</td><td>Viruses (CMV, HSV), PJP, <i>Cryptococcus</i>, TB</td></tr>
<tr><td><b>Antibody</b></td><td>Congenital (CVID)</td><td>Encapsulated bacteria</td></tr>
<tr><td><b>No spleen</b></td><td>Splenectomy, sickle cell</td><td><b>Encapsulated bacteria</b> (pneumococcus, meningococcus, Hib)</td></tr>
<tr><td>Broken barriers</td><td>Surgery, burns, lines</td><td>Skin flora, <i>S. aureus</i>, <i>Pseudomonas</i></td></tr></table>

<p>No spleen → vaccinate against the encapsulated bacteria: <span class="k">pneumococcus, meningococcus, <i>H. influenzae</i> type b</span>.</p>
`},
{t:"Neutropenic fever: an emergency", lo:[1,2,4,5], y:"H", h:`
<p class="why">Patients can look fine and crash within hours. Example: on chemo, ANC 0.3, T 38.5 °C.</p>
<ol class="steps">
<li><b>Recognise it</b>; check vitals and perfusion</li>
<li><b>Cultures</b>: ≥2 blood culture sets (one from the central line if present), urine, CXR</li>
<li><span class="k">Start IV antipseudomonal β-lactam promptly</span> (don't wait for results): <span class="k">pip-tazo, cefepime or meropenem</span></li>
<li><b>Add vancomycin</b> if MRSA is a concern: line or skin infection, pneumonia, unstable</li>
<li><b>Add an antifungal</b> if fever persists after 4–7 days of antibiotics while still neutropenic</li>
<li>Narrow based on cultures; supportive care</li></ol>

<div class="warn"><b>Neutropenic fever is an emergency.</b> Patients can look fine and then deteriorate fast, and every hour of delay raises mortality. Example: on chemotherapy, ANC 0.3, T 38.5 °C.</div>
`}
],
rr:["Defects: cellular (HIV, steroids), humoral (congenital), neutropenia (chemo), barriers (surgery, burns), other (splenectomy, diabetes).","Neutropenic fever = emergency → empiric broad IV antibiotics immediately (don't wait for cultures).","Investigate: CBC/diff, blood cultures ≥2 sets incl. central line, urine culture, CXR (CT if needed).","Antibiotics: pip-tazo, cefepime or meropenem; add vanco for MRSA risk (line, skin, pneumonia, instability).","Fever persisting 4–7 days while neutropenic → empiric antifungal (echinocandin, voriconazole, liposomal ampho).","Organisms: Pseudomonas/E. coli/Klebsiella, S. aureus/strep, Candida/Aspergillus, HSV/CMV.","Splenectomy → pneumococcal, meningococcal, Hib vaccines."],
cards:[["First step in suspected neutropenic fever?","Recognise it, assess stability, and start empiric broad-spectrum IV antibiotics promptly."],["Essential investigation at presentation of neutropenic fever?","Blood cultures ≥2 sets, including from the central line if present."],["3 empiric antibiotic options for neutropenic fever?","Piperacillin-tazobactam, cefepime, meropenem."],["When to add vancomycin in neutropenic fever?","MRSA concern: catheter infection, skin infection, pneumonia, hemodynamic instability."],["When to add empiric antifungal?","Fever persisting after 4–7 days of antibiotics in a still-neutropenic patient (or fungal evidence)."],["Antifungal options for neutropenic fever?","Echinocandin, voriconazole, liposomal amphotericin B."],["Key Gram-negative to cover in neutropenic fever?","Pseudomonas aeruginosa."],["Fungus associated with prolonged neutropenia?","Aspergillus."],["Vaccines after splenectomy?","Pneumococcal, meningococcal, Haemophilus influenzae type b."]]}
]},
{name:"3 · Sepsis", lectures:[
{id:"w14-sepsis", title:"The Basics of Sepsis", who:"Drs. Lois Champion & Rob Leeper", y:3, mins:4,
big:"Sepsis = life-threatening organ dysfunction from a dysregulated host response to infection. Save lives with 4 links: early recognition, early antibiotics, source control, life support.",
los:["State a definition of sepsis","Explain the criteria used to recognise and grade sepsis severity","Understand the basic principles of managing suspected sepsis","Describe common archetypal septic presentations and their management"],
secs:[
{t:"Definition & septic shock", lo:[1,2], y:"H", h:`
<div class="box"><b>Sepsis</b> = <span class="k">life-threatening organ dysfunction caused by a dysregulated host response to infection</span>.</div>
<p class="why">The key words are <b>organ dysfunction</b> and <b>host response</b>. It's the body's own runaway reaction that damages organs, and the microcirculation is where that damage comes together.</p>
<table class="tbl"><tr><th>Organ</th><th>How it fails</th></tr>
<tr><td>Circulation</td><td>Hypotension, tachycardia</td></tr><tr><td>Lungs</td><td>Hypoxemia, ARDS</td></tr>
<tr><td>Brain</td><td>Confusion, delirium</td></tr><tr><td>Kidney / liver</td><td>AKI, low urine output; liver dysfunction</td></tr>
<tr><td>Blood</td><td>Low platelets, DIC</td></tr></table>
<p class="small">Measured with SOFA. <span class="k">Several failing organs = MODS</span>.</p>

<ul><li><span class="k">Hypotension that doesn't respond to fluids</span>, so the patient needs vasopressors.</li>
<li>Mechanism: <b>vasodilation + capillary leak</b> = distributive shock.</li>
<li>Mortality is 30–40%+. No targeted drug has worked; treatment is antibiotics, source control and support.</li></ul>
`},
{t:"Recognising sepsis", lo:[2], y:"H", h:`
<p class="why">qSOFA vignettes are common: count the criteria. ≥2 = positive.</p>
<div class="box"><span class="k"><b>qSOFA</b>, 1 point each: <b>RR &gt;22</b> · <b>altered mentation</b> · <b>SBP &lt;100</b></span></div>
<p class="small">These are the slide cut-offs; Sepsis-3 uses ≥22 and ≤100.</p>
<table class="tbl"><tr><th>Physiology</th><th>Symptoms</th><th>High-risk patients</th></tr>
<tr><td>Fast breathing, low O₂, fast heart, low BP, low urine output</td><td>Rapid decline, new confusion, <b>family is worried</b>, looks very unwell</td><td>Recent surgery or chemo, immunosuppressed, elderly</td></tr></table>
<p>Then <b>find the source</b>: lungs, abdomen, urine, skin, lines.</p>
`},
{t:"The 4 links in the chain of survival", lo:[3], y:"H", h:`
<p class="why">Exams give an action and ask which link it is.</p>
<table class="tbl"><tr><th>Link</th><th>Actions that belong here</th></tr>
<tr><td><b>1. Early recognition</b></td><td>Screening, qSOFA, listening to concerned family</td></tr>
<tr><td><b>2. Early treatment</b></td><td><span class="k">Early appropriate antibiotics</span>: nothing saves more lives. Draw cultures first only if it won't delay them. <span class="k">~8% more mortality per hour of delay</span> once hypotensive</td></tr>
<tr><td><b>3. Source control</b></td><td>Drain the abscess, remove the infected line, debride, resect</td></tr>
<tr><td><b>4. Life support</b></td><td>Fluids, <b>vasopressors</b>, ventilation, dialysis</td></tr></table>
<div class="mn"><b>R-A-S-L:</b> Recognise → Antibiotics → Source → Life support.</div>
`},
{t:"Archetypal cases", lo:[4], y:"M", h:`
<table class="tbl"><tr><th>Case</th><th>Source control</th></tr>
<tr><td>Rapidly spreading, very painful red leg + tachycardia → <b>necrotising fasciitis (GAS)</b>. Vanco + pip-tazo + <b>clindamycin</b></td><td><b>Emergency surgical debridement</b></td></tr>
<tr><td>After aortic surgery: LLQ pain, bloody stool, hypotension → <b>ischemic colitis</b>. Pip-tazo</td><td>Emergency resection</td></tr>
<tr><td>Smoker with fever, RR 36, SpO₂ 85% → <b>severe CAP</b>. Ceftriaxone + azithromycin</td><td>None needed unless empyema</td></tr></table>
`}
],
rr:["Sepsis-3: life-threatening organ dysfunction caused by a dysregulated host response to infection.","Septic shock = hypotension not responsive to fluids (vasodilation + capillary leak); mortality 30–40%+.","qSOFA: RR >22, altered mentation, SBP <100.","Detection pillars: physiology, symptoms (family concerned!), high-risk groups (post-op, chemo, immunosuppressed, elderly).","Antibiotics ASAP — ~8% ↑ mortality per hour delay. Cultures only if they don't delay antibiotics.","Source control: surgery, drainage, remove infected device. Life support: pressors, ventilation, CRRT.","Nec fasc (iGAS): vanc + pip-tazo + clinda + IVIG + emergent debridement."],
cards:[["Sepsis-3 definition?","Life-threatening organ dysfunction caused by a dysregulated host response to infection."],["Septic shock definition (per lecture)?","Hypotension that does not respond to fluids."],["Two mechanisms of hypotension in septic shock?","Arteriolar vasodilation and capillary leak (fluid loss to interstitium)."],["qSOFA components?","RR >22, altered mentation, SBP <100 mmHg."],["Score used to measure organ dysfunction in sepsis?","SOFA (Sequential Organ Failure Assessment)."],["Mortality increase per hour of antibiotic delay in septic shock?","~8% per hour (Kumar 2006)."],["When should cultures be drawn before antibiotics in sepsis?","Only if it will NOT delay antibiotic administration."],["4 links in the sepsis chain of survival?","Early recognition, early antibiotics, source control, life support."],["3 methods of source control?","Surgery, drainage (IR/I&D), removal of infected foreign body."],["Antibiotics for necrotising fasciitis (iGAS) in the case?","Vancomycin + piperacillin-tazobactam + clindamycin + IVIG (plus debridement)."],["3 high-risk populations for sepsis?","Recent surgery, recent chemotherapy, immunosuppressed, elderly."],["Septic shock mortality?","30–40% or more."]]}
]},
{name:"4 · The host: immunodeficiency", lectures:[
{id:"w14-immdef", title:"Approach to Immunodeficiency", who:"Dr. Mark Kuprowski", y:3, mins:5,
big:"Too many infections for age? Use the 10 warning signs, then let the bug and age of onset point to the broken arm of immunity: phagocyte, complement, T cell, or B cell. Secondary causes are far more common.",
los:["Review basic immunology relevant to immunodeficiency","Distinguish primary vs secondary immunodeficiency","Use history (10 warning signs) to screen for immunodeficiency","Link infection pattern and age of onset to innate vs adaptive defects","Describe HIV pathogenesis and secondary causes incl. immunosuppressive drugs"],
secs:[
{t:"Primary vs secondary", lo:[1,2], y:"M", h:`
<p><b>Primary</b> = genetic; the most common primary type is <b>antibody (humoral)</b> deficiency. <b>Secondary</b> = caused by something else (HIV, drugs such as steroids, rituximab or chemo, cancer, diabetes, asplenia, malnutrition) and is <span class="k">the most common overall</span>.</p>
`},
{t:"10 warning signs (need ≥2)", lo:[3], y:"H", h:`
<p class="why">Exams ask whether a history counts as a warning sign. The adult and child cut-offs differ. ≥2 signs → investigate.</p>
<table class="tbl"><tr><th>Children</th><th>Adults</th></tr>
<tr><td><span class="k">≥4 ear infections/yr</span></td><td><span class="k">≥2 ear infections/yr</span></td></tr>
<tr><td>≥2 serious sinus infections/yr</td><td>≥2 sinus infections/yr without allergy</td></tr>
<tr><td>≥2 pneumonias/yr</td><td>1 pneumonia/yr for &gt;1 yr</td></tr>
<tr><td>≥2 months of antibiotics with little effect; needing IV antibiotics</td><td>Recurrent need for IV antibiotics</td></tr>
<tr><td>Failure to thrive</td><td>Chronic diarrhea with weight loss</td></tr>
<tr><td>Deep abscesses; persistent thrush</td><td>Deep abscesses; persistent thrush; recurrent viral infections</td></tr>
<tr><td colspan="2" style="text-align:center"><b>Family history of primary immunodeficiency</b> (both)</td></tr></table>
`},
{t:"Bug pattern → broken arm of immunity", lo:[4], y:"H", h:`
<p class="why">Questions give the bugs and the age of onset; you name the defect.</p>
<table class="tbl"><tr><th>Defect</th><th>Starts</th><th>Bugs</th><th>Clue</th></tr>
<tr><td>Phagocyte (CGD)</td><td>Infancy</td><td>Catalase-positive (<i>S. aureus</i>, <i>Aspergillus</i>)</td><td>Abscesses, granulomas</td></tr>
<tr><td>Complement</td><td>Any age</td><td><span class="k"><i>Neisseria</i></span></td><td>Autoimmunity</td></tr>
<tr><td>T cell (SCID)</td><td>&lt;6 months</td><td>Opportunists (PJP, CMV, <i>Candida</i>)</td><td>Failure to thrive, live-vaccine infection</td></tr>
<tr><td>Antibody</td><td>&gt;6 months / adult</td><td><span class="k">Encapsulated bacteria, <i>Giardia</i></span></td><td>Sinus/ear/chest infections</td></tr></table>
`},
{t:"The four defects in detail", lo:[4], y:"H", h:`
<ul>
<li><b>Phagocyte, e.g. CGD.</b> NADPH oxidase defect, so phagocytes can't kill what they swallow → <span class="k">catalase-positive organisms</span> (<i>S. aureus</i>, <i>Serratia</i>, <i>Aspergillus</i>). Abscesses, granulomas and poor wound healing from infancy. Test: DHR assay. Mostly X-linked.</li>
<li><b>Complement.</b> <span class="k">Terminal components (C5–C9, MAC) → recurrent <i>Neisseria</i></span>: a 19-year-old with a second meningococcal meningitis needs complement testing. Early components → milder encapsulated infections and SLE.</li>
<li><b>T cell, e.g. SCID.</b> First 6 months: failure to thrive, thrush, PJP/CMV, disseminated infection after a live vaccine (BCG). Caught on newborn screening (<span class="k">low TRECs</span>). Fatal without a stem cell transplant.</li>
<li><b>Antibody (B cell).</b> Appears <span class="k">after 6 months</span>, once maternal IgG runs out: sinus, ear and chest infections with encapsulated bacteria; <i>Giardia</i>.</li></ul>
<table class="tbl"><tr><th></th><th>Selective IgA deficiency</th><th>CVID</th></tr>
<tr><td>How common</td><td><span class="k">Most common immunodeficiency</span></td><td>Most common <i>symptomatic</i> primary ID</td></tr>
<tr><td>Picture</td><td>Usually no symptoms; found by chance</td><td>Recurrent sinopulmonary infections ± diarrhea; child or adult onset</td></tr>
<tr><td>Treat</td><td>Treat infections early</td><td>IgG replacement</td></tr></table>
`},
{t:"HIV", lo:[5], y:"H", h:`
<ul><li>A <b>retrovirus</b> that destroys <span class="k">CD4 T cells</span>.</li>
<li><b>Acute:</b> mono-like illness ~1 month after exposure → <b>latency</b> (~8 years, CD4 slowly falls) → <b>AIDS</b> (opportunistic infections, Kaposi sarcoma).</li></ul>
<table class="tbl"><tr><th>CD4 count</th><th>Watch for</th></tr>
<tr><td>Any</td><td><span class="k">TB</span> (can occur at any CD4)</td></tr>
<tr><td>&lt;200</td><td><b>PJP</b> → TMP-SMX prophylaxis</td></tr>
<tr><td>&lt;100</td><td>Toxoplasma, <i>Cryptococcus</i></td></tr>
<tr><td>&lt;50</td><td>MAC, CMV</td></tr></table>
<p><i>Cryptococcus</i> found anywhere → <span class="k">HIV test + LP for CSF cryptococcal antigen</span>. Treatment is combination ART (high mutation rate).</p>
<p class="small">The CD4 thresholds come from past exams and are standard references, not these slides.</p>
`},
{t:"Secondary immunodeficiency & drugs", lo:[2,5], y:"M", h:`
<p>Drugs to recognise: steroids; anti-TNF (infliximab: screen for latent TB first); <b>rituximab</b> (anti-CD20, wipes out B cells); calcineurin inhibitors (tacrolimus); azathioprine/mycophenolate; JAK inhibitors. Each has its own monitoring and prophylaxis; look them up when needed.</p>
`}
],
rr:["Secondary immunodeficiency is most common overall. Most common primary = humoral.","10 warning signs: need ≥2. Kids ≥4 ear infections/yr; adults ≥2 ear and ≥2 sinus (no allergy), 1 pneumonia/yr >1 yr.","Phagocyte/CGD: infancy, catalase + bugs, abscesses, granulomas; NADPH oxidase; DHR test.","Complement: any age, Neisseria, autoimmunity. Terminal (MAC) = recurrent Neisseria; C9 most common.","SCID (T cell): <6 mo, opportunists (PJP, CMV, Candida), FTT, thrush, GVHD, BCG dissemination; TRECs newborn screen; BMT.","B cell: >6 mo, encapsulated bugs, sinopulmonary, Giardia. IgA deficiency = most common, mildest. CVID = most common symptomatic; IgG replacement.","HIV: CD4 T cells; acute mono-like at ~1 mo → latency ~8 y → AIDS (PJP, Kaposi)."],
cards:[["Most common type of immunodeficiency overall?","Secondary immunodeficiency."],["How many warning signs suggest immunodeficiency?","2 or more."],["Ear infection threshold: child vs adult?","Child ≥4 new/yr; adult ≥2 new/yr."],["Adult sinus warning sign has which caveat?","≥2 sinus infections/yr in the absence of allergy."],["3 arms of innate immunity?","Phagocytes, complement, NK cells."],["CGD defect?","NADPH oxidase — phagocytes can't kill ingested bacteria."],["CGD infecting organisms?","Catalase-positive organisms (S. aureus, Serratia, Klebsiella, Aspergillus, Nocardia)."],["Diagnostic test for CGD?","Dihydrorhodamine (DHR) 123 assay (+ genetics)."],["Complement deficiency signature organism + association?","Neisseria; autoimmunity (SLE, RA, scleroderma)."],["Most severe complement deficiency phenotype?","Terminal (MAC) deficiency — recurrent systemic Neisseria; C9 most common."],["Which cell deficiency causes the most severe immunodeficiency?","T cells (SCID)."],["SCID onset and organisms?","First 6 months; opportunists — PJP, CMV, EBV, VZV, Candida, mycobacteria."],["SCID newborn screening test?","TRECs (T-cell receptor excision circles)."],["Treatment of SCID?","Bone marrow/stem cell transplant."],["Why do B-cell defects present after 6 months?","Maternal IgG wanes."],["Most common immunodeficiency? Phenotype?","Selective IgA deficiency (~1/400); mild, usually asymptomatic."],["Most common symptomatic primary immunodeficiency? Treatment?","CVID; immunoglobulin (IgG) replacement IV or SC."],["HIV infects which cell?","CD4 T cells."],["HIV clinical latency median length?","~8 years."],["Example AIDS-defining infection and malignancy?","PJP; Kaposi sarcoma."]]}
]},
{name:"5 · Skin", lectures:[
{id:"w14-rash", title:"Describing the Rash", who:"Dr. Isabel Bustamante", y:2, mins:4,
big:"Describe before you diagnose, in one sentence: NOUN (primary/secondary lesion) → ADJECTIVES → ARRANGEMENT → DISTRIBUTION. Always check mucosae, palms and soles.",
los:["Look systematically: perform a structured visual assessment (Derm Lens); localised vs generalised, symmetric vs asymmetric","Say it clearly: describe by morphology, colour, configuration, distribution in one consistent sequence","Name what you see: primary lesions (macule → wheal) and secondary changes (scale → excoriation)","Think in patterns: mucosal/palm/sole involvement; build a morphology-based differential"],
secs:[
{t:"The one-sentence framework", lo:[2], y:"M", h:`
<p class="why">Build the description in this order. A good sentence often gives you the diagnosis.</p><ol><li><b>Lesion</b>: macule, papule, plaque, vesicle…</li><li><b>Descriptors</b>: size, colour, border, surface (scale, crust)</li><li><b>Arrangement</b>: grouped, annular, linear, dermatomal</li><li><b>Distribution</b>: where, and whether it's symmetric</li></ol>
<div class="case">"Multiple pink, well-demarcated <b>plaques</b> with silvery scale, scattered on both extensor forearms" → psoriasis.</div>
<p>Look at <b>all</b> the skin, including scalp, nails, mouth, palms and soles. <b>Touch</b> it: is it raised, warm, tender? Measure.</p>
`},
{t:"Primary lesions", lo:[3], y:"H", h:`
<div class="mn"><b>First question: can you feel it?</b> No → macule/patch. Yes → papule/plaque/nodule. Fluid → vesicle/bulla/pustule.</div>
<table class="tbl"><tr><th>Lesion</th><th>Small (&lt;1 cm) / large</th><th>Example</th></tr>
<tr><td>Flat colour change</td><td><b>Macule</b> / patch</td><td>Freckle, viral exanthem</td></tr>
<tr><td>Raised, solid</td><td><b>Papule</b> / plaque</td><td>Wart / psoriasis</td></tr>
<tr><td>Deep, solid</td><td><b>Nodule</b></td><td>Lipoma, dermatofibroma</td></tr>
<tr><td>Clear fluid</td><td><b>Vesicle</b> / bulla</td><td>HSV / bullous pemphigoid, burn</td></tr>
<tr><td>Pus</td><td><b>Pustule</b></td><td>Folliculitis, acne</td></tr>
<tr><td>Itchy, swollen, fleeting</td><td><b>Wheal</b>: <span class="k">each lasts &lt;24 h</span></td><td>Urticaria</td></tr></table>
<p class="small">Also recognise: cyst, comedo (acne), burrow (scabies), telangiectasia. Textbooks disagree on the size cut-off (0.5 vs 1 cm), so give the measurement.</p>
`},
{t:"Secondary lesions", lo:[3], y:"M", h:`
<p>Changes on top of the primary lesion: <b>scale</b> (psoriasis), <b>crust</b> (impetigo: honey-coloured), <b>erosion</b> (superficial, heals without a scar) vs <b>ulcer</b> (into the dermis, may scar), <b>excoriation</b> (scratching), <b>lichenification</b> (thickened from chronic rubbing).</p>
`},
{t:"Arrangement & distribution", lo:[1,2,4], y:"M", h:`
<p>Pairs to know: <b>annular</b> → tinea · <b>grouped</b> → HSV · <b>dermatomal (zosteriform)</b> → shingles · <b>target</b> → erythema multiforme · <b>linear</b> → contact dermatitis or Koebner.</p>

<table class="tbl"><tr><th>Where</th><th>Think</th></tr>
<tr><td>Extensor elbows/knees, scalp, nails</td><td><b>Psoriasis</b></td></tr>
<tr><td>Flexures (inside elbows, behind knees)</td><td><b>Atopic dermatitis</b></td></tr>
<tr><td>One dermatome, stops at the midline</td><td><b>Herpes zoster</b></td></tr>
<tr><td>Sun-exposed face</td><td>Lupus</td></tr></table>
`},
{t:"Don't skip mucosae, palms, soles", lo:[4], y:"H", h:`
<p class="why">These sites narrow the differential a lot, and they can reveal something dangerous.</p>
<table class="tbl"><tr><th>Site</th><th>Think</th></tr>
<tr><td><b>Palms and soles</b></td><td><span class="k">Secondary syphilis</span>, erythema multiforme, <span class="k">hand-foot-mouth, RMSF</span>, scabies (finger webs)</td></tr>
<tr><td><b>Mouth, eyes, genitals</b></td><td><b>SJS/TEN</b>, pemphigus, erythema multiforme, lichen planus</td></tr></table>
<div class="warn"><span class="k">Rash + mucosal involvement → think SJS/TEN</span> (a severe drug reaction).</div>
`},
{t:"Provocation signs & traps", lo:[4], y:"L", h:`
<p><b>Koebner</b> = new lesions at sites of trauma (psoriasis). <b>Nikolsky</b> = skin shears off with pressure (TEN, pemphigus). <b>Non-blanching</b> = petechiae/purpura; palpable purpura = vasculitis.</p>
<p class="small">Traps: calling it "maculopapular", naming without describing, not touching, skipping the mouth, palms and soles.</p>
`},
{t:"Practice cases", lo:[1,2,3,4], y:"L", h:`
<div class="case"><b>34 M:</b> sharply demarcated red plaques with silvery scale on elbows, knees and scalp; nail pitting → <b>plaque psoriasis</b>. Ask about joints.</div>
<div class="case"><b>68 F:</b> burning flank pain, then grouped vesicles on a red base in a band that stops at the midline → <b>herpes zoster</b>.</div>
`}
],
rr:["Sentence: NOUN → ADJECTIVE → ARRANGEMENT → DISTRIBUTION. Describe before diagnosing.","Flat = macule (<1 cm)/patch. Raised = papule (<1 cm)/plaque. Deep = nodule. Fluid = vesicle (<1 cm)/bulla. Pus = pustule. Wheal <24 h.","Erosion heals without scar; ulcer goes into dermis and may scar. Excoriation = scratch. Lichenification = chronic rubbing.","Annular = tinea. Grouped = HSV. Zosteriform = zoster (unilateral, stops at midline). Target = erythema multiforme.","Psoriasis = extensors/scalp. Atopic (adult) = flexures.","Palms/soles: secondary syphilis, EM, lichen planus, scabies. Mucosal involvement → SJS/blistering disease.","Koebner (psoriasis, LP, vitiligo); Nikolsky (TEN, pemphigus); palpable purpura = leukocytoclastic vasculitis."],
cards:[["4 parts of a rash description?","Noun (lesion), adjective (size/colour/surface), arrangement, distribution."],["Macule vs papule?","Macule = flat, non-palpable. Papule = raised, palpable (<1 cm)."],["Papule vs plaque?","Both raised; plaque is >1 cm and broad/flat-topped."],["Vesicle vs bulla?","Fluid-filled blister <1 cm vs >1 cm."],["Key feature of a wheal?","Transient edematous lesion; each lasts <24 h (urticaria)."],["Erosion vs ulcer?","Erosion = superficial epidermal loss, no scar. Ulcer = into dermis, may scar."],["What is lichenification?","Thickened skin with exaggerated markings from chronic rubbing."],["Annular lesion example?","Tinea corporis (also granuloma annulare)."],["Zosteriform eruption features?","Grouped vesicles in a single dermatome, unilateral, stops at midline."],["Target (iris) lesions = ?","Erythema multiforme."],["Distribution of psoriasis?","Scalp, extensor elbows/knees, umbilicus, gluteal cleft (+ nail pitting)."],["Distribution of adult atopic dermatitis?","Flexural — antecubital and popliteal fossae."],["Rash on palms and soles — classic cause?","Secondary syphilis (also EM, lichen planus, scabies)."],["Koebner phenomenon?","New lesions at sites of trauma — psoriasis, lichen planus, vitiligo."],["Nikolsky sign?","Lateral pressure shears off epidermis — TEN, pemphigus."],["Palpable purpura is the hallmark of?","Leukocytoclastic vasculitis."]]}
]}
]});

/* ============ WEEK 15 — ALLERGY, AUTOIMMUNITY & VACCINES ============ */
B4.weeks.push({
n:15, title:"Allergy, Autoimmunity & Vaccines",
blurb:"When the immune system over-reacts (allergy), attacks self (autoimmunity), and how we handle vaccine reactions and hesitancy.",
groups:[
{name:"1 · Allergy", lectures:[
{id:"w15-allergy", title:"Approach to Allergy", who:"Dr. Mark Kuprowski", y:3, mins:9,
big:"Classify every reaction by timing (immediate vs delayed) and Gell-Coombs type. Anaphylaxis = IM epinephrine first, always. Then: rhinitis, food, drug and venom each have their own approach.",
los:["Describe the 4 Gell-Coombs hypersensitivity reactions with a clinical example of each","Define anaphylaxis, how to recognise it, and how it is treated","Explain an approach to the atopic patient with common allergy issues","Describe the pathogenesis of food allergy","Treat allergic rhinitis, food allergy, drug allergy and venom allergy"],
secs:[
{t:"Gell & Coombs hypersensitivity", lo:[1], y:"H", h:`
<p class="why">You'll get a reaction (SJS, hemolytic anemia, serum sickness, anaphylaxis) and have to give its type. Learn the example in each row.</p>
<table class="tbl"><tr><th>Type</th><th>Mechanism</th><th>Example to remember</th></tr>
<tr><td><b>I</b> (immediate)</td><td><span class="k">IgE</span> → mast cells degranulate</td><td><b>Anaphylaxis</b>, hives, allergic rhinitis, peanut allergy</td></tr>
<tr><td><b>II</b></td><td><span class="k">IgG/IgM against cells</span></td><td><b>Drug-induced hemolytic anemia</b>, thrombocytopenia</td></tr>
<tr><td><b>III</b></td><td><span class="k">Immune complexes</span></td><td><b>Serum sickness</b>, drug fever, vasculitis</td></tr>
<tr><td><b>IV</b> (delayed)</td><td><span class="k">T cells</span></td><td><b>SJS/TEN</b>, contact dermatitis, morbilliform drug rash</td></tr></table>
<div class="mn"><b>ACID:</b> <b>A</b>naphylactic · <b>C</b>ytotoxic · <b>I</b>mmune complex · <b>D</b>elayed.</div>
`},
{t:"Anaphylaxis: recognise it", lo:[2], y:"H", h:`
<ul><li><span class="k">Fast onset: minutes, almost always within 1 h.</span> Symptoms starting more than an hour after exposure probably aren't anaphylaxis from that trigger.</li>
<li><b>Rule of thumb: ≥2 organ systems</b> (skin, breathing, BP, GI).</li></ul>
<div class="box"><b>Anaphylaxis if any 1 of these:</b><ol>
<li>Skin/mucosal symptoms <b>+</b> breathing trouble <b>or</b> low BP</li>
<li>After a <b>likely</b> allergen: <b>≥2</b> of skin, breathing, low BP, persistent GI symptoms</li>
<li>After a <b>known</b> allergen: <b>low BP alone</b></li></ol></div>
`},
{t:"Anaphylaxis: treat it", lo:[2], y:"H", h:`
<p class="why">Order questions are common. Epinephrine comes before anything else.</p>
<ol class="steps"><li><b>Remove the trigger</b></li>
<li><span class="k">IM epinephrine 1 mg/mL (1:1000), anterolateral thigh, 0.01 mg/kg</span>: adult max <b>0.5 mg</b>; child &lt;30 kg max 0.3 mg</li>
<li><b>Repeat every 5–15 min</b> if needed</li>
<li><b>Then</b> supportive care: lie them down, O₂, IV fluids, salbutamol, antihistamine</li></ol>
<div class="warn">Antihistamines and steroids don't replace epinephrine. Only 14% of people who died of anaphylaxis got epinephrine before arrest. 1:10,000 is the cardiac-arrest concentration; anaphylaxis uses <b>1:1000 IM</b>.</div>
<table class="tbl"><tr><th>Auto-injector</th><th>Dose</th><th>Weight</th></tr>
<tr><td>EpiPen Jr</td><td>0.15 mg</td><td>Up to ~25–30 kg</td></tr><tr><td>EpiPen</td><td>0.3 mg</td><td>≥ ~25–30 kg</td></tr></table>
<p class="small">How to use: fist grip, orange tip down, remove cap, press into the outer thigh until it clicks, hold 5 s, then go to the ED.</p>
`},
{t:"Allergic rhinitis", lo:[3,5], y:"H", h:`
<p class="why">Vignettes give the timing and setting of symptoms and ask for the allergen, or the next treatment step.</p>
<ul><li><span class="k">Itch (nose, palate, eyes) means allergic.</span> Itch is rare in viral or vasomotor rhinitis. Often comes with conjunctivitis and asthma.</li></ul>
<table class="tbl"><tr><th>Pattern</th><th>Likely allergen</th></tr>
<tr><td><b>Year-round, indoors, worse in bed</b></td><td><span class="k">Dust mite</span> (or pets)</td></tr>
<tr><td>April–May</td><td>Trees</td></tr><tr><td>May–June</td><td>Grass</td></tr><tr><td>August–September</td><td>Ragweed</td></tr>
<tr><td>Around a cat, with wheeze</td><td>Cat dander (can trigger asthma)</td></tr></table>
<div class="box"><b>Treatment ladder</b><ol>
<li><b>Avoid triggers</b> (mite: hot-wash bedding weekly, mattress covers; pollen: windows closed, A/C)</li>
<li><span class="k">Daily 2nd-generation antihistamine</span> (cetirizine, loratadine). Avoid 1st-generation (Benadryl), which is sedating</li>
<li><span class="k">Intranasal steroid = foundation</span>, used daily</li>
<li><b>No decongestant nasal sprays</b> (rebound congestion)</li>
<li><b>Immunotherapy</b> (subcutaneous or sublingual)</li></ol></div>
`},
{t:"Food reactions & food allergy pathogenesis", lo:[3,4], y:"H", h:`
<p><b>Allergy</b> = immune mechanism. <b>Intolerance</b> = non-immune (lactose). <b>Aversion</b> = not reproducible when blinded.</p>
<div class="box"><b>Dual-antigen hypothesis</b> (tested):<ol><li><span class="k">Sensitisation happens through the skin</span>, especially eczematous skin (e.g. peanut oil rubbed on a baby's eczema)</li><li><span class="k">Tolerance happens through the gut</span>, by eating the food early</li></ol>→ <span class="k">Introduce allergenic foods early (4–6 months)</span>. Delaying them or avoiding them in pregnancy is outdated.</div>
<p class="small">Evidence: LEAP (early peanut in high-risk infants ↓ peanut allergy; LEAP-ON showed the effect persisted); EAT (general population; benefit per-protocol). Honey is still off-limits under 1 year (botulism).</p>

<p>Fewer early-childhood infections → the immune system stays in an allergy-promoting <b>Th2</b> state instead of shifting to the allergy-protective <b>Th1</b> state.</p>
`},
{t:"Immediate food allergy: diagnose & treat", lo:[3,5], y:"H", h:`
<ul><li><b>History:</b> a specific food, reproducible, starts within minutes (never &gt;1 h), skin symptoms most common.</li>
<li><b>Tests:</b> skin prick or serum IgE support the history. <span class="k">Oral food challenge = gold standard.</span></li>
<li><b>Treatment:</b> avoidance + epinephrine auto-injector. Oral immunotherapy protects against accidental exposure but isn't a cure.</li>
<li><b>Prognosis:</b> <span class="k">milk and egg are usually outgrown</span>; peanut, tree nut, fish and shellfish usually aren't.</li></ul>
<p class="small">Eczema is a risk factor for food allergy, but foods don't cause eczema flares.</p>
`},
{t:"Drug allergy & penicillin labels", lo:[3,5], y:"H", h:`
<p class="why">The key decision is whether you can give the drug again. That depends on when the reaction happened and how bad it was.</p>
<table class="tbl"><tr><th>Past reaction</th><th>Decision</th></tr>
<tr><td>Immediate, type I (hives, wheeze, low BP)</td><td><b>Avoid</b>; skin test or desensitise if needed</td></tr>
<tr><td>Delayed, mild rash</td><td>Can usually re-challenge</td></tr>
<tr><td><b>Delayed and severe</b> (blistering, mucosal, SJS, cytopenia, serum sickness)</td><td><span class="k">Never re-challenge</span></td></tr>
<tr><td>Low risk (GI upset only, family history only, vague and &gt;10 years ago)</td><td>Direct oral challenge</td></tr></table>
<ul><li><span class="k">&gt;90% of people labelled penicillin-allergic aren't allergic.</span> The label leads to broader antibiotics, more <i>C. diff</i> and MRSA, and more surgical-site infections (no cefazolin).</li>
<li><b>Skin testing</b> is reliable for <b>immediate</b> reactions only (NPV &gt;95%). Graded challenge = 10% then 90% of a dose.</li></ul>

<p><b>Adverse drug reactions.</b> Type A are predictable and dose-related (toxicity, side effects, interactions) and make up most ADRs. Type B are unpredictable: intolerance, idiosyncrasy (G6PD), <b>allergy</b>, pseudoallergy (morphine hives).</p>
<p><span class="k">Immediate allergy fades: 80% are no longer allergic after 10 years.</span> Delayed reactions last for life.</p>
`},
{t:"Venom (stinging insect) allergy", lo:[3,5], y:"H", h:`
<p class="why">Sting vignettes: classify the reaction, then decide on an EpiPen and venom immunotherapy (VIT).</p>
<table class="tbl"><tr><th>Reaction</th><th>Looks like</th><th>Management</th></tr>
<tr><td>Normal local</td><td>Pain and swelling at the site</td><td>Ice, analgesia</td></tr>
<tr><td><span class="k">Large local</span></td><td>Swelling <b>&gt;10 cm, continuous with the sting</b>, over 1–2 days</td><td>Antihistamine, cold compress. <span class="k">No testing or VIT</span> (low risk)</td></tr>
<tr><td>Systemic, skin only</td><td>Hives or flushing <b>away from</b> the sting site</td><td>EpiPen; VIT can be considered at any age</td></tr>
<tr><td><b>Systemic, beyond the skin</b></td><td>Wheeze, airway swelling, low BP</td><td><b>Epinephrine</b> + <span class="k">VIT</span> (cuts future risk to &lt;5%)</td></tr></table>
<p class="small">Yellow jackets are the usual culprit. Higher risk of a severe reaction: β-blockers, ACE inhibitors, older age, mast cell disorder. Avoiding perfume or colours doesn't help.</p>
`}
],
rr:["Gell-Coombs: I IgE (anaphylaxis, rhinitis) · II antibody vs cells (drug cytopenia) · III immune complex (serum sickness) · IV T cell (SJS/TEN, contact dermatitis).","Anaphylaxis = minutes to <1 h, usually ≥2 systems. IM epinephrine 1:1000 0.01 mg/kg (adult 0.3–0.5 mg) mid-outer thigh, repeat q5–15 min. Other drugs only after.","EpiPen Jr 0.15 mg (<30 kg, switch ~25 kg); EpiPen 0.3 mg. Hold 5 s, then 911.","AR: itch is pathognomonic. Intranasal steroid = foundation; 2nd-gen antihistamine; avoid Benadryl and decongestant sprays; immunotherapy.","Dual-antigen: skin sensitises, gut tolerises → introduce allergens at 4–6 months (LEAP).","Oral food challenge = gold standard. Milk/egg usually outgrown; peanut/nuts/fish rarely.","Type A ADR predictable; type B unpredictable (allergy). Immediate allergy wanes (80% gone at 10 y); delayed lasts for life.",">90% with a penicillin label aren't allergic. Skin test only for immediate reactions. Never re-challenge severe type II–IV (SJS).","Venom: large local >10 cm contiguous; VIT for systemic extracutaneous reactions (risk → <5%)."],
cards:[["Gell-Coombs type I mechanism + example?","IgE-mediated; anaphylaxis, allergic rhinitis."],["Type II mechanism + example?","Antibody (IgG/IgM) against cells; drug-induced hemolytic anemia/thrombocytopenia."],["Type III mechanism + example?","Immune complexes; serum sickness(-like) reaction."],["Type IV mechanism + example?","T-cell mediated (delayed); SJS/TEN, contact dermatitis."],["Timing of anaphylaxis onset?","Minutes; almost always within 1 hour."],["First-line treatment of anaphylaxis?","IM epinephrine (1:1000) in the mid-outer thigh."],["Epinephrine dose for anaphylaxis?","0.01 mg/kg IM of 1 mg/mL (1:1000); adult 0.3 mg, max 0.5 mg; repeat every 5–15 min."],["EpiPen Jr vs EpiPen dose?","0.15 mg (up to ~30 kg; switch at 25 kg) vs 0.3 mg."],["Mean time to arrest: iatrogenic, sting, food?","5, 15, 30 minutes."],["Pathognomonic symptom of allergic rhinitis?","Itching."],["Foundational treatment for allergic rhinitis?","Intranasal corticosteroid (daily)."],["Why avoid decongestant nasal sprays?","Rebound congestion (rhinitis medicamentosa)."],["Seasons: tree, grass, ragweed?","Trees Apr–May, grass May–Jun, ragweed Aug–Sep."],["Dual-antigen hypothesis?","Sensitisation via skin; tolerance via oral ingestion → introduce allergenic foods early."],["What did LEAP show?","Early peanut introduction in high-risk infants reduces peanut allergy."],["Gold-standard test for food allergy?","Oral food challenge."],["Which food allergies are usually outgrown?","Milk and egg."],["Type A vs type B ADR?","A = predictable, dose-related (toxicity, side effects). B = unpredictable (intolerance, idiosyncrasy, allergy, pseudoallergy)."],["Natural history of immediate drug allergy?","Wanes — ~80% not allergic after 10 years of avoidance."],["What % of penicillin-labelled patients are truly allergic?","<10% (>90% are not)."],["Penicillin skin testing is valid for which reactions?","Immediate (IgE, type I) only."],["Graded drug challenge?","10% of dose, wait, then remaining 90%."],["Who should never be re-challenged?","Patients with severe type II, III or IV reactions (e.g. SJS with mucosal blistering)."],["Define large local sting reaction.","Swelling >10 cm, contiguous with the sting, over 1–2 days."],["Who gets venom immunotherapy?","Patients with moderate–severe systemic (extracutaneous) reactions."],["Risk factors for severe sting reactions?","β-blockers, ACE inhibitors, elderly, frequent stings, mast cell disorder."]]},

{id:"w15-testing", title:"Understanding Allergy Testing", who:"Dr. Mark Kuprowski", y:3, mins:3,
big:"History is the best allergy test. Skin prick and serum IgE only confirm or refute IgE (type I) allergy and must be read against pre-test probability; challenges are the gold standard.",
los:["Describe the tools allergists use to diagnose type I allergy","Explain indications, limitations and interpretation of skin and serum IgE testing","Interpret test results in clinical context (pre-/post-test probability, likelihood ratios)","Describe oral and drug challenges"],
secs:[
{t:"History first, tests second", lo:[1,3], y:"H", h:`
<p class="why">This is the main message of the lecture, and questions test it: a test result can't overrule a convincing history.</p>
<ul><li><span class="k">The best allergy test is the clinical history</span>: which food, how fast (minutes), what symptoms, what treatment was needed.</li>
<li>Tests only check for <b>IgE (type I)</b> allergy. Use them to confirm or rule out what the history suggests. Don't test without suspicion.</li>
<li><b>Sensitisation ≠ allergy:</b> a positive test in someone who eats the food without symptoms means they should keep eating it.</li></ul>
<div class="case">Convincing: hives in minutes after yogurt → vomiting and wheeze → EMS gives epinephrine. Not convincing: redness around the mouth that faded, nothing else.</div>
`},
{t:"Skin testing", lo:[1,2], y:"H", h:`
<ul><li><b>Skin prick test:</b> <span class="k">positive = wheal ≥3 mm bigger than the negative control</span>. Always run a positive (histamine) and a negative (saline) control. Stop antihistamines beforehand.</li>
<li><span class="k"><b>Intradermal</b> tests are used for <b>drugs and venom</b>.</span></li>
<li>Drug skin testing is standardised only for <b>penicillin</b>, and only for <b>immediate</b> reactions.</li></ul>
`},
{t:"Serum-specific IgE (RAST/ImmunoCAP) & components", lo:[1,2], y:"H", h:`
<p>A blood test for allergen-specific IgE. Use it when skin testing isn't possible (eczema, can't stop antihistamines). False positives come from <span class="k"><b>cross-reactivity</b> (~70% protein similarity)</span>.</p>
<p><b>Component testing</b> asks about one protein: peanut <span class="k">Ara h 2</span> predicts true peanut allergy much better than whole-peanut tests.</p>
`},
{t:"Challenges: the gold standard", lo:[4], y:"H", h:`
<ul><li><span class="k">An oral challenge is the gold standard</span> when the history and tests don't agree.</li>
<li><b>Food:</b> increasing doses every 15–30 min up to a normal serving. <b>Drug:</b> one full dose, or 10% then 90%.</li>
<li><b>Double-blind placebo-controlled</b> challenges are the research gold standard when symptoms are subjective.</li>
<li>Do it under supervision; extra care with asthma, β-blockers or pregnancy.</li></ul>
`},
{t:"Likelihood ratios (concept, not calculation)", lo:[3], y:"M", h:`
<p>The concept you need: <span class="k"><b>post-test probability depends on pre-test probability</b></span>. A very convincing history plus a negative test still leaves a high chance of allergy.</p>
<div class="case">Milk anaphylaxis history (~95% pre-test) + negative skin test (−LR ≈ 0.2) → still ~75–80% likely allergic. Don't reassure; test further.</div>
<p class="small">+LR = Sn/(1−Sp); −LR = (1−Sn)/Sp. No calculations are expected.</p>
`}
],
rr:["Clinical history = best allergy test. Tests only for type I (IgE) allergy; they confirm/refute in context.","A negative test does not rule out allergy after a convincing anaphylaxis history (post-test still ~75%).","SPT positive = wheal ≥3 mm above negative control; needs + and − controls.","Intradermal = drugs & venom. Only penicillin skin testing is standardised; skin tests only for immediate drug reactions.","Serum IgE (RAST/ImmunoCAP): use when SPT not possible. Ara h 2 component best predicts peanut allergy.","False + from cross-reactivity (~70% homology) or spiked extracts; false − from low antigen, missing protein, age <2.","Challenges are the gold standard; DBPCFC for subjective symptoms."],
cards:[["Best allergy 'test'?","The clinical history."],["Allergy testing detects which hypersensitivity type?","Type I (IgE-mediated)."],["Positive skin prick test threshold?","Wheal ≥3 mm larger than the negative control."],["Why include positive and negative controls in SPT?","To ensure the test is valid (skin reacts to histamine, not to saline)."],["Intradermal testing is mainly used for?","Drugs and venom."],["Only drug with a standardised skin-test protocol?","Penicillin."],["Formula for +LR and −LR?","+LR = Sn/(1−Sp); −LR = (1−Sn)/Sp."],["Convincing anaphylaxis history but negative SPT — next?","Still likely allergic (~75%); further testing (serum IgE), consider other triggers."],["Best component test for peanut allergy?","Ara h 2 sIgE."],["Cross-reactivity typically requires ~what homology?","~70% protein homology."],["Two causes of false-negative food tests?","Insufficient/degraded antigen in extract; relevant protein missing; young age (<2)."],["Gold standard for food allergy diagnosis? For subjective symptoms?","Oral food challenge; double-blind placebo-controlled challenge."],["Two-step drug challenge?","10% of dose, wait, then the remaining 90%."]]},

{id:"w15-lenses", title:"Allergy Through Different Lenses", who:"Dr. Mark Kuprowski", y:1, mins:3,
big:"Pharmacist (advice & OTC treatment, no diagnosis) → family physician (presumptive diagnosis, plan, referral) → allergist (testing, confirmation, challenges, immunotherapy).",
los:["Walk through common allergy cases from the patient's perspective","Describe the role of each health professional along the pathway"],
secs:[
{t:"Who does what", lo:[2], y:"M", h:`
<table class="tbl"><tr><th>Provider</th><th>Role</th></tr>
<tr><td><b>Pharmacist</b></td><td>First contact for mild reactions; recommends non-sedating antihistamines; <b>doesn't diagnose</b></td></tr>
<tr><td><b>Family physician</b></td><td>Working diagnosis, epinephrine prescription, <b>referral</b></td></tr>
<tr><td><b>Allergist</b></td><td>Testing, challenges, immunotherapy</td></tr></table>
`},
{t:"Cases: Jax (egg) and Alex (rhinitis)", lo:[1], y:"L", h:`
<div class="case">Hives minutes after first egg, gone in 1 h → possible egg allergy: epinephrine auto-injector, avoid egg, <b>keep eating foods he already tolerates</b>, refer. Allergist confirms; a baked-egg challenge leads to an egg ladder. Usually outgrown.</div>

<div class="case">Spring itchy eyes and brain fog while taking Benadryl daily.</div>
<ul><li>The brain fog comes from the <b>sedating</b> antihistamine → switch to cetirizine + nasal steroid. Decongestant sprays cause rebound congestion.</li>
<li>Itchy mouth only with <b>raw</b> fruit or vegetables (cooked is fine) = oral allergy (food–pollen) syndrome. Very low anaphylaxis risk, so <b>no epinephrine needed</b>.</li></ul>
`}
],
rr:["Pharmacist: advice + OTC, no diagnosis. FP: presumptive diagnosis, epinephrine, referral. Allergist: testing, confirmation, challenges, immunotherapy.","Egg allergy: avoid egg, keep other foods, epinephrine, refer; baked egg → egg ladder; usually outgrown.","Sedating antihistamines cause brain fog; decongestant sprays cause rebound.","Food-pollen syndrome: itchy mouth with raw fruit/veg, cooked is fine, no epinephrine needed."],
cards:[["Which provider does NOT make a diagnosis in the allergy pathway?","Pharmacist."],["What is food-pollen (oral allergy) syndrome?","Oral itch from raw fruits/vegetables in pollen-allergic patients (e.g. birch); cooked foods tolerated."],["Does food-pollen syndrome need an epinephrine auto-injector?","No — anaphylaxis risk is very low."],["Why can most egg-allergic kids eat muffins?","Baking breaks down egg protein, making it less allergenic."],["What is rhinitis medicamentosa?","Rebound congestion from daily decongestant nasal spray."]]}
]},
{name:"2 · Autoimmunity", lectures:[
{id:"w15-autoimm", title:"Mechanisms of Autoimmunity & Clinical Autoimmunity", who:"Dr. Lillian Barra", y:3, mins:4,
big:"Tolerance is enforced centrally (deletion in thymus/marrow) and peripherally (anergy, deletion, Treg suppression). Autoimmunity = tolerance breaks — via genes (HLA class II), infections (mimicry, superantigens), injury, modified self-antigens, or dysregulation.",
los:["Define tolerance and autoimmunity","Describe central and peripheral tolerance of B and T cells","Explain mechanisms by which tolerance breaks down (incl. infections)","Describe genetic and other risk factors for autoimmune disease","Classify autoimmune diseases (organ-specific vs systemic; antibody vs T-cell vs mixed) and describe RA pathogenesis"],
secs:[
{t:"Tolerance", lo:[1,2], y:"H", h:`
<p class="why">Exams ask which option is a tolerance mechanism. The trap answer is molecular mimicry, which is how tolerance <i>breaks</i>.</p>
<p><b>Tolerance</b> = <span class="k">antigen-specific unresponsiveness to self</span>. Autoimmunity = tolerance failing.</p>
<table class="tbl"><tr><th>Level</th><th>Where</th><th>How</th></tr>
<tr><td><b>Central</b></td><td>Thymus (T cells), bone marrow (B cells)</td><td>Strongly self-reactive cells are <b>deleted</b> (apoptosis)</td></tr>
<tr><td><b>Peripheral</b></td><td>Lymph nodes, spleen</td><td><b>Anergy</b> (no signal 2), deletion, <b>Tregs</b> suppress</td></tr></table>
<p><b>T cells need 2 signals:</b> signal 1 = TCR + peptide-MHC; signal 2 = <b>CD28 ↔ B7</b>. <span class="k">CTLA-4</span> binds B7 and blocks signal 2 → anergy.</p>
<div class="mn"><span class="k">Abatacept = CTLA-4-Ig</span>. It mimics CTLA-4 to block signal 2, and is used in RA. (From past exams.)</div>
`},
{t:"5 ways tolerance breaks down", lo:[3], y:"H", h:`
<p class="why">Expect matching questions: example → mechanism.</p>
<table class="tbl"><tr><th>Mechanism</th><th>Example</th></tr>
<tr><td><b>Defective deletion</b></td><td><b>Fas/Fas ligand</b> mutations (apoptosis fails)</td></tr>
<tr><td><b>Infection</b>: superantigens (polyclonal activation)</td><td>Kawasaki disease</td></tr>
<tr><td><b>Infection</b>: <span class="k">molecular mimicry</span></td><td>Microbe antigen resembles self (see table below)</td></tr>
<tr><td><b>Release of sequestered antigen</b></td><td>Eye trauma or surgery → <b>uveitis</b></td></tr>
<tr><td><b>Modified self-antigen</b></td><td><span class="k">Citrullination → RA</span>; drug-induced lupus</td></tr>
<tr><td><b>Defective regulation</b></td><td>CD28 signalling outweighs CTLA-4; too few Tregs</td></tr></table>
`},
{t:"Molecular mimicry examples", lo:[3], y:"M", h:`
<table class="tbl"><tr><th>Microbe</th><th>Self target</th><th>Disease</th></tr>
<tr><td>HSV glycoprotein</td><td>ACh receptor</td><td>Myasthenia gravis</td></tr>
<tr><td><span class="k"><i>P. gingivalis</i> enolase</span></td><td>Enolase</td><td>RA</td></tr>
<tr><td><i>Klebsiella</i></td><td>HLA-B27</td><td>Ankylosing spondylitis</td></tr>
<tr><td>Coxsackie B</td><td>Myocardium</td><td>Myocarditis</td></tr>
<tr><td>HBV</td><td>Myelin basic protein</td><td>MS</td></tr></table>
`},
{t:"Clinical autoimmunity: who gets it", lo:[4], y:"H", h:`
<ul><li>About 1 in 30 people; <b>genes + environment</b>.</li>
<li>Strongest genetic link: <span class="k">MHC class II (HLA)</span>.</li>
<li>Mostly <b>female</b>; age, smoking, infection and diet also matter.</li></ul>
`},
{t:"Classifying autoimmune disease", lo:[5], y:"H", h:`
<table class="tbl"><tr><th>Mechanism</th><th>Disease → target</th></tr>
<tr><td><b>Antibody</b></td><td>Myasthenia gravis → <b>ACh receptor</b> · Graves' → <b>TSH receptor</b> · SLE → <b>dsDNA</b> · autoimmune hemolytic anemia → RBCs</td></tr>
<tr><td><b>T cell</b></td><td>Type 1 diabetes → β cells · MS → myelin</td></tr>
<tr><td><b>Mixed</b></td><td><span class="k"><b>Rheumatoid arthritis</b></span></td></tr></table>
<p class="small"><span class="k">Organ-specific (MS, Graves', T1DM, MG) vs systemic (SLE, RA)</span>.</p>
`},
{t:"Rheumatoid arthritis pathogenesis", lo:[5], y:"H", h:`
<p class="why">RA risk-factor questions come up every year. The pathway explains each risk factor.</p>
<p><span class="k">Smoking</span> and <span class="k">periodontal disease</span> (<i>P. gingivalis</i>) turn self-proteins into <b>citrullinated</b> proteins. People who carry the HLA-DRB1 <span class="k">"shared epitope"</span> present these citrullinated peptides to T cells, so B cells start making <span class="k">ACPA</span> (antibodies specific for RA), and the joints are destroyed.</p>
<p><b>Risk factors:</b> female (3:1), family history / shared epitope, smoking, periodontal disease.</p>
`}
],
rr:["Tolerance = antigen-specific unresponsiveness to self. Central: high-affinity self-reactive cells deleted in thymus/marrow. Peripheral: anergy, deletion, Treg suppression.","T-cell activation: signal 1 (TCR–MHC) + signal 2 (CD28–B7). CTLA-4 blocks signal 2 → anergy.","Breakdown: defective deletion (Fas), infection (superantigen → Kawasaki; mimicry), sequestered antigen (uveitis), modified antigen (citrullination → RA; drug-induced SLE), dysregulation.","Strongest genetic link = HLA class II. AS–B27 (90×, M>F). SLE–DR3 (F 10–20:1). T1D–DR3/DR4. MS–DR2. RA–DRB1.","Antibody: AIHA, MG (AChR), Graves (TSHR), SLE (dsDNA). T cell: T1D, MS. Mixed: RA.","RA: shared epitope + smoking/P. gingivalis → citrullination → ACPA."],
cards:[["Define immune tolerance.","Antigen-specific immunological unresponsiveness to self antigens."],["Central tolerance: fate of high-affinity self-reactive lymphocytes?","Deleted by apoptosis (thymus for T, bone marrow for B)."],["3 mechanisms of peripheral tolerance?","Anergy, deletion, suppression (Tregs)."],["Signal 1 and signal 2 for T-cell activation?","1: TCR binds peptide–MHC. 2: CD28 binds B7 (CD80/86)."],["Role of CTLA-4 (CD152)?","Binds B7, blocks co-stimulation → anergy."],["Disease linked to superantigens?","Kawasaki disease."],["What is molecular mimicry?","Microbial antigens resemble self antigens → cross-reactive autoimmunity."],["Autoimmunity from release of sequestered antigen — example?","Uveitis (often transient)."],["Post-translational modification central to RA?","Citrullination."],["Strongest genetic association in autoimmunity?","MHC class II (HLA) genes."],["HLA-B27 disease and relative risk?","Ankylosing spondylitis, ~90×."],["Which autoimmune disease is more common in men?","Ankylosing spondylitis (F:M 0.3)."],["F:M ratio in SLE?","10–20:1."],["HLA associated with type 1 diabetes?","DR3/DR4."],["Antibody targets: MG, Graves, SLE?","MG: acetylcholine receptor. Graves: TSH receptor. SLE: dsDNA."],["T-cell-mediated autoimmune diseases?","Type 1 diabetes, multiple sclerosis."],["Mixed antibody + T-cell autoimmune disease?","Rheumatoid arthritis."],["RA-specific autoantibody?","ACPA (anti-citrullinated peptide antibodies)."],["Environmental triggers of RA?","Smoking; Porphyromonas gingivalis (periodontal disease)."]]},

{id:"w15-autoapproach", title:"Approach to Autoimmune Disease", who:"Dr. Mark Kuprowski", y:1, mins:3,
big:"Autoimmunity appears in every specialty. Keep it on your differential, look for the pattern (joints, duration, serology, response), confirm with antibodies/biopsy, then replace what's lost or suppress the immune response.",
los:["Define autoimmunity","Describe a general approach to suspecting and diagnosing autoimmune disease","Outline general treatment strategies"],
secs:[
{t:"Approach, diagnosis & treatment", lo:[1,2,3], y:"M", h:`
<p class="why">The point of this lecture: keep autoimmune disease on your differential, because it shows up in every specialty.</p>
<ul><li>Over 80 diseases: type 1 diabetes, thyroid disease, Addison's, IBD, autoimmune hepatitis, RA, autoimmune hemolytic anemia.</li>
<li>To separate autoimmune from other causes (e.g. of joint pain), look at the <b>pattern</b>, <b>serology</b> (RF, autoantibodies), <b>duration</b> and <b>response to treatment</b>. If treatment fails, rethink the diagnosis.</li>
<li><span class="k">Females &gt; males.</span></li></ul>

<p><b>Diagnose:</b> clinical suspicion → autoantibodies → biopsy ± genetics.</p><p><b>Treat:</b> <b>replace</b> what's lost (thyroxine, insulin) or <b>suppress</b> the immune response: DMARDs, biologics such as <span class="k">rituximab (anti-CD20, B cells) for RA</span>.</p>
`}
],
rr:["Keep autoimmunity on the differential; use pattern, serology, duration, treatment response.","Females > males.","Diagnose: autoantibodies, biopsy, ± genetics.","Treat: replace (thyroxine, insulin) or suppress (DMARDs, biologics like rituximab anti-CD20)."],
cards:[["Two broad treatment strategies in autoimmunity?","Replace what is missing (L-thyroxine, insulin) or suppress the immune response (DMARDs, biologics)."],["Rituximab target?","CD20 (B cells) — used in RA."],["How is autoimmunity usually confirmed?","Autoantibodies in blood and/or biopsy."]]}
]},
{name:"3 · Vaccines", lectures:[
{id:"w15-aefi", title:"Vaccine Side Effects & AEFIs", who:"Dr. Mahshid Mohammadi", y:3, mins:3,
big:"Most post-vaccine symptoms are expected and mild. Know the timing of the dangerous ones (minutes = anaphylaxis; days = myocarditis; week = intussusception, febrile seizure), treat first, then report serious/unexpected events.",
los:["Recognise common side effects and important adverse events of common vaccines","Differentiate expected reactions from serious AEFIs and other conditions","Assess a post-vaccination patient using timing, features and history","Recognise and manage urgent AEFIs, especially anaphylaxis","Identify when an AEFI needs investigation, documentation and public-health reporting"],
secs:[
{t:"What is an AEFI?", lo:[1,2,3], y:"H", h:`
<ul><li>An AEFI is any medical event after immunisation. <span class="k">Timing alone does not prove the vaccine caused it.</span></li>
<li><b>Assess and treat the patient first</b>, then think about reporting.</li>
<li>Expected effects (sore arm, mild fever, aches for 1–2 days) need reassurance only.</li></ul>

<p>Record the vaccine, dose, site, and time of symptom onset; check vitals and ABCs; ask about prior reactions and other possible causes.</p>
`},
{t:"Vaccine-specific effects & timing", lo:[1,2], y:"M", h:`
<p>Most post-vaccine symptoms are expected and settle in 1–2 days. Use <b>timing</b> to spot the ones that need urgent assessment: <span class="k">minutes → anaphylaxis</span>, days after an mRNA COVID dose → myocarditis, within a week of rotavirus → intussusception, 7–10 days after a first MMRV → febrile seizure.</p>
`},
{t:"Fainting or anaphylaxis?", lo:[2,4], y:"H", h:`
<p class="why">A classic vignette. Use the heart rate and the response to lying down.</p>
<table class="tbl"><tr><th></th><th>Vasovagal syncope</th><th>Anaphylaxis</th></tr>
<tr><td>Onset</td><td>Seconds to minutes, around the needle</td><td>Minutes</td></tr>
<tr><td>Heart rate</td><td><span class="k">Slow</span></td><td><span class="k">Fast</span>, with low BP</td></tr>
<tr><td>Skin</td><td>Pale, clammy</td><td>Hives or angioedema (can be absent)</td></tr>
<tr><td>Airway</td><td>Normal</td><td>Wheeze, hoarse voice</td></tr>
<tr><td>Lying flat</td><td><b>Recovers quickly</b></td><td>Doesn't fix it</td></tr></table>
<p class="warn">If unsure and anaphylaxis is plausible → <b>give epinephrine</b>.</p>
`},
{t:"Anaphylaxis management", lo:[4], y:"H", h:`
<p>Same as any anaphylaxis (see <i>Approach to Allergy</i>): call for help, ABCs, then <span class="k">IM epinephrine 1 mg/mL, 0.01 mg/kg, max 0.5 mg, anterolateral thigh</span>. Repeat every 5 min if needed (slides also say 5–15). Lie the patient down, monitor, transfer. Antihistamines don't replace epinephrine.</p>
`},
{t:"Investigation, documentation & reporting", lo:[5], y:"M", h:`
<ul><li><b>Document:</b> product, dose, <b>lot number</b>, timing, findings, treatment, outcome.</li>
<li><b>Report</b> serious or unexpected events that follow vaccination without another clear cause. <span class="k">Proof of causation is not required.</span> In Ontario, report to the local public health unit. Routine mild effects don't need reporting.</li></ul>
<div class="case">9 days after a first MMRV: fever + brief seizure → assess, then consider reporting the AEFI.</div>
`}
],
rr:["AEFI = event after vaccination; timing ≠ causation. Treat first, then decide on reporting.","Expected: sore arm, redness, fatigue, headache, myalgia, low fever.","MMR/MMRV fever/rash ~1 week; MMRV dose 1 febrile seizure 7–10 days.","Minutes → anaphylaxis. Days after COVID vaccine → myocarditis/pericarditis. ≤1 week after rotavirus → intussusception.","Syncope: bradycardia, pale, better supine. Anaphylaxis: hives, wheeze, hypotension (skin may be absent). Unsure → epinephrine.","Epi 1 mg/mL 0.01 mg/kg IM (max 0.5 mg) anterolateral thigh, repeat q5 min. Antihistamines don't replace it.","Report serious/unexpected events with temporal link, no alternative cause — causation proof not required — to the local PHU (Ontario)."],
cards:[["Does a temporal link prove a vaccine caused an event?","No — timing alone does not establish causation."],["When does fever/rash typically follow MMR/MMRV?","About 1 week after vaccination."],["MMRV first dose: febrile seizure window?","7–10 days after vaccination."],["Serious AEFI to consider after rotavirus vaccine?","Intussusception (within a week): episodic abdominal pain, vomiting, bloody stool."],["Chest pain days after COVID-19 mRNA vaccine → consider?","Myocarditis/pericarditis."],["Syncope vs anaphylaxis: heart rate clue?","Syncope → bradycardia, improves supine; anaphylaxis → hypotension with tachycardia, hives/wheeze."],["Epinephrine dose for vaccine anaphylaxis?","1 mg/mL IM 0.01 mg/kg (max 0.5 mg) mid anterolateral thigh; repeat every 5 min."],["Can antihistamines replace epinephrine?","No."],["Reporting threshold for AEFIs?","Serious or unexpected events with a temporal link and no clear alternative cause (proof of causation not required)."],["In Ontario, clinicians report AEFIs to?","The local public health unit."],["What must be documented for an AEFI?","Product, dose, lot, time, symptoms, objective findings, treatment, outcome."]]},

{id:"w15-hesitancy", title:"Vaccine Hesitancy: Case Application", who:"Dr. Michelle Barton", y:2, mins:3,
big:"Hesitancy ≠ refusal. Prepare, LISTEN to every concern, then answer honestly (never hide known adverse effects) with relatable risk comparisons, culturally appropriate language, and teach-back.",
los:["Identify factors contributing to vaccine hesitancy","Counsel vaccine-hesitant families (COVID-19 case)"],
secs:[
{t:"Definition & spectrum", lo:[1], y:"M", h:`
<p>WHO: <span class="k">delay in accepting, or refusing, vaccines despite their availability</span>. It's a spectrum: accept all → hesitant → refuse. Only ~3% of parents refuse; ~19% are hesitant, and those are the people you can reach.</p>
<div class="case">Simba, 13, with sickle cell disease. His pregnant aunt took an unpaid day off to come → <b>hesitant, not refusing</b>.</div>
`},
{t:"Factors driving hesitancy", lo:[1], y:"M", h:`
<p><b>Distrust</b> (past experiences, mixed messages, historical racism like Tuskegee) · <b>fear of harm</b> ("made too fast") · <b>no perceived personal risk</b> · <b>belief the disease isn't real or serious</b>. Plus practical barriers: language, misinformation.</p>
`},
{t:"Counselling approach", lo:[2], y:"H", h:`
<p class="why">Questions ask for the <i>best</i> response to a hesitant parent. It's almost always: listen first, then answer honestly.</p>
<ol class="steps"><li><b>Prepare:</b> immunisation history, risk factors, an <b>interpreter</b>, the facts</li>
<li><b>Listen</b> to all their concerns first</li>
<li><b>Ask what they know</b></li>
<li><b>Respond</b> at their level, in a culturally appropriate way. <span class="k">Be honest, and never minimise or hide known side effects.</span> Make their personal risk clear</li>
<li><b>Check understanding</b> with teach-back</li></ol>
<div class="warn">Wrong: leaving out the myocarditis risk in case they refuse. Right: say side effects happen, are rare, and that the benefit outweighs the risk.</div>
`},
{t:"Facts for the conversation", lo:[2], y:"L", h:`
<ul><li><b>mRNA myocarditis:</b> rare, mostly young males, within ~2 weeks of dose 2, usually mild. Past myocarditis doesn't raise the risk.</li>
<li><b>Viral-vector clots:</b> ~10 per million; COVID itself causes far more clots.</li>
<li>Serious allergic reaction ≤11 per million. No magnets; menstruation and breastfeeding aren't reasons to delay.</li></ul>
`}
],
rr:["Hesitancy = delay/refusal despite availability. ~3% refuse, ~19% hesitant.","Drivers: distrust (Tuskegee, mixed messages), fear of harm (too fast, not like me), no perceived risk, disease not real.","Counsel: prepare (interpreter, facts), LISTEN first, assess knowledge, respond honestly and culturally, check understanding, teach-back.","Never hide known AEs — admit, say rare, compare, show benefit > risk.","mRNA myocarditis: rare, males, within 2 weeks of dose 2, mostly mild, hold further doses. Prior myocarditis doesn't raise risk.","Physicians and parents can both report AEFIs."],
cards:[["WHO definition of vaccine hesitancy?","Delay in acceptance or refusal of vaccines despite availability of vaccination services."],["Proportion of parents who are refusers vs hesitant?","~3% refusers; ~19% hesitant."],["Four drivers of COVID-19 vaccine hesitancy?","Distrust, fear of vaccine harm, no perceived disease risk, belief the disease isn't real."],["First step in the counselling conversation?","Let them speak and LISTEN to all their concerns."],["Should you hide the myocarditis association to avoid refusal?","No — be honest; explain it's rare, compare risks, show benefit outweighs risk."],["Post-mRNA myocarditis: who, when?","Mostly young males, within ~2 weeks after dose 2."],["What to do with further doses after vaccine myocarditis?","Hold further COVID-19 vaccine doses."],["Does prior myocarditis increase post-vaccine myocarditis risk?","No."],["Who can report an AEFI?","Physicians and parents (both)."],["Technique to confirm understanding?","Pause, check understanding, have them summarise (teach-back)."]]}
]}
]});

/* ============ EXAM CALIBRATION LAYER ============
   From the Block 4 QBank + last year's notes: how each lecture is asked,
   what to know cold, what to recognise, and what to skip. */
B4.cal={
"w13-class":{exam:{"ask":"Lab-result or patient vignettes: ‘blood culture shows GPC in clusters…’, ‘a newborn with meningitis…’, ‘a motile non-fermenter with blue-green pigment…’. You name the bug or the next step.","know":["Gram stain result → likely organism → next step (the big table)","Coagulase: S. aureus (+) vs CoNS (−). Catalase: Staph (+) vs Strep (−)","CoNS in 1 bottle = contaminant; S. aureus in blood = always treat","GBS = neonatal meningitis; S. pneumoniae = #1 CAP; E. coli = #1 UTI","Clostridium species → disease; Mycoplasma has no wall; mycobacteria are acid-fast","Fungi: ergosterol membrane (drug target); Aspergillus = hyphae (mould)"],"recog":["Hemolysis patterns (α/β/γ)","Virulence factor names (Protein A, M-protein, SpyCEP)","Baltimore groups (know HIV = retrovirus, influenza = (−)RNA)"],"skip":"The long lists of rare genera (Nocardia, Actinomyces, Cutibacterium, Bordetella, Vibrio…) and peptidoglycan chemistry."}},
"w13-microbiome":{exam:{"ask":"Scenario labelling: ‘an elderly woman with no symptoms grows E. coli in urine — colonisation or infection?’; ‘viridans strep from the mouth causes endocarditis’.","know":["Commensal vs coloniser vs infection vs dysbiosis (apply to a case)","Sterile sites: blood, CSF, lower airways, bladder — any growth matters","Commensals cause disease when they reach the wrong place (viridans → endocarditis)"],"recog":["Major gut phyla, Lactobacillus in vagina"],"skip":"Microbiome research methods."}},
"w13-transmission":{exam:{"ask":"Match an intervention to the chain link it breaks; pick droplet vs airborne for a named disease; define virulence/pathogenicity/herd immunity.","know":["6 chain links + an intervention for each (hand hygiene → mode of transmission; vaccination → susceptible host)","Droplet ≥5 µm, <2 m vs airborne <5 µm, stays suspended (TB, measles, varicella)","Pathogenicity (can it cause disease) vs virulence (how severe) vs invasiveness"],"recog":["Common vehicle vs vector transmission","AGMP list"],"skip":"Detailed AGMP lists."}},
"w13-ipac":{exam:{"ask":"‘What PPE for a patient with X?’ (mumps, C. diff, TB, norovirus) and donning/doffing order.","know":["Hand hygiene = single most important measure","Precautions by disease: droplet (mumps, influenza), contact (C. diff, MRSA), airborne (TB, measles, varicella)","C. diff and norovirus: soap and water (spores/naked virus resist alcohol)","Gloves on last, off first"],"recog":["Hierarchy of controls","Outbreak alert levels"],"skip":"IPAC program structure and HAI statistics."}},
"w13-outbreak":{exam:{"ask":"Label a scenario (endemic vs epidemic vs outbreak), read an epi curve, and pick isolation vs quarantine.","know":["Sporadic / endemic / epidemic / outbreak / pandemic (e.g. persistently high TB on a reserve = endemic)","Isolation = sick people; quarantine = exposed but well","Epi curve: one sharp peak = common point source; successive peaks = propagated"],"recog":["Case definition, line list","Reportable disease concept"],"skip":"Full 10-step outbreak list and the Hep A case details."}},
"w13-lab":{exam:{"ask":"Specimen-handling vignettes: why was it rejected, which specimen is best, what does this serology mean.","know":["Collect before antibiotics (when it won't delay urgent care)","2 patient identifiers; unlabelled or leaking samples are rejected","Superficial swabs of ulcers/wounds aren't useful → deep tissue or aspirate","IgM = acute; IgG = past/immunity (paired sera: fourfold rise)","Parasites can't be cultured"],"recog":["Culture media names","ELISA vs PCR principles"],"skip":"Lab workflow phases."}},
"w13-interp":{exam:{"ask":"‘The result came back — what does it mean and do you treat?’ Contaminant vs pathogen, asymptomatic bacteriuria, mild diarrhea, CSF patterns.","know":["Blood cultures: volume matters most; ≥2 sets; CoNS in 1 set = contaminant","Asymptomatic bacteriuria: don't treat except pregnancy, urologic procedure, kids with reflux","Mild watery diarrhea (incl. traveller's) → supportive care; C. diff → test/treat if after antibiotics","Neonatal meningitis = GBS, E. coli, Listeria; adults = S. pneumoniae, N. meningitidis","S / I / R categories from MIC/breakpoint"],"recog":["CSF tube numbers","Lists of urethral flora"],"skip":"Sputum grading details."}},
"w13-abx":{exam:{"ask":"The heaviest-tested lecture. Pick the empiric drug for a vignette, spot the drug that does NOT cover a bug, match a resistance mechanism, name a toxicity.","know":["Empiric choices table (cellulitis, MRSA risk, UTI, intra-abdominal, CAP)","Ceftriaxone: no Pseudomonas, no Enterococcus. Penicillin: no S. aureus","Anaerobe cover = metronidazole (intra-abdominal)","C. diff → oral vancomycin; MRSA → vancomycin","Mechanisms: β-lactams bind PBPs; FQ = DNA gyrase; macrolides/clindamycin 50S; aminoglycosides/doxy 30S; TMP-SMX folate","Toxicities: aminoglycosides nephro/oto; vancomycin nephro; FQ tendons; clindamycin → C. diff","Resistance: MRSA mecA/PBP2a; ESBL; VRE D-Ala-D-Lac; Pseudomonas porins/efflux"],"recog":["Generations of cephalosporins beyond the named drugs","Rifamycins"],"skip":"Drug chemistry (ring structures)."}},
"w13-afav":{exam:{"ask":"One-fact recalls in a clinical frame: ‘drug for influenza’, ‘toxicity of IV acyclovir’, ‘why valacyclovir over acyclovir’, ‘azole + warfarin’.","know":["Influenza: oseltamivir (neuraminidase inhibitor, blocks release) or baloxavir","Acyclovir: guanosine analogue → viral DNA polymerase; IV can cause nephrotoxicity (hydrate)","Valacyclovir = prodrug with better oral bioavailability; valganciclovir = oral drug for CMV","Azoles inhibit CYP450 → ↑ warfarin effect (bleeding)","Terbinafine: squalene epoxidase. Echinocandins: β-glucan wall; poor CNS/eye/urine penetration. Amphotericin: nephrotoxic"],"recog":["Foscarnet (pyrophosphate analogue, for resistant CMV/HSV)"],"skip":"Dosing."}},
"w14-acute":{exam:{"ask":"Cardinal signs and why; match inflammation type to example; why an abscess needs draining.","know":["5 cardinal signs and their causes","Serous / fibrinous / suppurative / ulcer + one example each (fibrinous pericarditis after MI; abscess)","Abscess → incision & drainage: the avascular centre stops antibiotics reaching it"],"recog":["Microscopic features"],"skip":"Appendicitis case details."}},
"w14-chronic":{exam:{"ask":"Granuloma structure and purpose, the key cells, and the polyps/eosinophil case.","know":["Granuloma = activated (epithelioid) macrophages ± Langhans giant cells, ringed by T cells; purpose = wall off what can't be cleared","Caseating granuloma = TB; rule out TB before immunosuppression","Eosinophils in allergic chronic inflammation (nasal polyps)"],"recog":["Full granuloma differential"],"skip":"Lists of rare causes."}},
"w14-thermo":{exam:{"ask":"Rarely tested on its own. Shows up as the background to fever vs hyperthermia.","know":["Hypothalamus sets the set point; core vs shell","Normal ~37 °C (range 35.5–37.7)"],"recog":["Heat production vs loss mechanisms"],"skip":"Receptor physiology details."}},
"w14-fever":{exam:{"ask":"Fever vs hyperthermia; fever + rash emergencies; the approach to a febrile adult (qSOFA, 2 blood culture sets).","know":["Fever = raised set point (antipyretics work); hyperthermia = set point unchanged (they don't)","Fever + rash emergencies: necrotising fasciitis, meningococcemia, toxic shock, endocarditis","Approach: PPE → vitals/stable? → qSOFA → history/exam → 2 sets of blood cultures","Older adults may not mount a fever"],"recog":["FUO definition","Degree classification"],"skip":"Exhaustive DDx lists."}},
"w14-peds":{exam:{"ask":"Kawasaki features (one distractor isn't a feature); when to give antipyretics; febrile young infant workup; febrile UTI.","know":["Kawasaki = fever ≥5 days + CRASH (Conjunctivitis, Rash, Adenopathy, Strawberry tongue, Hands/feet). Hepatosplenomegaly is NOT a criterion","Antipyretics are for comfort only; they don't prevent febrile seizures","Young febrile infant → full septic work-up; LEG organisms","Febrile UTI in a child = pyelonephritis"],"recog":["MIS-C","Paediatric exam details"],"skip":"Skye case specifics."}},
"w14-older":{exam:{"ask":"Atypical presentation of infection in the elderly.","know":["Lower baseline temperature, blunted fever","Infection may present as delirium, falls or functional decline","Asymptomatic bacteriuria is common: don't treat"],"recog":["Immunosenescence details"],"skip":"—"}},
"w14-immcomp":{exam:{"ask":"Neutropenic fever management; which organism goes with which immune defect.","know":["Neutropenic fever = emergency → cultures + antipseudomonal β-lactam (pip-tazo, cefepime, meropenem) promptly","Defect → organism: neutropenia → Pseudomonas/GNB + fungi; asplenia → encapsulated bacteria; T-cell/HIV → opportunists","Asplenia: pneumococcal, meningococcal, Hib vaccines"],"recog":["Detailed organism lists"],"skip":"—"}},
"w14-sepsis":{exam:{"ask":"qSOFA vignettes (does this patient meet criteria?), septic shock definition, and which step of the chain of survival an action belongs to.","know":["Sepsis = life-threatening organ dysfunction from a dysregulated host response to infection","qSOFA ≥2 of: RR >22, SBP <100, altered mentation (slide wording)","Septic shock = hypotension that doesn't respond to fluids (needs vasopressors)","Chain: early recognition → early treatment (antibiotics) → source control → life support","Microcirculation dysfunction is the common pathway; high-risk groups"],"recog":["Failed targeted therapies"],"skip":"Archetypal case details."}},
"w14-immdef":{exam:{"ask":"Warning signs (adult vs child counts), defect ↔ infection pattern matching, HIV CD4 thresholds.","know":["Warning signs: adults ≥2 ear infections/yr; children ≥4 (need ≥2 signs)","Antibody defects → encapsulated bacteria, sinopulmonary; T-cell → viral/fungal/opportunistic","Selective IgA deficiency = most common, usually asymptomatic; CVID; SCID (TRECs on newborn screen)","CGD: NADPH oxidase → catalase-positive organisms; terminal complement → Neisseria","HIV: opportunists by CD4 (<200 PJP; <50 MAC/CMV); TB at any CD4; cryptococcus → HIV test + CSF CrAg"],"recog":["Drug-induced immunodeficiency table"],"skip":"Rare syndromes."}},
"w14-rash":{exam:{"ask":"Describe a lesion correctly and spot the patterns where location gives the diagnosis.","know":["Primary lesions by size: macule/patch, papule/plaque, vesicle/bulla, pustule, nodule; wheal lasts <24 h","Always check mucosae, palms and soles (secondary syphilis, hand-foot-mouth, etc.)"],"recog":["Secondary lesions, configurations"],"skip":"Provocation signs."}},
"w15-allergy":{exam:{"ask":"Type a reaction (SJS, hemolytic anemia, serum sickness); order the anaphylaxis steps; sting-reaction vignettes; food introduction; rhinitis management.","know":["Gell–Coombs: I IgE (anaphylaxis) · II antibody vs cells (hemolytic anemia) · III immune complex (serum sickness) · IV T cell (SJS, contact dermatitis)","Anaphylaxis: remove trigger → IM epinephrine (anterolateral thigh) → position/supportive care","Large local sting reaction (>10 cm, contiguous) → no testing or VIT needed. Systemic extracutaneous → epinephrine + VIT","Early introduction of peanut/egg at 4–6 months; sensitisation through skin, tolerance through gut","Perennial rhinitis → dust mite; daily 2nd-generation antihistamine / intranasal steroid","Never re-challenge a severe type II–IV reaction; >90% labelled penicillin-allergic aren't"],"recog":["Hygiene hypothesis","Venom reaction risk percentages"],"skip":"Hygiene hypothesis detail.","note":"Epinephrine max dose: these slides (and the AEFI lecture) give 0.5 mg IM for adults. Last year's notes say 0.3 mg, which is the adult auto-injector dose. If asked for the max IM dose, answer 0.5 mg."}},
"w15-testing":{exam:{"ask":"Testing logic: history first, what a positive SPT means, oral challenge as gold standard.","know":["The history is the best test. Only test when there is pre-test suspicion","SPT positive = wheal ≥3 mm above negative control; sensitisation ≠ allergy","Oral challenge = gold standard"],"recog":["Likelihood ratio concept","Component testing (Ara h 2)"],"skip":"LR calculations."}},
"w15-lenses":{exam:{"ask":"Rarely tested directly; supports the allergy cases.","know":["Oral allergy (food–pollen) syndrome"],"recog":["Provider roles"],"skip":"Case details."}},
"w15-autoimm":{exam:{"ask":"Tolerance mechanisms (one distractor isn't a tolerance mechanism), matching breakdown mechanisms to examples, RA risk factors, abatacept.","know":["Tolerance: central deletion (thymus/AIRE), peripheral anergy (no signal 2), Tregs. Molecular mimicry is a way tolerance BREAKS, not a tolerance mechanism","Breakdown examples: sequestered antigen release, modified self (citrullination → RA), defective deletion (Fas), molecular mimicry","RA risk: female, family history/HLA-DRB1 shared epitope, smoking, periodontal disease; ACPA","Abatacept = CTLA-4-Ig → blocks CD28–B7 (signal 2)"],"recog":["Individual mimicry pairs (HSV glycoprotein ↔ AChR, etc.)"],"skip":"—"}},
"w15-autoapproach":{exam:{"ask":"Lightly tested.","know":["Autoimmune disease is more common in females","Treatment ladder concept (e.g. rituximab anti-CD20)"],"recog":["—"],"skip":"—"}},
"w15-aefi":{exam:{"ask":"Fainting vs anaphylaxis after a vaccine; epinephrine route and dose; what must be reported.","know":["Vasovagal: pale, bradycardic, quick recovery when lying down. Anaphylaxis: hives, wheeze, tachycardia, hypotension","IM epinephrine 1 mg/mL, 0.01 mg/kg, max 0.5 mg, anterolateral thigh","Report AEFIs without needing proof of causation; timing alone doesn't prove causation","MMR fever/rash ~7–10 days later"],"recog":["Assessment frameworks"],"skip":"—"}},
"w15-hesitancy":{exam:{"ask":"Counselling stems: the best response to a hesitant parent.","know":["Hesitancy = delay or refusal despite availability (a spectrum)","Be honest about side effects; listen; use a presumptive, non-judgemental approach"],"recog":["Factors driving hesitancy"],"skip":"Statistics."}}
};

/* ============ LEARN IT FIRST ============
   A plain-English walkthrough of each lecture, read before the detailed notes.
   It explains the logic so the details have somewhere to hang.            */
B4.story={
"w13-class":`<p>Every infection question starts with "what kind of microbe is this?", because the answer tells you how to find it and how to kill it. There are four kinds: <b>bacteria</b>, <b>viruses</b>, <b>fungi</b> and <b>parasites</b>.</p>
<p><b>Bacteria</b> are sorted mainly by their cell wall. A thick wall soaks up purple dye on a Gram stain (Gram-positive); a thin wall with an extra outer membrane looks pink (Gram-negative). Add the shape (round cocci or rod-shaped bacilli) and the arrangement (clusters vs chains) and you have narrowed thousands of species to a handful. This matters at the bedside: the lab can phone you a Gram stain within hours, long before the culture grows, and you choose your antibiotic from it.</p>
<p>A few bacteria don't show up on a Gram stain at all. Mycoplasma has no wall, so wall-attacking drugs like penicillin can't work. Mycobacteria (TB) have a waxy wall and need a special acid-fast stain.</p>
<p><b>Viruses</b> are just genetic material in a protein coat and can only multiply inside our cells. Some wear a fatty envelope stolen from our cells; it dries out easily, so alcohol kills them. "Naked" viruses like norovirus are tougher and spread through hospitals.</p>
<p><b>Fungi</b> have ergosterol instead of cholesterol in their membranes. That difference is exactly what antifungal drugs exploit. They grow as single cells (yeasts, like Candida) or threads (moulds, like Aspergillus).</p>
<p><b>Parasites</b> can't be grown in the lab, so you find them by looking (blood smears for malaria, stool for eggs).</p>`,
"w13-microbiome":`<p>Your body is covered in microbes, and most of them are helping you. The question this lecture teaches you to answer is: <b>when is a microbe a problem?</b></p>
<p>A microbe in its normal home that isn't causing harm is a <b>commensal</b>. One living somewhere unusual but still causing no damage is a <b>coloniser</b>; you leave it alone. It's an <b>infection</b> only when the microbe is causing symptoms or tissue damage. That happens when normal flora gets somewhere it shouldn't (gut bacteria spilling into the abdomen, mouth bacteria landing on a heart valve) or when an outside pathogen invades. <b>Dysbiosis</b> is when the whole community shifts, as when antibiotics wipe out gut flora and C. difficile takes over.</p>
<p>The practical payoff: knowing who normally lives where lets you predict the bug when a barrier breaks, and stops you treating harmless growth. The classic example is bacteria in the urine of an elderly woman with no symptoms. That's colonisation, and it isn't treated.</p>`,
"w13-transmission":`<p>For an infection to spread, six things all have to happen in a row: there's a <b>bug</b>, it lives somewhere (a <b>reservoir</b>), it gets out (<b>portal of exit</b>), it travels (<b>mode of transmission</b>), it gets in (<b>portal of entry</b>), and it lands in someone who can catch it (<b>susceptible host</b>). This is the chain of infection. Break any single link and spread stops, which is why infection control works.</p>
<p>The link we break most often is how the bug travels. That's why <b>hand hygiene</b> is the single most important measure. The other big lever is making the host non-susceptible with <b>vaccination</b>.</p>
<p>How a bug travels decides the protection you need. Large respiratory droplets fall within about 2 metres, so a mask and eye protection are enough. Tiny airborne particles hang in the air and drift (TB, measles, chickenpox), so you need an N95 and a sealed negative-pressure room.</p>`,
"w13-ipac":`<p>Hospitals make people sick: about 1 in 31 patients has an infection they caught in hospital. This lecture is about the practical routine that prevents that.</p>
<p>Start with <b>routine practices</b> for every patient: clean your hands and ask yourself what you might touch or be splashed by, then wear the matching PPE. On top of that, if the patient has a known or suspected infection, add <b>precautions</b> matched to how it spreads: contact (gloves and gown), droplet (mask and eyes) or airborne (N95 and special room).</p>
<p>Two traps come up again and again. First, alcohol rub doesn't kill C. difficile spores or norovirus, so wash with <b>soap and water</b> for those. Second, take PPE off in an order that keeps your own hands and face clean: <b>gloves off first</b> (dirtiest) and the mask off last.</p>`,
"w13-outbreak":`<p>Public health asks one question: <b>are there more cases than we'd expect?</b> If the level is always the same, the disease is endemic. Above expected, it's an outbreak or epidemic. Spread across continents, it's a pandemic.</p>
<p>When an outbreak is suspected, the team confirms it and agrees on who counts as a case (the <b>case definition</b>). They list every case in a running table (the <b>line list</b>) and plot the cases by date (the <b>epi curve</b>). The curve's shape tells the story. A single sharp spike means everyone was exposed at once to one source, such as a contaminated buffet. Rising waves spaced one incubation period apart mean person-to-person spread.</p>
<p>Control relies on separating people. <b>Isolation</b> is for people who are sick. <b>Quarantine</b> is for people who were exposed but are still well.</p>`,
"w13-lab":`<p>Ordering a microbiology test is a chain too: the right specimen, collected the right way, sent to the right test. Most lab errors happen <b>before</b> the sample ever reaches the bench, from a wrong label, a poor sample or a sample taken after antibiotics.</p>
<p>A good specimen comes from where the infection actually is (tissue or fluid, not a surface swab that just picks up colonisers). It is collected before antibiotics and labelled with two identifiers.</p>
<p>Then choose the test by the question you need answered:</p>
<ul><li>"What is it, and what kills it?" → <b>culture</b>. It's slow, but it's the only test that gives you the organism to test antibiotics against.</li>
<li>"Is it there, fast?" → <b>PCR</b>.</li>
<li>"Has this person met it?" → <b>serology</b> (antibodies). IgM rises first (recent infection); IgG comes later and stays (past infection or immunity).</li></ul>`,
"w13-interp":`<p>Getting a result back isn't the end. The skill is deciding whether it <b>means infection</b>. Ask two questions every time: was it a good specimen, and does this organism belong at this site?</p>
<p>Three classic decisions:</p>
<ul><li>A skin bacterium in one blood culture bottle out of several is almost always a <b>contaminant</b>. S. aureus in blood is never ignored.</li>
<li>Bacteria in urine without symptoms is <b>asymptomatic bacteriuria</b>. Leave it, except in pregnancy and before urologic procedures.</li>
<li>Most diarrhea needs only fluids. Test for C. diff when it follows antibiotics.</li></ul>
<p>The CSF pattern tells bacterial from viral meningitis. Bacterial meningitis gives lots of neutrophils, low glucose (bacteria eat it) and high protein. The patient's age then tells you which bacteria to cover.</p>`,
"w13-abx":`<p>Antibiotic questions are clinical puzzles. To pick a drug you need to know four things: <b>is this bacterial, which bugs are likely, how sick is the patient, and which drug covers those bugs as narrowly as possible?</b></p>
<p>Timing depends on how sick the patient is. In septic shock or meningitis, treat immediately. In a stable but deep infection like osteomyelitis, get cultures first, because you'll be treating for weeks and need to know the bug. You start with a best guess (<b>empiric</b>), then narrow once cultures come back.</p>
<p>Learn antibiotics by their gaps, because exams ask "which drug does NOT cover…?":</p>
<ul><li>Penicillin doesn't cover S. aureus.</li><li>Ceftriaxone doesn't cover Pseudomonas or Enterococcus.</li><li>Ceftriaxone and vancomycin don't cover gut anaerobes, so intra-abdominal infections need metronidazole added (or a drug that covers anaerobes, like pip-tazo).</li><li>MRSA needs vancomycin.</li></ul>
<p>Bacteria fight back by changing the drug's target (MRSA), destroying the drug (ESBL), or keeping it out and pumping it away (Pseudomonas).</p>`,
"w13-afav":`<p>Fungi and viruses are harder to kill than bacteria because they're more like our own cells. The drugs work by hitting the few things that are different.</p>
<p><b>Antifungals:</b> fungi use ergosterol instead of cholesterol, and have a β-glucan wall. Azoles and terbinafine block ergosterol production, amphotericin punches holes where ergosterol sits, and echinocandins block the wall. Each has one fact you need: azoles raise other drug levels (warfarin), amphotericin hurts the kidneys, and echinocandins can't reach the eye or brain.</p>
<p><b>Antivirals</b> target virus-only enzymes. Acyclovir is a fake DNA building block that jams the herpes DNA polymerase; its "val-" version (valacyclovir) is the same drug, just absorbed better by mouth. Oseltamivir blocks the influenza neuraminidase, the enzyme that cuts new viruses loose from the cell, so they get stuck.</p>`,
"w14-acute":`<p>Inflammation is the body's rapid response to injury or infection: get blood, fluid and white cells to the problem fast. Every sign you see comes from what happens to the small blood vessels.</p>
<p>They <b>widen</b>, bringing more blood: red and hot. They <b>leak</b>, letting fluid into tissue: swelling. Chemical messengers like prostaglandins irritate nerves: pain. Together these cause loss of function. Neutrophils arrive first and eat bacteria; when they die in large numbers they form pus.</p>
<p>Pathologists name acute inflammation by what leaks out: pus (purulent), fibrin (fibrinous), watery fluid (serous), or a hole (ulcer). The practical rule is that an <b>abscess</b> (walled-off pus) has no blood flow in its centre. Antibiotics can't get in, so it must be drained.</p>`,
"w14-chronic":`<p>When the body can't clear a problem quickly, inflammation becomes chronic. That means weeks to months of ongoing damage and repair at the same time. The cells change too: instead of neutrophils you see <b>macrophages</b>, lymphocytes and plasma cells.</p>
<p>The signature structure is the <b>granuloma</b>, the body's way of walling off something it can't destroy. Activated macrophages cluster into a ball (sometimes fusing into giant cells) with a ring of T cells around it. A granuloma with a dead, cheesy centre (caseating) means TB until proven otherwise.</p>
<p>Because TNF helps hold granulomas together, blocking TNF with immunosuppressive drugs can release dormant TB. So you <b>always rule out TB first</b>. Eosinophils in chronic inflammation point to allergy or parasites, as in nasal polyps.</p>`,
"w14-thermo":`<p>Your hypothalamus works like a thermostat set to about 37 °C. Sensors in the skin and core report the temperature; if it's too low you shiver and narrow skin vessels to keep heat in, and if it's too high you sweat and widen skin vessels to lose it.</p>
<p>This lecture is mainly the background for the next one. In <b>fever</b> the thermostat itself is turned up, so at 37 °C you feel cold and shiver until you reach the new setting.</p>`,
"w14-fever":`<p>A high temperature can mean two very different things.</p>
<p>In <b>fever</b>, infection or inflammation releases cytokines. These trigger a prostaglandin (PGE₂) in the brain that turns the thermostat up. Because the thermostat moved, drugs that block prostaglandins (acetaminophen, ibuprofen) bring the temperature back down.</p>
<p>In <b>hyperthermia</b> (heat stroke, some drugs) the thermostat is normal; the body just can't get rid of heat fast enough. Antipyretics do nothing, so you have to cool the patient.</p>
<p>Approaching a febrile adult is a sequence:</p>
<ol><li>Protect yourself (PPE).</li><li>Check the patient is stable, using qSOFA to screen for sepsis.</li><li>Hunt for the source with history and exam.</li><li>Send two sets of blood cultures before antibiotics.</li></ol>
<p>Keep four fever-with-rash emergencies in mind (meningococcemia, necrotising fasciitis, toxic shock, endocarditis). Remember that older patients may barely mount a fever.</p>`,
"w14-peds":`<p>Children aren't small adults when it comes to fever. The younger the child, the less they can show you where an infection is, and the faster a serious one can spread. So <b>age drives the work-up</b>.</p>
<p>A young febrile infant usually gets a <b>full septic work-up</b> (blood, urine and spinal fluid) and antibiotics covering the three newborn killers: Listeria, E. coli and Group B strep. Older children who look well need a careful search for a source. In a child under 3 with no obvious source, check the urine, because a febrile UTI is a kidney infection.</p>
<p>Fever lasting <b>five days or more</b> should make you think of Kawasaki disease, which can damage the coronary arteries.</p>
<p>Fever-reducing medicine is for comfort; it doesn't prevent febrile seizures.</p>`,
"w14-older":`<p>Older adults are more likely to get infections (weaker barriers, weaker immune responses). They are also less likely to show the usual signs. Their baseline temperature is lower and their fever response is blunted, so a serious infection may show up only as <b>new confusion, a fall, or "just not coping"</b>.</p>
<p>Don't be falsely reassured by a normal temperature. Don't blame everything on a positive urine culture either, because many older people carry bacteria in their urine without infection.</p>`,
"w14-immcomp":`<p>The key idea: <b>each part of the immune system defends against particular organisms</b>. If you know which part is broken, you can predict the infection.</p>
<p>Chemotherapy wipes out neutrophils, which normally guard against bacteria (especially Gram-negatives like Pseudomonas) and later fungi. Fever in that situation (<b>febrile neutropenia</b>) is an emergency. Patients can look fine and crash within hours, so you take cultures and give an IV antibiotic that covers Pseudomonas within the hour.</p>
<p>The other patterns:</p>
<ul><li>No spleen → encapsulated bacteria, so these patients are vaccinated against them.</li><li>Weak T cells (HIV, transplant drugs) → viruses and opportunists like PJP and Cryptococcus.</li></ul>`,
"w14-sepsis":`<p>Sepsis isn't simply "infection in the blood". It's the <b>body's own overreaction</b> to an infection, which ends up damaging organs. The small blood vessels widen and leak, so blood pressure falls and tissues starve of oxygen. The result is confusion, low urine output, low oxygen and rising lactate. If fluids don't fix the blood pressure and drugs are needed to squeeze the vessels, that's <b>septic shock</b>.</p>
<p>Survival depends on four steps done fast, the <b>chain of survival</b>:</p>
<ol><li><b>Recognise</b> it: use qSOFA, and listen when family say "this isn't like them".</li>
<li><b>Give the right antibiotics early</b>. Every hour of delay in shock raises mortality.</li>
<li>Get <b>source control</b>: drain the pus, remove the infected line.</li>
<li><b>Support</b> failing organs with fluids, vasopressors and ventilation.</li></ol>`,
"w14-immdef":`<p>Everyone gets infections. An immunodeficiency is suspected when they're too <b>frequent, severe, unusual or hard to treat</b>. The "10 warning signs" give you thresholds; two or more means investigate.</p>
<p>Then use the pattern to find the broken part:</p>
<ul><li><b>Antibody (B-cell) problems</b> show up after 6 months of age, when the mother's antibodies run out. They cause repeated sinus, ear and chest infections with encapsulated bacteria.</li>
<li><b>T-cell problems</b> show up early in infancy with thrush, failure to thrive and odd opportunistic infections. SCID is the extreme form, now caught on newborn screening.</li>
<li><b>Phagocyte problems</b> cause abscesses.</li>
<li><b>Complement problems</b> cause recurrent Neisseria.</li></ul>
<p>Most immunodeficiency is actually <b>secondary</b>: caused by drugs, HIV or other illness. In HIV, the CD4 count tells you which infections to fear.</p>`,
"w14-rash":`<p>This lecture teaches a skill: describing a rash so precisely that someone else can picture it. A good description often gives you the diagnosis.</p>
<p>Build it like a sentence:</p>
<ol><li><b>What is the basic lesion?</b> Is it flat, raised or fluid-filled, and small or large? Touch it.</li>
<li>Describe its colour and surface.</li>
<li>Describe how lesions are <b>arranged</b> (rings, clusters, a band).</li>
<li>Say <b>where</b> they are.</li></ol>
<p>Location carries a lot of weight. Extensor surfaces suggest psoriasis; skin folds suggest eczema; one band on one side suggests shingles. Always check the mouth, eyes, palms and soles. A rash plus sore mouth and eyes after a new drug suggests SJS/TEN, a dermatologic emergency.</p>`,
"w15-allergy":`<p>Allergy is the immune system overreacting to something harmless. The four "types" of hypersensitivity describe <b>which part of the immune system does the damage</b>:</p>
<ul><li>Type I: IgE on mast cells, within minutes (anaphylaxis, hay fever).</li>
<li>Type II: antibodies attacking cells (a drug causing hemolytic anemia).</li>
<li>Type III: antibody-antigen clumps lodging in vessels (serum sickness).</li>
<li>Type IV: T cells, days later (SJS, contact dermatitis).</li></ul>
<p><b>Anaphylaxis</b> is type I across several body systems at once. The only first-line drug is <b>IM epinephrine in the thigh, given immediately</b>. Antihistamines don't stop airway swelling or shock.</p>
<p>For <b>food allergy</b>, the current understanding is that babies get sensitised through inflamed skin (eczema) and become tolerant by eating the food early. That's why peanut and egg are now introduced at 4–6 months.</p>
<p>For <b>stings</b>, the size and spread of the reaction decides whether venom immunotherapy is worth it.</p>
<p><b>Drug allergy labels</b> are often wrong. Most people labelled penicillin-allergic aren't.</p>`,
"w15-testing":`<p>Allergy tests answer a narrow question: <b>does this person have IgE against this thing?</b> Having IgE (sensitisation) is not the same as reacting to it (allergy). Plenty of people with a positive test eat the food without any trouble.</p>
<p>So the <b>history comes first</b>: what happened, how fast, and how bad. Tests are used to confirm or rule out what the history suggests. How much a result changes your mind depends on how likely the allergy was to begin with (pre-test probability). When the history and the test disagree, the answer comes from a supervised <b>oral challenge</b>.</p>`,
"w15-lenses":`<p>The same allergy looks different depending on who sees it.</p>
<ul><li>A pharmacist manages mild symptoms and recommends non-sedating antihistamines.</li>
<li>A family doctor makes a working diagnosis, prescribes epinephrine and refers.</li>
<li>An allergist tests, challenges and offers immunotherapy.</li></ul>
<p>The cases show common pitfalls. Sedating antihistamines (Benadryl) cause brain fog. An itchy mouth from raw fruit in pollen season is usually harmless oral allergy syndrome, not a dangerous food allergy.</p>`,
"w15-autoimm":`<p>Your immune system has to learn not to attack you. That's <b>tolerance</b>, and it happens in two places:</p>
<ul><li><b>Centrally</b>, in the thymus, T cells that react strongly to self are deleted.</li>
<li><b>Peripherally</b>, any that escape are kept quiet. A T cell needs two signals to switch on: recognising its target (signal 1) plus a "go" signal from CD28 (signal 2). Without signal 2 it switches off (anergy). Regulatory T cells also actively suppress others.</li></ul>
<p>Autoimmunity happens when these safeguards fail. Deletion can fail. A microbe that looks like self can trigger a cross-reaction (molecular mimicry). Hidden self-proteins can be exposed by injury. Self-proteins can be chemically changed so they look foreign (citrullination in RA).</p>
<p>Rheumatoid arthritis ties it together. People with certain genes (the HLA "shared epitope") who smoke or have gum disease make citrullinated proteins, form antibodies against them (ACPA) and develop joint destruction.</p>`,
"w15-autoapproach":`<p>Autoimmune diseases are common (over 80 types, more often in women) and show up in every specialty. Suspect one when the pattern doesn't fit infection or wear-and-tear, autoantibodies are present, and the course is chronic.</p>
<p>Treatment follows the damage. If an organ has stopped working, <b>replace</b> what it made (thyroid hormone, insulin). If the immune attack is ongoing, <b>suppress</b> it (DMARDs, biologics like rituximab).</p>`,
"w15-aefi":`<p>An AEFI is anything that happens after a vaccine. "After" doesn't mean "caused by"; you report events without needing proof.</p>
<p>The urgent skill is telling a <b>faint</b> from <b>anaphylaxis</b> when someone collapses in the clinic:</p>
<ul><li>A faint (vasovagal) slows the heart. The patient is pale and recovers quickly when lying flat.</li>
<li>Anaphylaxis speeds the heart and drops the blood pressure, often with hives or wheeze, and it doesn't settle on its own.</li></ul>
<p>If you're unsure, give IM epinephrine; it's far more dangerous to withhold it.</p>`,
"w15-hesitancy":`<p>Vaccine hesitancy is a spectrum, and most hesitant people aren't refusers. They're worried and want to be heard.</p>
<p>The approach that works is to <b>listen first</b>, find out what they already know, then answer honestly, including real side effects. Hiding risks destroys trust. Check understanding with teach-back.</p>`
};

/* ============ DECISION FLOWCHARTS ============
   Six charts that organise the whole block by how you'd think about a patient.
   q   = the question at the top        sum = the rules that apply to every branch
   br  = branches: n name, tell = how you know you're on this branch,
         l = lectures it draws on, r = rows [kind, html]
         kinds: tell · bug · test · do · watch · trap
   <span class="k"> = tested on past exams.                                     */
B4.charts=[
{id:"fever",title:"A patient has a fever",q:"Is it really fever, how sick are they, and who is the host?",
sum:["<b>First:</b> fever (set point ↑, antipyretics work) or hyperthermia (set point normal, cool them)?",
"<b>Then, in order:</b> PPE → stable? → who is the host → where is the source → <span class='k'>2 sets of blood cultures</span> before antibiotics.",
"<b>qSOFA</b> (1 point each): <span class='k'>RR &gt;22 · SBP &lt;100 · new confusion</span>. ≥2 → treat as sepsis now: Recognise → Antibiotics → Source control → Life support."],
br:[
{n:"Hyperthermia",tell:"Heat, exertion or a drug; feels hot; no response to acetaminophen",l:["w14-fever","w14-thermo"],r:[
["do","Cool the patient: remove from heat, external cooling, fluids"],
["trap","<span class='k'>Antipyretics: the set point is normal, so there's nothing to lower</span>"]]},
{n:"Adult",tell:"≥38 °C with a likely trigger",l:["w14-fever","w14-sepsis"],r:[
["tell","Ask: focus, travel (malaria), MRSA risks (prior MRSA, PWID, dialysis)"],
["test","CBC, CRP, lactate, blood cultures ×2, urine; CXR, LP or imaging by focus"],
["watch","<span class='k'>Hypotension despite fluids = septic shock → vasopressors</span>"],
["do","Septic → fluids + empiric antibiotics after cultures; every hour of delay in shock costs ~8% survival"]]},
{n:"Young infant",tell:"Can't localise; may look well yet be bacteremic",l:["w14-peds"],r:[
["tell","Birth history: maternal GBS, membranes ruptured &gt;18 h, chorioamnionitis"],
["test","<span class='k'>Full septic work-up: blood + urine + CSF</span>"],
["do","<span class='k'>Antibiotics for LEG: <i>Listeria</i>, <i>E. coli</i>, GBS</span>"],
["trap","Bag urine is contaminated → catheter or suprapubic aspirate"]]},
{n:"Child",tell:"Look for the focus and count the days",l:["w14-peds"],r:[
["tell","Ears, throat, chest, skin, joints, urine"],
["watch","<span class='k'>≥5 days → Kawasaki (CRASH)</span>. Under 3 with no source → urine: <span class='k'>febrile UTI = pyelonephritis</span>"],
["do","Antipyretics only if uncomfortable"],
["trap","<span class='k'>They don't prevent febrile seizures</span>; don't alternate drugs"]]},
{n:"Older adult",tell:"Lower baseline, blunted fever",l:["w14-older"],r:[
["watch","<span class='k'>Infection may show only as delirium, falls or decline</span>"],
["trap","<span class='k'>Blaming a positive urine</span>: asymptomatic bacteriuria is common → keep looking"]]},
{n:"Immunocompromised",tell:"Chemo (ANC &lt;0.5), no spleen or sickle cell, HIV",l:["w14-immcomp","w14-immdef"],r:[
["bug","Neutropenia → GN rods incl. <i>Pseudomonas</i>, later fungi · no spleen → encapsulated · T cell/HIV → PJP, <i>Crypto</i>, CMV"],
["do","<span class='k'>Febrile neutropenia: cultures + IV antipseudomonal β-lactam within 1 h</span> (pip-tazo, cefepime, meropenem); + vanc for line, skin, pneumonia or instability"],
["watch","Still febrile after 4–7 days → add an antifungal"]]}],
foot:"Fever + rash: see <a href=\"#chart-rash\">Describe the rash</a>. Fever + immune defect patterns: see <a href=\"#chart-immune\">Immune system</a>."},

{id:"rash",title:"Describe the rash, then find the emergency",q:"What do you see, and is it dangerous?",
sum:["<b>Describe before you diagnose:</b> lesion → size, colour, surface → arrangement → distribution.",
"<b>Always</b> press it (does it blanch?), and check the <span class='k'>mouth, eyes, palms and soles</span>.",
"<b>Danger signs:</b> looks unwell · doesn't blanch · pain out of proportion · mucosa involved · low BP."],
br:[
{n:"Flat or raised, blanching",tell:"Macule/patch (flat) · papule/plaque (raised) · nodule (deep)",l:["w14-rash"],r:[
["tell","Extensors + silvery scale → psoriasis · flexures → eczema · annular → tinea · sun-exposed face → lupus"],
["watch","Palms and soles → secondary syphilis, erythema multiforme, hand-foot-mouth, RMSF"]]},
{n:"Fluid-filled",tell:"Vesicle (&lt;1 cm) · bulla (&gt;1 cm) · pustule (pus)",l:["w14-rash","w13-afav"],r:[
["tell","Grouped on a red base → HSV · <span class='k'>one dermatome, stops at the midline → zoster</span>"],
["do","HSV/VZV → acyclovir or valacyclovir"],
["watch","<span class='k'>Blistering + mouth/eye sores after a new drug → SJS/TEN</span>: stop the drug, never re-challenge"]]},
{n:"Doesn't blanch",tell:"Petechiae or purpura",l:["w14-fever","w13-class"],r:[
["watch","<span class='k'>Fever + unwell ± neck stiffness → meningococcemia</span>"],
["do","Cultures + ceftriaxone now; droplet precautions"],
["tell","Palpable purpura = vasculitis"]]},
{n:"Red, hot, spreading",tell:"Cellulitis (<i>S. aureus</i>, GAS) unless…",l:["w14-sepsis","w13-abx"],r:[
["watch","<span class='k'>Pain out of proportion + tachycardia → necrotising fasciitis</span> (usually GAS)"],
["do","Emergency surgery + vanc + pip-tazo + clindamycin"],
["tell","Cellulitis is a clinical diagnosis: swabs aren't needed"]]},
{n:"Sunburn-like or peeling",tell:"Diffuse red rash with fever",l:["w14-fever","w14-peds"],r:[
["watch","+ low BP → <span class='k'>toxic shock</span> (<i>S. aureus</i>/GAS toxins): resuscitate, remove the source"],
["watch","Child, fever ≥5 days + CRASH → <span class='k'>Kawasaki</span> → treat to prevent coronary aneurysm"]]},
{n:"Wheals (hives)",tell:"Itchy, each lasts &lt;24 h",l:["w15-allergy"],r:[
["watch","Minutes after a trigger + airway or BP involved → anaphylaxis"],
["do","<span class='k'>IM epinephrine first</span>; antihistamines only after"]]}],
foot:"Fever + new murmur ± splinter haemorrhages (PWID, dental work) → endocarditis: 2–3 sets of blood cultures before antibiotics."},

{id:"bugdrug",title:"Which bug, which test, which drug?",q:"From the lab result to the narrowest drug that works",
sum:["<b>Gram stain in hours</b> → likely bug → empiric drug. <b>Culture in days</b> → susceptibilities → narrow.",
"<b>Is it real?</b> <span class='k'>CoNS in 1 of several blood sets = contaminant</span> · <i>S. aureus</i> in blood = always real · <span class='k'>asymptomatic bacteriuria = don't treat</span> (except pregnancy, before urology).",
"<b>Pick the test:</b> culture (bug + susceptibilities) · PCR (fast, targeted) · serology (<span class='k'>IgM acute, IgG immune</span>)."],
br:[
{n:"GP cocci in clusters",tell:"Staph: catalase +",l:["w13-class","w13-interp","w13-abx"],r:[
["bug","<span class='k'>Coagulase + = <i>S. aureus</i>; − = CoNS</span>"],
["tell","Abscess, cellulitis, bacteremia, endocarditis (PWID), bone, lines"],
["do","MSSA → cefazolin/cloxacillin (oral cephalexin) · <span class='k'>MRSA → vancomycin IV</span>; TMP-SMX or doxy orally"],
["trap","<span class='k'>Penicillin and amoxicillin miss <i>S. aureus</i></span>. MRSA = mecA → PBP2a."]]},
{n:"GP cocci in chains/pairs",tell:"Strep or Enterococcus: catalase −",l:["w13-class","w13-abx"],r:[
["bug","GAS throat/skin/nec fasc · <span class='k'>GBS newborn</span> · <span class='k'><i>S. pneumoniae</i> CAP</span>, meningitis · viridans endocarditis · Enterococcus UTI, abdomen"],
["do","<span class='k'>GAS → penicillin (never resistant)</span> · pneumococcus → ceftriaxone"],
["trap","<span class='k'>Cephalosporins miss Enterococcus</span> → amoxicillin. VRE (D-Ala-D-Lac) → linezolid, daptomycin"]]},
{n:"GP rods",tell:"<i>Clostridium</i> (anaerobic, spores), <i>Listeria</i>",l:["w13-class","w13-ipac"],r:[
["bug","<span class='k'><i>difficile</i> colitis</span> · <i>tetani</i> spastic · <i>botulinum</i> flaccid · <i>perfringens</i> gangrene · <i>Listeria</i>: newborn, pregnant, elderly"],
["do","<span class='k'><i>C. diff</i> → oral vancomycin, contact precautions, soap and water</span> · <i>Listeria</i> → add ampicillin"],
["trap","Cephalosporins miss <i>Listeria</i>"]]},
{n:"GN cocci",tell:"<i>Neisseria</i> (diplococci)",l:["w13-class","w14-immdef"],r:[
["bug","Meningococcus (fever + petechiae), gonorrhea"],
["do","Ceftriaxone; droplet precautions for meningococcus"],
["watch","Recurrent <i>Neisseria</i> → check terminal complement"]]},
{n:"GN rods",tell:"Enterobacterales, <i>Pseudomonas</i>, <i>Bacteroides</i>",l:["w13-class","w13-abx"],r:[
["bug","<span class='k'><i>E. coli</i> = #1 UTI</span> · <i>Pseudomonas</i>: burns, CF, ICU, neutropenia · <i>Bacteroides</i>: abdomen"],
["do","Cystitis → nitrofurantoin, TMP-SMX · <span class='k'>abdomen → ceftriaxone + metronidazole</span> (or pip-tazo) · <i>Pseudomonas</i> → pip-tazo, ceftazidime, cefepime, meropenem"],
["trap","<span class='k'>Ceftriaxone misses <i>Pseudomonas</i> and anaerobes</span> · ESBL destroys ceftriaxone → carbapenem"]]},
{n:"Not on Gram stain",tell:"No wall, intracellular, acid-fast, fungus or virus",l:["w13-class","w13-afav","w13-lab"],r:[
["test","AFB stain (TB) · PCR/serology (<i>Mycoplasma</i>, <i>Chlamydia</i>) · fungal stain · viral PCR"],
["do","Atypicals → macrolide/doxy (admitted CAP: ceftriaxone + azithro) · TB → RIPE · <i>Candida</i> → fluconazole; candidemia → echinocandin · HSV → acyclovir · flu → oseltamivir"],
["trap","<span class='k'>β-lactams can't kill <i>Mycoplasma</i></span> (no wall)"]]}],
foot:"<b>Meningitis:</b> CSF with <span class='k'>neutrophils, low glucose, high protein = bacterial</span>; lymphocytes + normal glucose = viral. Newborn → GBS, <i>E. coli</i>, <i>Listeria</i> · child/adult → pneumococcus, meningococcus · &gt;50 or immunocompromised → add <i>Listeria</i>."},

{id:"spread",title:"Stop the spread",q:"How does it travel, and what blocks it?",
sum:["<b>Chain:</b> agent → reservoir → exit → <b>mode</b> → entry → <b>host</b>. <span class='k'>Hand hygiene breaks the mode</span> (the single most important measure); vaccination protects the host.",
"<b>Routine practices for everyone</b>, then add precautions by route.",
"<b>PPE on:</b> HH → gown → mask → eyes → gloves. <span class='k'><b>Off:</b> gloves first</span> → gown → HH → eyes → mask → HH."],
br:[
{n:"Contact",tell:"Hands, surfaces, equipment (most common)",l:["w13-transmission","w13-ipac"],r:[
["bug","<span class='k'><i>C. diff</i>, MRSA</span>, norovirus, RSV, diarrhea"],
["do","Gloves + gown"],
["trap","<span class='k'>Alcohol rub for <i>C. diff</i> or norovirus</span> → spores and naked viruses survive → soap and water"]]},
{n:"Droplet",tell:"≥5 µm, falls within 2 m",l:["w13-transmission","w13-ipac"],r:[
["bug","Influenza, pertussis, <span class='k'>mumps</span>, meningococcus"],
["do","Mask + eye protection"],
["trap","AGMP (intubation, CPR) makes aerosols → N95"]]},
{n:"Airborne",tell:"&lt;5 µm, hangs in the air",l:["w13-transmission","w13-ipac"],r:[
["bug","<span class='k'>TB, measles, varicella</span> (measles lingers up to ~2 h)"],
["do","<span class='k'>N95 + negative-pressure room</span>"],
["trap","A surgical mask isn't enough"]]},
{n:"Is it an outbreak?",tell:"More cases than expected for the place and time",l:["w13-outbreak","w13-ipac"],r:[
["tell","<span class='k'>Endemic = the usual level, even if high</span> · epidemic = above expected · pandemic = across continents"],
["do","Verify → case definition → line list → epi curve → control: <span class='k'>isolate the sick, quarantine the exposed</span>; report to public health"],
["tell","<span class='k'>One sharp peak = point source</span> · rising waves = person to person · ward GI outbreak = ≥3 cases in 4 days"]]},
{n:"Reaction after a vaccine",tell:"Use the timing",l:["w15-aefi"],r:[
["tell","<span class='k'>Minutes: anaphylaxis</span> · 1–2 d: sore arm, fever · 7–10 d: MMR fever/rash, MMRV febrile seizure · days after mRNA: myocarditis · ≤1 wk rotavirus: intussusception"],
["do","<span class='k'>Faint (slow HR, pale, better lying down) vs anaphylaxis (fast HR, low BP, hives)</span>; unsure → IM epinephrine"],
["do","<span class='k'>Report serious or unexpected events; proof of causation isn't needed</span>"]]},
{n:"Hesitant parent",tell:"Hesitant isn't refusing (~19% vs ~3%)",l:["w15-hesitancy"],r:[
["do","Prepare → <span class='k'>listen to every concern first</span> → ask what they know → answer honestly → teach-back"],
["trap","<span class='k'>Leaving out a known risk</span> (e.g. myocarditis) destroys trust"]]}],
foot:"Hierarchy of controls: engineering (most effective) > administrative > PPE (last line of defence)."},

{id:"immune",title:"The immune system: too weak, too long, or against self",q:"Which part is broken, and what does it let in?",
sum:["<b>Each arm guards against particular bugs:</b> name the bug pattern and the age it started, and you can name the defect.",
"<b>Suspect a defect</b> with ≥2 warning signs (<span class='k'>adults ≥2 ear infections/yr, children ≥4</span>). <span class='k'>Most are secondary</span>: drugs, HIV, cancer, diabetes.",
"<b>Inflammation:</b> acute = neutrophils over days (pus, abscess → drain it); chronic = macrophages, lymphocytes, plasma cells over weeks."],
br:[
{n:"Antibody (B cell)",tell:"Starts after 6 months, once maternal IgG wears off",l:["w14-immdef"],r:[
["bug","Encapsulated bacteria (pneumococcus, <i>H. influenzae</i>), <i>Giardia</i>; sinus, ear, chest"],
["tell","<span class='k'>Selective IgA deficiency = most common</span>, usually silent · CVID = most common symptomatic"],
["do","CVID → IgG replacement"]]},
{n:"T cell",tell:"Under 6 months (SCID) or HIV",l:["w14-immdef","w14-immcomp"],r:[
["bug","Viruses, fungi, opportunists: thrush, PJP, CMV, live-vaccine infection"],
["test","SCID: <span class='k'>low TRECs on newborn screen</span> · HIV: CD4 &lt;200 PJP, &lt;50 MAC/CMV, TB at any CD4"],
["do","SCID → stem cell transplant · <i>Cryptococcus</i> anywhere → HIV test + CSF antigen"]]},
{n:"Phagocyte",tell:"Abscesses, poor healing, granulomas",l:["w14-immdef","w14-immcomp"],r:[
["bug","CGD: <span class='k'>catalase-positive organisms</span> (<i>S. aureus</i>, <i>Serratia</i>, <i>Aspergillus</i>) · chemo neutropenia: <i>Pseudomonas</i>, fungi"],
["test","CGD → DHR assay (NADPH oxidase)"]]},
{n:"Complement or spleen",tell:"Recurrent Neisseria, or encapsulated bugs",l:["w14-immdef","w14-immcomp"],r:[
["bug","<span class='k'>Terminal complement (C5–C9) → recurrent <i>Neisseria</i></span> · no spleen / sickle cell → encapsulated"],
["do","Asplenia → vaccinate: pneumococcus, meningococcus, Hib"]]},
{n:"Chronic inflammation",tell:"Weeks to months, with repair",l:["w14-chronic"],r:[
["tell","<span class='k'>Eosinophils = allergy or parasites</span> (nasal polyps) · plasma cells: clock-face nucleus"],
["test","<span class='k'>Granuloma: epithelioid macrophages ± giant cells, ringed by T cells</span>. Caseating = TB; non-caseating: sarcoid, Crohn's, foreign body"],
["trap","<span class='k'>Rule out TB before anti-TNF</span>"]]},
{n:"Attacking self",tell:"Tolerance has broken",l:["w15-autoimm","w15-autoapproach"],r:[
["tell","Tolerance: central deletion (thymus, marrow) + peripheral anergy (no signal 2) and Tregs"],
["bug","Breaks via <span class='k'>molecular mimicry</span>, hidden antigen (uveitis), <span class='k'>modified self (citrullination → RA)</span>, superantigen (Kawasaki), Fas defects"],
["do","Replace what's lost (insulin, thyroxine) or suppress (DMARDs, rituximab, <span class='k'>abatacept = CTLA-4-Ig</span>)"],
["trap","<span class='k'>Mimicry is how tolerance breaks, not a tolerance mechanism</span>"]]}],
foot:"Strongest genetic link to autoimmunity = HLA class II. RA: shared epitope + smoking or gum disease → citrullinated proteins → ACPA."},

{id:"allergy",title:"An allergic reaction",q:"How fast, how bad, and what next?",
sum:["<b>Type it (ACID):</b> <span class='k'>I IgE, minutes</span> (anaphylaxis, hives, rhinitis) · <span class='k'>II antibody vs cells</span> (drug hemolytic anemia) · <span class='k'>III immune complex</span> (serum sickness) · <span class='k'>IV T cell, days</span> (SJS/TEN, contact dermatitis).",
"<b>Anaphylaxis</b> (minutes, ≥2 systems, or low BP after a known allergen) → <span class='k'>IM epinephrine 0.01 mg/kg, max 0.5 mg adult, anterolateral thigh</span>, repeat q5–15 min. Everything else comes after.",
"<b>History is the best test.</b> Tests only detect IgE: <span class='k'>sensitised ≠ allergic</span>. Oral challenge = gold standard."],
br:[
{n:"Food",tell:"A specific food, reproducible, within minutes",l:["w15-allergy","w15-testing","w15-lenses"],r:[
["test","Skin prick (<span class='k'>wheal ≥3 mm over control</span>) or serum IgE support the history; challenge if unsure"],
["do","Avoid + auto-injector (Jr 0.15 mg, regular 0.3 mg). <span class='k'>Introduce peanut and egg at 4–6 months</span>"],
["tell","Milk and egg usually outgrown; peanut, nuts, fish rarely · itchy mouth with raw fruit only = oral allergy syndrome (no EpiPen)"]]},
{n:"Drug (penicillin label)",tell:"What happened, how soon, how bad, how long ago?",l:["w15-allergy"],r:[
["do","Immediate (hives, wheeze, low BP) → avoid; skin test or desensitise · mild late rash → re-challenge · GI upset or vague &gt;10 y → direct oral challenge"],
["trap","<span class='k'>Severe delayed (SJS, blisters, cytopenia, serum sickness) → never re-challenge</span>"],
["tell","<span class='k'>&gt;90% of penicillin labels are wrong</span> → broader drugs, more <i>C. diff</i> and MRSA"]]},
{n:"Sting",tell:"Size and spread of the reaction decide",l:["w15-allergy"],r:[
["do","<span class='k'>Large local (&gt;10 cm, contiguous) → no testing or VIT</span> · skin-only systemic → EpiPen, VIT optional · <span class='k'>beyond the skin → epinephrine + VIT</span> (risk → &lt;5%)"],
["watch","Worse with β-blockers, ACE inhibitors, older age, mast cell disorder"]]},
{n:"Rhinitis",tell:"Itch means allergic",l:["w15-allergy","w15-lenses"],r:[
["tell","<span class='k'>Year-round indoors → dust mite</span> or pets · Apr–May trees · May–Jun grass · Aug–Sep ragweed"],
["do","Avoid triggers → daily 2nd-gen antihistamine → intranasal steroid (the foundation) → immunotherapy"],
["trap","Benadryl (sedating) and decongestant sprays (rebound)"]]},
{n:"Test vs history",tell:"Post-test probability depends on pre-test",l:["w15-testing"],r:[
["watch","Convincing history + negative test → still ~75–80% likely allergic: don't reassure, challenge"],
["trap","Positive test in someone who eats it fine → keep eating it"]]}],
foot:"Who does what: pharmacist (advice, OTC) → family doctor (working diagnosis, EpiPen, referral) → allergist (tests, challenges, immunotherapy)."}
];

/* ============ GLOSSARY ============
   Plain-English definitions. Terms are auto-linked in the notes, flowcharts and exam cards
   (first time each appears in a section). Key = term as written; "a" = other spellings. */
B4.gloss=[
/* ---- microbes & lab ---- */
["Gram stain","A quick lab stain that sorts bacteria by their cell wall. Thick wall holds purple dye (Gram-positive); thin wall + outer membrane loses it and looks pink (Gram-negative). Results in minutes, before culture grows.",["Gram-stain"]],
["Gram-positive","Bacteria with a thick peptidoglycan wall that stain purple. No outer membrane, so many antibiotics get in easily. E.g. Staph, Strep, Enterococcus, Clostridium.",["Gram positive","GP"]],
["Gram-negative","Bacteria with a thin wall plus an outer membrane (containing LPS) that stain pink. The outer membrane blocks some drugs. E.g. E. coli, Klebsiella, Pseudomonas, Neisseria.",["Gram negative","GN"]],
["cocci","Round bacteria (singular: coccus).",["coccus"]],
["bacilli","Rod-shaped bacteria (singular: bacillus). Also called rods.",["bacillus"]],
["diplococci","Round bacteria that sit in pairs. Gram-negative diplococci = Neisseria; Gram-positive lancet-shaped pairs = S. pneumoniae."],
["GPC","Gram-positive cocci: purple round bacteria. In clusters = Staph; in chains/pairs = Strep or Enterococcus."],
["GNB","Gram-negative bacilli: pink rods, e.g. E. coli, Klebsiella, Pseudomonas."],
["peptidoglycan","The mesh that forms the bacterial cell wall. β-lactams and vancomycin work by stopping bacteria from building it. Human cells have none, which is why these drugs are safe."],
["LPS","Lipopolysaccharide, also called endotoxin: a molecule in the Gram-negative outer membrane. The immune system reacts strongly to it (via TLR4), which can trigger fever and septic shock.",["lipopolysaccharide","endotoxin"]],
["lipoteichoic acid","A molecule in the Gram-positive wall that the immune system detects (via TLR2)."],
["catalase","An enzyme that breaks down hydrogen peroxide. Lab test: Staph is catalase-positive (bubbles), Strep is catalase-negative."],
["coagulase","An enzyme that clots plasma. Lab test that separates S. aureus (positive) from the other staph (coagulase-negative staph, CoNS)."],
["CoNS","Coagulase-negative staphylococci, e.g. S. epidermidis. Normal skin bacteria: usually a contaminant in a blood culture, but can infect lines, prosthetic joints and valves. S. saprophyticus (also CoNS) causes UTIs in young women.",["coagulase-negative staph","coagulase-negative staphylococci"]],
["hemolysis","How bacteria change blood agar. β = clear zone (complete destruction of red cells: GAS, GBS), α = green zone (partial: S. pneumoniae, viridans), γ = no change (Enterococcus).",["hemolytic","β-hemolytic","α-hemolytic"]],
["GAS","Group A Streptococcus (S. pyogenes): strep throat, cellulitis, impetigo, necrotising fasciitis, toxic shock. Always penicillin-sensitive.",["Group A strep","S. pyogenes"]],
["GBS","Group B Streptococcus (S. agalactiae): lives in the vagina/gut of some pregnant people and is the top cause of newborn sepsis and meningitis.",["Group B strep","S. agalactiae"]],
["viridans strep","A group of streptococci that live in the mouth. Harmless there, but can stick to heart valves after dental work and cause endocarditis.",["viridans streptococci","viridans"]],
["MRSA","Methicillin-resistant S. aureus: S. aureus that has gained the mecA gene, so cloxacillin, cefazolin and most β-lactams no longer work. Usual IV treatment: vancomycin."],
["MSSA","Methicillin-sensitive S. aureus: ordinary S. aureus that β-lactams such as cefazolin and cloxacillin still kill."],
["VRE","Vancomycin-resistant Enterococcus: Enterococcus that has changed its wall target (D-Ala-D-Lac) so vancomycin can't bind."],
["ESBL","Extended-spectrum β-lactamase: an enzyme (often on a plasmid) that lets Gram-negatives like E. coli and Klebsiella destroy penicillins and cephalosporins, including ceftriaxone. Usually needs a carbapenem."],
["CPE","Carbapenemase-producing Enterobacterales: Gram-negatives that destroy even carbapenems. Very few drugs left."],
["lactose fermenter","A lab property: E. coli and Klebsiella ferment lactose (pink colonies on MacConkey agar). Pseudomonas does not.",["lactose-fermenting","lactose +","non-fermenter","non-lactose-fermenting"]],
["anaerobes","Bacteria that grow without oxygen, e.g. Bacteroides in the gut and Clostridium. Found in abscesses and intra-abdominal infections. Covered by metronidazole.",["anaerobic","anaerobe"]],
["aerobic","Grows with oxygen."],
["spores","A dormant, tough form some bacteria (Clostridium, Bacillus) make to survive heat, drying and alcohol. That's why C. diff needs soap and water.",["spore","spore-forming","forms spores"]],
["toxin","A protein a bacterium releases that damages cells. The toxin, not the bug itself, causes the disease in tetanus, botulism and C. diff colitis.",["toxins"]],
["obligate intracellular","Can only survive and multiply inside host cells, e.g. all viruses, Chlamydia, Rickettsia. Won't grow on ordinary agar."],
["atypicals","\"Atypical\" pneumonia bacteria that don't show on Gram stain and aren't killed by β-lactams: Mycoplasma, Chlamydia (pneumophila), Legionella. Treated with a macrolide (azithromycin) or doxycycline.",["atypical"]],
["acid-fast","A staining property of mycobacteria (TB). A waxy mycolic-acid wall holds a red dye even after acid washing. Needs a special acid-fast (AFB) stain; invisible on Gram stain.",["AFB","acid-fast bacilli","Ziehl-Neelsen"]],
["mycolic acid","A waxy fat in the mycobacterial wall. It makes them acid-fast, slow-growing and hard for drugs to penetrate."],
["mycobacteria","Slow-growing, acid-fast bacilli. M. tuberculosis causes TB; non-tuberculous mycobacteria (NTM, e.g. MAC) infect damaged lungs and people with advanced HIV.",["mycobacterium"]],
["MAC","Two meanings. In HIV/TB: Mycobacterium avium complex, an NTM that causes disseminated infection when CD4 <50. In complement: the membrane attack complex (C5–C9) that punches holes in microbes."],
["NTM","Non-tuberculous mycobacteria: mycobacteria other than TB, found in soil and water."],
["spirochetes","Spiral bacteria, e.g. Treponema pallidum (syphilis), Borrelia (Lyme).",["spirochete"]],
["capsid","The protein shell that encloses a virus's genome."],
["nucleocapsid","Capsid plus the genome inside it."],
["envelope","A fatty membrane some viruses take from the host cell as they bud out. Easily destroyed by alcohol and drying, so enveloped viruses are easier to kill than naked ones.",["enveloped"]],
["naked virus","A virus with no envelope, e.g. norovirus and rotavirus. Survives on surfaces and resists alcohol, so use soap and water.",["non-enveloped"]],
["glycoproteins","Sugar-coated proteins on a virus surface that it uses to latch onto cells. They are what antibodies and vaccines target (e.g. influenza HA).",["glycoprotein"]],
["Baltimore classification","A way of grouping viruses by genome type (DNA vs RNA, single vs double strand, + or − sense) and how they make mRNA."],
["(+) strand","An RNA genome that reads like mRNA, so the cell can translate it straight away (e.g. SARS-CoV-2).",["(+) ssRNA","positive-sense"]],
["(−) strand","An RNA genome that is the mirror image of mRNA, so the virus must bring its own polymerase to copy it first (e.g. influenza, measles, RSV).",["(−) ssRNA","negative-sense","(−)RNA"]],
["retrovirus","An RNA virus that uses reverse transcriptase to copy its RNA into DNA and insert it into the host genome, e.g. HIV."],
["reverse transcriptase","The enzyme a retrovirus uses to turn its RNA into DNA. A major HIV drug target."],
["integrase","The HIV enzyme that splices viral DNA into the host's DNA. A drug target."],
["neuraminidase","An influenza surface enzyme that cuts new viruses free from the infected cell. Oseltamivir blocks it, so new virus can't escape.",["NA"]],
["sialic acid","A sugar on human airway cells that influenza attaches to."],
["hemagglutinin","The influenza surface protein (HA) that attaches to sialic acid. Changes in HA are why flu vaccines are updated yearly.",["HA"]],
["antigenic drift","Small, gradual mutations in influenza's surface proteins. The reason for yearly vaccine updates and seasonal epidemics.",["drift"]],
["antigenic shift","A sudden swap of whole influenza gene segments between strains, producing a brand-new virus. Can cause pandemics.",["shift"]],
["yeast","A single-celled fungus that reproduces by budding, e.g. Candida, Cryptococcus.",["yeasts"]],
["mould","A fungus that grows as branching filaments (hyphae), e.g. Aspergillus.",["mold","moulds"]],
["hyphae","The branching thread-like filaments of a mould. Seeing hyphae in tissue means a mould such as Aspergillus.",["hypha"]],
["dimorphic","A fungus that is a mould in the environment (soil) but a yeast in the body at body temperature, e.g. Histoplasma, Blastomyces."],
["dermatophytes","Fungi that infect skin, hair and nails (tinea/ringworm).",["dermatophyte"]],
["ergosterol","The fungal version of cholesterol in the cell membrane. Azoles, terbinafine and amphotericin all target it, which is why they spare human cells."],
["β-glucan","A sugar in the fungal cell wall. Echinocandins block its synthesis; it can also be measured in blood as a sign of invasive fungal infection.",["beta-glucan","1-3 β-D-glucan"]],
["protozoa","Single-celled parasites, e.g. Plasmodium (malaria), Giardia.",["protozoan"]],
["helminths","Parasitic worms.",["helminth"]],
["ectoparasites","Parasites that live on the skin, e.g. scabies mites, lice."],
["prions","Misfolded proteins that make normal proteins misfold too, causing fatal brain disease (CJD). Not alive; not killed by normal sterilisation.",["prion"]],
["culture","Growing the organism on plates in the lab. Slower (1–2 days for most bacteria), but the only test that lets you check which antibiotics work.",["cultures"]],
["susceptibility","Whether an organism is killed or stopped by a given antibiotic, reported as S (susceptible), I (intermediate) or R (resistant).",["susceptibilities","sensitivities"]],
["MIC","Minimum inhibitory concentration: the lowest drug concentration that stops the organism growing in the lab. Lower MIC = more susceptible."],
["breakpoint","The MIC (or disk-zone) cut-off that decides whether a result is called S, I or R.",["breakpoints"]],
["disk diffusion","A susceptibility test: an antibiotic disk on a plate. A bigger clear zone around it means the bug is more susceptible."],
["MALDI-TOF","A lab machine that identifies a grown organism in minutes from its protein fingerprint."],
["PCR","Polymerase chain reaction: detects a specific gene sequence of a microbe. Fast and sensitive, but it only finds what it's designed to look for and gives no live organism for susceptibility testing."],
["serology","Blood tests for the patient's antibodies against a microbe. Tells you about exposure/immunity rather than finding the bug itself."],
["IgM","The first antibody made in a new infection. Positive IgM suggests acute or recent infection."],
["IgG","The later, long-lasting antibody. IgG alone (IgM negative) means past infection or vaccination, i.e. immunity."],
["IgA","The antibody in mucus, tears and breast milk; protects mucosal surfaces."],
["IgE","The antibody behind allergy (type I hypersensitivity). It sits on mast cells and triggers them when the allergen binds."],
["convalescent","The recovery phase. Convalescent serum is taken 2–4 weeks after acute serum; a fourfold rise in antibody means recent infection.",["convalescent sera"]],
["fourfold rise","A 4× or greater increase in antibody level between acute and convalescent blood samples, showing a recent infection."],
["ELISA","Enzyme-linked immunosorbent assay: a lab test that detects antibodies or antigens using a colour-changing enzyme reaction."],
["antigen","Any molecule the immune system can recognise, usually a piece of a microbe or an allergen. Antigen tests detect parts of the microbe directly.",["antigens"]],
["contaminant","An organism in a sample that came from the skin or collection process, not from the infection. Classic: CoNS in one of several blood culture bottles.",["contamination"]],
["specimen","The sample sent to the lab (blood, urine, CSF, tissue…).",["specimens"]],
["sterile site","A body site that normally has no microbes: blood, CSF, bladder, lower airways. Any growth there is usually significant.",["sterile sites"]],
["CSF","Cerebrospinal fluid, the fluid around the brain and spinal cord, collected by lumbar puncture (LP) to diagnose meningitis."],
["LP","Lumbar puncture: a needle between the lower vertebrae to collect CSF.",["lumbar puncture"]],
["BAL","Bronchoalveolar lavage: rinsing a lung segment through a bronchoscope to collect a deep respiratory sample."],
["midstream","Urine collected after the first part of the stream has passed, to reduce contamination from the urethra."],
["squamous epithelial cells","Flat cells from the mouth or skin surface. Many in a sputum sample means it's mostly saliva, so the lab rejects it.",["squamous cells"]],
["GDH","Glutamate dehydrogenase: an antigen made by all C. difficile strains. A screening test combined with a toxin test."],
["thick and thin smears","Blood films for malaria. The thick smear screens many cells for parasites; the thin smear shows which species and how many cells are infected.",["thick and thin blood smears"]],
["ova and parasites","A stool microscopy test that looks for parasite eggs and cysts (e.g. Giardia).",["O&P"]],
/* ---- microbiome & transmission ---- */
["commensal","A microbe that normally lives on or in us without causing disease.",["commensals"]],
["coloniser","A microbe living somewhere without causing disease or tissue damage. It is present, but not infecting.",["colonisation","colonization","colonised"]],
["dysbiosis","An unhealthy shift in the overall make-up of a microbial community (e.g. after antibiotics), linked with disease."],
["microbiome","The community of microbes (and their genes) living in a body site.",["microbiota"]],
["asymptomatic bacteriuria","Bacteria in the urine with no urinary symptoms. It's colonisation and is NOT treated, except in pregnancy and before urologic procedures."],
["FMT","Fecal microbiota transplant: putting stool from a healthy donor into a patient's gut to restore normal flora. Proven for recurrent C. diff.",["fecal microbiota transplant"]],
["reservoir","Where a pathogen normally lives and multiplies: people, animals, water, soil, equipment."],
["portal of exit","The route by which a pathogen leaves its reservoir (cough, feces, blood, skin)."],
["portal of entry","The route by which a pathogen enters a new host (airway, broken skin, lines, catheters)."],
["susceptible host","A person who can get infected because they lack immunity or have weakened defences."],
["droplet","Large respiratory particles (≥5 µm) that fall within about 2 m. Droplet precautions = surgical mask + eye protection.",["droplets"]],
["airborne","Tiny particles (<5 µm) that stay suspended and travel on air currents (TB, measles, varicella). Airborne precautions = N95 + negative-pressure room."],
["N95","A fitted respirator mask that filters very small airborne particles."],
["negative-pressure room","An isolation room whose air flows in, not out, and is vented safely. Used for airborne diseases.",["negative pressure room","airborne isolation room"]],
["AGMP","Aerosol-generating medical procedure (e.g. intubation, CPR, bronchoscopy, nebulisers). Turns droplets into aerosols, so staff need an N95.",["AGMPs"]],
["common vehicle","One contaminated source (food, water, IV fluid) that infects many people."],
["vector","A living carrier, usually an insect or tick, that transmits a pathogen (mosquito → malaria)."],
["fomite","An object or surface that carries infectious organisms.",["fomites"]],
["inoculum","The dose: number of organisms a person is exposed to."],
["pathogenicity","Whether a microbe is able to cause disease at all."],
["virulence","How severe the disease a microbe causes is."],
["invasiveness","A microbe's ability to enter and spread through tissues."],
["virulence factor","A feature that helps a microbe cause disease, e.g. a capsule, a toxin, or proteins that block the immune system.",["virulence factors"]],
["herd immunity","When enough of a population is immune that the pathogen can't keep spreading, protecting those who aren't immune."],
["incubation period","Time from exposure to first symptoms."],
["period of communicability","The time an infected person can spread the infection.",["infectious period"]],
["isolation","Separating a person who is sick (or confirmed infected) from others."],
["quarantine","Restricting the movement of a person who was exposed but is well, until the incubation period has passed."],
["routine practices","Basic infection-control steps used for every patient (hand hygiene, risk assessment, PPE when needed). Previously called universal precautions."],
["additional precautions","Extra measures on top of routine practices for specific diseases: contact, droplet or airborne."],
["PPE","Personal protective equipment: gloves, gowns, masks, respirators, eye protection."],
["donning","Putting PPE on."],
["doffing","Taking PPE off, in a set order to avoid contaminating yourself."],
["HAI","Healthcare-associated infection: an infection caught in a hospital or care setting.",["HAIs","hospital-acquired infection","nosocomial"]],
["CLABSI","Central line–associated bloodstream infection."],
["CAUTI","Catheter-associated urinary tract infection."],
["IPAC","Infection prevention and control: the hospital team and programme that prevents spread of infection."],
["sporadic","Disease that occurs only occasionally and irregularly."],
["endemic","Disease that is constantly present in a population at its usual (expected) level."],
["epidemic","More cases than expected in a population. An outbreak is the same idea in a smaller area."],
["outbreak","More cases than expected in a limited place or group (a ward, a school)."],
["pandemic","An epidemic spread across countries or continents."],
["case definition","The agreed criteria (symptoms, lab results, time, place) that decide who counts as a case in an outbreak."],
["line list","A running table of every case in an outbreak (one row per person), used to track spread."],
["epi curve","Epidemic curve: a bar chart of cases by date of onset. Its shape tells you how the outbreak is spreading.",["epidemic curve","epidemic curves"]],
["point source","An outbreak where everyone was exposed to one source at one time, giving a single sharp peak on the epi curve.",["point common source","common point source"]],
["propagated","An outbreak spread person to person, giving rising waves on the epi curve one incubation period apart."],
["reportable disease","A disease clinicians and labs are legally required to report to public health.",["reportable diseases"]],
["Medical Officer of Health","The public-health physician with legal authority to act on disease threats in a region.",["MOH"]],
["fecal-oral","Spread when stool contamination reaches the mouth (hands, food, water)."],
/* ---- antimicrobials ---- */
["empiric","Treatment started on your best guess of the likely organisms, before culture results are back.",["empirical"]],
["de-escalate","Switching to a narrower antibiotic once culture results show what the bug is and what kills it.",["de-escalation"]],
["spectrum","The range of bacteria a drug covers. Broad spectrum = many types; narrow = few."],
["bactericidal","Kills bacteria."],
["bacteriostatic","Stops bacteria from growing; the immune system has to finish them off."],
["β-lactams","The penicillin family (penicillins, cephalosporins, carbapenems, monobactams). They share a β-lactam ring and kill bacteria by blocking wall building.",["β-lactam","beta-lactam","beta-lactams"]],
["PBP","Penicillin-binding proteins: the bacterial enzymes that cross-link the cell wall. β-lactams bind them; MRSA's altered PBP2a doesn't let them.",["PBPs","PBP2a","PBP2x"]],
["β-lactamase","A bacterial enzyme that destroys β-lactam antibiotics.",["β-lactamases","penicillinase","beta-lactamase"]],
["β-lactamase inhibitor","A drug added to a β-lactam to protect it from β-lactamases (clavulanate, tazobactam).",["clavulanate","tazobactam"]],
["cephalosporins","A large β-lactam family grouped into generations: cefazolin/cephalexin (Staph/Strep), ceftriaxone (broader Gram-negative), ceftazidime (adds Pseudomonas).",["cephalosporin"]],
["carbapenems","The broadest β-lactams (meropenem, ertapenem). Reserved for serious or resistant infections.",["carbapenem"]],
["aminoglycosides","Antibiotics (gentamicin, tobramycin) that block the 30S ribosome. Kill Gram-negatives; toxic to kidneys and ears.",["aminoglycoside"]],
["fluoroquinolones","Antibiotics (ciprofloxacin, levofloxacin) that block DNA gyrase. Side effects include tendon rupture, QT prolongation and C. diff.",["fluoroquinolone","FQ","FQs"]],
["macrolides","Antibiotics (azithromycin, clarithromycin) that block the 50S ribosome. Cover atypicals.",["macrolide"]],
["tetracyclines","Antibiotics (doxycycline) that block the 30S ribosome. Cover atypicals, MRSA skin infections and Lyme.",["tetracycline"]],
["DNA gyrase","A bacterial enzyme that unwinds DNA for copying. Fluoroquinolones block it."],
["ribosome","The protein factory of the cell. Bacterial ribosomes (30S + 50S subunits) differ from ours, so drugs can target them selectively.",["30S","50S"]],
["folate","A vitamin bacteria must make themselves to build DNA. TMP-SMX blocks two steps of folate synthesis.",["folate synthesis"]],
["TMP-SMX","Trimethoprim-sulfamethoxazole (Septra): blocks folate synthesis. Used for UTIs, MRSA skin infections and PJP prophylaxis.",["Septra","co-trimoxazole"]],
["pip-tazo","Piperacillin-tazobactam: a broad β-lactam + β-lactamase inhibitor. Covers Pseudomonas and anaerobes, but not MRSA.",["piperacillin-tazobactam"]],
["mecA","The gene that makes S. aureus methicillin-resistant (MRSA) by coding for PBP2a."],
["D-Ala-D-Lac","The changed cell-wall building block in VRE. Vancomycin normally binds D-Ala-D-Ala; after the swap it can't."],
["porin","A channel in the Gram-negative outer membrane that lets drugs in. Losing porins is one way Pseudomonas resists antibiotics.",["porins","porin loss"]],
["efflux pump","A bacterial protein pump that pushes antibiotics back out of the cell.",["efflux pumps","efflux"]],
["plasmid","A small, separate circle of DNA that bacteria can pass to each other, often carrying resistance genes."],
["nephrotoxicity","Kidney damage caused by a drug.",["nephrotoxic"]],
["ototoxicity","Hearing or balance damage caused by a drug.",["ototoxic"]],
["QT prolongation","A drug effect on the heart's electrical cycle seen on ECG that can trigger dangerous arrhythmias."],
["prodrug","An inactive drug that the body converts into the active form. Valacyclovir → acyclovir; valganciclovir → ganciclovir."],
["bioavailability","The fraction of an oral dose that reaches the bloodstream."],
["guanosine analogue","A fake DNA building block. Acyclovir mimics guanosine, gets built into viral DNA and stops viral DNA polymerase."],
["CYP450","A family of liver enzymes that break down many drugs. Azoles block them, so levels of drugs like warfarin rise.",["CYP"]],
["azoles","Antifungals (fluconazole, voriconazole) that block ergosterol synthesis. Interact with many drugs via CYP450.",["azole"]],
["echinocandins","Antifungals (micafungin, caspofungin) that block β-glucan in the fungal wall. Poor penetration into the brain, eye and urine.",["echinocandin"]],
["RIPE","The 4-drug TB regimen: Rifampin, Isoniazid, Pyrazinamide, Ethambutol."],
["source control","Physically removing or draining the source of infection: draining an abscess, removing an infected line, surgery."],
/* ---- inflammation, fever, sepsis ---- */
["acute inflammation","Fast (minutes–days) response with vessel leak and neutrophils. Causes the cardinal signs."],
["chronic inflammation","Long-lasting (weeks–months) inflammation with macrophages, lymphocytes and plasma cells, where tissue damage and repair happen together."],
["cardinal signs","The 5 classic signs of inflammation: redness, heat, swelling, pain, loss of function."],
["edema","Swelling caused by fluid leaking out of vessels into tissue.",["oedema"]],
["exudate","Protein- and cell-rich fluid that leaks out of inflamed vessels."],
["neutrophils","White cells that arrive first in acute inflammation and swallow bacteria. Pus is mostly dead neutrophils. Multilobed nucleus.",["neutrophil"]],
["macrophages","Large white cells that engulf debris and microbes; the main cell of chronic inflammation and granulomas.",["macrophage","histiocytes"]],
["lymphocytes","White cells of adaptive immunity: T cells and B cells.",["lymphocyte"]],
["plasma cells","Mature B cells that make antibodies. Recognised by an off-centre \"clock-face\" nucleus.",["plasma cell"]],
["eosinophils","White cells with red granules that fight parasites and drive allergic inflammation.",["eosinophil"]],
["margination","Neutrophils moving to the edge of the blood vessel wall before squeezing out into tissue."],
["extravasation","White cells leaving the bloodstream through the vessel wall to reach tissue."],
["pyogenic","Pus-forming (e.g. S. aureus)."],
["purulent","Containing pus.",["suppurative"]],
["abscess","A walled-off collection of pus. The centre has no blood supply, so it needs draining."],
["fibrinous","Inflammation where a lot of fibrin (clotting protein) leaks out and coats a surface, e.g. pericarditis after MI."],
["serous","Watery, low-protein fluid with few cells (e.g. a blister, effusion)."],
["effusion","Fluid collecting in a body cavity (pleural, pericardial, joint)."],
["ascites","Fluid in the abdominal cavity."],
["bulla","A large blister (>1 cm). Small blister = vesicle.",["bullae"]],
["ulcer","A defect that goes through the skin or mucosa into the tissue below."],
["granuloma","A compact ball of activated macrophages (often with giant cells) ringed by T cells, built to wall off something the body can't clear, such as TB.",["granulomas","granulomatous"]],
["epithelioid histiocytes","Activated macrophages that look like epithelial cells; the core of a granuloma.",["epithelioid"]],
["Langhans giant cells","Several macrophages fused into one large cell with nuclei arranged in a horseshoe; seen in granulomas.",["giant cells"]],
["caseating","\"Cheese-like\" dead centre in a granuloma, classic for TB.",["caseous"]],
["sarcoidosis","A disease of unknown cause with non-caseating granulomas, often in the lungs and lymph nodes."],
["set point","The temperature the hypothalamus aims to maintain. Fever raises it; hyperthermia doesn't."],
["hypothalamus","The brain region that acts as the body's thermostat."],
["thermoreceptors","Nerve sensors in skin and core that detect temperature."],
["pyrogens","Substances that cause fever. Exogenous = from microbes (LPS); endogenous = our cytokines (IL-1, IL-6, TNF).",["pyrogen"]],
["cytokines","Signalling proteins between immune cells (e.g. IL-1, IL-6, TNF). They cause fever and inflammation.",["cytokine","IL-1","IL-6","TNF"]],
["PGE₂","Prostaglandin E2: the final messenger that raises the hypothalamic set point. Acetaminophen and NSAIDs reduce it.",["PGE2","prostaglandin"]],
["COX","Cyclooxygenase: the enzyme that makes prostaglandins. NSAIDs block it.",["COX-2"]],
["antipyretics","Fever-lowering drugs (acetaminophen, ibuprofen).",["antipyretic"]],
["hyperthermia","High body temperature with a normal set point: heat gain overwhelms heat loss (heat stroke, drugs). Antipyretics don't work."],
["FUO","Fever of unknown origin: fever that stays unexplained after a proper work-up."],
["qSOFA","Quick bedside sepsis screen; 1 point each for fast breathing, low systolic BP and altered mentation. ≥2 = high risk."],
["SOFA","Sequential Organ Failure Assessment: a score of how badly each organ system is failing."],
["SIRS","Systemic inflammatory response syndrome: older sepsis criteria (fever/low temp, fast HR, fast RR, abnormal WBC)."],
["sepsis","Life-threatening organ dysfunction caused by the body's own runaway response to infection."],
["septic shock","Sepsis with hypotension that doesn't fix with fluids, so vasopressors are needed."],
["MODS","Multiple organ dysfunction syndrome: several organs failing at once."],
["microcirculation","The smallest blood vessels (capillaries) where oxygen reaches tissue. In sepsis this is where things fail."],
["distributive shock","Shock from blood vessels dilating and leaking, so pressure falls even with a normal blood volume (sepsis, anaphylaxis)."],
["vasopressors","Drugs that squeeze blood vessels to raise blood pressure (e.g. norepinephrine).",["vasopressor","pressors"]],
["lactate","A blood marker of tissue not getting enough oxygen. High lactate in sepsis = poor perfusion."],
["perfusion","Blood flow delivering oxygen to tissues."],
["DIC","Disseminated intravascular coagulation: widespread clotting that uses up platelets and clotting factors, causing bleeding."],
["ARDS","Acute respiratory distress syndrome: leaky, flooded lungs causing severe low oxygen."],
["AKI","Acute kidney injury: a sudden drop in kidney function."],
["neutropenia","Low neutrophil count. ANC <0.5 = severe; high risk of fast-moving bacterial and fungal infection.",["neutropenic"]],
["ANC","Absolute neutrophil count."],
["febrile neutropenia","Fever in someone with neutropenia. A medical emergency: cultures and IV antipseudomonal antibiotics within the hour.",["neutropenic fever"]],
["antipseudomonal","An antibiotic that covers Pseudomonas (pip-tazo, cefepime, ceftazidime, meropenem, ciprofloxacin)."],
["asplenia","No spleen (removed, or not working, as in sickle cell). High risk from encapsulated bacteria."],
["encapsulated bacteria","Bacteria wrapped in a slippery sugar capsule that resists being swallowed by white cells. Cleared mainly by antibodies and the spleen. E.g. S. pneumoniae, N. meningitidis, H. influenzae type b.",["encapsulated"]],
["opportunistic infection","An infection by an organism that only causes disease when immunity is weak (PJP, CMV, Cryptococcus).",["opportunists","opportunistic infections","opportunistic"]],
["PJP","Pneumocystis jirovecii pneumonia: a fungal pneumonia in people with low CD4 (<200). Prevented with TMP-SMX.",["PCP","Pneumocystis"]],
["CMV","Cytomegalovirus: a herpesvirus that is harmless in healthy people but causes eye, gut and lung disease in transplant patients and advanced HIV."],
["Cryptococcus","An encapsulated yeast that causes meningitis in people with advanced HIV. Detected by cryptococcal antigen (CrAg).",["cryptococcal","CrAg"]],
["immunosuppression","Medicines or conditions that weaken the immune system.",["immunosuppressed","immunocompromised","immunocompromise"]],
["meningism","Signs of irritated meninges: neck stiffness, headache, light sensitivity, positive jolt sign.",["meningismus","meningeal signs"]],
["jolt sign","Headache gets worse when the patient turns their head side to side quickly. A sensitive sign of meningitis.",["jolt accentuation"]],
["petechiae","Tiny pinpoint red-purple spots that don't fade when pressed, from bleeding under the skin. With fever, think meningococcemia.",["petechial"]],
["purpura","Larger non-blanching purple patches from bleeding under the skin. Palpable purpura suggests vasculitis."],
["meningococcemia","Bloodstream infection with Neisseria meningitidis. Rapid fever, petechial/purpuric rash and shock."],
["necrotising fasciitis","A fast-spreading infection along the fascia under the skin (often GAS), causing pain out of proportion to how the skin looks. Surgical emergency.",["necrotizing fasciitis","nec fasc"]],
["toxic shock syndrome","Shock, fever and a sunburn-like rash caused by toxins from S. aureus or GAS.",["TSS"]],
["endocarditis","Infection of a heart valve. Fever + new murmur; blood cultures grow S. aureus or viridans strep."],
["full septic work-up","In a young febrile infant: blood culture, urine culture and CSF (LP), ± chest X-ray.",["septic work-up"]],
["LEG","The 3 big neonatal bacteria: Listeria, E. coli, Group B strep."],
["pyelonephritis","A kidney infection (upper UTI). Fever plus UTI in a child = pyelonephritis.",["pyelo"]],
["cystitis","A bladder infection (lower UTI)."],
["chorioamnionitis","Infection of the membranes and amniotic fluid around the baby; raises newborn GBS sepsis risk."],
["Kawasaki disease","A childhood vasculitis: fever ≥5 days plus conjunctivitis, rash, neck lymph nodes, strawberry tongue/cracked lips and red swollen hands/feet. Risk: coronary aneurysms.",["Kawasaki"]],
["MIS-C","Multisystem inflammatory syndrome in children: a post-COVID inflammatory illness that can look like Kawasaki disease or shock."],
["delirium","Acute confusion that fluctuates. In older adults it may be the only sign of infection."],
["immunosenescence","The gradual weakening of the immune system with age."],
/* ---- immunodeficiency ---- */
["primary immunodeficiency","An inherited (genetic) defect of the immune system.",["primary ID","PID"]],
["secondary immunodeficiency","Weakened immunity caused by something else: drugs, HIV, cancer, diabetes, malnutrition."],
["humoral","Relating to antibodies (made by B cells).",["humoral immunity"]],
["SCID","Severe combined immunodeficiency: no working T cells (and so no useful B cells). Fatal infections in infancy without a stem cell transplant."],
["TRECs","T-cell receptor excision circles: DNA by-products of new T-cell production. Low on the newborn blood spot = possible SCID.",["TREC"]],
["CVID","Common variable immunodeficiency: low antibodies with poor vaccine responses. Recurrent sinus and chest infections; treated with IgG replacement."],
["selective IgA deficiency","No IgA but other antibodies normal. The most common immunodeficiency, and usually causes no symptoms."],
["CGD","Chronic granulomatous disease: phagocytes can't make the oxidative burst (NADPH oxidase defect), so they can't kill catalase-positive organisms."],
["NADPH oxidase","The phagocyte enzyme that makes the \"oxidative burst\" used to kill swallowed microbes."],
["DHR assay","Dihydrorhodamine test: a flow cytometry test of the oxidative burst; abnormal in CGD."],
["complement","A cascade of blood proteins that tag microbes and punch holes in them. The final membrane attack complex (C5–C9) is key against Neisseria."],
["membrane attack complex","Complement C5–C9 assembling into a pore that punches a hole in the microbe's membrane. Missing it → recurrent Neisseria."],
["phagocytes","Cells that engulf and kill microbes (neutrophils, macrophages).",["phagocyte","phagocytosis"]],
["IgG replacement","Regular infusions of donor antibodies (IVIG or subcutaneous) for antibody deficiencies.",["IVIG"]],
["stem cell transplant","Replacing a patient's blood-forming stem cells with a donor's. Cures SCID.",["bone marrow transplant"]],
["CD4","A marker on helper T cells. HIV destroys CD4 cells, so the CD4 count measures how weak immunity is.",["CD4 T cells","CD4 count"]],
["ART","Antiretroviral therapy: a combination of HIV drugs taken for life.",["cART"]],
["AIDS","The late stage of HIV infection: CD4 <200 or an AIDS-defining illness."],
["Kaposi sarcoma","A cancer caused by HHV-8 that produces purple skin lesions in advanced HIV."],
["rituximab","A monoclonal antibody against CD20 that wipes out B cells. Used in lymphoma and autoimmune disease."],
["anti-TNF","Drugs that block TNF (e.g. infliximab). TNF holds granulomas together, so latent TB can reactivate.",["infliximab"]],
["calcineurin inhibitors","Transplant drugs (tacrolimus, cyclosporine) that block T-cell activation.",["tacrolimus"]],
["DMARDs","Disease-modifying antirheumatic drugs, e.g. methotrexate. Slow joint damage in RA.",["DMARD"]],
["biologics","Engineered protein drugs (antibodies, fusion proteins) that block a specific immune target.",["biologic"]],
/* ---- rash ---- */
["macule","A flat colour change <1 cm. You can see it but not feel it.",["macules"]],
["papule","A small raised solid bump <1 cm.",["papules"]],
["plaque","A raised, flat-topped solid area >1 cm.",["plaques"]],
["nodule","A deeper, solid lump felt under the skin.",["nodules"]],
["vesicle","A small fluid-filled blister <1 cm.",["vesicles"]],
["pustule","A small blister filled with pus.",["pustules"]],
["wheal","A raised, itchy, swollen welt (hive) that comes and goes, each lasting <24 h.",["wheals","hives","urticaria"]],
["crust","Dried serum, blood or pus on the skin (e.g. honey-coloured crust in impetigo).",["crusting"]],
["erosion","A loss of the top skin layer only; heals without a scar."],
["excoriation","A scratch mark."],
["lichenification","Thickened, leathery skin with exaggerated lines from chronic rubbing."],
["annular","Ring-shaped."],
["dermatomal","Following the band of skin supplied by one spinal nerve (shingles).",["zosteriform"]],
["target lesion","A ring-within-ring \"bull's-eye\" lesion typical of erythema multiforme.",["target"]],
["Koebner","New lesions appearing along a line of skin trauma (psoriasis, lichen planus).",["Koebner phenomenon"]],
["Nikolsky sign","The top skin layer slides off with gentle pressure. Seen in TEN and pemphigus.",["Nikolsky"]],
["blanching","Fading when pressed. Non-blanching spots mean blood outside vessels (petechiae, purpura).",["non-blanching"]],
["exanthem","A widespread rash, often from a viral infection."],
["morbilliform","A measles-like rash of small pink macules and papules; the commonest drug rash."],
["impetigo","Superficial skin infection (S. aureus or GAS) with honey-coloured crusts."],
["erysipelas","A superficial cellulitis with a sharp raised border, usually GAS."],
["cellulitis","Infection of the deeper skin and fat under it: red, warm, swollen, tender."],
["folliculitis","Infection or inflammation of hair follicles."],
["psoriasis","A chronic immune skin disease with well-defined red plaques and silvery scale on extensor surfaces."],
["atopic dermatitis","Eczema: itchy, dry, inflamed skin, often in the skin folds.",["eczema","eczematous"]],
["herpes zoster","Shingles: reactivated chickenpox virus causing a painful blistering rash in one dermatome.",["shingles","zoster"]],
["erythema multiforme","A target-lesion rash, often triggered by HSV."],
["SJS","Stevens-Johnson syndrome: a severe delayed (type IV) drug reaction with skin detaching and mucosal involvement (mouth, eyes, genitals). TEN is the most extensive form.",["Stevens-Johnson syndrome","TEN","SJS/TEN","toxic epidermal necrolysis"]],
["pemphigus","An autoimmune blistering disease that affects skin and mouth."],
["secondary syphilis","The stage of syphilis with a rash that classically involves the palms and soles."],
["mucosae","The moist linings of mouth, eyes, nose and genitals.",["mucosa","mucosal"]],
/* ---- allergy ---- */
["hypersensitivity","An immune response that harms the body. Gell & Coombs classify it into types I–IV.",["hypersensitivity reaction"]],
["Gell & Coombs","The classification of hypersensitivity: I IgE, II antibody vs cells, III immune complexes, IV T cells.",["Gell and Coombs","Gell-Coombs"]],
["mast cells","Tissue cells loaded with histamine granules. IgE on their surface triggers release when allergen binds.",["mast cell"]],
["degranulate","Release the contents of granules (histamine etc.).",["degranulation"]],
["histamine","A chemical released by mast cells that causes itch, hives, swelling and airway narrowing."],
["immune complexes","Clumps of antibody bound to antigen that lodge in vessels and kidneys and trigger inflammation (type III).",["immune complex"]],
["serum sickness","A type III reaction 1–2 weeks after a drug or antiserum: fever, rash, joint pain."],
["anaphylaxis","A severe, rapid, multi-system allergic reaction (skin, breathing, blood pressure, gut). Treat with IM epinephrine."],
["epinephrine","Adrenaline. The first-line treatment for anaphylaxis, given IM into the outer thigh.",["adrenaline","IM epinephrine"]],
["IM","Intramuscular: injected into a muscle."],
["anterolateral thigh","The outer middle part of the thigh: the injection site for IM epinephrine."],
["auto-injector","A spring-loaded pen that injects a preset dose (EpiPen 0.3 mg, EpiPen Jr 0.15 mg).",["EpiPen","EpiPen Jr"]],
["angioedema","Deep swelling of the skin or mucosa (lips, tongue, throat)."],
["Th1","Helper T cells that drive defence against viruses and intracellular bacteria; thought to counterbalance allergy."],
["Th2","Helper T cells that drive IgE and eosinophils, and so allergy."],
["hygiene hypothesis","The idea that fewer early-childhood infections leave the immune system biased toward allergy (Th2)."],
["rhinitis","Inflammation of the nasal lining: runny or blocked nose, sneezing."],
["rhinoconjunctivitis","Allergic rhinitis plus itchy, watery eyes."],
["perennial","Year-round (perennial allergic rhinitis = dust mite, pets, mould)."],
["second-generation antihistamine","Non-sedating antihistamines (cetirizine, loratadine, fexofenadine). Preferred over sedating first-generation ones like diphenhydramine (Benadryl).",["2nd-generation antihistamine","second-generation antihistamines","2nd-generation antihistamines"]],
["intranasal steroid","A steroid nasal spray (e.g. fluticasone) used daily for allergic rhinitis.",["nasal steroid"]],
["rebound congestion","Worse stuffiness after a few days of decongestant nasal spray use (rhinitis medicamentosa)."],
["immunotherapy","Gradually increasing doses of an allergen to retrain the immune system to tolerate it (subcutaneous shots or under the tongue).",["allergen immunotherapy","SCIT","SLIT"]],
["VIT","Venom immunotherapy: allergy shots for insect-sting allergy. Cuts the risk of a future systemic reaction to <5%."],
["OIT","Oral immunotherapy: eating tiny, increasing amounts of a food allergen daily to raise the reaction threshold."],
["sensitisation","Having made IgE to an allergen (a positive test) without necessarily reacting to it clinically.",["sensitization","sensitised"]],
["tolerance","The immune system learning not to react to something (a food, or self)."],
["dual-antigen hypothesis","The idea that allergy develops when a food first meets the immune system through inflamed skin, and tolerance develops when it's eaten early.",["dual allergen exposure hypothesis"]],
["food intolerance","A non-immune reaction to food (e.g. lactose intolerance: missing enzyme).",["intolerance"]],
["oral allergy syndrome","Itchy mouth from raw fruits/vegetables in people with pollen allergy, because the proteins look alike. Cooking destroys them; anaphylaxis risk is very low.",["pollen-food syndrome","food–pollen syndrome"]],
["cross-reactivity","When IgE made against one allergen also recognises a similar protein in another."],
["skin prick test","A drop of allergen pricked into the skin. A wheal ≥3 mm bigger than the saline control is positive. Shows IgE sensitisation.",["SPT","skin prick testing"]],
["intradermal","Injected into the skin layer. Intradermal testing is more sensitive; used for drugs and venom."],
["specific IgE","A blood test measuring IgE against a particular allergen.",["RAST","ImmunoCAP","serum-specific IgE"]],
["component testing","Specific IgE to single proteins within an allergen. For peanut, Ara h 2 predicts true allergy.",["Ara h 2"]],
["oral food challenge","Feeding increasing amounts of a food under supervision; the gold-standard test for food allergy.",["oral challenge"]],
["double-blind placebo-controlled","A challenge where neither patient nor doctor knows whether the food or a placebo is given; the research gold standard.",["DBPCFC"]],
["graded challenge","Giving a drug in steps (e.g. 10% then 90% of the dose) to confirm it's tolerated."],
["desensitisation","Temporarily inducing tolerance to a needed drug by giving it in rapidly increasing doses.",["desensitization","desensitise"]],
["likelihood ratio","How much a test result changes the odds of disease. +LR >10 or −LR <0.1 make a big difference.",["+LR","−LR","likelihood ratios"]],
["pre-test probability","How likely the disease is before the test, based on history and exam."],
["post-test probability","How likely the disease is after taking the test result into account."],
["sensitivity","The proportion of people with the disease that the test correctly picks up.",["Sn"]],
["specificity","The proportion of people without the disease that the test correctly clears.",["Sp"]],
["NPV","Negative predictive value: the chance that a negative result is truly negative."],
["ADR","Adverse drug reaction. Type A = predictable, dose-related; Type B = unpredictable (allergy, idiosyncrasy).",["adverse drug reaction","adverse drug reactions"]],
["idiosyncrasy","An unpredictable non-allergic drug reaction tied to individual genetics (e.g. G6PD deficiency).",["idiosyncratic"]],
["pseudoallergy","A reaction that looks allergic but doesn't involve IgE (e.g. morphine releasing histamine directly)."],
["large local reaction","Swelling >10 cm continuous with a sting site, peaking over 1–2 days. Low future anaphylaxis risk; no venom testing needed."],
["systemic reaction","A reaction away from the sting/exposure site (hives elsewhere, breathing trouble, low BP)."],
/* ---- autoimmunity ---- */
["autoimmunity","The immune system attacking the body's own tissues.",["autoimmune"]],
["self-tolerance","The immune system's learned unresponsiveness to the body's own antigens."],
["central tolerance","Deleting strongly self-reactive T cells in the thymus (and B cells in bone marrow) before they're released."],
["peripheral tolerance","Controls that keep self-reactive cells quiet after they've left the thymus: anergy, deletion, Tregs."],
["thymus","The organ in the chest where T cells mature and self-reactive ones are deleted."],
["AIRE","A thymus gene that makes it display proteins from all over the body, so self-reactive T cells can be deleted."],
["anergy","A switched-off state: a T cell that gets signal 1 without signal 2 becomes unresponsive."],
["Tregs","Regulatory T cells: T cells that suppress other immune cells and prevent autoimmunity.",["regulatory T cells","Treg"]],
["signal 1","A T cell's receptor recognising its antigen on MHC."],
["signal 2","Costimulation: CD28 on the T cell binding B7 on the antigen-presenting cell. Needed for full activation.",["costimulation","costimulatory"]],
["CD28","The costimulatory receptor on T cells that gives signal 2 by binding B7."],
["B7","The costimulatory molecule (CD80/86) on antigen-presenting cells that binds CD28 or CTLA-4."],
["CTLA-4","An inhibitory receptor on T cells that binds B7 more strongly than CD28 does, blocking signal 2."],
["abatacept","CTLA-4-Ig: a fusion protein that mimics CTLA-4 to block signal 2. Used in RA."],
["MHC","Major histocompatibility complex: molecules that show antigen fragments to T cells. In humans called HLA.",["HLA","MHC class II"]],
["HLA-DRB1","An HLA gene; certain versions (the \"shared epitope\") raise RA risk."],
["shared epitope","A shared amino-acid sequence in some HLA-DRB1 versions that presents citrullinated peptides well, raising RA risk."],
["epitope","The exact part of an antigen an antibody or T cell recognises."],
["molecular mimicry","A microbe antigen that looks like a self-protein, so the immune response to the microbe also attacks self (e.g. rheumatic fever after GAS)."],
["superantigen","A toxin that switches on huge numbers of T cells at once, regardless of their target."],
["polyclonal activation","Activation of many different lymphocyte clones at once, not just those specific to one antigen."],
["sequestered antigen","A self-protein normally hidden from the immune system (e.g. inside the eye) that triggers autoimmunity when trauma exposes it."],
["citrullination","A chemical change to arginine in proteins (enhanced by smoking and gum disease) that can make them look foreign; key in RA.",["citrullinated"]],
["ACPA","Anti-citrullinated protein antibodies (anti-CCP): very specific for rheumatoid arthritis.",["anti-CCP"]],
["Fas","A \"death receptor\" on lymphocytes. Fas–Fas ligand triggers apoptosis; defects let self-reactive cells survive.",["Fas ligand","Fas/Fas ligand"]],
["apoptosis","Programmed, tidy cell death."],
["uveitis","Inflammation of the middle layer of the eye."],
["myasthenia gravis","Autoimmune disease where antibodies block acetylcholine receptors, causing fatigable weakness."],
["Graves' disease","Autoimmune hyperthyroidism: antibodies stimulate the TSH receptor."],
["SLE","Systemic lupus erythematosus: a systemic autoimmune disease with anti-dsDNA antibodies.",["lupus"]],
["Rheumatoid factor: an autoantibody seen in RA (less specific than ACPA).",["rheumatoid factor"]],
["RA","Rheumatoid arthritis: a systemic autoimmune joint disease.",["rheumatoid arthritis"]],
["organ-specific","Autoimmune disease limited to one organ (type 1 diabetes, Graves', MS)."],
/* ---- vaccines ---- */
["AEFI","Adverse event following immunisation: any medical event after a vaccine, whether or not the vaccine caused it.",["AEFIs"]],
["vasovagal syncope","Fainting from a reflex that slows the heart and drops blood pressure (pain, needles, standing). Pale, slow pulse, recovers lying down.",["vasovagal","syncope"]],
["myocarditis","Inflammation of the heart muscle. A rare effect of mRNA COVID vaccines, mostly in young males."],
["intussusception","Bowel telescoping into itself: intermittent severe tummy pain, \"red currant jelly\" stool. Rare after rotavirus vaccine."],
["febrile seizure","A seizure triggered by fever in a young child (6 months–5 years). Usually brief and harmless."],
["lot number","The manufacturing batch number of a vaccine; recorded so problems can be traced."],
["vaccine hesitancy","Delaying or refusing vaccines despite availability."],
["teach-back","Asking the patient to explain the plan back in their own words to check understanding."],
["presumptive approach","Stating the vaccine as the expected plan (\"Today he's due for…\") rather than asking open-endedly whether they want it."],
["motivational interviewing","A counselling style that explores the person's own reasons for change rather than arguing."]
];

B4.figs={
 "w14-rash": {
  "Primary lesions": [
   {
    "f": "img/w14-rash-rash-6.jpg",
    "c": "Primary lesions you can see or feel: macule, patch, papule, plaque, nodule, tumour",
    "s": "Describing the Rash, slide 6"
   },
   {
    "f": "img/w14-rash-rash-8.jpg",
    "c": "Fluid-filled and special primary lesions: vesicle, bulla, pustule, wheal, cyst, comedo, burrow, telangiectasia",
    "s": "Describing the Rash, slide 8"
   },
   {
    "f": "img/w14-rash-rash-9.jpg",
    "c": "Fluid lesions in cross-section: where the fluid sits in the skin",
    "s": "Describing the Rash, slide 9"
   }
  ],
  "Secondary lesions": [
   {
    "f": "img/w14-rash-rash-11.jpg",
    "c": "Secondary lesions: what the surface does next (scale, crust, erosion, ulcer, excoriation, lichenification…)",
    "s": "Describing the Rash, slide 11"
   }
  ],
  "Provocation signs & traps": [
   {
    "f": "img/w14-rash-rash-16.jpg",
    "c": "Provocation signs: Koebner, Nikolsky, Auspitz, Darier",
    "s": "Describing the Rash, slide 16"
   }
  ],
  "Practice cases": [
   {
    "f": "img/w14-rash-rash-18.jpg",
    "c": "Worked example: plaque psoriasis on the arms",
    "s": "Describing the Rash, slide 18"
   },
   {
    "f": "img/w14-rash-rash-19.jpg",
    "c": "Worked example: grouped vesicles on the lip = herpes simplex",
    "s": "Describing the Rash, slide 19"
   },
   {
    "f": "img/w14-rash-rash-25.jpg",
    "c": "Case: unilateral dermatomal vesicles = herpes zoster",
    "s": "Describing the Rash, slide 25"
   }
  ],
  "Arrangement & distribution": [
   {
    "f": "img/w14-rash-rash-13.jpg",
    "c": "Configuration: linear, annular, grouped, zosteriform, target, serpiginous, reticulated, nummular",
    "s": "Describing the Rash, slide 13"
   }
  ]
 },
 "w14-fever": {
  "Fever vs hyperthermia": [
   {
    "f": "img/w14-fever-fever-5.jpg",
    "c": "Fever (set point raised) vs hyperthermia (heat gain beats heat loss)",
    "s": "Fever & Hyperthermia, slide 5"
   }
  ],
  "Why fever happens & how antipyretics work": [
   {
    "f": "img/w14-fever-fever-4.jpg",
    "c": "From infection to fever: cytokines → PGE₂ → raised set point",
    "s": "Fever & Hyperthermia, slide 4"
   },
   {
    "f": "img/w14-fever-fever-7.jpg",
    "c": "Where antipyretics act: less PGE₂ → set point returns to normal",
    "s": "Fever & Hyperthermia, slide 7"
   }
  ]
 },
 "w14-peds": {
  "Kawasaki disease & MIS-C": [
   {
    "f": "img/w14-peds-peds-25.jpg",
    "c": "Kawasaki disease: fever ≥5 days + 4 of 5 features (conjunctivitis, rash, adenopathy, strawberry tongue, hand/foot changes)",
    "s": "Paediatric Fever, slide 25"
   }
  ]
 },
 "w14-sepsis": {
  "The 4 links in the chain of survival": [
   {
    "f": "img/w14-sepsis-sepsis-26.jpg",
    "c": "The chain of survival: recognition → treatment → source control → life support",
    "s": "Basics of Sepsis, slide 26"
   },
   {
    "f": "img/w14-sepsis-sepsis-31.jpg",
    "c": "Every hour of antibiotic delay after hypotension raises mortality",
    "s": "Basics of Sepsis, slide 31"
   }
  ],
  "Recognising sepsis": [
   {
    "f": "img/w14-sepsis-sepsis-29.jpg",
    "c": "Pillars of early detection: physiology, symptoms, high-risk populations",
    "s": "Basics of Sepsis, slide 29"
   }
  ],
  "Archetypal cases": [
   {
    "f": "img/w14-sepsis-sepsis-36.jpg",
    "c": "Case 1: a rapidly spreading rash after a trivial scratch = necrotising fasciitis until proven otherwise",
    "s": "Basics of Sepsis, slide 36"
   }
  ],
  "Definition & septic shock": [
   {
    "f": "img/w14-sepsis-sepsis-14.jpg",
    "c": "What goes wrong in the microcirculation in sepsis",
    "s": "Basics of Sepsis, slide 14"
   }
  ]
 },
 "w14-acute": {
  "Cardinal signs & why they happen": [
   {
    "f": "img/w14-acute-acute-4.jpg",
    "c": "The cardinal signs of inflammation",
    "s": "Pathology of Acute Inflammation, slide 4"
   },
   {
    "f": "img/w14-acute-acute-11.jpg",
    "c": "Neutrophils: multilobed nuclei, the hallmark of acute inflammation",
    "s": "Pathology of Acute Inflammation, slide 11"
   }
  ],
  "The 4 pathologic types": [
   {
    "f": "img/w14-acute-acute-17.jpg",
    "c": "Fibrinous pericarditis",
    "s": "Pathology of Acute Inflammation, slide 17"
   },
   {
    "f": "img/w14-acute-acute-18.jpg",
    "c": "Serous inflammation: skin blister (histology)",
    "s": "Pathology of Acute Inflammation, slide 18"
   },
   {
    "f": "img/w14-acute-acute-20.jpg",
    "c": "Ulcer: a breach through the mucosa (histology)",
    "s": "Pathology of Acute Inflammation, slide 20"
   },
   {
    "f": "img/w14-acute-acute-10.jpg",
    "c": "Gross specimens: acutely inflamed appendix",
    "s": "Pathology of Acute Inflammation, slide 10"
   }
  ]
 },
 "w14-chronic": {
  "Granulomas": [
   {
    "f": "img/w14-chronic-chronic-9.jpg",
    "c": "Lung with a small nodule (arrow): neoplasm or inflammation?",
    "s": "Pathology of Chronic Inflammation, slide 9"
   },
   {
    "f": "img/w14-chronic-chronic-10.jpg",
    "c": "Cut nodule: chalky, cheese-like centre = caseating granuloma (classic for TB)",
    "s": "Pathology of Chronic Inflammation, slide 10"
   },
   {
    "f": "img/w14-chronic-chronic-12.jpg",
    "c": "Granuloma under the microscope",
    "s": "Pathology of Chronic Inflammation, slide 12"
   }
  ],
  "Case: nasal polyps (allergic chronic inflammation)": [
   {
    "f": "img/w14-chronic-chronic-15.jpg",
    "c": "Nasal polyps removed from a patient with long-standing allergic rhinitis",
    "s": "Pathology of Chronic Inflammation, slide 15"
   }
  ],
  "Chronic inflammatory cells": [
   {
    "f": "img/w14-chronic-chronic-17.jpg",
    "c": "Eosinophils: bright red granules, bilobed nuclei (allergic nasal polyp)",
    "s": "Pathology of Chronic Inflammation, slide 17"
   },
   {
    "f": "img/w14-chronic-chronic-19.jpg",
    "c": "Lymphocytes: small round cells that are mostly nucleus",
    "s": "Pathology of Chronic Inflammation, slide 19"
   },
   {
    "f": "img/w14-chronic-chronic-20.jpg",
    "c": "Plasma cells: off-centre \"clock-face\" nuclei",
    "s": "Pathology of Chronic Inflammation, slide 20"
   }
  ]
 },
 "w15-allergy": {
  "Gell & Coombs hypersensitivity": [
   {
    "f": "img/w15-allergy-allergy-8.jpg",
    "c": "Type I: IgE on mast cells",
    "s": "Approach to Allergy, slide 8"
   },
   {
    "f": "img/w15-allergy-allergy-9.jpg",
    "c": "Type II: antibodies against cells",
    "s": "Approach to Allergy, slide 9"
   },
   {
    "f": "img/w15-allergy-allergy-10.jpg",
    "c": "Type III: immune complexes",
    "s": "Approach to Allergy, slide 10"
   },
   {
    "f": "img/w15-allergy-allergy-11.jpg",
    "c": "Type IV: T-cell mediated",
    "s": "Approach to Allergy, slide 11"
   }
  ],
  "Anaphylaxis: recognise it": [
   {
    "f": "img/w15-allergy-allergy-14.jpg",
    "c": "Clinical criteria for anaphylaxis (WAO)",
    "s": "Approach to Allergy, slide 14"
   }
  ],
  "Anaphylaxis: treat it": [
   {
    "f": "img/w15-allergy-allergy-54.jpg",
    "c": "Using an EpiPen (1): fist grip, orange tip down, remove the cap",
    "s": "Approach to Allergy, slide 54"
   },
   {
    "f": "img/w15-allergy-allergy-55.jpg",
    "c": "Using an EpiPen (2): outer thigh, push until it clicks, hold, then go to the ED",
    "s": "Approach to Allergy, slide 55"
   }
  ],
  "Allergic rhinitis": [
   {
    "f": "img/w15-allergy-allergy-25.jpg",
    "c": "Classifying allergic rhinitis: intermittent vs persistent, mild vs moderate–severe",
    "s": "Approach to Allergy, slide 25"
   }
  ],
  "Food reactions & food allergy pathogenesis": [
   {
    "f": "img/w15-allergy-allergy-37.jpg",
    "c": "Dual-antigen hypothesis: sensitised through the skin, tolerant through the gut",
    "s": "Approach to Allergy, slide 37"
   }
  ],
  "Immediate food allergy: diagnose & treat": [
   {
    "f": "img/w15-allergy-allergy-45.jpg",
    "c": "The top food allergens in North America",
    "s": "Approach to Allergy, slide 45"
   }
  ],
  "Venom (stinging insect) allergy": [
   {
    "f": "img/w15-allergy-allergy-77.jpg",
    "c": "Normal local reaction to a sting",
    "s": "Approach to Allergy, slide 77"
   },
   {
    "f": "img/w15-allergy-allergy-87.jpg",
    "c": "Yellow jacket: the insect most likely to have stung you",
    "s": "Approach to Allergy, slide 87"
   },
   {
    "f": "img/w15-allergy-allergy-97.jpg",
    "c": "Risk of a systemic reaction on the next sting, by original reaction",
    "s": "Approach to Allergy, slide 97"
   }
  ],
  "Drug allergy & penicillin labels": [
   {
    "f": "img/w15-allergy-allergy-63.jpg",
    "c": "Penicillin reactions by Gell & Coombs type",
    "s": "Approach to Allergy, slide 63"
   }
  ]
 },
 "w15-testing": {
  "Skin testing": [
   {
    "f": "img/w15-testing-testing-26.jpg",
    "c": "Skin prick vs intradermal testing",
    "s": "Understanding Allergy Testing, slide 26"
   },
   {
    "f": "img/w15-testing-testing-27.jpg",
    "c": "Skin prick test: a positive is a wheal ≥3 mm larger than the negative control",
    "s": "Understanding Allergy Testing, slide 27"
   },
   {
    "f": "img/w15-testing-testing-29.jpg",
    "c": "Intradermal testing (used for drugs and venom)",
    "s": "Understanding Allergy Testing, slide 29"
   }
  ],
  "Likelihood ratios (concept, not calculation)": [
   {
    "f": "img/w15-testing-testing-19.jpg",
    "c": "Same test, different pre-test probability → very different post-test probability",
    "s": "Understanding Allergy Testing, slide 19"
   }
  ]
 },
 "w13-interp": {
  "CSF & meningitis": [
   {
    "f": "img/w13-interp-interp-27.jpg",
    "c": "CSF parameters by cause of meningitis",
    "s": "Interpreting Micro Tests, slide 27"
   },
   {
    "f": "img/w13-interp-interp-32.jpg",
    "c": "Cryptococcus in CSF: India ink and stained smear",
    "s": "Interpreting Micro Tests, slide 32"
   }
  ],
  "Gram stain: the extra clues": [
   {
    "f": "img/w13-interp-interp-17.jpg",
    "c": "Blood culture Gram stain: Gram-positive cocci in chains",
    "s": "Interpreting Micro Tests, slide 17"
   },
   {
    "f": "img/w13-interp-interp-18.jpg",
    "c": "Blood culture Gram stain: Gram-negative bacilli",
    "s": "Interpreting Micro Tests, slide 18"
   },
   {
    "f": "img/w13-interp-interp-19.jpg",
    "c": "Blood culture Gram stain: budding yeast",
    "s": "Interpreting Micro Tests, slide 19"
   }
  ]
 },
 "w13-class": {
  "The lab calls with a Gram stain: what is it, and what do you do?": [
   {
    "f": "img/w13-class-class-15.jpg",
    "c": "S. aureus: Gram-positive cocci in clusters, catalase positive, coagulase positive",
    "s": "Classification of Microbes, slide 15"
   }
  ],
  "The strep and enterococci you'll actually meet": [
   {
    "f": "img/w13-class-class-16.jpg",
    "c": "Streptococci: hemolysis on blood agar; cocci in chains",
    "s": "Classification of Microbes, slide 16"
   }
  ],
  "Virus structure": [
   {
    "f": "img/w13-class-class-34.jpg",
    "c": "Enveloped viruses take their envelope from the host membrane as they bud",
    "s": "Classification of Microbes, slide 34"
   }
  ],
  "Viral replication cycle (7 steps)": [
   {
    "f": "img/w13-class-class-47.jpg",
    "c": "Influenza replication cycle",
    "s": "Classification of Microbes, slide 47"
   }
  ],
  "Fungi": [
   {
    "f": "img/w13-class-class-56.jpg",
    "c": "Yeasts (budding single cells) vs moulds (hyphae)",
    "s": "Classification of Microbes, slide 56"
   },
   {
    "f": "img/w13-class-class-58.jpg",
    "c": "Mould under the microscope (lactophenol cotton blue)",
    "s": "Classification of Microbes, slide 58"
   }
  ],
  "Mycobacteria": [
   {
    "f": "img/w13-class-class-60.jpg",
    "c": "Mycobacteria: mycolic-acid wall; acid-fast bacilli on Ziehl-Neelsen stain",
    "s": "Classification of Microbes, slide 60"
   }
  ],
  "Parasites & prions": [
   {
    "f": "img/w13-class-class-66.jpg",
    "c": "Parasite diagnostics: smears, PCR, rapid malaria antigen test",
    "s": "Classification of Microbes, slide 66"
   }
  ],
  "Gram-positive vs Gram-negative": [
   {
    "f": "img/w13-class-class-11.jpg",
    "c": "Gram-positive vs Gram-negative cell walls",
    "s": "Classification of Microbes, slide 11"
   }
  ]
 }
};

/* ============ WEEK STUDY SHEETS (mind maps) ============
   One condensed sheet per week, organised by idea rather than by lecture.
   branch: t = title, q = the question it answers, img/cap = lecture figure,
   n = [label, text] nodes, x = cross-links to other branches.
   <span class="k"> = tested on past exams.                                   */
B4.sheets={
13:{center:"Infection basics",sub:"What is the bug, where does it live, how does it spread, how do we find it, how do we kill it?",
branches:[
{t:"What is it?",q:"Classify the bug and you know how to test for it and treat it",img:"img/w13-class-class-15.jpg",cap:"GPC in clusters = Staph",n:[
["Gram + (purple)","Thick wall, no outer membrane. <span class='k'>Clusters = Staph</span>: coagulase + = <i>S. aureus</i>, − = CoNS. <span class='k'>Chains = Strep</span> (catalase −)."],
["Strep to know","GAS: throat, skin, nec fasc, never penicillin-resistant · <span class='k'>GBS: newborns</span> · <span class='k'>S. pneumoniae: #1 CAP</span>, meningitis · viridans: endocarditis after dental work · Enterococcus: UTI, abdomen"],
["Gram + rods","<i>C. diff</i> colitis after antibiotics · <i>tetani</i> spastic · <i>botulinum</i> flaccid (no honey &lt;1 y) · <i>perfringens</i> gangrene · <i>Listeria</i>: newborns, pregnancy, elderly"],
["Gram − (pink)","LPS outer membrane. Diplococci = <i>Neisseria</i>. Rods: <span class='k'><i>E. coli</i> #1 UTI</span>, <i>Klebsiella</i>, <i>Pseudomonas</i> (burns, CF, ICU, neutropenia). Gut anaerobe: <i>Bacteroides</i>."],
["Not on Gram stain","<i>Mycoplasma</i> (no wall → <span class='k'>β-lactams useless</span>), <i>Chlamydia</i>, <i>Treponema</i>, mycobacteria (<span class='k'>acid-fast</span>, slow)"],
["Viruses · fungi · parasites","Enveloped viruses die with alcohol; naked ones (noro, rota) need soap. Fungi: ergosterol + β-glucan; yeast (<i>Candida</i>, <i>Crypto</i>) vs mould (<i>Aspergillus</i>). Parasites can't be cultured → smear, stool O&amp;P."]],
x:"Gram stain result → empiric drug: see Killing it"},
{t:"Where it lives",q:"Is this growth a problem?",n:[
["4 words","<span class='k'>Commensal</span> = normal home · <span class='k'>coloniser</span> = unusual site, no harm → don't treat · <span class='k'>infection</span> = disease → treat · <span class='k'>dysbiosis</span> = community shift (<i>C. diff</i>, BV)"],
["Flora → disease","Skin → cellulitis, abscess · gut perforation → peritonitis (GN + anaerobes) · mouth → <span class='k'>viridans endocarditis</span> · vagina: <i>Lactobacillus</i> keeps pH low"],
["Sterile sites","<span class='k'>Blood, CSF, lower airway, bladder</span>: growth usually = infection"]],
x:"Antibiotics wipe out gut flora → C. diff (Killing it)"},
{t:"How it spreads",q:"Which link do you break, and which PPE?",n:[
["Chain","Agent → reservoir → exit → <b>mode</b> → entry → <b>host</b>. <span class='k'>Hand hygiene breaks the mode</span>; vaccination protects the host."],
["Contact","Gloves + gown: MRSA, <i>C. diff</i>, norovirus, RSV. <span class='k'><i>C. diff</i> and noro → soap and water</span>, not alcohol."],
["Droplet","≥5 µm, falls within 2 m → mask + eyes: influenza, pertussis, mumps, meningococcus. AGMP → N95."],
["Airborne","&lt;5 µm, hangs in the air → <span class='k'>N95 + negative-pressure room: TB, measles, varicella</span>"],
["PPE order","On: HH → gown → mask → eyes → gloves. <span class='k'>Off: gloves first</span> → gown → HH → eyes → mask → HH."],
["Controls","Engineering (most effective) > administrative > PPE (last line)"]],
x:"Spores and naked viruses survive alcohol (What is it?)"},
{t:"Outbreaks",q:"More cases than expected?",n:[
["Levels","Sporadic · <span class='k'>endemic = usual level, even if high</span> (TB on a reserve) · epidemic/outbreak = above expected · pandemic = across continents"],
["Separate people","<span class='k'>Isolation = the sick · quarantine = exposed but well</span>"],
["Epi curve","<span class='k'>One sharp peak = point source</span> (buffet) · plateau = continuous source · rising waves = person to person"],
["Response","Verify → case definition → line list → epi curve → hypothesis → control → communicate. Reportable diseases give public health legal power to act. Ward GI outbreak = ≥3 cases in 4 days."]]},
{t:"Finding it",q:"Right specimen, right test, right reading",img:"img/w13-interp-interp-27.jpg",cap:"CSF by cause of meningitis",n:[
["Good specimen","Right site · <span class='k'>before antibiotics</span> · enough volume · <span class='k'>tissue, not a surface swab</span> · 2 identifiers"],
["Pick the test","Culture = bug + <span class='k'>susceptibilities (only test that gives them)</span> · PCR = fast, targeted, can't tell alive from dead · serology: <span class='k'>IgM = acute, IgG = immune</span>; paired sera 4× rise"],
["Blood cultures","≥2 sets, volume matters most. <span class='k'>CoNS in 1 of several sets = contaminant</span>; <i>S. aureus</i> or GN rods = always real"],
["Urine","<span class='k'>Asymptomatic bacteriuria: don't treat</span> (except pregnancy, before urology). Never from the bag."],
["CSF","<span class='k'>Bacterial: neutrophils, low glucose, high protein</span>. Viral: lymphocytes, normal glucose. Newborn: GBS, <i>E. coli</i>, <i>Listeria</i>; older: pneumococcus, meningococcus."],
["Diarrhea","Mild watery → fluids. After antibiotics → <i>C. diff</i> (GDH + toxin). Bloody → culture."]],
x:"Culture back → narrow the drug (Killing it)"},
{t:"Killing it",q:"Is it bacterial → likely bug → narrowest drug → narrow again",img:"img/w13-class-class-60.jpg",cap:"Acid-fast bacilli",n:[
["Timing","<span class='k'>Shock, meningitis, febrile neutropenia → now</span>. Stable deep infection (osteo) → culture first. Viral → none."],
["Know the gaps","<span class='k'>Penicillin misses <i>S. aureus</i></span> · <span class='k'>ceftriaxone misses <i>Pseudomonas</i>, Enterococcus, anaerobes</span> · pip-tazo/meropenem cover <i>Pseudomonas</i> · <span class='k'>MRSA → vancomycin</span>"],
["Empiric picks","Cellulitis: cephalexin/cefazolin (MRSA risk: TMP-SMX, doxy, vanc) · cystitis: nitrofurantoin · abdomen: <span class='k'>ceftriaxone + metronidazole</span> · CAP admitted: ceftriaxone + azithro · <span class='k'><i>C. diff</i>: oral vancomycin</span>"],
["Targets","Wall: β-lactams, vanc · 30S: aminoglycosides, doxy · 50S: macrolides, clinda · DNA: FQ, metronidazole · folate: TMP-SMX"],
["Toxicity","Aminoglycosides: kidney + ear · vanc: kidney · FQ: tendon, QT · <span class='k'>clinda: <i>C. diff</i></span> · TMP-SMX: ↑K, SJS"],
["Resistance","<span class='k'>MRSA: mecA/PBP2a</span> · ESBL destroys ceftriaxone → carbapenem · VRE: D-Ala-D-Lac · <i>Pseudomonas</i>: porins, pumps"],
["Not bacteria","Azoles block ergosterol (<span class='k'>↑ warfarin</span>) · ampho: kidneys · echinocandins: wall, can't reach eye/brain · <span class='k'>acyclovir: viral DNA polymerase</span> (val- = better oral) · <span class='k'>oseltamivir: neuraminidase</span>"]]}
]},
14:{center:"The host responds",sub:"Inflammation and fever are the response; sepsis and immune defects are when it goes wrong; the skin shows it.",
branches:[
{t:"Inflammation",q:"Acute or chronic, and what pattern?",img:"img/w14-chronic-chronic-10.jpg",cap:"Caseating granuloma (TB)",n:[
["Cardinal signs","Vessels <b>dilate</b> → red, hot · <b>leak</b> → swollen · mediators on nerves → pain · → loss of function"],
["Acute","Days, <span class='k'>neutrophils</span>. Purulent (pus, abscess) · <span class='k'>fibrinous (post-MI pericarditis)</span> · serous (blister) · ulcer"],
["Abscess","<span class='k'>No blood supply in the centre → antibiotics can't reach → drain it</span>"],
["Chronic","Weeks–months: macrophages, lymphocytes, plasma cells; <span class='k'>eosinophils = allergy/parasites</span> (nasal polyps)"],
["Granuloma","<span class='k'>Epithelioid macrophages ± giant cells, ringed by T cells</span>; walls off what can't be cleared. <span class='k'>Caseating = TB</span>; rule out TB before anti-TNF."]],
x:"Cytokines spill over → fever"},
{t:"Fever",q:"Has the thermostat moved?",img:"img/w14-fever-fever-5.jpg",cap:"Fever vs hyperthermia",n:[
["Thermostat","Hypothalamus, set point ~37 °C. Cold → constrict + shiver; hot → dilate + sweat."],
["Fever","<span class='k'>IL-1, IL-6, TNF → COX-2 → PGE₂ → set point ↑</span>. Antipyretics work; give for comfort."],
["Hyperthermia","<span class='k'>Set point normal</span>, heat gain beats loss (heat stroke, drugs) → <span class='k'>antipyretics don't work, cool them</span>"],
["Approach","PPE → stable? qSOFA → history (travel → malaria, MRSA risks) → exam → <span class='k'>2 sets of blood cultures</span> → LP/imaging if needed"],
["Fever + rash, act now","<span class='k'>Meningococcemia · nec fasc · toxic shock · endocarditis</span>"]]},
{t:"Who is febrile?",q:"The host changes the bugs and the urgency",img:"img/w14-peds-peds-25.jpg",cap:"Kawasaki disease",n:[
["Young infant","Can look well and be bacteremic → <span class='k'>full septic work-up</span> (blood, urine, CSF) → cover <span class='k'>LEG: <i>Listeria</i>, <i>E. coli</i>, GBS</span>"],
["Child","Find the focus. &lt;3 y, no source → urine: <span class='k'>febrile UTI = pyelonephritis</span>. <span class='k'>Antipyretics don't prevent febrile seizures.</span>"],
["≥5 days","<span class='k'>Kawasaki: CRASH</span> (conjunctivitis, rash, adenopathy, strawberry tongue, hands/feet). <span class='k'>Not hepatosplenomegaly.</span> Risk: coronary aneurysm."],
["Older adult","Blunted fever; shows as <span class='k'>delirium, falls, decline</span>. Asymptomatic bacteriuria is common: keep looking."],
["Neutropenic","<span class='k'>Emergency: cultures + IV antipseudomonal β-lactam within 1 h</span> (pip-tazo, cefepime, meropenem); + vanc if line, skin, pneumonia or unstable; antifungal if fever lasts 4–7 days"]]},
{t:"Sepsis",q:"Organ dysfunction from a dysregulated host response",img:"img/w14-sepsis-sepsis-31.jpg",cap:"Mortality rises with each hour of delay",n:[
["Definition","<span class='k'>Life-threatening organ dysfunction from a dysregulated host response to infection</span>"],
["qSOFA","<span class='k'>RR &gt;22 · SBP &lt;100 · altered mentation; ≥2 = positive</span> (slide cut-offs; Sepsis-3 uses ≥22, ≤100)"],
["Septic shock","<span class='k'>Hypotension despite fluids → vasopressors</span>. Vessels dilate and leak."],
["Chain of survival","<span class='k'>Recognise → antibiotics (~8% mortality/hour of delay) → source control → life support</span>"],
["Classic case","Painful, fast-spreading red leg + tachycardia = nec fasc → surgery + vanc + pip-tazo + clinda"]]},
{t:"Immune defects",q:"Bug pattern + age of onset → broken arm",n:[
["Suspect it","≥2 warning signs (<span class='k'>adult ≥2 ear infections/yr, child ≥4</span>, IV antibiotics, odd bugs). <span class='k'>Most are secondary</span> (drugs, HIV, cancer)."],
["Antibody","<span class='k'>After 6 months</span> (maternal IgG gone): sinus/ear/chest, encapsulated bugs. <span class='k'>IgA deficiency = most common</span>; CVID → IgG replacement."],
["T cell","<span class='k'>&lt;6 months</span>: thrush, PJP, failure to thrive, live-vaccine infection. SCID: low TRECs on newborn screen."],
["Phagocyte · complement","CGD: <span class='k'>catalase-positive bugs</span>, abscesses. <span class='k'>Terminal complement → recurrent <i>Neisseria</i></span>."],
["Spleen","No spleen → encapsulated bacteria → vaccinate: pneumococcus, meningococcus, Hib"],
["HIV","CD4 &lt;200 PJP · &lt;100 toxo, Crypto · &lt;50 MAC, CMV · TB at any CD4. Crypto anywhere → HIV test + CSF CrAg."]]},
{t:"Describe the rash",q:"Lesion → descriptors → arrangement → distribution",img:"img/w14-rash-rash-19.jpg",cap:"Grouped vesicles = HSV",n:[
["Can you feel it?","No → macule/patch. Yes → papule/plaque/nodule. Fluid → vesicle/bulla/pustule. <span class='k'>Wheal = each lasts &lt;24 h</span>."],
["Secondary","Scale, crust (honey = impetigo), erosion (no scar) vs ulcer (into dermis), excoriation, lichenification"],
["Pattern = diagnosis","Annular → tinea · grouped → HSV · <span class='k'>dermatomal, stops at midline → zoster</span> · target → EM · extensors + silvery scale → psoriasis · flexures → eczema"],
["Always check","<span class='k'>Mouth, eyes, palms, soles</span>: syphilis, EM, hand-foot-mouth; mucosa + new drug → <span class='k'>SJS/TEN</span>"],
["Signs","Koebner (psoriasis) · Nikolsky (TEN, pemphigus) · palpable purpura = vasculitis"]]}
]},
15:{center:"When immunity misfires",sub:"Too much (allergy), against self (autoimmunity), and the reactions and worries around vaccines.",
branches:[
{t:"Hypersensitivity",q:"Which part of the immune system does the damage?",img:"img/w15-allergy-allergy-63.jpg",cap:"Penicillin reactions by type",n:[
["I · IgE","<span class='k'>Minutes</span>: mast cells degranulate → anaphylaxis, hives, rhinitis, food allergy"],
["II · cytotoxic","IgG/IgM against cells → <span class='k'>drug-induced hemolytic anemia</span>, thrombocytopenia"],
["III · immune complex","Complexes lodge in vessels → <span class='k'>serum sickness</span>, drug fever, vasculitis"],
["IV · T cell","<span class='k'>Days</span> → <span class='k'>SJS/TEN</span>, contact dermatitis, morbilliform rash"]],
x:"Mnemonic ACID: Anaphylactic, Cytotoxic, Immune complex, Delayed"},
{t:"Anaphylaxis",q:"Recognise in minutes, treat in seconds",img:"img/w15-allergy-allergy-54.jpg",cap:"EpiPen: fist grip, orange tip down",n:[
["Recognise","Minutes (almost always &lt;1 h); <span class='k'>≥2 systems</span> (skin, breathing, BP, GI), or low BP alone after a known allergen"],
["Treat","Remove trigger → <span class='k'>IM epinephrine 1 mg/mL, 0.01 mg/kg, max 0.5 mg adult, anterolateral thigh</span> → repeat q5–15 min → then O₂, fluids, salbutamol, antihistamine"],
["Auto-injector","EpiPen Jr 0.15 mg (up to ~25–30 kg) · EpiPen 0.3 mg. Hold 5 s, then ED."],
["Faint or anaphylaxis?","<span class='k'>Faint: slow HR, pale, recovers lying down. Anaphylaxis: fast HR, low BP, hives/wheeze.</span> Unsure → epinephrine."]]},
{t:"Allergy by trigger",q:"Each trigger has its own decision",img:"img/w15-allergy-allergy-37.jpg",cap:"Skin sensitises, gut tolerises",n:[
["Food","Specific food, reproducible, within minutes. Avoid + auto-injector. <span class='k'>Introduce peanut/egg at 4–6 months</span> (skin sensitises, gut tolerises). Milk/egg outgrown; peanut rarely."],
["Drug","<span class='k'>&gt;90% with a penicillin label aren't allergic</span>. Immediate → avoid/skin test · mild late rash → re-challenge · <span class='k'>SJS, blisters, cytopenia → never re-challenge</span>."],
["Sting","<span class='k'>Large local (&gt;10 cm, contiguous) → no testing or VIT</span> · skin-only systemic → EpiPen · <span class='k'>beyond the skin → epinephrine + VIT</span> (risk → &lt;5%)"],
["Rhinitis","Itch = allergic. <span class='k'>Year-round indoors → dust mite</span>; Apr–May trees, May–Jun grass, Aug–Sep ragweed. Intranasal steroid + 2nd-gen antihistamine; no Benadryl or decongestant sprays."],
["Who does what","Pharmacist: advice, OTC · family doctor: working diagnosis, EpiPen, referral · allergist: tests, challenges, immunotherapy"]]},
{t:"Allergy testing",q:"Does the test change what the history says?",img:"img/w15-testing-testing-27.jpg",cap:"Positive SPT: wheal ≥3 mm",n:[
["History first","<span class='k'>The history is the best test.</span> Tests only detect IgE: <span class='k'>sensitised ≠ allergic</span>."],
["Skin prick","<span class='k'>Positive = wheal ≥3 mm above the negative control</span>; needs histamine + saline controls; stop antihistamines"],
["Serum IgE","When SPT isn't possible. Ara h 2 best predicts true peanut allergy."],
["Pre-test matters","Convincing history + negative test → still ~75–80% likely allergic: don't reassure"],
["Gold standard","<span class='k'>Oral challenge</span>"]]},
{t:"Autoimmunity",q:"Tolerance is enforced, then it breaks",n:[
["Tolerance","<span class='k'>Central</span>: delete strong self-reactors (thymus, marrow). <span class='k'>Peripheral</span>: anergy (signal 1 without signal 2), deletion, Tregs."],
["Two signals","TCR + MHC (1) and CD28–B7 (2). CTLA-4 blocks 2. <span class='k'>Abatacept = CTLA-4-Ig</span> (RA)."],
["How it breaks","Defective deletion (Fas) · superantigen (Kawasaki) · <span class='k'>molecular mimicry</span> · hidden antigen released (uveitis) · <span class='k'>modified self: citrullination → RA</span>. Mimicry is a breakdown, not a tolerance mechanism."],
["Who","~1 in 30, mostly women; <span class='k'>HLA class II = strongest gene link</span>; B27 → ankylosing spondylitis"],
["RA","<span class='k'>Shared epitope + smoking or gum disease → citrullinated proteins → ACPA</span> → joint damage"],
["Approach","Suspect it in any specialty → autoantibodies, biopsy → replace what's lost (insulin, thyroxine) or suppress (DMARDs, rituximab)"]]},
{t:"Vaccines",q:"After the needle, and before it",n:[
["AEFI","Any event after a vaccine; <span class='k'>timing ≠ causation; report serious or unexpected events without proof</span>"],
["By timing","<span class='k'>Minutes: anaphylaxis</span> · 1–2 d: sore arm, fever · ~7–10 d: MMR fever/rash, MMRV febrile seizure · days after mRNA dose 2: myocarditis · ≤1 wk rotavirus: intussusception"],
["Hesitancy","<span class='k'>Hesitant ≠ refusing</span> (~19% hesitant, ~3% refuse)"],
["Counsel","Prepare → <span class='k'>listen to every concern first</span> → ask what they know → answer honestly, <span class='k'>never hide side effects</span> → teach-back"]],
x:"Anaphylaxis after a vaccine: same treatment as any anaphylaxis"}
]}
};

/* ================= VISUAL FRAMEWORK ================= */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V={};
const VACTIVE=new Set();
const VTXT={
gram:['Why Gram-positives stay purple','Step through the 4 reagents with the buttons. Watch the cells (top) and the wall cross-section (bottom) change colour.','Alcohol is the decisive step: the thick Gram-positive wall traps the dye; the thin Gram-negative wall loses it with its outer membrane, then takes up pink safranin.'],
viral:['The 7 steps of viral replication, and the drug that blocks each one','The pink number moves through the cell step by step. Tap any number to stop on it and read the details.','Antivirals each block one step: acyclovir → genome replication (viral DNA polymerase); oseltamivir → release (neuraminidase).'],
chain:['The chain of infection','Each ring is one link in the chain. Tap a link to see what it means and how to break it.','Infection needs every link. Hand hygiene breaks the “mode of transmission” link — the one we control most easily.'],
spread:['Droplet vs airborne spread','The person coughs every few seconds. Pink dots are large droplets; purple dots are tiny aerosols. Watch where each ends up.','Droplets fall within 2 m → mask + eye protection. Aerosols stay in the air and travel → N95 + negative-pressure room.'],
precaution:['Which PPE does this patient need?','Pick a patient. The PPE they need lights up; the rest stays greyed out.','Contact = gloves + gown. Droplet = mask + eye protection. Airborne = N95 + negative-pressure room.'],
ppe:['Putting PPE on and taking it off','Choose “on” or “off”, then press Play or tap a step. The figure changes with each step.','Gloves go on last and come off first. The mask comes off last.'],
epicurve:['Reading an epidemic curve','Each bar is the number of new cases that day. Switch between the 4 outbreak types and compare the shapes.','One sharp peak = single (point) source. Repeating, growing waves = person-to-person (propagated).'],
bloodcx:['Is this positive blood culture real?','Each scenario shows 2 sets of bottles. A yellow, cloudy bottle has growth. Read the verdict and why.','Skin flora in 1 bottle = contaminant. Same organism in several sets, any S. aureus, or gut Gram-negatives = real infection.'],
csf:['Reading a CSF result','Choose a diagnosis. The pink bar is its typical range; the pale green zone is normal. See where pink sits compared with green.','Bacterial: very high neutrophils, low glucose, high protein. Viral: lymphocytes with normal glucose.'],
menage:['Bacterial meningitis: which organism at which age','Read across each row: a filled box means that organism is a key cause at that age.','Newborns: GBS, E. coli, Listeria. Ages 2–50: pneumococcus and meningococcus. Listeria returns after 50.'],
abx:['Where each antibiotic class acts in the bacterium','Tap a drug class. Its target inside the bacterial cell glows pink.','Cell wall: β-lactams, vancomycin. Ribosome: 30S (aminoglycosides, tetracyclines), 50S (macrolides, clindamycin). DNA: fluoroquinolones, metronidazole.'],
spectrum:['Which antibiotics cover which bugs','Tap a bug in the top row. Drugs that cover it turn pink. A full dot means reliable cover; a half dot means partial.','Pseudomonas: pip-tazo, ceftazidime, meropenem, aztreonam — not ceftriaxone or ertapenem. MRSA: vancomycin.'],
mic:['MIC and zone size: two ways to say the same thing','Drag the slider. The arrow moves along the MIC scale and the clear zone around the disk on the plate shrinks.','Low MIC = big clear zone = susceptible. High MIC = small zone = resistant.'],
fungal:['Antifungals target what human cells don\'t have','Tap a drug class to see which part of the fungal cell it damages. Orange dots are ergosterol in the membrane.','Membrane ergosterol: azoles, terbinafine, amphotericin B. Cell-wall β-glucan: echinocandins.'],
microbiome:['Normal flora around the body','Tap a dot on the body (or a button) to see that site\'s usual flora and the diseases they cause.','Disease = flora in the wrong place (breach), an outside invader, or a shift in the community (dysbiosis).'],
extrav:['What happens inside an inflamed blood vessel','The animation runs through 6 steps; the current step is highlighted below. Follow the white cell (neutrophil) as it leaves the vessel. Tap a step to pause on it.','Vessels dilate (red, hot) and leak (swelling); neutrophils roll, stick, squeeze out and eat the bacteria (pus).'],
inftypes:['The 4 patterns of acute inflammation','Tap a picture to read about that pattern.','Purulent = pus · fibrinous = fibrin · serous = watery fluid · ulcer = a hole through the surface.'],
granuloma:['Inside a granuloma','Tap a label to highlight that layer. Switch between caseating (TB) and non-caseating.','Activated macrophages walled off by a ring of T cells. A cheesy necrotic centre = think TB.'],
thermo:['How the body keeps itself at 37 °C','Follow the arrows round the loop. Switch between “too cold” and “too hot” and watch the responses in the middle box change.','Cold: constrict skin vessels, shiver, burn brown fat. Hot: dilate skin vessels and sweat.'],
fever:['Fever vs hyperthermia','The dashed purple line is the brain\'s set point; the solid pink line is the actual body temperature. Press Replay and watch the gap between them.','Fever raises the set point, so antipyretics work. Hyperthermia leaves it at 37 °C, so only cooling works.'],
qsofa:['qSOFA in 10 seconds','Tick each finding the patient has.','2 or more points = high risk: treat as sepsis now.'],
sepsisdelay:['Why antibiotics can\'t wait in septic shock','Drag the slider to delay antibiotics hour by hour and watch survival fall.','Every hour of delay costs about 8% survival. Give antibiotics first; take cultures only if that doesn\'t delay them.'],
shock:['Why fluids alone fail in septic shock','Left: a normal vessel. Right: septic shock — the vessel is wider and leaking (blue dots are fluid escaping).','Vasodilation + leaky capillaries → infused fluid escapes → vasopressors are needed.'],
igg:['Why the age of onset points to the defect','Pink line: antibodies from mother, falling after birth. Purple line: the baby\'s own, rising. Tap a defect to see when it usually appears.','Antibody (B-cell) defects appear after ~6 months, once the mother\'s antibodies run out. T-cell defects (SCID) appear before that.'],
hiv:['The course of untreated HIV','Blue line: CD4 count. Pink line: viral load. Switch to “With ART” to see the effect of treatment.','Acute spike → years of silent CD4 decline → AIDS once CD4 falls below 200. ART suppresses the virus and CD4 recovers.'],
neutro:['Neutropenic fever: what to do, and when','Tap each point on the timeline.','Cultures, then antipseudomonal IV antibiotics within the hour. Still febrile at day 4–7 → add an antifungal.'],
morph:['Skin lesions seen from the side','Tap a lesion name to see it drawn in cross-section through the skin layers.','First ask “can I feel it?” Flat = macule/patch. Raised = papule/plaque. Fluid = vesicle/bulla.'],
config:['Arrangement patterns','Each tile shows a pattern and its classic example.','Annular → tinea · grouped → herpes simplex · along a dermatome → zoster · target → erythema multiforme.'],
gell:['The 4 types of hypersensitivity','Tap a type and watch what happens; onset time is shown top right.','I: IgE, minutes · II: antibody against cells · III: immune complexes, 1–3 weeks · IV: T cells, delayed.'],
epi:['Anaphylaxis: how fast, and how much epinephrine','Left: how quickly anaphylaxis can cause cardiac arrest. Right: drag the weight to see the dose.','IM epinephrine 0.01 mg/kg (max 0.5 mg) into the outer thigh — immediately.'],
pollen:['When each allergen is around','Coloured cells are the months each allergen is present. This month is outlined.','Trees in spring, grass in early summer, ragweed in late summer. Year-round symptoms = dust mite or pets.'],
dual:['Skin vs gut: how food allergy starts','Compare the two babies. The tan shapes are food protein.','Through broken skin → allergy. Through the gut, early → tolerance. Introduce allergenic foods at 4–6 months.'],
lr:['Why a negative test doesn\'t overrule a strong history','Set how likely allergy is from the history, choose the test result, then read the new probability.','With a convincing story, a negative skin test still leaves allergy likely.'],
spt:['Reading a skin prick test','Tap each test site on the forearm.','Positive = a wheal at least 3 mm bigger than the saline control.'],
central:['What decides whether a lymphocyte survives','Read left to right: from weak to strong binding to the body\'s own proteins.','Strong self-binders are deleted centrally; weak ones escape and must be controlled peripherally.'],
signal:['Two signals switch on a T cell','Try each scenario and watch the result on the right.','Signal 1 without signal 2 — or CTLA-4 blocking signal 2 — leads to anergy (tolerance).'],
hla:['HLA genes and autoimmune risk','Longer bar = higher relative risk (log scale). The right-hand column is the female-to-male ratio.','HLA-B27 → ankylosing spondylitis (90×, mostly men). Most others are class II and mostly affect women.'],
aefi:['Vaccine reactions by timing','Tap an event. Red dots are urgent.','Minutes = anaphylaxis. Days after an mRNA dose = myocarditis. Within a week of rotavirus = intussusception.'],
venom:['Sting reactions and the risk next time','Each bar shows the chance of a systemic reaction at the next sting.','Reactions beyond the skin (airway, blood pressure) → epinephrine and venom immunotherapy.'],
hes:['Where hesitant parents sit','The bar shows the share of parents in each group.','Hesitant is not refusing. Most can be reached by listening first and answering honestly.']};
const SIDE=new Set(['gram','viral','chain','spread','epicurve','abx','mic','fungal','granuloma','thermo','fever','sepsisdelay','igg','hiv','gell','dual','spt','signal']);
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

/* ================= WEEK 13 ================= */

/* ---- Gram stain stepper ---- */
V.gram=el=>{
 const b=frame(el,{t:'Gram stain, step by step',kind:'Interactive',hint:'Step through the 4 reagents'});
 const S=[
  {n:'Unstained',gp:'#e7e2ee',gn:'#e7e2ee',om:1,x:'Heat-fixed smear: both cell types are colourless.'},
  {n:'1 Crystal violet',gp:'#6a35b5',gn:'#6a35b5',om:1,x:'<b>Primary stain</b> floods every cell purple.'},
  {n:'2 Iodine',gp:'#41187a',gn:'#41187a',om:1,x:'<b>Mordant</b>: forms large crystal violet–iodine complexes that get trapped in peptidoglycan.'},
  {n:'3 Alcohol',gp:'#41187a',gn:'#efeaf5',om:.1,x:'<b>Decolouriser</b> dissolves the Gram-negative <b>outer membrane</b>; the <b>thin</b> peptidoglycan can\'t hold the complex → colourless. The <b>thick</b> Gram-positive wall dehydrates and traps it. <i>The decisive step.</i>'},
  {n:'4 Safranin',gp:'#41187a',gn:'#d6407a',om:.1,x:'<b>Counterstain</b> turns the now-colourless Gram-negatives <b>pink/red</b>. Gram-positives stay <b>purple</b>.'}];
 let i=0;
 const bilayer=(x0,x1,y,cls='')=>{let s=`<g class="${cls}">`;for(let x=x0;x<=x1;x+=9){s+=`<line x1="${x}" y1="${y+3}" x2="${x}" y2="${y+13}" stroke="#b9a98a" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="3.2" fill="#e0b45a"/><circle cx="${x}" cy="${y+16}" r="3.2" fill="#e0b45a"/>`;}return s+'</g>';};
 const mesh=(x,y,w,h,cls)=>{let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="${cls} tr"/>`;for(let yy=y+6;yy<y+h;yy+=8)s+=`<line x1="${x}" y1="${yy}" x2="${x+w}" y2="${yy}" stroke="#fff" stroke-opacity=".25"/>`;for(let xx=x+8;xx<x+w;xx+=14)s+=`<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y+h}" stroke="#fff" stroke-opacity=".18"/>`;return s;};
 let g=`<svg viewBox="0 0 480 250" class="vz">`;
 g+=T(118,18,'Gram-positive',{a:'middle',w:800,s:15,c:'#6a35b5'})+T(362,18,'Gram-negative',{a:'middle',w:800,s:15,c:'#d6407a'});
 [[92,52],[116,46],[106,68],[132,64]].forEach(([x,y])=>g+=`<circle cx="${x}" cy="${y}" r="12" class="gp tr" stroke="#0002"/>`);
 [[320,48],[352,62],[388,46]].forEach(([x,y],k)=>g+=`<rect x="${x}" y="${y}" width="34" height="14" rx="7" class="gn tr" stroke="#0002" transform="rotate(${k*14-10} ${x+17} ${y+7})"/>`);
 g+=`<line x1="240" y1="30" x2="240" y2="240" stroke="var(--line)"/>`+T(22,104,'outside',{s:11,c:'var(--mute)'});
 g+=mesh(22,110,196,58,'gp')+`<text x="120" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#2a1450" stroke="#f4effa" stroke-width="4" paint-order="stroke" stroke-linejoin="round">Thick peptidoglycan</text>`;
 g+=bilayer(24,216,178)+T(120,214,'Cytoplasmic membrane',{a:'middle',s:12})+T(120,236,'Teichoic acids · no outer membrane',{a:'middle',s:11,c:'var(--mute)'});
 g+=`<g class="om tr">`;for(let x=266;x<=456;x+=12)g+=`<path d="M${x},112 q3,-4 0,-7 q-3,-4 0,-7" stroke="#9a7b4f" fill="none" stroke-width="1.3"/>`;g+=bilayer(266,456,114)+'</g>';
 g+=`<text x="462" y="93" text-anchor="end" font-size="11" class="omt" fill="var(--mute)">LPS + outer membrane</text>`;
 g+=mesh(264,150,196,11,'gn')+T(362,146,'Thin peptidoglycan',{a:'middle',s:11});
 g+=bilayer(266,456,178)+T(362,214,'Inner membrane',{a:'middle',s:12})+T(362,236,'Periplasm holds β-lactamases',{a:'middle',s:11,c:'var(--mute)'});
 g+='</svg>';
 b.innerHTML=g+`${pills(S.map(x=>x.n),i,'inl')}<div class="vinfo"></div>`;
 const vi=b.querySelector('.vinfo'),omt=b.querySelector('.omt');
 const set=()=>{const s=S[i];b.querySelectorAll('.gp').forEach(e=>e.style.fill=s.gp);b.querySelectorAll('.gn').forEach(e=>e.style.fill=s.gn);b.querySelector('.om').style.opacity=s.om;omt.textContent=s.om<1?'outer membrane dissolved':'LPS + outer membrane';omt.setAttribute('fill',s.om<1?'var(--saf)':'var(--mute)');vi.innerHTML=s.x;setPills(b.querySelector('.pills'),i);};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;set();});
 set();
};

/* ---- Viral replication cycle ---- */
V.viral=el=>{
 const b=frame(el,{t:'Viral replication cycle & where drugs hit',kind:'Animated',hint:'Tap a step'});
 const N=[
  {x:58,y:62,n:'Attachment',d:'Viral surface protein binds a host receptor. Influenza → <b>sialic acid</b>; HIV → <b>CD4 + co-receptor</b>.',rx:'HIV co-receptor antagonists'},
  {x:112,y:110,n:'Entry',d:'Fusion with the membrane or endocytosis.',rx:'HIV fusion inhibitors'},
  {x:178,y:146,n:'Uncoating',d:'Capsid removed → genome released into the cell.',rx:'—'},
  {x:178,y:214,lx:-1,n:'Protein synthesis',d:'Host ribosomes translate viral mRNA (always the <b>(+) strand</b>).',rx:'—'},
  {x:300,y:170,ly:1,n:'Genome replication',d:'New genomes copied. RNA viruses use RNA-dependent RNA polymerase; HIV reverse-transcribes RNA→DNA, then <b>integrates</b>.',rx:'<b>Acyclovir/valacyclovir</b> (viral DNA polymerase, HSV/VZV) · HIV <b>RT</b> and <b>integrase</b> inhibitors'},
  {x:392,y:128,n:'Assembly',d:'Capsids packaged with genomes; HIV protease cuts polyproteins so virions mature.',rx:'HIV <b>protease</b> inhibitors'},
  {x:436,y:58,n:'Release',d:'Budding (envelope taken from host membrane) or lysis.',rx:'<b>Oseltamivir</b> — neuraminidase inhibitor stops influenza release'}];
 let i=0;
 const path='M58,62 C80,90 95,100 112,110 S165,130 178,146 S150,195 178,214 S270,215 300,170 S360,128 392,128 S430,90 436,58';
 const draw=()=>{
  let g=`<svg viewBox="0 0 480 260" class="vz"><ellipse cx="248" cy="150" rx="222" ry="102" fill="var(--panel)" stroke="var(--vio)" stroke-opacity=".35" stroke-width="3"/>`+T(40,246,'host cell',{s:11,c:'var(--mute)'});
  g+=`<ellipse cx="305" cy="176" rx="58" ry="36" fill="var(--vio-bg)" stroke="var(--vio)" stroke-opacity=".3"/>`+T(368,184,'nucleus',{s:11,c:'var(--mute)'});
  g+=`<path d="${path}" fill="none" stroke="var(--vio)" stroke-width="2.5" stroke-dasharray="6 6" class="flow"/>`;
  N.forEach((n,k)=>{const on=k===i;g+=`<g class="node" data-k="${k}" style="cursor:pointer"><circle cx="${n.x}" cy="${n.y}" r="${on?17:14}" fill="${on?'var(--saf)':'var(--vio)'}" class="tr"/>${T(n.x,n.y+5,k+1,{a:'middle',c:'#fff',w:800,s:14})}${(n.ly?T(n.x,n.y+32,n.n,{a:'middle',s:12.5,w:on?800:600,c:on?'var(--saf)':'var(--ink)'}):n.lx?T(n.x-22,n.y+5,n.n,{a:'end',s:12.5,w:on?800:600,c:on?'var(--saf)':'var(--ink)'}):T(n.x+(n.x>350?-22:22),n.y-14,n.n,{a:n.x>350?'end':'start',s:12.5,w:on?800:600,c:on?'var(--saf)':'var(--ink)'}))}</g>`;});
  // virion at node
  const v=N[i];g+=`<g transform="translate(${v.x},${v.y})" class="tr"><polygon points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4" fill="#fff" stroke="var(--saf)" stroke-width="2" transform="translate(0,-28)"/></g>`;
  g+='</svg>';
  b.innerHTML=g+`<div class="vinfo"><b>${i+1}. ${v.n}</b> — ${v.d}<div class="rx">💊 ${v.rx}</div></div>`;
  b.querySelectorAll('.node').forEach(n=>n.onclick=()=>{pause();i=+n.dataset.k;draw();});
 };
 const pause=ticker(el,3400,()=>{i=(i+1)%N.length;draw();});
 draw();
};

/* ---- Chain of infection ---- */
V.chain=el=>{
 const b=frame(el,{t:'The chain of infection — and how to break each link',kind:'Interactive',hint:'Tap a link'});
 const L=[
  {n:'Agent',d:'The microbe. Risk ↑ with virulence, invasiveness, pathogenicity.',e:'Bacteria, viruses, fungi, parasites, prions',br:'Treat infection; disinfect/sterilise'},
  {n:'Reservoir',d:'Where it lives and multiplies.',e:'Humans, animals, water, objects',br:'Environmental cleaning; treat carriers'},
  {n:'Portal of exit',l2:['Portal of','exit'],d:'How it leaves the reservoir.',e:'TB → airway · cholera → feces · schistosomes → urine · scabies → skin',br:'Cough etiquette, masks on patients, cover wounds'},
  {n:'Mode',d:'How it travels (contact, droplet, airborne, vehicle, vector).',e:'MRSA by hands; measles by air',br:'<b>Hand hygiene</b>, PPE, additional precautions, ventilation'},
  {n:'Portal of entry',l2:['Portal of','entry'],d:'How it gets in.',e:'Hookworm → skin · syphilis → mucosa · devices → bloodstream',br:'Aseptic technique, device care, remove lines early'},
  {n:'Susceptible host',l2:['Susceptible','host'],d:'Someone without immunity/resistance.',e:'Immunocompromised, devices, surgery, extremes of age',br:'<b>Vaccination</b>, treat comorbidity, herd immunity'}];
 let i=3;
 const draw=()=>{
  const cx=240,cy=128,R=92;let g=`<svg viewBox="0 0 480 256" class="vz">`;
  L.forEach((l,k)=>{const a=(-90+k*60)*Math.PI/180,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),rot=k*60;const on=k===i;
   g+=`<g class="lk" data-k="${k}" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="50" ry="27" transform="rotate(${rot} ${x} ${y})" fill="var(--panel)" stroke="${on?'var(--saf)':'var(--vio)'}" stroke-width="${on?9:7}" class="tr"/>${l.l2?T(x,y-2,l.l2[0],{a:'middle',s:11.5,w:800,c:on?'var(--saf)':'var(--ink)'})+T(x,y+12,l.l2[1],{a:'middle',s:11.5,w:800,c:on?'var(--saf)':'var(--ink)'}):T(x,y+4,l.n,{a:'middle',s:12.5,w:800,c:on?'var(--saf)':'var(--ink)'})}</g>`;});
  g+=T(cx,cy-4,'Break',{a:'middle',s:15,w:800,c:'var(--mute)'})+T(cx,cy+14,'any link',{a:'middle',s:15,w:800,c:'var(--mute)'});
  g+='</svg>';
  const l=L[i];
  b.innerHTML=g+`<div class="vinfo"><b>${i+1}. ${l.n}</b> — ${l.d}<div class="small">e.g. ${l.e}</div><div class="rx">✂ Break it: ${l.br}</div></div>`;
  b.querySelectorAll('.lk').forEach(n=>n.onclick=()=>{pause();i=+n.dataset.k;draw();});
 };
 const pause=()=>{};
 draw();
};

/* ---- Droplet vs airborne ---- */
V.spread=el=>{
 const b=frame(el,{t:'Droplet vs airborne: what happens after a cough',kind:'Animated',hint:'Switch the particle size'});
 let mode=2,P=[],nextCough=0;
 b.innerHTML=`<svg viewBox="0 0 480 210" class="vz"><g id="room"></g><g id="parts"></g></svg>${pills(['Droplet ≥5 µm','Airborne <5 µm','Both'],mode)}<div class="vinfo" id="sinfo"></div>`;
 const room=b.querySelector('#room'),parts=b.querySelector('#parts'),info=b.querySelector('#sinfo');
 const X0=62,M=88; // 1 m = 88 px
 let r=`<rect x="0" y="0" width="480" height="186" fill="var(--panel)"/><line x1="0" y1="186" x2="480" y2="186" stroke="var(--ink)" stroke-opacity=".4" stroke-width="2"/>`;
 r+=`<rect x="${X0+2*M-2}" y="20" width="4" height="166" fill="var(--saf)" opacity=".18"/>`;
 for(let m=0;m<=4;m++)r+=`<line x1="${X0+m*M}" y1="186" x2="${X0+m*M}" y2="194" stroke="var(--mute)"/>`+T(X0+m*M,206,m+' m',{a:'middle',s:11,c:m===2?'var(--saf)':'var(--mute)',w:m===2?800:400});
 r+=T(X0+2*M+6,34,'2 m',{s:12,w:800,c:'var(--saf)'});r+=`<circle cx="300" cy="14" r="4" fill="var(--saf)"/>`+T(308,18,'droplet ≥5 µm',{s:11})+`<circle cx="392" cy="14" r="2" fill="var(--vio)"/>`+T(398,18,'aerosol <5 µm',{s:11});
 r+=`<circle cx="34" cy="86" r="17" fill="#e8c4a2"/><path d="M14,186 L18,120 Q34,104 50,120 L54,186 Z" fill="var(--vio)" opacity=".75"/><path d="M48,92 l6,2" stroke="#7a4b2a" stroke-width="2"/>`;
 r+=`<rect x="452" y="70" width="22" height="116" fill="none" stroke="var(--mute)" stroke-dasharray="4 3"/>`+T(463,64,'next',{a:'middle',s:10,c:'var(--mute)'})+T(463,76,'room',{a:'middle',s:10,c:'var(--mute)'});
 room.innerHTML=r;
 const txt=['<b>Droplets (≥5 µm)</b> are heavy: they arc and <b>fall within ~2 m</b>, landing on surfaces and mucosa. → <b>Droplet precautions</b>: mask + eye protection within 2 m. e.g. pertussis, meningococcus, influenza (droplet/contact).',
  '<b>Aerosols (<5 µm)</b> stay suspended, drift on air currents and <b>reach other rooms</b>; measles can transmit up to <b>90 min</b> after the patient leaves. → <b>Airborne precautions</b>: N95 + negative-pressure room. e.g. TB, measles, varicella.',
  'Real coughs produce both. Distance protects against droplets but <b>not</b> aerosols — which is why airborne infections need ventilation control, not just space.'];
 const setM=m=>{mode=m;setPills(b,m);info.innerHTML=txt[m];};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>setM(+p.dataset.i));setM(mode);
 const cough=()=>{
  if(mode!==1)for(let k=0;k<14;k++)P.push({d:1,x:54,y:92,vx:95+Math.random()*80,vy:-40+Math.random()*50,r:3+Math.random()*2.2,life:0});
  if(mode!==0)for(let k=0;k<26;k++)P.push({d:0,x:54,y:92,vx:110+Math.random()*90,vy:-25+Math.random()*50,r:1.3+Math.random()*.8,life:0});
 };
 let lt=0;
 loop(el,t=>{
  const dt=Math.min(.05,t-lt<0?0:t-lt);lt=t;
  if(t>=nextCough){cough();nextCough=t+3.2;}
  P.forEach(p=>{p.life+=dt;
   if(p.d){if(p.y<184){p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-.6*dt;}else{p.y=184;p.vx=0;p.vy=0;}}
   else{p.vx*=1-1.6*dt;p.vx=Math.max(p.vx,8);p.x+=p.vx*dt+(Math.random()-.5)*14*dt;p.y+=p.vy*dt+(Math.random()-.5)*16*dt;p.vy*=1-1.2*dt;p.y=Math.min(176,Math.max(16,p.y));}
  });
  P=P.filter(p=>p.d?p.life<5:p.life<14&&p.x<478);
  if(P.length>260)P=P.slice(-260);
  parts.innerHTML=P.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r}" fill="${p.d?'var(--saf)':'var(--vio)'}" opacity="${p.d?(p.life>4?5-p.life:.85):Math.max(0,.75-p.life/20)}"/>`).join('');
 });
 if(RM){cough();P.forEach(p=>{if(p.d){p.x=60+Math.random()*120;p.y=184;}else{p.x=60+Math.random()*380;p.y=30+Math.random()*140;}});parts.innerHTML=P.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${p.d?'var(--saf)':'var(--vio)'}" opacity=".7"/>`).join('');}
};

/* ---- Additional precautions picker ---- */
V.precaution=el=>{
 const b=frame(el,{t:'Which precautions? Pick the patient',kind:'Interactive'});
 const IC={
  gl:['Gloves','<path d="M8 30V14a2 2 0 0 1 4 0v8V8a2 2 0 0 1 4 0v14V6a2 2 0 0 1 4 0v16V9a2 2 0 0 1 4 0v17c0 4-3 8-8 8h-1c-4 0-7-2-7-4z"/>'],
  go:['Gown','<path d="M12 4h12l6 6-4 4-2-2v22H12V12l-2 2-4-4z"/>'],
  ma:['Surgical mask','<path d="M5 14c4-2 8-3 13-3s9 1 13 3v8c-4 4-8 5-13 5s-9-1-13-5z"/><path d="M5 15 1 13M31 15l4-2M5 21l-4 2M31 21l4 2" stroke="currentColor" fill="none" stroke-width="1.5"/>'],
  n95:['N95 respirator','<path d="M6 16c2-6 7-9 12-9s10 3 12 9c-1 8-6 13-12 13S7 24 6 16z"/><circle cx="18" cy="19" r="3" fill="var(--panel)"/>'],
  ey:['Eye protection','<path d="M3 15h30v6c0 3-2 5-5 5h-4l-3-3h-2l-3 3H8c-3 0-5-2-5-5z"/>'],
  rm:['Negative-pressure room','<path d="M5 33V12L18 4l13 8v21z"/><path d="M14 22h8M18 18l-4 4 4 4" stroke="var(--panel)" fill="none" stroke-width="2.4"/>']};
 const C=[
  {n:'MRSA / MDRO',p:['gl','go'],k:'Contact'},
  {n:'C. difficile',p:['gl','go'],k:'Contact',x:'+ dedicated toilet; stay until 48 h without diarrhea'},
  {n:'Pertussis',p:['ma','ey'],k:'Droplet'},
  {n:'Bacterial meningitis',p:['ma','ey'],k:'Droplet'},
  {n:'Influenza / ARI',p:['gl','go','ma','ey'],k:'Droplet + Contact'},
  {n:'COVID-19 + AGMP',p:['gl','go','n95','ey'],k:'Enhanced droplet/contact',x:'full face shield'},
  {n:'Tuberculosis',p:['n95','rm'],k:'Airborne'},
  {n:'Measles',p:['n95','rm'],k:'Airborne'},
  {n:'Chickenpox',p:['n95','rm'],k:'Airborne'}];
 let i=0;
 const draw=()=>{const c=C[i];
  b.innerHTML=pills(C.map(c=>c.n),i)+`<div class="ppeg">${Object.entries(IC).map(([k,[n,s]])=>`<div class="ppe ${c.p.includes(k)?'on':''}"><svg viewBox="0 0 36 36">${s}</svg><span>${n}</span></div>`).join('')}</div><div class="vinfo"><b>${c.k} precautions</b>${c.x?` — ${c.x}`:''}. Always on top of <b>routine practices</b> (risk assessment + hand hygiene).</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- PPE donning / doffing ---- */
V.ppe=el=>{
 const b=frame(el,{t:'Donning & doffing, animated',kind:'Interactive',hint:'Press play or step'});
 const D=[{s:'Hand hygiene',on:[],hh:1,w:'Clean hands before touching clean PPE.'},{s:'Gown',on:['go'],w:'Covers clothing/skin first.'},{s:'Mask / N95',on:['go','ma'],w:'Airway protected early.'},{s:'Eye protection',on:['go','ma','ey'],w:'Goes over the mask straps.'},{s:'Gloves',on:['go','ma','ey','gl'],w:'Last on, pulled over gown cuffs.'}];
 const F=[{s:'Gloves',on:['go','ma','ey'],w:'Dirtiest item off first.'},{s:'Gown',on:['ma','ey'],w:'Roll inside-out, away from body.'},{s:'Hand hygiene',on:['ma','ey'],hh:1,w:'Clean hands before touching your face area.'},{s:'Eye protection',on:['ma'],w:'Handle by the arms/strap.'},{s:'Mask / N95',on:[],w:'Last off — protects your airway the longest.'},{s:'Hand hygiene',on:[],hh:1,w:'Finish with clean hands.'}];
 let m=0,i=0;
 const fig=st=>{const on=k=>st.on.includes(k);
  return `<svg viewBox="0 0 200 260" class="vz fig"><ellipse cx="100" cy="252" rx="56" ry="6" fill="#0001"/>
  <rect x="72" y="200" width="22" height="50" rx="8" fill="#2f6f8f"/><rect x="106" y="200" width="22" height="50" rx="8" fill="#2f6f8f"/>
  <rect x="62" y="86" width="76" height="122" rx="22" fill="#3a8f8a"/>
  <rect x="38" y="92" width="22" height="92" rx="11" fill="#3a8f8a"/><rect x="140" y="92" width="22" height="92" rx="11" fill="#3a8f8a"/>
  <circle cx="100" cy="52" r="28" fill="#e8c4a2"/><path d="M73 46c2-18 14-26 27-26s25 8 27 26c-8-8-17-10-27-10s-19 2-27 10z" fill="#3b2a20"/>
  <g class="tr" opacity="${on('go')?1:0}"><path d="M58 90h84l4 112H54z" fill="#f2cf5b"/><rect x="34" y="90" width="28" height="90" rx="12" fill="#f2cf5b"/><rect x="138" y="90" width="28" height="90" rx="12" fill="#f2cf5b"/><path d="M84 90l16 14 16-14" fill="none" stroke="#c9a53a" stroke-width="2"/></g>
  <circle cx="49" cy="190" r="11" fill="${on('gl')?'#7c6cf0':'#e8c4a2'}" class="tr"/><circle cx="151" cy="190" r="11" fill="${on('gl')?'#7c6cf0':'#e8c4a2'}" class="tr"/>
  <g class="tr" opacity="${on('ma')?1:0}"><rect x="80" y="54" width="40" height="20" rx="8" fill="#8ec5ff"/><path d="M80 58 72 52M120 58l8-6" stroke="#5b8fc7" stroke-width="2"/></g>
  <g class="tr" opacity="${on('ey')?1:0}"><rect x="76" y="38" width="48" height="14" rx="7" fill="#cfe9ff" fill-opacity=".7" stroke="#334" stroke-width="2.5"/></g>
  ${st.hh?`<g fill="var(--iod)" class="spark"><path d="M30 172l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M168 168l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M160 200l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>`:''}
  </svg>`;};
 const draw=()=>{const L=m?F:D,st=L[i];
  b.innerHTML=pills(['Donning (on)','Doffing (off)'],m)+`<div class="ppel">${fig(st)}<ol class="seq">${L.map((x,k)=>`<li class="${k===i?'on':k<i?'done':''}" data-k="${k}"><b>${x.s}</b><span>${x.w}</span></li>`).join('')}</ol></div><div class="vctl"><button class="pill" data-p>← Prev</button><button class="pill pp" data-a>${playing?'❚❚ Pause':'▶ Play'}</button><button class="pill" data-n>Next →</button></div>`;
  b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;i=0;draw();});
  b.querySelectorAll('.seq li').forEach(li=>li.onclick=()=>{i=+li.dataset.k;draw();});
  b.querySelector('[data-p]').onclick=()=>{i=Math.max(0,i-1);draw();};
  b.querySelector('[data-n]').onclick=()=>{i=Math.min(L.length-1,i+1);draw();};
  b.querySelector('[data-a]').onclick=()=>{playing=!playing;if(playing&&i>=L.length-1)i=0;draw();};
 };
 let playing=false;
 const tk=setInterval(()=>{if(!b.isConnected){clearInterval(tk);return;}if(!playing)return;const L=m?F:D;if(i<L.length-1){i++;draw();}else{playing=false;draw();}},1500);
 el._stop=()=>{playing=false;};
 draw();
};

/* ---- Epi curves ---- */
V.epicurve=el=>{
 const b=frame(el,{t:'Read the epi curve',kind:'Interactive',hint:'Compare the 4 shapes'});
 const D=[
  {n:'Point source',d:[0,0,1,4,9,15,11,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],inc:[2,8],x:'One brief exposure (e.g. a contaminated dinner): a <b>single sharp peak</b>, all cases within <b>one incubation period</b>.'},
  {n:'Continuous source',d:[0,0,1,3,5,6,7,6,7,7,6,7,6,7,6,5,3,1,0,0,0,0,0,0],x:'Same source, prolonged exposure (e.g. contaminated water supply): rises then <b>plateaus</b> until the source is removed.'},
  {n:'Intermittent source',d:[0,1,4,6,2,0,0,0,2,5,4,1,0,0,0,1,5,6,2,0,0,0,0,0],x:'Same source on and off (e.g. <i>Legionella</i> from a cooling tower): <b>irregular spikes</b>.'},
  {n:'Propagated',d:[1,0,0,0,0,1,2,1,0,0,0,3,5,3,1,0,0,6,9,7,3,1,0,0],inc:[0,6],x:'Person-to-person spread (e.g. London hepatitis A, measles): <b>successive, growing waves</b> one incubation period apart, spanning <b>&gt;1 incubation period</b>.'}];
 let i=0;
 const draw=()=>{const c=D[i],mx=15,W=18,H=130,x0=40,y0=158;
  let g=`<svg viewBox="0 0 480 196" class="vz"><line x1="${x0}" y1="${y0}" x2="${x0+24*W}" y2="${y0}" stroke="var(--ink)" stroke-opacity=".5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="18" stroke="var(--ink)" stroke-opacity=".3"/>`+T(14,90,'cases',{s:11,c:'var(--mute)'})+T(x0+12*W,190,'days since first case →',{a:'middle',s:11,c:'var(--mute)'});
  c.d.forEach((v,k)=>{const h=v/mx*H;g+=`<rect x="${x0+k*W+2}" y="${y0-h}" width="${W-4}" height="${h}" rx="2" fill="var(--vio)" class="bar" style="--d:${k*25}ms"/>`;if(k%4===0)g+=T(x0+k*W+W/2,y0+14,k,{a:'middle',s:10,c:'var(--mute)'});});
  if(c.inc){const [a,z]=c.inc;g+=`<path d="M${x0+a*W},26 v-6 h${(z-a)*W} v6" fill="none" stroke="var(--saf)" stroke-width="2"/>`+T(x0+(a+z)/2*W,14,'1 incubation period',{a:'middle',s:11,c:'var(--saf)',w:700});}
  g+='</svg>';
  b.innerHTML=pills(D.map(d=>d.n),i)+g+`<div class="vinfo">${c.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});
 };
 draw();
};

/* ---- Blood cultures ---- */
V.bloodcx=el=>{
 const b=frame(el,{t:'Blood culture bottles: contaminant or true pathogen?',kind:'Interactive',hint:'Try each scenario'});
 const S=[
  {n:'CoNS in 1 of 4, patient well',p:[1,0,0,0],o:'CoNS',v:0,r:'Skin flora in <b>one of several</b> bottles, clinical picture not septic → <b>probable contaminant</b>.'},
  {n:'S. aureus in 4 of 4',p:[1,1,1,1],o:'S. aureus',v:1,r:'Same organism in <b>repeated sets</b>, and <i>S. aureus</i> is never dismissed as a contaminant → <b>true bacteremia</b>.'},
  {n:'2 skin organisms in 1 bottle',p:[0,1,0,0],o:'CoNS + Coryne.',v:0,r:'<b>Multiple organisms in one of several bottles</b> (skin flora) → <b>contaminant</b>.'},
  {n:'E. coli in 1 of 4',p:[0,0,1,0],o:'E. coli',v:1,r:'Enterobacterales are <b>not contaminants</b> — even one bottle counts → <b>true pathogen</b>; look for a urinary/biliary source.'},
  {n:'CoNS in both sets, prosthetic valve',p:[1,0,1,1],o:'CoNS',v:1,r:'Commensal flora in <b>multiple sets</b> in a patient with a <b>prosthetic device</b> → <b>likely true pathogen</b> (endocarditis risk).'}];
 let i=0;
 const bottle=(pos,org,lab)=>`<svg viewBox="0 0 60 110" class="btl"><rect x="22" y="2" width="16" height="12" rx="3" fill="${lab==='Aerobic'?'#2f6fdc':'#7c3aed'}"/><path d="M18 14h24v10l8 10v66a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V34l8-10z" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/><path d="M11 58h38v42a7 7 0 0 1-7 7H18a7 7 0 0 1-7-7z" fill="${pos?'#e9c46a':'#f5efe1'}" opacity="${pos?1:.7}" class="tr"/>${pos?'<g fill="#a07d2a" opacity=".55"><circle cx="22" cy="78" r="2"/><circle cx="34" cy="86" r="2.4"/><circle cx="40" cy="72" r="1.8"/><circle cx="27" cy="94" r="2"/></g>':''}</svg>`;
 const draw=()=>{const s=S[i];
  b.innerHTML=pills(S.map(s=>s.n),i)+`<div class="btls">${[0,1].map(set=>`<div class="set"><div class="small">Set ${set+1}</div><div class="row2">${['Aerobic','Anaerobic'].map((lab,k)=>{const pos=s.p[set*2+k];return `<div class="bt">${bottle(pos,s.o,lab)}<span>${lab}</span><b class="${pos?'pos':''}">${pos?s.o:'No growth'}</b></div>`;}).join('')}</div></div>`).join('')}<div class="verdict ${s.v?'tp':'ct'}">${s.v?'TRUE PATHOGEN':'CONTAMINANT'}</div></div><div class="vinfo">${s.r}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- CSF interpreter ---- */
V.csf=el=>{
 const b=frame(el,{t:'CSF interpreter',kind:'Interactive',hint:'Compare each profile with normal (shaded)'});
 const P=[
  {n:'Normal',w:[0,5],c:'Lymphocytes (few)',g:[45,80],p:[15,45],x:'Few cells, glucose ~⅔ of serum, low protein.'},
  {n:'Bacterial',w:[1000,5000],c:'Neutrophils',g:[5,40],p:[100,500],x:'<b>Lots of neutrophils, LOW glucose, HIGH protein.</b> Bacteria consume glucose and inflame the meninges.'},
  {n:'Viral',w:[50,1000],c:'Mononuclear',g:[45,80],p:[45,200],x:'Moderate lymphocytes, <b>normal glucose</b>, mildly ↑ protein. Enterovirus, HSV, VZV (PCR).'},
  {n:'Tuberculous',w:[50,300],c:'Mononuclear',g:[20,45],p:[50,300],x:'Lymphocytes with <b>low glucose</b> and ↑ protein — the “low-glucose lymphocytic” pattern.'},
  {n:'Cryptococcal',w:[20,500],c:'Mononuclear',g:[20,40],p:[45,200],x:'Lymphocytes, low glucose; confirm with CSF <b>cryptococcal antigen</b> / India ink. Think immunocompromised.'}];
 let i=1;
 const lg=v=>Math.log10(v+1)/Math.log10(10001)*100;
 const bar=(lab,unit,rng,nrm,sc)=>{const a=sc(rng[0]),z=sc(rng[1]),na=sc(nrm[0]),nz=sc(nrm[1]);return `<div class="cbar"><span class="cl">${lab}</span><div class="ct"><i class="nrm" style="left:${na}%;width:${nz-na}%"></i><i class="rng" style="left:${a}%;width:${Math.max(1.5,z-a)}%"></i></div><span class="cv">${rng[0]}–${rng[1]} ${unit}</span></div>`;};
 const draw=()=>{const s=P[i];
  b.innerHTML=pills(P.map(p=>p.n),i)+`<div class="csf"><div class="clg"><span><i class="lr"></i>${s.n}</span><span><i class="ln"></i>normal range</span></div>${bar('WBC','/mm³',s.w,P[0].w,lg)}<div class="axis"><span style="left:${lg(10)}%">10</span><span style="left:${lg(100)}%">100</span><span style="left:${lg(1000)}%">1000</span><span style="left:${lg(10000)}%">10k</span></div>${bar('Glucose','mg/dL',s.g,P[0].g,v=>v/100*100)}${bar('Protein','mg/dL',s.p,P[0].p,v=>v/600*100)}<div class="cbar"><span class="cl">Cells</span><b style="grid-column:2/4">${s.c}</b></div></div><div class="vinfo">${s.x}</div><div class="small">WBC on a log scale. Normal ranges are standard reference values; abnormal ranges from the lecture table.</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Meningitis by age ---- */
V.menage=el=>{
 const b=frame(el,{t:'Bacterial meningitis by age',kind:'Animated',hint:'Read across a row to see an organism\'s age range'});
 const A=['<1 mo','1–23 mo','2–50 y','>50 y'];
 const R=[['GBS',[1,1,0,0]],['E. coli',[1,1,0,0]],['Listeria',[1,0,0,1],1],['H. influenzae',[0,1,0,0]],['S. pneumoniae',[0,1,1,1]],['N. meningitidis',[0,1,1,1]],['Aerobic GNB',[0,0,0,1]]];
 b.innerHTML=`<div class="mg"><span></span>${A.map(a=>`<b>${a}</b>`).join('')}${R.map(([n,v,h])=>`<span class="mn2 ${h?'hl':''}"><i>${n}</i></span>${v.map((x,k)=>`<div class="mc">${x?`<i class="${h?'hl':''}" style="--d:${k*150}ms"></i>`:''}</div>`).join('')}`).join('')}</div><div class="vinfo"><b>Listeria = the extremes of age</b> (neonates, &gt;50, immunocompromised) — that's why ampicillin is added in those groups. Neonates: <b>GBS, E. coli, Listeria</b>. 2–50 y: <b>pneumococcus & meningococcus</b>.</div>`;
};

/* ---- Antibiotic target map ---- */
V.abx=el=>{
 const b=frame(el,{t:'Antibiotic target map',kind:'Interactive',hint:'Tap a drug to light up its target'});
 const D=[
  {n:'β-lactams',t:'wall',x:'Bind <b>PBPs</b> → block transpeptidase cross-linking of peptidoglycan. Bactericidal. Tox: allergy, interstitial nephritis, neutropenia, seizures (high levels).'},
  {n:'Vancomycin',t:'wall',x:'Blocks cell-wall synthesis (binds peptidoglycan precursors). <b>Gram-positives only, incl. MRSA</b> — added when MRSA is a concern.'},
  {n:'Aminoglycosides',t:'s30',x:'Gentamicin binds <b>30S</b>. Bactericidal. Tox: <b>nephrotoxicity + ototoxicity</b>.'},
  {n:'Tetracyclines',t:'s30',x:'Doxycycline binds <b>30S</b> → blocks aminoacyl-tRNA attachment (atypical CAP coverage).'},
  {n:'Macrolides',t:'s50',x:'Azithromycin binds <b>50S</b>. Covers atypicals (with ceftriaxone in CAP).'},
  {n:'Clindamycin',t:'s50',x:'Binds <b>50S</b>; added in necrotising GAS infection to shut down toxin production. High <i>C. diff</i> risk.'},
  {n:'Fluoroquinolones',t:'dna',x:'Inhibit <b>DNA gyrase</b>/topoisomerase. Tox: <b>tendinopathy/rupture, QT prolongation, CNS</b>.'},
  {n:'Rifampin',t:'rna',x:'Inhibits <b>RNA polymerase</b>. Part of TB RIPE — always in combination to prevent resistance.'},
  {n:'TMP-SMX',t:'fol',x:'Blocks two steps of <b>folate synthesis</b>. Tox: rash/<b>SJS</b>, <b>hyperkalemia</b>, ↑ creatinine.'},
  {n:'Metronidazole',t:'dna2',x:'Directly <b>damages DNA</b>. Anaerobes (e.g. <i>Bacteroides</i>).'}];
 let i=0;
 const draw=()=>{const d=D[i],h=k=>d.t===k?'hl':'';
  let g=`<svg viewBox="0 0 480 220" class="vz abxm">
  <rect x="24" y="22" width="432" height="176" rx="88" fill="var(--soft)" stroke="var(--vio)" stroke-width="12" class="${h('wall')} tgt"/>
  <rect x="40" y="38" width="400" height="144" rx="72" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 4"/>
  ${T(240,11,'cell wall (peptidoglycan)',{a:'middle',s:11,c:'var(--vio)',w:700})}
  <path d="M190 110c10-28 30 28 40 0s30 28 40 0 30 28 40 0" fill="none" stroke="#7a6a52" stroke-width="4" stroke-linecap="round"/>
  <path d="M190 122c10-28 30 28 40 0s30 28 40 0 30 28 40 0" fill="none" stroke="#7a6a52" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  ${T(250,150,'DNA',{a:'middle',s:12,c:'var(--ink)',w:700})}
  <circle cx="232" cy="104" r="11" fill="none" stroke="var(--saf)" stroke-width="3" class="${h('dna')} tgt ring0"/>${T(232,84,'gyrase',{a:'middle',s:11,c:'var(--mute)'})}
  <ellipse cx="318" cy="96" rx="13" ry="9" fill="#5fa8a0" class="${h('rna')} tgt"/>${T(318,78,'RNA pol',{a:'middle',s:11,c:'var(--mute)'})}
  <g class="${h('dna2')} tgt" opacity="${d.t==='dna2'?1:0}"><path d="M262 100l6 10-6 10" stroke="var(--saf)" stroke-width="3" fill="none"/><path d="M276 98l-4 8 6 6" stroke="var(--saf)" stroke-width="3" fill="none"/></g>
  <g><ellipse cx="106" cy="96" rx="22" ry="15" fill="#c9a96e" class="${h('s50')} tgt"/><ellipse cx="106" cy="118" rx="15" ry="10" fill="#e3c88f" class="${h('s30')} tgt"/>${T(140,93,'50S',{s:12,w:700,c:'var(--ink)'})}${T(128,128,'30S',{s:12,w:700,c:'var(--ink)'})}${T(106,150,'ribosome',{a:'middle',s:11,c:'var(--mute)'})}</g>
  <g class="${h('fol')} tgt"><rect x="354" y="126" width="80" height="40" rx="8" fill="var(--panel)" stroke="var(--line)"/>${T(394,142,'PABA→DHF',{a:'middle',s:11,c:'var(--ink)'})}${T(394,158,'→THF',{a:'middle',s:11,c:'var(--ink)'})}</g>${T(394,120,'folate synthesis',{a:'middle',s:11,c:'var(--mute)'})}
  </svg>`;
  b.innerHTML=`<div class="pills sm">${D.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div>`+g+`<div class="vinfo"><b>${d.n}</b> — ${d.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- β-lactam spectrum grid ---- */
V.spectrum=el=>{
 const b=frame(el,{t:'Coverage grid',kind:'Interactive',hint:'Tap a bug to see what covers it'});
 const B=['Strep','MSSA','MRSA','Enteric GN','Pseudomonas','Anaerobes'],BS=['Strep','MSSA','MRSA','GN','Pseudo.','Anaer.'];
 const R=[['Penicillin G',[2,0,0,0,0,1]],['Amoxicillin',[2,0,0,1,0,0]],['Cloxacillin',[1,2,0,0,0,0]],['Cefazolin',[2,2,0,1,0,0]],['Ceftriaxone',[2,1,0,2,0,0]],['Ceftazidime',[0,0,0,2,2,0]],['Amox-clav',[2,2,0,1,0,2]],['Pip-tazo',[2,2,0,2,2,2]],['Meropenem',[2,2,0,2,2,2]],['Ertapenem',[2,2,0,2,0,2]],['Aztreonam',[0,0,0,2,1,0]],['Vancomycin',[2,2,2,0,0,0]]];
 let col=4;
 const draw=()=>{
  b.innerHTML=`<div class="tw"><table class="sg"><tr><th></th>${B.map((x,k)=>`<th><button class="${k===col?'on':''}" data-c="${k}" title="${x}">${BS[k]}</button></th>`).join('')}</tr>${R.map(([n,v])=>`<tr class="${col>-1&&v[col]?'hit':col>-1?'dim':''}"><td>${n}</td>${v.map((x,k)=>`<td class="${k===col?'cc':''}"><i class="d${x}"></i></td>`).join('')}</tr>`).join('')}</table></div><div class="vinfo"><b>${B[col]}:</b> ${R.filter(r=>r[1][col]).map(r=>r[0]+(r[1][col]===1?' (partial)':'')).join(', ')}.</div><div class="small"><i class="d2 lg"></i> reliable · <i class="d1 lg"></i> some/partial · blank = no. Built from the lecture's β-lactam table; vancomycin added for MRSA.</div>`;
  b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>{col=+x.dataset.c;draw();});};
 draw();
};

/* ---- MIC / breakpoints ---- */
V.mic=el=>{
 const b=frame(el,{t:'MIC vs disk zone: two views of the same answer',kind:'Interactive',hint:'Drag the MIC'});
 const M=[0.25,0.5,1,2,4,8,16,32,64];let i=3;
 b.innerHTML=`<div class="micw"><svg viewBox="0 0 300 120" class="vz" id="nl"></svg><svg viewBox="0 0 140 140" class="vz plate2" id="pl"></svg></div><input type="range" min="0" max="8" value="${i}" class="rng2" aria-label="MIC"><div class="vinfo" id="mi"></div>`;
 const nl=b.querySelector('#nl'),pl=b.querySelector('#pl'),mi=b.querySelector('#mi');
 const draw=()=>{const x0=14,w=272,st=w/8,cat=i<=4?0:i<=6?1:2,zone=30-i*2.5;
  let g=`<rect x="${x0}" y="40" width="${st*4.5}" height="22" fill="var(--ok)" opacity=".25"/><rect x="${x0+st*4.5}" y="40" width="${st*2}" height="22" fill="var(--iod)" opacity=".3"/><rect x="${x0+st*6.5}" y="40" width="${st*1.5+6}" height="22" fill="var(--bad)" opacity=".25"/>`;
  g+=T(x0+st*2.2,55,'Susceptible ≤4',{a:'middle',s:11,w:800,c:'var(--ok)'})+T(x0+st*5.5,55,'I 8–16',{a:'middle',s:11,w:800,c:'var(--iod)'})+T(x0+st*7.3,55,'R ≥32',{a:'middle',s:11,w:800,c:'var(--bad)'});
  M.forEach((m,k)=>g+=`<line x1="${x0+k*st}" y1="62" x2="${x0+k*st}" y2="68" stroke="var(--mute)"/>`+T(x0+k*st,82,m,{a:'middle',s:10,c:'var(--mute)'}));
  g+=`<path d="M${x0+i*st},36 l-7,-12 h14z" fill="var(--ink)" class="tr"/>`+T(150,108,'MIC (µg/mL) — lower = more susceptible',{a:'middle',s:11,c:'var(--mute)'});
  nl.innerHTML=g;
  const rz=zone*1.9;pl.innerHTML=`<circle cx="70" cy="70" r="66" fill="#f0dcae" stroke="var(--line)" stroke-width="2"/><g fill="#d8bf86">${Array.from({length:60},(_,k)=>{const a=k*2.4,r=8+((k*37)%58);return `<circle cx="${70+r*Math.cos(a)}" cy="${70+r*Math.sin(a)}" r="1.6"/>`;}).join('')}</g><circle cx="70" cy="70" r="${rz}" fill="#f7eedb" class="tr"/><circle cx="70" cy="70" r="7" fill="#fff" stroke="#999"/><line x1="${70-rz}" y1="70" x2="${70+rz}" y2="70" stroke="var(--ink)" stroke-dasharray="3 2"/>`+T(70,90+0,zone.toFixed(0)+' mm',{a:'middle',s:12,w:800,c:'var(--ink)'});
  mi.innerHTML=`MIC <b>${M[i]}</b> → zone ≈ <b>${zone.toFixed(0)} mm</b> → <b style="color:${['var(--ok)','var(--iod)','var(--bad)'][cat]}">${['SUSCEPTIBLE','INTERMEDIATE','RESISTANT'][cat]}</b>. ${['Inhibited by usually achievable concentrations at normal dosing.','May still work where the drug concentrates (e.g. urine) or with higher doses.','Not inhibited at achievable concentrations — choose another drug.'][cat]}`;};
 b.querySelector('.rng2').oninput=e=>{i=+e.target.value;draw();};
 draw();
};

/* ---- Antifungal targets ---- */
V.fungal=el=>{
 const b=frame(el,{t:'Antifungals hit what human cells lack',kind:'Interactive',hint:'Tap a drug class'});
 const D=[
  {n:'Azoles',e:'erg',x:'<b>Fluconazole</b> blocks <b>ergosterol synthesis</b> → membrane fails. Candida/thrush. Tox: <b>hepatotoxicity, drug interactions</b>.'},
  {n:'Terbinafine',e:'erg',x:'Allylamine — blocks an <b>earlier step</b> of ergosterol synthesis. <b>Dermatophytes</b> (skin/nails). Tox: hepatotoxicity.'},
  {n:'Amphotericin B',e:'pore',x:'Polyene <b>binds ergosterol</b> → pores → ions leak. Severe invasive infection. Tox: <b>nephrotoxicity</b>.'},
  {n:'Echinocandins',e:'wall',x:'<b>Micafungin</b> blocks <b>β-D-glucan</b> synthesis → weak cell wall. <b>Invasive Candida</b>; well tolerated.'},
  {n:'Flucytosine',e:'nuc',x:'Blocks <b>nucleic acid</b> synthesis; used in combination. Tox: <b>bone marrow suppression</b>.'}];
 let i=0;
 const draw=()=>{const d=D[i];
  let erg='';for(let k=0;k<28;k++){const a=k/28*2*Math.PI,x=240+150*Math.cos(a),y=110+68*Math.sin(a);erg+=d.e==='pore'&&k%3===0?`<circle cx="${x}" cy="${y}" r="5" fill="var(--panel)" stroke="var(--saf)" stroke-width="2"/><path d="M${x} ${y}l${14*Math.cos(a)} ${14*Math.sin(a)}" stroke="var(--saf)" stroke-width="1.6" marker-end="url(#ah)"/>`:`<circle cx="${x}" cy="${y}" r="4" fill="var(--iod)" opacity="${d.e==='erg'?.15:1}" class="tr"/>`;}
  b.innerHTML=`<div class="pills sm">${D.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><svg viewBox="0 0 480 220" class="vz"><defs><marker id="ah" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6z" fill="var(--saf)"/></marker></defs>
  <ellipse cx="240" cy="114" rx="172" ry="86" fill="none" stroke="${d.e==='wall'?'var(--saf)':'#8a7a5a'}" stroke-width="14" ${d.e==='wall'?'stroke-dasharray="26 12"':''} class="tr"/>
  <ellipse cx="240" cy="110" rx="150" ry="68" fill="var(--soft)" stroke="var(--mute)" stroke-width="2"/>${erg}
  <ellipse cx="250" cy="112" rx="42" ry="28" fill="${d.e==='nuc'?'var(--saf-bg)':'var(--vio-bg)'}" stroke="${d.e==='nuc'?'var(--saf)':'var(--vio)'}" stroke-width="${d.e==='nuc'?3:1.5}" class="tr"/>${T(250,116,'nucleus',{a:'middle',s:11,c:'var(--mute)'})}
  ${T(8,14,'Cell wall: β-glucan + chitin',{s:12,w:700,c:'#8a7a5a'})}<circle cx="420" cy="10" r="4" fill="var(--iod)"/>${T(428,14,'ergosterol (in the membrane)',{s:11,c:'var(--mute)'})}
  </svg><div class="vinfo"><b>${d.n}</b> — ${d.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Microbiome body map ---- */
V.microbiome=el=>{
 const b=frame(el,{t:'Body map of normal flora',kind:'Interactive',hint:'Tap a site'});
 const S=[
  {n:'Skin',x:150,y:150,f:'CoNS, <i>S. aureus</i>, <i>Corynebacterium</i>, <i>Cutibacterium</i>',dz:'<b>Breach</b> → cellulitis, impetigo, abscess (<i>S. aureus</i>, GAS) · <b>Colonisation</b>: <i>Pseudomonas</i> in wounds · <b>Dysbiosis</b>: eczema'},
  {n:'Mouth',x:100,y:44,f:'Viridans strep, <i>S. anginosus</i>, oral anaerobes (<i>Fusobacterium</i>, <i>Peptostreptococcus</i>)',dz:'<b>Breach</b> → dental abscess, deep neck infection · viridans → <b>endocarditis</b> · GAS pharyngitis'},
  {n:'Nasopharynx',x:100,y:30,f:'May carry <i>S. pneumoniae</i>, <i>H. influenzae</i>, <i>M. catarrhalis</i>, <i>S. aureus</i>',dz:'Seed otitis, sinusitis, pneumonia'},
  {n:'Gut',x:100,y:132,f:'<i>E. coli</i>, <i>Klebsiella</i>, <b><i>Bacteroides</i></b>, <i>Enterococcus</i>, <i>Candida</i>',dz:'<b>Perforation</b> → polymicrobial peritonitis · <b>Outsiders</b>: <i>Salmonella, Shigella, Campylobacter</i> · <b>Dysbiosis</b>: <i>C. difficile</i>, IBD'},
  {n:'Vagina',x:100,y:170,f:'<b><i>Lactobacillus</i></b> (keeps pH low)',dz:'<b>Dysbiosis</b>: bacterial vaginosis, candidiasis · <b>Outsiders</b>: gonorrhea, chlamydia · rare breach → PID'},
  {n:'Sterile sites',x:100,y:92,s:1,f:'<b>Blood, CSF, lower airways, bladder</b> (bladder now debated — “urobiome”)',dz:'Any organism here usually = infection: bacteremia, meningitis, pneumonia'}];
 let i=3;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 200 250" class="vz body"><g fill="var(--soft)" stroke="var(--line)" stroke-width="2"><circle cx="100" cy="36" r="24"/><rect x="66" y="62" width="68" height="104" rx="24"/><rect x="40" y="68" width="22" height="92" rx="11" transform="rotate(8 51 68)"/><rect x="138" y="68" width="22" height="92" rx="11" transform="rotate(-8 149 68)"/><rect x="70" y="158" width="26" height="86" rx="12"/><rect x="104" y="158" width="26" height="86" rx="12"/></g>`;
  S.forEach((p,k)=>{const on=k===i;g+=`<g class="hs" data-k="${k}" style="cursor:pointer"><circle cx="${p.x}" cy="${p.y}" r="${on?11:8}" fill="${p.s?'var(--sla)':on?'var(--saf)':'var(--vio)'}" opacity=".9" class="tr"/>${on?`<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="var(--saf)" class="pulse"/>`:''}</g>`;});
  g+='</svg>';
  b.innerHTML=`<div class="bodyl">${g}<div><div class="pills sm">${S.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><div class="vinfo"><b>${s.n}</b><div><span class="small">Flora:</span> ${s.f}</div><div style="margin-top:4px"><span class="small">Disease:</span> ${s.dz}</div></div></div></div>`;
  b.querySelectorAll('.pill,.hs').forEach(p=>p.onclick=()=>{i=+(p.dataset.i??p.dataset.k);draw();});};
 draw();
};

/* ================= WEEK 14 ================= */

/* ---- Acute inflammation: vascular events + extravasation ---- */
V.extrav=el=>{
 const b=frame(el,{t:'What happens in the vessel: acute inflammation in 6 steps',kind:'Animated',hint:'Plays on loop · tap a step to hold it'});
 const ST=[
  {n:'Vasodilation',s:'Rubor + calor',x:'Arterioles dilate → more blood flow → <b>redness and heat</b>.'},
  {n:'↑ Permeability',s:'Tumor',x:'Endothelial gaps open → protein-rich fluid leaks out → <b>edema (swelling)</b>.'},
  {n:'Margination & rolling',s:'',x:'Flow slows; neutrophils drift to the vessel wall and <b>roll</b> along it (selectins).'},
  {n:'Firm adhesion',s:'',x:'Neutrophils <b>stick</b> to activated endothelium (integrins).'},
  {n:'Transmigration',s:'',x:'Neutrophils <b>squeeze between endothelial cells</b> into the tissue.'},
  {n:'Chemotaxis & phagocytosis',s:'Dolor',x:'They follow chemical gradients to the bacteria and eat them. Mediators also stimulate nerve endings → <b>pain</b>. Dead neutrophils + debris = <b>pus</b>.'}];
 let hold=-1,ph=0;
 b.innerHTML=`<svg viewBox="0 0 480 230" class="vz" id="xv"></svg><div class="steps2">${ST.map((s,k)=>`<button data-k="${k}"><i>${k+1}</i>${s.n}${s.s?`<em>${s.s}</em>`:''}</button>`).join('')}</div><div class="vinfo" id="xi"></div>`;
 const sv=b.querySelector('#xv'),xi=b.querySelector('#xi'),btns=[...b.querySelectorAll('.steps2 button')];
 btns.forEach(x=>x.onclick=()=>{hold=hold===+x.dataset.k?-1:+x.dataset.k;});
 const nuc=(x,y,c)=>`<g transform="translate(${x},${y})"><circle r="9" fill="#f3e9f7" stroke="${c}" stroke-width="1.5"/><circle cx="-3" cy="-2" r="2.6" fill="${c}"/><circle cx="3" cy="-2" r="2.6" fill="${c}"/><circle cx="0" cy="3" r="2.6" fill="${c}"/></g>`;
 let last='';
 loop(el,t=>{
  const T0=27,tt=t%T0,stp=hold>-1?hold:Math.min(5,Math.floor(tt/4.5));
  const p=hold>-1?1:Math.min(1,(tt%4.5)/3.2); // progress within step
  const dil=stp>=1?14:stp===0?14*p:0;
  const top=50-dil/2,bot=120+dil/2;
  let g=`<rect x="0" y="0" width="480" height="230" fill="var(--panel)"/>`;
  g+=`<rect x="0" y="${bot}" width="480" height="${230-bot}" fill="#f6e9e0" opacity=".55"/>`+T(470,222,'tissue',{a:'end',s:11,c:'var(--mute)'});
  g+=`<rect x="0" y="${top}" width="480" height="${bot-top}" fill="#fbe3e3"/>`;
  // endothelium
  for(let x=0;x<480;x+=40){const gap=stp>=1&&x%80===40?4+ (stp===1?p*4:4):0;g+=`<rect x="${x+gap}" y="${top-6}" width="${40-gap*2}" height="6" rx="3" fill="#e7a6a6"/><rect x="${x+gap}" y="${bot}" width="${40-gap*2}" height="6" rx="3" fill="#e7a6a6"/>`;}
  // RBC flow
  const sp=stp>=2?40:90;for(let k=0;k<14;k++){const x=((k*37+t*sp)%520)-20,y=top+12+((k*13)%Math.max(10,(bot-top-24)));g+=`<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#d64545" opacity=".85"/>`;}
  // edema fluid
  if(stp>=1){for(let k=0;k<10;k++){const x=20+k*48,dy=((t*25+k*11)%40);g+=`<circle cx="${x}" cy="${bot+10+dy}" r="2.4" fill="#7fb3d5" opacity="${.9-dy/50}"/>`;}}
  // bacteria
  const bx=[[330,200],[360,186],[392,206],[300,214]];
  bx.forEach(([x,y],k)=>{if(stp===5&&p>.5+k*.1)return;g+=`<rect x="${x}" y="${y}" width="16" height="7" rx="3.5" fill="var(--vio)" transform="rotate(${k*30} ${x+8} ${y+3})"/>`;});
  // neutrophil path
  let nx,ny;
  if(stp<2){nx=((t*90)%520)-20;ny=(top+bot)/2;}
  else if(stp===2){nx=60+p*120;ny=bot-10;}
  else if(stp===3){nx=180;ny=bot-10;}
  else if(stp===4){nx=200;ny=bot-10+p*28;}
  else{nx=200+p*140;ny=bot+18+p*(198-bot-18);}
  g+=nuc(nx,ny,'var(--saf)');
  if(stp>=3)g+=nuc(150,bot-10,'var(--saf)');
  if(stp>=2)g+=T(60,top-14,'flow slows',{s:11,c:'var(--mute)'});
  g+=T(10,top-6,'inside the vessel',{s:11,c:'#a14a4a',h:1});g+=`<g transform="translate(10,14)"><ellipse cx="6" cy="0" rx="6" ry="4" fill="#d64545"/>${T(16,4,'red cell',{s:11})}<circle cx="84" cy="0" r="6" fill="#f3e9f7" stroke="var(--saf)"/>${T(94,4,'neutrophil',{s:11})}<rect x="166" y="-3" width="14" height="6" rx="3" fill="var(--vio)"/>${T(186,4,'bacteria',{s:11})}<circle cx="246" cy="0" r="3" fill="#7fb3d5"/>${T(254,4,'leaking fluid',{s:11})}</g>`;
  sv.innerHTML=g;
  const key=stp+'|'+hold;
  if(key!==last){last=key;btns.forEach((x,k)=>{x.classList.toggle('on',k===stp);x.classList.toggle('held',k===hold);});xi.innerHTML=`<b>${stp+1}. ${ST[stp].n}</b>${ST[stp].s?` <span class="badge bH">${ST[stp].s}</span>`:''} — ${ST[stp].x}`;}
 });
};

/* ---- Patterns of acute inflammation ---- */
V.inftypes=el=>{
 const b=frame(el,{t:'The 4 patterns at a glance',kind:'Interactive',hint:'Tap a pattern'});
 const P=[
  {n:'Purulent',ex:'Appendicitis, skin abscess',x:'Pyogenic bacteria → pus (neutrophils) + <b>liquefactive necrosis</b>. An <b>abscess</b> is walled off with no central blood supply → needs <b>drainage</b>.',
   s:`<ellipse cx="80" cy="64" rx="56" ry="40" fill="#f3d9a0" stroke="#c99a3c" stroke-width="7"/>${Array.from({length:22},(_,k)=>`<circle cx="${50+(k*23)%62}" cy="${44+(k*17)%42}" r="4.5" fill="#fff6e0" stroke="#d64a7a" stroke-width="1.2"/>`).join('')}`},
  {n:'Fibrinous',ex:'Post-MI pericarditis, uremia, SLE',x:'Big ↑ permeability → <b>fibrinogen</b> leaks → shaggy fibrin on serosal surfaces (“bread and butter” pericardium).',
   s:`<path d="M20 98 Q80 20 140 98" fill="none" stroke="#c46a6a" stroke-width="10"/>${Array.from({length:16},(_,k)=>{const a=Math.PI*(0.12+k*0.048);const x=80-60*Math.cos(a),y=98-62*Math.sin(a);return `<path d="M${x} ${y} l${-8*Math.cos(a)+ (k%2?4:-4)} ${-10*Math.sin(a)}" stroke="#e8c36a" stroke-width="3" stroke-linecap="round"/>`;}).join('')}`},
  {n:'Serous',ex:'Blister, effusion, ascites',x:'<b>Cell-poor, watery fluid</b> in a space (from serum or mesothelial secretion). Few cells.',
   s:`<rect x="10" y="78" width="140" height="30" fill="#f1c9b3"/><path d="M40 78 Q80 18 120 78 Z" fill="#dff0fb" stroke="#9cc7e3" stroke-width="2"/><rect x="10" y="74" width="30" height="6" fill="#e9b59a"/><rect x="120" y="74" width="30" height="6" fill="#e9b59a"/>`},
  {n:'Ulcer',ex:'Peptic, IBD, diabetic foot',x:'A <b>defect through the surface</b> (mucosa/epidermis) with inflamed base. Erosion = superficial only.',
   s:`<path d="M10 40 H55 L68 86 H92 L105 40 H150 V110 H10Z" fill="#f1c9b3"/><path d="M10 40H55M105 40H150" stroke="#d48c8c" stroke-width="6"/><path d="M68 86h24" stroke="#c94c4c" stroke-width="5"/>`}];
 let i=0;
 const draw=()=>{b.innerHTML=`<div class="itg">${P.map((p,k)=>`<button class="itc ${k===i?'on':''}" data-i="${k}"><svg viewBox="0 0 160 120">${p.s}</svg><b>${p.n}</b><span>${p.ex}</span></button>`).join('')}</div><div class="vinfo"><b>${P[i].n}</b> — ${P[i].x}</div>`;
  b.querySelectorAll('.itc').forEach(x=>x.onclick=()=>{i=+x.dataset.i;draw();});};
 draw();
};

/* ---- Granuloma anatomy ---- */
V.granuloma=el=>{
 const b=frame(el,{t:'Anatomy of a granuloma',kind:'Interactive',hint:'Tap a layer · toggle caseation'});
 const L=[
  {id:'cas',n:'Caseous necrosis',x:'Cheesy acellular centre from <b>hypoxia + free-radical injury</b>. Classic for <b>TB</b> (also histoplasmosis).'},
  {id:'epi',n:'Epithelioid macrophages',x:'<b>Activated macrophages</b> with abundant pink cytoplasm, looking like epithelial cells.'},
  {id:'gc',n:'Langhans giant cell',x:'Fused macrophages; nuclei arranged in a <b>horseshoe</b> at the edge.'},
  {id:'ly',n:'Lymphocyte rim',x:'<b>T cells</b> release cytokines (e.g. IFN-γ) that keep recruiting and activating macrophages.'},
  {id:'fb',n:'Fibroblasts',x:'Outer fibrosis walls the lesion off (healing/repair).'}];
 let i=0,cas=true;
 const draw=()=>{const on=k=>L[i].id===k?'hl2':'';
  let g=`<svg viewBox="0 0 480 240" class="vz"><g transform="translate(170,120)">`;
  g+=`<circle r="112" fill="#f6e3d6" class="${on('fb')} lay" data-id="fb"/>`;for(let k=0;k<26;k++){const a=k/26*6.283;g+=`<path d="M${104*Math.cos(a)} ${104*Math.sin(a)} l${10*Math.cos(a+1.4)} ${10*Math.sin(a+1.4)}" stroke="#c08a6a" stroke-width="2.4" stroke-linecap="round"/>`;}
  g+=`<circle r="96" fill="#e9d6ef" class="${on('ly')} lay" data-id="ly"/>`;for(let k=0;k<44;k++){const a=k/44*6.283,r=85+(k%3)*4;g+=`<circle cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" r="4.2" fill="#4a2a8a"/>`;}
  g+=`<circle r="74" fill="#f6cfdc" class="${on('epi')} lay" data-id="epi"/>`;for(let k=0;k<20;k++){const a=k/20*6.283,r=56;g+=`<ellipse cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" rx="7" ry="3" fill="#8a4a7a" transform="rotate(${a*57.3} ${r*Math.cos(a)} ${r*Math.sin(a)})" opacity=".7"/>`;}
  g+=`<g class="${on('gc')} lay" data-id="gc" transform="translate(40,-30)"><circle r="20" fill="#f3b8cc" stroke="#c46a8e"/>${Array.from({length:8},(_,k)=>{const a=Math.PI*(0.15+k*0.1);return `<circle cx="${14*Math.cos(a)}" cy="${14*Math.sin(a)}" r="3" fill="#7a2a5a"/>`;}).join('')}</g>`;
  g+=cas?`<circle r="36" fill="#f5efe3" stroke="#d8c9a8" class="${on('cas')} lay" data-id="cas"/><g fill="#d8c9a8">${Array.from({length:12},(_,k)=>`<circle cx="${(k*13)%50-25}" cy="${(k*7)%40-20}" r="1.6"/>`).join('')}</g>`:`<g>${Array.from({length:10},(_,k)=>{const a=k/10*6.283;return `<ellipse cx="${22*Math.cos(a)}" cy="${22*Math.sin(a)}" rx="7" ry="3" fill="#8a4a7a" opacity=".7"/>`;}).join('')}</g>`;
  g+='</g>';
  const lab=[['fb',300,24],['ly',300,64],['epi',300,108],['gc',300,150],['cas',300,194]];
  const pts={fb:[170+100,120-70],ly:[170+80,120-40],epi:[170+60,120+10],gc:[210+18,90],cas:[170+20,130]};
  lab.forEach(([id,x,y])=>{const l=L.find(q=>q.id===id);if(id==='cas'&&!cas)return;const [px,py]=pts[id];const sel=L[i].id===id;g+=`<line x1="${px}" y1="${py}" x2="${x-4}" y2="${y-4}" stroke="${sel?'var(--saf)':'var(--mute)'}" stroke-width="${sel?2:1}"/><g class="lb" data-id="${id}" style="cursor:pointer">${T(x,y,l.n,{s:13,w:sel?800:600,c:sel?'var(--saf)':'var(--ink)'})}</g>`;});
  g+='</svg>';
  b.innerHTML=`<div class="vctl">${pills(['Caseating (TB)','Non-caseating (e.g. sarcoid, Crohn\'s)'],cas?0:1)}</div>`+g+`<div class="vinfo"><b>${L[i].n}</b> — ${L[i].x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{cas=p.dataset.i==='0';if(!cas&&L[i].id==='cas')i=1;draw();});
  b.querySelectorAll('[data-id]').forEach(n=>n.onclick=e=>{e.stopPropagation();const k=L.findIndex(q=>q.id===n.dataset.id);if(k>-1){i=k;draw();}});};
 draw();
};

/* ---- Thermoregulation loop ---- */
V.thermo=el=>{
 const b=frame(el,{t:'Thermoregulation as a feedback loop',kind:'Animated',hint:'Switch between cold and hot'});
 let m=0;
 const draw=()=>{const cold=m===0,c=cold?'#2f6fdc':'#d6402a';
  let g=`<svg viewBox="0 0 480 230" class="vz">`;
  const box=(x,y,w,t1,t2,hl)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="10" fill="${hl?'var(--vio-bg)':'var(--panel)'}" stroke="${hl?'var(--vio)':'var(--line)'}" stroke-width="2"/>${T(x+w/2,y+20,t1,{a:'middle',s:13,w:800,c:'var(--ink)'})}${T(x+w/2,y+36,t2,{a:'middle',s:11,c:'var(--mute)'})}`;
  g+=box(8,18,140,cold?'Core temp ↓':'Core temp ↑','stimulus')+box(170,18,140,'Thermoreceptors','skin, cord, viscera, brain')+box(332,18,140,'Hypothalamus','preoptic area · 37 °C',1);
  g+=box(332,162,140,'Effectors','vessels, muscle, fat, sweat')+box(8,162,140,'Back to 37 °C','negative feedback');
  const ar=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--vio)" stroke-width="2.5" marker-end="url(#ar2)" class="flow"/>`;
  g+=`<defs><marker id="ar2" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--vio)"/></marker></defs>`;
  g+=ar(148,41,168,41)+ar(310,41,330,41)+ar(402,64,402,160)+ar(332,185,150,185)+ar(78,160,78,66);
  // centre effector panel
  g+=`<g transform="translate(176,78)"><rect width="140" height="76" rx="10" fill="var(--soft)"/>`;
  // vessel
  g+=`<rect x="10" y="10" width="54" height="${cold?6:16}" rx="3" fill="#d64545" class="tr"/>`+T(37,40,cold?'constrict':'dilate',{a:'middle',s:10,c:'var(--mute)'});
  if(cold){g+=`<g class="shiver"><rect x="80" y="8" width="44" height="18" rx="9" fill="#c46a6a"/></g>`+T(102,40,'shiver',{a:'middle',s:10,c:'var(--mute)'});g+=`<path d="M30 52c6 8 -6 12 0 20" stroke="#e8823a" stroke-width="4" fill="none" class="flame"/>`+T(70,68,'brown fat',{s:10,c:'var(--mute)'});}
  else{g+=`<g class="sweat">${[0,1,2].map(k=>`<path d="M${88+k*14} ${10+k*3}q4 7 0 10q-4-3 0-10z" fill="#5aa9e6" style="animation-delay:${k*.3}s"/>`).join('')}</g>`+T(102,40,'sweat',{a:'middle',s:10,c:'var(--mute)'})+T(70,66,'↑ evaporation from lungs',{a:'middle',s:10,c:'var(--mute)'});}
  g+='</g>';
  // thermometer
  g+=`<g transform="translate(36,74)"><rect x="12" y="0" width="14" height="74" rx="7" fill="var(--panel)" stroke="var(--line)"/><rect x="15" y="${cold?44:14}" width="8" height="${cold?30:60}" rx="4" fill="${c}" class="therm"/><circle cx="19" cy="80" r="11" fill="${c}"/></g>`+T(84,108,cold?'35 °C':'39 °C',{s:13,w:800,c:c})+T(84,124,'→ 37',{s:12,c:'var(--mute)'});
  g+='</svg>';
  b.innerHTML=pills(['Too cold','Too hot'],m)+g+`<div class="vinfo">${cold?'<b>Cold:</b> vasoconstriction keeps heat in the core; <b>shivering</b> and <b>brown-fat (non-shivering) thermogenesis</b> make heat; ↑ thyroid & sympathetic drive; behaviour: seek warmth.':'<b>Hot:</b> cutaneous <b>vasodilation</b> brings heat to skin (radiation, conduction, convection); <b>sweating</b> and respiratory <b>evaporation</b>; behaviour: shade, water, less clothing.'}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;draw();});};
 draw();
};

/* ---- Fever set point vs hyperthermia ---- */
V.fever=el=>{
 const b=frame(el,{t:'Set point vs body temperature',kind:'Animated',hint:'Play each scenario'});
 let m=0,prog=0;
 const SC=[
  {n:'Fever',sp:t=>t<12?37:t<52?39.5:37,bt:t=>{if(t<12)return 37;if(t<30)return 37+2.5*(1-Math.exp(-(t-12)/5));if(t<52)return 39.4+0.1*Math.sin(t);return 37+2.4*Math.exp(-(t-52)/4);}},
  {n:'Hyperthermia',sp:()=>37,bt:t=>{if(t<12)return 37;if(t<40)return 37+3.4*(1-Math.exp(-(t-12)/8));return 37+3.0*Math.exp(-(t-40)/6)+.2;}}];
 const ev=[{n:'Fever',e:[[12,'PGE₂ ↑ set point','Feels COLD: chills, shivering, vasoconstriction until body reaches new set point'],[32,'Plateau','Body defends 39.5 °C'],[52,'Antipyretic: set point ↓','Feels HOT: sweating, flushing as body dumps heat (“crisis”)']]},
  {n:'Hyperthermia',e:[[12,'Heat load > heat loss','Set point stays 37 °C — the body is trying to cool down but losing'],[30,'Antipyretic given','No effect: no raised set point to lower'],[40,'Active cooling','Cooling works — the only fix']]}];
 b.innerHTML=pills(['Fever','Hyperthermia'],m)+`<div class="cas2" id="cas"></div><svg viewBox="0 0 480 210" class="vz" id="fg"></svg><div class="vctl"><button class="pill" id="fpl">↻ Replay</button></div><div class="vinfo" id="fi"></div>`;
 const fg=b.querySelector('#fg'),fi=b.querySelector('#fi'),cs=b.querySelector('#cas');
 const X=t=>40+t/70*420,Y=v=>180-(v-36)/5*160;
 const casc=()=>{cs.innerHTML=m===0?`<span>Infection</span><i>→</i><span>IL-1, IL-6, TNF<em class="blk">✕ steroids</em></span><i>→</i><span>COX-2<em class="blk">✕ NSAIDs</em></span><i>→</i><span class="pg">PGE₂<em class="blk">✕ acetaminophen</em></span><i>→</i><span>↑ Set point</span>`:`<span>Heat stroke · exertion · drugs</span><i>→</i><span>Heat gain &gt; loss</span><i>→</i><span>Set point unchanged</span><i>→</i><span class="pg">Cool the patient</span>`;};
 const draw=tt=>{const s=SC[m];let g=`<rect x="40" y="${Y(41)}" width="420" height="${Y(36)-Y(41)}" fill="var(--panel)"/>`;
  for(let v=36;v<=41;v++)g+=`<line x1="40" x2="460" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(34,Y(v)+4,v+'°',{a:'end',s:11,c:'var(--mute)'});
  g+=`<rect x="40" y="${Y(38)}" width="420" height="2" fill="var(--saf)" opacity=".3"/>`+T(458,Y(38)-4,'38 °C',{a:'end',s:10,c:'var(--saf)'});
  let sp='',bt='';for(let t=0;t<=tt;t+=.5){sp+=(t?'L':'M')+X(t).toFixed(1)+','+Y(s.sp(t)).toFixed(1);bt+=(t?'L':'M')+X(t).toFixed(1)+','+Y(s.bt(t)).toFixed(1);}
  g+=`<path d="${sp}" fill="none" stroke="var(--vio)" stroke-width="3" stroke-dasharray="7 5"/><path d="${bt}" fill="none" stroke="var(--saf)" stroke-width="3.5"/>`;
  ev[m].e.forEach(([t,l])=>{if(tt>=t)g+=`<line x1="${X(t)}" x2="${X(t)}" y1="${Y(41)}" y2="${Y(36)}" stroke="var(--mute)" stroke-dasharray="2 3"/>`+T(X(t)+4,Y(40.85),l,{s:10.5,w:700,c:'var(--ink)'});});
  g+=`<g transform="translate(300,196)"><line x1="0" x2="20" y1="0" y2="0" stroke="var(--vio)" stroke-width="3" stroke-dasharray="5 4"/>${T(24,4,'set point',{s:11,c:'var(--mute)'})}<line x1="86" x2="106" y1="0" y2="0" stroke="var(--saf)" stroke-width="3.5"/>${T(110,4,'body temp',{s:11,c:'var(--mute)'})}</g>`+T(40,204,'time →',{s:11,c:'var(--mute)'});
  fg.innerHTML=g;
  const cur=[...ev[m].e].reverse().find(e=>tt>=e[0]);
  fi.innerHTML=cur?`<b>${cur[1]}</b> — ${cur[2]}`:(m===0?'Normal: body temperature sits at the set point.':'Normal: body temperature sits at the set point.');
 };
 const L=loop(el,t=>{prog=Math.min(70,t*7);draw(prog);});
 const reset=()=>{L.reset();prog=0;casc();draw(RM?70:0);};
 b.querySelectorAll('.pills .pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;setPills(b.querySelector('.pills'),m);reset();});
 b.querySelector('#fpl').onclick=reset;
 casc();draw(RM?70:0);
};

/* ---- qSOFA calculator ---- */
V.qsofa=el=>{
 const b=frame(el,{t:'qSOFA at the bedside',kind:'Interactive',hint:'Tap what the patient has'});
 const C=['RR > 22 /min','Altered mentation','SBP < 100 mmHg'];let on=[false,false,false];
 const draw=()=>{const n=on.filter(Boolean).length;
  b.innerHTML=`<div class="qsg">${C.map((c,k)=>`<button class="qs ${on[k]?'on':''}" data-k="${k}"><i>${on[k]?'✓':''}</i>${c}</button>`).join('')}<div class="qss ${n>=2?'hi':''}"><b>${n}</b><span>/ 3</span></div></div><div class="vinfo">${n>=2?'<b style="color:var(--bad)">≥2 → high risk of poor outcome.</b> Treat as sepsis: blood cultures (if no delay), lactate, <b>empiric antibiotics now</b>, IV fluids, find the source.':n===1?'1 point: not high-risk by qSOFA alone — keep reassessing; clinical concern still wins.':'0 points. qSOFA is a quick screen, not a diagnosis.'}</div>`;
  b.querySelectorAll('.qs').forEach(x=>x.onclick=()=>{on[+x.dataset.k]=!on[+x.dataset.k];draw();});};
 draw();
};

/* ---- Sepsis: delay in antibiotics ---- */
V.sepsisdelay=el=>{
 const b=frame(el,{t:'Every hour counts',kind:'Interactive',hint:'Drag the delay'});
 let h=1;
 b.innerHTML=`<svg viewBox="0 0 480 190" class="vz" id="sd"></svg><input type="range" min="0" max="8" step="1" value="1" class="rng2" aria-label="Hours of delay"><div class="vinfo" id="si"></div>`;
 const sd=b.querySelector('#sd'),si=b.querySelector('#si');
 const surv=x=>Math.max(5,80-7.6*Math.max(0,x-1)); // Kumar 2006 approx
 const draw=()=>{const X=x=>50+x/8*400,Y=v=>160-v/100*140;let g='';
  for(let v=0;v<=100;v+=20)g+=`<line x1="50" x2="450" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/>`+T(44,Y(v)+4,v+'%',{a:'end',s:10,c:'var(--mute)'});
  for(let x=0;x<=8;x++){const v=surv(x);g+=`<rect x="${X(x)-14}" y="${Y(v)}" width="28" height="${Y(0)-Y(v)}" rx="3" fill="${x===h?'var(--saf)':'var(--vio)'}" opacity="${x===h?1:.35}" class="tr"/>`+T(X(x),176,x+'h',{a:'middle',s:11,c:x===h?'var(--saf)':'var(--mute)',w:x===h?800:400});}
  g+=T(250,188,'hours from hypotension to effective antibiotics',{a:'middle',s:10,c:'var(--mute)'})+T(X(h),Y(surv(h))-8,surv(h).toFixed(0)+'%',{a:'middle',s:13,w:800,c:'var(--saf)'});
  sd.innerHTML=g;si.innerHTML=`Survival ≈ <b>${surv(h).toFixed(0)}%</b> with a ${h}-hour delay. Septic-shock mortality rises <b>~8% for every hour</b> antibiotics are delayed (Kumar 2006). Draw cultures only if it won't delay the first dose.<div class="small">Bars are illustrative, based on Kumar et al.'s reported trend.</div>`;};
 b.querySelector('.rng2').oninput=e=>{h=+e.target.value;draw();};
 draw();
};

/* ---- Septic shock vessel ---- */
V.shock=el=>{
 const b=frame(el,{t:'Why septic shock doesn\'t respond to fluids',kind:'Animated'});
 b.innerHTML=`<svg viewBox="0 0 480 160" class="vz" id="sh"></svg><div class="vinfo"><b>Vasodilation</b> drops vascular resistance and <b>capillary leak</b> pours fluid into the interstitium — so IV fluid leaks out instead of raising pressure. → <b>Vasopressors</b> are needed (life support).</div>`;
 const sh=b.querySelector('#sh');
 loop(el,t=>{const k=(Math.sin(t*1.2)+1)/2;let g='';
  const vessel=(x,dil,lab,leak)=>{let s=`<rect x="${x}" y="${60-dil}" width="200" height="${40+dil*2}" rx="14" fill="#fbe3e3" stroke="#e7a6a6" stroke-width="5"/>`;for(let j=0;j<8;j++){const xx=x+((j*30+t*(leak?30:70))%200);s+=`<ellipse cx="${xx}" cy="${80+((j*11)%20)-10}" rx="7" ry="4" fill="#d64545"/>`;}
   if(leak)for(let j=0;j<9;j++){const xx=x+16+j*21,d=((t*30+j*9)%34);s+=`<circle cx="${xx}" cy="${100+dil+d}" r="2.4" fill="#7fb3d5" opacity="${1-d/34}"/><circle cx="${xx+8}" cy="${60-dil-d}" r="2.4" fill="#7fb3d5" opacity="${1-d/34}"/>`;}
   return s+T(x+100,152,lab,{a:'middle',s:12,w:700,c:leak?'var(--bad)':'var(--ink)'});};
  g+=vessel(20,0,'Normal',false)+vessel(260,14+k*3,'Septic shock: dilated + leaky',true)+T(130,22,'BP normal',{a:'middle',s:12,c:'var(--mute)'})+T(360,22,'BP ↓ despite fluids',{a:'middle',s:12,c:'var(--bad)',w:700});
  sh.innerHTML=g;});
};

/* ---- Maternal IgG & age of onset ---- */
V.igg=el=>{
 const b=frame(el,{t:'Why the age of onset points to the defect',kind:'Animated',hint:'Tap a defect'});
 const D=[
  {n:'SCID (T cell)',a:[0,6],c:'var(--saf)',x:'Presents in the <b>first 6 months</b> — maternal IgG can\'t replace T cells. Opportunists (PJP, CMV, <i>Candida</i>), FTT, thrush.'},
  {n:'Phagocyte (CGD)',a:[0,24],c:'var(--iod)',x:'<b>Infancy/early childhood</b>: abscesses with catalase-positive organisms.'},
  {n:'B cell (antibody)',a:[6,24],c:'var(--vio)',x:'Protected by <b>maternal IgG until ~6 months</b>; as it wanes and the infant\'s own IgG fails to rise → recurrent sinopulmonary infections with encapsulated bacteria. (CVID can start in adulthood.)'},
  {n:'Complement',a:[0,24],c:'#0f766e',x:'<b>Any age</b> — <i>Neisseria</i> infections and autoimmunity.'}];
 let i=2;
 const draw=()=>{const X=m=>50+m/24*410,Y=v=>150-v/100*120;let g=`<svg viewBox="0 0 480 220" class="vz">`;
  for(let m=0;m<=24;m+=6)g+=`<line x1="${X(m)}" x2="${X(m)}" y1="30" y2="150" stroke="var(--line)"/>`+T(X(m),166,m+' mo',{a:'middle',s:11,c:'var(--mute)'});
  let mat='',inf='',tot='';for(let m=0;m<=24;m+=.25){const mv=100*Math.exp(-m/2.2),iv=Math.min(90,95/(1+Math.exp(-(m-9)/2.4)));mat+=(m?'L':'M')+X(m)+','+Y(mv);inf+=(m?'L':'M')+X(m)+','+Y(iv);tot+=(m?'L':'M')+X(m)+','+Y(Math.min(100,mv+iv));}
  g+=`<path d="${tot}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 3" class="draw"/><path d="${mat}" fill="none" stroke="var(--saf)" stroke-width="3" class="draw"/><path d="${inf}" fill="none" stroke="var(--vio)" stroke-width="3" class="draw"/>`;
  g+=T(X(1.6),Y(78),'maternal IgG',{s:12,w:700,c:'var(--saf)'})+T(X(14),Y(92),'infant\'s own IgG',{s:12,w:700,c:'var(--vio)'})+T(X(6.6),Y(44),'trough ~3–6 mo',{s:11,w:700,c:'var(--ink)',h:1})+`<line x1="${X(6.5)}" y1="${Y(41)}" x2="${X(5.1)}" y2="${Y(28)}" stroke="var(--mute)"/>`;
  g+=`<rect x="${X(D[i].a[0])}" y="182" width="${X(D[i].a[1])-X(D[i].a[0])}" height="14" rx="7" fill="${D[i].c}" class="tr"/>`+T(X(0),212,D[i].n+' — typical onset',{s:11,c:'var(--ink)',w:700});
  g+='</svg>';
  b.innerHTML=g+`<div class="pills sm">${D.map((d,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${d.n}</button>`).join('')}</div><div class="vinfo">${D[i].x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- HIV natural history ---- */
V.hiv=el=>{
 const b=frame(el,{t:'Natural history of HIV',kind:'Animated',hint:'Toggle ART'});
 let art=false;
 const draw=()=>{const X=t=>50+t*410,Yc=v=>160-v/1200*130,Yv=v=>160-v/7*130;
  // t in 0..1 : 0-.12 acute (weeks), .12-.8 latency (~8 y), .8-1 AIDS
  let cd='',vl='';for(let k=0;k<=200;k++){const t=k/200;let c,v;
   if(t<.12){c=1000-500*Math.sin(t/.12*Math.PI*.6);v=6.5*Math.sin(Math.min(1,t/.06)*Math.PI/2)-(t>.06?2.2*(t-.06)/.06:0);}
   else if(t<.8){c=760-480*(t-.12)/.68;v=4.3+0.4*(t-.12)/.68;}
   else{c=280-200*(t-.8)/.2;v=4.7+2*(t-.8)/.2;}
   if(art&&t>.3){const r=Math.min(1,(t-.3)/.08);c=c*(1-r)+(Math.min(900,600+500*(t-.3)))*r;v=v*(1-r)+1.0*r;}
   cd+=(k?'L':'M')+X(t)+','+Yc(c);vl+=(k?'L':'M')+X(t)+','+Yv(v);}
  let g=`<svg viewBox="0 0 480 220" class="vz"><rect x="${X(0)}" y="30" width="${X(.12)-X(0)}" height="130" fill="var(--saf-bg)"/><rect x="${X(.8)}" y="30" width="${X(1)-X(.8)}" height="130" fill="var(--bad-bg)" opacity="${art?.3:1}"/>`;
  g+=`<line x1="50" x2="460" y1="${Yc(200)}" y2="${Yc(200)}" stroke="var(--bad)" stroke-dasharray="4 3"/>`+T(456,Yc(200)-4,'CD4 200',{a:'end',s:10,c:'var(--bad)'});
  g+=`<path d="${cd}" fill="none" stroke="#2f6fdc" stroke-width="3" class="draw"/><path d="${vl}" fill="none" stroke="var(--saf)" stroke-width="3" class="draw"/>`;
  g+=T(X(.06),24,'Acute',{a:'middle',s:11,w:800,c:'var(--saf)'})+T(X(.46),24,'Clinical latency (median ~8 y)',{a:'middle',s:11,w:800,c:'var(--ink)'})+T(X(.9),24,art?'(prevented)':'AIDS',{a:'middle',s:11,w:800,c:'var(--bad)'});
  g+=T(X(0),176,'weeks',{s:10,c:'var(--mute)'})+T(X(.46),176,'years',{a:'middle',s:10,c:'var(--mute)'});
  g+=`<g transform="translate(60,198)"><line x2="20" stroke="#2f6fdc" stroke-width="3"/>${T(24,4,'CD4 count',{s:11,c:'var(--mute)'})}<line x1="110" x2="130" stroke="var(--saf)" stroke-width="3"/>${T(134,4,'viral load',{s:11,c:'var(--mute)'})}${art?T(230,4,'ART started → VL suppressed, CD4 recovers',{s:11,w:700,c:'var(--ok)'}):''}</g></svg>`;
  b.innerHTML=pills(['Untreated','With ART'],art?1:0)+g+`<div class="vinfo">${art?'<b>ART</b> (combination of drugs hitting different steps — needed because error-prone RT mutates fast) suppresses viral load and lets CD4 recover. Long-term issues: CVD, diabetes, renal disease, cancer.':'<b>Acute</b>: mono-like illness ~1 month after exposure, VL spike, CD4 dip. <b>Latency</b>: asymptomatic, CD4 slowly falls (~8 y). <b>AIDS</b>: CD4 low → opportunistic infections (<b>PJP</b>), malignancy (<b>Kaposi sarcoma</b>); ~2 y untreated → death.'}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{art=p.dataset.i==='1';draw();});};
 draw();
};

/* ---- Neutropenic fever timeline ---- */
V.neutro=el=>{
 const b=frame(el,{t:'Neutropenic fever: the clock',kind:'Interactive',hint:'Tap a time point'});
 const S=[
  {t:'0 h',n:'Recognise + cultures',x:'Fever + ANC low on chemo = emergency. Vitals, O₂. <b>Blood cultures ≥2 sets (incl. central line)</b>, urine cx, CXR, CBC/diff.'},
  {t:'< 1 h',n:'Empiric IV antibiotics',x:'<b>Pip-tazo, cefepime or meropenem</b> (all antipseudomonal). Don\'t wait for results.'},
  {t:'If…',n:'Add vancomycin',x:'MRSA concern: <b>catheter infection, skin infection, pneumonia, hemodynamic instability</b>.'},
  {t:'48–72 h',n:'Review cultures',x:'Tailor to organism and source; supportive care.'},
  {t:'Day 4–7',n:'Still febrile + neutropenic?',x:'Add <b>empiric antifungal</b>: echinocandin, voriconazole or liposomal amphotericin B (<i>Aspergillus</i>, <i>Candida</i>).'}];
 let i=0;
 const draw=()=>{b.innerHTML=`<div class="ntl">${S.map((s,k)=>`<button class="${k===i?'on':''} ${k<i?'done':''}" data-k="${k}"><em>${s.t}</em><i></i><b>${s.n}</b></button>`).join('')}</div><div class="vinfo">${S[i].x}</div>`;
  b.querySelectorAll('.ntl button').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw();});};
 draw();
};

/* ---- Rash: primary & secondary lesion morphology ---- */
V.morph=el=>{
 const b=frame(el,{t:'Lesions in cross-section',kind:'Interactive',hint:'Tap a term — feel it before you name it'});
 const L=[
  {n:'Macule',g:'p',x:'<b>Flat</b> colour change, &lt;1 cm (patch if larger). Can\'t feel it.',e:'Freckle, viral exanthem',d:(e)=>`<rect x="150" y="${e}" width="70" height="7" fill="#b5652c" opacity=".55"/>`},
  {n:'Papule',g:'p',x:'<b>Raised, palpable</b>, &lt;1 cm.',e:'Wart, lichen planus',d:e=>`<path d="M160 ${e} q25 -26 50 0z" fill="#e2a08a"/>`},
  {n:'Plaque',g:'p',x:'Raised, <b>&gt;1 cm, flat-topped</b> (broad).',e:'Psoriasis',d:e=>`<path d="M110 ${e} q6 -14 18 -14 h114 q12 0 18 14z" fill="#e59a8e"/><path d="M128 ${e-14}h114" stroke="#f5f2ea" stroke-width="5" stroke-dasharray="6 3"/>`},
  {n:'Nodule',g:'p',x:'Solid, <b>deep</b> into dermis/subcutis.',e:'Dermatofibroma, lipoma',d:e=>`<ellipse cx="185" cy="${e+30}" rx="40" ry="32" fill="#d99a7a"/><path d="M150 ${e} q35 -14 70 0" fill="#e2a08a"/>`},
  {n:'Vesicle',g:'p',x:'<b>Clear fluid</b> blister, &lt;1 cm.',e:'HSV, contact dermatitis',d:e=>`<path d="M165 ${e} q20 -30 40 0z" fill="#dff0fb" stroke="#9cc7e3" stroke-width="2"/>`},
  {n:'Bulla',g:'p',x:'Fluid blister <b>&gt;1 cm</b>.',e:'Bullous pemphigoid, burns',d:e=>`<path d="M125 ${e} q60 -52 120 0z" fill="#dff0fb" stroke="#9cc7e3" stroke-width="2"/>`},
  {n:'Pustule',g:'p',x:'Superficial <b>pus</b>-filled lesion.',e:'Folliculitis, acne',d:e=>`<path d="M165 ${e} q20 -30 40 0z" fill="#f6e7a6" stroke="#d4b54a" stroke-width="2"/>`},
  {n:'Wheal',g:'p',x:'Edematous, itchy, <b>each lasts &lt;24 h</b>.',e:'Urticaria',d:e=>`<path d="M120 ${e} q65 -30 130 0z" fill="#f5c8c8" opacity=".9"/><path d="M120 ${e} q65 -30 130 0" fill="none" stroke="#e58a8a" stroke-width="3" stroke-dasharray="4 4"/>`},
  {n:'Scale',g:'s',x:'Heaped dry stratum corneum.',e:'Psoriasis, seb derm',d:e=>`${[0,1,2,3,4].map(k=>`<path d="M${140+k*18} ${e} l14 -8 l4 8z" fill="#f2efe6" stroke="#c9c2ad"/>`).join('')}`},
  {n:'Crust',g:'s',x:'Dried serum/blood/pus.',e:'Impetigo (honey-coloured)',d:e=>`<path d="M150 ${e} q35 -14 70 0z" fill="#d9a441" stroke="#b07f22"/>`},
  {n:'Erosion',g:'s',x:'<b>Partial epidermal loss</b> → heals <b>without scar</b>.',e:'Ruptured vesicle',d:e=>`<rect x="160" y="${e}" width="50" height="10" fill="#f8d0c8"/>`},
  {n:'Ulcer',g:'s',x:'Loss <b>into the dermis</b> → may <b>scar</b>.',e:'Venous/pressure ulcer',d:e=>`<path d="M150 ${e} L162 ${e+42} H208 L220 ${e}z" fill="#e88a8a"/>`},
  {n:'Lichenification',g:'s',x:'Thickened skin with exaggerated markings from chronic rubbing.',e:'Chronic eczema',d:e=>`<rect x="120" y="${e-8}" width="130" height="10" fill="#c99a82"/>${[0,1,2,3,4,5].map(k=>`<path d="M${126+k*21} ${e-8} l10 10" stroke="#8a5a4a" stroke-width="2"/>`).join('')}`}];
 let i=0;
 const draw=()=>{const l=L[i],ep=60;
  let g=`<svg viewBox="0 0 370 150" class="vz"><rect x="0" y="${ep}" width="370" height="16" fill="#f0c6aa"/>${T(6,ep+12,'epidermis',{s:10,c:'#8a5a4a'})}<rect x="0" y="${ep+16}" width="370" height="48" fill="#f6dccb"/>${T(6,ep+44,'dermis',{s:10,c:'#8a5a4a'})}<rect x="0" y="${ep+64}" width="370" height="26" fill="#fbecc6"/>${T(6,ep+82,'subcutis',{s:10,c:'#9a7a3a'})}`;
  if(l.n==='Erosion'||l.n==='Ulcer'){g+=`<rect x="150" y="${ep}" width="70" height="${l.n==='Ulcer'?44:9}" fill="#f6dccb"/>`;}
  g+=l.d(ep)+'</svg>';
  b.innerHTML=`<div class="mphl">${g}<div><div class="small">Primary</div><div class="pills sm">${L.map((x,k)=>x.g==='p'?`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`:'').join('')}</div><div class="small">Secondary</div><div class="pills sm">${L.map((x,k)=>x.g==='s'?`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`:'').join('')}</div></div></div><div class="vinfo"><b>${l.n}</b> — ${l.x} <span class="small">e.g. ${l.e}</span></div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Rash configurations ---- */
V.config=el=>{
 const b=frame(el,{t:'Arrangement patterns',kind:'Static'});
 const C=[
  ['Linear','Poison ivy',`${[0,1,2,3,4,5].map(k=>`<circle cx="${14+k*10}" cy="${52-k*7}" r="4"/>`).join('')}`],
  ['Annular','Tinea corporis',`<circle cx="40" cy="34" r="22" fill="none" stroke-width="6"/>`],
  ['Grouped','Herpes simplex',`${[[34,30],[44,28],[40,38],[30,40],[48,38],[38,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#dff0fb" stroke-width="2"/>`).join('')}`],
  ['Zosteriform','Herpes zoster',`<path d="M4 60 Q40 20 76 10" fill="none" stroke-width="16" stroke-opacity=".18"/>${[[12,52],[24,42],[36,34],[50,26],[64,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#dff0fb" stroke-width="2"/>`).join('')}`],
  ['Target','Erythema multiforme',`<circle cx="40" cy="34" r="22" fill-opacity=".25"/><circle cx="40" cy="34" r="14" fill="var(--panel)"/><circle cx="40" cy="34" r="7"/>`],
  ['Serpiginous','Larva migrans',`<path d="M8 50 q12 -30 24 0 t24 0 t20 -20" fill="none" stroke-width="5"/>`],
  ['Reticulated','Livedo reticularis',`<path d="M10 20 q15 10 30 0 t30 0 M10 40 q15 10 30 0 t30 0 M20 10 q10 15 0 30 t0 30 M50 10 q10 15 0 30 t0 30" fill="none" stroke-width="3"/>`],
  ['Nummular','Nummular dermatitis',`<circle cx="26" cy="30" r="12"/><circle cx="56" cy="42" r="10"/>`]];
 b.innerHTML=`<div class="cfg">${C.map(([n,e,s])=>`<div><svg viewBox="0 0 80 68" fill="#d35d6e" stroke="#d35d6e">${s}</svg><b>${n}</b><span>${e}</span></div>`).join('')}</div>`;
};

/* ================= WEEK 15 ================= */

/* ---- Gell & Coombs ---- */
V.gell=el=>{
 const b=frame(el,{t:'Hypersensitivity types I–IV',kind:'Animated',hint:'Tap a type'});
 const S=[
  {n:'I · IgE',tm:'Minutes',x:'Allergen <b>cross-links IgE</b> on mast cells → degranulation (histamine) → hives, wheeze, hypotension. <b>Anaphylaxis</b>, allergic rhinitis, immediate food/drug/venom allergy.',
   s:`<circle cx="200" cy="110" r="56" fill="#f2d9a6" stroke="#c99a3c" stroke-width="3"/>${T(200,182,'mast cell',{a:'middle',s:11,c:'var(--mute)'})}
   ${[[160,62,-40],[200,50,0],[240,62,40]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M0 8 L0 -6 M0 -6 l-7 -9 M0 -6 l7 -9" stroke="var(--vio)" stroke-width="3.5" fill="none"/></g>`).join('')}
   <g class="allg"><polygon points="200,18 210,26 206,38 194,38 190,26" fill="var(--saf)"/></g>
   <g class="gran">${Array.from({length:12},(_,k)=>{const a=k/12*6.283;return `<circle cx="${200+40*Math.cos(a)}" cy="${110+40*Math.sin(a)}" r="5" fill="#a0522d" style="--dx:${Math.cos(a)*55}px;--dy:${Math.sin(a)*55}px"/>`;}).join('')}</g>
   ${T(320,108,'histamine,',{s:12,c:'var(--ink)'})}${T(320,124,'tryptase…',{s:12,c:'var(--ink)'})}`},
  {n:'II · Cytotoxic',tm:'Hours–days',x:'<b>IgG/IgM bind antigen on a cell</b> → complement (MAC) lyses it. Drug-induced <b>hemolytic anemia</b>, thrombocytopenia, interstitial nephritis.',
   s:`<g class="lyse"><ellipse cx="200" cy="110" rx="58" ry="40" fill="#e05252"/><ellipse cx="200" cy="110" rx="30" ry="18" fill="#c43c3c"/></g>${T(200,176,'red cell + drug antigen',{a:'middle',s:11,c:'var(--mute)'})}
   ${[[150,70,-35],[250,70,35],[200,62,0]].map(([x,y,r])=>`<g transform="translate(${x},${y}) rotate(${r})"><path d="M0 8 L0 -10 M0 -10 l-8 -10 M0 -10 l8 -10" stroke="var(--vio)" stroke-width="4" fill="none"/></g>`).join('')}
   <g class="mac"><circle cx="270" cy="120" r="10" fill="none" stroke="var(--iod)" stroke-width="4"/>${T(286,124,'MAC',{s:12,w:800,c:'var(--iod)'})}</g>`},
  {n:'III · Immune complex',tm:'1–3 weeks',x:'<b>Antigen–antibody complexes</b> circulate and <b>deposit in vessel walls</b>, joints, kidneys → complement + neutrophils. <b>Serum sickness(-like) reaction</b>, drug fever, vasculitis.',
   s:`<rect x="40" y="120" width="320" height="16" fill="#e7a6a6"/><rect x="40" y="60" width="320" height="60" fill="#fbe3e3"/>${T(200,154,'vessel wall',{a:'middle',s:11,c:'var(--mute)'})}
   <g class="ic">${[0,1,2,3].map(k=>`<g style="--d:${k*.5}s"><circle cx="${70+k*80}" cy="84" r="6" fill="var(--saf)"/><path d="M${64+k*80} 84 l-8 -6 M${76+k*80} 84 l8 -6 M${70+k*80} 90 l0 8" stroke="var(--vio)" stroke-width="3"/></g>`).join('')}</g>`},
  {n:'IV · T cell',tm:'48–72 h+',x:'<b>T cells</b> recognise antigen and release cytokines/kill cells — <b>delayed</b>. Contact dermatitis, morbilliform eruptions, <b>SJS/TEN</b>.',
   s:`<circle cx="130" cy="110" r="34" fill="#cfe1f7" stroke="#2f6fdc" stroke-width="3"/>${T(130,114,'T cell',{a:'middle',s:12,w:700,c:'#2f6fdc'})}
   <g class="cyto">${[0,1,2,3,4].map(k=>`<circle cx="175" cy="${96+k*7}" r="3.5" fill="#2f6fdc" style="--d:${k*.2}s"/>`).join('')}</g>
   <rect x="240" y="70" width="110" height="80" rx="8" fill="#f0c6aa" class="tgtc"/>${T(295,114,'skin cells',{a:'middle',s:12,c:'#8a5a4a'})}`}];
 let i=0;
 const draw=()=>{const s=S[i];
  b.innerHTML=`<div class="pills">${S.map((x,k)=>`<button class="pill ${k===i?'on':''}" data-i="${k}">${x.n}</button>`).join('')}</div><svg viewBox="0 0 400 190" class="vz gl t${i}">${s.s}${T(392,18,'onset: '+s.tm,{a:'end',s:12,w:800,c:'var(--saf)'})}</svg><div class="vinfo"><b>Type ${s.n}</b> — ${s.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- Anaphylaxis: clock + epinephrine dose ---- */
V.epi=el=>{
 const b=frame(el,{t:'Anaphylaxis: why seconds matter, and the dose',kind:'Interactive',hint:'Set the weight'});
 let w=20;
 b.innerHTML=`<div class="epw"><div><div class="small" style="margin-bottom:4px">Mean time to cardiac arrest</div>${[['Iatrogenic (IV drug)',5],['Insect sting',15],['Food',30]].map(([n,m])=>`<div class="hb"><span>${n}</span><div><i style="--w:${m/30*100}%"></i></div><b>${m} min</b></div>`).join('')}<div class="small" style="margin-top:6px">Only <b>14%</b> of fatal cases got epinephrine before arrest.</div></div>
 <div class="epc"><label class="small">Weight: <b id="ew">${w} kg</b></label><input type="range" min="5" max="100" value="${w}" class="rng2" aria-label="Weight"><div id="eo"></div></div></div>`;
 const eo=b.querySelector('#eo'),ew=b.querySelector('#ew');
 const draw=()=>{const d=Math.min(0.5,0.01*w),pen=w<25?'EpiPen Jr 0.15 mg':'EpiPen 0.3 mg';ew.textContent=w+' kg';
  eo.innerHTML=`<div class="dose"><b>${d.toFixed(2)} mg</b><span>= ${d.toFixed(2)} mL of 1 mg/mL (1:1000) IM</span></div><div class="small">0.01 mg/kg, max 0.5 mg · <b>mid-outer thigh</b> · repeat every 5–15 min</div><div class="pen"><svg viewBox="0 0 120 24"><rect x="2" y="5" width="96" height="14" rx="7" fill="${w<25?'#2e8b57':'#f2c230'}"/><rect x="98" y="7" width="18" height="10" rx="3" fill="#f07a2a"/></svg><b>${pen}</b></div><div class="small">Auto-injector: Jr up to 30 kg — switch to 0.3 mg at ~25 kg.</div>`;};
 b.querySelector('.rng2').oninput=e=>{w=+e.target.value;draw();};
 draw();
};

/* ---- Pollen calendar ---- */
V.pollen=el=>{
 const b=frame(el,{t:'Allergen calendar (Ontario)',kind:'Static',hint:'This month is outlined'});
 const M=['J','F','M','A','M','J','J','A','S','O','N','D'],cur=new Date().getMonth();
 const R=[['Trees',[3,4],'#3f8f4f'],['Grass',[4,5],'#8bbf3a'],['Ragweed',[7,8],'#d9a441'],['Mould',[3,9],'#8a7a5a'],['Dust mite, pets',[0,11],'var(--vio)']];
 b.innerHTML=`<div class="pc"><span></span>${M.map((m,k)=>`<b class="${k===cur?'cur':''}">${m}</b>`).join('')}${R.map(([n,[a,z],c])=>`<span class="pn2">${n}</span>${M.map((m,k)=>`<i class="${k===cur?'cur':''}">${k>=a&&k<=z?`<u style="background:${c};--d:${k*40}ms"></u>`:''}</i>`).join('')}`).join('')}</div><div class="vinfo">Seasonal symptoms → think pollen: <b>trees Apr–May, grass May–Jun, ragweed Aug–Sep</b>. Year-round → dust mite, pets (mould spring–fall).</div>`;
};

/* ---- Dual-antigen hypothesis ---- */
V.dual=el=>{
 const b=frame(el,{t:'Dual-antigen hypothesis',kind:'Interactive',hint:'Compare the two infants'});
 let m=0;
 const draw=()=>{const early=m===0;
  let g=`<svg viewBox="0 0 480 200" class="vz"><defs><marker id="ar3" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--ink)"/></marker></defs>`;
  // skin panel
  g+=`<rect x="10" y="20" width="210" height="150" rx="12" fill="var(--panel)" stroke="var(--line)"/>`+T(115,40,'SKIN route',{a:'middle',s:13,w:800,c:'var(--saf)'});
  g+=`<rect x="24" y="90" width="182" height="14" fill="#f0c6aa"/>`;for(let k=0;k<9;k++)g+=`<rect x="${26+k*20}" y="90" width="${early?18:k%3===1?6:18}" height="14" fill="${early?'#e9b59a':'#e9b59a'}"/>`;
  g+=T(115,124,early?'intact barrier':'eczema: broken barrier',{a:'middle',s:11,c:'var(--mute)'});
  if(!early){g+=`<g class="drift">${[0,1,2].map(k=>`<polygon points="${60+k*44},62 ${68+k*44},68 ${64+k*44},78 ${56+k*44},78 ${52+k*44},68" fill="#c99a3c" style="animation-delay:${k*.4}s"/>`).join('')}</g>`+T(115,156,'→ SENSITISATION (IgE)',{a:'middle',s:13,w:800,c:'var(--bad)'});}
  else g+=T(115,156,'little exposure',{a:'middle',s:12,c:'var(--mute)'});
  // gut panel
  g+=`<rect x="260" y="20" width="210" height="150" rx="12" fill="var(--panel)" stroke="var(--line)"/>`+T(365,40,'GUT route',{a:'middle',s:13,w:800,c:'var(--ok)'});
  g+=`<path d="M290 58 q26 22 0 40 q-18 16 18 22 q40 4 60 -16 q20 -20 60 -8" fill="none" stroke="#e7a6a6" stroke-width="14" stroke-linecap="round"/>`;
  if(early)g+=`<g class="drift2">${[0,1,2].map(k=>`<polygon points="${292},${60+k*0} ${300},${66} ${296},${76} ${288},${76} ${284},${66}" fill="#c99a3c" style="animation-delay:${k*.6}s"/>`).join('')}</g>`+T(365,158,'→ TOLERANCE (Tregs)',{a:'middle',s:13,w:800,c:'var(--ok)'});
  else g+=T(365,156,'allergen avoided → no tolerance',{a:'middle',s:12,c:'var(--mute)'});
  g+=T(240,192,early?'Early oral introduction (4–6 mo), skin intact':'Delayed introduction + eczema',{a:'middle',s:12,w:700,c:'var(--ink)'});
  g+='</svg>';
  b.innerHTML=pills(['Early eating (LEAP)','Delayed + eczema'],m)+g+`<div class="vinfo">${early?'Eating the allergen early trains the gut immune system toward <b>tolerance</b> → LEAP: early peanut in high-risk infants ↓ peanut allergy.':'Allergen proteins meet the immune system through <b>inflamed skin</b> first → <b>sensitisation</b>. Avoid rubbing food proteins on skin; don\'t delay introduction.'}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{m=+p.dataset.i;draw();});};
 draw();
};

/* ---- Pre/post-test probability ---- */
V.lr=el=>{
 const b=frame(el,{t:'A test can\'t overrule the history',kind:'Interactive',hint:'Set the pre-test probability'});
 let pre=95,pos=false;const sn=.85,sp=.63,lp=sn/(1-sp),ln=(1-sn)/sp;
 b.innerHTML=`<div class="lrw"><label class="small">Pre-test probability (history): <b id="lp">${pre}%</b></label><input type="range" min="1" max="99" value="${pre}" class="rng2" aria-label="Pre-test probability">${pills(['Skin test NEGATIVE','Skin test POSITIVE'],0)}<div id="lo"></div></div>`;
 const lo=b.querySelector('#lo');
 const draw=()=>{const lr=pos?lp:ln,o=pre/100/(1-pre/100)*lr,post=o/(1+o)*100;b.querySelector('#lp').textContent=pre+'%';
  lo.innerHTML=`<div class="prb"><span>Pre-test</span><div><i style="width:${pre}%;background:var(--sla)"></i></div><b>${pre}%</b></div><div class="prb"><span>× LR ${lr.toFixed(2)}</span><div></div><b></b></div><div class="prb"><span>Post-test</span><div><i style="width:${post}%;background:${post>50?'var(--bad)':'var(--ok)'}"></i></div><b>${post.toFixed(0)}%</b></div><div class="vinfo">${pre>=80&&!pos?`Convincing history + negative test → still <b>${post.toFixed(0)}% likely allergic</b>. Don't reassure — do more testing (serum IgE) and consider other triggers.`:pre<=20&&pos?`Weak history + positive test → only <b>${post.toFixed(0)}%</b>. Positive tests without a story are often <b>sensitisation, not allergy</b>.`:`Post-test probability <b>${post.toFixed(0)}%</b>. Try a strong history with a negative test.`}<div class="small">Uses the lecture's milk example: Sn 85%, Sp 63% (LR+ ${lp.toFixed(1)}, LR− ${ln.toFixed(2)}). Concept only — calculations aren't examined.</div></div>`;};
 b.querySelector('.rng2').oninput=e=>{pre=+e.target.value;draw();};
 b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{pos=p.dataset.i==='1';setPills(b,+p.dataset.i);draw();});
 draw();
};

/* ---- Skin prick test reading ---- */
V.spt=el=>{
 const b=frame(el,{t:'Reading a skin prick test',kind:'Interactive',hint:'Tap each site'});
 const S=[{n:'Histamine (+ control)',w:6,f:16,r:'Positive control must react — proves the skin can respond (no antihistamine on board).'},{n:'Saline (− control)',w:0,f:0,r:'Negative control: baseline for comparison (dermatographism check).'},{n:'Cat',w:5,f:12,r:'Wheal 5 mm − 0 mm control = <b>5 mm ≥ 3 mm → POSITIVE</b> (sensitised; correlate with history).'},{n:'Dust mite',w:2,f:4,r:'2 mm − 0 = <b>2 mm &lt; 3 mm → negative</b>.'}];
 let i=2;
 const draw=()=>{let g=`<svg viewBox="0 0 480 150" class="vz"><path d="M10 40 Q240 10 470 40 L470 120 Q240 146 10 120Z" fill="#f0c6aa"/>`;
  S.forEach((s,k)=>{const x=80+k*110,y=78,sc=4.2;g+=`<g class="spt" data-k="${k}" style="cursor:pointer">${s.f?`<circle cx="${x}" cy="${y}" r="${s.f*sc/2}" fill="#e88a8a" opacity=".45"/>`:''}${s.w?`<circle cx="${x}" cy="${y}" r="${s.w*sc/2}" fill="#f7d9cf" stroke="#e8a090" stroke-width="2"/>`:`<circle cx="${x}" cy="${y}" r="2" fill="#a0522d"/>`}${k===i?`<rect x="${x-34}" y="${y-34}" width="68" height="68" rx="8" fill="none" stroke="var(--vio)" stroke-width="2.5" stroke-dasharray="5 4"/>`:''}${T(x,138,s.n.split(' ')[0],{a:'middle',s:11,w:700,c:'#6a3a2a'})}</g>`;});
  g+='</svg>';
  b.innerHTML=g+`<div class="vinfo"><b>${S[i].n}</b> — wheal ${S[i].w} mm. ${S[i].r}</div><div class="small">Positive = wheal ≥3 mm larger than the negative control. Flare (red halo) isn't measured.</div>`;
  b.querySelectorAll('.spt').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw();});};
 draw();
};

/* ---- Central tolerance ---- */
V.central=el=>{
 const b=frame(el,{t:'Central tolerance: affinity decides fate',kind:'Static'});
 b.innerHTML=`<div class="aff"><div class="afb"><i style="left:0;width:40%;background:var(--ok)"></i><i style="left:40%;width:30%;background:var(--iod)"></i><i style="left:70%;width:30%;background:var(--bad)"></i></div><div class="afl"><span>No / low self-affinity<br><b>→ exits to periphery</b></span><span>Low-affinity self-reactive<br><b>→ escapes; held by peripheral tolerance</b></span><span>High self-affinity<br><b>→ deleted (apoptosis)</b></span></div><div class="afa">affinity for self-antigen →</div></div><div class="vinfo">T cells are tested in the <b>thymus</b>, B cells in the <b>bone marrow</b>. Escaped low-affinity cells are why <b>peripheral tolerance</b> (anergy, deletion, Tregs) is needed.</div>`;
};

/* ---- Two-signal T-cell activation ---- */
V.signal=el=>{
 const b=frame(el,{t:'Two signals to activate a T cell',kind:'Interactive',hint:'Try each scenario'});
 const S=[{n:'Signal 1 + 2',s1:1,s2:1,ct:0,o:'ACTIVATION',c:'var(--ok)',x:'TCR binds peptide–MHC (<b>signal 1</b>) and CD28 binds B7/CD80/86 (<b>signal 2</b>) → proliferation and cytokines.'},
  {n:'Signal 1 only',s1:1,s2:0,ct:0,o:'ANERGY',c:'var(--iod)',x:'Antigen seen <b>without co-stimulation</b> → the T cell becomes unresponsive (anergy). A key <b>peripheral tolerance</b> mechanism.'},
  {n:'CTLA-4 engaged',s1:1,s2:0,ct:1,o:'ANERGY',c:'var(--iod)',x:'<b>CTLA-4 (CD152)</b> binds B7 more strongly than CD28 → blocks signal 2 → anergy. If CD28 signalling outweighs CTLA-4 → loss of tolerance (MS, RA, T1D, IBD).'}];
 let i=0;
 const draw=()=>{const s=S[i];
  let g=`<svg viewBox="0 0 480 200" class="vz"><path d="M10 10 h150 q20 90 0 180 h-150z" fill="var(--iod-bg)" stroke="var(--iod)" stroke-width="2"/>${T(24,30,'APC',{s:14,w:800,c:'var(--iod)'})}
  <path d="M470 10 h-150 q-20 90 0 180 h150z" fill="#dbe8fb" stroke="#2f6fdc" stroke-width="2"/>${T(456,30,'T cell',{a:'end',s:14,w:800,c:'#2f6fdc'})}
  <rect x="160" y="52" width="56" height="26" rx="6" fill="var(--iod)"/>${T(188,70,'MHC',{a:'middle',s:12,w:700,c:'#fff'})}<circle cx="226" cy="65" r="8" fill="var(--saf)"/>
  <rect x="244" y="52" width="76" height="26" rx="6" fill="#2f6fdc"/>${T(282,70,'TCR',{a:'middle',s:12,w:700,c:'#fff'})}
  ${T(240,44,'Signal 1',{a:'middle',s:12,w:800,c:s.s1?'var(--ok)':'var(--mute)'})}
  <rect x="160" y="128" width="56" height="26" rx="6" fill="var(--iod)"/>${T(188,146,'B7',{a:'middle',s:12,w:700,c:'#fff'})}
  ${s.ct?`<rect x="244" y="128" width="76" height="26" rx="6" fill="var(--bad)" class="slide"/>${T(282,146,'CTLA-4',{a:'middle',s:12,w:700,c:'#fff'})}<rect x="330" y="160" width="60" height="22" rx="6" fill="#2f6fdc" opacity=".35"/>${T(360,176,'CD28',{a:'middle',s:11,c:'#fff'})}`:`<rect x="${s.s2?244:300}" y="128" width="76" height="26" rx="6" fill="#2f6fdc" opacity="${s.s2?1:.35}" class="tr"/>${T(s.s2?282:338,146,'CD28',{a:'middle',s:12,w:700,c:'#fff'})}`}
  ${T(240,120,'Signal 2',{a:'middle',s:12,w:800,c:s.s2?'var(--ok)':'var(--bad)'})}
  ${s.s2?'<path d="M216 141 h28" stroke="var(--ok)" stroke-width="4" class="pulse2"/>':''}<path d="M216 65 h28" stroke="var(--ok)" stroke-width="4" class="pulse2"/>
  <rect x="340" y="88" width="120" height="30" rx="15" fill="${s.c}"/>${T(400,108,s.o,{a:'middle',s:13,w:800,c:'#fff'})}</svg>`;
  b.innerHTML=pills(S.map(x=>x.n),i)+g+`<div class="vinfo">${s.x}</div>`;
  b.querySelectorAll('.pill').forEach(p=>p.onclick=()=>{i=+p.dataset.i;draw();});};
 draw();
};

/* ---- HLA associations ---- */
V.hla=el=>{
 const b=frame(el,{t:'HLA associations: relative risk',kind:'Animated'});
 const R=[['Ankylosing spondylitis','B27',90,'0.3 (M>F)'],['Type 1 diabetes','DR3/DR4',25,'~1'],['Lupus (SLE)','DR3',15,'10–20'],['Multiple sclerosis','DR2',5,'10'],['Graves\'','DR3',4.5,'4–5'],['Rheumatoid arthritis','DRB1',4,'3'],['Myasthenia gravis','DR3',2.5,'~1']];
 const lg=v=>Math.log10(v)/Math.log10(100)*100;
 b.innerHTML=`<div class="hl"><div class="hh"><span>Disease</span><span>HLA</span><span>Relative risk (log scale)</span><span>F:M</span></div>${R.map(([d,h,r,f],k)=>`<div class="hr"><span>${d}</span><b>${h}</b><div><i style="--w:${lg(r)}%;--d:${k*80}ms"></i><em>${r}×</em></div><span class="${f.includes('M>F')?'mf':''}">${f}</span></div>`).join('')}</div><div class="vinfo">Strongest single link: <b>HLA-B27 → ankylosing spondylitis (90×)</b>, the one that's <b>male-predominant</b>. Most autoimmune disease links to <b>class II</b> (DR) and is <b>female-predominant</b> — SLE most of all.</div>`;
};

/* ---- AEFI timeline ---- */
V.aefi=el=>{
 const b=frame(el,{t:'When does it happen after the vaccine?',kind:'Interactive',hint:'Timing is the clue'});
 const E=[
  {t:'Seconds–minutes',e:'Vasovagal syncope',v:'Any (teens)',c:'var(--sla)',x:'Pale, clammy, <b>bradycardia</b>, recovers lying flat.'},
  {t:'Minutes (<1 h)',e:'Anaphylaxis',v:'Any',c:'var(--bad)',x:'Hives, wheeze, throat symptoms, hypotension → <b>IM epinephrine</b>.'},
  {t:'1–2 days',e:'Local + mild systemic',v:'Influenza, COVID-19',c:'var(--ok)',x:'Sore arm, fatigue, headache, myalgia, low fever → reassure.'},
  {t:'Days (≤2 wk after dose 2)',e:'Myocarditis/pericarditis',v:'COVID-19 mRNA',c:'var(--bad)',x:'Chest pain, dyspnea, palpitations; young males → cardiac work-up; hold further doses.'},
  {t:'≤1 week',e:'Intussusception',v:'Rotavirus (infant)',c:'var(--bad)',x:'Episodic severe abdominal pain, vomiting, bloody stool → urgent assessment.'},
  {t:'~1 week',e:'Fever ± rash',v:'MMR / MMRV',c:'var(--iod)',x:'Expected live-vaccine response.'},
  {t:'7–10 days',e:'Febrile seizure',v:'MMRV dose 1',c:'var(--iod)',x:'Small ↑ risk in young children → assess, then consider reporting.'}];
 let i=1;
 const draw=()=>{b.innerHTML=`<div class="vt">${E.map((e,k)=>`<button class="${k===i?'on':''}" data-k="${k}" style="--c:${e.c}"><em>${e.t}</em><i></i><b>${e.e}</b><span>${e.v}</span></button>`).join('')}</div><div class="vinfo"><b>${E[i].e}</b> (${E[i].v}, ${E[i].t}) — ${E[i].x} <span class="small">Red = urgent.</span></div>`;
  b.querySelectorAll('.vt button').forEach(x=>x.onclick=()=>{i=+x.dataset.k;draw();});};
 draw();
};

/* ---- Venom reaction ladder ---- */
V.venom=el=>{
 const b=frame(el,{t:'Sting reactions: risk of a systemic reaction next time',kind:'Static'});
 const R=[['Normal local','pain, redness at site',0,15,'Reassure'],['Large local','>10 cm, contiguous, 1–2 d',5,10,'Reassure (± epi)'],['Systemic cutaneous','hives/flush away from sting',1,20,'Epi auto-injector; VIT optional'],['Systemic extracutaneous','airway, BP, GI, arrhythmia',30,75,'Epinephrine + VIT']];
 b.innerHTML=`<div class="vl">${R.map(([n,d,a,z,act],k)=>`<div class="vr"><div><b>${n}</b><span>${d}</span></div><div class="vrb"><i style="left:${a}%;width:${z-a}%;--d:${k*120}ms"></i></div><em>${a}–${z}%</em><strong class="${k===3?'hot':''}">${act}</strong></div>`).join('')}<div class="vax"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div></div><div class="vinfo">Venom immunotherapy cuts the systemic-reaction risk to <b>&lt;5%</b> — offered for <b>moderate–severe systemic (extracutaneous)</b> reactions. Risk factors for severe reactions: β-blockers, ACE inhibitors, elderly, mast cell disorder.</div>`;
};

/* ---- Hesitancy spectrum ---- */
V.hes=el=>{
 const b=frame(el,{t:'The vaccine hesitancy spectrum',kind:'Static'});
 b.innerHTML=`<div class="hsb"><i style="width:78%;background:var(--ok)"><span>Accept all (~78%)</span></i><i style="width:19%;background:var(--iod)"><span>Hesitant 19%</span></i><i style="width:3%;background:var(--bad)" title="Refuse 3%"></i></div><div class="hsl"><span>accept</span><span>delay / select / unsure</span><span>refuse 3%</span></div><div class="vinfo">Most hesitant parents are <b>persuadable</b> — they showed up. Your job: listen first, answer honestly, check understanding.</div>`;
};

const VM = {
'w13-class':{'Gram-positive vs Gram-negative':['gram'],'Viral replication cycle (7 steps)':['viral']},
'w13-transmission':{'Modes of transmission':['spread']},
'w13-outbreak':{'Epidemic curves':['epicurve']},
'w13-interp':{'Blood cultures: pathogen or contaminant?':['bloodcx'],'Susceptibility: S, I, R':['mic']},
'w13-abx':{'Classes by target':['abx']},
'w13-afav':{'Antifungals: target, use, toxicity':['fungal']},
'w14-acute':{'Cardinal signs & why they happen':['extrav']},
'w14-chronic':{'Granulomas':['granuloma']},
'w14-thermo':{'The feedback loop':['thermo']},
'w14-sepsis':{'Definition & septic shock':['shock']},
'w14-immdef':{'Bug pattern → broken arm of immunity':['igg'],'HIV':['hiv']},
'w14-rash':{'Primary lesions':['morph'],'Arrangement & distribution':['config']},
'w15-allergy':{'Anaphylaxis: treat it':['epi'],'Food reactions & food allergy pathogenesis':['dual']},
'w15-testing':{'Likelihood ratios (concept, not calculation)':['lr'],'Skin testing':['spt']},
'w15-autoimm':{'Tolerance':['central','signal'],'Clinical autoimmunity: who gets it':['hla']},
'w15-aefi':{'Vaccine-specific effects & timing':['aefi']}};
GM_MED_REGISTER("fom-block-4", { BK, V: typeof V !== "undefined" ? V : {}, VM, mountViz: typeof mountViz === "function" ? mountViz : () => {}, stopAllViz: typeof stopAllViz === "function" ? stopAllViz : () => {} });
})();
