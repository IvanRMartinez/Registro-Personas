import React, { useEffect, useState } from 'react'
import datosPersonas from './datos/personas.json'
import Semana from './semana/Semana'

function ListaPersonas() {
  const [personas,setPersonas]=useState([]);
  const [formularioVisible,setFormularioVisible]=useState(false);
  const [nombre,setNombre]=useState('');
  const [disponibilidad,setDisponibilidad]=useState([false,false,false,false,false,false,false]);
  const [editandoIndex, setEditandoIndex] = useState(null);

  const cambiarDisponibilidad=(indice)=>{
    let nuevaDisponibilidad=[...disponibilidad];
    nuevaDisponibilidad[indice]=!nuevaDisponibilidad[indice];
    setDisponibilidad(nuevaDisponibilidad);
  }

  useEffect(() => {
    
    let personasAlmacenadas=localStorage.getItem("personas");

    
    if(!personasAlmacenadas){
        localStorage.setItem("personas",JSON.stringify(datosPersonas));
        setPersonas(datosPersonas);
    }else{
        
        setPersonas(JSON.parse(personasAlmacenadas));
    }
    console.log(personas);
  }, []);


  const guardar=()=>{
    if (nombre.trim()==='') return alert("El nombre no puede estar vacío");
    let nuevaPersona={"nombre":nombre,"disponibilidad":disponibilidad};
    let nuevaListaPersonas=[...personas];
    if (editandoIndex !== null) {
        
        nuevaListaPersonas[editandoIndex] = nuevaPersona;
    } else {
        
        nuevaListaPersonas.push(nuevaPersona);
    }
    
    setPersonas(nuevaListaPersonas);
    localStorage.setItem('personas',JSON.stringify(nuevaListaPersonas));
    cancelar();
  }

  const editar = (indice) => {
    const personaAEditar = personas[indice];
    setNombre(personaAEditar.nombre);
    setDisponibilidad(personaAEditar.disponibilidad);
    setEditandoIndex(indice);
    setFormularioVisible(true);
  }

  const eliminar = (indice) => {
    const nuevaListaPersonas = personas.filter((_, i) => i !== indice);
    setPersonas(nuevaListaPersonas);
    localStorage.setItem('personas', JSON.stringify(nuevaListaPersonas));
  }

  const cancelar = () => {
    setNombre('');
    setDisponibilidad([false, false, false, false, false, false, false]);
    setEditandoIndex(null); 
    setFormularioVisible(false);
}
  
  return (
    <div>
        <button type='button' onClick={()=>setFormularioVisible(true)}>Agregar</button>
        {formularioVisible && <form>
          <input type="text" value={nombre} placeholder='Nombre de la persona' 
          onChange={(event)=>setNombre(event.target.value)} />
          <Semana actualizar={cambiarDisponibilidad} diasPreseleccionados={disponibilidad}></Semana>
          <button type='button'onClick={guardar} >Guardar</button>
          <button type='button' onClick={()=>setFormularioVisible(false)}>Cancelar</button>
        </form>
        }
        <table>
          <thead>
            <tr>
              <th>Persona</th>
              <th>Disponibilidad</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {personas.map((persona,index)=>
            <tr key={index}>
              <td>{persona.nombre}</td>
              <td><Semana diasPreseleccionados={persona.disponibilidad}></Semana></td>
              <td>
                <button type="button" onClick={() => editar(index)}>Editar</button>
                <button type="button" onClick={() => eliminar(index)}>Eliminar</button>
              </td>
            </tr>
            )}
          </tbody>
        </table>
        
    </div>
  )
}

export default ListaPersonas
