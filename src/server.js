const express = require("express");
const authRouter = require("./routes/auth.routes");

const app = express();
app.use(express.json());

app.use("/api/auth", authRouter);

const PORT = 4000;
app.listen(PORT, () => console.log(` Server is running on ${PORT}-port`));
