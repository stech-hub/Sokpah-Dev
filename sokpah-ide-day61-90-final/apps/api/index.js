
import express from "express";
import cors from "cors";
import { exec } from "child_process";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/run/python", (req, res) => {
  const { code } = req.body;
  fs.writeFileSync("main.py", code);

  exec("python main.py", { timeout: 3000 }, (err, stdout, stderr) => {
    if (err) {
      return res.json({ output: stderr || err.message });
    }
    res.json({ output: stdout });
  });
});

app.post("/deploy", (req, res) => {
  res.json({ url: "https://app.sokpah.dev/demo-project" });
});

app.listen(4000, () => console.log("Final API running on 4000"));
