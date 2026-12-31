import React from "react";

const ChildComponent1 = ({ setSelectedOption }) => {
  return (
    <div className="child child-1">
      <h2>Child Component 1</h2>
      <button
        type="button"
        onClick={() => setSelectedOption && setSelectedOption("Option 1")}
      >
        Option 1
      </button>
    </div>
  );
};

export default ChildComponent1;
