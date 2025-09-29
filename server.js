const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',  // Ou IP do seu servidor
  user: 'root',
  password: 'sua_senha',
  database: 'cinestream_db'
});

// Exemplo: Rota para buscar catálogo
app.get('/api/filmes', (req, res) => {
  connection.query(
    'SELECT * FROM conteudos WHERE disponivel = TRUE',
    (error, results) => {
      if (error) throw error;
      res.json(results);
    }
  );
});
// No server.js, após conexão MySQL
app.get('/api/filmes', (req, res) => {
    connection.query(
        `SELECT id, titulo, preco_aluguel AS preco, descricao AS sinopse, imagem_url AS imagem 
         FROM conteudos WHERE disponivel = TRUE`,
        (error, results) => {
            if (error) return res.status(500).json({ error });
            res.json(results);
        }
    );
});
// No topo do script, substitua o array por:
let conteudos = [];
fetch('/api/conteudos')  // Rota que consulta SQL: SELECT * FROM conteudos WHERE disponivel=TRUE
    .then(response => response.json())
    .then(data => {
        conteudos = data.map(row => ({
            id: row.id,
            titulo: row.titulo,
            preco: row.preco_aluguel,
            sinopse: row.descricao,
            imagem: row.imagem_url  // Do S3 ou TMDB
        }));
        renderConteudos(conteudos);
    })
    .catch(error => {
        console.error('Erro ao carregar catálogo:', error);
        renderConteudos([]);  // Ou fallback para array local
    });