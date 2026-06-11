// DATABASE OF MODULES AND LESSONS
const courseDatabase = {
    lessons: {
        "1_1": {
            id: "1_1",
            moduleId: 1,
            moduleName: "Módulo 1: Introdução",
            title: "Caseirinhos Lucrativos – Começando do Zero",
            type: "text",
            index: 1,
            badge: "BOAS-VINDAS",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Material de Leitura e Fundamentos</p>
                    <p><strong>Duração Estimada:</strong> 15 minutos</p>
                    <p><strong>Objetivo:</strong> Compreender o mercado de caseirinhos e planejar os primeiros passos práticos na sua própria cozinha.</p>
                </div>
            `,
            content: `
                <div class="rich-text-container fade-in">
                    <h1>🎂 CASEIRINHOS LUCRATIVOS – GUIA COMPLETO PARA COMEÇAR DO ZERO</h1>
                    <p>Seja muito bem-vinda(o) ao portal do aluno! Aprenda a produzir e vender deliciosos caseirinhos, mini vulcões e bolos no pote mesmo que você nunca tenha trabalhado com confeitaria antes.</p>
                    
                    <p>Este material foi especialmente estruturado para quem deseja criar uma <strong>renda extra expressiva</strong> ou construir um pequeno negócio trabalhando diretamente do conforto de casa, com receitas totalmente práticas, baixo investimento inicial e estratégias simples de vendas rápidas.</p>
                    
                    <div class="tip-box">
                        <p>"A confeitaria caseira não exige cozinhas industriais ou equipamentos caros. Com dedicação e aplicação das técnicas certas, você pode faturar muito logo na primeira semana!"</p>
                    </div>

                    <h2>💰 PARA QUEM É ESTE MATERIAL?</h2>
                    <ul>
                        <li><strong>Pessoas que desejam uma renda extra:</strong> Para complementar o orçamento mensal sem sair do emprego atual.</li>
                        <li><strong>Quem quer começar a vender doces em casa:</strong> Transformando a própria cozinha em um ponto de lucro.</li>
                        <li><strong>Iniciantes absolutos na confeitaria:</strong> Sem nenhuma experiência prévia.</li>
                        <li><strong>Quem procura receitas simples e lucrativas:</strong> Com insumos acessíveis e margens de lucro excelentes.</li>
                        <li><strong>Quem deseja transformar uma habilidade em fonte de renda:</strong> Criando uma marca de doces independente e forte.</li>
                    </ul>

                    <h2>🚀 COMECE HOJE MESMO</h2>
                    <p>Com dedicação e aplicação prática das técnicas apresentadas nos próximos módulos, você poderá criar produtos com excelente apresentação, aumentar drasticamente seu valor percebido pelos clientes e desenvolver sua própria clientela através das redes sociais (Instagram, Facebook) e principalmente do WhatsApp.</p>
                    <p>Aproveite ao máximo o conteúdo, coloque as receitas em prática imediatamente e dê o primeiro passo para transformar conhecimento em oportunidade real de faturamento!</p>
                </div>
            `
        },
        "2_1": {
            id: "2_1",
            moduleId: 2,
            moduleName: "Módulo 2: Receitas & Preparo",
            title: "Guia de Receitas Oficial (PDF)",
            type: "pdf",
            index: 2,
            badge: "PDF OFICIAL",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Livro Digital (.PDF)</p>
                    <p><strong>Conteúdo:</strong> Receitas passo a passo, rendimento e ingredientes detalhados.</p>
                    <p><strong>Link de Download:</strong> <a href="./guia_definitivo.pdf" target="_blank" class="text-brand-gold underline hover:text-brand-champagne font-bold">Clique aqui para baixar o PDF oficial</a></p>
                </div>
            `,
            content: "" // Managed by PDF viewer
        },
        "2_2": {
            id: "2_2",
            moduleId: 2,
            moduleName: "Módulo 2: Receitas & Preparo",
            title: "Técnicas de Sucesso e Produção",
            type: "text",
            index: 3,
            badge: "TÉCNICAS",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Dicas e Orientações Técnicas</p>
                    <p><strong>Foco:</strong> Higiene, Embalagens e Durabilidade</p>
                    <p><strong>Dica:</strong> Salve estas informações em suas anotações rápidas para consultar no preparo.</p>
                </div>
            `,
            content: `
                <div class="rich-text-container fade-in">
                    <h1>💡 TÉCNICAS E DICAS DE OURO PARA O PREPARO PERFEITO</h1>
                    <p>Para garantir que seus caseirinhos saiam sempre perfeitos e com padrão profissional de qualidade, siga estas diretrizes práticas de produção:</p>
                    
                    <h2>1. Escolha de Ingredientes</h2>
                    <p>A qualidade do ingrediente dita a fidelidade do seu cliente. Prefira sempre marcas conhecidas para o leite condensado, creme de leite e chocolate em pó. A diferença de centavos no custo reflete em reais na qualidade percebida.</p>

                    <h2>2. Padronização e Pesagem</h2>
                    <ul>
                        <li><strong>Use Balança:</strong> Sempre pese a massa antes de assar para garantir que todos os caseirinhos tenham exatamente o mesmo tamanho e peso. Isso assegura custos idênticos e fidelidade do cliente.</li>
                        <li><strong>Nivelamento de Coberturas:</strong> Utilize colheres de medidas ou sacos de confeitar para distribuir a cobertura de forma simétrica.</li>
                    </ul>

                    <div class="tip-box">
                        <p><strong>Dica de Embalagem:</strong> Nunca feche o caseirinho ou mini vulcão com a tampa plástica se a cobertura ou o bolo ainda estiverem mornos. O vapor condensará na tampa, molhando o bolo e diminuindo a validade do produto.</p>
                    </div>

                    <h2>3. Conservação e Validade</h2>
                    <p>Bolos sem frutas frescas na decoração duram de 3 a 4 dias em temperatura ambiente fresca. Se contiverem morango ou outras frutas frescas, devem ser mantidos sob refrigeração e consumidos em até 24 horas.</p>
                </div>
            `
        },
        "3_1": {
            id: "3_1",
            moduleId: 3,
            moduleName: "Módulo 3: Montagem",
            title: "Vídeo Aula: Montagem e Decoração",
            type: "video",
            videoUrl: "https://www.youtube-nocookie.com/embed/tBByI2ZcZms?controls=1&modestbranding=1&rel=0", 
            index: 4,
            badge: "PRÁTICA EM VÍDEO",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Vídeo Aula Prática</p>
                    <p><strong>Pasta de Vídeos:</strong> <a href="https://drive.google.com/drive/u/0/home" target="_blank" class="text-brand-gold underline hover:text-brand-champagne font-bold">Acessar Google Drive <i class="fa-solid fa-up-right-from-square text-[9px]"></i></a></p>
                    <p class="text-[10px] text-brand-textMuted italic mt-2">Nota: O player acima está carregando um vídeo modelo demonstrativo de montagem de bolos. Você pode acessar sua pasta no Google Drive pelo link acima.</p>
                </div>
            `,
            content: `
                <div class="rich-text-container fade-in mt-6">
                    <div class="tip-box flex items-start gap-3 bg-red-950/10 border-brand-gold/30">
                        <i class="fa-solid fa-circle-exclamation text-brand-gold text-sm mt-0.5 shrink-0"></i>
                        <div class="text-[11px] text-brand-textMuted font-medium m-0 leading-relaxed">
                            Se o player não carregar devido a bloqueios de segurança do seu celular/navegador, <a href="https://www.youtube.com/watch?v=tBByI2ZcZms" target="_blank" class="text-brand-gold underline font-bold hover:text-white">clique aqui para assistir diretamente no YouTube</a>.
                        </div>
                    </div>
                    
                    <h1>📹 DETALHES DA VÍDEO AULA DE MONTAGEM</h1>
                    <p>Na vídeo aula acima, você aprenderá as técnicas de acabamento que fazem o produto "vender pelos olhos". A montagem correta impede que a cobertura transborde de forma bagunçada e melhora a experiência do cliente ao abrir a embalagem.</p>
                    
                    <h2>Pontos Chave da Aula:</h2>
                    <ul>
                        <li><strong>Ponto de Cobertura Ideal:</strong> Como atingir o ponto de "fita grossa" para que a cobertura escorra pelos lados do mini vulcão sem ficar líquida demais.</li>
                        <li><strong>Aplicação dos Confeitos:</strong> Adicionar granulados nobres (como splits de chocolate ou blossoms) em vez de granulados comuns de açúcar para elevar o valor cobrado pelo produto.</li>
                        <li><strong>Fechamento Seguro:</strong> Como travar as tampas da embalagem forneada sem danificar a cobertura do bolo.</li>
                    </ul>
                </div>
            `
        },
        "4_1": {
            id: "4_1",
            moduleId: 4,
            moduleName: "Módulo 4: Vendas no iFood",
            title: "Como se Cadastrar no iFood",
            type: "text",
            index: 5,
            badge: "CADASTRO DELIVERY",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Guia de Cadastro Passo a Passo</p>
                    <p><strong>Página Oficial:</strong> <a href="https://parceiros.ifood.com.br/" target="_blank" class="text-brand-gold underline hover:text-brand-champagne font-bold">Portal de Parceiros iFood <i class="fa-solid fa-up-right-from-square text-[9px]"></i></a></p>
                </div>
            `,
            content: `
                <div class="rich-text-container fade-in">
                    <div class="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden mb-6 border border-white/[0.06]">
                        <img src="https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=1200&auto=format&fit=crop" alt="Cadastro no iFood" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-gradient-to-t from-brand-darker/60 to-transparent"></div>
                    </div>
                    <h1>📋 CADASTRO PASSO A PASSO PARA CONFEITARIAS NO IFOOD</h1>
                    <p>Vender no iFood é um dos pilares mais rápidos para alavancar o faturamento com caseirinhos. O aplicativo conta com milhares de clientes famintos buscando doces diariamente.</p>
                    
                    <h2>1. Pré-Requisitos Necessários</h2>
                    <ul>
                        <li><strong>CNPJ Ativo:</strong> Embora o iFood aceite CPF em algumas regiões com taxas mais altas, o recomendado é ter um CNPJ (o MEI é perfeito e abre em 10 minutos).</li>
                        <li><strong>Conta Bancária:</strong> Vinculada ao CNPJ ou ao CPF do titular cadastrado.</li>
                        <li><strong>Aparelho Celular ou Computador:</strong> Com acesso à internet para rodar o Gestor de Pedidos.</li>
                    </ul>

                    <h2>2. Escolhendo o Plano Correto</h2>
                    <p>O iFood oferece duas opções principais de parceria:</p>
                    <ul>
                        <li><strong>Plano Básico (Você Entrega):</strong> Comissão média de 12% sobre o valor do pedido + 3,2% de taxa de cartão. Recomendado se você possui um motoboy parceiro ou se você mesma faz as entregas de carro/moto por perto.</li>
                        <li><strong>Plano Entrega (iFood Entrega):</strong> Comissão média de 23% sobre o valor do pedido + 3,2% de taxa de cartão. O iFood disponibiliza os motoboys dele para retirar na sua casa. É a melhor opção para começar sem se preocupar com logística.</li>
                    </ul>

                    <div class="tip-box">
                        <p><strong>Dica de Sucesso:</strong> Cadastre sua loja na categoria <strong>"Doces & Bolos"</strong>. Essa categoria converte até 40% mais do que cadastrar apenas como "Restaurante" ou "Lanches".</p>
                    </div>

                    <h2>3. Como iniciar o cadastro agora</h2>
                    <p>Clique no botão dourado abaixo para ir ao site oficial de parceiros iFood, preencha os dados da sua confeitaria e aguarde a aprovação do contrato (geralmente aprovado em até 48 horas):</p>
                    
                    <a href="https://parceiros.ifood.com.br/" target="_blank" class="flex items-center justify-center gap-2 rounded-xl bg-brand-gold hover:bg-brand-champagne px-6 py-3.5 text-xs font-bold text-brand-darker max-w-sm mt-4 transition-all shadow-lg shadow-brand-gold/10 group">
                        Ir para Cadastro de Parceiros iFood
                        <i class="fa-solid fa-arrow-up-right-from-square text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
                    </a>
                </div>
            `
        },
        "4_2": {
            id: "4_2",
            moduleId: 4,
            moduleName: "Módulo 4: Vendas no iFood",
            title: "Estratégias de Delivery para Faturar Alto",
            type: "text",
            index: 6,
            badge: "ESTRATÉGIAS",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Estratégias de Marketing e Precificação</p>
                    <p><strong>Objetivo:</strong> Aumentar visibilidade e vender todos os dias.</p>
                </div>
            `,
            content: `
                <div class="rich-text-container fade-in">
                    <div class="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden mb-6 border border-white/[0.06]">
                        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop" alt="Estratégias de Delivery" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-gradient-to-t from-brand-darker/60 to-transparent"></div>
                    </div>
                    <h1>💡 ESTRATÉGIAS PARA VENDER CASEIRINHOS TODOS OS DIAS NO DELIVERY</h1>
                    <p>Não basta apenas cadastrar a loja, é preciso destacar-se da concorrência com inteligência comercial. Aqui estão as regras de ouro dos campeões de venda no iFood:</p>
                    
                    <h2>1. Cardápio Vendedor (Copywriting)</h2>
                    <p>Os clientes compram com os olhos. Use títulos apetitosos e descrições detalhadas com gatilhos de sabor.</p>
                    <ul>
                        <li><strong>Título Ruim:</strong> Bolo de Cenoura.</li>
                        <li><strong>Título Excelente:</strong> Caseirinho de Cenoura com Vulcão de Brigadeiro Cremoso (450g)</li>
                        <li><strong>Descrição Perfeita:</strong> "Deliciosa massa super fofinha de cenoura coberta com nosso brigadeiro de chocolate gourmet feito com cacau nobre. Serve de 2 a 3 pessoas. A combinação perfeita para o seu lanche da tarde!"</li>
                    </ul>

                    <h2>2. Precificação Inteligente (Embutindo Taxas)</h2>
                    <p>Como o iFood cobra comissão (12% a 23%), você **nunca** deve vender pelo mesmo preço do WhatsApp. Calcule o preço de venda dividindo o custo pelo fator de margem.</p>
                    <div class="tip-box">
                        <p><strong>Fórmula Prática:</strong> Se o seu bolo custa R$ 10 de ingrediente e você quer lucrar R$ 10 vendendo por R$ 20 no WhatsApp, no iFood (Plano Entrega) você deve cadastrá-lo por cerca de R$ 26,90 a R$ 28,90 para cobrir a comissão e manter o seu lucro líquido de R$ 10 intacto.</p>
                    </div>

                    <h2>3. Aproveitando o "Efeito Inauguração"</h2>
                    <p>O iFood impulsiona novas lojas nas primeiras 2 semanas. Aproveite esse período para rodar promoções agressivas: participe de campanhas de cupom de R$ 5,00 e ofereça entrega grátis em um raio de 3km. Isso fará você acumular as primeiras 30 avaliações de 5 estrelas rapidamente, sustentando as vendas no longo prazo.</p>

                    <h2>4. Cuidado Extremo com a Embalagem</h2>
                    <p>Caseirinhos têm coberturas cremosas. Peça aos entregadores cuidado no transporte e utilize **cintas ou berços de papelão** para travar a fôrma forneável dentro da sacola de papel kraft, impedindo que o bolo vire ou a cobertura grude na tampa plástica durante as curvas do motoqueiro.</p>
                </div>
            `
        },
        "5_1": {
            id: "5_1",
            moduleId: 5,
            moduleName: "Bônus Especial",
            title: "Planilha de Custos & Precificação (Canva)",
            type: "spreadsheet",
            index: 7,
            badge: "MATERIAL BÔNUS",
            details: `
                <div class="space-y-2">
                    <p><strong>Tipo:</strong> Planilha Pronta e Editável no Canva</p>
                    <p><strong>Link do Canva:</strong> <a href="https://canva.link/eu1zsvqmq4muro5" target="_blank" class="text-brand-gold underline hover:text-brand-champagne font-bold">Acessar no Canva <i class="fa-solid fa-up-right-from-square text-[9px]"></i></a></p>
                    <p class="text-[10px] text-brand-textMuted italic mt-2">Dica: Ao abrir o link, faça uma cópia do design para o seu perfil do Canva para editar e imprimir sempre que precisar.</p>
                </div>
            `,
            content: "" // Managed by spreadsheet view
        }
    },
    lessonOrder: ["1_1", "2_1", "2_2", "3_1", "4_1", "4_2", "5_1"]
};

