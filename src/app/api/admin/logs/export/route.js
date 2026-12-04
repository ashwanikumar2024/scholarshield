import { NextResponse } from "next/server";
import { getAdminSessionUser } from "@/lib/adminAuth";
import { query } from "@/lib/db";

function toCsv(rows, columns) {
  const header = columns.map((c) => c.label).join(",");
  const escape = (val) => {
    if (val === null || val === undefined) return "";
    const str = String(val);
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const lines = rows.map((row) => columns.map((c) => escape(row[c.key])).join(","));
  return [header, ...lines].join("\n");
}

export async function GET(request) {
  const admin = await getAdminSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const action = (searchParams.get("action") || "").trim().toUpperCase();
    const status = (searchParams.get("status") || "").trim().toUpperCase();

    const conditions = [];
    const values = [];

    if (action && ["SIGNUP", "LOGIN"].includes(action)) {
      values.push(action);
      conditions.push(`action = $${values.length}`);
    }
    if (status && ["SUCCESS", "FAILED"].includes(status)) {
      values.push(status);
      conditions.push(`status = $${values.length}`);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const result = await query(
      `SELECT id, user_id, email, action, status, user_agent, logged_in_at
       FROM login_logs
       ${whereClause}
       ORDER BY logged_in_at DESC`,
      values
    );

    const csv = toCsv(result.rows, [
      { key: "id", label: "ID" },
      { key: "user_id", label: "User ID" },
      { key: "email", label: "Email" },
      { key: "action", label: "Action" },
      { key: "status", label: "Status" },
      { key: "user_agent", label: "User Agent" },
      { key: "logged_in_at", label: "Logged In At" },
    ]);

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="scholarshield-logs-${Date.now()}.csv"`,
      },
    });
  } catch (err) {
    console.error("Admin logs export error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
