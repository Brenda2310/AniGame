import React from 'react'
import {FaStar} from "react-icons/fa"
import { useState } from 'react';

export const ItemCard = ({titulo, categoria, anio, destacado}) => {
  const [favorito, setFavorito] = useState(false);

  function toggleFavorito(){
    setFavorito(!favorito);
  }

  return (
    <div className={destacado ? "item destacado" : "item"}>
      <FaStar onClick={toggleFavorito} className={favorito ? 'favorite' : 'no-favorite'}></FaStar>
      <h3>{titulo}</h3>
      <p>Categoria: {categoria}</p>
      <p>anio: {anio}</p>
    </div>
  )
}
