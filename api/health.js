const { getDatabaseUrl, getSql, json, methodNotAllowed } = require("./_lib/db");

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") {
    return json(response, 204, {});
  }

  if (request.method !== "GET") {
    return methodNotAllowed(response);
  }

  const sql = getSql();
  let database = {
    configured: Boolean(getDatabaseUrl()),
    reachable: false,
  };

  if (sql) {
    try {
      await sql`select 1`;
      database.reachable = true;
    } catch (error) {
      database.error = error.message;
    }
  }

  return json(response, 200, {
    service: "Sprint Care Auto API",
    ok: true,
    database,
  });
};
