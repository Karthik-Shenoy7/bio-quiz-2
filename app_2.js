// Biology Quiz Application JavaScript - Fully Fixed Version
class BiologyQuiz {
    constructor() {
        // Question bank from provided data
        this.questionBank = [
  {
    "id": 1,
    "question": "Composites are",
    "options": [
      "Two or more constituent materials",
      "Materials with similar chemical properties",
      "Materials with similar physical properties",
      "Only one material with different shapes, colours"
    ],
    "correct": 0
  },
  {
    "id": 2,
    "question": "This is not a beneficial aspect of composites",
    "options": [
      "Heavy weight",
      "Corrosion resistance",
      "High durability",
      "Design flexibility"
    ],
    "correct": 0
  },
  {
    "id": 3,
    "question": "Composites are used",
    "options": [
      "All the fields mentioned",
      "Only in constructions",
      "Only in medical applications",
      "Only in transportation"
    ],
    "correct": 0
  },
  {
    "id": 4,
    "question": "Composite materials are used in construction due to",
    "options": [
      "Better than traditional building materials",
      "Heavy weight",
      "Different shapes available",
      "Different colours available"
    ],
    "correct": 0
  },
  {
    "id": 5,
    "question": "FRP composites are created using",
    "options": [
      "Plastic Polymer Resin",
      "Glass Polymer Resin",
      "Ceramic Polymer Resin",
      "Metal Polymer Resin"
    ],
    "correct": 0
  },
  {
    "id": 6,
    "question": "FRP composites are created through the combination of a plastic polymer resin with strong",
    "options": ["Fibers", "Glass", "Metal", "Ceramic"],
    "correct": 0
  },
  {
    "id": 7,
    "question": "Bio-composites are fabricated by combining ______ in a matrix material.",
    "options": ["Natural fibers", "Natural rubber", "Synthetic fibres", "Synthetic rubber"],
    "correct": 0
  },
  {
    "id": 8,
    "question": "This is an example of a natural bio composite",
    "options": ["Wood", "Rubber", "Cotton", "Jute"],
    "correct": 0
  },
  {
    "id": 9,
    "question": "Natural fibers are abundant and have",
    "options": ["Low harvesting costs", "High harvesting costs", "Low growth rate", "High growth rate"],
    "correct": 0
  },
  {
    "id": 10,
    "question": "Synthetic fibers have",
    "options": ["Recycling issues", "Production issues", "Transport issues", "Raw material issues"],
    "correct": 0
  },
  {
    "id": 11,
    "question": "Synthetic fibers generate",
    "options": ["Toxic byproducts", "Non-toxic byproducts", "No byproducts", "Neutral byproducts"],
    "correct": 0
  },
  {
    "id": 12,
    "question": "Biocomposites are made using",
    "options": ["Reinforcement and matrice", "Reinforcement and filler", "Matrice and thermosets", "Matrice and polymers"],
    "correct": 0
  },
  {
    "id": 13,
    "question": "This is not a natural fiber",
    "options": ["Isocyanate", "Cotton", "Hemp", "Flax"],
    "correct": 0
  },
  {
    "id": 14,
    "question": "Hybrid biocomposites are derived by",
    "options": ["Fibers and matrix blending", "Only fiber blending", "Only matrix blending", "Only polymer blending"],
    "correct": 0
  },
  {
    "id": 15,
    "question": "This is not expected in case of biocomposites",
    "options": ["Rottening", "Light weight", "Recyclability", "Local production"],
    "correct": 0
  },
  {
    "id": 16,
    "question": "The termite mounds sometimes have a diameter of _____ metres",
    "options": ["30", "40", "50", "60"],
    "correct": 0
  },
  {
    "id": 17,
    "question": "The termites will not use this for mound construction",
    "options": ["Wood", "Soil", "Saliva", "Dung"],
    "correct": 0
  },
  {
    "id": 18,
    "question": "Although the termite mound appears solid, the structure is incredibly",
    "options": ["Porous", "Non porous", "Wet", "Hot"],
    "correct": 0
  },
  {
    "id": 19,
    "question": "The termite mounds are often occupied by",
    "options": ["Snakes", "Rats", "Frogs", "Bats"],
    "correct": 0
  },
  {
    "id": 20,
    "question": "Termites mound chimneys use sunlight to heat and cool the structure and ventilate",
    "options": ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    "correct": 0
  },
  {
    "id": 21,
    "question": "Heat exchangers are devices designed to transfer heat between two or more",
    "options": ["All of these", "Vapors", "Gases", "Liquids"],
    "correct": 0
  },
  {
    "id": 22,
    "question": "The heat transferring process in heat exchangers occurs through which separator",
    "options": ["Solid", "Liquid", "Gas", "Vapour"],
    "correct": 0
  },
  {
    "id": 23,
    "question": "Which prevents the mixing of the fluids or direct fluid contact in heat exchangers",
    "options": ["Solid separator", "Liquid separator", "Gas separator", "Vapour separator"],
    "correct": 0
  },
  {
    "id": 24,
    "question": "In a heat exchanger, two fluids (hot and cold) flow in opposite directions. The type of fluid flow is",
    "options": ["Counter current", "Co-current", "Cross current", "Parallel current"],
    "correct": 0
  },
  {
    "id": 25,
    "question": "Heat exchangers prevent vehicle engines",
    "options": ["Overheat", "Overspeed", "Overcharge", "Overcool"],
    "correct": 0
  },
  {
    "id": 26,
    "question": "In large fish and aquatic mammals, core body temperature is maintained constant by",
    "options": ["Counter current heat exchange", "Concurrent heat exchange", "Net current exchange", "Anti current exchange"],
    "correct": 0
  },
  {
    "id": 27,
    "question": "The tuna fish has core body temperature as like",
    "options": ["Mammals", "Reptiles", "Insects", "Worms"],
    "correct": 0
  },
  {
    "id": 28,
    "question": "The tuna fish was often called as",
    "options": ["Warm blooded fish", "Cold blooded fish", "Slow moving fish", "Tiny fish"],
    "correct": 0
  },
  {
    "id": 29,
    "question": "Tuna fish while swims, higher amount of heat is generated in the core of the body due to",
    "options": ["Muscle action", "Nerve action", "Backbone action", "Blood vessel action"],
    "correct": 0
  },
  {
    "id": 30,
    "question": "The core body temperature of an animal may rise even up to _____ degree Celsius, while it is running?",
    "options": ["42", "82", "62", "72"],
    "correct": 0
  },
  {
    "id": 31,
    "question": "Who drew the first aircraft design art?",
    "options": ["Leonardo da Vinci", "Donatello", "Michelangelo", "Raphael"],
    "correct": 0
  },
  {
    "id": 32,
    "question": "The aircraft design art drawn during the 14th century was named as ________",
    "options": ["Helical air screw", "Elliptical air screw", "Rounded air screw", "Axial air screw"],
    "correct": 0
  },
  {
    "id": 33,
    "question": "The Wright brothers' first flight name is ________",
    "options": ["Flyer 1", "Trailer 1", "Arial 1", "Helical 1"],
    "correct": 0
  },
  {
    "id": 34,
    "question": "By observing the birds' flying mechanism, the Wright brothers were able to control their airplane by",
    "options": ["Wing warping method", "Wing wrapping method", "Wing folding method", "Wing stretching method"],
    "correct": 0
  },
  {
    "id": 35,
    "question": "The contour of bird wing design shows",
    "options": ["Minimum resistance for wind", "Maximum resistance for wind", "No resistance for wind", "Threshold resistance for wind"],
    "correct": 0
  },
  {
    "id": 36,
    "question": "The aspect ratio in the wing design is",
    "options": ["Length to width", "Width to length", "Length to thickness", "Width to thickness"],
    "correct": 0
  },
  {
    "id": 37,
    "question": "In the bird's wing the aspect ratio varies from",
    "options": ["1.5–18", "1.5–1.8", "15–18", "150–180"],
    "correct": 0
  },
  {
    "id": 38,
    "question": "As the aspect ratio increases in the wing design, the flight adaptability is",
    "options": ["Better", "Worse", "No change", "Cannot be determined"],
    "correct": 0
  },
  {
    "id": 39,
    "question": "When air moves over the wing, the air pressure above the wing",
    "options": ["Decreases", "Increases", "Remains same", "Cannot be determined"],
    "correct": 0
  },
  {
    "id": 40,
    "question": "When air moves over the wing, the air pressure below the wing",
    "options": ["Increases", "Decreases", "Remains same", "Cannot be determined"],
    "correct": 0
  },
  {
    "id": 41,
    "question": "The blades at the hind edge of the wings of an airplane are withdrawn while on",
    "options": ["Gliding", "Landing", "Take off", "On runway"],
    "correct": 0
  },
  {
    "id": 42,
    "question": "In the airplane, wing blades at the hind edge are extended and thrusted downward while",
    "options": ["Landing", "Take off", "Gliding", "On runway"],
    "correct": 0
  },
  {
    "id": 43,
    "question": "A bird can change its wing shape by the help of",
    "options": ["Feathers", "Legs", "Knees", "Beaks"],
    "correct": 0
  },
  {
    "id": 44,
    "question": "The inventor of the modern helicopter",
    "options": ["Igor Sikorsky", "Louis-Charles", "Jacques Breguet", "Wright brothers"],
    "correct": 0
  },
  {
    "id": 45,
    "question": "The helicopter analogy is with this living creature",
    "options": ["Dragonfly", "Butterfly", "Honey bee", "Birds"],
    "correct": 0
  },
  {
    "id": 46,
    "question": "How many sets of wings does the dragonfly consist of?",
    "options": ["Two", "Three", "Four", "One"],
    "correct": 0
  },
  {
    "id": 47,
    "question": "Which part serves to stabilize the helicopter during its flight?",
    "options": ["Tail rotor", "Rotor mast", "Rotor blades", "Tail boom"],
    "correct": 0
  },
  {
    "id": 48,
    "question": "Helicopter changes course by altering angle of attack by the help of",
    "options": ["Mechanical levers", "Electrical cables", "Landing skids", "Cockpits"],
    "correct": 0
  },
  {
    "id": 49,
    "question": "During generation of Bernoulli lift, the air moves _____ over the top of the wing compared to the bottom",
    "options": ["Faster", "Slower", "In the opposite direction", "In the same speed"],
    "correct": 0
  },
  {
    "id": 50,
    "question": "The high lift devices and control surfaces of airplane perform similar functions to which organ of birds?",
    "options": ["Wings", "Legs", "Neck", "Bill"],
    "correct": 0
  },
  {
    "id": 51,
    "question": "When dragonflies move forward, what provides them the propulsion?",
    "options": ["Rear wings", "Front wings", "Tail", "Legs"],
    "correct": 0
  },
  {
    "id": 52,
    "question": "When the dragonfly moves forward, the front set of wings gives the dragonfly",
    "options": ["Lift", "Propulsion", "Pressure", "Rotation"],
    "correct": 0
  },
  {
    "id": 53,
    "question": "Absence of what causes the helicopter to rotate about its own axis",
    "options": ["Tail rotor", "Rotor blades", "Wing sections", "Mechanical levers"],
    "correct": 0
  },
  {
    "id": 54,
    "question": "The dragonfly wings and the helicopter blades are designed in such a way that",
    "options": [
      "Air flows faster through the upper region of the wings",
      "Air flows slower through the upper region of the wings",
      "Air flows faster through the lower region of the wings",
      "Air flows slower through the lower region of the wings"
    ],
    "correct": 0
  },
  {
    "id": 55,
    "question": "Dragonfly adjusts the angle of attack on its wings by",
    "options": [
      "Transitioning its muscle to beat its wings in slightly different patterns",
      "By rotating about its own axis",
      "Fluttering the wings whilst flight",
      "By changing its mass"
    ],
    "correct": 0
  },
  {
    "id": 56,
    "question": "Blades of helicopter are made up of composite materials to prevent",
    "options": ["Cracking of blades under stress", "Altering of angle of attack", "Lift and propulsion", "Upward suction effect"],
    "correct": 0
  },
  {
    "id": 57,
    "question": "The air flow below the rotor blades is slower resulting in high pressure so total effect is that the helicopter is",
    "options": ["Pushed upwards", "Pushed downwards", "Pulled upwards", "Pulled downwards"],
    "correct": 0
  },
  {
    "id": 58,
    "question": "The civilian submarines are used for marine and freshwater research projects which is called as",
    "options": ["Oceanography", "Windography", "Hydrography", "Marinography"],
    "correct": 0
  },
  {
    "id": 59,
    "question": "The whale body contour almost resembles a",
    "options": ["Submarine", "Airplane", "Helicopter", "Cruise ship"],
    "correct": 0
  },
  {
    "id": 60,
    "question": "The major similarity between whale body and submarine is ________.",
    "options": ["Shape of body", "Colour", "Capacity", "Speed"],
    "correct": 0
  },
  {
    "id": 61,
    "question": "Who proposed the information theory in communication industry?",
    "options": ["Shannon", "Feynman", "Adleman", "Watson"],
    "correct": 0
  },
  {
    "id": 62,
    "question": "DNA backbone, outside the double helix, is made up of",
    "options": ["Phosphate and sugar", "Sugar and nitrogen", "Nitrogen and carbon", "Phosphate and nitrogen"],
    "correct": 0
  },
  {
    "id": 63,
    "question": "Which of the following statement is true related to DNA",
    "options": [
      "The two DNA strands are anti-parallel and complementary",
      "The two DNA strands are parallel and complementary",
      "The two DNA strands are parallel and non-complementary",
      "The two DNA strands are anti-parallel and non-complementary"
    ],
    "correct": 0
  },
  {
    "id": 64,
    "question": "This is the purine nitrogenous base of DNA",
    "options": ["Guanine", "Thymine", "Cytosine", "Uracil"],
    "correct": 0
  },
  {
    "id": 65,
    "question": "This is not the pyrimidine nitrogenous base",
    "options": ["Adenine", "Uracil", "Cytosine", "Thymine"],
    "correct": 0
  },
  {
    "id": 66,
    "question": "The idea that individual molecules could be used for computation was proposed by",
    "options": ["Feynman", "Shannon", "Adleman", "Watson"],
    "correct": 0
  },
  {
    "id": 67,
    "question": "The concept of DNA computing was introduced by",
    "options": ["Adleman", "Shannon", "Feynman", "Watson"],
    "correct": 0
  },
  {
    "id": 68,
    "question": "Dr. Adleman has written an article on solving HDP problem. Here HDP stands for",
    "options": [
      "Hamiltonian Directed Path Problem",
      "Highly Directed Path Problem",
      "Halwart Directional Path Problem",
      "Holts Directional Path Problem"
    ],
    "correct": 0
  },
  {
    "id": 69,
    "question": "Adleman put his theory of DNA computing to the test on a problem called the",
    "options": [
      "Travelling Salesman Problem (TSP)",
      "Tool Salesman Problem (TSP)",
      "Ribo Computing Problem (RCP)",
      "Machine Executing Problem (MEP)"
    ],
    "correct": 0
  },
  {
    "id": 70,
    "question": "Which is the limitation of DNA computing?",
    "options": [
      "Time consuming laboratory procedures",
      "Extremely dense information storage",
      "Enormous parallel computing possibilities",
      "Extraordinary energy efficiency"
    ],
    "correct": 0
  },
  {
    "id": 71,
    "question": "The science of using computational tools and systems to answer problems of biology is",
    "options": ["Bioinformatics", "Synthetic Biology", "Computational Biology", "Evolutionary Biology"],
    "correct": 0
  },
  {
    "id": 72,
    "question": "Developing theories, algorithms, and statistical models to analyze biological data is",
    "options": ["Computational Biology", "Synthetic Biology", "Bioinformatics", "Evolutionary Biology"],
    "correct": 0
  },
  {
    "id": 73,
    "question": "Disadvantage of DNA strands for computing is",
    "options": [
      "DNA is organic and decays. Experimentation thus must not be time-consuming.",
      "The two strands are complementary, hence unique.",
      "The four base pairs AGCT with triplet codes store enormous information.",
      "Complementary strands give low scope for error."
    ],
    "correct": 0
  },
  {
    "id": 74,
    "question": "This is not the hidden factor affecting complexity of DNA computers",
    "options": [
      "Complementarities of DNA make it unique for error corrections",
      "Arbitrary number of test tubes to be used for experiments",
      "Unrealistic assessment of how reactant concentrations scale with problem size",
      "DNA in vitro (in the lab) decays"
    ],
    "correct": 0
  },
  {
    "id": 75,
    "question": "The powerful computing power of DNA computers can be used in future for",
    "options": ["All of these", "Genetic programming", "Language systems", "Data encryption"],
    "correct": 0
  },
  {
    "id": 76,
    "question": "What is SONAR?",
    "options": [
      "Sound Navigation And Ranging",
      "Solar Navigation And Response",
      "Sound Navigation And Response",
      "Solar Navigation And Ranging"
    ],
    "correct": 0
  },
  {
    "id": 77,
    "question": "Which among the following is widely used in submarine applications",
    "options": ["SONAR", "RADAR", "LIDAR", "Electromagnetic waves"],
    "correct": 0
  },
  {
    "id": 78,
    "question": "Which creatures use sound waves to locate objects",
    "options": ["Bats", "Butterflies", "Dragonflies", "Eagles"],
    "correct": 0
  },
  {
    "id": 79,
    "question": "Bats sense their direction through",
    "options": ["Echolocation", "Sense of sight", "Wings", "Nose"],
    "correct": 0
  },
  {
    "id": 80,
    "question": "Along with the position information, bats can also discriminate objects based on",
    "options": ["All of these", "Shape", "Size", "Texture"],
    "correct": 0
  },
  {
    "id": 81,
    "question": "A pacemaker system consists of",
    "options": ["Pulse generator, leads", "Expansion generator, leads", "Atrium blocker, leads", "Ventricle blocker, leads"],
    "correct": 0
  },
  {
    "id": 82,
    "question": "The name given to the condition in which the electrical impulses may be blocked along the pathway through the heart is",
    "options": ["Heart block", "Heart attack", "Heart impulse", "Heart clog"],
    "correct": 0
  },
  {
    "id": 83,
    "question": "A single-chamber pacemaker paces",
    "options": ["Right/left atrium or right/left ventricle", "Left atrium only", "Right atrium only", "Right ventricle only"],
    "correct": 0
  },
  {
    "id": 84,
    "question": "The weight/mass of the pacemaker is about",
    "options": ["22 – 50 gms", "2.2 – 5 gms", "220 – 500 gms", "0.22 – 0.5 gms"],
    "correct": 0
  },
  {
    "id": 85,
    "question": "The dual-chamber pacemaker senses",
    "options": ["Both atrial and ventricular activity", "Only right atrial activity", "Only left ventricular activity", "Only right ventricle activity"],
    "correct": 0
  },
  {
    "id": 86,
    "question": "The biventricular-chamber pacemaker paces",
    "options": ["Right/left atrium and both right/left ventricle", "Left atrium only", "Right ventricle only", "Left ventricle only"],
    "correct": 0
  },
  {
    "id": 87,
    "question": "In which type of pacemaker does the patient's body serve as the grounding source",
    "options": ["Unipolar", "Bipolar", "Multipolar", "Non-polar"],
    "correct": 0
  },
  {
    "id": 88,
    "question": "In which type of pacemaker is there less chance for electromagnetic interference",
    "options": ["Bipolar", "Unipolar", "Multipolar", "Non-polar"],
    "correct": 0
  },
  {
    "id": 89,
    "question": "The insulated wire that carries the stimulus from a pulse generator to the heart in an artificial pacemaker is called",
    "options": ["Lead", "Pacer", "Generator", "Pulsar"],
    "correct": 0
  },
  {
    "id": 90,
    "question": "Leads in an artificial pacemaker are wires threaded through ________ and attached to the heart muscles carrying impulses",
    "options": ["Veins", "Arteries", "Aorta", "Vena cava"],
    "correct": 0
  },
  {
    "id": 91,
    "question": "The bionic eye provokes visual sensations in the brain by directly stimulating different parts of",
    "options": ["Optic nerve", "Cornea", "Eyelid", "Eye lens"],
    "correct": 0
  },
  {
    "id": 92,
    "question": "Age-related loss of central vision and blurred peripheral vision is called",
    "options": ["Macular degeneration", "Glaucoma", "Retinopathy", "Cataract"],
    "correct": 0
  },
  {
    "id": 93,
    "question": "The genetic eye disease where loss of peripheral vision occurs",
    "options": ["Retinitis Pigmentosa", "Glaucoma", "Retinopathy", "Macular degeneration"],
    "correct": 0
  },
  {
    "id": 94,
    "question": "The two medical conditions of the eye that the bionic eye aims to address are",
    "options": [
      "Macular degeneration and Retinitis Pigmentosa",
      "Retinitis Pigmentosa and Retinopathy",
      "Glaucoma and Cataract",
      "Macular degeneration and Retinopathy"
    ],
    "correct": 0
  },
  {
    "id": 95,
    "question": "Cochlear implant captures sound and turns it into digital code with the help of",
    "options": ["Sound processor", "Stimulator", "Transmitter", "Microphone"],
    "correct": 0
  },
  {
    "id": 96,
    "question": "The cochlear technology is to help people who",
    "options": [
      "All of these",
      "Have moderate hearing loss in both ears",
      "Have little or no benefit from hearing aid",
      "Have 50% or less sentence recognition test score"
    ],
    "correct": 0
  },
  {
    "id": 97,
    "question": "This is worn behind the ear or on the body, captures sound and turns it into digital code",
    "options": ["Sound processor", "Battery", "Transmitting coil", "Electrode array"],
    "correct": 0
  },
  {
    "id": 98,
    "question": "Choose the correct answer for which the benefit of a cochlear implant for a hearing-impaired person is not true",
    "options": [
      "Cannot focus better when in noisy environment",
      "Feel safer",
      "Reconnect with missed sounds",
      "Hear well"
    ],
    "correct": 0
  },
  {
    "id": 99,
    "question": "Since 1972 more than ________ different cochlear implants have been done.",
    "options": ["16", "17", "18", "19"],
    "correct": 0
  },
  {
    "id": 100,
    "question": "The hearing aids in the ear",
    "options": ["Make sound louder", "Make sound smoother", "Make sound silent", "Make sound noiseless"],
    "correct": 0
  }
];


        // Admin credentials
        this.adminCredentials = {
            username: "WHITEDEV",
            password: "HAREKRSNA"
        };

        // Quiz state
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.studentName = '';
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        this.timeRemaining = 20 * 60; // 20 minutes in seconds
        this.results = null;

        // Wait for DOM to be fully ready before initializing
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('Initializing Biology Quiz...');
        this.loadQuizData();
        this.setupEventListeners();
        this.showScreen('welcomeScreen');
        
        // Focus the name input after a brief delay
        setTimeout(() => {
            const nameInput = document.getElementById('studentName');
            if (nameInput) {
                nameInput.focus();
                console.log('Name input focused');
            }
        }, 500);
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Welcome screen
        this.setupWelcomeScreen();
        
        // Quiz navigation
        this.setupQuizNavigation();

        // Results and review screens
        this.setupResultsScreen();
        this.setupReviewScreen();

        // Admin functionality
        this.setupAdminPanel();
    }

