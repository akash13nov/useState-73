import { useState } from "react";

const App = () => {
  const [marks, setmarks] = useState([56, 70, 90, 13, 28]);
  function gracedMarks() {
    const newMarks = marks.map((elem) => {
      return elem + 5;
    });
    setmarks(newMarks);
  }

  return (
    <div>
      {marks.map((elem, idx) => {
        return (
          <h1 key={idx}>
            Student{idx + 1} = {elem}
          </h1>
        );
      })}
      <button onClick={gracedMarks}>Give them grace</button>
    </div>
  );
};

export default App;