// INITIAL MOCK COMMENTS
const mockComments = {
    "1_1": [
        { name: "Mariana Souza", date: "Há 1 dia", text: "Excelente material! Estou começando totalmente do zero e as explicações iniciais me deram muita segurança. Parabéns pelo método!", initial: "MS" },
        { name: "Rita de Cássia", date: "Há 3 dias", text: "Estava procurando uma renda extra para fazer no final de semana e acho que os caseirinhos vão dar muito certo aqui no meu bairro. Ansiosa pelas receitas!", initial: "RC" }
    ],
    "2_1": [
        { name: "Beatriz M.", date: "Há 2 dias", text: "O PDF é muito lindo e super prático! Baixei no celular para ler enquanto cozinho. As fotos abrem o apetite só de olhar.", initial: "BM" },
        { name: "Carlos Eduardo", date: "Há 4 dias", text: "Receitas maravilhosas. Fiz o de Ninho com Morangos ontem e a família inteira devorou! Perfeito o ponto das coberturas.", initial: "CE" }
    ],
    "2_2": [
        { name: "Juliana Lima", date: "Há 5 dias", text: "Essas dicas de pesagem parecem óbvias mas fazem toda a diferença! Eu não pesava minhas massas e sempre saíam tamanhos diferentes. Valeu pelo toque!", initial: "JL" }
    ],
    "3_1": [
        { name: "Ana Paula Silva", date: "Há 2 horas", text: "Que montagem incrível! Fiquei impressionada com a facilidade do ponto de bico. Essa dica de usar saco de confeitar me ajudou muito, os bolos ficam lindos.", initial: "AS" },
        { name: "Patrícia Alves", date: "Há 1 dia", text: "Vídeo super explicativo. O passo a passo ajudou muito a entender a quantidade ideal de cobertura no centro do bolo.", initial: "PA" }
    ],
    "4_1": [
        { name: "Jéssica Medeiros", date: "Há 1 dia", text: "Fiz meu cadastro de MEI como indicado e o iFood aprovou a loja em menos de 24 horas! Essa aula explicou tudo muito mastigadinho.", initial: "JM" },
        { name: "Marcos V.", date: "Há 3 dias", text: "Muito bom saber as taxas exatas dos planos antes de assinar. Escolhi o plano Entrega para começar e está sendo ótimo.", initial: "MV" }
    ],
    "4_2": [
        { name: "Amanda Gomes", date: "Há 12 horas", text: "Essa fórmula de precificação salvou minha margem de lucro! Eu estava vendendo no iFood pelo mesmo preço do balcão e saindo no prejuízo por causa das taxas.", initial: "AG" },
        { name: "Sônia Helena", date: "Há 2 dias", text: "Coloquei as cintas de papelão nas embalagens como ensinado e meus caseirinhos estão chegando perfeitos! Os clientes até elogiaram nas avaliações.", initial: "SH" }
    ],
    "5_1": [
        { name: "Clara G.", date: "Há 12 horas", text: "Essa planilha no Canva é sensacional! Consegui montar o meu menu personalizado e calcular os preços exatos. Meus clientes adoraram o visual novo.", initial: "CG" },
        { name: "Fernanda Ribeiro", date: "Há 2 dias", text: "Facilitou minha vida 100%! Eu quebrava a cabeça calculando custos no papel e agora é só preencher os dados. Vale ouro esse bônus!", initial: "FR" }
    ]
};

