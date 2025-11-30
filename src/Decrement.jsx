import { useContext } from "react";
import { CompteurContext } from "./ConpteurContext.jsx";
export default function Decrement(){
    const  {decrement} = useContext(CompteurContext);

    return (
        <button onClick={decrement}>Décrémenter</button>

    )
}