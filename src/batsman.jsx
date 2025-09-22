import { useState } from "react";

export default function Batsman(){
    const [runs,setRuns] =useState(0);
    const [sixes,setSixes] =useState(0)
    const [fours,setFours] =useState(0)
    const [singeles,setSingles] =useState(0);
    const handlesingle =()=>{
        const updatedruns=runs + 1;
        setRuns(updatedruns);

        const updatedsingles = singeles+1;
        setSingles(updatedsingles)
    }
    const handlsix=()=>{
const updatedruns =runs+6;
setRuns(updatedruns)
const updatedsixes =sixes +1;
setSixes(updatedsixes)
    }
    
    const handlefour =()=>{
        const updatedruns=runs+4;
        setRuns(updatedruns)
        const updatedFour = fours+1;
        setFours(updatedFour)
    }
    return(
        <div>
            <h3>Player:Bangla player</h3>
            <button onClick={handlesingle}>Add single</button>
            <p>singeles:{singeles}</p>
            <p>sixes:{sixes}</p>
            <p>Fours:{fours}</p>
            <h1>Runs:{runs}</h1>
            <button onClick={handlsix}>Six</button>
            <button onClick={handlefour}>Four</button>
        </div>
    )
}
