
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/run", (req, res) => {
  const { code, language } = req.body;
  res.json({
    output: `Execution simulated for ${language}`,
    code
  });
});

app.listen(4000, () => console.log("API running on 4000"));
