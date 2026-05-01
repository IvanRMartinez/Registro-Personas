import { useState } from 'react';
import './Password.css'

function Password(props){
    console.log(props);
    const [type,setType]=useState(props.estadoIncial=='Ver'?'text':'password');
    const [textoBoton,setTextoBoton]=useState(props.estadoIncial=='Ver'?'Ocultar':'Ver');
    const clickVisibilidad=()=>{
        if(type=='password'){
            setType('text');
            setTextoBoton('Ocultar');
        }else{
            setType('password');
            setTextoBoton('Ver');
        }
    }

    return(
        <div>
            <input type={type} className='password' defaultValue={props.valorInicial} 
            // onChange={props.cambioPassword}/>
            onChange={(e)=>props.cambioPassword(e.target.value)}/>
            <button className="mostrar" onClick={clickVisibilidad}>{textoBoton}</button>
        </div>
    );
}

export default Password;