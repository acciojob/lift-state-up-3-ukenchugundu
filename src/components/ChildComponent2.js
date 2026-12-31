import React from "react";

const ChildComponent2 = ({ setSelectedOption }) => {
  return (
    <div className="child child-2">
      <h2>Child Component 2</h2>
      <button
        type="button"
        onClick={() => setSelectedOption && setSelectedOption("Option 2")}
      >
        Option 2
      </button>
    </div>
  );
};

export default ChildComponent2;
