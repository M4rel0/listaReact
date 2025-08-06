import React, { useEffect } from "react";

const PainelFiltro = ({ filtro, setFiltro }) => {
  return (
    <div>
      <p>filtro </p>
      <select value={filtro} onChange={({ target }) => setFiltro(target.value)}>
        <option value="todos">todos</option>
        <option value="icms">ICMS</option>
        <option value="ipva">IPVA</option>
      </select>
    </div>
  );
};

export default PainelFiltro;
