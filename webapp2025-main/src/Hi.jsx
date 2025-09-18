import { useLocation, useParams } from "react-router-dom";

export default function Hello(props) {

    const {n,m} = useParams();
    const urlstring = new URLSearchParams(useLocation().search);
    const name = urlstring.get("name");
    const surname = urlstring.get("surname");
    return (<>
    <h1>Hello {n} {m} {name} {surname}</h1>

    </>);
}
import { useState } from 'react';
import './Hello.css';
function Item({name,isPacked}){
  /*  if(isPacked){
        return (<li>{name}✅</li>);
    }else{
        return (<li>{name}</li>);
    }    */
   //return (<li>{name} {isPacked && '✅'}</li>);
   return isPacked? <li>{name}✅</li>:<li>{name}</li>;

}
export default function Hello() {
    const[count,setCount]=useState(0);
    const [value,setValue]=useState("type here");
    const [TemperatureF,setTemperatureF]=useState();
    return (<>
    <ol>
        <Item name="flashlight" isPacked={true}/>
        <Item name="sunglasses" isPacked={true}/>
        <Item name="towel" isPacked={true}/>

    </ol>
    <input type="text" value={value} 
    onChange={event=>setValue(event.target.value)}/>
    <p>You type {value.length} chars</p>
    <p>{parseFloat(value)}$ equal to {(parseFloat(value) * 31.81).toFixed(2)} Bath</p>
    <input type = 'number' value={TemperatureF} onChange={event=>setTemperatureF(event.target.value)}/>
    <p>{TemperatureF} F = {((parseFloat(TemperatureF) - 32) * 5/9).toFixed(2)} C</p>
    <button onClick={()=>setCount(count-1)}>-</button>
    <button onClick={()=>setCount(0)}>reset</button>
    <button onClick={()=>setCount(count+1)}>+</button>
    <p onMouseDown={()=>console.log('Mouse Down')}
       onMouseUp={()=>console.log('Mouse Up')}
    >You click {count} times</p>


    </>
    );
}