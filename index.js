require("dotenv").config();
const server = require("./src/server");
const db = require("./src/lib/db");

const port = process.env.PORT || 8080;

db.connect()
  .then(() => {
    console.log("DB is connected");
    server.listen(port, () => {
      console.log("Server is nunnig in port ", port);
    });
  })
  .catch((error) => {
    console.error("DB connection error", error);
  });
