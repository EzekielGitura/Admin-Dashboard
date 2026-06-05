const { json, methodNotAllowed, requireDb } = require("./_lib/db");

const tableByResource = {
  mechanics: "mechanic_jobs",
  "car-wash": "car_wash_jobs",
  parking: "parking_sessions",
  inventory: "inventory_items",
  payments: "payments",
  customers: "customers",
  staff: "staff_members",
};

const allowedResources = Object.keys(tableByResource);

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") {
    return json(response, 204, {});
  }

  if (request.method !== "GET") {
    return methodNotAllowed(response);
  }

  const resource = request.query.resource;

  if (!allowedResources.includes(resource)) {
    return json(response, 404, {
      error: "Unknown resource",
      allowedResources,
    });
  }

  const sql = requireDb(response);
  if (!sql) return;

  const tableName = tableByResource[resource];
  const rows = await sql(`select * from ${tableName} order by id desc limit 200`);

  return json(response, 200, {
    resource,
    rows,
  });
};
