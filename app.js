/* ============================
   MODULES ARRAY (PART 1)
============================ */

const modules = [
  {
    id: 1,
    title: "Module 1: Orientation & Your Role",
    short: "Understand your role, limits, and when to call the nurse.",
    content: `
      <h3>Module 1: Orientation & Your Role</h3>
      <p>You are part of a healthcare team caring for a medically fragile child at home.</p>

      <h4>Your Role</h4>
      <ul>
        <li>Follow the care plan exactly</li>
        <li>Perform only tasks you were trained and approved to do</li>
        <li>Report any changes in the child’s condition</li>
      </ul>

      <h4>What You Cannot Do</h4>
      <ul>
        <li>Change treatments on your own</li>
        <li>Give medications not approved</li>
        <li>Ignore symptoms or delay reporting</li>
      </ul>

      <h4>When to Call the Nurse</h4>
      <ul>
        <li>Fever, breathing issues, vomiting</li>
        <li>Equipment problems</li>
        <li>Any change from normal</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "What is the main role of a home health aide?",
          options: [
            "Prescribe medication",
            "Provide care under RN supervision",
            "Perform surgery",
            "Diagnose diseases"
          ],
          correctIndex: 1
        },
        {
          text: "Which Florida code sets the training standard for medically fragile children?",
          options: ["FAC 59A8.0099", "FAC 10B4.005", "CMS Part 2", "OSHA 1910"],
          correctIndex: 0
        },
        {
          text: "Caregivers must attend what percentage of training?",
          options: ["50%", "75%", "90%", "100%"],
          correctIndex: 3
        },
        {
          text: "Who supervises the home health aide’s work?",
          options: ["Family only", "RN", "Physician only", "Agency owner"],
          correctIndex: 1
        },
        {
          text: "Which of the following is part of a caregiver’s professional responsibility?",
          options: ["Document care", "Diagnose illness", "Prescribe medications", "Perform surgery"],
          correctIndex: 0
        },
        {
          text: "Home health aides must maintain:",
          options: ["Personal opinions in documentation", "Confidentiality", "Social media updates", "Photo records"],
          correctIndex: 1
        },
        {
          text: "Which action is outside the aide’s scope of practice?",
          options: [
            "Feeding via G-tube",
            "Administering medications without RN orders",
            "Measuring vital signs",
            "Assisting with hygiene"
          ],
          correctIndex: 1
        },
        {
          text: "Training for medically fragile children includes:",
          options: [
            "Only classroom lectures",
            "Classroom + skills lab + clinical",
            "Only online videos",
            "Only exams"
          ],
          correctIndex: 1
        },
        {
          text: "What is a medically fragile child?",
          options: [
            "Child with temporary illness",
            "Child requiring specialized nursing care",
            "Healthy child",
            "Child with minor injuries"
          ],
          correctIndex: 1
        },
        {
          text: "Professional boundaries include:",
          options: [
            "Social media contact with families",
            "Keeping personal opinions separate",
            "Ignoring RN instructions",
            "Sharing medical records publicly"
          ],
          correctIndex: 1
        }
      ]
    }
  },

  {
    id: 2,
    title: "Module 2: Infection Control",
    short: "Learn handwashing, PPE, and how to prevent infection.",
    content: `
      <h3>Module 2: Infection Control</h3>
      <p>Children with medical needs are at high risk for infection.</p>

      <h4>Proper Handwashing (20 seconds)</h4>
      <ol>
        <li>Wet hands</li>
        <li>Apply soap</li>
        <li>Scrub all areas (between fingers, nails)</li>
        <li>Rinse</li>
        <li>Dry with clean towel</li>
      </ol>

      <h4>PPE (Personal Protective Equipment)</h4>
      <ul>
        <li>Gloves → body fluids</li>
        <li>Mask → respiratory care</li>
        <li>Gown → high-risk exposure</li>
      </ul>

      <h4>NEVER:</h4>
      <ul>
        <li>Reuse gloves</li>
        <li>Skip handwashing</li>
        <li>Touch clean supplies with dirty hands</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Hand hygiene must be performed:",
          options: ["Before care", "After care", "Only when gloves are used", "Only if hands look dirty"],
          correctIndices: [0, 1]
        },
        {
          text: "Standard precautions are designed to protect:",
          options: ["The RN only", "Patients & caregivers", "Families only", "Visitors"],
          correctIndex: 1
        },
        {
          text: "Gloves should be changed:",
          options: ["Between tasks", "Once per shift", "Every hour", "Never"],
          correctIndex: 0
        },
        {
          text: "PPE stands for:",
          options: [
            "Personal protective equipment",
            "Patient protection equipment",
            "Pediatric protection essentials",
            "Preventive patient equipment"
          ],
          correctIndex: 0
        },
        {
          text: "Proper glove removal is important to:",
          options: ["Save gloves", "Avoid contamination", "Reduce training time", "None"],
          correctIndex: 1
        },
        {
          text: "Hand sanitizer can replace handwashing when:",
          options: ["Hands are visibly dirty", "No visible dirt present", "Gloves are worn", "Eating"],
          correctIndex: 1
        },
        {
          text: "Cleaning spills immediately is important to:",
          options: ["Reduce infection risk", "Avoid chores", "Save PPE", "Avoid reporting"],
          correctIndex: 0
        },
        {
          text: "Home safety hazards include all except:",
          options: ["Wet floors", "Cluttered pathways", "Supervised activity", "Electrical cords"],
          correctIndex: 2
        },
        {
          text: "Fire extinguishers should be:",
          options: ["Locked away", "Accessible", "Removed from home", "None"],
          correctIndex: 1
        },
        {
          text: "Which is a common infection transmission route?",
          options: ["Airborne droplets", "Thinking about germs", "Social media", "Telephones only"],
          correctIndex: 0
        }
      ]
    }
  },

  {
    id: 3,
    title: "Module 3: Basic Care",
    short: "Learn daily care tasks, positioning, and vital signs.",
    content: `
      <h3>Module 3: Basic Care</h3>

      <h4>Daily Care Tasks</h4>
      <ul>
        <li>Bathing</li>
        <li>Oral care</li>
        <li>Hair and skin care</li>
      </ul>

      <h4>Positioning</h4>
      <ul>
        <li>Turn child every 2 hours (if immobile)</li>
        <li>Prevent bedsores</li>
        <li>Keep head elevated when needed</li>
      </ul>

      <h4>Vital Signs</h4>
      <p>You will learn to check:</p>
      <ul>
        <li>Temperature</li>
        <li>Pulse</li>
        <li>Breathing</li>
      </ul>
      <p><strong>Report abnormal readings immediately.</strong></p>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Which vital sign measures oxygenation?",
          options: ["Respirations", "Pulse oximetry", "Temperature", "Blood pressure"],
          correctIndex: 1
        },
        {
          text: "A sudden drop in oxygen saturation should be:",
          options: ["Ignored", "Reported to RN", "Documented later", "Assumed normal"],
          correctIndex: 1
        },
        {
          text: "Normal infant heart rate is approximately:",
          options: ["40–60 bpm", "80–120 bpm", "100–160 bpm", "200–220 bpm"],
          correctIndex: 2
        },
        {
          text: "Respirations should be counted:",
          options: ["For 15 seconds", "Full minute", "Only when abnormal", "Every hour"],
          correctIndex: 1
        },
        {
          text: "Temperature can be measured via:",
          options: ["Oral", "Axillary", "Rectal", "All of the above"],
          correctIndex: 3
        },
        {
          text: "When observing breathing, the caregiver should watch:",
          options: ["Chest rise", "Feet movement", "Facial expression", "Hair movement"],
          correctIndex: 0
        },
        {
          text: "Which is abnormal for a child?",
          options: ["Pulse 120 in toddler", "O2 85%", "Temp 98.6°F", "Respiration 22/min"],
          correctIndex: 1
        },
        {
          text: "Which action is appropriate if vitals are abnormal?",
          options: ["Ignore", "Notify RN", "Document only", "Call 911 immediately"],
          correctIndex: 1
        },
        {
          text: "Which vital sign indicates heart function?",
          options: ["Temperature", "Pulse", "Oxygen", "Skin color"],
          correctIndex: 1
        },
        {
          text: "When recording vitals, include:",
          options: ["Time", "Measurement", "Child response", "Favorite color"],
          correctIndices: [0, 1, 2]
        }
      ]
    }
  },
];
/* ============================
   MODULES ARRAY (PART 2)
============================ */

modules.push(
  {
    id: 4,
    title: "Module 4: Pediatric Care",
    short: "Learn how children differ medically and how to communicate effectively.",
    content: `
      <h3>Module 4: Pediatric Care</h3>

      <h4>Children Are Different</h4>
      <ul>
        <li>Smaller airways</li>
        <li>Faster heart rates</li>
        <li>May not be able to explain symptoms</li>
      </ul>

      <h4>Communication Tips</h4>
      <ul>
        <li>Use simple words</li>
        <li>Watch body language</li>
        <li>Involve parents (if not you)</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Children have:",
          options: ["Larger airways", "Smaller airways", "Same airway size as adults", "No airway differences"],
          correctIndex: 1
        },
        {
          text: "A good communication strategy is:",
          options: ["Using complex medical terms", "Ignoring body language", "Using simple words", "Avoiding parents"],
          correctIndex: 2
        },
        {
          text: "Children may struggle to:",
          options: ["Explain symptoms", "Eat food", "Sleep at night", "Grow hair"],
          correctIndex: 0
        },
        {
          text: "Which heart rate is normal for infants?",
          options: ["40–60 bpm", "100–160 bpm", "20–30 bpm", "200–220 bpm"],
          correctIndex: 1
        },
        {
          text: "Why do children decompensate faster?",
          options: ["Smaller airways", "Weaker immune system", "Slower metabolism", "Stronger lungs"],
          correctIndex: 0
        },
        {
          text: "Which is a sign a child cannot verbalize discomfort?",
          options: ["Crying", "Withdrawing", "Irritability", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Parents should be involved because:",
          options: [
            "They know the child best",
            "They can explain symptoms",
            "They understand baseline behavior",
            "All of the above"
          ],
          correctIndex: 3
        },
        {
          text: "Which communication method works best for young children?",
          options: ["Long explanations", "Simple words", "Medical terminology", "Ignoring questions"],
          correctIndex: 1
        },
        {
          text: "Which is a pediatric difference?",
          options: ["Faster heart rates", "Slower breathing", "Larger lungs", "Adult‑level communication"],
          correctIndex: 0
        },
        {
          text: "When unsure about a child's symptoms, you should:",
          options: ["Guess", "Ignore", "Ask the parent or RN", "Wait until later"],
          correctIndex: 2
        }
      ]
    }
  },

  {
    id: 5,
    title: "Module 5: Feeding & Nutrition",
    short: "Learn oral feeding safety, aspiration signs, and G‑tube feeding steps.",
    content: `
      <h3>Module 5: Feeding & Nutrition</h3>

      <h4>Oral Feeding Safety</h4>
      <ul>
        <li>Sit child upright</li>
        <li>Feed slowly</li>
        <li>Watch for choking</li>
      </ul>

      <h4>Signs of Aspiration</h4>
      <ul>
        <li>Coughing</li>
        <li>Gagging</li>
        <li>Blue lips</li>
      </ul>
      <p><strong>STOP feeding and report immediately.</strong></p>

      <h4>G‑Tube Feeding (Step-by-Step)</h4>
      <ol>
        <li>Wash hands</li>
        <li>Check tube placement (as trained)</li>
        <li>Flush tube</li>
        <li>Give feeding slowly</li>
        <li>Flush again</li>
        <li>Keep child upright 30–60 minutes</li>
      </ol>

      <h4>NEVER:</h4>
      <ul>
        <li>Force feeding</li>
        <li>Skip flushing</li>
        <li>Ignore leakage or redness</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Oral feeding should be done with the child:",
          options: ["Lying flat", "Upright", "Sideways", "In bed"],
          correctIndex: 1
        },
        {
          text: "Before feeding, tube placement should be:",
          options: ["Guessed", "Verified per policy", "Ignored", "Checked by a sibling"],
          correctIndex: 1
        },
        {
          text: "G‑tube feedings must be flushed:",
          options: ["Before and after feeding", "Only before feeding", "Only after feeding", "Never"],
          correctIndex: 0
        },
        {
          text: "Signs of aspiration include:",
          options: ["Coughing", "Gagging", "Blue lips", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Which prevents aspiration?",
          options: ["Feeding quickly", "Feeding upright", "Ignoring coughing", "Lying flat"],
          correctIndex: 1
        },
        {
          text: "Which is NOT correct practice?",
          options: ["Wash hands", "Check placement", "Feed child while flat", "Flush tube"],
          correctIndex: 2
        },
        {
          text: "Signs of feeding intolerance include:",
          options: ["Vomiting", "Distress", "Cyanosis", "All of the above"],
          correctIndex: 3
        },
        {
          text: "G‑tube site care includes:",
          options: ["Cleaning daily", "Checking for redness", "Ignoring leakage", "Using soap & water"],
          correctIndices: [0, 1, 3]
        },
        {
          text: "Who can change the feeding formula?",
          options: ["Home health aide", "RN or per order", "Parent only", "Anyone"],
          correctIndex: 1
        },
        {
          text: "Positioning during feeding prevents:",
          options: ["Aspiration", "Overfeeding", "Skin breakdown", "Comfort"],
          correctIndices: [0, 3]
        }
      ]
    }
  },

  {
    id: 6,
    title: "Module 6: Medication Safety",
    short: "Learn the 5 Rights and safe medication assistance rules.",
    content: `
      <h3>Module 6: Medication Safety</h3>

      <h4>The 5 Rights</h4>
      <ul>
        <li>Right patient</li>
        <li>Right medication</li>
        <li>Right dose</li>
        <li>Right time</li>
        <li>Right route</li>
      </ul>

      <h4>Your Role</h4>
      <ul>
        <li>Assist only as trained</li>
        <li>Document immediately</li>
      </ul>

      <h4>NEVER:</h4>
      <ul>
        <li>Guess a dose</li>
        <li>Double dose if missed</li>
        <li>Give meds without instruction</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Which is one of the 5 Rights?",
          options: ["Right color", "Right patient", "Right opinion", "Right guess"],
          correctIndex: 1
        },
        {
          text: "You should document medications:",
          options: ["At the end of the week", "Immediately", "Only if asked", "Never"],
          correctIndex: 1
        },
        {
          text: "You should NEVER:",
          options: ["Guess a dose", "Follow instructions", "Check the label", "Ask for help"],
          correctIndex: 0
        },
        {
          text: "The 5 Rights include:",
          options: ["Right patient", "Right dose", "Right time", "All of the above"],
          correctIndex: 3
        },
        {
          text: "If unsure about a medication:",
          options: ["Guess", "Ask RN", "Skip it", "Double dose"],
          correctIndex: 1
        },
        {
          text: "Double dosing is:",
          options: ["Allowed", "Sometimes allowed", "Never allowed", "Only allowed at night"],
          correctIndex: 2
        },
        {
          text: "Which is part of safe medication assistance?",
          options: ["Document immediately", "Ignore side effects", "Change dose", "Skip training"],
          correctIndex: 0
        },
        {
          text: "If a medication looks different than usual:",
          options: ["Give it anyway", "Ask RN", "Throw it away", "Ignore"],
          correctIndex: 1
        },
        {
          text: "Which is a medication error?",
          options: ["Wrong dose", "Wrong time", "Wrong patient", "All of the above"],
          correctIndex: 3
        },
        {
          text: "If a dose is missed:",
          options: ["Double dose", "Skip and hide it", "Report and follow RN instructions", "Guess"],
          correctIndex: 2
        }
      ]
    }
  }
);
/* ============================
   MODULES ARRAY (PART 3)
============================ */

