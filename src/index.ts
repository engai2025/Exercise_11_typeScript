import express from "express";
import goodbyeRoutes from "./routes/goodbyeRoutes";

const app = express();

app.use(express.json());

app.use("/", goodbyeRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});