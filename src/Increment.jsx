import { useContext } from "react";
import { CompteurContext } from "./ConpteurContext.jsx";
export default function Increment(){
    const  {increment} = useContext(CompteurContext);

    return (
        <button onClick={increment}>Incrémenter</button>

    )
}