modules.push(
  {
    id: 7,
    title: "Module 7: Safety & Emergency Basics",
    short: "Learn emergency signs, choking response, and when to call 911.",
    content: `
      <h3>Module 7: Safety & Emergency Basics</h3>

      <h4>Emergency Signs</h4>
      <ul>
        <li>Breathing difficulty</li>
        <li>Unresponsiveness</li>
        <li>Seizures</li>
        <li>Blue lips or skin</li>
      </ul>

      <h4>Choking Response</h4>
      <ul>
        <li>Infants → back blows</li>
        <li>Children → abdominal thrusts</li>
        <li>Call 911 if child becomes unresponsive</li>
      </ul>

      <h4>When to Call 911</h4>
      <ul>
        <li>Child stops breathing</li>
        <li>Child is unresponsive</li>
        <li>Severe allergic reaction</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Which is a sign of emergency?",
          options: ["Breathing difficulty", "Blue lips", "Unresponsiveness", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Choking in infants is treated with:",
          options: ["Back blows", "Abdominal thrusts", "CPR only", "Nothing"],
          correctIndex: 0
        },
        {
          text: "When should you call 911?",
          options: ["Child stops breathing", "Child is unresponsive", "Severe allergic reaction", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Seizure signs include:",
          options: ["Sudden movement", "Loss of consciousness", "Confusion", "All of the above"],
          correctIndex: 3
        },
        {
          text: "During a seizure, you should:",
          options: ["Insert object in mouth", "Hold child down", "Protect from injury", "Ignore"],
          correctIndex: 2
        },
        {
          text: "If a child becomes unresponsive:",
          options: ["Start CPR", "Call 911", "Notify RN", "All of the above"],
          correctIndex: 3
        },
        {
          text: "CPR for infants uses:",
          options: ["Two fingers", "Two hands", "Elbows", "Knees"],
          correctIndex: 0
        },
        {
          text: "Signs of respiratory distress include:",
          options: ["Retractions", "Cyanosis", "Grunting", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Emergency kits should include:",
          options: ["PPE", "Bag‑valve mask", "Oxygen", "All of the above"],
          correctIndex: 3
        },
        {
          text: "If unsure during an emergency:",
          options: ["Wait", "Guess", "Call RN/911", "Ignore"],
          correctIndex: 2
        }
      ]
    }
  },

  {
    id: 8,
    title: "Module 8: Documentation & Communication",
    short: "Learn accurate charting, reporting, and professional communication.",
    content: `
      <h3>Module 8: Documentation & Communication</h3>

      <h4>Good Documentation Is:</h4>
      <ul>
        <li>Accurate</li>
        <li>Timely</li>
        <li>Objective</li>
        <li>Legible</li>
      </ul>

      <h4>Report Immediately:</h4>
      <ul>
        <li>Changes in condition</li>
        <li>Breathing issues</li>
        <li>Feeding intolerance</li>
      </ul>

      <h4>Professional Communication</h4>
      <ul>
        <li>Use clear language</li>
        <li>Avoid personal opinions</li>
        <li>Maintain confidentiality</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "If care is not documented, it is considered:",
          options: ["Done", "Not done", "Optional", "Partially done"],
          correctIndex: 1
        },
        {
          text: "Documentation should be:",
          options: ["Accurate", "Timely", "Legible", "All of the above"],
          correctIndex: 3
        },
        {
          text: "When reporting to RN, include:",
          options: ["Observations", "Vital signs", "Child response", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Communication with family should be:",
          options: ["Clear", "Professional", "Confidential", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Electronic records require:",
          options: ["Login credentials", "Accuracy", "Timely updates", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Changes in condition should be documented:",
          options: ["At end of shift", "Immediately", "Next week", "Never"],
          correctIndex: 1
        },
        {
          text: "Abbreviations should be:",
          options: ["Standardized", "Avoided if unclear", "Invented", "Consistent"],
          correctIndices: [0, 1, 3]
        },
        {
          text: "Proper documentation helps:",
          options: ["Continuity of care", "Legal protection", "Tracking progress", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Personal opinions in documentation are:",
          options: ["Required", "Optional", "Not allowed", "Encouraged"],
          correctIndex: 2
        },
        {
          text: "Confidentiality means:",
          options: ["Sharing info with friends", "Posting online", "Keeping patient info private", "Ignoring privacy"],
          correctIndex: 2
        }
      ]
    }
  },

  {
    id: 9,
    title: "Module 9: Final Review",
    short: "Review all major skills and safety concepts.",
    content: `
      <h3>Module 9: Final Review</h3>

      <p>This module reviews all major concepts:</p>
      <ul>
        <li>Infection control</li>
        <li>Feeding safety</li>
        <li>Vital signs</li>
        <li>Emergency response</li>
        <li>Documentation</li>
      </ul>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "Skills competency requires:",
          options: ["80%", "90%", "100%", "75%"],
          correctIndex: 2
        },
        {
          text: "Which is outside the aide scope?",
          options: ["Feeding via G‑tube", "Administering meds without RN", "Taking vitals", "Assisting with hygiene"],
          correctIndex: 1
        },
        {
          text: "Hand hygiene is required:",
          options: ["Before care", "After care", "Only if gloves worn", "Only at end of shift"],
          correctIndices: [0, 1]
        },
        {
          text: "Emergency CPR should be started when:",
          options: ["Child is awake", "Unresponsive", "Eating", "Sleeping"],
          correctIndex: 1
        },
        {
          text: "Signs of respiratory distress include:",
          options: ["Retractions", "Cyanosis", "Grunting", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Feeding tubes must be:",
          options: ["Checked for placement", "Flushed", "Labeled", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Documentation must be:",
          options: ["Accurate", "Timely", "Confidential", "All of the above"],
          correctIndex: 3
        },
        {
          text: "During emergency, caregiver should:",
          options: ["Stay calm", "Call RN/911", "Follow training", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Suctioning should be limited to:",
          options: ["≤10 seconds", "Continuous", "Ignore distress", "Only when RN present"],
          correctIndices: [0, 3]
        },
        {
          text: "Final step in training is:",
          options: ["Skills lab", "Clinical", "Final exam", "All of the above"],
          correctIndex: 3
        }
      ]
    }
  },

  {
    id: 10,
    title: "Module 10: Care Plan & Professionalism",
    short: "Learn how to follow the care plan and maintain professional behavior.",
    content: `
      <h3>Module 10: Care Plan & Professionalism</h3>

      <h4>Care Plan Basics</h4>
      <ul>
        <li>Created by RN</li>
        <li>Must be followed exactly</li>
        <li>Updated only by licensed staff</li>
      </ul>

      <h4>Professional Behavior</h4>
      <ul>
        <li>Respect boundaries</li>
        <li>Communicate clearly</li>
        <li>Protect privacy</li>
      </ul>

      <h4>When in Doubt</h4>
      <p><strong>Stop and call the nurse.</strong></p>
    `,
    quiz: {
      passScore: 7,
      questions: [
        {
          text: "A care plan tells you:",
          options: ["What to do", "When to do it", "How to do it", "All of the above"],
          correctIndex: 3
        },
        {
          text: "You should change the care plan:",
          options: ["Whenever you want", "Only if parent says so", "Never on your own", "If you disagree"],
          correctIndex: 2
        },
        {
          text: "Professional behavior includes:",
          options: ["Respecting boundaries", "Clear communication", "Protecting privacy", "All of the above"],
          correctIndex: 3
        },
        {
          text: "If unsure about a task:",
          options: ["Guess", "Skip it", "Call the nurse", "Ask a sibling"],
          correctIndex: 2
        },
        {
          text: "Care plans are created by:",
          options: ["Parents", "Aides", "RN", "Neighbors"],
          correctIndex: 2
        },
        {
          text: "Which is a boundary violation?",
          options: ["Sharing personal phone number", "Following care plan", "Reporting changes", "Asking RN questions"],
          correctIndex: 0
        },
        {
          text: "Privacy includes:",
          options: ["Not sharing medical info", "Posting online", "Telling friends", "Ignoring HIPAA"],
          correctIndex: 0
        },
        {
          text: "If equipment malfunctions:",
          options: ["Fix it yourself", "Ignore it", "Report immediately", "Turn it off permanently"],
          correctIndex: 2
        },
        {
          text: "Documentation should be:",
          options: ["Accurate", "Timely", "Objective", "All of the above"],
          correctIndex: 3
        },
        {
          text: "Final requirement for training includes:",
          options: ["Passing skills & written test", "Skipping training", "Ignoring RN", "Doing whatever you want"],
          correctIndex: 0
        }
      ]
    }
  }
);
/* ============================
   DOM REFERENCES
============================ */

const modulesContainer = document.getElementById("modulesContainer");
const moduleDetail = document.getElementById("moduleDetail");
const moduleContent = document.getElementById("moduleContent");
const quizQuestionsContainer = document.getElementById("quizQuestions");
const quizFeedbackEl = document.getElementById("quizFeedback");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressList = document.getElementById("progressList");

const certificateLocked = document.getElementById("certificateLocked");
const certificateCard = document.getElementById("certificateCard");
const certName = document.getElementById("certName");
const certDate = document.getElementById("certDate");

const learnerNameInput = document.getElementById("learnerName");
const startProgramBtn = document.getElementById("startProgramBtn");

const backBtn = document.getElementById("backToModulesBtn");
const printCertBtn = document.getElementById("printCertBtn");

const yearSpan = document.getElementById("year");

/* ============================
   PROGRESS STORAGE
============================ */

function getOrInitProgress() {
  const raw = localStorage.getItem("hhaTrainingProgress");

  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return {
        name: parsed.name || "",
        completedModuleIds: parsed.completedModuleIds || [],
        passedQuizIds: parsed.passedQuizIds || []
      };
    } catch {
      // corrupted → reset
    }
  }

  const fresh = {
    name: "",
    completedModuleIds: [],
    passedQuizIds: []
  };

  localStorage.setItem("hhaTrainingProgress", JSON.stringify(fresh));
  return fresh;
}

function saveProgress(progress) {
  localStorage.setItem("hhaTrainingProgress", JSON.stringify(progress));
}

/* ============================
   MODULE UNLOCK FIX
============================ */

function normalizeModuleUnlocks() {
  const progress = getOrInitProgress();

  progress.completedModuleIds = [...new Set(progress.completedModuleIds)].sort((a, b) => a - b);
  progress.passedQuizIds = [...new Set(progress.passedQuizIds)].sort((a, b) => a - b);

  saveProgress(progress);
}

function isModuleCompleted(id) {
  return getOrInitProgress().completedModuleIds.includes(id);
}

function isQuizPassed(id) {
  return getOrInitProgress().passedQuizIds.includes(id);
}

function canAccessModule(module) {
  if (module.id === 1) return true;
  return isModuleCompleted(module.id - 1);
}

/* ============================
   RENDER MODULE LIST
============================ */

function renderModules() {
  modulesContainer.innerHTML = "";
  const progress = getOrInitProgress();

  modules.forEach(module => {
    const card = document.createElement("div");
    card.className = "module-card";

    const header = document.createElement("div");
    header.className = "module-header";

    const titleEl = document.createElement("div");
    titleEl.className = "module-title";
    titleEl.textContent = module.title;

    const statusEl = document.createElement("div");
    statusEl.className = "module-status";

    const completed = isModuleCompleted(module.id);
    const accessible = canAccessModule(module);

    if (completed) {
      statusEl.textContent = "Completed";
      statusEl.classList.add("completed");
    } else if (accessible) {
      statusEl.textContent = "Available";
    } else {
      statusEl.textContent = "Locked";
      statusEl.classList.add("locked");
    }

    header.appendChild(titleEl);
    header.appendChild(statusEl);

    const body = document.createElement("div");
    body.className = "module-body";
    body.textContent = module.short;

    const footer = document.createElement("div");
    footer.className = "module-footer";

    const button = document.createElement("button");
    button.textContent = completed ? "Review Module" : "Start Module";
    button.disabled = !accessible;

    button.addEventListener("click", () => openModule(module.id));

    const quizInfo = document.createElement("span");
    quizInfo.textContent = `Quiz: ${module.quiz.questions.length} questions`;

    footer.appendChild(button);
    footer.appendChild(quizInfo);

    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(footer);

    modulesContainer.appendChild(card);
  });
}

/* ============================
   OPEN MODULE
============================ */

function openModule(moduleId) {
  const module = modules.find(m => m.id === moduleId);
  if (!module) return;

  // Hide module list
  modulesContainer.classList.add("hidden");

  // Show module detail
  moduleDetail.classList.remove("hidden");

  // Load content
  moduleContent.innerHTML = module.content;

  // Clear quiz area
  quizQuestionsContainer.innerHTML = "";
  quizFeedbackEl.textContent = "";
  quizFeedbackEl.classList.remove("error", "success");

  // Render quiz
  renderQuiz(module);

  // Smooth scroll
  moduleDetail.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ============================
   BACK BUTTON FIX
============================ */

if (backBtn) {
  backBtn.addEventListener("click", () => {
    moduleDetail.classList.add("hidden");
    modulesContainer.classList.remove("hidden");

    document.getElementById("modules").scrollIntoView({ behavior: "smooth" });
  });
}

/* ============================
   RENDER QUIZ
============================ */

function renderQuiz(module) {
  const quiz = module.quiz;
  quizQuestionsContainer.innerHTML = "";

  quiz.questions.forEach((q, qIndex) => {
    const wrapper = document.createElement("div");
    wrapper.className = "quiz-question";

    const questionText = document.createElement("p");
    questionText.textContent = q.text;
    wrapper.appendChild(questionText);

    const isMulti = Array.isArray(q.correctIndices);

    q.options.forEach((opt, optIndex) => {
      const label = document.createElement("label");
      const input = document.createElement("input");

      input.type = isMulti ? "checkbox" : "radio";
      input.name = "question-" + qIndex;
      input.value = optIndex;

      label.appendChild(input);
      label.appendChild(document.createTextNode(" " + opt));
      wrapper.appendChild(label);
    });

    quizQuestionsContainer.appendChild(wrapper);
  });

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit Quiz";
  submitBtn.classList.add("primary-btn");

  submitBtn.addEventListener("click", () => handleQuizSubmit(module));

  quizQuestionsContainer.appendChild(submitBtn);
}
/* ============================
   VALIDATE QUIZ ANSWERS
============================ */

function validateQuizAnswers(module) {
  const quiz = module.quiz;

  for (let qIndex = 0; qIndex < quiz.questions.length; qIndex++) {
    const selected = document.querySelectorAll(
      `input[name="question-${qIndex}"]:checked`
    );

    if (selected.length === 0) {
      return {
        valid: false,
        message: `Please answer Question ${qIndex + 1}.`
      };
    }
  }

  return { valid: true };
}

/* ============================
   SUBMIT QUIZ
============================ */

function handleQuizSubmit(module) {
  const quiz = module.quiz;
  const validation = validateQuizAnswers(module);

  if (!validation.valid) {
    quizFeedbackEl.textContent = validation.message;
    quizFeedbackEl.classList.remove("success");
    quizFeedbackEl.classList.add("error");
    return;
  }

  let score = 0;

  quiz.questions.forEach((q, qIndex) => {
    const isMulti = Array.isArray(q.correctIndices);

    if (isMulti) {
      const selected = Array.from(
        document.querySelectorAll(`input[name="question-${qIndex}"]:checked`)
      ).map(i => parseInt(i.value));

      const correctSet = new Set(q.correctIndices);
      const selectedSet = new Set(selected);

      if (
        selectedSet.size === correctSet.size &&
        [...correctSet].every(v => selectedSet.has(v))
      ) {
        score++;
      }
    } else {
      const selected = document.querySelector(
        `input[name="question-${qIndex}"]:checked`
      );
      if (selected && parseInt(selected.value) === q.correctIndex) {
        score++;
      }
    }
  });

  const passed = score >= quiz.passScore;
  const progress = getOrInitProgress();

  if (passed) {
    quizFeedbackEl.textContent = `Passed! Score: ${score}/${quiz.questions.length}`;
    quizFeedbackEl.classList.remove("error");
    quizFeedbackEl.classList.add("success");

    if (!progress.passedQuizIds.includes(module.id)) {
      progress.passedQuizIds.push(module.id);
    }
    if (!progress.completedModuleIds.includes(module.id)) {
      progress.completedModuleIds.push(module.id);
    }

    saveProgress(progress);
    normalizeModuleUnlocks();
    renderModules();
    updateProgressUI();
    updateCertificateState();
  } else {
    quizFeedbackEl.textContent = `Not passed. Score: ${score}/${quiz.questions.length}`;
    quizFeedbackEl.classList.remove("success");
    quizFeedbackEl.classList.add("error");
  }
}

/* ============================
   PROGRESS BAR FIX
============================ */

function updateProgressUI() {
  const progress = getOrInitProgress();
  const total = modules.length;
  const completed = progress.completedModuleIds.length;

  const percent = Math.round((completed / total) * 100);

  progressFill.style.width = percent + "%";
  progressText.textContent = percent + "% complete";

  progressList.innerHTML = "";
  modules.forEach(m => {
    const li = document.createElement("li");
    li.textContent = `${progress.completedModuleIds.includes(m.id) ? "✓" : "•"} ${m.title}`;
    progressList.appendChild(li);
  });
}

/* ============================
   CERTIFICATE SYSTEM FIX
============================ */

function allModulesCompleted() {
  return getOrInitProgress().completedModuleIds.length === modules.length;
}

function allQuizzesPassed() {
  return getOrInitProgress().passedQuizIds.length === modules.length;
}

function updateCertificateState() {
  const progress = getOrInitProgress();
  const unlocked = allModulesCompleted() || allQuizzesPassed();

  if (unlocked) {
    certificateLocked.classList.add("hidden");
    certificateCard.classList.remove("hidden");

    certName.textContent = progress.name || "Student";
    certDate.textContent = new Date().toLocaleDateString();
  } else {
    certificateLocked.classList.remove("hidden");
    certificateCard.classList.add("hidden");
  }
}

/* ============================
   PRINT CERTIFICATE
============================ */

if (printCertBtn) {
  printCertBtn.addEventListener("click", () => window.print());
}

/* ============================
   NAME SAVE
============================ */

if (startProgramBtn) {
  startProgramBtn.addEventListener("click", () => {
    const progress = getOrInitProgress();
    progress.name = learnerNameInput.value.trim();
    saveProgress(progress);
    updateCertificateState();
  });
}

/* ============================
   INITIAL LOAD
============================ */

window.addEventListener("load", () => {
  const progress = getOrInitProgress();

  if (progress.name) {
    learnerNameInput.value = progress.name;
  }

  normalizeModuleUnlocks();
  renderModules();
  updateProgressUI();
  updateCertificateState();

  yearSpan.textContent = new Date().getFullYear();
});

