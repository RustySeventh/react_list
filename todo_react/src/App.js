import { useState } from "react";

let nextId = 0;

export default function List() {
  const [name, setname] = useState('');
  const [tasks, setTask]  = useState([]);

  return (
    <>
    <h1>Your todo list:</h1>
    <input
      value={name}
      onChange={e => setname(e.target.value)}
      
    />
    <button onClick={() => {
      setTask([
        ...tasks,
        {id:nextId++, name: name}
      ]);
    } }>Add </button>
    <ul>
      {tasks.map(task => (
        <li key={task.id}>{task.name}
        <button onClick={() => {
          setTask(
            tasks.filter(t => 
              t.id !== task.id
            )
          );
        }}>
          Delete
        </button>
        </li>
      ))}
    </ul>
    </>
  );
}