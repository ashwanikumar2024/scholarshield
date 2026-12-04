import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { query } from "@/lib/db";

// GET: list the logged-in user's saved scholarships
export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  try {
    const result = await query(
      `SELECT scholarship_id, scholarship_data, saved_at
       FROM saved_scholarships
       WHERE user_id = $1
       ORDER BY saved_at DESC`,
      [user.id]
    );

    const saved = result.rows.map((row) => row.scholarship_data);
    return NextResponse.json({ saved });
  } catch (err) {
    console.error("Get saved scholarships error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}

// POST: save a scholarship for the logged-in user. Body: { scholarship }
export async function POST(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const scholarship = body.scholarship;

    if (!scholarship || !scholarship.id) {
      return NextResponse.json({ error: "Scholarship data is required." }, { status: 400 });
    }

    await query(
      `INSERT INTO saved_scholarships (user_id, scholarship_id, scholarship_data)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, scholarship_id) DO NOTHING`,
      [user.id, scholarship.id, JSON.stringify(scholarship)]
    );

    return NextResponse.json({ message: "Scholarship saved." }, { status: 201 });
  } catch (err) {
    console.error("Save scholarship error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}

// DELETE: remove a saved scholarship for the logged-in user. Query: ?id=<scholarshipId>
export async function DELETE(request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const scholarshipId = searchParams.get("id");

    if (!scholarshipId) {
      // No id provided: clear all saved scholarships for this user
      await query(`DELETE FROM saved_scholarships WHERE user_id = $1`, [user.id]);
      return NextResponse.json({ message: "All saved scholarships cleared." });
    }

    await query(
      `DELETE FROM saved_scholarships WHERE user_id = $1 AND scholarship_id = $2`,
      [user.id, scholarshipId]
    );

    return NextResponse.json({ message: "Scholarship removed." });
  } catch (err) {
    console.error("Remove saved scholarship error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
