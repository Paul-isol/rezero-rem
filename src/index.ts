import config from "dotenv/config";
import express from "express";
import type { Response, Request } from "express";
import contactRoute from "./modules/contacts/contacts.routes";

const app = express();

app.use(express.json());

const port = process.env.PORT;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from Express");
});

app.use("/api/contacts", contactRoute);

app.listen(port, () => {
  console.log("App is running on port", port);
});
