import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import { Stack } from "@mui/material";

const TodoCard = ({ item, handleComplete, handleDelete, setTodoForm }) => {
  const { id, title, date, completed } = item;
  return (
    <Accordion
      sx={{
        width: { xs: "19em", md: "30em" },
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel3-content"
        id="panel3-header"
      >
        <Stack component="div">
          <Typography component="span">
            {id}-{title}
          </Typography>
          <Typography component="span" marginRight="auto" color="primary">
            {date}
          </Typography>
        </Stack>
      </AccordionSummary>
      <AccordionActions>
        <Button
          variant="contained"
          color="primary"
          onClick={() => handleComplete(id)}
        >
          {completed ? "UNDO" : "COMLETE"}
        </Button>
        <Button
          disabled={completed}
          variant="contained"
          color="warning"
          onClick={() => setTodoForm(item)}
        >
          EDIT
        </Button>
        <Button
          disabled={completed}
          variant="contained"
          color="error"
          onClick={() => handleDelete(id)}
        >
          DELETE
        </Button>
      </AccordionActions>
    </Accordion>
  );
};

export default TodoCard;
