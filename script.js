// Dados das pesquisas baseados nos PDFs enviados
const phpResearchData = {
    title: "🐘 Pesquisa Completa: PHP, XAMPP e MySQL",
    sections: [
        { heading: "🔹 O que é PHP?", content: "PHP (Hypertext Preprocessor) é uma linguagem de código aberto, voltada para desenvolvimento web no lado do servidor. Integra-se facilmente com HTML e diversos bancos como MySQL." },
        { heading: "🔹 Principais características", content: "Open source, execução server-side, suporte a OO e procedural, multi-plataforma, enorme comunidade e compatibilidade com MySQL/MariaDB." },
        { heading: "🔹 Funções básicas utilizadas", content: "echo, print, isset(), empty(), mysqli_connect(), mysqli_query(), session_start(), header(), include/require. Estruturas if/else, loops, funções personalizadas." },
        { heading: "🔹 XAMPP - Significado e componentes", content: "XAMPP: X (Multiplataforma), Apache, MySQL, PHP, Perl. Componentes principais: Apache (servidor web), MySQL (SGBD), PHP (interpretador), phpMyAdmin (gerenciador gráfico do MySQL)." },
        { heading: "🔹 Conexão com MySQL via PHP", content: "Exemplo: mysqli_connect('localhost', 'root', '', 'meubanco'). Utilizamos mysqli_query() para SELECT/INSERT/UPDATE. Boa prática: usar prepared statements para evitar SQL Injection." },
        { heading: "🔹 Tabelas, chave primária e tipos de dados", content: "Tabelas armazenam dados em linhas/colunas. Primary Key identifica unicidade. Tipos comuns: INT, VARCHAR, TEXT, DATE, DATETIME, DECIMAL, BOOLEAN." },
        { heading: "🔹 Comandos SQL usados", content: "SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, ALTER TABLE, DROP TABLE. Em projetos reais também uso JOINs e consultas parametrizadas." },
        { heading: "🔹 Desafios e segurança", content: "Erros de conexão, conflito de portas (Apache), permissões, tratamento de SQL Injection com prepared statements e uso de HTTPS." }
    ]
};

const httpResearchData = {
    title: "🌐 Pesquisa: Requisições HTTP, Parâmetros, Headers, Media Types e APIs",
    sections: [
        { heading: "🔸 O que são requisições HTTP?", content: "Mensagens enviadas por cliente (navegador/app) ao servidor. Principais métodos: GET (buscar), POST (enviar), PUT (atualizar), DELETE (remover), PATCH (atualização parcial)." },
        { heading: "🔸 Parâmetros: Query vs Body", content: "Query Parameters: enviados na URL (ex: ?id=10), ideais para GET/filtros. Body Parameters: enviados no corpo da requisição (JSON/form), usado em POST/PUT para dados complexos." },
        { heading: "🔸 Cabeçalhos HTTP (Headers)", content: "Informações adicionais: Host, Accept, Content-Type, Authorization, User-Agent, Accept-Language. Essenciais para autenticação e negociação de conteúdo." },
        { heading: "🔸 Media Types (Tipos de Mídia)", content: "Indicam formato dos dados. Ex: application/json, text/plain, image/png, video/mp4. Uso do Content-Type: application/json para APIs REST." },
        { heading: "🔸 Integração com APIs", content: "APIs RESTful (baseadas em HTTP), SOAP (XML) e GraphQL (consultas flexíveis). Utilizadas em login social, pagamentos, apps mobile, integração com bancos de dados." },
        { heading: "🔸 Segurança e boas práticas", content: "HTTPS obrigatório, validação de entrada, Authorization: Bearer TOKEN (JWT), evitar exposição de dados sensíveis, controle de sessões." },
        { heading: "🔸 Exemplo de requisição com JSON", content: "POST /api/usuarios - Headers: { 'Content-Type': 'application/json' } - Body: { 'nome': 'Lucas', 'email': 'lucas@email.com' }" }
    ]
};

