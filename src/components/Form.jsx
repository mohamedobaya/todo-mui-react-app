import React from "react";
import dayjs from "dayjs";
import { Box, Button, TextField } from "@mui/material";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const Form = ({ todoForm, setTodoForm, todoList, setTodoList }) => {
  const idGenerator = (todos) => {
    if (todos.length === 0) return 1;

    const todosIds = todos.map((item) => item.id);
    const maxId = Math.max(...todosIds);

    return maxId + 1;
  };

  const handleTitle = (event) => {
    setTodoForm({
      ...todoForm,
      title: event.target.value,
    });
  };

  const handleDate = (newDate) => {
    setTodoForm({
      ...todoForm,
      date: newDate, // DatePicker passes the date directly, not event.target.value
    });

    console.log(todoForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (todoForm.id === 0) {
      const newTodo = {
        id: idGenerator(todoList),
        title: todoForm.title,
        date: todoForm.date
          ? typeof todoForm.date === "string"
            ? todoForm.date
            : todoForm.date.format("YYYY-MM-DD")
          : null,
        completed: false,
      };

      alert("Todo item have been added!");

      setTodoList([...todoList, newTodo]);
    } else {
      const updatedTodolist = todoList.map((item) => {
        if (item.id === todoForm.id) {
          return {
            ...item,
            title: todoForm.title,
            date: todoForm.date
              ? typeof todoForm.date === "string"
                ? todoForm.date
                : todoForm.date.format("YYYY-MM-DD")
              : null,
          };
        } else {
          return item;
        }
      });

      alert("Todo item have been updated!");

      setTodoList(updatedTodolist);
    }

    // Clear form after submission
    setTodoForm({
      id: 0,
      title: "",
      date: dayjs(Date.now()),
    });
  };
  const clearForm = () => {
    setTodoForm({
      id: 0,
      title: "",
      date: dayjs(Date.now()),
    });
  };
  const editMode = todoForm.id !== 0;

  return (
    <Box
      component="form"
      sx={{
        marginY: "3em",
        marginX: "auto",
        justifySelf: "center",
      }}
    >
      <TextField
        id="outlined-basic"
        label="Todo-Title"
        variant="outlined"
        value={todoForm.title}
        onChange={handleTitle}
        required
        sx={{
          marginY: "0.8em",
          width: { xs: "19em", md: "30em" },
        }}
      />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DemoContainer components={["DatePicker"]}>
          <DatePicker
            label="Basic date picker"
            value={todoForm.date ? dayjs(todoForm.date) : null}
            onChange={handleDate}
            required
            sx={{
              marginY: "0.8em",
              width: { xs: "19em", md: "30em" },
            }}
          />
        </DemoContainer>
      </LocalizationProvider>
      <Button
        variant="contained"
        color={editMode ? "warning" : "primary"}
        onClick={handleSubmit}
        disabled={todoForm.title === ""}
        sx={{
          marginY: "0.8em",
          width: "100%",
        }}
      >
        {editMode ? "EDIT" : "ADD"}
      </Button>
      {editMode && (
        <Button
          variant="contained"
          color="error"
          onClick={clearForm}
          sx={{
            width: "100%",
          }}
        >
          CANCEL
        </Button>
      )}
    </Box>
  );
};

export default Form;
