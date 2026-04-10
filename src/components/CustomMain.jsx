import React, { useState } from "react";
import { CardGrid } from "./CardGrid";
import { SearchBar } from "./SearchBar";

export const CustomMain = ({ catalogo }) => {
  const [busqueda, setBusqueda] = useState("");

  const catalogoFiltrado = catalogo.filter(item => 
    item.titulo.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <main>
      <SearchBar busqueda={busqueda} setBusqueda={setBusqueda}></SearchBar>
      <CardGrid catalogo={catalogoFiltrado}></CardGrid>
    </main>
  );
};
