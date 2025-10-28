import { useState } from "react";
import { useForm } from "react-hook-form";
import { inAxios } from "../../config_axios";

const InclusaoLivros = () => {
  const { register, handleSubmit, reset } = useForm();
  const [aviso, setAviso] = useState("");

  const salvar = async (campos) => {
    try {
      const response = await inAxios.post("livros", campos);
      setAviso(`OK! Livro cadastrado com código ${response.data.id}`);
    } catch (error) {
      setAviso(`Erro... Livro não cadastrado: ${error}`);
    }

    setTimeout(() => {
      setAviso("");
    }, 3000);

    reset({ titulo: "", autor: "", foto: "", ano: "", preco: "" });
  };

  return (
    <div className="container">
      <h4 className="fst-italic mt-3">Inclusão</h4>
      <form onSubmit={handleSubmit(salvar)}>
        {/* Titulo */}
        <div className="form-group">
          <label htmlFor="titulo">Titulo:</label>
          <input
            type="text"
            className="form-control"
            id="titulo"
            required
            autoFocus
            {...register("titulo")}
          />
        </div>

        {/* Autor */}
        <div className="form-group mt-2">
          <label htmlFor="autor">Autor:</label>
          <input
            type="text"
            className="form-control"
            id="autor"
            required
            {...register("autor")}
          />
        </div>

        {/* URL DA FOTO */}
        <div className="form-group mt-2">
          <label htmlFor="foto">URL da Foto:</label>
          <input
            type="text"
            className="form-control"
            id="foto"
            required
            {...register("foto")}
          />
        </div>

        <div className="row mt-2">
          {/* ANO */}
          <div className="col-sm-4">
            <div className="form-group">
              <label htmlFor="ano">Ano de Publicação:</label>
              <input
                type="number"
                className="form-control"
                id="ano"
                required
                {...register("ano")}
              />
            </div>
          </div>

          {/* PRECO */}
          <div className="col-sm-8">
            <div className="form-group">
              <label htmlFor="preco">Preço R$:</label>
              <input
                type="number"
                className="form-control"
                id="preco"
                step="0.2"
                required
                {...register("preco")}
              />
            </div>
          </div>
        </div>

        <input type="submit" className="btn btn-primary mt-3" value="Enviar" />
        <input
          type="button"
          className="btn btn-secondary mt-3 ms-3"
          value="Limpar"
          onClick={() =>
            reset({ titulo: "", autor: "", foto: "", ano: "", preco: "" })
          }
        />
      </form>

      {aviso && (
        <div
          className={
            aviso.startsWith("OK!")
              ? "alert-success"
              : aviso.startsWit("Erro")
              ? "alert alert-danger"
              : ""
          }
        >
          {aviso}
        </div>
      )}
    </div>
  );
};

export default InclusaoLivros;
