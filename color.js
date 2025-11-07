import React,{useState} from "react";
function App(){
    const[color,setColor]=useState("red");
    function handleChange(){
        setColor("violet");
    }
    return (
        <div>
            <h1>The color is {color}!</h1>
            <button onClick={handleChange}>blue</button>
        </div>
    );
}
export default App;