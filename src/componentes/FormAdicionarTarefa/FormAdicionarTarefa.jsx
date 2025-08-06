import React from "react";

const FormAdicionarTarefa = ({ onMandar }) => {
  const [texto, setTexto] = React.useState("");
  const [tipo, setTipo] = React.useState("selecione");

  const quandoMandar = (m) => {
    m.preventDefault();
    if (!texto.trim() || tipo === "selecione") return;
    onMandar(texto, tipo);
    setTexto("");
    setTipo("selecione");
  };
  return (
    <div className="mb-5">
      <form onSubmit={quandoMandar}>
        <input
          className="border-1 rounded-sm  max-w-20"
          type="text"
          value={texto}
          onChange={({ target }) => setTexto(target.value)}
        />
        <select
          className="border-1 rounded-lg m-2"
          value={tipo}
          onChange={({ target }) => setTipo(target.value)}
        >
          <option disabled value="selecione">
            Selecione
          </option>
          <option value="icms">ICMS</option>
          <option value="ipva">IPVA</option>
        </select>

        <button
          className=" border-1 rounded-lg hover:bg-gray-300"
          type="submit"
        >
          {" "}
          enviar
        </button>
      </form>
    </div>
  );
};

export default FormAdicionarTarefa;
