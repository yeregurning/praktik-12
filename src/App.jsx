// App.jsx
import React from "react";
import Counter from "./components/Counter.jsx";
import "./App.css"; // Import CSS

const App = () => {
    return (
        <div className="app-container">
            <h2 className="counter-title">Redux Toolkit Counter Example</h2>
            <Counter />
        </div>
    );
};

export default App;