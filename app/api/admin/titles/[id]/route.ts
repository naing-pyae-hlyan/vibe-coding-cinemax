import { NextRequest, NextResponse } from "next/server";

import { ADMIN_COOKIE_NAME, isAdminSessionValueValid } from "@/lib/auth";
import { getTitleById, deleteTitle, normalizeFormValues, saveTitle } from "@/lib/content-store";
import { coerceFormValues, validateFormValues } from "@/lib/form-values";

function ensureAuthorized(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return isAdminSessionValueValid(token);
}

export async function PUT(
  request: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  if (!ensureAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await getTitleById(id);

  if (!existing) {
    return NextResponse.json({ error: "Title not found." }, { status: 404 });
  }

  try {
    const payload = await request.json();
    const values = validateFormValues(coerceFormValues(payload));
    const item = normalizeFormValues(values, existing);
    await saveTitle(item);

    return NextResponse.json({ item });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update title." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  if (!ensureAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await getTitleById(id);

  if (!existing) {
    return NextResponse.json({ error: "Title not found." }, { status: 404 });
  }

  await deleteTitle(id);
  return NextResponse.json({ ok: true });
}
