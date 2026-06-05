const { neon } = require("@neondatabase/serverless");

const getDatabaseUrl = () => process.env.DATABASE_URL;

const getSql = () => {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    return null;
  }

  return neon(databaseUrl);
};

const json = (response, statusCode, body) => {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json");
  response.setHeader("Access-Control-Allow-Origin", process.env.FRONTEND_ORIGIN || "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  response.end(JSON.stringify(body));
};

const methodNotAllowed = (response, allowed = ["GET"]) => {
  response.setHeader("Allow", allowed.join(", "));
  json(response, 405, { error: "Method not allowed" });
};

const requireDb = (response) => {
  const sql = getSql();

  if (!sql) {
    json(response, 503, {
      error: "Database is not configured",
      message: "Set DATABASE_URL on Vercel with the Neon pooled Postgres connection string.",
    });
    return null;
  }

  return sql;
};

module.exports = {
  getDatabaseUrl,
  getSql,
  json,
  methodNotAllowed,
  requireDb,
};