    setupWelcomeScreen() {
        const startQuizBtn = document.getElementById('startQuiz');
        const nameInput = document.getElementById('studentName');
        
        if (startQuizBtn) {
            startQuizBtn.onclick = () => {
                console.log('Start quiz clicked');
                this.startQuiz();
            };
            console.log('Start quiz button listener attached');
        }
        
        if (nameInput) {
            nameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.startQuiz();
                }
            });
            
            // Ensure input is working
            nameInput.addEventListener('input', (e) => {
                console.log('Name input changed:', e.target.value);
            });
        }
    }

    setupQuizNavigation() {
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        const submitBtn = document.getElementById('submitQuiz');
        
        if (prevBtn) {
            prevBtn.onclick = () => {
                console.log('Previous question clicked');
                this.navigateQuestion(-1);
            };
        }
        
        if (nextBtn) {
            nextBtn.onclick = () => {
                console.log('Next question clicked');
                this.navigateQuestion(1);
            };
        }
        
        if (submitBtn) {
            submitBtn.onclick = () => {
                console.log('Submit quiz clicked');
                this.submitQuiz();
            };
        }
    }

    setupResultsScreen() {
        const reviewBtn = document.getElementById('reviewAnswers');
        const retakeBtn = document.getElementById('retakeQuiz');
        
        if (reviewBtn) {
            reviewBtn.onclick = () => {
                console.log('Review answers clicked');
                this.showReviewScreen();
            };
        }
        
        if (retakeBtn) {
            retakeBtn.onclick = () => {
                console.log('Retake quiz clicked');
                this.retakeQuiz();
            };
        }
    }

    setupReviewScreen() {
        const backToResultsBtn = document.getElementById('backToResults');
        
        if (backToResultsBtn) {
            backToResultsBtn.onclick = () => {
                console.log('Back to results clicked');
                this.showResults();
            };
        }
    }

    setupAdminPanel() {
        const adminGear = document.getElementById('adminGear');
        const closeAdminBtn = document.getElementById('closeAdminModal');
        const cancelAdminBtn = document.getElementById('cancelAdminLogin');
        const adminLoginBtn = document.getElementById('adminLogin');
        const adminLogoutBtn = document.getElementById('adminLogout');
        const exportBtn = document.getElementById('exportData');
        const adminModal = document.getElementById('adminModal');
        const adminPasswordInput = document.getElementById('adminPassword');
        
        if (adminGear) {
            adminGear.onclick = () => {
                console.log('Admin gear clicked');
                this.showAdminModal();
            };
            console.log('Admin gear listener attached');
        }
        
        if (closeAdminBtn) {
            closeAdminBtn.onclick = () => this.hideAdminModal();
        }
        
        if (cancelAdminBtn) {
            cancelAdminBtn.onclick = () => this.hideAdminModal();
        }
        
        if (adminLoginBtn) {
            adminLoginBtn.onclick = () => this.handleAdminLogin();
        }
        
        if (adminLogoutBtn) {
            adminLogoutBtn.onclick = () => this.adminLogout();
        }
        
        if (exportBtn) {
            exportBtn.onclick = () => this.exportData();
        }

        // Modal close on backdrop click
        if (adminModal) {
            adminModal.addEventListener('click', (e) => {
                if (e.target === adminModal) {
                    this.hideAdminModal();
                }
            });
        }

        // Enter key for admin password
        if (adminPasswordInput) {
            adminPasswordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleAdminLogin();
                }
            });
        }
    }

    loadQuizData() {
        const savedData = localStorage.getItem('biologyQuizData');
        if (!savedData) {
            localStorage.setItem('biologyQuizData', JSON.stringify([]));
        }
    }

    startQuiz() {
        console.log('Starting quiz...');
        const nameInput = document.getElementById('studentName');
        const name = nameInput ? nameInput.value.trim() : '';
        
        console.log('Name entered:', name);
        
        if (!name) {
            alert('Please enter your name to start the quiz.');
            if (nameInput) {
                nameInput.focus();
            }
            return;
        }

        this.studentName = name;
        this.setupQuiz();
        this.showScreen('quizScreen');
        this.startTimer();
    }

    setupQuiz() {
    console.log('Setting up quiz...');
    // Select 40 random questions from the 100 question bank
    const shuffledBank = [...this.questionBank].sort(() => Math.random() - 0.5);
    this.currentQuestions = shuffledBank.slice(0, 40);

    // Randomize options for each question while tracking correct answer
    this.currentQuestions = this.currentQuestions.map(question => {
      const questionCopy = JSON.parse(JSON.stringify(question)); // Deep copy
      const options = [...questionCopy.options];
      const correctOptionText = options[questionCopy.correct];

      // Shuffle options
      options.sort(() => Math.random() - 0.5);

      // Find new index of correct answer
      const newCorrectIndex = options.indexOf(correctOptionText);

      return {
        ...questionCopy,
        options: options,
        correct: newCorrectIndex
      };
    });

    this.currentQuestionIndex = 0;
    this.userAnswers = {};
    this.startTime = new Date();
    const totalQuestionsEl = document.getElementById('totalQuestions');
    if (totalQuestionsEl) {
      totalQuestionsEl.textContent = this.currentQuestions.length;
    }
    this.displayQuestion();
  }iology Quiz Application JavaScript - Fully Fixed Version