// APP STATE VARIABLES
let activeLessonId = "1_1";
let completedLessons = {};
let commentsData = {};
let currentView = "dashboard"; // 'dashboard' or 'player'

// ON PAGE LOAD INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    // 1. Load data from localStorage
    loadStorageData();

    // 2. Initialize Splash Screen progress bar animation
    const splashBar = document.getElementById("splash-bar");
    const splashStatus = document.getElementById("splash-status");
    const splashScreen = document.getElementById("splash-screen");
    
    setTimeout(() => { if (splashBar) splashBar.style.width = "40%"; }, 200);
    setTimeout(() => { 
        if (splashBar) splashBar.style.width = "75%";
        if (splashStatus) splashStatus.innerText = "Processando módulos...";
    }, 600);
    setTimeout(() => { 
        if (splashBar) splashBar.style.width = "100%";
        if (splashStatus) splashStatus.innerText = "Pronto!";
    }, 1100);

    setTimeout(() => {
        if (splashScreen) {
            splashScreen.classList.add("opacity-0");
            setTimeout(() => {
                splashScreen.style.display = "none";
            }, 700);
        }
    }, 1500);

    // 3. Render sidebar completion checkboxes & update progress text/bar
    updateSidebarIcons();
    updateProgressPercentage();

    // 4. Default view is Dashboard
    showView("dashboard");
});