// Função para criar e baixar PDF com o conteúdo da pesquisa
function downloadPDF(researchType, data) {
    // Criar conteúdo HTML formatado para o PDF
    let content = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${data.title}</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 40px;
                    line-height: 1.6;
                    color: #333;
                }
                h1 {
                    color: #D4AF37;
                    border-bottom: 2px solid #D4AF37;
                    padding-bottom: 10px;
                }
                h2 {
                    color: #0a1a2f;
                    margin-top: 20px;
                }
                .section {
                    margin-bottom: 20px;
                    page-break-inside: avoid;
                }
                .footer {
                    margin-top: 40px;
                    text-align: center;
                    font-size: 12px;
                    color: #666;
                    border-top: 1px solid #ccc;
                    padding-top: 10px;
                }
            </style>
        </head>
        <body>
            <h1>${data.title}</h1>
            <p><strong>Data da pesquisa:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
            <p><strong>Fonte:</strong> Pesquisa acadêmica baseada nos conteúdos das aulas 7 e 15</p>
    `;
    
    data.sections.forEach(section => {
        content += `
            <div class="section">
                <h2>${section.heading}</h2>
                <p>${section.content}</p>
            </div>
        `;
    });
    
    content += `
            <div class="footer">
                <p>© 2026 - Pesquisa desenvolvida para disciplina de Desenvolvimento Web</p>
                <p>Conteúdo baseado nos arquivos Pesquisa.pdf e Pesquisa2.pdf</p>
            </div>
        </body>
        </html>
    `;
    
    // Criar blob e fazer download
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pesquisa_${researchType}_${new Date().toISOString().slice(0,10)}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Modal functions
function showModal(data) {
    const modal = document.getElementById('researchModal');
    const modalContentDiv = document.getElementById('modalContent');
    if (!modal || !modalContentDiv) return;
    
    let html = `<h2 style="color: #D4AF37; font-size: 1.8rem; margin-bottom: 1rem; border-left: 4px solid #D4AF37; padding-left: 1rem;">${data.title}</h2>`;
    data.sections.forEach(section => {
        html += `
            <div style="margin-bottom: 1.5rem;">
                <h3 style="color: #F5E2A4; font-size: 1.3rem; margin-bottom: 0.4rem;">${section.heading}</h3>
                <p style="color: #e0edff; line-height: 1.5;">${section.content}</p>
            </div>
        `;
    });
    html += `<div style="margin-top: 1.8rem; border-top: 1px dashed rgba(212,175,55,0.4); padding-top: 1rem; font-style: italic; color: #b9c8ff;">📌 Baseado nos arquivos Pesquisa.pdf e Pesquisa2.pdf — Aulas 7 e 15.</div>`;
    modalContentDiv.innerHTML = html;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('researchModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Abrir modais
    document.getElementById('openPhpResearch')?.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(phpResearchData);
    });
    
    document.getElementById('openHttpResearch')?.addEventListener('click', (e) => {
        e.preventDefault();
        showModal(httpResearchData);
    });
    
    // Download PDFs
    document.getElementById('downloadPhpPdf')?.addEventListener('click', (e) => {
        e.preventDefault();
        downloadPDF('php_mysql_xampp', phpResearchData);
    });
    
    document.getElementById('downloadHttpPdf')?.addEventListener('click', (e) => {
        e.preventDefault();
        downloadPDF('http_requests_apis', httpResearchData);
    });
    
    // Fechar modal
    const closeBtn = document.getElementById('closeModalBtn');
    const modalElement = document.getElementById('researchModal');
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modalElement) {
        modalElement.addEventListener('click', (e) => {
            if (e.target === modalElement) closeModal();
        });
    }
    
    // Tecla ESC fecha modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalElement && modalElement.style.display === 'flex') {
            closeModal();
        }
    });
});