document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. GERENCIAMENTO DE MODO CLARO / ESCURO (DARK MODE)
       ========================================================================== */
    const btnTheme = document.getElementById('btn-theme');
    const htmlElement = document.documentElement;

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

    let currentFontScale = 100;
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
       3. QUIZ INTERATIVO (COM 6 PERGUNTAS)
       ========================================================================== */
    const quizData = [
        {
            question: "O que são 'Dark Patterns' (Padrões Obscuros) no contexto de UX Design?",
            options: [
                "Interfaces com fundo escuro projetadas para economizar bateria.",
                "Estratégias de design criadas para induzir ou manipular o usuário a realizar ações não planejadas.",
                "Erros de código CSS que deixam o layout desformatado."
            ],
            correct: 1
        },
        {
            question: "Qual elemento é fundamental para garantir que imagens sejam compreendidas por leitores de tela?",
            options: [
                "Aumentar o brilho e a saturação da imagem.",
                "Inserir a imagem através de propriedades CSS de background-image.",
                "Utilizar o atributo 'alt' com um texto alternativo claro e descritivo."
            ],
            correct: 2
        },
        {
            question: "Por que a navegação por teclado é indispensável para a acessibilidade na web?",
            options: [
                "Garante o acesso a pessoas com deficiência motora, visual ou que não utilizam mouse.",
                "É um recurso exclusivo para desenvolvedores inspecionarem o código mais rápido.",
                "Serve apenas para navegar quando o cursor do mouse estiver quebrado."
            ],
            correct: 0
        },
        {
            question: "Qual é o principal objetivo das diretrizes da WCAG (Web Content Accessibility Guidelines)?",
            options: [
                "Fornecer recomendações internacionais para tornar o conteúdo web acessível a todas as pessoas.",
                "Definir a paleta de cores padrão das maiores empresas de tecnologia.",
                "Aumentar a velocidade do carregamento de scripts no navegador."
            ],
            correct: 0
        },
        {
            question: "O que significa 'Sobrecarga Cognitiva' na experiência do usuário (UX)?",
            options: [
                "Quando um servidor fica fora do ar devido ao excesso de acessos simultâneos.",
                "Excesso de estímulos, textos ou elementos visuais na tela que dificultam o processamento de informação pelo cérebro.",
                "O tempo que o usuário leva para fazer o download de um aplicativo."
            ],
            correct: 1
        },
        {
            question: "Por que o indicador de foco visível (:focus-visible) não deve ser removido dos elementos interativos?",
            options: [
                "Pois impede que o site mude para o modo escuro.",
                "Porque permite que usuários que navegam via teclado saibam exatamente onde estão na tela.",
                "Não tem impacto prático na experiência do usuário."
            ],
            correct: 1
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
        btnNextQuestion.focus();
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