// LOAD STORAGE DATA
function loadStorageData() {
    // Progress Status
    const storedProgress = localStorage.getItem("renda_doces_completed");
    if (storedProgress) {
        completedLessons = JSON.parse(storedProgress);
    } else {
        completedLessons = {};
    }

    // Comments Forum
    const storedComments = localStorage.getItem("renda_doces_comments");
    if (storedComments) {
        commentsData = JSON.parse(storedComments);
    } else {
        commentsData = JSON.parse(JSON.stringify(mockComments)); // Clone mock initial comments
        localStorage.setItem("renda_doces_comments", JSON.stringify(commentsData));
    }
}

// TOGGLE SIDEBAR (MOBILE VIEW)
function toggleSidebar() {
    document.body.classList.toggle("sidebar-open");
}

// EXPAND / COLLAPSE MODULE ACCORDION IN SIDEBAR
function toggleModule(moduleId) {
    const content = document.getElementById(`content-mod-${moduleId}`);
    const chevron = document.getElementById(`chevron-mod-${moduleId}`);
    const moduleBtn = document.querySelector(`[data-module="${moduleId}"] > button`);

    // Toggle heights
    if (content.style.maxHeight === "0px" || !content.style.maxHeight) {
        content.style.maxHeight = content.scrollHeight + "px";
        chevron.style.transform = "rotate(180deg)";
        moduleBtn.classList.add("active-module-btn");
    } else {
        content.style.maxHeight = "0px";
        chevron.style.transform = "rotate(0deg)";
        moduleBtn.classList.remove("active-module-btn");
    }
}

