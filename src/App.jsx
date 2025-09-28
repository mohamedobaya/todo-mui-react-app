import React, { useState } from "react";
import dayjs from "dayjs";
import {
  Box,
  TextField,
  CssBaseline,
  ThemeProvider,
  createTheme,
} from "@mui/material";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import Form from "./components/Form";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

const lightTheme = createTheme({
  palette: {
    mode: "light",
  },
});

const initialTodoList = [
  {
    id: 1,
    title: "Go to Gym",
    date: "2022-04-15",
    completed: false,
  },
  {
    id: 2,
    title: "Buy Groceries",
    date: "2022-04-16",
    completed: false,
  },
  {
    id: 3,
    title: "Study German",
    date: "2022-04-17",
    completed: true,
  },
  {
    id: 4,
    title: "Go to the club",
    date: "2022-04-18",
    completed: true,
  },
  {
    id: 5,
    title: "Study Redux",
    date: "2022-04-18",
    completed: false,
  },
];

const newTodo = {
  id: 0,
  title: "",
  date: dayjs(Date.now()),
  completed: false,
};

const App = () => {
  // -------- States --------
  const [theme, setTheme] = useState("light");
  const [todoList, setTodoList] = useState(initialTodoList);
  const [todoForm, setTodoForm] = useState(newTodo);
  const [editMode, setEditMode] = useState(false);
  // -------- Handlers --------
  // changin themes
  const handleTheme = () => {
    if (theme === "light") setTheme("dark");
    else setTheme("light");
  };
  // marking todo-item as completed
  const handleComplete = (id) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };
  // deleting todo-item
  const handleDelete = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };
  // -------- variables --------
  const pendingTodos = todoList.filter((todo) => !todo.completed);
  const completedTodos = todoList.filter((todo) => todo.completed);
  return (
    <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
      <CssBaseline />
      <Header
        theme={theme}
        handleTheme={handleTheme}
        noOfItems={todoList.length}
      />
      <Form
        todoForm={todoForm}
        setTodoForm={setTodoForm}
        todoList={todoList}
        setTodoList={setTodoList}
      />
      {pendingTodos.length > 0 && (
        <TodoList
          title="Pending"
          todoList={pendingTodos}
          handleComplete={handleComplete}
          handleDelete={handleDelete}
          setTodoForm={setTodoForm}
        />
      )}
      {completedTodos.length > 0 && (
        <TodoList
          title="Completed"
          todoList={completedTodos}
          handleComplete={handleComplete}
          handleDelete={handleDelete}
          setTodoForm={setTodoForm}
        />
      )}
    </ThemeProvider>
  );
};

export default App;
