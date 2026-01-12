import { Container, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CalendarView from "../components/CalendarView";
import "./calender.css";

export default function CalendarPage() {
  const navigate = useNavigate();

  const handleSelectDate = (dateObj) => {
  const localDate = `${dateObj.getFullYear()}-${String(
    dateObj.getMonth() + 1
  ).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`;

  navigate(`/day/${localDate}`);
};


  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Calendar
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Select a date to view or log your meals
      </Typography>

      <Paper sx={{ p: 2 }}>
        <CalendarView onSelectDate={handleSelectDate} />
      </Paper>
    </Container>
  );
}
