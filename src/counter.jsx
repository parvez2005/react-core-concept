import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0)

const handleADD =() =>{
    const newcount = count + 1;
    setCount(newcount)
}
const counterStyle ={
    border: "2px solid red"
}
return(
    <div style={counterStyle}>
        <h3>count:{count}</h3>
        <button onClick={handleADD}>Add</button>
    </div>
)
} 