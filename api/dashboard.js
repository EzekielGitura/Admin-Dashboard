const { json, methodNotAllowed, requireDb } = require("./_lib/db");

module.exports = async function handler(request, response) {
  if (request.method === "OPTIONS") {
    return json(response, 204, {});
  }

  if (request.method !== "GET") {
    return methodNotAllowed(response);
  }

  const sql = requireDb(response);
  if (!sql) return;

  const [summary] = await sql`
    select
      coalesce(sum(amount), 0)::numeric as revenue,
      coalesce(sum(amount - cost), 0)::numeric as profit,
      count(*)::int as payments_count
    from payments
  `;

  const departmentRevenue = await sql`
    select
      department,
      coalesce(sum(amount), 0)::numeric as revenue,
      coalesce(sum(amount - cost), 0)::numeric as profit
    from payments
    group by department
    order by department
  `;

  const lowStockItems = await sql`
    select id, part_name, quantity, reorder_level
    from inventory_items
    where quantity <= reorder_level
    order by part_name
  `;

  const activeParking = await sql`
    select count(*)::int as count
    from parking_sessions
    where status = 'Parked'
  `;

  return json(response, 200, {
    summary,
    departmentRevenue,
    activeParkingCount: activeParking[0]?.count || 0,
    lowStockItems,
  });
};
