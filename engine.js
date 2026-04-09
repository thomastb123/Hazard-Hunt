document.addEventListener('DOMContentLoaded', () => {
  // State
  let currentScenarioIndex = 0;
  let score = 0;
  let startTime;
  let timerInterval;
  let foundHazards = new Set();
  
  // UI Elements
  const introScreen = document.getElementById('intro-screen');
  const gameScreen = document.getElementById('game-screen');
  const endScreen = document.getElementById('end-screen');
  
  const startBtn = document.getElementById('start-btn');
  const restartBtn = document.getElementById('restart-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const revealHazardsBtn = document.getElementById('reveal-hazards-btn');
  
  const uiScenario = document.getElementById('ui-scenario');
  const uiHazards = document.getElementById('ui-hazards');
  const uiScore = document.getElementById('ui-score');
  const uiTime = document.getElementById('ui-time');
  const scenarioTitle = document.getElementById('scenario-title');
  const feedbackMsg = document.getElementById('feedback-msg');
  
  const imgElement = document.getElementById('scenario-img');
  const svgLayer = document.getElementById('interaction-layer');
  const imageContainer = document.getElementById('image-container');
  
  const modalOverlay = document.getElementById('hazard-modal');
  
  // Audio Context (Mock for now, can add real audio)
  const playSound = (type) => {
    // console.log("Playing sound: ", type);
  };
  
  function initGame() {
    currentScenarioIndex = 0;
    score = 0;
    foundHazards.clear();
    
    introScreen.classList.remove('active');
    endScreen.classList.remove('active');
    gameScreen.classList.add('active');
    
    startTimer();
    loadScenario(currentScenarioIndex);
  }
  
  function startTimer() {
    startTime = Date.now();
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const secs = String(elapsed % 60).padStart(2, '0');
      uiTime.textContent = `${mins}:${secs}`;
    }, 1000);
  }
  
  function stopTimer() {
    clearInterval(timerInterval);
  }
  
  function loadScenario(index) {
    const scenario = gameData.scenarios[index];
    foundHazards.clear();
    
    // Update UI
    scenarioTitle.textContent = scenario.name;
    uiScenario.textContent = `${index + 1} / ${gameData.scenarios.length}`;
    uiHazards.textContent = `0 / ${scenario.hazards.length}`;
    feedbackMsg.textContent = "Scan the area. Click on potential hazards.";
    feedbackMsg.style.color = "var(--safe-green)";
    
    // Load Image
    imgElement.src = scenario.imageUrl;
    
    // Render SVGs
    svgLayer.innerHTML = '';
    scenario.hazards.forEach(hazard => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', `${hazard.cx}%`);
      circle.setAttribute('cy', `${hazard.cy}%`);
      circle.setAttribute('r', `${hazard.r}%`);
      circle.setAttribute('class', 'hazard-box');
      circle.dataset.id = hazard.id;
      
      // Need this trick to not have it absorb pointer events completely when invisible
      // Wait, 'fill: transparent' makes it clickable
      circle.addEventListener('click', (e) => {
        e.stopPropagation();
        handleHazardClick(hazard, circle);
      });
      
      svgLayer.appendChild(circle);
    });
    
    // Handle miss clicks
    imageContainer.addEventListener('click', handleMissClick);
  }
  
  function handleHazardClick(hazard, svgele) {
    if (foundHazards.has(hazard.id)) return;
    
    playSound('correct');
    foundHazards.add(hazard.id);
    svgele.classList.add('found');
    
    // Calculate Score
    const multiplier = hazard.riskLevel === 'Extreme' ? 3 : (hazard.riskLevel === 'High' ? 2 : 1);
    score += 100 * multiplier;
    updateStats();
    
    showHazardFeedback(hazard);
    
    checkScenarioCompletion();
  }
  
  function handleMissClick(e) {
    // If we clicked exactly on an SVG, it's handled. But if svg container caught it:
    if (e.target.tagName !== 'svg' && e.target.tagName !== 'DIV' && e.target.tagName !== 'IMG') return;
    
    playSound('incorrect');
    score = Math.max(0, score - 50); // Penalty
    updateStats();
    
    // Show visual indicator at click
    const rect = imageContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('div');
    ripple.className = 'miss-click';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    imageContainer.appendChild(ripple);
    
    feedbackMsg.textContent = "Area safe. No hazard detected.";
    feedbackMsg.style.color = "var(--warning-yellow)";
    
    setTimeout(() => {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      if(feedbackMsg.textContent === "Area safe. No hazard detected."){
         feedbackMsg.textContent = "Scan the area. Click on potential hazards.";
         feedbackMsg.style.color = "var(--safe-green)";
      }
    }, 1500);
  }
  
  function showHazardFeedback(hazard) {
    document.getElementById('modal-title').textContent = hazard.title;
    document.getElementById('modal-category').textContent = hazard.category;
    document.getElementById('modal-desc').textContent = hazard.description;
    document.getElementById('modal-control').textContent = hazard.controlMeasure;
    
    document.getElementById('icam-immediate').textContent = hazard.icam.immediate;
    document.getElementById('icam-underlying').textContent = hazard.icam.underlying;
    document.getElementById('icam-root').textContent = hazard.icam.root;
    
    modalOverlay.classList.remove('hidden');
  }
  
  function updateStats() {
    uiScore.textContent = score;
    const scenario = gameData.scenarios[currentScenarioIndex];
    uiHazards.textContent = `${foundHazards.size} / ${scenario.hazards.length}`;
  }
  
  function checkScenarioCompletion() {
    const scenario = gameData.scenarios[currentScenarioIndex];
    if (foundHazards.size === scenario.hazards.length) {
      setTimeout(() => {
        if (currentScenarioIndex < gameData.scenarios.length - 1) {
          currentScenarioIndex++;
          loadScenario(currentScenarioIndex);
        } else {
          finishGame();
        }
      }, 500); // short delay
    }
  }

  function handleRevealHazards() {
    const scenario = gameData.scenarios[currentScenarioIndex];
    if (foundHazards.size === scenario.hazards.length) return; // All found already
    
    scenario.hazards.forEach(hazard => {
      if (!foundHazards.has(hazard.id)) {
        foundHazards.add(hazard.id);
        const circle = document.querySelector(`circle[data-id="${hazard.id}"]`);
        if (circle) {
          circle.classList.add('missed');
        }
      }
    });
    
    updateStats();
    feedbackMsg.textContent = "Showing missed hazards. Moving to next scenario...";
    feedbackMsg.style.color = "var(--warning-yellow)";
    
    setTimeout(() => {
      if (currentScenarioIndex < gameData.scenarios.length - 1) {
        currentScenarioIndex++;
        loadScenario(currentScenarioIndex);
      } else {
        finishGame();
      }
    }, 4000);
  }
  
  function finishGame() {
    stopTimer();
    gameScreen.classList.remove('active');
    endScreen.classList.add('active');
    
    document.getElementById('end-score').textContent = score;
    document.getElementById('end-time').textContent = uiTime.textContent;
    // Mock accuracy (can be improved with missed click tracking)
    document.getElementById('end-accuracy').textContent = Math.max(0, 100 - Math.floor((1000 - score)/50)) + "%";
  }
  
  // Event Listeners
  startBtn.addEventListener('click', initGame);
  restartBtn.addEventListener('click', () => {
    endScreen.classList.remove('active');
    introScreen.classList.add('active');
  });
  
  closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
  });

  revealHazardsBtn.addEventListener('click', handleRevealHazards);
});
