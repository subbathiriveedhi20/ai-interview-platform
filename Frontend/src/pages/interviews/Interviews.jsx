import { Box, Typography, Button } from "@mui/material";

const Interviews = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Interviews
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Manage and practice your AI-powered interviews.
      </Typography>

      <Button variant="contained">Start New Interview</Button>
    </Box>
  );
};

export default Interviews;
