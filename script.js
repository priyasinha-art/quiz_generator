(function(){

  /* ---------------- Question banks ---------------- */
  const QUIZ_DATA = {
    general: { label:"General Knowledge", icon:"\u{1F9E0}", questions:[
      { q:"What is the largest planet in our solar system?", options:["Earth","Jupiter","Saturn","Mars"], correct:1 },
      { q:"Which ocean is the largest by surface area?", options:["Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean"], correct:2 },
      { q:'Who wrote "Romeo and Juliet"?', options:["Charles Dickens","William Shakespeare","Mark Twain","Jane Austen"], correct:1 },
      { q:"What is the chemical symbol for gold?", options:["Go","Gd","Au","Ag"], correct:2 },
      { q:"Which country is kangaroos' native home?", options:["South Africa","Australia","Brazil","India"], correct:1 },
      { q:"How many continents are there on Earth?", options:["5","6","7","8"], correct:2 },
      { q:"What is the capital of Japan?", options:["Seoul","Beijing","Tokyo","Bangkok"], correct:2 },
      { q:"Which gas do plants primarily absorb from the atmosphere?", options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"], correct:1 },
      { q:"Who painted the Mona Lisa?", options:["Vincent van Gogh","Pablo Picasso","Leonardo da Vinci","Claude Monet"], correct:2 },
      { q:"What is the smallest prime number?", options:["0","1","2","3"], correct:2 },
      { q:"Which river is traditionally called the longest in the world?", options:["Amazon","Nile","Yangtze","Mississippi"], correct:1 },
      { q:"What is the hardest naturally occurring substance on Earth?", options:["Quartz","Iron","Diamond","Granite"], correct:2 },
    ]},
    science: { label:"Science", icon:"\u{1F52C}", questions:[
      { q:"What is the chemical formula for water?", options:["CO2","H2O","O2","NaCl"], correct:1 },
      { q:"Which organelle is known as the powerhouse of the cell?", options:["Nucleus","Ribosome","Mitochondria","Golgi body"], correct:2 },
      { q:"Which planet is known as the Red Planet?", options:["Venus","Mars","Mercury","Jupiter"], correct:1 },
      { q:"What gas do humans primarily exhale?", options:["Oxygen","Carbon Dioxide","Nitrogen","Helium"], correct:1 },
      { q:"What is the boiling point of water at sea level in Celsius?", options:["90\u00b0C","100\u00b0C","110\u00b0C","120\u00b0C"], correct:1 },
      { q:"Which force keeps objects grounded on Earth?", options:["Magnetism","Friction","Gravity","Tension"], correct:2 },
      { q:"How many bones are in the adult human body?", options:["186","206","226","246"], correct:1 },
      { q:"Which molecule carries genetic information?", options:["RNA only","Protein","DNA","ATP"], correct:2 },
      { q:"Which planet is closest to the Sun?", options:["Venus","Earth","Mercury","Mars"], correct:2 },
      { q:"What is the chemical symbol for sodium?", options:["S","So","Na","Sd"], correct:2 },
      { q:"What type of energy is stored in food?", options:["Kinetic energy","Chemical energy","Nuclear energy","Thermal energy"], correct:1 },
      { q:"What is the main gas that makes up Earth's atmosphere?", options:["Oxygen","Carbon Dioxide","Nitrogen","Argon"], correct:2 },
    ]},
    history: { label:"History", icon:"\u{1F3FA}", questions:[
      { q:"In which year did World War II end?", options:["1943","1945","1947","1950"], correct:1 },
      { q:"Who was the first President of the United States?", options:["Abraham Lincoln","Thomas Jefferson","George Washington","John Adams"], correct:2 },
      { q:"Which ancient civilization built the pyramids of Giza?", options:["Romans","Greeks","Egyptians","Mayans"], correct:2 },
      { q:"The Great Wall is located in which country?", options:["Japan","China","Mongolia","Vietnam"], correct:1 },
      { q:'Who was known as the "Maid of Orl\u00e9ans"?', options:["Marie Antoinette","Joan of Arc","Catherine the Great","Cleopatra"], correct:1 },
      { q:"Julius Caesar was a ruler of which empire?", options:["Ottoman Empire","Roman Empire","Persian Empire","Byzantine Empire"], correct:1 },
      { q:"In which year did the Titanic sink?", options:["1905","1912","1918","1923"], correct:1 },
      { q:"Who wrote the American Declaration of Independence?", options:["Benjamin Franklin","John Adams","Thomas Jefferson","James Madison"], correct:2 },
      { q:"The Cold War was primarily between the USA and which country?", options:["China","Soviet Union","Germany","Cuba"], correct:1 },
      { q:"In which century did the Industrial Revolution begin?", options:["16th century","17th century","18th century","19th century"], correct:2 },
      { q:"Who was the first person to walk on the Moon?", options:["Buzz Aldrin","Yuri Gagarin","Neil Armstrong","John Glenn"], correct:2 },
      { q:"Which wall fell in 1989, symbolizing the end of the Cold War?", options:["Great Wall","Berlin Wall","Hadrian's Wall","Western Wall"], correct:1 },
    ]},
    geography: { label:"Geography", icon:"\u{1F30D}", questions:[
      { q:"What is the capital of France?", options:["Lyon","Marseille","Paris","Nice"], correct:2 },
      { q:"Which is the largest hot desert in the world?", options:["Gobi","Kalahari","Sahara","Mojave"], correct:2 },
      { q:"Mount Everest is located in which mountain range?", options:["Andes","Alps","Himalayas","Rockies"], correct:2 },
      { q:"The Nile river primarily flows through which country?", options:["Kenya","Egypt","Nigeria","Morocco"], correct:1 },
      { q:"What is the smallest country in the world by area?", options:["Monaco","San Marino","Vatican City","Liechtenstein"], correct:2 },
      { q:'Which country is known as the "Land of the Rising Sun"?', options:["China","South Korea","Japan","Thailand"], correct:2 },
      { q:"The Great Barrier Reef is located off the coast of which country?", options:["Indonesia","Australia","Philippines","New Zealand"], correct:1 },
      { q:'Which US state is nicknamed the "Sunshine State"?', options:["California","Florida","Texas","Hawaii"], correct:1 },
      { q:"What is the capital city of Canada?", options:["Toronto","Vancouver","Ottawa","Montreal"], correct:2 },
      { q:"Which ocean lies between Africa and Australia?", options:["Atlantic Ocean","Pacific Ocean","Indian Ocean","Arctic Ocean"], correct:2 },
      { q:"Mount Kilimanjaro is located in which country?", options:["Kenya","Tanzania","Uganda","Ethiopia"], correct:1 },
      { q:"Which continent is the Sahara Desert located on?", options:["Asia","Africa","South America","Australia"], correct:1 },
    ]},
    sports: { label:"Sports", icon:"\u{1F3C6}", questions:[
      { q:"How many players are on a standard soccer team on the field?", options:["9","10","11","12"], correct:2 },
      { q:"In which sport would you perform a slam dunk?", options:["Volleyball","Basketball","Handball","Tennis"], correct:1 },
      { q:"How many rings are on the Olympic flag?", options:["4","5","6","7"], correct:1 },
      { q:"In tennis, what is a score of zero called?", options:["Nil","Duck","Love","Zero"], correct:2 },
      { q:"How many players are on a cricket team?", options:["9","10","11","12"], correct:2 },
      { q:"Which sport uses a shuttlecock?", options:["Squash","Badminton","Table Tennis","Tennis"], correct:1 },
      { q:'In golf, what term means one stroke below par?', options:["Bogey","Birdie","Eagle","Ace"], correct:1 },
      { q:"How often are the Summer Olympic Games held?", options:["Every 2 years","Every 3 years","Every 4 years","Every 5 years"], correct:2 },
      { q:'Which sport is nicknamed "the sweet science"?', options:["Wrestling","Fencing","Boxing","Judo"], correct:2 },
      { q:"In American football, how many points is a touchdown worth?", options:["3","6","7","8"], correct:1 },
      { q:"Which country is credited with inventing table tennis?", options:["China","Japan","England","USA"], correct:2 },
      { q:"In which sport do players use a mallet to hit a ball while on horseback?", options:["Cricket","Polo","Croquet","Hockey"], correct:1 },
    ]},
    movies: { label:"Movies & TV", icon:"\u{1F3AC}", questions:[
      { q:"Which movie franchise features a young wizard named Harry Potter?", options:["Narnia","Harry Potter","Percy Jackson","Twilight"], correct:1 },
      { q:'Who directed "Jaws" and "Jurassic Park"?', options:["George Lucas","James Cameron","Steven Spielberg","Ridley Scott"], correct:2 },
      { q:"Which 1994 animated film features a lion cub named Simba?", options:["Tarzan","The Lion King","Aladdin","Mulan"], correct:1 },
      { q:'In which movie franchise would you find "the Force"?', options:["Star Trek","Star Wars","Guardians of the Galaxy","Dune"], correct:1 },
      { q:"Which actor played Iron Man in the Marvel Cinematic Universe?", options:["Chris Evans","Chris Hemsworth","Robert Downey Jr.","Mark Ruffalo"], correct:2 },
      { q:'Which animation studio created "Toy Story"?', options:["DreamWorks","Pixar","Illumination","Studio Ghibli"], correct:1 },
      { q:'What is the name of the fictional African nation in "Black Panther"?', options:["Zamunda","Wakanda","Genovia","Latveria"], correct:1 },
      { q:'Which sitcom is set around a coffee shop called Central Perk?', options:["Seinfeld","Friends","Cheers","How I Met Your Mother"], correct:1 },
      { q:'Who played the title role in "Forrest Gump"?', options:["Tom Cruise","Tom Hanks","Kevin Costner","Bill Murray"], correct:1 },
      { q:'Which 1997 film about a ship disaster won Best Picture at the Oscars?', options:["The Perfect Storm","Titanic","Poseidon","Pearl Harbor"], correct:1 },
      { q:'In "The Wizard of Oz," what color are Dorothy\'s famous shoes?', options:["Silver","Golden","Ruby red","Emerald green"], correct:2 },
      { q:'Which streaming service produced the series "Stranger Things"?', options:["Hulu","Netflix","Amazon Prime","Disney+"], correct:1 },
    ]},
    javascript: { label:"JavaScript Basics", icon:"\u{1F4BB}", questions:[
      { q:"Which keyword declares a variable that can be reassigned?", options:["const","let","final","var2"], correct:1 },
      { q:'What does "===" check for in JavaScript?', options:["Value only","Type only","Value and type","Reference only"], correct:2 },
      { q:"Which array method adds an item to the end of an array?", options:["push()","pop()","shift()","concat()"], correct:0 },
      { q:"What does typeof null return in JavaScript?", options:['"null"','"undefined"','"object"','"number"'], correct:2 },
      { q:"Which symbol starts a single-line comment in JavaScript?", options:["#","//","<!--","**"], correct:1 },
      { q:"Which function converts a string to an integer?", options:["Number.round()","toInteger()","parseInt()","Math.int()"], correct:2 },
      { q:"Which keyword defines a constant that cannot be reassigned?", options:["let","var","const","static"], correct:2 },
      { q:"What does DOM stand for?", options:["Data Object Model","Document Object Model","Display Object Mode","Document Order Map"], correct:1 },
      { q:"Which array method creates a new array by transforming each element?", options:["forEach()","map()","filter()","reduce()"], correct:1 },
      { q:"What is the correct syntax to write a JavaScript array?", options:["(1,2,3)","{1,2,3}","[1,2,3]","<1,2,3>"], correct:2 },
      { q:"Which event commonly fires when a webpage has fully loaded?", options:["load","start","ready","init"], correct:0 },
      { q:"Which block is used to handle errors thrown in JavaScript?", options:["if/else","try/catch","switch/case","for/of"], correct:1 },
    ]},
  };

  const COUNT_OPTIONS = [5, 8, 10, 12];

  /* ---------------- State ---------------- */
  const state = {
    categoryKey: null,
    questionCount: null,
    quiz: [],           // active shuffled question set
    current: 0,
    answers: [],         // null = skipped/unanswered
    timerInterval: null,
    elapsedSeconds: 0,
  };

  /* ---------------- Helpers ---------------- */
  function shuffle(arr){
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuiz(categoryKey, count){
    const pool = QUIZ_DATA[categoryKey].questions;
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
    return picked.map(item => {
      const letters = [0,1,2,3];
      const shuffledIdx = shuffle(letters);
      const options = shuffledIdx.map(i => item.options[i]);
      const correct = shuffledIdx.indexOf(item.correct);
      return { q: item.q, options, correct };
    });
  }

  function formatTime(totalSeconds){
    const m = Math.floor(totalSeconds / 60).toString().padStart(2,'0');
    const s = (totalSeconds % 60).toString().padStart(2,'0');
    return `${m}:${s}`;
  }

  /* ---------------- Screens ---------------- */
  const setupScreen = document.getElementById('setup-screen');
  const questionScreen = document.getElementById('question-screen');
  const resultsScreen = document.getElementById('results-screen');

  function showScreen(el){
    [setupScreen, questionScreen, resultsScreen].forEach(s => s.classList.add('hidden'));
    el.classList.remove('hidden');
  }

  /* ---------------- Setup screen ---------------- */
  const categoryGrid = document.getElementById('category-grid');
  const countRow = document.getElementById('count-row');
  const setupHint = document.getElementById('setup-hint');
  const setupStartBtn = document.getElementById('setup-start-btn');

  function renderSetupScreen(){
    categoryGrid.innerHTML = '';
    Object.keys(QUIZ_DATA).forEach(key => {
      const cat = QUIZ_DATA[key];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'category-card' + (state.categoryKey === key ? ' selected' : '');
      card.innerHTML = `<span class="icon">${cat.icon}</span><span class="label">${cat.label}</span><span class="count">${cat.questions.length} questions available</span>`;
      card.addEventListener('click', () => {
        state.categoryKey = key;
        const maxAvail = QUIZ_DATA[key].questions.length;
        if (!state.questionCount || state.questionCount > maxAvail){
          state.questionCount = Math.min(10, maxAvail);
        }
        renderSetupScreen();
      });
      categoryGrid.appendChild(card);
    });

    countRow.innerHTML = '';
    const maxAvail = state.categoryKey ? QUIZ_DATA[state.categoryKey].questions.length : null;
    const options = maxAvail ? [...new Set(COUNT_OPTIONS.filter(n => n < maxAvail).concat(maxAvail))] : COUNT_OPTIONS;
    options.forEach(n => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'count-pill' + (state.questionCount === n ? ' selected' : '');
      pill.textContent = (maxAvail && n === maxAvail) ? `All (${n})` : `${n}`;
      pill.disabled = !state.categoryKey;
      pill.addEventListener('click', () => {
        state.questionCount = n;
        renderSetupScreen();
      });
      countRow.appendChild(pill);
    });

    if (!state.categoryKey){
      setupHint.textContent = 'Pick a category to continue.';
      setupStartBtn.disabled = true;
    } else {
      setupHint.textContent = `${QUIZ_DATA[state.categoryKey].label} \u2014 ${state.questionCount} questions, multiple choice, skip anything you're unsure of.`;
      setupStartBtn.disabled = false;
    }
  }

  setupStartBtn.addEventListener('click', () => {
    startQuiz();
  });

  /* ---------------- Timer ---------------- */
  const timerBadge = document.getElementById('timer-badge');

  function startTimer(){
    state.elapsedSeconds = 0;
    timerBadge.textContent = '\u23F1 00:00';
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.elapsedSeconds++;
      timerBadge.textContent = '\u23F1 ' + formatTime(state.elapsedSeconds);
    }, 1000);
  }

  function stopTimer(){
    clearInterval(state.timerInterval);
  }

  /* ---------------- Question screen ---------------- */
  const progressLabel = document.getElementById('progress-label');
  const tallyEl = document.getElementById('tally');
  const questionText = document.getElementById('question-text');
  const optionsEl = document.getElementById('options');
  const nextBtn = document.getElementById('next-btn');
  const quitBtn = document.getElementById('quit-btn');

  function startQuiz(){
    state.quiz = buildQuiz(state.categoryKey, state.questionCount);
    state.current = 0;
    state.answers = new Array(state.quiz.length).fill(null);
    startTimer();
    renderQuestion();
  }

  function renderTally(){
    tallyEl.innerHTML = '';
    state.quiz.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === state.current) dot.classList.add('current');
      else if (i < state.current) dot.classList.add(state.answers[i] === null ? 'skipped' : 'done');
      tallyEl.appendChild(dot);
    });
  }

  function renderQuestion(){
    const idx = state.current;
    const item = state.quiz[idx];
    progressLabel.textContent = `Question ${idx + 1} of ${state.quiz.length}`;
    renderTally();
    questionText.textContent = item.q;
    optionsEl.innerHTML = '';

    const letters = ['A','B','C','D'];
    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option' + (state.answers[idx] === i ? ' selected' : '');
      btn.innerHTML = `<span class="letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => {
        state.answers[idx] = (state.answers[idx] === i) ? null : i;
        renderQuestion();
      });
      optionsEl.appendChild(btn);
    });

    const isLast = idx === state.quiz.length - 1;
    const hasAnswer = state.answers[idx] !== null;
    nextBtn.textContent = isLast ? (hasAnswer ? 'Finish' : 'Finish (skip this one)') : (hasAnswer ? 'Next' : 'Skip');
    showScreen(questionScreen);
  }

  nextBtn.addEventListener('click', () => {
    if (state.current < state.quiz.length - 1){
      state.current++;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  quitBtn.addEventListener('click', () => {
    finishQuiz();
  });

  /* ---------------- Results screen ---------------- */
  function finishQuiz(){
    stopTimer();
    const letters = ['A','B','C','D'];
    let correctCount = 0;
    let attemptedCount = 0;
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = '';

    state.quiz.forEach((item, i) => {
      const userAnswer = state.answers[i];
      const wasAttempted = userAnswer !== null;
      const isCorrect = wasAttempted && userAnswer === item.correct;
      if (wasAttempted) attemptedCount++;
      if (isCorrect) correctCount++;

      const row = document.createElement('div');
      row.className = 'review-item ' + (!wasAttempted ? 'skipped' : (isCorrect ? 'correct' : 'incorrect'));

      const qEl = document.createElement('p');
      qEl.className = 'review-q';
      qEl.textContent = `${i + 1}. ${item.q}`;

      const aEl = document.createElement('p');
      aEl.className = 'review-a';
      if (!wasAttempted){
        aEl.innerHTML = `<span class="mark">\u2013</span><span class="skipped-text">Skipped</span> &mdash; Correct: <span class="correct-answer">${letters[item.correct]}. ${item.options[item.correct]}</span>`;
      } else if (isCorrect){
        aEl.innerHTML = `<span class="mark">&check;</span>Your answer: <span class="correct-answer">${letters[userAnswer]}. ${item.options[userAnswer]}</span>`;
      } else {
        aEl.innerHTML = `<span class="mark">&times;</span>Your answer: <span class="yours">${letters[userAnswer]}. ${item.options[userAnswer]}</span> &mdash; Correct: <span class="correct-answer">${letters[item.correct]}. ${item.options[item.correct]}</span>`;
      }

      row.appendChild(qEl);
      row.appendChild(aEl);
      reviewList.appendChild(row);
    });

    document.getElementById('score-num').textContent = `${correctCount}/${state.quiz.length}`;

    const msgEl = document.getElementById('score-msg');
    const ratio = state.quiz.length ? correctCount / state.quiz.length : 0;
    let msg;
    if (ratio === 1) msg = "Perfect marks. Top of the class.";
    else if (ratio >= 0.7) msg = "Solid work \u2014 well above passing.";
    else if (ratio >= 0.4) msg = "Decent showing. Room to improve.";
    else msg = "Rough one. Hit the books and try again.";
    msgEl.textContent = msg;

    const subEl = document.getElementById('score-sub');
    const skippedCount = state.quiz.length - attemptedCount;
    subEl.textContent = `${attemptedCount} attempted, ${skippedCount} skipped \u00b7 finished in ${formatTime(state.elapsedSeconds)}`;

    showScreen(resultsScreen);
  }

  document.getElementById('restart-btn').addEventListener('click', () => {
    startQuiz();
  });

  document.getElementById('new-quiz-btn').addEventListener('click', () => {
    renderSetupScreen();
    showScreen(setupScreen);
  });

  /* ---------------- Init ---------------- */
  renderSetupScreen();
  showScreen(setupScreen);
})();