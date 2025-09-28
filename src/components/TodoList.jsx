import React from "react";
import { Box, Typography } from "@mui/material";
import TodoCard from "./TodoCard";
const TodoList = ({
  title,
  todoList,
  handleComplete,
  handleDelete,
  setTodoForm,
}) => {
  return (
    <Box
      sx={{
        marginY: "5em",
        marginX: "auto",
        justifySelf: "center",
      }}
    >
      <Box>
        <Typography
          variant="h4"
          sx={{ marginLeft: "auto", marginBottom: "0.5em" }}
        >
          {title}
        </Typography>
      </Box>

      {todoList.map((item) => (
        <TodoCard
          key={item.id}
          item={item}
          handleComplete={handleComplete}
          handleDelete={handleDelete}
          setTodoForm={setTodoForm}
        />
      ))}
    </Box>
  );
};

export default TodoList;
