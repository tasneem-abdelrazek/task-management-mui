import React, { useState } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import { Delete, Edit, CheckCircle } from "@mui/icons-material";

export default function TaskManagementApp() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Build Task App", completed: true },
  ]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask.trim(), completed: false },
    ]);
    setNewTask("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      {/* Header */}
      <Typography variant="h3" gutterBottom align="center" sx={{ mb: 4, color: "primary.main" }}>
        Task Management App
      </Typography>

      {/* Input Section */}
      <Paper sx={{ p: 3, mb: 4, backgroundColor: "#f5f5f5" }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={8}>
            <TextField
              label="New Task"
              variant="outlined"
              fullWidth
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleAddTask}
            >
              Add Task
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Task List */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
          Your Tasks
        </Typography>
        <List>
          {tasks.map((task) => (
            <ListItem
              key={task.id}
              sx={{
                mb: 1,
                borderRadius: 2,
                backgroundColor: task.completed ? "#e0f7fa" : "#fff",
                boxShadow: 1,
              }}
              secondaryAction={
                <Box>
                  <IconButton onClick={() => toggleComplete(task.id)} color={task.completed ? "success" : "default"}>
                    <CheckCircle />
                  </IconButton>
                  <IconButton color="primary">
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(task.id)} color="error">
                    <Delete />
                  </IconButton>
                </Box>
              }
            >
              <ListItemText
                primary={
                  <Typography
                    variant="body1"
                    sx={{
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.title}
                  </Typography>
                }
              />
              {task.completed ? <Chip label="Done" color="success" size="small" /> : <Chip label="Pending" color="warning" size="small" />}
            </ListItem>
          ))}
        </List>
      </Paper>

      {/* Footer */}
      <Typography
        variant="body1"
        gutterBottom
        align="center"
        sx={{ mt: 4, fontStyle: "italic", color: "text.secondary" }}
      >
        Thank You for managing your tasks with us!
      </Typography>
    </Container>
  );
}
