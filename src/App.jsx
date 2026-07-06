import "./App.css";
import { useState } from "react";
import { evaluate } from "mathjs";

function App(){
  const [display, setDisplay] = useState("0");

  function handleClick(value){
    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay(display+value);
    }
  }

  function calculate() {
  try {
    const result = evaluate(display);
    setDisplay(result.toString());
  } catch {
    setDisplay("Error");
  }
}

  function clearDisplay(){
    setDisplay("0");
  }

  function deleteLast(){
    if (display.length ===1){
      setDisplay("0");
    }else{
      setDisplay(display.slice(0, -1));
    }
  }
  function percentage() {
  setDisplay((parseFloat(display) / 100).toString());
}
    
  return(
    <div className="container">
      <h1>Calculator</h1>

    <div>
        <input type="text" value={display} readOnly/>

     <div className="buttons">
  {/* Row 1 */}
  <button onClick={clearDisplay}>C</button>
  <button onClick={deleteLast}>⌫</button>
  <button onClick={percentage}>%</button>
  <button className="operator" onClick={() => handleClick("/")}>/</button>

  {/* Row 2 */}
  <button onClick={() => handleClick("7")}>7</button>
  <button onClick={() => handleClick("8")}>8</button>
  <button onClick={() => handleClick("9")}>9</button>
  <button className="operator" onClick={() => handleClick("*")}>×</button>

  {/* Row 3 */}
  <button onClick={() => handleClick("4")}>4</button>
  <button onClick={() => handleClick("5")}>5</button>
  <button onClick={() => handleClick("6")}>6</button>
  <button className="operator" onClick={() => handleClick("-")}>-</button>

  {/* Row 4 */}
  <button onClick={() => handleClick("1")}>1</button>
  <button onClick={() => handleClick("2")}>2</button>
  <button onClick={() => handleClick("3")}>3</button>
  <button className="operator" onClick={() => handleClick("+")}>+</button>

  {/* Row 5 */}
  <button className="zero" onClick={() => handleClick("0")}>0</button>
  <button onClick={() => handleClick(".")}>.</button>
  <button className="operator" onClick={calculate}>=</button>
</div>
    </div>
    </div>
  );
}
export default App;