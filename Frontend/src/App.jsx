import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

function App() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        AI Interview Platform
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Your AI-powered interview preparation workspace.
      </Typography>

      <Card sx={{ maxWidth: 450 }}>
        <CardContent>
          <Chip
            label="AI Powered"
            color="primary"
            size="small"
            sx={{ mb: 2 }}
          />

          <Typography variant="h5" gutterBottom>
            Welcome to your dashboard
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Practice interviews, generate questions and evaluate your
            performance.
          </Typography>

          <Button variant="contained" color="primary">
            Get Started
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default App;
