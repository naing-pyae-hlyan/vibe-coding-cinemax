import { NextRequest, NextResponse } from "next/server";

import { ADMIN_COOKIE_NAME, isAdminSessionValueValid } from "@/lib/auth";
import { fetchMetadataByTitle } from "@/lib/metadata";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;

  if (!isAdminSessionValueValid(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const title = request.nextUrl.searchParams.get("title")?.trim();

  if (!title) {
    return NextResponse.json({ error: "Title query is required." }, { status: 400 });
  }

  try {
    const metadata = await fetchMetadataByTitle(title);
    return NextResponse.json(metadata);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Metadata lookup failed." },
      { status: 400 }
    );
  }
}
