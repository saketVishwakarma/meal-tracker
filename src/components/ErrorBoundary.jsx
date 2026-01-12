import React from "react";
import { Container, Typography, Button } from "@mui/material";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("App crashed:", error, errorInfo);
  }

  handleReload = () => {
    localStorage.clear();
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container sx={{ py: 6, textAlign: "center" }}>
          <Typography variant="h5" gutterBottom>
            Something went wrong 😕
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Don’t worry — your app didn’t break permanently.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            onClick={this.handleReload}
          >
            Reset & Reload
          </Button>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
