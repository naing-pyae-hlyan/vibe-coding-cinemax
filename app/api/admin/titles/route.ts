import { NextRequest, NextResponse } from "next/server";

import { coerceFormValues, validateFormValues } from "@/lib/form-values";
import { ADMIN_COOKIE_NAME, isAdminSessionValueValid } from "@/lib/auth";
import { normalizeFormValues, saveTitle } from "@/lib/content-store";

function ensureAuthorized(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return isAdminSessionValueValid(token);
}

export async function POST(request: NextRequest) {
  if (!ensureAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await request.json();
    const values = validateFormValues(coerceFormValues(payload));
    const item = normalizeFormValues(values);

    await saveTitle(item);

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create title." },
      { status: 400 }
    );
  }
}
