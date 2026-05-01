//rfce
import React, { useState } from 'react'
import Boton from './Boton'

function Semana({laboral=true,extendida=false,
  diasPreseleccionados=[],
  actualizar}) {
    const diasSemana=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

    //Identificar cuando cambien los dias
    //useEffect con la dependencia dias
  return (
    <div>
      {diasSemana.map((nombre, indice) => (
        <Boton 
          key={indice} 
          texto={nombre} 
          activo={diasPreseleccionados[indice]} 
          presionar={() => actualizar(indice)} 
        />
      ))}
    </div>
  )
}

export default Semana