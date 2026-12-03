import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { hashPassword, createSessionToken, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const college = (body.college || "").trim();
    const password = body.password || "";

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: "Full name, email, and password are required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const passwordHash = hashPassword(password);
    const result = await query(
      `INSERT INTO users (full_name, email, college, password_hash, last_login_at)
       VALUES ($1, $2, $3, $4, NOW())
       RETURNING id, full_name, email, college, created_at`,
      [fullName, email, college, passwordHash]
    );

    const user = result.rows[0];
    const userAgent = request.headers.get("user-agent") || "unknown";

    await query(
      `INSERT INTO login_logs (user_id, email, action, status, user_agent)
       VALUES ($1, $2, 'SIGNUP', 'SUCCESS', $3)`,
      [user.id, user.email, userAgent]
    );

    const token = createSessionToken(user);
    const response = NextResponse.json(
      {
        message: "Account created successfully!",
        user: {
          id: user.id,
          fullName: user.full_name,
          email: user.email,
          college: user.college,
        },
      },
      { status: 201 }
    );

    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (err) {
    if (err.code === "23505") {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }
    console.error("Signup error:", err);
    return NextResponse.json(
      { error: "Database error. Check PostgreSQL connection in .env.local." },
      { status: 500 }
    );
  }
}
