import React from 'react'

export const CustomFooter = () => {
  const date = new Date().getFullYear();
  return (
    <footer>
      @AniGame Catalog Copyrigth {date} Todos los derechos reservados.
    </footer>
  )
}
