const ItemLista = ({ id, titulo, autor, ano, preco, foto, excluirClick, alterarClick }) => {
  return (
    <tr>
      <td data-label="Cód.">{id}</td>
      <td data-label="Título">{titulo}</td>
      <td data-label="Autor">{autor}</td>
      <td data-label="Ano">{ano}</td>
      <td data-label="Preço" className="text-end">
        {Number(preco).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </td>
      <td data-label="Foto" className="text-center">
        <img src={foto} alt="Capa do livro" width="75" />
      </td>
      <td data-label="Ações" className="text-center">
        <i className="excluir text-danger fw-bold" title="Excluir" onClick={excluirClick}>
          &#10008;
        </i>
        <i className="altera text-success fw-bold ms-2" title="Alterar" onClick={alterarClick}>
          &#36;
        </i>
      </td>
    </tr>
  );
};

export default ItemLista;