class BiologyQuiz {
    constructor() {
        // Question bank from provided data
        this.questionBank = [
  {
    "id": 1,
    "question": "Composites are",
    "options": [
      "Two or more constituent materials",
      "Materials with similar chemical properties",
      "Materials with similar physical properties",
      "Only one material with different shapes, colours"
    ],
    "correct": 0
  },
  {
    "id": 2,
    "question": "This is not a beneficial aspect of composites",
    "options": [
      "Heavy weight",
      "Corrosion resistance",
      "High durability",
      "Design flexibility"
    ],
    "correct": 0
  },
  {
    "id": 3,
    "question": "Composites are used",
    "options": [
      "All the fields mentioned",
      "Only in constructions",
      "Only in medical applications",
      "Only in transportation"
    ],
    "correct": 0
  },
  {
    "id": 4,
    "question": "Composite materials are used in construction due to",
    "options": [
      "Better than traditional building materials",
      "Heavy weight",
      "Different shapes available",
      "Different colours available"
    ],
    "correct": 0
  },
  {
    "id": 5,
    "question": "FRP composites are created using",
    "options": [
      "Plastic Polymer Resin",
      "Glass Polymer Resin",
      "Ceramic Polymer Resin",
      "Metal Polymer Resin"
    ],
    "correct": 0
  },
  {
    "id": 6,
    "question": "FRP composites are created through the combination of a plastic polymer resin with strong",
    "options": ["Fibers", "Glass", "Metal", "Ceramic"],
    "correct": 0
  },
  {
    "id": 7,
    "question": "Bio-composites are fabricated by combining ______ in a matrix material.",
    "options": ["Natural fibers", "Natural rubber", "Synthetic fibres", "Synthetic rubber"],
    "correct": 0
  },
  {
    "id": 8,
    "question": "This is an example of a natural bio composite",
    "options": ["Wood", "Rubber", "Cotton", "Jute"],
    "correct": 0
  },
  {
    "id": 9,
    "question": "Natural fibers are abundant and have",
    "options": ["Low harvesting costs", "High harvesting costs", "Low growth rate", "High growth rate"],
    "correct": 0
  },
  {
    "id": 10,
    "question": "Synthetic fibers have",
    "options": ["Recycling issues", "Production issues", "Transport issues", "Raw material issues"],
    "correct": 0
  },
  {
    "id": 11,
    "question": "Synthetic fibers generate",
    "options": ["Toxic byproducts", "Non-toxic byproducts", "No byproducts", "Neutral byproducts"],
    "correct": 0
  },
  {
    "id": 12,
    "question": "Biocomposites are made using",
    "options": ["Reinforcement and matrice", "Reinforcement and filler", "Matrice and thermosets", "Matrice and polymers"],
    "correct": 0
  },
  {
    "id": 13,
    "question": "This is not a natural fiber",
    "options": ["Isocyanate", "Cotton", "Hemp", "Flax"],
    "correct": 0
  },
  {
    "id": 14,
    "question": "Hybrid biocomposites are derived by",
    "options": ["Fibers and matrix blending", "Only fiber blending", "Only matrix blending", "Only polymer blending"],
    "correct": 0
  },
  {
    "id": 15,
    "question": "This is not expected in case of biocomposites",
    "options": ["Rottening", "Light weight", "Recyclability", "Local production"],
    "correct": 0
  },
  {
    "id": 16,
    "question": "The termite mounds sometimes have a diameter of _____ metres",
    "options": ["30", "40", "50", "60"],
    "correct": 0
  },
  {
    "id": 17,
    "question": "The termites will not use this for mound construction",
    "options": ["Wood", "Soil", "Saliva", "Dung"],
    "correct": 0
  },
  {
    "id": 18,
    "question": "Although the termite mound appears solid, the structure is incredibly",
    "options": ["Porous", "Non porous", "Wet", "Hot"],
    "correct": 0
  },
  {
    "id": 19,
    "question": "The termite mounds are often occupied by",
    "options": ["Snakes", "Rats", "Frogs", "Bats"],
    "correct": 0
  },
  {
    "id": 20,
    "question": "Termites mound chimneys use sunlight to heat and cool the structure and ventilate",
    "options": ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    "correct": 0
  },
  {
    "id": 21,
    "question": "Heat exchangers are devices designed to transfer heat between two or more",
    "options": ["All of these", "Vapors", "Gases", "Liquids"],
    "correct": 0
  },
  {
    "id": 22,
    "question": "The heat transferring process in heat exchangers occurs through which separator",
    "options": ["Solid", "Liquid", "Gas", "Vapour"],
    "correct": 0
  },
  {
    "id": 23,
    "question": "Which prevents the mixing of the fluids or direct fluid contact in heat exchangers",
    "options": ["Solid separator", "Liquid separator", "Gas separator", "Vapour separator"],
    "correct": 0
  },
  {
    "id": 24,
    "question": "In a heat exchanger, two fluids (hot and cold) flow in opposite directions. The type of fluid flow is",
    "options": ["Counter current", "Co-current", "Cross current", "Parallel current"],
    "correct": 0
  },
  {
    "id": 25,
    "question": "Heat exchangers prevent vehicle engines",
    "options": ["Overheat", "Overspeed", "Overcharge", "Overcool"],
    "correct": 0
  },
  {
    "id": 26,
    "question": "In large fish and aquatic mammals, core body temperature is maintained constant by",
    "options": ["Counter current heat exchange", "Concurrent heat exchange", "Net current exchange", "Anti current exchange"],
    "correct": 0
  },
  {
    "id": 27,
    "question": "The tuna fish has core body temperature as like",
    "options": ["Mammals", "Reptiles", "Insects", "Worms"],
    "correct": 0
  },
  {
    "id": 28,
    "question": "The tuna fish was often called as",
    "options": ["Warm blooded fish", "Cold blooded fish", "Slow moving fish", "Tiny fish"],
    "correct": 0
  },
  {
    "id": 29,
    "question": "Tuna fish while swims, higher amount of heat is generated in the core of the body due to",
    "options": ["Muscle action", "Nerve action", "Backbone action", "Blood vessel action"],
    "correct": 0
  },
  {
    "id": 30,
    "question": "The core body temperature of an animal may rise even up to _____ degree Celsius, while it is running?",
    "options": ["42", "82", "62", "72"],
    "correct": 0
  },
  {
    "id": 31,
    "question": "Who drew the first aircraft design art?",
    "options": ["Leonardo da Vinci", "Donatello", "Michelangelo", "Raphael"],
    "correct": 0
  },
  {
    "id": 32,
    "question": "The aircraft design art drawn during the 14th century was named as ________",
    "options": ["Helical air screw", "Elliptical air screw", "Rounded air screw", "Axial air screw"],
    "correct": 0
  },
  {
    "id": 33,
    "question": "The Wright brothers' first flight name is ________",
    "options": ["Flyer 1", "Trailer 1", "Arial 1", "Helical 1"],
    "correct": 0
  },
  {
    "id": 34,
    "question": "By observing the birds' flying mechanism, the Wright brothers were able to control their airplane by",
    "options": ["Wing warping method", "Wing wrapping method", "Wing folding method", "Wing stretching method"],
    "correct": 0
  },
  {
    "id": 35,
    "question": "The contour of bird wing design shows",
    "options": ["Minimum resistance for wind", "Maximum resistance for wind", "No resistance for wind", "Threshold resistance for wind"],
    "correct": 0
  },
  {
    "id": 36,
    "question": "The aspect ratio in the wing design is",
    "options": ["Length to width", "Width to length", "Length to thickness", "Width to thickness"],
    "correct": 0
  },
  {
    "id": 37,
    "question": "In the bird's wing the aspect ratio varies from",
    "options": ["1.5–18", "1.5–1.8", "15–18", "150–180"],
    "correct": 0
  },
  {
    "id": 38,
    "question": "As the aspect ratio increases in the wing design, the flight adaptability is",
    "options": ["Better", "Worse", "No change", "Cannot be determined"],
    "correct": 0
  },
  {
    "id": 39,
    "question": "When air moves over the wing, the air pressure above the wing",
    "options": ["Decreases", "Increases", "Remains same", "Cannot be determined"],
    "correct": 0
  },
  {
    "id": 40,
    "question": "When air moves over the wing, the air pressure below the wing",
    "options": ["Increases", "Decreases", "Remains same", "Cannot be determined"],
    "correct": 0
  },
  {
    "id": 41,
    "question": "The blades at the hind edge of the wings of an airplane are withdrawn while on",
    "options": ["Gliding", "Landing", "Take off", "On runway"],
    "correct": 0
  },
  {
    "id": 42,
    "question": "In the airplane, wing blades at the hind edge are extended and thrusted downward while",
    "options": ["Landing", "Take off", "Gliding", "On runway"],
    "correct": 0
  },
  {
    "id": 43,
    "question": "A bird can change its wing shape by the help of",
    "options": ["Feathers", "Legs", "Knees", "Beaks"],
    "correct": 0
  },
  {
    "id": 44,
    "question": "The inventor of the modern helicopter",
    "options": ["Igor Sikorsky", "Louis-Charles", "Jacques Breguet", "Wright brothers"],
    "correct": 0
  },
  {
    "id": 45,
    "question": "The helicopter analogy is with this living creature",
    "options": ["Dragonfly", "Butterfly", "Honey bee", "Birds"],
    "correct": 0
  },
  {
    "id": 46,
    "question": "How many sets of wings does the dragonfly consist of?",
    "options": ["Two", "Three", "Four", "One"],
    "correct": 0
  },
  {
    "id": 47,
    "question": "Which part serves to stabilize the helicopter during its flight?",
    "options": ["Tail rotor", "Rotor mast", "Rotor blades", "Tail boom"],
    "correct": 0
  },
  {
    "id": 48,
    "question": "Helicopter changes course by altering angle of attack by the help of",
    "options": ["Mechanical levers", "Electrical cables", "Landing skids", "Cockpits"],
    "correct": 0
  },
  {
    "id": 49,
    "question": "During generation of Bernoulli lift, the air moves _____ over the top of the wing compared to the bottom",
    "options": ["Faster", "Slower", "In the opposite direction", "In the same speed"],
    "correct": 0
  },
  {
    "id": 50,
    "question": "The high lift devices and control surfaces of airplane perform similar functions to which organ of birds?",
    "options": ["Wings", "Legs", "Neck", "Bill"],
    "correct": 0
  },
  {
    "id": 51,
    "question": "When dragonflies move forward, what provides them the propulsion?",
    "options": ["Rear wings", "Front wings", "Tail", "Legs"],
    "correct": 0
  },
  {
    "id": 52,
    "question": "When the dragonfly moves forward, the front set of wings gives the dragonfly",
    "options": ["Lift", "Propulsion", "Pressure", "Rotation"],
    "correct": 0
  },
  {
    "id": 53,
    "question": "Absence of what causes the helicopter to rotate about its own axis",
    "options": ["Tail rotor", "Rotor blades", "Wing sections", "Mechanical levers"],
    "correct": 0
  },
  {
    "id": 54,
    "question": "The dragonfly wings and the helicopter blades are designed in such a way that",
    "options": [
      "Air flows faster through the upper region of the wings",
      "Air flows slower through the upper region of the wings",
      "Air flows faster through the lower region of the wings",
      "Air flows slower through the lower region of the wings"
    ],
    "correct": 0
  },
  {
    "id": 55,
    "question": "Dragonfly adjusts the angle of attack on its wings by",
    "options": [
      "Transitioning its muscle to beat its wings in slightly different patterns",
      "By rotating about its own axis",
      "Fluttering the wings whilst flight",
      "By changing its mass"
    ],
    "correct": 0
  },
  {
    "id": 56,
    "question": "Blades of helicopter are made up of composite materials to prevent",
    "options": ["Cracking of blades under stress", "Altering of angle of attack", "Lift and propulsion", "Upward suction effect"],
    "correct": 0
  },
  {
    "id": 57,
    "question": "The air flow below the rotor blades is slower resulting in high pressure so total effect is that the helicopter is",
    "options": ["Pushed upwards", "Pushed downwards", "Pulled upwards", "Pulled downwards"],
    "correct": 0
  },
  {
    "id": 58,
    "question": "The civilian submarines are used for marine and freshwater research projects which is called as",
    "options": ["Oceanography", "Windography", "Hydrography", "Marinography"],
    "correct": 0
  },
  {
    "id": 59,
    "question": "The whale body contour almost resembles a",
    "options": ["Submarine", "Airplane", "Helicopter", "Cruise ship"],
    "correct": 0
  },
  {
    "id": 60,
    "question": "The major similarity between whale body and submarine is ________.",
    "options": ["Shape of body", "Colour", "Capacity", "Speed"],
    "correct": 0
  },
  {
    "id": 61,
    "question": "Who proposed the information theory in communication industry?",
    "options": ["Shannon", "Feynman", "Adleman", "Watson"],
    "correct": 0
  },
  {
    "id": 62,
    "question": "DNA backbone, outside the double helix, is made up of",
    "options": ["Phosphate and sugar", "Sugar and nitrogen", "Nitrogen and carbon", "Phosphate and nitrogen"],
    "correct": 0
  },
  {
    "id": 63,
    "question": "Which of the following statement is true related to DNA",
    "options": [
      "The two DNA strands are anti-parallel and complementary",
      "The two DNA strands are parallel and complementary",
      "The two DNA strands are parallel and non-complementary",
      "The two DNA strands are anti-parallel and non-complementary"
    ],
    "correct": 0
  },
  {
    "id": 64,
    "question": "This is the purine nitrogenous base of DNA",
    "options": ["Guanine", "Thymine", "Cytosine", "Uracil"],
    "correct": 0
  },
  {
    "id": 65,
    "question": "This is not the pyrimidine nitrogenous base",
    "options": ["Adenine", "Uracil", "Cytosine", "Thymine"],
    "correct": 0
  },
  {
    "id": 66,
    "question": "The idea that individual molecules could be used for computation was proposed by",
    "options": ["Feynman", "Shannon", "Adleman", "Watson"],
    "correct": 0
  },
  {
    "id": 67,
    "question": "The concept of DNA computing was introduced by",
    "options": ["Adleman", "Shannon", "Feynman", "Watson"],
    "correct": 0
  },
  {
    "id": 68,
    "question": "Dr. Adleman has written an article on solving HDP problem. Here HDP stands for",
    "options": [
      "Hamiltonian Directed Path Problem",
      "Highly Directed Path Problem",
      "Halwart Directional Path Problem",
      "Holts Directional Path Problem"
    ],
    "correct": 0
  },
  {
    "id": 69,
    "question": "Adleman put his theory of DNA computing to the test on a problem called the",
    "options": [
      "Travelling Salesman Problem (TSP)",
      "Tool Salesman Problem (TSP)",
      "Ribo Computing Problem (RCP)",
      "Machine Executing Problem (MEP)"
    ],
    "correct": 0
  },
  {
    "id": 70,
    "question": "Which is the limitation of DNA computing?",
    "options": [
      "Time consuming laboratory procedures",
      "Extremely dense information storage",
      "Enormous parallel computing possibilities",
      "Extraordinary energy efficiency"
    ],
    "correct": 0
  },
  {
    "id": 71,
    "question": "The science of using computational tools and systems to answer problems of biology is",
    "options": ["Bioinformatics", "Synthetic Biology", "Computational Biology", "Evolutionary Biology"],
    "correct": 0
  },
  {
    "id": 72,
    "question": "Developing theories, algorithms, and statistical models to analyze biological data is",
    "options": ["Computational Biology", "Synthetic Biology", "Bioinformatics", "Evolutionary Biology"],
    "correct": 0
  },
  {
    "id": 73,
    "question": "Disadvantage of DNA strands for computing is",
    "options": [
      "DNA is organic and decays. Experimentation thus must not be time-consuming.",
      "The two strands are complementary, hence unique.",
      "The four base pairs AGCT with triplet codes store enormous information.",
      "Complementary strands give low scope for error."
    ],
    "correct": 0
  },
  {
    "id": 74,
    "question": "This is not the hidden factor affecting complexity of DNA computers",
    "options": [
      "Complementarities of DNA make it unique for error corrections",
      "Arbitrary number of test tubes to be used for experiments",
      "Unrealistic assessment of how reactant concentrations scale with problem size",
      "DNA in vitro (in the lab) decays"
    ],
    "correct": 0
  },
  {
    "id": 75,
    "question": "The powerful computing power of DNA computers can be used in future for",
    "options": ["All of these", "Genetic programming", "Language systems", "Data encryption"],
    "correct": 0
  },
  {
    "id": 76,
    "question": "What is SONAR?",
    "options": [
      "Sound Navigation And Ranging",
      "Solar Navigation And Response",
      "Sound Navigation And Response",
      "Solar Navigation And Ranging"
    ],
    "correct": 0
  },
  {
    "id": 77,
    "question": "Which among the following is widely used in submarine applications",
    "options": ["SONAR", "RADAR", "LIDAR", "Electromagnetic waves"],
    "correct": 0
  },
  {
    "id": 78,
    "question": "Which creatures use sound waves to locate objects",
    "options": ["Bats", "Butterflies", "Dragonflies", "Eagles"],
    "correct": 0
  },
  {
    "id": 79,
    "question": "Bats sense their direction through",
    "options": ["Echolocation", "Sense of sight", "Wings", "Nose"],
    "correct": 0
  },
  {
    "id": 80,
    "question": "Along with the position information, bats can also discriminate objects based on",
    "options": ["All of these", "Shape", "Size", "Texture"],
    "correct": 0
  },
  {
    "id": 81,
    "question": "A pacemaker system consists of",
    "options": ["Pulse generator, leads", "Expansion generator, leads", "Atrium blocker, leads", "Ventricle blocker, leads"],
    "correct": 0
  },
  {
    "id": 82,
    "question": "The name given to the condition in which the electrical impulses may be blocked along the pathway through the heart is",
    "options": ["Heart block", "Heart attack", "Heart impulse", "Heart clog"],
    "correct": 0
  },
  {
    "id": 83,
    "question": "A single-chamber pacemaker paces",
    "options": ["Right/left atrium or right/left ventricle", "Left atrium only", "Right atrium only", "Right ventricle only"],
    "correct": 0
  },
  {
    "id": 84,
    "question": "The weight/mass of the pacemaker is about",
    "options": ["22 – 50 gms", "2.2 – 5 gms", "220 – 500 gms", "0.22 – 0.5 gms"],
    "correct": 0
  },
  {
    "id": 85,
    "question": "The dual-chamber pacemaker senses",
    "options": ["Both atrial and ventricular activity", "Only right atrial activity", "Only left ventricular activity", "Only right ventricle activity"],
    "correct": 0
  },
  {
    "id": 86,
    "question": "The biventricular-chamber pacemaker paces",
    "options": ["Right/left atrium and both right/left ventricle", "Left atrium only", "Right ventricle only", "Left ventricle only"],
    "correct": 0
  },
  {
    "id": 87,
    "question": "In which type of pacemaker does the patient's body serve as the grounding source",
    "options": ["Unipolar", "Bipolar", "Multipolar", "Non-polar"],
    "correct": 0
  },
  {
    "id": 88,
    "question": "In which type of pacemaker is there less chance for electromagnetic interference",
    "options": ["Bipolar", "Unipolar", "Multipolar", "Non-polar"],
    "correct": 0
  },
  {
    "id": 89,
    "question": "The insulated wire that carries the stimulus from a pulse generator to the heart in an artificial pacemaker is called",
    "options": ["Lead", "Pacer", "Generator", "Pulsar"],
    "correct": 0
  },
  {
    "id": 90,
    "question": "Leads in an artificial pacemaker are wires threaded through ________ and attached to the heart muscles carrying impulses",
    "options": ["Veins", "Arteries", "Aorta", "Vena cava"],
    "correct": 0
  },
  {
    "id": 91,
    "question": "The bionic eye provokes visual sensations in the brain by directly stimulating different parts of",
    "options": ["Optic nerve", "Cornea", "Eyelid", "Eye lens"],
    "correct": 0
  },
  {
    "id": 92,
    "question": "Age-related loss of central vision and blurred peripheral vision is called",
    "options": ["Macular degeneration", "Glaucoma", "Retinopathy", "Cataract"],
    "correct": 0
  },
  {
    "id": 93,
    "question": "The genetic eye disease where loss of peripheral vision occurs",
    "options": ["Retinitis Pigmentosa", "Glaucoma", "Retinopathy", "Macular degeneration"],
    "correct": 0
  },
  {
    "id": 94,
    "question": "The two medical conditions of the eye that the bionic eye aims to address are",
    "options": [
      "Macular degeneration and Retinitis Pigmentosa",
      "Retinitis Pigmentosa and Retinopathy",
      "Glaucoma and Cataract",
      "Macular degeneration and Retinopathy"
    ],
    "correct": 0
  },
  {
    "id": 95,
    "question": "Cochlear implant captures sound and turns it into digital code with the help of",
    "options": ["Sound processor", "Stimulator", "Transmitter", "Microphone"],
    "correct": 0
  },
  {
    "id": 96,
    "question": "The cochlear technology is to help people who",
    "options": [
      "All of these",
      "Have moderate hearing loss in both ears",
      "Have little or no benefit from hearing aid",
      "Have 50% or less sentence recognition test score"
    ],
    "correct": 0
  },
  {
    "id": 97,
    "question": "This is worn behind the ear or on the body, captures sound and turns it into digital code",
    "options": ["Sound processor", "Battery", "Transmitting coil", "Electrode array"],
    "correct": 0
  },
  {
    "id": 98,
    "question": "Choose the correct answer for which the benefit of a cochlear implant for a hearing-impaired person is not true",
    "options": [
      "Cannot focus better when in noisy environment",
      "Feel safer",
      "Reconnect with missed sounds",
      "Hear well"
    ],
    "correct": 0
  },
  {
    "id": 99,
    "question": "Since 1972 more than ________ different cochlear implants have been done.",
    "options": ["16", "17", "18", "19"],
    "correct": 0
  },
  {
    "id": 100,
    "question": "The hearing aids in the ear",
    "options": ["Make sound louder", "Make sound smoother", "Make sound silent", "Make sound noiseless"],
    "correct": 0
  }
];


        // Admin credentials
        this.adminCredentials = {
            username: "WHITEDEV",
            password: "HAREKRSNA"
        };

        // Quiz state
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.studentName = '';
        this.startTime = null;
        this.endTime = null;
        this.timer = null;
        this.timeRemaining = 20 * 60; // 20 minutes in seconds
        this.results = null;

        // Wait for DOM to be fully ready before initializing
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('Initializing Biology Quiz...');
        this.loadQuizData();
        this.setupEventListeners();
        this.showScreen('welcomeScreen');
        
        // Focus the name input after a brief delay
        setTimeout(() => {
            const nameInput = document.getElementById('studentName');
            if (nameInput) {
                nameInput.focus();
                console.log('Name input focused');
            }
        }, 500);
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Welcome screen
        this.setupWelcomeScreen();
        
        // Quiz navigation
        this.setupQuizNavigation();

        // Results and review screens
        this.setupResultsScreen();
        this.setupReviewScreen();

        // Admin functionality
        this.setupAdminPanel();
    }

