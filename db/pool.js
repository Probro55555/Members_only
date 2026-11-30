const { Pool } = require("pg");

module.exports = new Pool({
  host: "localhost", // or wherever the db is hosted
  user: "probro",
  database: "auth_users",
  password: "prouser@1",
  port: 5432, // The default port
});
