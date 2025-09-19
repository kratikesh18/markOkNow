import { dbConnect } from "./DB/dbConnect.js";
import { app } from "./server.js";
import dotenv from "dotenv";

const PORT = process.env.PORT | 3000;

dotenv.config({
  path: "./.env",
});


dbConnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log("app started on http://localhost:", PORT);
    });
  })
  .catch((error) => {
    console.log("Failed to start the application");
  });
