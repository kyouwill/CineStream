-- 1. Criação do Banco de Dados
CREATE DATABASE IF NOT EXISTS cinestream_db;
USE cinestream_db;

-- 2. Tabela de Categorias (Gêneros para organizar conteúdos)
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE,
    descricao TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabela de Usuários (Clientes cadastrados)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,  -- Armazene hashes (ex.: bcrypt)
    data_nascimento DATE,
    endereco TEXT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT TRUE
);

-- 4. Tabela de Conteúdos (Filmes e Séries unificados)
CREATE TABLE conteudos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    descricao TEXT NOT NULL,
    ano INT NOT NULL,
    duracao_minutos INT,  -- NULL para séries (temporadas)
    tipo ENUM('filme', 'serie') NOT NULL,  -- Diferencia filme de série
    preco_aluguel DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    imagem_url VARCHAR(255),  -- URL da capa (ex.: S3)
    trailer_url VARCHAR(255),  -- Embed YouTube
    categoria_id INT NOT NULL,
    disponivel BOOLEAN DEFAULT TRUE,
    data_lancamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT
);

-- 5. Tabela de Aluguéis (Registros de locações)
CREATE TABLE alugueis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    conteudo_id INT NOT NULL,
    data_aluguel TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_expiracao TIMESTAMP NOT NULL,  -- Ex.: 48h após aluguel
    status ENUM('ativo', 'expirado', 'cancelado') DEFAULT 'ativo',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    FOREIGN KEY (conteudo_id) REFERENCES conteudos(id) ON DELETE RESTRICT,
    UNIQUE KEY unique_aluguel (usuario_id, conteudo_id)  -- Um usuário aluga um conteúdo por vez
);

-- 6. Tabela de Pagamentos (Associados a aluguéis)
CREATE TABLE pagamentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    aluguel_id INT NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    metodo_pagamento ENUM('cartao', 'boleto', 'pix') NOT NULL,
    data_pagamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pago', 'pendente', 'recusado') DEFAULT 'pendente',
    transacao_id VARCHAR(100),  -- ID da Stripe/PagSeguro
    FOREIGN KEY (aluguel_id) REFERENCES alugueis(id) ON DELETE CASCADE
);

-- 7. Inserção de Dados de Exemplo
-- Categorias
INSERT INTO categorias (nome, descricao) VALUES 
('Ação', 'Filmes cheios de adrenalina e combates.'),
('Drama', 'Histórias emocionais e profundas.'),
('Comédia', 'Entretenimento leve e engraçado.');

-- Usuários (senha_hash fictícia; use bcrypt na app)
INSERT INTO usuarios (nome, email, senha_hash, data_nascimento) VALUES 
('João Silva', 'joao@email.com', 'hashed_senha_123', '1990-05-15'),
('Maria Oliveira', 'maria@email.com', 'hashed_senha_456', '1985-08-20');

-- Conteúdos
INSERT INTO conteudos (titulo, descricao, ano, duracao_minutos, tipo, preco_aluguel, imagem_url, trailer_url, categoria_id) VALUES 
('Inception', 'Um ladrão entra em sonhos para roubar segredos.', 2010, 148, 'filme', 10.00, 'https://exemplo.com/inception.jpg', 'https://youtube.com/embed/inception', 1),
('The Matrix', 'Realidade simulada e luta pela liberdade.', 1999, 136, 'filme', 8.00, 'https://exemplo.com/matrix.jpg', 'https://youtube.com/embed/matrix', 1),
('Breaking Bad', 'Professor de química vira fabricante de metanfetamina.', 2008, NULL, 'serie', 15.00, 'https://exemplo.com/breakingbad.jpg', 'https://youtube.com/embed/breakingbad', 2),
('The Office', 'Vida cotidiana em um escritório hilário.', 2005, NULL, 'serie', 5.00, 'https://exemplo.com/theoffice.jpg', 'https://youtube.com/embed/theoffice', 3);

-- Aluguéis (exemplo: João alugou Inception em 2023-10-01, expira em 48h)
INSERT INTO alugueis (usuario_id, conteudo_id, data_aluguel, data_expiracao, status) VALUES 
(1, 1, '2023-10-01 10:00:00', DATE_ADD('2023-10-01 10:00:00', INTERVAL 48 HOUR), 'ativo'),
(2, 2, '2023-10-02 14:30:00', DATE_ADD('2023-10-02 14:30:00', INTERVAL 48 HOUR), 'expirado');

-- Pagamentos (associados aos aluguéis)
INSERT INTO pagamentos (aluguel_id, valor, metodo_pagamento, status, transacao_id) VALUES 
(1, 10.00, 'cartao', 'pago', 'stripe_txn_123'),
(2, 8.00, 'pix', 'pago', 'pagseguro_txn_456');