// VidhyaPath — questions.js
// Full bilingual question bank (English + Hindi)

const QB = {
  en: {
    'ml': [
      { q: 'What does the "M" in ML stand for?', opts: ['Manual', 'Machine', 'Model', 'Memory'], ans: 1 },
      { q: 'Which algorithm is used for classification?', opts: ['K-Means', 'Linear Regression', 'Decision Tree', 'PCA'], ans: 2 },
      { q: 'What is overfitting in ML?', opts: ['Model too simple', 'Model memorises training data', 'Model ignores features', 'Model crashes'], ans: 1 },
      { q: 'Which is a supervised learning task?', opts: ['Clustering', 'Spam detection', 'Dimensionality reduction', 'Topic modelling'], ans: 1 },
      { q: 'What is a training dataset?', opts: ['Data used to evaluate model', 'Data used to train model', 'Raw unprocessed data', 'Data for deployment'], ans: 1 },
    ],
    'dsa': [
      { q: 'Which data structure uses LIFO?', opts: ['Queue', 'Stack', 'Linked List', 'Tree'], ans: 1 },
      { q: 'What is the time complexity of binary search?', opts: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], ans: 2 },
      { q: 'What does BFS stand for?', opts: ['Binary First Search', 'Breadth First Search', 'Best First Search', 'Block First Search'], ans: 1 },
      { q: 'Which sorting algorithm has worst case O(n²)?', opts: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Counting Sort'], ans: 2 },
      { q: 'A linked list node contains?', opts: ['Only data', 'Only pointer', 'Data and pointer', 'Key and value'], ans: 2 },
    ],
    'networking': [
      { q: 'What does IP stand for?', opts: ['Internet Protocol', 'Internal Process', 'Interface Port', 'Input Protocol'], ans: 0 },
      { q: 'Which layer handles routing in OSI model?', opts: ['Transport', 'Data Link', 'Network', 'Application'], ans: 2 },
      { q: 'What port does HTTPS use?', opts: ['80', '21', '443', '25'], ans: 2 },
      { q: 'What is a firewall?', opts: ['Network cable', 'Security system', 'Router type', 'IP address'], ans: 1 },
      { q: 'DNS converts?', opts: ['IP to MAC', 'Domain to IP', 'IP to port', 'Port to protocol'], ans: 1 },
    ],
    'pentest': [
      { q: 'What is a vulnerability scan?', opts: ['Fixing bugs', 'Identifying security weaknesses', 'Encrypting data', 'Backing up files'], ans: 1 },
      { q: 'Which tool is used for port scanning?', opts: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit'], ans: 1 },
      { q: 'What is social engineering?', opts: ['Coding attack', 'Manipulating humans', 'Network attack', 'SQL attack'], ans: 1 },
      { q: 'XSS stands for?', opts: ['Extra Style Sheet', 'Cross Site Scripting', 'External System Script', 'XML Site Script'], ans: 1 },
      { q: 'What is a zero-day exploit?', opts: ['Old known bug', 'Unknown vulnerability', 'Test attack', 'DoS attack'], ans: 1 },
    ],
    'units-measurements': [
      { q: 'SI unit of electric current is?', opts: ['Volt', 'Ampere', 'Watt', 'Ohm'], ans: 1 },
      { q: 'Which instrument measures mass?', opts: ['Thermometer', 'Spring balance', 'Physical balance', 'Hydrometer'], ans: 2 },
      { q: 'Dimensional formula of velocity is?', opts: ['[M L T⁻¹]', '[L T⁻¹]', '[M L T⁻²]', '[L² T⁻¹]'], ans: 1 },
      { q: '1 Angstrom = ?', opts: ['10⁻⁶ m', '10⁻⁸ m', '10⁻¹⁰ m', '10⁻¹² m'], ans: 2 },
      { q: 'Least count of a vernier calliper is?', opts: ['0.1 mm', '0.01 mm', '1 mm', '0.001 mm'], ans: 1 },
    ],
    'laws-of-motion': [
      { q: "Newton's first law is also known as?", opts: ['Law of acceleration', 'Law of inertia', 'Law of action', 'Law of gravity'], ans: 1 },
      { q: 'Unit of force in SI system?', opts: ['Joule', 'Watt', 'Newton', 'Pascal'], ans: 2 },
      { q: 'Which law gives F = ma?', opts: ['First law', 'Second law', 'Third law', 'Law of gravitation'], ans: 1 },
      { q: 'Momentum = ?', opts: ['mass × velocity', 'force × time', 'mass × acceleration', 'energy / velocity'], ans: 0 },
      { q: 'Impulse is equal to?', opts: ['Change in momentum', 'Change in energy', 'Change in velocity', 'Change in force'], ans: 0 },
    ],
    'cell': [
      { q: 'Who discovered the cell?', opts: ['Darwin', 'Hooke', 'Pasteur', 'Mendel'], ans: 1 },
      { q: 'Powerhouse of the cell is?', opts: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'], ans: 2 },
      { q: 'Cell membrane is made of?', opts: ['Protein only', 'Lipid only', 'Lipid bilayer + protein', 'Carbohydrate'], ans: 2 },
      { q: 'Which organelle synthesises protein?', opts: ['Mitochondria', 'Lysosome', 'Ribosome', 'Vacuole'], ans: 2 },
      { q: 'Plant cells differ from animal cells by having?', opts: ['Mitochondria', 'Cell wall', 'Ribosome', 'Nucleus'], ans: 1 },
    ],
    'plant-kingdom': [
      { q: 'Bryophytes are also called?', opts: ['Tracheophytes', 'Amphibians of plant world', 'Gymnosperms', 'Pteridophytes'], ans: 1 },
      { q: 'Which group has vascular tissue but no seeds?', opts: ['Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms'], ans: 1 },
      { q: 'Algae belongs to which division?', opts: ['Bryophyta', 'Thallophyta', 'Pteridophyta', 'Spermatophyta'], ans: 1 },
      { q: 'Lichen is a symbiosis between?', opts: ['Algae+moss', 'Fungi+algae', 'Bacteria+fungi', 'Moss+fern'], ans: 1 },
      { q: 'Angiosperms are plants with?', opts: ['Naked seeds', 'Enclosed seeds', 'No seeds', 'Spores'], ans: 1 },
    ],
    'electrostatics': [
      { q: "Coulomb's law states force is?", opts: ['Directly proportional to distance', 'Inversely proportional to r²', 'Directly proportional to r', 'Independent of charge'], ans: 1 },
      { q: 'Unit of electric charge is?', opts: ['Ampere', 'Volt', 'Coulomb', 'Farad'], ans: 2 },
      { q: 'Electric field lines start from?', opts: ['Negative charge', 'Positive charge', 'Neutral point', 'Infinity'], ans: 1 },
      { q: 'Capacitance is stored in?', opts: ['Inductor', 'Resistor', 'Capacitor', 'Transistor'], ans: 2 },
      { q: 'Dielectric is a?', opts: ['Conductor', 'Semiconductor', 'Insulator', 'Superconductor'], ans: 2 },
    ],
    'ray-optics': [
      { q: "Snell's law relates?", opts: ['Mass and velocity', 'Angles of incidence and refraction', 'Force and acceleration', 'Charge and field'], ans: 1 },
      { q: 'A concave mirror forms a real image when object is?', opts: ['At F', 'Between F and P', 'Beyond C', 'Between F and C'], ans: 2 },
      { q: 'Total internal reflection occurs when angle > ?', opts: ['Brewster angle', 'Critical angle', 'Refraction angle', 'Incidence angle'], ans: 1 },
      { q: 'Power of a lens unit is?', opts: ['Metre', 'Dioptre', 'Candela', 'Lux'], ans: 1 },
      { q: 'A convex lens is also called?', opts: ['Diverging lens', 'Converging lens', 'Plane lens', 'Concave lens'], ans: 1 },
    ],
    'inheritance': [
      { q: 'Genetics was founded by?', opts: ['Darwin', 'Mendel', 'Watson', 'Morgan'], ans: 1 },
      { q: 'What is a genotype?', opts: ['Physical appearance', 'Genetic makeup', 'Chromosome number', 'Gene mutation'], ans: 1 },
      { q: 'Dominant allele is represented by?', opts: ['Lowercase letter', 'Uppercase letter', 'Number', 'Symbol'], ans: 1 },
      { q: 'Law of segregation states?', opts: ['Genes assort independently', 'Allele pairs separate during gamete formation', 'Genes never change', 'Mutations are random'], ans: 1 },
      { q: 'XY chromosome combination is?', opts: ['Female', 'Male', 'Both', 'Neither'], ans: 1 },
    ],
    'human-reproduction': [
      { q: 'Female reproductive organ producing eggs is?', opts: ['Uterus', 'Ovary', 'Fallopian tube', 'Cervix'], ans: 1 },
      { q: 'Fertilisation in humans occurs in?', opts: ['Uterus', 'Ovary', 'Fallopian tube', 'Vagina'], ans: 2 },
      { q: 'Gestation period in humans is approximately?', opts: ['6 months', '9 months', '12 months', '3 months'], ans: 1 },
      { q: 'Hormone responsible for puberty in males?', opts: ['Oestrogen', 'Progesterone', 'Testosterone', 'FSH'], ans: 2 },
      { q: 'Placenta connects?', opts: ['Mother and father', 'Foetus and mother', 'Two ovaries', 'Uterus and vagina'], ans: 1 },
    ],
    'life-processes': [
      { q: 'Which gas is released during photosynthesis?', opts: ['CO₂', 'N₂', 'O₂', 'H₂'], ans: 2 },
      { q: 'Digestion of fats occurs in?', opts: ['Stomach', 'Liver', 'Small intestine', 'Large intestine'], ans: 2 },
      { q: 'Haemoglobin carries?', opts: ['Glucose', 'Oxygen', 'Carbon dioxide', 'Enzymes'], ans: 1 },
      { q: 'Kidney filters?', opts: ['Blood', 'Lymph', 'Bile', 'Saliva'], ans: 0 },
      { q: 'Which is an autotroph?', opts: ['Lion', 'Mushroom', 'Grass', 'Human'], ans: 2 },
    ],
    'control-coordination': [
      { q: 'Neurons are cells of?', opts: ['Muscles', 'Nervous system', 'Blood', 'Bones'], ans: 1 },
      { q: 'Reflex arc is controlled by?', opts: ['Brain', 'Spinal cord', 'Kidney', 'Heart'], ans: 1 },
      { q: 'Insulin is secreted by?', opts: ['Thyroid', 'Adrenal gland', 'Pancreas', 'Pituitary'], ans: 2 },
      { q: 'Which is NOT a plant hormone?', opts: ['Auxin', 'Cytokinin', 'Gibberellin', 'Insulin'], ans: 3 },
      { q: 'Synapse is the gap between?', opts: ['Two muscles', 'Two neurons', 'Neuron and muscle', 'Blood and neuron'], ans: 1 },
    ],
    'reflection-refraction': [
      { q: "Angle of incidence equals angle of reflection — this is?", opts: ["Snell's law", 'Law of reflection', 'Refraction law', 'Dispersion'], ans: 1 },
      { q: 'A concave mirror has focal length?', opts: ['Negative', 'Positive', 'Zero', 'Infinite'], ans: 0 },
      { q: 'When light goes from glass to air, it bends?', opts: ['Towards normal', 'Away from normal', 'Does not bend', 'Reflects fully'], ans: 1 },
      { q: 'Refractive index = ?', opts: ['speed in medium / c', 'c / speed in medium', 'wavelength / frequency', 'frequency × wavelength'], ans: 1 },
      { q: 'Real image formed by a convex mirror?', opts: ['Always', 'Never', 'Sometimes', 'Only at infinity'], ans: 1 },
    ],
    'human-eye': [
      { q: 'The retina contains?', opts: ['Lens', 'Rods and cones', 'Cornea', 'Iris'], ans: 1 },
      { q: 'Myopia is corrected by?', opts: ['Convex lens', 'Concave lens', 'Bifocal lens', 'Cylindrical lens'], ans: 1 },
      { q: 'Rainbow is caused by?', opts: ['Reflection only', 'Refraction only', 'Dispersion of light', 'Absorption'], ans: 2 },
      { q: 'Power of accommodation means?', opts: ['Colour vision', 'Ability to change focal length', 'Night vision', 'Peripheral vision'], ans: 1 },
      { q: 'Scattering of light explains?', opts: ['Green colour of leaves', 'Blue colour of sky', 'Red colour of blood', 'Yellow colour of sun'], ans: 1 },
    ],
  },

  // ════════════════════════════════════════
  // HINDI QUESTION BANK (full translations)
  // ════════════════════════════════════════
  hi: {
    'ml': [
      { q: 'ML में "M" का क्या अर्थ है?', opts: ['Manual (मैन्युअल)', 'Machine (मशीन)', 'Model (मॉडल)', 'Memory (मेमोरी)'], ans: 1 },
      { q: 'वर्गीकरण (Classification) के लिए कौन सा एल्गोरिदम उपयोग होता है?', opts: ['K-Means', 'Linear Regression', 'Decision Tree', 'PCA'], ans: 2 },
      { q: 'ML में Overfitting क्या है?', opts: ['मॉडल बहुत सरल है', 'मॉडल training data याद कर लेता है', 'मॉडल features को नज़रअंदाज़ करता है', 'मॉडल crash हो जाता है'], ans: 1 },
      { q: 'Supervised learning का उदाहरण क्या है?', opts: ['Clustering', 'Spam detection', 'Dimensionality reduction', 'Topic modelling'], ans: 1 },
      { q: 'Training dataset क्या होता है?', opts: ['मॉडल evaluate करने का data', 'मॉडल train करने का data', 'Raw unprocessed data', 'Deploy करने का data'], ans: 1 },
    ],
    'dsa': [
      { q: 'कौन सी data structure LIFO (Last In First Out) उपयोग करती है?', opts: ['Queue', 'Stack', 'Linked List', 'Tree'], ans: 1 },
      { q: 'Binary search की time complexity क्या है?', opts: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], ans: 2 },
      { q: 'BFS का पूरा नाम क्या है?', opts: ['Binary First Search', 'Breadth First Search', 'Best First Search', 'Block First Search'], ans: 1 },
      { q: 'किस sorting algorithm का worst case O(n²) होता है?', opts: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Counting Sort'], ans: 2 },
      { q: 'Linked list के एक node में क्या होता है?', opts: ['केवल data', 'केवल pointer', 'Data और pointer दोनों', 'Key और value'], ans: 2 },
    ],
    'networking': [
      { q: 'IP का पूरा नाम क्या है?', opts: ['Internet Protocol', 'Internal Process', 'Interface Port', 'Input Protocol'], ans: 0 },
      { q: 'OSI model में routing किस layer पर होती है?', opts: ['Transport', 'Data Link', 'Network', 'Application'], ans: 2 },
      { q: 'HTTPS किस port का उपयोग करता है?', opts: ['80', '21', '443', '25'], ans: 2 },
      { q: 'Firewall क्या है?', opts: ['एक Network cable', 'एक Security system', 'एक Router का प्रकार', 'एक IP address'], ans: 1 },
      { q: 'DNS क्या convert करता है?', opts: ['IP को MAC में', 'Domain को IP में', 'IP को port में', 'Port को protocol में'], ans: 1 },
    ],
    'pentest': [
      { q: 'Vulnerability scan क्या है?', opts: ['Bugs ठीक करना', 'Security कमज़ोरियाँ ढूंढना', 'Data encrypt करना', 'Files backup करना'], ans: 1 },
      { q: 'Port scanning के लिए कौन सा tool उपयोग होता है?', opts: ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit'], ans: 1 },
      { q: 'Social engineering क्या है?', opts: ['Coding attack', 'मनुष्यों को manipulate करना', 'Network attack', 'SQL attack'], ans: 1 },
      { q: 'XSS का पूरा नाम क्या है?', opts: ['Extra Style Sheet', 'Cross Site Scripting', 'External System Script', 'XML Site Script'], ans: 1 },
      { q: 'Zero-day exploit क्या है?', opts: ['पुरानी जानी-मानी bug', 'अज्ञात vulnerability', 'Test attack', 'DoS attack'], ans: 1 },
    ],
    'units-measurements': [
      { q: 'विद्युत धारा (Electric Current) की SI इकाई क्या है?', opts: ['Volt', 'Ampere', 'Watt', 'Ohm'], ans: 1 },
      { q: 'द्रव्यमान (Mass) मापने का यंत्र कौन सा है?', opts: ['Thermometer', 'Spring balance', 'Physical balance', 'Hydrometer'], ans: 2 },
      { q: 'वेग (Velocity) का dimensional formula क्या है?', opts: ['[M L T⁻¹]', '[L T⁻¹]', '[M L T⁻²]', '[L² T⁻¹]'], ans: 1 },
      { q: '1 Angstrom किसके बराबर है?', opts: ['10⁻⁶ m', '10⁻⁸ m', '10⁻¹⁰ m', '10⁻¹² m'], ans: 2 },
      { q: 'Vernier calliper का least count क्या है?', opts: ['0.1 mm', '0.01 mm', '1 mm', '0.001 mm'], ans: 1 },
    ],
    'laws-of-motion': [
      { q: 'न्यूटन का पहला नियम किस नाम से जाना जाता है?', opts: ['त्वरण का नियम', 'जड़त्व का नियम', 'क्रिया का नियम', 'गुरुत्व का नियम'], ans: 1 },
      { q: 'SI system में बल (Force) की इकाई क्या है?', opts: ['Joule', 'Watt', 'Newton', 'Pascal'], ans: 2 },
      { q: 'F = ma किस नियम से मिलता है?', opts: ['पहला नियम', 'दूसरा नियम', 'तीसरा नियम', 'गुरुत्वाकर्षण का नियम'], ans: 1 },
      { q: 'संवेग (Momentum) = ?', opts: ['द्रव्यमान × वेग', 'बल × समय', 'द्रव्यमान × त्वरण', 'ऊर्जा / वेग'], ans: 0 },
      { q: 'आवेग (Impulse) किसके बराबर होता है?', opts: ['संवेग में परिवर्तन', 'ऊर्जा में परिवर्तन', 'वेग में परिवर्तन', 'बल में परिवर्तन'], ans: 0 },
    ],
    'cell': [
      { q: 'कोशिका (Cell) की खोज किसने की?', opts: ['Darwin', 'Hooke', 'Pasteur', 'Mendel'], ans: 1 },
      { q: 'कोशिका का "पावरहाउस" किसे कहते हैं?', opts: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi body'], ans: 2 },
      { q: 'कोशिका झिल्ली (Cell membrane) किससे बनी होती है?', opts: ['केवल Protein', 'केवल Lipid', 'Lipid bilayer + Protein', 'Carbohydrate'], ans: 2 },
      { q: 'प्रोटीन का संश्लेषण (Synthesis) कौन सा अंगक करता है?', opts: ['Mitochondria', 'Lysosome', 'Ribosome', 'Vacuole'], ans: 2 },
      { q: 'पादप कोशिका (Plant cell) में जंतु कोशिका से अलग क्या होता है?', opts: ['Mitochondria', 'Cell wall', 'Ribosome', 'Nucleus'], ans: 1 },
    ],
    'plant-kingdom': [
      { q: 'ब्रायोफाइट्स (Bryophytes) को और किस नाम से जाना जाता है?', opts: ['Tracheophytes', 'पादप जगत के उभयचर', 'Gymnosperms', 'Pteridophytes'], ans: 1 },
      { q: 'किस समूह में संवहनी ऊतक (Vascular tissue) होती है लेकिन बीज नहीं?', opts: ['Bryophytes', 'Pteridophytes', 'Gymnosperms', 'Angiosperms'], ans: 1 },
      { q: 'शैवाल (Algae) किस division में आते हैं?', opts: ['Bryophyta', 'Thallophyta', 'Pteridophyta', 'Spermatophyta'], ans: 1 },
      { q: 'Lichen किनके बीच का सहजीवन (Symbiosis) है?', opts: ['Algae+Moss', 'Fungi+Algae', 'Bacteria+Fungi', 'Moss+Fern'], ans: 1 },
      { q: 'आवृतबीजी (Angiosperms) पौधों में क्या होता है?', opts: ['नग्न बीज', 'ढके हुए बीज', 'कोई बीज नहीं', 'बीजाणु (Spores)'], ans: 1 },
    ],
    'electrostatics': [
      { q: "कूलॉम का नियम (Coulomb's law) बल को क्या बताता है?", opts: ['दूरी के सीधे समानुपाती', 'r² के व्युत्क्रम समानुपाती', 'r के सीधे समानुपाती', 'आवेश से स्वतंत्र'], ans: 1 },
      { q: 'विद्युत आवेश (Electric charge) की इकाई क्या है?', opts: ['Ampere', 'Volt', 'Coulomb', 'Farad'], ans: 2 },
      { q: 'विद्युत क्षेत्र रेखाएं (Electric field lines) कहाँ से शुरू होती हैं?', opts: ['ऋणात्मक आवेश से', 'धनात्मक आवेश से', 'उदासीन बिंदु से', 'अनंत से'], ans: 1 },
      { q: 'धारिता (Capacitance) किसमें संग्रहित होती है?', opts: ['Inductor', 'Resistor', 'Capacitor', 'Transistor'], ans: 2 },
      { q: 'परावैद्युत (Dielectric) क्या होती है?', opts: ['चालक (Conductor)', 'अर्धचालक (Semiconductor)', 'विद्युतरोधी (Insulator)', 'Superconductor'], ans: 2 },
    ],
    'ray-optics': [
      { q: "स्नेल का नियम (Snell's law) किनसे संबंधित है?", opts: ['द्रव्यमान और वेग', 'आपतन और अपवर्तन कोण', 'बल और त्वरण', 'आवेश और क्षेत्र'], ans: 1 },
      { q: 'अवतल दर्पण (Concave mirror) वास्तविक छवि तब बनाता है जब वस्तु?', opts: ['F पर हो', 'F और P के बीच हो', 'C से परे हो', 'F और C के बीच हो'], ans: 2 },
      { q: 'पूर्ण आंतरिक परावर्तन (Total Internal Reflection) कब होता है?', opts: ['Brewster angle से अधिक', 'क्रांतिक कोण (Critical angle) से अधिक', 'अपवर्तन कोण से अधिक', 'आपतन कोण से अधिक'], ans: 1 },
      { q: 'लेंस की क्षमता (Power of lens) की इकाई?', opts: ['Metre', 'Dioptre', 'Candela', 'Lux'], ans: 1 },
      { q: 'उत्तल लेंस (Convex lens) को और क्या कहते हैं?', opts: ['अपसारी लेंस', 'अभिसारी लेंस', 'समतल लेंस', 'अवतल लेंस'], ans: 1 },
    ],
    'inheritance': [
      { q: 'आनुवंशिकी (Genetics) के जनक कौन हैं?', opts: ['Darwin', 'Mendel', 'Watson', 'Morgan'], ans: 1 },
      { q: 'जीनोटाइप (Genotype) क्या है?', opts: ['भौतिक स्वरूप', 'आनुवंशिक संरचना', 'गुणसूत्र संख्या', 'जीन उत्परिवर्तन'], ans: 1 },
      { q: 'प्रभावी एलील (Dominant allele) को किस अक्षर से दर्शाते हैं?', opts: ['छोटे अक्षर', 'बड़े अक्षर', 'संख्या', 'चिह्न'], ans: 1 },
      { q: 'पृथक्करण का नियम (Law of Segregation) क्या बताता है?', opts: ['जीन स्वतंत्र रूप से वितरित होते हैं', 'युग्मक बनते समय एलील जोड़े अलग होते हैं', 'जीन कभी नहीं बदलते', 'उत्परिवर्तन यादृच्छिक है'], ans: 1 },
      { q: 'XY गुणसूत्र किसमें होता है?', opts: ['मादा', 'नर', 'दोनों में', 'किसी में नहीं'], ans: 1 },
    ],
    'human-reproduction': [
      { q: 'अंडे उत्पन्न करने वाला मादा प्रजनन अंग कौन सा है?', opts: ['गर्भाशय', 'अंडाशय', 'फैलोपियन ट्यूब', 'सर्विक्स'], ans: 1 },
      { q: 'मनुष्य में निषेचन (Fertilisation) कहाँ होता है?', opts: ['गर्भाशय', 'अंडाशय', 'फैलोपियन ट्यूब', 'योनि'], ans: 2 },
      { q: 'मनुष्य में गर्भकाल (Gestation period) लगभग कितना होता है?', opts: ['6 महीने', '9 महीने', '12 महीने', '3 महीने'], ans: 1 },
      { q: 'पुरुषों में यौवन के लिए कौन सा हार्मोन जिम्मेदार है?', opts: ['Oestrogen', 'Progesterone', 'Testosterone', 'FSH'], ans: 2 },
      { q: 'Placenta किन्हें जोड़ता है?', opts: ['माता और पिता को', 'भ्रूण और माता को', 'दोनों अंडाशयों को', 'गर्भाशय और योनि को'], ans: 1 },
    ],
    'life-processes': [
      { q: 'प्रकाश संश्लेषण (Photosynthesis) में कौन सी गैस निकलती है?', opts: ['CO₂', 'N₂', 'O₂', 'H₂'], ans: 2 },
      { q: 'वसा (Fat) का पाचन कहाँ होता है?', opts: ['आमाशय', 'यकृत', 'छोटी आंत', 'बड़ी आंत'], ans: 2 },
      { q: 'हीमोग्लोबिन (Haemoglobin) क्या ले जाता है?', opts: ['Glucose', 'Oxygen', 'Carbon dioxide', 'Enzymes'], ans: 1 },
      { q: 'गुर्दा (Kidney) क्या छानता है?', opts: ['रक्त', 'लसीका', 'पित्त', 'लार'], ans: 0 },
      { q: 'स्वपोषी (Autotroph) का उदाहरण क्या है?', opts: ['शेर', 'मशरूम', 'घास', 'मनुष्य'], ans: 2 },
    ],
    'control-coordination': [
      { q: 'न्यूरॉन्स (Neurons) किसकी कोशिकाएं हैं?', opts: ['मांसपेशियां', 'तंत्रिका तंत्र', 'रक्त', 'हड्डियाँ'], ans: 1 },
      { q: 'Reflex arc किसके द्वारा नियंत्रित होती है?', opts: ['मस्तिष्क', 'मेरुरज्जु (Spinal cord)', 'गुर्दा', 'हृदय'], ans: 1 },
      { q: 'Insulin का स्राव कहाँ होता है?', opts: ['थायरॉयड', 'अधिवृक्क ग्रंथि', 'अग्न्याशय (Pancreas)', 'पिट्यूटरी'], ans: 2 },
      { q: 'इनमें से कौन सा पादप हार्मोन नहीं है?', opts: ['Auxin', 'Cytokinin', 'Gibberellin', 'Insulin'], ans: 3 },
      { q: 'Synapse किनके बीच का रिक्त स्थान है?', opts: ['दो मांसपेशियों के बीच', 'दो न्यूरॉन्स के बीच', 'न्यूरॉन और मांसपेशी के बीच', 'रक्त और न्यूरॉन के बीच'], ans: 1 },
    ],
    'reflection-refraction': [
      { q: 'आपतन कोण = परावर्तन कोण — यह कौन सा नियम है?', opts: ["Snell's law", 'परावर्तन का नियम', 'अपवर्तन का नियम', 'विक्षेपण'], ans: 1 },
      { q: 'अवतल दर्पण (Concave mirror) की फोकस दूरी होती है?', opts: ['ऋणात्मक', 'धनात्मक', 'शून्य', 'अनंत'], ans: 0 },
      { q: 'जब प्रकाश काँच से वायु में जाता है, तो वह मुड़ता है?', opts: ['अभिलंब की ओर', 'अभिलंब से दूर', 'नहीं मुड़ता', 'पूर्ण परावर्तित होता है'], ans: 1 },
      { q: 'अपवर्तनांक (Refractive index) = ?', opts: ['माध्यम में गति / c', 'c / माध्यम में गति', 'तरंगदैर्ध्य / आवृत्ति', 'आवृत्ति × तरंगदैर्ध्य'], ans: 1 },
      { q: 'उत्तल दर्पण (Convex mirror) से वास्तविक छवि?', opts: ['हमेशा बनती है', 'कभी नहीं बनती', 'कभी-कभी बनती है', 'केवल अनंत पर बनती है'], ans: 1 },
    ],
    'human-eye': [
      { q: 'रेटिना (Retina) में क्या होता है?', opts: ['Lens', 'शंकु और शलाका (Rods & Cones)', 'Cornea', 'Iris'], ans: 1 },
      { q: 'निकट दृष्टि दोष (Myopia) को किस लेंस से ठीक किया जाता है?', opts: ['उत्तल लेंस', 'अवतल लेंस', 'Bifocal लेंस', 'बेलनाकार लेंस'], ans: 1 },
      { q: 'इंद्रधनुष (Rainbow) किस कारण से बनता है?', opts: ['केवल परावर्तन', 'केवल अपवर्तन', 'प्रकाश का विक्षेपण', 'अवशोषण'], ans: 2 },
      { q: 'समंजन क्षमता (Power of Accommodation) का अर्थ है?', opts: ['रंग दृष्टि', 'फोकस दूरी बदलने की क्षमता', 'रात्रि दृष्टि', 'परिधीय दृष्टि'], ans: 1 },
      { q: 'प्रकाश का प्रकीर्णन (Scattering) क्या समझाता है?', opts: ['पत्तियों का हरा रंग', 'आकाश का नीला रंग', 'रक्त का लाल रंग', 'सूर्य का पीला रंग'], ans: 1 },
    ],
  }
};

// Fallback: if Hindi questions not available, use English
function getQuiz(lang, chapter) {
  if (QB[lang] && QB[lang][chapter]) return QB[lang][chapter];
  if (QB['en'][chapter]) return QB['en'][chapter];
  return QB['en']['ml'];
}
