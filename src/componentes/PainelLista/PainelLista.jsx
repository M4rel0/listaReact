import React from "react";
import FormAdicionarTarefa from "../FormAdicionarTarefa/FormAdicionarTarefa";
import PainelFiltro from "../PainelFiltro/PainelFiltro";

const PainelLista = () => {
  const [arrLista, setArrLista] = React.useState([
    { id: 1, texto: "Joelson", tipo: "icms", dia: "04/09/25" },
    { id: 2, texto: "andilson", tipo: "ipva", dia: "17/09/25" },
  ]);
  const [filtroValor, setFiltroValor] = React.useState("todos");

  const listaFiltrada = arrLista.filter((item) =>
    filtroValor === "todos" ? true : item.tipo === filtroValor
  );

  return (
    <div className=" flex flex-col items-center justify-center pt-7">
      <FormAdicionarTarefa
        onMandar={(texto, tipo) => {
          setArrLista([
            ...arrLista,
            {
              id: Date.now(),
              texto,
              tipo,
              dia: new Date().toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "2-digit",
                year: "2-digit",
              }),
            },
          ]);
        }}
      />
      <PainelFiltro filtro={filtroValor} setFiltro={setFiltroValor} />
      <table>
        <thead className="border ">
          <tr>
            <th>tipo</th>
            <th>nome</th>
            <th>dia</th>
          </tr>
        </thead>
        <tbody>
          {listaFiltrada.map((ind) => (
            <tr key={ind.id}>
              <td
                className={`border px-2 py-1 ${
                  ind.tipo === "icms" ? "bg-orange-100" : "bg-blue-100"
                }`}
              >
                {ind.tipo}
              </td>
              <td className="border px-2 py-1 max-w-50 overflow-hidden">
                {ind.texto}
              </td>
              <td className="border px-2 py-1">{ind.dia}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PainelLista;
