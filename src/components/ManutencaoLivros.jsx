import React, { useState, useEffect } from 'react';
import { inAxios } from './../../config_axios';
import ItemLista from "./ItemLista.jsx";
import { useForm } from 'react-hook-form';
import "./ItemLista.css";


const ManutencaoLivros = () => {
  const [livros, setLivros] = useState([]);
  const { register, handleSubmit, reset } = useForm();

  const filtrarLista = async (campos) => {
    try {
      const lista = await inAxios.get(`livros/filtro/${campos.palavra}`);
      lista.data.length
        ? setLivros(lista.data)
        : alert("Não foram encontrados livros com esse título ou autor");
    } catch (error) {
      alert(`Erro... Não foi possível obter os dados: ${error}`);
    }
  };

  const obterLista = async () => {
    try {
      const lista = await inAxios.get('livros');
      setLivros(lista.data);
    } catch (error) {
      console.error(`Erro ao buscar livros: ${error}`);
    }
  };

  useEffect(() => {
    obterLista();
  }, []);

  const excluirLivro = async (id, titulo) => {
    if (!window.confirm(`Confirma a exclusão do livro ${titulo}?`)) {
      return;
    }
    try {
      await inAxios.delete(`livros/${id}`);
      setLivros(livros.filter((livro) => livro.id !== id));
    } catch (error) {
      alert(`Erro... Não foi possível excluir o livro: ${error}`);
    }
  };

  const alterarLivro = async (id, titulo, index) => {
  let novoPreco;

  // loop até valor válido
  do {
    novoPreco = prompt(`Informe o novo preço do livro ${titulo}:`);

    if (!novoPreco || isNaN(novoPreco) || Number(novoPreco) <= 0) {
      alert("Preço inválido. Informe um valor válido.");
    } else {
      break;
    }
  // eslint-disable-next-line no-constant-condition
  } while (true);

  // atualiza backend e estado
  try {
    await inAxios.put(`livros/${id}`, { preco: Number(novoPreco) });
    const livroAtualizado = [...livros];
    livroAtualizado[index].preco = Number(novoPreco);
    setLivros(livroAtualizado);
  } catch (error) {
    alert(`Erro... Não foi possível alterar o preço: ${error}`);
  }
};


return (
  <div className="container my-4">
    {/* Cabeçalho e barra de busca */}
    <div className="row gy-3 align-items-center">
      <div className="col-12 col-md-6">
        <h4 className="fst-italic text-light">Manutenção</h4>
      </div>

      <div className="col-12 col-md-6">
        <form onSubmit={handleSubmit(filtrarLista)}>
          <div className="d-flex flex-column flex-sm-row gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Título ou autor do livro"
              required
              {...register("palavra")}
            />
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary w-100">
                Pesquisar
              </button>
              <button
                type="button"
                className="btn btn-danger w-100"
                onClick={() => {
                  reset({ palavra: "" });
                  obterLista();
                }}
              >
                Todos
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>

    {/* Tabela responsiva */}
    <div className="table-responsive mt-4">
  <table className="table table-striped table-dark text-center align-middle tabela-livros">
    <thead className="table-primary text-dark">
      <tr>
        <th scope="col">Cód.</th>
        <th scope="col">Título</th>
        <th scope="col">Autor</th>
        <th scope="col">Ano</th>
        <th scope="col">Preço</th>
        <th scope="col">Foto</th>
        <th scope="col">Ações</th>
      </tr>
    </thead>
    <tbody>
      {livros.map((livro, index) => (
        <ItemLista
          key={livro.id}
          id={livro.id}
          titulo={livro.titulo}
          autor={livro.autor}
          ano={livro.ano}
          preco={livro.preco}
          foto={livro.foto}
          excluirClick={() => excluirLivro(livro.id, livro.titulo)}
          alterarClick={() => alterarLivro(livro.id, livro.titulo, index)}
        />
      ))}
    </tbody>
  </table>
</div>

  </div>
);
};

export default ManutencaoLivros;
