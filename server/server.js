import "dotenv/config";
import app from "./src/app.js";
import { connectToDb } from "./src/db/db.js";

const PORT = process.env.PORT || 5000;

connectToDb()
  .then(
    app.listen(PORT, () => {
      console.log("server is running");
    })
  )
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });
