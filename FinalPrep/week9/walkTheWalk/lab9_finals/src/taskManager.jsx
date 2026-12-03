import useState from 'react';

export default function TaskTracker(){

    const [inputText, setInputText] = useState('');

    const [tasks, setTasks] = useState([]);

    const remainingCount = tasks.filter((task) => !task.done).length;


    function handleAddTask(e){
        e.preventDefault();
        if(!inputText.trim()) return;

        const newTask = {
            id: Date.now(), 
            text: inputText, 
            done: false,

        };
    }


    setTasks([...tasks, newTask]);
    setInputText('');




function handleToggleTask(id){ // that means we just want to say oh here it's done check completed.

    setTasks(
       
        tasks.map((task) => {

           (task.id === id ? {...task, done: !task.done} : task)

        })

    ); // here we are going with each task id  and inside the tasks list we are going if task.id === id ? true then we check if the task is done or no if its done then marked as done if no it will be not marked as done while if the id is false then it will just return task.
    
}


    function handleDeleteTask(id){
        setTasks(tasks.filter(task => task.id !== id));
    }


  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Tasks ({remainingCount} left)</h2>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit">Add</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid #eee',
            }}
          >
            <span
              onClick={() => handleToggleTask(task.id)}
              style={{
                cursor: 'pointer',
                textDecoration: task.done ? 'line-through' : 'none',
              }}
            >
              {task.text}
            </span>
            <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}