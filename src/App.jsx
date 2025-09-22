import './App.css'
import Counter from './counter';
import Batsman from './batsman';
function App() {
 function handleClick(){
  alert("I am clicked.")
 }
 function handleClick2(){
  alert("I am clicked 2")
 }
 const handleClick3=() =>{
  alert("I am clicked 3 done")
 }
 const handleAdd5=(num)=>{
  const newnum =num+5;
  alert(newnum);
 }

  return (
    <>
    
      <h1>Vite + React</h1>
      <button onClick={handleClick}>Click me</button>
      <button onClick={handleClick2}>Click me</button>
      <button onClick={handleClick3}>Click me</button>
      <button onClick={() => handleAdd5(107)}>Click Add 5</button>
      <Counter></Counter>
      <Batsman></Batsman>
    </>
  )
}

export default App
