import { Container, Typography } from "@mui/material";
import WeeklyView from "../components/WeeklyView";

export default function WeeklyDashboard() {
  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Weekly Dashboard
      </Typography>

      <WeeklyView />
    </Container>
  );
}