    setupWelcomeScreen() {
        const startQuizBtn = document.getElementById('startQuiz');
        const nameInput = document.getElementById('studentName');
        
        if (startQuizBtn) {
            startQuizBtn.onclick = () => {
                console.log('Start quiz clicked');
                this.startQuiz();
            };
            console.log('Start quiz button listener attached');
        }
        
        if (nameInput) {
            nameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.startQuiz();
                }
            });
            
            // Ensure input is working
            nameInput.addEventListener('input', (e) => {
                console.log('Name input changed:', e.target.value);
            });
        }
    }

    setupQuizNavigation() {
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        const submitBtn = document.getElementById('submitQuiz');
        
        if (prevBtn) {
            prevBtn.onclick = () => {
                console.log('Previous question clicked');
                this.navigateQuestion(-1);
            };
        }
        
        if (nextBtn) {
            nextBtn.onclick = () => {
                console.log('Next question clicked');
                this.navigateQuestion(1);
            };
        }
        
        if (submitBtn) {
            submitBtn.onclick = () => {
                console.log('Submit quiz clicked');
                this.submitQuiz();
            };
        }
    }

    setupResultsScreen() {
        const reviewBtn = document.getElementById('reviewAnswers');
        const retakeBtn = document.getElementById('retakeQuiz');
        
        if (reviewBtn) {
            reviewBtn.onclick = () => {
                console.log('Review answers clicked');
                this.showReviewScreen();
            };
        }
        
        if (retakeBtn) {
            retakeBtn.onclick = () => {
                console.log('Retake quiz clicked');
                this.retakeQuiz();
            };
        }
    }

    setupReviewScreen() {
        const backToResultsBtn = document.getElementById('backToResults');
        
        if (backToResultsBtn) {
            backToResultsBtn.onclick = () => {
                console.log('Back to results clicked');
                this.showResults();
            };
        }
    }

    setupAdminPanel() {
        const adminGear = document.getElementById('adminGear');
        const closeAdminBtn = document.getElementById('closeAdminModal');
        const cancelAdminBtn = document.getElementById('cancelAdminLogin');
        const adminLoginBtn = document.getElementById('adminLogin');
        const adminLogoutBtn = document.getElementById('adminLogout');
        const exportBtn = document.getElementById('exportData');
        const adminModal = document.getElementById('adminModal');
        const adminPasswordInput = document.getElementById('adminPassword');
        
        if (adminGear) {
            adminGear.onclick = () => {
                console.log('Admin gear clicked');
                this.showAdminModal();
            };
            console.log('Admin gear listener attached');
        }
        
        if (closeAdminBtn) {
            closeAdminBtn.onclick = () => this.hideAdminModal();
        }
        
        if (cancelAdminBtn) {
            cancelAdminBtn.onclick = () => this.hideAdminModal();
        }
        
        if (adminLoginBtn) {
            adminLoginBtn.onclick = () => this.handleAdminLogin();
        }
        
        if (adminLogoutBtn) {
            adminLogoutBtn.onclick = () => this.adminLogout();
        }
        
        if (exportBtn) {
            exportBtn.onclick = () => this.exportData();
        }

        // Modal close on backdrop click
        if (adminModal) {
            adminModal.addEventListener('click', (e) => {
                if (e.target === adminModal) {
                    this.hideAdminModal();
                }
            });
        }

        // Enter key for admin password
        if (adminPasswordInput) {
            adminPasswordInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleAdminLogin();
                }
            });
        }
    }

    loadQuizData() {
        const savedData = localStorage.getItem('biologyQuizData');
        if (!savedData) {
            localStorage.setItem('biologyQuizData', JSON.stringify([]));
        }
    }

    startQuiz() {
        console.log('Starting quiz...');
        const nameInput = document.getElementById('studentName');
        const name = nameInput ? nameInput.value.trim() : '';
        
        console.log('Name entered:', name);
        
        if (!name) {
            alert('Please enter your name to start the quiz.');
            if (nameInput) {
                nameInput.focus();
            }
            return;
        }

        this.studentName = name;
        this.setupQuiz();
        this.showScreen('quizScreen');
        this.startTimer();
    }

    setupQuiz() {
        console.log('Setting up quiz...');
        // Randomize questions - select all 40 questions and shuffle them
        this.currentQuestions = [...this.questionBank].sort(() => Math.random() - 0.5);
        this.currentQuestionIndex = 0;
        this.userAnswers = {};
        this.startTime = new Date();
        
        const totalQuestionsEl = document.getElementById('totalQuestions');
        if (totalQuestionsEl) {
            totalQuestionsEl.textContent = this.currentQuestions.length;
        }
        this.displayQuestion();
    }

    startTimer() {
        this.timeRemaining = 20 * 60; // Reset to 20 minutes
        this.updateTimerDisplay();
        
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();
            
            const timerEl = document.querySelector('.timer');
            if (this.timeRemaining <= 300 && timerEl) { // 5 minutes warning
                timerEl.classList.add('warning');
            }
            
            if (this.timeRemaining <= 0) {
                this.submitQuiz();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        const timeDisplayEl = document.getElementById('timeDisplay');
        if (timeDisplayEl) {
            timeDisplayEl.textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    displayQuestion() {
        console.log('Displaying question', this.currentQuestionIndex + 1);
        const question = this.currentQuestions[this.currentQuestionIndex];
        const questionNumber = this.currentQuestionIndex + 1;
        
        const currentQuestionEl = document.getElementById('currentQuestion');
        const questionTextEl = document.getElementById('questionText');
        
        if (currentQuestionEl) {
            currentQuestionEl.textContent = questionNumber;
        }
        
        if (questionTextEl) {
            questionTextEl.textContent = question.question;
        }
        
        // Update progress bar
        const progress = (questionNumber / this.currentQuestions.length) * 100;
        const progressFillEl = document.getElementById('progressFill');
        if (progressFillEl) {
            progressFillEl.style.width = `${progress}%`;
        }
        
        // Display options
        this.displayOptions(question);
        
        // Update navigation buttons
        this.updateNavigationButtons();
    }

    displayOptions(question) {
        const optionsContainer = document.getElementById('optionsContainer');
        if (!optionsContainer) return;
        
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.dataset.value = index;
            
            const isSelected = this.userAnswers[question.id] === index;
            if (isSelected) {
                optionElement.classList.add('selected');
            }
            
            optionElement.innerHTML = `
                <span class="option-label">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;
            
            optionElement.onclick = () => {
                console.log('Option selected:', index);
                this.selectAnswer(question.id, index);
            };
            
            optionsContainer.appendChild(optionElement);
        });
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        const submitBtn = document.getElementById('submitQuiz');
        
        if (prevBtn) {
            prevBtn.style.display = this.currentQuestionIndex > 0 ? 'inline-flex' : 'none';
        }
        
        const isLastQuestion = this.currentQuestionIndex === this.currentQuestions.length - 1;
        
        if (nextBtn) {
            nextBtn.style.display = isLastQuestion ? 'none' : 'inline-flex';
        }
        
        if (submitBtn) {
            submitBtn.style.display = isLastQuestion ? 'inline-flex' : 'none';
        }
    }

    selectAnswer(questionId, answerIndex) {
        this.userAnswers[questionId] = answerIndex;
        
        // Update visual selection
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        const selectedOption = document.querySelector(`[data-value="${answerIndex}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }
    }

    navigateQuestion(direction) {
        const newIndex = this.currentQuestionIndex + direction;
        if (newIndex >= 0 && newIndex < this.currentQuestions.length) {
            this.currentQuestionIndex = newIndex;
            this.displayQuestion();
        }
    }

    submitQuiz() {
        console.log('Submitting quiz...');
        if (this.timer) {
            clearInterval(this.timer);
        }
        this.endTime = new Date();
        this.calculateResults();
        this.saveQuizData();
        this.showResults();
    }

    calculateResults() {
        let correct = 0;
        let wrong = 0;
        let unanswered = 0;
        
        this.currentQuestions.forEach(question => {
            const userAnswer = this.userAnswers[question.id];
            if (userAnswer === undefined) {
                unanswered++;
            } else if (userAnswer === question.correct) {
                correct++;
            } else {
                wrong++;
            }
        });
        
        this.results = {
            correct,
            wrong,
            unanswered,
            total: this.currentQuestions.length,
            percentage: Math.round((correct / this.currentQuestions.length) * 100),
            timeTaken: this.endTime - this.startTime
        };

        console.log('Results calculated:', this.results);
    }

    showResults() {
        console.log('Showing results...');
        const { correct, wrong, unanswered, percentage, timeTaken } = this.results;
        
        const scorePercentEl = document.getElementById('scorePercent');
        const resultStudentNameEl = document.getElementById('resultStudentName');
        const correctAnswersEl = document.getElementById('correctAnswers');
        const wrongAnswersEl = document.getElementById('wrongAnswers');
        const unansweredQuestionsEl = document.getElementById('unansweredQuestions');
        const timeTakenEl = document.getElementById('timeTaken');
        
        if (scorePercentEl) scorePercentEl.textContent = `${percentage}%`;
        if (resultStudentNameEl) resultStudentNameEl.textContent = this.studentName;
        if (correctAnswersEl) correctAnswersEl.textContent = correct;
        if (wrongAnswersEl) wrongAnswersEl.textContent = wrong;
        if (unansweredQuestionsEl) unansweredQuestionsEl.textContent = unanswered;
        
        const timeMinutes = Math.floor(timeTaken / 60000);
        const timeSeconds = Math.floor((timeTaken % 60000) / 1000);
        if (timeTakenEl) {
            timeTakenEl.textContent = `${timeMinutes}:${timeSeconds.toString().padStart(2, '0')}`;
        }
        
        // Update score circle gradient
        const scoreCircle = document.querySelector('.score-circle');
        if (scoreCircle) {
            const gradientPercent = (percentage / 100) * 360;
            scoreCircle.style.background = 
                `conic-gradient(var(--color-primary) ${gradientPercent}deg, rgba(50, 184, 198, 0.1) ${gradientPercent}deg)`;
        }
        
        this.showScreen('resultsScreen');
    }

    showReviewScreen() {
        console.log('Showing review screen...');
        const { correct, wrong, unanswered } = this.results;
        
        // Update review summary
        const reviewCorrectEl = document.getElementById('reviewCorrect');
        const reviewWrongEl = document.getElementById('reviewWrong');
        const reviewUnansweredEl = document.getElementById('reviewUnanswered');
        
        if (reviewCorrectEl) reviewCorrectEl.textContent = correct;
        if (reviewWrongEl) reviewWrongEl.textContent = wrong;
        if (reviewUnansweredEl) reviewUnansweredEl.textContent = unanswered;
        
        // Generate review content
        this.generateReviewContent();
        this.showScreen('reviewScreen');
    }

    generateReviewContent() {
        const reviewContainer = document.getElementById('reviewContainer');
        if (!reviewContainer) return;
        
        reviewContainer.innerHTML = '';
        
        this.currentQuestions.forEach((question, index) => {
            const userAnswer = this.userAnswers[question.id];
            const isCorrect = userAnswer === question.correct;
            const isUnanswered = userAnswer === undefined;
            
            let status = 'unanswered';
            let statusIcon = '❓';
            if (!isUnanswered) {
                status = isCorrect ? 'correct' : 'wrong';
                statusIcon = isCorrect ? '✅' : '❌';
            }
            
            const reviewQuestion = document.createElement('div');
            reviewQuestion.className = `review-question ${status}`;
            
            let optionsHTML = '';
            question.options.forEach((option, optionIndex) => {
                const isCorrectOption = optionIndex === question.correct;
                const isUserOption = optionIndex === userAnswer;
                
                let optionClass = '';
                let optionIcon = '';
                
                if (isCorrectOption) {
                    optionClass = 'correct';
                    optionIcon = '✅';
                } else if (isUserOption && !isCorrectOption) {
                    optionClass = 'user-wrong';
                    optionIcon = '❌';
                }
                
                optionsHTML += `
                    <div class="review-option ${optionClass}">
                        <span class="review-option-label">${String.fromCharCode(65 + optionIndex)}</span>
                        <span class="review-option-text">${option}</span>
                        ${optionIcon ? `<span class="review-option-icon">${optionIcon}</span>` : ''}
                    </div>
                `;
            });
            
            reviewQuestion.innerHTML = `
                <div class="review-question-header">
                    <span class="review-question-number">Q${index + 1}</span>
                    <span class="review-status-icon">${statusIcon}</span>
                </div>
                <div class="review-question-text">${question.question}</div>
                <div class="review-options">
                    ${optionsHTML}
                </div>
            `;
            
            reviewContainer.appendChild(reviewQuestion);
        });
    }

    saveQuizData() {
        const quizData = JSON.parse(localStorage.getItem('biologyQuizData') || '[]');
        
        const newEntry = {
            name: this.studentName,
            score: this.results.percentage,
            correct: this.results.correct,
            wrong: this.results.wrong,
            unanswered: this.results.unanswered,
            timeTaken: this.results.timeTaken,
            date: new Date().toISOString(),
            answers: { ...this.userAnswers }
        };
        
        quizData.push(newEntry);
        localStorage.setItem('biologyQuizData', JSON.stringify(quizData));
        console.log('Quiz data saved');
    }

    retakeQuiz() {
        this.userAnswers = {};
        this.currentQuestionIndex = 0;
        this.results = null;
        const timerEl = document.querySelector('.timer');
        if (timerEl) {
            timerEl.classList.remove('warning');
        }
        this.showScreen('welcomeScreen');
        const nameInput = document.getElementById('studentName');
        if (nameInput) {
            nameInput.value = '';
            setTimeout(() => nameInput.focus(), 100);
        }
    }

    showScreen(screenId) {
        console.log('Showing screen:', screenId);
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    // Admin functionality
    showAdminModal() {
        console.log('Showing admin modal...');
        const adminModal = document.getElementById('adminModal');
        if (adminModal) {
            adminModal.classList.remove('hidden');
            const usernameInput = document.getElementById('adminUsername');
            if (usernameInput) {
                setTimeout(() => usernameInput.focus(), 100);
            }
        }
    }

    hideAdminModal() {
        const adminModal = document.getElementById('adminModal');
        const adminError = document.getElementById('adminError');
        const adminUsername = document.getElementById('adminUsername');
        const adminPassword = document.getElementById('adminPassword');
        
        if (adminModal) adminModal.classList.add('hidden');
        if (adminError) adminError.classList.add('hidden');
        if (adminUsername) adminUsername.value = '';
        if (adminPassword) adminPassword.value = '';
    }

    handleAdminLogin() {
        const usernameInput = document.getElementById('adminUsername');
        const passwordInput = document.getElementById('adminPassword');
        const errorElement = document.getElementById('adminError');
        
        const username = usernameInput ? usernameInput.value : '';
        const password = passwordInput ? passwordInput.value : '';
        
        if (username === this.adminCredentials.username && password === this.adminCredentials.password) {
            this.hideAdminModal();
            this.showAdminDashboard();
        } else {
            if (errorElement) {
                errorElement.textContent = 'Invalid username or password';
                errorElement.classList.remove('hidden');
            }
        }
    }

    showAdminDashboard() {
        this.loadAdminData();
        this.showScreen('adminScreen');
    }

    loadAdminData() {
        const quizData = JSON.parse(localStorage.getItem('biologyQuizData') || '[]');
        
        // Calculate statistics
        const totalParticipants = quizData.length;
        const averageScore = totalParticipants > 0 
            ? Math.round(quizData.reduce((sum, entry) => sum + entry.score, 0) / totalParticipants)
            : 0;
        const completionRate = 100; // All entries are completed quizzes
        
        const totalParticipantsEl = document.getElementById('totalParticipants');
        const averageScoreEl = document.getElementById('averageScore');
        const completionRateEl = document.getElementById('completionRate');
        
        if (totalParticipantsEl) totalParticipantsEl.textContent = totalParticipants;
        if (averageScoreEl) averageScoreEl.textContent = `${averageScore}%`;
        if (completionRateEl) completionRateEl.textContent = `${completionRate}%`;
        
        // Populate table
        const tbody = document.getElementById('participantTableBody');
        if (tbody) {
            tbody.innerHTML = '';
            
            quizData.forEach(entry => {
                const row = document.createElement('tr');
                const date = new Date(entry.date).toLocaleDateString();
                const timeTakenMinutes = Math.floor(entry.timeTaken / 60000);
                const timeTakenSeconds = Math.floor((entry.timeTaken % 60000) / 1000);
                const timeDisplay = `${timeTakenMinutes}:${timeTakenSeconds.toString().padStart(2, '0')}`;
                
                row.innerHTML = `
                    <td>${entry.name}</td>
                    <td>${entry.score}%</td>
                    <td>${entry.correct}</td>
                    <td>${entry.wrong}</td>
                    <td>${entry.unanswered}</td>
                    <td>${timeDisplay}</td>
                    <td>${date}</td>
                `;
                tbody.appendChild(row);
            });
        }
    }

    adminLogout() {
        this.showScreen('welcomeScreen');
    }

    exportData() {
        const quizData = JSON.parse(localStorage.getItem('biologyQuizData') || '[]');
        
        if (quizData.length === 0) {
            alert('No data to export');
            return;
        }
        
        // Create CSV content
        const headers = ['Name', 'Score (%)', 'Correct', 'Wrong', 'Unanswered', 'Time Taken', 'Date'];
        const csvContent = [
            headers.join(','),
            ...quizData.map(entry => {
                const date = new Date(entry.date).toLocaleDateString();
                const timeTakenMinutes = Math.floor(entry.timeTaken / 60000);
                const timeTakenSeconds = Math.floor((entry.timeTaken % 60000) / 1000);
                const timeDisplay = `${timeTakenMinutes}:${timeTakenSeconds.toString().padStart(2, '0')}`;
                
                return [
                    `"${entry.name}"`,
                    entry.score,
                    entry.correct,
                    entry.wrong,
                    entry.unanswered,
                    timeDisplay,
                    date
                ].join(',');
            })
        ].join('\n');
        
        // Download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `biology_quiz_data_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Initialize the application - Ensure DOM is fully loaded
let quizApp;

function initializeQuiz() {
    if (!quizApp) {
        quizApp = new BiologyQuiz();
        console.log('Biology Quiz initialized successfully');
    }
}

// Multiple initialization methods to ensure it works
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeQuiz);
} else {
    initializeQuiz();
}

// Fallback initialization
window.addEventListener('load', () => {
    if (!quizApp) {
        initializeQuiz();
    }
});