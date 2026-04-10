import React from 'react'
import {ItemCard} from "./ItemCard"

export const CardGrid = ({catalogo}) => {
  return (
    <div id="item-container">
      {catalogo.map((item) => (
        <ItemCard
          key={item.id}
          titulo={item.titulo}
          categoria={item.categoria}
          anio={item.anio}
          destacado={item.destacado}
        />
      ))}
    </div>
  )
}
