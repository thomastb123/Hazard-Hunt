const gameData = {
  scenarios: [
    {
      id: "hot-work-pipeline-001",
      name: "Hot Work Near Pressurized Gas Pipeline",
      imageUrl: "assets/scenarios/scenario_1.png",
      hazards: [
        {
          id: "h1",
          title: "Missing Continuous Gas Monitoring",
          category: "Process Safety / PTW",
          riskLevel: "High",
          description: "Hot work is occurring without active gas testing for combustible vapors.",
          controlMeasure: "Deploy calibrated multi-gas detector for continuous monitoring.",
          icam: {
            immediate: "Failure to monitor atmosphere.",
            underlying: "Inadequate hazard assessment prior to task.",
            root: "Defense absent: No gas detection equipment provided or required on PTW."
          },
          // Approximate area (circle or polygon) mapped to 0-100% of image width/height
          type: "circle", cx: 45, cy: 55, r: 8
        },
        {
          id: "h2",
          title: "Vapor Leak Near Hot Work",
          category: "Process Safety",
          riskLevel: "Extreme",
          description: "Visible vapor leak from a pressurized pipeline in close proximity to welding sparks.",
          controlMeasure: "Stop work immediately. Isolate pipeline and clear the area.",
          icam: {
            immediate: "Uncontrolled release of flammable material.",
            underlying: "Equipment integrity failure.",
            root: "Inadequate preventative maintenance on pipeline flanges."
          },
          type: "circle", cx: 65, cy: 50, r: 10
        },
        {
          id: "h3",
          title: "Spark Containment Failure",
          category: "Unsafe Condition",
          riskLevel: "High",
          description: "Welding sparks are cascading down to lower levels without fire blankets.",
          controlMeasure: "Install fire-retardant blankets and establish a fire watch on lower levels.",
          icam: {
            immediate: "Failure to use protective barriers.",
            underlying: "Inadequate task planning.",
            root: "Lack of supervision and enforcement of hot work procedures."
          },
          type: "circle", cx: 55, cy: 75, r: 12
        },
        {
          id: "h4",
          title: "Missing Handrails on Scaffold",
          category: "Unsafe Condition",
          riskLevel: "Medium",
          description: "Scaffolding platform lacks mid and top rails, posing a fall hazard.",
          controlMeasure: "Tag scaffold as incomplete and install proper guardrails.",
          icam: {
            immediate: "Working on incomplete scaffold.",
            underlying: "Scaffold erected poorly.",
            root: "Failure in scaffold inspection / tagging process."
          },
          type: "circle", cx: 20, cy: 80, r: 10
        },
        {
          id: "h5",
          title: "Open Electrical Junction Box",
          category: "Unsafe Condition",
          riskLevel: "High",
          description: "Exposed live wires in an open junction box near the work area.",
          controlMeasure: "Secure and lock the junction box panel. Assess area classification.",
          icam: {
            immediate: "Panel left open.",
            underlying: "Previous maintenance not completed.",
            root: "Poor housekeeping and deficient work closure procedures."
          },
          type: "circle", cx: 12, cy: 45, r: 8
        }
      ]
    },
    {
      id: "confined-space-002",
      name: "Confined Space Entry Preparation",
      imageUrl: "assets/scenarios/scenario_2.png",
      hazards: [
        {
          id: "c1",
          title: "No Gas Monitor Present",
          category: "Process Safety",
          riskLevel: "Extreme",
          description: "Worker preparing to enter without personal or area gas monitors.",
          controlMeasure: "Perform pre-entry atmospheric testing and equip worker with personal monitor.",
          icam: {
            immediate: "Failure to verify safe atmosphere.",
            underlying: "Worker rushing task.",
            root: "Lack of understanding of confined space life-saving rules."
          },
          type: "circle", cx: 45, cy: 50, r: 8
        },
        {
          id: "c2",
          title: "Un-isolated Valve (No LOTO)",
          category: "PTW Violation",
          riskLevel: "High",
          description: "Adjacent prominent valve is active without a lockout/tagout applied.",
          controlMeasure: "Apply positive physical isolation (Lockout/Tagout) to all energy sources.",
          icam: {
            immediate: "Failure to isolate energy source.",
            underlying: "PTW isolation certificate not enforced.",
            root: "Systemic breakdown in LOTO verification process."
          },
          type: "circle", cx: 85, cy: 55, r: 8
        },
        {
          id: "c3",
          title: "Unidentified Chemical Puddle",
          category: "Unsafe Condition",
          riskLevel: "High",
          description: "A puddle of unknown liquid present right at the entry point.",
          controlMeasure: "Identify substance, use appropriate PPE, and clean spill before entry.",
          icam: {
            immediate: "Loss of containment.",
            underlying: "Equipment leak nearby.",
            root: "Inadequate spill response and worksite inspection."
          },
          type: "circle", cx: 50, cy: 90, r: 12
        },
        {
          id: "c4",
          title: "Inadequate Emergency Lighting",
          category: "Unsafe Condition",
          riskLevel: "Medium",
          description: "Working area is excessively dark, increasing slip/trip risks and visibility issues.",
          controlMeasure: "Set up intrinsically safe explosion-proof lighting.",
          icam: {
            immediate: "Working in poor illumination.",
            underlying: "Task planning did not account for environment lighting.",
            root: "Resource availability - lack of portable lighting units."
          },
          type: "circle", cx: 20, cy: 20, r: 12
        },
        {
          id: "c5",
          title: "Missing Permit Entry Tag",
          category: "PTW Violation",
          riskLevel: "High",
          description: "No confined space entry permit is posted outside the manway.",
          controlMeasure: "Ensure approved permit is posted and Entry Watch is stationed.",
          icam: {
            immediate: "Entering without authorization.",
            underlying: "Permit process bypassed.",
            root: "Cultural normalisation of deviance regarding permits."
          },
          type: "circle", cx: 60, cy: 35, r: 10
        }
      ]
    },
    {
      id: "lifting-ops-003",
      name: "Heavy Lifting Near Live Facility",
      imageUrl: "assets/scenarios/scenario_3.png",
      hazards: [
        {
          id: "l1",
          title: "Suspended Load Over Live Equipment",
          category: "Process Safety",
          riskLevel: "Extreme",
          description: "Crane lifting massive pipe directly over active pressurized process equipment.",
          controlMeasure: "Redesign lift plan to avoid swinging over live plant.",
          icam: {
            immediate: "Lifting over live equipment.",
            underlying: "Poor lift planning.",
            root: "Failure to involve operations in lift plan review."
          },
          type: "circle", cx: 65, cy: 35, r: 12
        },
        {
          id: "l2",
          title: "Missing Hard Hats",
          category: "Behavioral Safety",
          riskLevel: "Medium",
          description: "Workers in the drop zone without proper head protection.",
          controlMeasure: "Stop work observation and enforce mandatory PPE compliance.",
          icam: {
            immediate: "Failure to wear required PPE.",
            underlying: "Complacency.",
            root: "Lack of field leadership and PPE enforcement."
          },
          type: "circle", cx: 60, cy: 75, r: 10
        },
        {
          id: "l3",
          title: "Forklift Near Trench Edge",
          category: "Unsafe Condition",
          riskLevel: "High",
          description: "Forklift parked precariously close to the edge of an excavation.",
          controlMeasure: "Relocate forklift and install hard barricades around trench.",
          icam: {
            immediate: "Parking in unsafe location.",
            underlying: "Unawareness of soil stability.",
            root: "Absence of clear vehicle exclusion zones."
          },
          type: "circle", cx: 25, cy: 70, r: 10
        },
        {
          id: "l4",
          title: "Structural Corrosion",
          category: "Process Safety",
          riskLevel: "High",
          description: "Severe corrosion visible on the supporting structures of the lifting area.",
          controlMeasure: "Perform structural integrity assessment before proceeding.",
          icam: {
            immediate: "Degraded asset condition.",
            underlying: "Delayed maintenance schedule.",
            root: "Budget/resource constraints on asset integrity program."
          },
          type: "circle", cx: 75, cy: 70, r: 10
        },
        {
          id: "l5",
          title: "No Exclusion Barricades",
          category: "PTW Violation",
          riskLevel: "High",
          description: "Lack of red barricade tape isolating the lifting operations drop zone.",
          controlMeasure: "Establish a 360-degree exclusion zone using hard barricades.",
          icam: {
            immediate: "Failure to barricade area.",
            underlying: "Rushing to complete job.",
            root: "Inadequate training on lifting standard operating procedures."
          },
          type: "circle", cx: 50, cy: 85, r: 12
        }
      ]
    }
  ]
};
