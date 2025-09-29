// Catálogo fictício expandido (em produção, busque da API /api/filmes ou do banco de dados SQL)
// Inclui filmes e séries; em app real, use 'tipo' do SQL para filtrar
const conteudos = [  // Renomeei para 'conteudos' para alinhar com o banco SQL
    { 
        id: 1, 
        titulo: 'Inception', 
        preco: 10.00, 
        sinopse: 'Um ladrão entra em sonhos para roubar segredos corporativos.', 
        imagem: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg'  // Pôster oficial de Inception
    },
    { 
        id: 2, 
        titulo: 'The Matrix', 
        preco: 8.00, 
        sinopse: 'Um hacker descobre que a realidade é uma simulação controlada por máquinas.', 
        imagem: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg'  // Pôster oficial de The Matrix
    },
    { 
        id: 5, 
        titulo: 'Interstellar', 
        preco: 11.00, 
        sinopse: 'Um grupo de exploradores usa um buraco de minhoca para superar limitações de viagem espacial.', 
        imagem: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'  // Pôster oficial de Interstellar
    },
];

// Renderizar catálogo (agora usa 'conteudos' em vez de 'filmes')
function renderConteudos(conteudosFiltrados) {
    const container = document.getElementById('filmes');
    container.innerHTML = conteudosFiltrados.map(conteudo => `
        <div class="col-md-4 col-sm-6">  <!-- Ajuste para mais itens: 3 por linha em desktop, 2 em mobile -->
            <div class="card filme-card">
                <img src="${conteudo.imagem}" class="card-img-top" alt="${conteudo.titulo}" 
                     onerror="this.src='https://via.placeholder.com/300x200?text=Imagem+Indispon%C3%ADvel'" 
                     loading="lazy">  <!-- Fallback + lazy loading para performance -->
                <div class="card-body">
                    <h5 class="card-title">${conteudo.titulo}</h5>
                    <p class="card-text">${conteudo.sinopse}</p>
                    <p class="card-text"><strong>R$ ${conteudo.preco.toFixed(2)}</strong></p>
                    <button class="btn btn-primary w-100" onclick="alugar(${conteudo.id})">Alugar Agora</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Busca em tempo real (atualizada para 'conteudos')
document.getElementById('busca').addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase().trim();
    if (termo === '') {
        renderConteudos(conteudos);  // Mostra todos se vazio
        return;
    }
    const filtrados = conteudos.filter(c => 
        c.titulo.toLowerCase().includes(termo) || 
        c.sinopse.toLowerCase().includes(termo)  // Busca também na sinopse para melhor UX
    );
    renderConteudos(filtrados);
});

// Função alugar (simula; em produção, insira no SQL via API)
function alugar(id) {
    const conteudo = conteudos.find(c => c.id === id);
    if (conteudo) {
        alert(`Alugando "${conteudo.titulo}" por R$ ${conteudo.preco.toFixed(2)} por 48h. Redirecionando para pagamento... (Simulação)`);
        // Exemplo de integração: fetch('/api/alugueis', { method: 'POST', body: JSON.stringify({ id: id }) });
    }
}

// Formulário de contato (sem mudanças)
document.getElementById('contato').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Nossa equipe responderá em até 24h via e-mail.');
    e.target.reset();
});

// Login simulado (sem mudanças, mas valide com SQL em produção)
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    if (email && senha) {
        alert(`Login realizado com sucesso para ${email}! Explore o catálogo atualizado.`);
        // Em produção: Valide contra tabela 'usuarios' no SQL
    } else {
        alert('Por favor, preencha e-mail e senha corretamente.');
    }
    e.target.reset();
});

// Inicializar ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    renderConteudos(conteudos);
});