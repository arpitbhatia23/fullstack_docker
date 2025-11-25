import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      "https://frontend-j457.onrender.com/",
    ],
    credentials: true,
  })
);

app.get("/api/message", (req, res) => {
  res.json({ message: "message from chai aur code server" });
});
const port = 8000;
app.listen(port, "0.0.0.0", () => {
  console.log(`server is listenig at  http://localhost:${port}`);
});
