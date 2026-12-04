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
    const search = (searchParams.get("search") || "").trim();

    let rows;
    if (search) {
      const likeTerm = `%${search}%`;
      const result = await query(
        `SELECT id, full_name, email, college, created_at, last_login_at
         FROM users
         WHERE full_name ILIKE $1 OR email ILIKE $1 OR college ILIKE $1
         ORDER BY id DESC`,
        [likeTerm]
      );
      rows = result.rows;
    } else {
      const result = await query(
        `SELECT id, full_name, email, college, created_at, last_login_at
         FROM users ORDER BY id DESC`
      );
      rows = result.rows;
    }

    const csv = toCsv(rows, [
      { key: "id", label: "ID" },
      { key: "full_name", label: "Full Name" },
      { key: "email", label: "Email" },
      { key: "college", label: "College" },
      { key: "created_at", label: "Created At" },
      { key: "last_login_at", label: "Last Login At" },
    ]);

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="scholarshield-users-${Date.now()}.csv"`,
      },
    });
  } catch (err) {
    console.error("Admin users export error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
