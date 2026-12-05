// Import Express and Express types
import express from "express";
import { Request, Response } from "@types/express";

// Create an instance of Express
const app = express();

// Define Port for the server to listen on
const PORT = process.env.PORT || 5000;

// Define a simple route
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript with Express!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
