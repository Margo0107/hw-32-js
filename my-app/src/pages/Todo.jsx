import { useState } from "react";
import { TextField, Button, List, ListItem } from "@mui/material";

function Todo() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task.trim()) {
      setList([...list, task]);
      setTask("");
    }
  };

  return (
    <div>
      <TextField
        label="Нова задача"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <Button onClick={addTask} sx={{ ml: 2 }} variant="contained">
        add
      </Button>

      <List>
        {list.map((t, i) => (
          <ListItem key={i}>{t}</ListItem>
        ))}
      </List>
    </div>
  );
}

export default Todo;
