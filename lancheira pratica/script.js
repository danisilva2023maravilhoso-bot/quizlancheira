const app = {
    currentStep: 0,
    answers: {},
    mainContent: document.getElementById('main-content'),
    progressWrapper: document.getElementById('progress-wrapper'),
    progressBar: document.getElementById('progress-bar'),
    checkoutLink: 'https://pay.kiwify.com.br/UPK2Irt',

    trackEvent(name, data = {}) {
        if (typeof fbq === 'function') {
            fbq('track', name, data);
        }
    },

    handleBuyClick() {
        this.trackEvent('InitiateCheckout');
        setTimeout(() => {
            window.location.href = this.checkoutLink;
        }, 150);
    },

    steps: [
        {
            type: 'landing',
            headline: '<span class="emoji-anim">🥪</span> Cansada de preparar lanches que seu filho quase não toca?',
            subheadline: 'Mesmo na correria, você pode montar lancheiras que ele realmente ama, cheias de saúde, sabor e variedade, sem brigas e sem perder tempo.',
            cta: 'Quero transformar a lancheira do meu filho!',
            image: 'assets/hero_landing.jpg'
        },
        {
            type: 'question',
            id: 1,
            question: '<span class="emoji-anim">🥗</span> Se você pudesse mudar apenas uma coisa na alimentação do seu filho(a), qual seria?',
            options: [
                '🍬 Reduzir doces e industrializados',
                '🥦 Aumentar consumo de frutas e legumes',
                '🕐 Evitar que pule refeições',
                '😥 Não sei, preciso de ajuda em tudo'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 2,
            question: '<span class="emoji-anim">🧒</span> Qual a idade do seu filho(a)?',
            options: [
                '👶 1 a 3 anos',
                '🧒 4 a 6 anos',
                '👦 7 a 9 anos',
                '🧑 10 anos ou mais'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 3,
            question: '<span class="emoji-anim">🍎</span> O que seu filho(a) costuma escolher para o lanche?',
            options: [
                '🍎 Frutas e alimentos naturais',
                '🥪 Sanduíches simples',
                '🍪 Biscoitos e industrializados',
                '🧃 Bebidas açucaradas'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 4,
            question: '<span class="emoji-anim">🍱</span> Como costuma ser a lancheira do seu filho(a)?',
            options: [
                '🧁 Principalmente industrializado',
                '🍌 Uma mistura de industrializado e natural',
                '🥑 Totalmente natural (caseiro)',
                '🥪 Depende do dia e da rotina'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 5,
            question: '<span class="emoji-anim">📊</span> Como você avalia a alimentação dele(a) hoje?',
            options: [
                '😌 Equilibrada, mas pode melhorar',
                '😕 Falta variedade',
                '😟 Não gosta de comidas saudáveis',
                '😢 Depende do humor e rotina'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 6,
            question: '<span class="emoji-anim">⏱️</span> Quanto tempo você tem para preparar o lanche?',
            options: [
                '⏱ Menos de 5 minutos',
                '🕰 5 a 10 minutos',
                '⏳ 10 a 20 minutos',
                '⏰ Posso preparar algo mais elaborado'
            ],
            autoAdvance: true
        },
        {
            type: 'transition',
            title: 'Oi, mamãe! <span class="emoji-anim">🧡</span>',
            text: 'Se tem uma coisa que todas nós enfrentamos é a rotina corrida... O <b>Aplicativo Lancheira Prática</b> nasceu dessa necessidade real de equilibrar o "rápido" com o "saudável". Vamos descobrir como transformar esse momento?',
            cta: 'Continuar'
        },
        {
            type: 'multi-question',
            id: 7,
            question: '<span class="emoji-anim">🎯</span> O que mais te motivaria a preparar lanches saudáveis?',
            options: [
                '💪 Garantir nutrição completa',
                '🥰 Ver ele(a) comer com prazer',
                '⏱ Poupar tempo e evitar correria',
                '💖 Evitar brigas na hora do lanche',
                '📝 Ter tudo organizado e planejado',
                '🥗 Equilibrar saúde e praticidade'
            ],
            cta: 'Continuar'
        },
        {
            type: 'multi-question',
            id: 8,
            question: '<span class="emoji-anim">🏫</span> Seu filho(a) leva lanche para a escola?',
            options: [
                '🥪 Sempre leva de casa',
                '🍏 Às vezes leva, às vezes compra',
                '🥤 Depende do dia e rotina',
                '❌ Não leva lanche'
            ],
            cta: 'Continuar'
        },
        {
            type: 'question',
            id: 9,
            question: '<span class="emoji-anim">😋</span> Quais sabores seu filho(a) prefere?',
            options: [
                '🍎 Doces naturais (frutas, mel)',
                '🧀 Salgados leves (queijo, integral)',
                '🍯 Mistura doce/salgado',
                '🤷‍♀️ Depende do dia'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 10,
            question: '<span class="emoji-anim">🎨</span> Seu filho(a) se interessa mais quando o lanche é:',
            options: [
                '🎉 Colorido e chamativo',
                '🏰 Montado em formas divertidas',
                '🍓 Com pequenas surpresas de sabor',
                '🥪 Organizado em mini porções'
            ],
            autoAdvance: true
        },
        {
            type: 'multi-question',
            id: 11,
            question: '<span class="emoji-anim">🎁</span> O que você gostaria de receber no seu aplicativo?',
            options: [
                '📝 Receitas rápidas e práticas',
                '🥄 Substituições de ingredientes',
                '🎨 Ideias para lanche divertido',
                '🍓 Combinações coloridas',
                '⏱ Estratégias que economizam tempo',
                '🍽 Planejamento semanal pronto',
                '💡 Dicas nutritivas rápidas',
                '✅ Todas as opções acima'
            ],
            cta: 'Continuar'
        },
        {
            type: 'question',
            id: 12,
            question: '<span class="emoji-anim">✨</span> O que é mais importante na lancheira?',
            options: [
                '🥗 Nutritiva',
                '⏱ Prática e rápida',
                '❤️ Aceita sem birras',
                '🧃 Variedade de sabores'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 13,
            question: '<span class="emoji-anim">🤝</span> Você se comprometeria a aplicar o método se ele for simples?',
            options: [
                '😍 Sim, com certeza!',
                '🥰 Talvez, se for simples',
                '🤔 Ainda não sei'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 14,
            question: '<span class="emoji-anim">💭</span> Ver seu filho sorrindo e comendo tudo valeria a pena?',
            options: [
                '😍 Claro que sim!',
                '😐 Não faria tanta diferença'
            ],
            autoAdvance: true
        },
        {
            type: 'question',
            id: 15,
            question: '<span class="emoji-anim">🚀</span> Quer ter acesso ao aplicativo de lanches irresistíveis agora?',
            options: [
                '✅ Sim, quero começar agora!',
                '🤔 Quero entender melhor'
            ],
            autoAdvance: true
        },
        {
            type: 'processing',
            messages: [
                'Carregando suas informações...',
                'Gerando seu cardápio personalizado...',
                'Quase lá! ✨'
            ]
        },
        {
            type: 'sales',
            headline: 'Lanche Escolar e Café da Manhã Rápidos, Deliciosos e Nutritivos!',
            subheadline: 'Receitas simples que fortalecem a imunidade e melhoram a concentração do seu filho!',
            price: '12,90',
            oldPrice: '197,00'
        }
    ],

    init() {
        this.renderStep();
    },

    renderStep() {
        const step = this.steps[this.currentStep];
        this.mainContent.innerHTML = '';

        if (step.type === 'question' || step.type === 'multi-question') {
            this.progressWrapper.style.display = 'block';
            const progress = (this.currentStep / (this.steps.length - 2)) * 100;
            this.progressBar.style.width = `${progress}%`;
        } else {
            this.progressWrapper.style.display = 'none';
        }

        switch (step.type) {
            case 'landing': this.renderLanding(step); break;
            case 'question': this.renderSingleQuestion(step); break;
            case 'multi-question': this.renderMultiQuestion(step); break;
            case 'transition': this.renderTransition(step); break;
            case 'processing': this.renderProcessing(step); break;
            case 'sales': this.renderSales(step); break;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    renderLanding(data) {
        this.mainContent.innerHTML = `
            <div class="glass-card animate-fade-up">
                <center><img src="${data.image}" class="hero-img" alt="Hero"></center>
                <h1 class="headline">${data.headline}</h1>
                <p class="subheadline">${data.subheadline}</p>
                <button class="cta-btn" onclick="app.next()">Quero transformar a lancheira do meu filho!</button>
            </div>
        `;
    },

    renderSingleQuestion(data) {
        const optionsHtml = data.options.map((opt, i) => `
            <div class="option-btn animate-fade-up" style="animation-delay: ${i * 0.05}s" onclick="app.selectOption('${opt}', event)">
                ${opt}
            </div>
        `).join('');

        this.mainContent.innerHTML = `
            <div class="animate-fade-up">
                <h2 class="headline" style="margin-top:10px">${data.question}</h2>
                <div class="options-grid">
                    ${optionsHtml}
                </div>
            </div>
        `;
    },

    renderMultiQuestion(data) {
        const optionsHtml = data.options.map((opt, i) => `
            <div class="option-btn animate-fade-up" style="animation-delay: ${i * 0.05}s" onclick="this.classList.toggle('selected')">
                ${opt}
            </div>
        `).join('');

        this.mainContent.innerHTML = `
            <div class="animate-fade-up">
                <center><span class="offer-pill" style="background:#FDEBD0; font-size:0.7rem; color: #EB984E">MÚLTIPLA ESCOLHA</span></center>
                <h2 class="headline" style="margin-top:10px">${data.question}</h2>
                <div class="options-grid" style="padding-bottom: 120px;">
                    ${optionsHtml}
                </div>
                <div class="sticky-bottom-container">
                    <button class="cta-btn-green pulse-green" onclick="app.next()">${data.cta || 'Continuar'}</button>
                </div>
            </div>
        `;
    },

    renderTransition(data) {
        this.mainContent.innerHTML = `
            <div class="glass-card animate-fade-up" style="margin-bottom: 120px;">
                <h2 class="headline" style="color:var(--color-primary)">${data.title}</h2>
                <p class="subheadline" style="color:var(--text-dark); text-align:center">${data.text}</p>
            </div>
            <div class="sticky-bottom-container">
                <button class="cta-btn-green pulse-green" onclick="app.next()">${data.cta}</button>
            </div>
        `;
    },

    renderProcessing(data) {
        this.mainContent.innerHTML = `
            <div class="glass-card animate-fade-up" style="text-align:center">
                <h2 id="proc-text" class="headline">${data.messages[0]}</h2>
                <div class="progress-container" style="display:block">
                    <div class="progress-bar" id="proc-bar" style="width: 0%"></div>
                </div>
            </div>
        `;
        let p = 0;
        const interval = setInterval(() => {
            p += 2;
            const bar = document.getElementById('proc-bar');
            if (bar) bar.style.width = p + '%';
            if (p % 25 === 0) {
                const txt = document.getElementById('proc-text');
                if (txt) txt.innerText = data.messages[p / 25] || data.messages[3];
            }
            if (p >= 100) { clearInterval(interval); app.next(); }
        }, 50);
    },

    init() {
        this.renderStep();
        this.startCountdown();
    },

    startCountdown() {
        // 3-hour countdown for the offer bar
        let hours = 2;
        let minutes = 59;
        let seconds = 59;

        const updateTimer = () => {
            const timerEl = document.getElementById('timer-count');
            if (timerEl) {
                const h = String(hours).padStart(2, '0');
                const m = String(minutes).padStart(2, '0');
                const s = String(seconds).padStart(2, '0');
                timerEl.innerText = `${h}:${m}:${s}`;
            }

            if (seconds > 0) seconds--;
            else {
                if (minutes > 0) {
                    minutes--;
                    seconds = 59;
                } else {
                    if (hours > 0) {
                        hours--;
                        minutes = 59;
                        seconds = 59;
                    }
                }
            }
        };

        setInterval(updateTimer, 1000);
    },

    renderSales(data) {
        this.trackEvent('CompleteRegistration');
        const today = new Date().toLocaleDateString('pt-BR');
        this.mainContent.innerHTML = `
            <div class="top-offer-bar">
                🔥 OFERTA DE PÁSCOA VÁLIDA SOMENTE HOJE (${today}) <span class="timer" id="timer-count">03:00:00</span>
            </div>
            <div class="sales-page-container animate-fade-up" style="margin-top: 10px; width: 100%;">
                
                <div class="sales-header" style="padding: 0 5px;">
                    <h1 class="headline" style="font-size:1.6rem; line-height:1.2; word-wrap: break-word;">Transforme a lancheira do seu filho em algo saudável, prático e que ele realmente queira comer!</h1>
                    <p class="subheadline" style="font-size:1rem; opacity:0.9; line-height:1.4">Mesmo que hoje ele só peça industrializados. Descubra o método simples que já ajudou milhares de mães.</p>
                    
                    <img src="assets/hero_family_premium.jpg" class="hero-img-optimized" alt="Crianças comendo lanche saudável" style="max-width: 100%; height: auto;">
                    
                    <button class="cta-btn-vibrant pulse-btn" style="width: 100%; padding: 18px 10px; font-size: 1.1rem !important;" onclick="app.handleBuyClick()">👉 QUERO TRANSFORMAR A LANCHEIRA DO MEU FILHO</button>
                </div>

                <!-- 2. QUEBRA DE PADRÃO -->
                <div class="glass-card" style="text-align:left; border-left: 5px solid var(--color-accent); padding: 15px;">
                    <h2 class="headline" style="font-size:1.3rem">Você não manda industrializados porque quer...</h2>
                    <p class="subheadline" style="margin-bottom:10px; text-align:left; font-size:0.95rem">Você manda porque está sem tempo, cansada, e seu filho não aceita nada diferente. <b>O problema não é você.</b> É que ninguém te mostrou um jeito simples.</p>
                </div>

                <!-- 3. A DOR (AMPLIFICAÇÃO) -->
                <div class="glass-card">
                    <h2 class="headline">Um lanche não afeta só a fome.</h2>
                    <p class="subheadline">Muitos alimentos “infantis” estão cheios de substâncias que impactam o dia a dia do seu filho:</p>
                    <ul class="bad-list" style="color: #c53030">
                        <li>❌ Açúcar escondido</li>
                        <li>❌ Gordura hidrogenada</li>
                        <li>❌ Corantes</li>
                        <li>❌ Aromatizantes</li>
                        <li>❌ Conservantes</li>
                        <li>❌ Energia instável</li>
                    </ul>
                </div>

                <!-- 4. NOVA OPORTUNIDADE -->
                <div class="glass-card" style="background: var(--grad-primary); color: white; border:none">
                    <h2 class="headline" style="color:white">O Aplicativo Lancheira Prática é a solução completa:</h2>
                    <p style="margin-bottom:10px">✔ Montar lanches equilibrados em minutos</p>
                    <p style="margin-bottom:10px">✔ Fazer a criança aceitar alimentos saudáveis</p>
                    <p style="margin-bottom:10px">✔ Organizar a semana sem estresse</p>
                    <p>✔ Substituir industrializados por opções deliciosas</p>
                </div>

                <!-- 5. RESULTADO -->
                <div class="glass-card">
                    <h2 class="headline">Imagine seu filho abrindo a lancheira animado...</h2>
                    <p class="subheadline">Professores comentando sobre a concentração dele. Você tranquila, sabendo que está fazendo o melhor. Sem culpa, sem improviso e sem correria.</p>
                </div>

                <!-- 6. O QUE RECEBER + BÔNUS -->
                <div class="glass-card" style="text-align:left">
                    <h3 class="headline" style="font-size:1.3rem">Ao entrar hoje no Aplicativo você recebe:</h3>
                    <div style="margin-bottom:10px">📚 <b>Mais de 150 receitas rápidas na palma da mão</b></div>
                    <div style="margin-bottom:10px">📅 <b>Ferramenta de Cardápios e Lista de Compras</b></div>
                    <div style="margin-bottom:10px">❄️ <b>Módulo de Congelamento e Planejamento</b></div>
                    <div style="margin-bottom:10px">🎒 <b>Manual Digital da Lancheira Perfeita</b></div>
                    
                    <div class="bonus-grid" style="display: flex; flex-direction: column; gap: 10px; margin-top: 15px;">
                        <div class="bonus-card" style="background:#f8f9fa; border: 1px solid #eee; padding: 15px; border-radius: 15px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 0.9rem;">✨ +50 Receitas Sem Glúten e Lactose <span class="old-price" style="font-size:0.75rem; text-decoration:line-through; color:#999">R$ 98,00</span></span>
                            <b style="color:var(--color-primary); font-size: 0.9rem;">GRÁTIS</b>
                        </div>
                        <div class="bonus-card" style="background:#f8f9fa; border: 1px solid #eee; padding: 15px; border-radius: 15px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 0.9rem;">🎂 Doces e Salgados Saudáveis <span class="old-price" style="font-size:0.75rem; text-decoration:line-through; color:#999">R$ 137,00</span></span>
                            <b style="color:var(--color-primary); font-size: 0.9rem;">GRÁTIS</b>
                        </div>
                        <div class="bonus-card" style="background:#f8f9fa; border: 1px solid #eee; padding: 15px; border-radius: 15px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 0.9rem;">🥗 Lista de Compras Prática <span class="old-price" style="font-size:0.75rem; text-decoration:line-through; color:#999">R$ 167,00</span></span>
                            <b style="color:var(--color-primary); font-size: 0.9rem;">GRÁTIS</b>
                        </div>
                        <div class="bonus-card" style="background:#f8f9fa; border: 1px solid #eee; padding: 15px; border-radius: 15px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 0.9rem;">✨ Cardápio Semanal <span class="old-price" style="font-size:0.75rem; text-decoration:line-through; color:#999">R$ 197,00</span></span>
                            <b style="color:var(--color-primary); font-size: 0.9rem;">GRÁTIS</b>
                        </div>
                    </div>
                </div>

                <!-- SEÇÃO INDUSTRIALIZADOS -->
                <div class="sales-section" style="background: rgba(237, 28, 36, 0.05); border-radius: 20px; padding: 25px; margin: 30px 0; text-align: center;">
                    <h2 style="color: var(--color-red); margin-bottom: 20px;">Diga ADEUS aos Industrializados!</h2>
                    <img src="assets/no_industrialized.jpg" class="hero-img-optimized" alt="Alimentos Industrializados Proibidos" style="max-width: 300px; border: 3px solid var(--color-red); margin: 0 auto 20px auto;">
                    <p style="font-weight: 600;">Pare de gastar fortunas com produtos que prejudicam a saúde e o foco do seu filho.</p>
                </div>

                <!-- 7. PROVA SOCIAL (Slider) -->
                <div class="sales-section" style="padding: 10px 0;">
                    <h2 class="headline" style="font-size:1.4rem">O que as mamães estão dizendo... <span class="emoji-anim">🥰</span></h2>
                    <div class="testimonial-slider-container">
                        <div class="testimonial-slider" id="t-slider" style="gap: 10px;">
                            <div class="testimonial-slide" style="padding: 15px;">
                                <div class="stars" style="font-size:0.7rem">⭐⭐⭐⭐⭐</div>
                                <p style="font-size:0.85rem"><i>"Antes eu sofria para montar a lancheira da Sofia. Com o guia, as receitas são práticas e gostosas, e ela agora adora! Mudou nossa rotina matinal."</i></p>
                                <p class="testimonial-author" style="font-size:0.9rem">Débora Ferreira</p>
                            </div>
                            <div class="testimonial-slide" style="padding: 15px;">
                                <div class="stars" style="font-size:0.7rem">⭐⭐⭐⭐⭐</div>
                                <p style="font-size:0.85rem"><i>"Minha salvação! Eu não tinha mais ideias do que mandar. O cardápio semanal é perfeito e economizo muito tempo no mercado."</i></p>
                                <p class="testimonial-author" style="font-size:0.9rem">Juliana Silva</p>
                            </div>
                            <div class="testimonial-slide" style="padding: 15px;">
                                <div class="stars" style="font-size:0.7rem">⭐⭐⭐⭐⭐</div>
                                <p style="font-size:0.85rem"><i>"As crianças amam as formas divertidas. É impressionante como a apresentação muda a vontade deles de comer legumes!"</i></p>
                                <p class="testimonial-author" style="font-size:0.9rem">Carla Santos</p>
                            </div>
                        </div>
                        <div class="slider-dots">
                            <span class="dot active" onclick="app.moveSlider(0)"></span>
                            <span class="dot" onclick="app.moveSlider(1)"></span>
                            <span class="dot" onclick="app.moveSlider(2)"></span>
                        </div>
                    </div>
                </div>

                <!-- 9. OFERTA -->
                <div class="price-stack" style="padding: 20px 10px; margin: 20px 0;">
                    <span class="old-price" style="font-size:0.9rem">De R$ 229,90</span>
                    <div class="new-price" style="font-size: 2.8rem; line-height: 1.1; margin: 10px 0;">R$ 12,90</div>
                    <p class="subheadline" style="font-size:0.9rem">ou apenas <b>R$ 12,90 à vista</b></p>
                    <button class="cta-btn-green pulse-green" style="font-size: 1.2rem !important; padding: 18px 10px;" onclick="app.handleBuyClick()">👉 QUERO ACESSO IMEDIATO AO APLICATIVO</button>
                    <p style="margin-top:10px; font-size:0.65rem">🔒 Compra 100% Segura • Acesso Vitalício</p>
                </div>

                <!-- 8. FAQ -->
                <div class="sales-section">
                    <h2 class="headline">Dúvidas Frequentes</h2>
                    <div class="faq-container">
                        <div class="faq-item">
                            <div class="faq-question" onclick="app.toggleFaq(this)">As receitas são muito difíceis? <span>+</span></div>
                            <div class="faq-answer">Não! Todas as receitas foram pensadas para a vida real. São simples, práticas e usam ingredientes que você já tem em casa.</div>
                        </div>
                        <div class="faq-item">
                            <div class="faq-question" onclick="app.toggleFaq(this)">Serve para crianças de qual idade? <span>+</span></div>
                            <div class="faq-answer">O guia abrange desde a introdução alimentar até crianças maiores, com opções que agradam todos os paladares.</div>
                        </div>
                        <div class="faq-item">
                            <div class="faq-question" onclick="app.toggleFaq(this)">Como recebo o aplicativo? <span>+</span></div>
                            <div class="faq-answer">O acesso é imediato! Assim que a compra for confirmada, você receberá um e-mail com os dados de acesso para entrar no aplicativo e aproveitar todos os bônus.</div>
                        </div>
                        <div class="faq-item">
                            <div class="faq-question" onclick="app.toggleFaq(this)">E se meu filho não gostar das receitas? <span>+</span></div>
                            <div class="faq-answer">Temos tanta confiança no nosso método que oferecemos 7 dias de garantia. Se não gostar, devolvemos seu dinheiro!</div>
                        </div>
                        <div class="faq-item">
                            <div class="faq-question" onclick="app.toggleFaq(this)">O pagamento é seguro? <span>+</span></div>
                            <div class="faq-answer">Sim! Utilizamos as plataformas de pagamento mais seguras do Brasil, garantindo total proteção dos seus dados.</div>
                        </div>
                    </div>
                </div>

                <!-- 10. GARANTIA -->
                <div class="guarantee-box">
                    <img src="https://img.icons8.com/color/120/guarantee--v1.png" alt="Garantia">
                    <div>
                        <h4 style="font-size:1rem">Teste por 7 dias</h4>
                        <p style="font-size:0.85rem">Se não gostar, devolvemos 100% do seu dinheiro sem perguntas.</p>
                    </div>
                </div>

                <!-- 11. ESCASSEZ -->
                <div class="sales-section" style="text-align:center">
                    <p class="subheadline" style="font-size:0.9rem">As inscrições com esse desconto podem sair do ar a qualquer momento.</p>
                    <button class="cta-btn" style="background: var(--color-primary)" onclick="app.handleBuyClick()">👉 GARANTIR MINHA VAGA AGORA</button>
                </div>

                <!-- RODAPÉ PROFISSIONAL -->
                <footer class="sales-footer">
                    <div class="container">
                        <img src="assets/logo.png" alt="Lancheira Prática" style="height: 40px; opacity: 0.6; margin-bottom: 20px; filter: grayscale(100%);">
                        <p>© 2024 Lancheira Prática & Divertida. Todos os direitos reservados.</p>
                        
                        <div class="footer-contact">
                            📧 Dúvidas? Fale conosco: <a href="mailto:lancheirapraticaedivertida@gmail.com" style="color: inherit;">lancheirapraticaedivertida@gmail.com</a>
                        </div>

                        <div class="footer-links">
                            <a href="#">Termos de Uso</a>
                            <a href="#">Política de Privacidade</a>
                            <a href="#">Aviso Legal</a>
                        </div>

                        <div class="footer-disclaimer">
                            <b>DISCLAIMER:</b> Este produto não garante resultados. Qualquer referência ao desempenho de uma estratégia não deve ser interpretada como uma garantia de resultados. Os resultados variam de pessoa para pessoa.
                        </div>
                    </div>
                </footer>
            </div>
        `;
    },

    selectOption(val, event) {
        if (event && event.currentTarget) event.currentTarget.classList.add('selected');
        this.answers[this.currentStep] = val;
        setTimeout(() => { this.next(); }, 400);
    },

    next() {
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.renderStep();
        }
    },

    moveSlider(index) {
        const slider = document.getElementById('t-slider');
        const dots = document.querySelectorAll('.dot');
        const cardWidth = slider.querySelector('.testimonial-slide').offsetWidth;
        slider.scrollTo({
            left: index * cardWidth,
            behavior: 'smooth'
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    },

    toggleFaq(el) {
        const item = el.parentElement;
        const wasActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
    }
};

app.init();
