import http from "http";
import app from "./src/app.js";
import { initSocket } from "./src/soket.js";

const PORT = 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

// Start server
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});