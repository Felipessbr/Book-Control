import React, { useState, useEffect } from 'react';
import { inAxios } from './../../config_axios';
import { Chart } from "react-google-charts";

const ResumoLivros = () => {
    const [resumo, setResumo] = useState({}); // Deve ser objeto, não array
    const [grafico, setGrafico] = useState([]);

    const obterDados = async () => { // Corrigido nome da função
        try {
            const dadosResumo = await inAxios.get('livros/dados/resumo');
            setResumo(dadosResumo.data);
            
            const dadosGrafico = await inAxios.get('livros/dados/grafico');
            const arrayGrafico = [['Ano', 'R$ Total']];
            
            dadosGrafico.data.forEach((dado) =>
                arrayGrafico.push([dado.ano.toString(), dado.total]) // Corrigido: parênteses, não colchetes
            );
            setGrafico(arrayGrafico);
        } catch (error) {
            alert(`Erro... Não foi possível obter os dados: ${error}`); // Template string corrigida
        }
    };

    useEffect(() => {
        obterDados();
    }, []);

    return (
    <div className="container mt-4">
      <h4 className="text-center mb-4">Resumo</h4>

      {/* Cards de Resumo */}
      <div className="d-flex flex-wrap justify-content-center gap-3">
        <div className="btn btn-outline-primary btn-lg d-flex flex-column align-items-center">
          <p className="badge bg-danger fs-5 mb-1">{resumo.num}</p>
          <p className="mb-0 text-center">N° de Livros Cadastrados</p>
        </div>

        <div className="btn btn-outline-primary btn-lg d-flex flex-column align-items-center">
          <p className="badge bg-danger fs-5 mb-1">
            {Number(resumo.soma).toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="mb-0 text-center">Total Investido em Livros</p>
        </div>

        <div className="btn btn-outline-primary btn-lg d-flex flex-column align-items-center">
          <p className="badge bg-danger fs-5 mb-1">
            {Number(resumo.maior).toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="mb-0 text-center">Maior Preço Cadastrado</p>
        </div>

        <div className="btn btn-outline-primary btn-lg d-flex flex-column align-items-center">
          <p className="badge bg-danger fs-5 mb-1">
            {Number(resumo.media).toLocaleString("pt-BR", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="mb-0 text-center">Preço Médio dos Livros</p>
        </div>
      </div>

      {/* Gráfico */}
      <div className="d-flex justify-content-center mt-5">
        <div style={{ width: "100%", maxWidth: "1000px" }}>
          <Chart
            width={"100%"}
            height={"420px"}
            chartType="ColumnChart"
            loader={<div>Carregando gráfico...</div>}
            data={grafico}
            options={{
              title: "Total de Investimento em Livros - por Ano de Publicação",
              chartArea: { width: "80%" },
              hAxis: {
                title: "Ano de Publicação",
              },
              vAxis: {
                title: "Preço acumulado (R$)",
              },
              legend: { position: "none" },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ResumoLivros;