document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. GERENCIAMENTO DE MODO CLARO / ESCURO (DARK MODE)
       ========================================================================== */
    const btnTheme = document.getElementById('btn-theme');
    const htmlElement = document.documentElement;

    // Verifica preferência salva ou padrão do sistema operacional
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        setTheme(savedTheme);
    } else if (systemPrefersDark) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);

        if (theme === 'dark') {
            btnTheme.setAttribute('aria-pressed', 'true');
            btnTheme.innerHTML = '☀️ <span class="tool-text">Modo Claro</span>';
            btnTheme.setAttribute('aria-label', 'Alternar para modo claro');
        } else {
            btnTheme.setAttribute('aria-pressed', 'false');
            btnTheme.innerHTML = '🌙 <span class="tool-text">Modo Escuro</span>';
            btnTheme.setAttribute('aria-label', 'Alternar para modo escuro');
        }
    }

    btnTheme.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    /* ==========================================================================
       2. CONTROLE DE TAMANHO DA FONTE (ACESSIBILIDADE RELATIVA)
       ========================================================================== */
    const btnIncrease = document.getElementById('btn-font-increase');
    const btnDecrease = document.getElementById('btn-font-decrease');
    const btnReset = document.getElementById('btn-font-reset');

    let currentFontScale = 100; // Porcentagem em relação aos 100% (16px base)
    const minScale = 85;
    const maxScale = 140;
    const step = 15;

    function updateFontSize(newScale) {
        currentFontScale = newScale;
        htmlElement.style.fontSize = `${currentFontScale}%`;
    }

    btnIncrease.addEventListener('click', () => {
        if (currentFontScale + step <= maxScale) {
            updateFontSize(currentFontScale + step);
        }
    });

    btnDecrease.addEventListener('click', () => {
        if (currentFontScale - step >= minScale) {
            updateFontSize(currentFontScale - step);
        }
    });

    btnReset.addEventListener('click', () => {
        updateFontSize(100);
    });

    /* ==========================================================================
       3. QUIZ INTERATIVO
       ========================================================================== */
    const quizData = [
        {
            question: "O que são 'Dark Patterns' no contexto de UX Design?",
            options: [
                "Interfaces que usam telas escuras para economizar bateria.",
                "Estratégias de design criadas para manipular o usuário a realizar ações não planejadas.",
                "Erros de código que quebram o layout do site."
            ],
            correct: 1
        },
        {
            question: "Qual das opções é essencial para tornar imagens acessíveis a leitores de tela?",
            options: [
                "Aumentar o brilho da imagem.",
                "Utilizar o atributo 'alt' com uma descrição significativa da imagem.",
                "Inserir a imagem como plano de fundo via CSS."
            ],
            correct: 1
        },
        {
            question: "Por que a navegação por teclado é fundamental para a acessibilidade web?",
            options: [
                "Atende pessoas com deficiência motora, visual ou que não utilizam mouse.",
                "Serve apenas para programadores navegarem mais rápido.",
                "É um recurso opcional que não impacta a experiência do usuário."
            ],
            correct: 0
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const quizProgressEl = document.getElementById('quiz-progress');
    const quizQuestionEl = document.getElementById('quiz-question');
    const quizOptionsEl = document.getElementById('quiz-options');
    const btnNextQuestion = document.getElementById('btn-next-question');
    const quizContainer = document.getElementById('quiz-container');
    const quizResult = document.getElementById('quiz-result');
    const quizScoreText = document.getElementById('quiz-score-text');
    const btnRestartQuiz = document.getElementById('btn-restart-quiz');

    function loadQuestion() {
        const currentData = quizData[currentQuestionIndex];
        
        quizProgressEl.textContent = `Pergunta ${currentQuestionIndex + 1} de ${quizData.length}`;
        quizQuestionEl.textContent = currentData.question;
        quizOptionsEl.innerHTML = '';
        btnNextQuestion.classList.add('btn-hidden');

        currentData.options.forEach((optionText, index) => {
            const button = document.createElement('button');
            button.classList.add('quiz-option-btn');
            button.textContent = optionText;
            button.setAttribute('role', 'radio');
            button.setAttribute('aria-checked', 'false');
            
            button.addEventListener('click', () => selectOption(button, index, currentData.correct));
            quizOptionsEl.appendChild(button);
        });
    }

    function selectOption(selectedBtn, selectedIndex, correctIndex) {
        const buttons = quizOptionsEl.querySelectorAll('.quiz-option-btn');
        
        // Desabilita todos os botões após a seleção
        buttons.forEach((btn, index) => {
            btn.disabled = true;
            if (index === correctIndex) {
                btn.classList.add('correct');
            }
        });

        if (selectedIndex === correctIndex) {
            score++;
            selectedBtn.setAttribute('aria-label', `${selectedBtn.textContent} - Resposta Correta`);
        } else {
            selectedBtn.classList.add('incorrect');
            selectedBtn.setAttribute('aria-label', `${selectedBtn.textContent} - Resposta Incorreta`);
        }

        btnNextQuestion.classList.remove('btn-hidden');
        btnNextQuestion.focus(); // Move o foco para o botão de próxima pergunta
    }

    btnNextQuestion.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        quizContainer.classList.add('btn-hidden');
        quizResult.classList.remove('btn-hidden');
        quizScoreText.textContent = `Você acertou ${score} de ${quizData.length} perguntas!`;
        quizResult.focus();
    }

    btnRestartQuiz.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        quizResult.classList.add('btn-hidden');
        quizContainer.classList.remove('btn-hidden');
        loadQuestion();
    });

    // Inicializa o Quiz
    loadQuestion();
});