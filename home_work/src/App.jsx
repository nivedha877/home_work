import { useState } from "react";
function Count() {
  const [count, setCount] = useState(0); 

  return (
    <div>
      <p>Count: {number}</p>
      <button onClick={() => setCount(number + 1)}>Increase</button>
      <button onClick={() => setCount(number - 1)}>Decrease</button>
    </div>
  );
}
export default Count;