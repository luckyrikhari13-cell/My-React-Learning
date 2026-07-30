import { useState } from "react";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(15);
  const addvalue = () => {
    if (counter < 20) setCounter(counter + 1);
    return;
  };

  const removevalue = () => {
    if (counter > 0) setCounter(counter - 1);
    return;
  };
  return (
    <>
      <h1>Counter project</h1>
      <h2>counter Value :{counter}</h2>

      <button onClick={addvalue}> Add value</button>
      <br />
      <button onClick={removevalue}>remove value</button>
    </>
  );
}

export default App;
