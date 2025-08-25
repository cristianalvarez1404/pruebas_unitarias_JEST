import express from "express";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(express.json());

app.get("/ping", (req, res) => {
  res.json("Pong");
});

app.get("/tasks", (req, res) => {
  return res.status(200).json([])
});

app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  if(!title || !description) return res.sendStatus(400).json([])

  return res.status(200).json({ id: uuidv4(), title:title, description:description });
});

export default app;