// SWITCH VIEWS BETWEEN DASHBOARD & PLAYER
function showView(viewName) {
    currentView = viewName;
    const dashView = document.getElementById("view-dashboard");
    const playerView = document.getElementById("view-player");
    const sidebar = document.getElementById("sidebar");

    if (viewName === "dashboard") {
        dashView.classList.remove("hidden");
        playerView.classList.add("hidden");
        sidebar.classList.add("hidden");
        // Pause any video iframe if playing
        const iframe = document.getElementById("video-iframe");
        if (iframe) iframe.src = "";
    } else {
        dashView.classList.add("hidden");
        playerView.classList.remove("hidden");
        sidebar.classList.remove("hidden");
        // Reload active lesson content to populate correctly
        selectLesson(activeLessonId);
    }
}

// ACTION BUTTON: START FROM THE VERY FIRST LESSON
function startFirstLesson() {
    activeLessonId = "1_1";
    showView("player");
}

// CLICKING A CARD IN DASHBOARD OPENS THE RESPECTIVE MODULE'S FIRST LESSON
function openModuleFromDashboard(moduleId) {
    let targetLessonId = "1_1"; // Default
    if (moduleId === 1) targetLessonId = "1_1";
    else if (moduleId === 2) targetLessonId = "2_1";
    else if (moduleId === 3) targetLessonId = "3_1";
    else if (moduleId === 4) targetLessonId = "4_1";
    else if (moduleId === 5) targetLessonId = "5_1";

    activeLessonId = targetLessonId;
    showView("player");
}

