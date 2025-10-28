import express, { json } from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(json());

let livros = [];

//* Rota de teste
app.get("/", (req, res) => {
  res.send("Servidor rodando com Express 🚀");
});

// TODO: Rota de inclusão de livros
app.post("/livros", (req, res) => {
  const livro = req.body;
  livro.id = Date.now();
  livro.preco = parseFloat(livro.preco) || 0;
  livro.ano = parseInt(livro.ano) || new Date().getFullYear();

  livros.push(livro);
  console.log("Livro adicionado:", livro);
  res.status(201).json(livro);
});

//? Rota de listagem de todos os livros
app.get("/livros", (req, res) => {
  res.json(livros);
});

//! Rota de filtro (busca por título ou autor)
app.get("/livros/filtro/:palavra", (req, res) => {
  const palavra = req.params.palavra.toLowerCase();
  const filtrados = livros.filter(
    (l) =>
      l.titulo.toLowerCase().includes(palavra) ||
      l.autor.toLowerCase().includes(palavra)
  );

  if (filtrados.length === 0) {
    return res.status(404).json({ mensagem: "Nenhum livro encontrado" });
  }

  res.json(filtrados);
});

//? Rota de atualização de preço
app.put("/livros/:id", (req, res) => {
  const id = req.params.id;
  const { preco } = req.body;
  const index = livros.findIndex((l) => l.id == id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  livros[index].preco = parseFloat(preco) || 0;

  res.status(200).json({
    mensagem: "Preço atualizado com sucesso",
    livro: livros[index],
  });
});

//? Rota de exclusão
app.delete("/livros/:id", (req, res) => {
  const id = req.params.id;
  const index = livros.findIndex((l) => l.id == id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Livro não encontrado" });
  }

  livros.splice(index, 1);
  res.status(204).send();
});

// **********************************************
// * NOVAS ROTAS DE RESUMO E GRÁFICO *
// **********************************************

//? Rota de resumo (GET /livros/dados/resumo)
// CORREÇÃO:
app.get("/livros/dados/resumo", (req, res) => {
    if (livros.length === 0) {
        return res.status(200).json({
            num: 0,
            soma: 0,
            maior: 0,
            media: 0,
        });
    }

    const num = livros.length;
    const soma = livros.reduce((acc, l) => acc + l.preco, 0); // Corrigido: l.preco (não 1.preco)
    const maior = Math.max(...livros.map((l) => l.preco)); // Corrigido: l.preco (não 1.preco)
    const media = soma / num;

    res.status(200).json({
        num,
        soma,
        maior,
        media: media.toFixed(2),
    });
});

//? Rota de gráfico (GET /livros/dados/grafico)
// CORREÇÃO:
app.get("/livros/dados/grafico", (req, res) => {
    if (livros.length === 0) {
        return res.status(200).json([]);
    }

    // Agrupa por ano e soma os precos
    const totalPorAno = livros.reduce((acc, l) => {
        acc[l.ano] = (acc[l.ano] || 0) + l.preco; // Corrigido: l.ano e l.preco
        return acc;
    }, {});

    // Transforma em array [{ano, soma}]
    const resultado = Object.keys(totalPorAno).map((ano) => ({
        ano: parseInt(ano), // CONVERTE PARA NÚMERO - ESSENCIAL!
        total: totalPorAno[ano], // Corrigido: deve ser "total" para combinar com frontend
    }));

    res.status(200).json(resultado);
});

// Inicializa o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
