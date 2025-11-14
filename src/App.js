import { useState } from "react";

function App() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");

    const addTask = () => {
        if (input.trim() === "") return;
        setTasks([...tasks, input]);
        setInput("");
    };

    const deleteTask = (indexToDelete) => {
        setTasks(tasks.filter((_, index) => index !== indexToDelete));
    };

    return (
        <div style= {{ padding: "20px", fontFamily: "Arial" }}>
            <h1>My To-Do List</h1>
            <input 
            type="text"
            value={input}
            onChangeCapture={(e) => setInput(e.target.value)}
placeholder="Enter a task..."
/>
<button onClick={addTask}>Add</button>    

<ul>
    {tasks.map((task, index) => (
        <li key={index}>
            {task}
            <button
            style={{ marginLeft: "10px" }}
            onClick={() => deleteTask(index)}
            >
                Delete
            </button>
        </li>
    ))}
</ul>
</div>
    );
}

export default App;