// SELECT LESSON TO SHOW IN VIEWPORT
function selectLesson(lessonId) {
    activeLessonId = lessonId;
    const lesson = courseDatabase.lessons[lessonId];
    if (!lesson) return;

    // Expand parent module accordion if closed
    const parentModuleId = lesson.moduleId;
    const contentAccordion = document.getElementById(`content-mod-${parentModuleId}`);
    if (contentAccordion && (contentAccordion.style.maxHeight === "0px" || !contentAccordion.style.maxHeight)) {
        // Expand and collapse others
        for (let i = 1; i <= 5; i++) {
            const acc = document.getElementById(`content-mod-${i}`);
            const chev = document.getElementById(`chevron-mod-${i}`);
            const btn = document.querySelector(`[data-module="${i}"] > button`);
            if (acc && i !== parentModuleId) {
                acc.style.maxHeight = "0px";
                if (chev) chev.style.transform = "rotate(0deg)";
                if (btn) btn.classList.remove("active-module-btn");
            }
        }
        toggleModule(parentModuleId);
    }

    // Update Header
    document.getElementById("header-module-name").innerText = lesson.moduleName.toUpperCase();
    document.getElementById("header-lesson-title").innerText = lesson.title;

    // Remove active class from all buttons and add to target
    document.querySelectorAll(".lesson-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    const activeBtn = document.querySelector(`[data-lesson="${lessonId}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    // Hide all contents viewers
    document.getElementById("viewer-text").classList.add("hidden");
    document.getElementById("viewer-video").classList.add("hidden");
    document.getElementById("viewer-pdf").classList.add("hidden");
    document.getElementById("viewer-spreadsheet").classList.add("hidden");

    // Handle Viewer display type
    if (lesson.type === "text") {
        const textViewer = document.getElementById("viewer-text");
        textViewer.innerHTML = lesson.content;
        textViewer.classList.remove("hidden");
    } else if (lesson.type === "video") {
        document.getElementById("viewer-video").classList.remove("hidden");
        // Update Video Iframe src safely
        const iframe = document.getElementById("video-iframe");
        if (iframe.src !== lesson.videoUrl) {
            iframe.src = lesson.videoUrl;
        }
        
        // Also append additional rich details text under the video if available
        const detailsContainer = document.getElementById("viewer-text");
        detailsContainer.innerHTML = lesson.content;
        detailsContainer.classList.remove("hidden");
    } else if (lesson.type === "pdf") {
        document.getElementById("viewer-pdf").classList.remove("hidden");
    } else if (lesson.type === "spreadsheet") {
        document.getElementById("viewer-spreadsheet").classList.remove("hidden");
    }

    // Update details card info
    document.getElementById("lesson-details-content").innerHTML = lesson.details;

    // Update Progress Checkbox Button state in Header
    updateCompleteButtonUI(lessonId);

    // Update Prev & Next Navigation Buttons in main area
    const currentIndex = courseDatabase.lessonOrder.indexOf(lessonId);
    const totalLessons = courseDatabase.lessonOrder.length;
    
    document.getElementById("lesson-index-indicator").innerText = `AULA ${currentIndex + 1} DE ${totalLessons}`;
    
    // Prev Button State
    const prevBtn = document.getElementById("prev-lesson-btn");
    if (currentIndex === 0) {
        prevBtn.disabled = true;
        prevBtn.style.opacity = "0.4";
        prevBtn.style.cursor = "not-allowed";
    } else {
        prevBtn.disabled = false;
        prevBtn.style.opacity = "1";
        prevBtn.style.cursor = "pointer";
    }

    // Next Button State
    const nextBtn = document.getElementById("next-lesson-btn");
    if (currentIndex === totalLessons - 1) {
        nextBtn.disabled = true;
        nextBtn.style.opacity = "0.4";
        nextBtn.style.cursor = "not-allowed";
    } else {
        nextBtn.disabled = false;
        nextBtn.style.opacity = "1";
        nextBtn.style.cursor = "pointer";
    }

    // Close Mobile Sidebar upon navigation
    document.body.classList.remove("sidebar-open");

    // Render Comments Section
    renderComments(lessonId);
}

// NAVIGATE LESSON (PREV / NEXT)
function navigateLesson(direction) {
    const currentIndex = courseDatabase.lessonOrder.indexOf(activeLessonId);
    const targetIndex = currentIndex + direction;
    const totalLessons = courseDatabase.lessonOrder.length;

    if (targetIndex >= 0 && targetIndex < totalLessons) {
        selectLesson(courseDatabase.lessonOrder[targetIndex]);
    }
}

// TOGGLE CURRENT LESSON COMPLETION STATUS
function toggleCurrentLessonCompletion() {
    const isCompleted = !completedLessons[activeLessonId];
    completedLessons[activeLessonId] = isCompleted;

    // Save to local storage
    localStorage.setItem("renda_doces_completed", JSON.stringify(completedLessons));

    // Update UI Elements
    updateCompleteButtonUI(activeLessonId);
    updateSidebarIcons();
    updateProgressPercentage();
}

// UPDATE CHECKBOX BUTTON IN HEADER UI
function updateCompleteButtonUI(lessonId) {
    const isCompleted = completedLessons[lessonId];
    const btnText = document.getElementById("complete-btn-text");
    const btnIcon = document.getElementById("complete-btn-icon");
    const btn = document.getElementById("complete-btn");

    if (isCompleted) {
        btnText.innerText = "Concluída";
        btnIcon.className = "fa-solid fa-circle-check text-brand-gold";
        btn.classList.add("border-brand-gold/30", "bg-brand-gold/5", "text-white");
    } else {
        btnText.innerText = "Marcar como Concluída";
        btnIcon.className = "fa-regular fa-circle text-brand-textMuted";
        btn.className = "flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] text-[10px] sm:text-xs font-bold text-gray-300 hover:text-white transition-all";
    }
}

// UPDATE CHECKBOXES NEXT TO EACH SIDEBAR LESSON BUTTON
function updateSidebarIcons() {
    courseDatabase.lessonOrder.forEach(lessonId => {
        const btn = document.querySelector(`[data-lesson="${lessonId}"]`);
        if (btn) {
            const iconSpan = btn.querySelector(".lesson-status-icon");
            if (iconSpan) {
                if (completedLessons[lessonId]) {
                    iconSpan.innerHTML = '<i class="fa-solid fa-circle-check text-brand-gold"></i>';
                } else {
                    iconSpan.innerHTML = '<i class="fa-regular fa-circle"></i>';
                }
            }
        }
    });
}

// UPDATE PROGRESS PERCENTAGE WIDGET
function updateProgressPercentage() {
    const totalLessons = courseDatabase.lessonOrder.length;
    let completedCount = 0;
    
    courseDatabase.lessonOrder.forEach(lessonId => {
        if (completedLessons[lessonId]) completedCount++;
    });

    const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    
    // Update Sidebar progress bar
    document.getElementById("progress-percentage").innerText = `${percentage}%`;
    document.getElementById("progress-bar").style.width = `${percentage}%`;
    document.getElementById("progress-completed-text").innerText = `${completedCount} de ${totalLessons} concluídas`;

    // Update Dashboard progress bar
    document.getElementById("dash-progress-percentage").innerText = `${percentage}%`;
    document.getElementById("dash-progress-bar").style.width = `${percentage}%`;
}

// RENDER COMMENTS FOR AN ACTIVE LESSON
function renderComments(lessonId) {
    const comments = commentsData[lessonId] || [];
    const listContainer = document.getElementById("comments-list");
    const commentsCount = document.getElementById("comments-count");

    // Update Comments Count Badge
    commentsCount.innerText = `${comments.length} ${comments.length === 1 ? 'comentário' : 'comentários'}`;

    if (comments.length === 0) {
        listContainer.innerHTML = `
            <div class="py-8 text-center text-brand-textMuted text-xs italic">
                Nenhum comentário nesta aula ainda. Seja o primeiro a postar!
            </div>
        `;
        return;
    }

    let commentsHtml = "";
    comments.forEach(comment => {
        commentsHtml += `
            <div class="py-4 first:pt-0 last:pb-0 fade-in">
                <div class="flex gap-3 items-start">
                    <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-champagne/10 border border-brand-gold/15 text-brand-gold font-bold text-xs uppercase">
                        ${comment.initial || comment.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div class="space-y-1 min-w-0 flex-1">
                        <div class="flex items-center justify-between">
                            <h4 class="text-xs font-bold text-white truncate">${comment.name}</h4>
                            <span class="text-[9px] text-brand-textMuted shrink-0">${comment.date}</span>
                        </div>
                        <p class="text-xs text-brand-textMuted leading-relaxed">${comment.text}</p>
                    </div>
                </div>
            </div>
        `;
    });

    listContainer.innerHTML = commentsHtml;
}

// HANDLE NEW COMMENT SUBMISSION
function handleCommentSubmit(event) {
    event.preventDefault();
    const commentInput = document.getElementById("comment-text");
    const text = commentInput.value.trim();
    if (!text) return;

    // Create New Comment structure
    const newComment = {
        name: "Você (Aluno Vip)",
        date: "Agora mesmo",
        text: text,
        initial: "VC"
    };

    // Initialize list if not present
    if (!commentsData[activeLessonId]) {
        commentsData[activeLessonId] = [];
    }

    // Add to active lesson comments list
    commentsData[activeLessonId].unshift(newComment);

    // Save to localStorage
    localStorage.setItem("renda_doces_comments", JSON.stringify(commentsData));

    // Clear Textarea input
    commentInput.value = "";

    // Re-render Comments
    renderComments(activeLessonId);
}
