
import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";

type RouteContext = {
  params: Promise<{ secret: string }>;
};

function isValidSecret(providedSecret: string) {
  const adminSecret = process.env.ADMIN_DASHBOARD_SECRET;

  if (!adminSecret) {
    console.error("ADMIN_DASHBOARD_SECRET is missing.");
    return false;
  }

  const provided = Buffer.from(providedSecret);
  const expected = Buffer.from(adminSecret);

  if (provided.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(provided, expected);
}

export async function GET(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { secret } = await params;

    // Verify admin secret
    if (!isValidSecret(secret)) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);

    // Pagination settings
    const requestedPage = Number(searchParams.get("page")) || 1;
    const requestedLimit = Number(searchParams.get("limit")) || 10;

    const page = Math.max(1, Math.floor(requestedPage));
    const limit = Math.min(50, Math.max(1, Math.floor(requestedLimit)));

    // Search and attendance filter
    const search = (searchParams.get("search") || "")
      .trim()
      .slice(0, 100);

    const attendance = searchParams.get("attendance") || "all";

    if (!["all", "attending", "not-attending"].includes(attendance)) {
      return NextResponse.json(
        { error: "Invalid attendance filter." },
        { status: 400 }
      );
    }

    // Escape characters that could interfere with the search expression
    const safeSearch = search.replace(/(["\\])/g, "\\$1");

    // Calculate overall summary counts
    const [
      totalResult,
      attendingResult,
      notAttendingResult,
    ] = await Promise.all([
      supabaseAdmin
        .from("rsvps")
        .select("id", { count: "exact", head: true }),

      supabaseAdmin
        .from("rsvps")
        .select("id", { count: "exact", head: true })
        .eq("attending", true),

      supabaseAdmin
        .from("rsvps")
        .select("id", { count: "exact", head: true })
        .eq("attending", false),
    ]);

    if (
      totalResult.error ||
      attendingResult.error ||
      notAttendingResult.error
    ) {
      console.error("Admin summary error:", {
        total: totalResult.error,
        attending: attendingResult.error,
        notAttending: notAttendingResult.error,
      });

      return NextResponse.json(
        { error: "Could not retrieve RSVP summary." },
        { status: 500 }
      );
    }

    // Build paginated RSVP query
    let query = supabaseAdmin
      .from("rsvps")
      .select(
        "id, name, email, attending, message, created_at, updated_at",
        { count: "exact" }
      )
      .order("created_at", { ascending: false });

    // Apply search across name and email
    if (safeSearch) {
      query = query.or(
        `name.ilike."%${safeSearch}%",email.ilike."%${safeSearch}%"`
      );
    }

    // Apply attendance filter
    if (attendance === "attending") {
      query = query.eq("attending", true);
    } else if (attendance === "not-attending") {
      query = query.eq("attending", false);
    }

    // Fetch only the requested page
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error("Admin RSVP fetch error:", error);

      return NextResponse.json(
        { error: "Could not retrieve RSVP records." },
        { status: 500 }
      );
    }

    const filteredTotal = count ?? 0;
    const totalPages = Math.max(1, Math.ceil(filteredTotal / limit));

    return NextResponse.json(
      {
        summary: {
          total: totalResult.count ?? 0,
          attending: attendingResult.count ?? 0,
          notAttending: notAttendingResult.count ?? 0,
        },

        rsvps: data ?? [],

        pagination: {
          page,
          limit,
          total: filteredTotal,
          totalPages,
          hasPreviousPage: page > 1,
          hasNextPage: page < totalPages,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
