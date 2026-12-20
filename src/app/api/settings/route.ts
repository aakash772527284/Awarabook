import { NextResponse } from "next/server";
import { readStore, writeStore, type AgencySettings } from "@/lib/store";

export async function GET() {
  const store = readStore();
  return NextResponse.json({ settings: store.settings });
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as Partial<AgencySettings>;
    const store = readStore();
    store.settings = { ...store.settings, ...body };
    writeStore(store);
    return NextResponse.json({ settings: store.settings });
  } catch {
    return NextResponse.json({ error: "Failed to update settings" }, { status: 400 });
  }
}
