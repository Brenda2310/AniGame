import React from "react";

export const SearchBar = ({ busqueda, setBusqueda }) => {
  function handleChange(event) {
    const valor = event.target.value;
    setBusqueda(valor);
  }
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Buscar por titulo"
      value={busqueda}
      onChange={handleChange}
    ></input>
  );
};
