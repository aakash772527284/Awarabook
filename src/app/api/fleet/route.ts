import { NextResponse } from "next/server";
import { readStore, writeStore, type Vehicle } from "@/lib/store";

export async function GET() {
  const store = readStore();
  return NextResponse.json({ fleet: store.fleet });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Vehicle>;
    const store = readStore();
    const vehicle: Vehicle = {
      id: `veh-${Date.now()}`,
      name: (body.name || "New Indian Vehicle").trim(),
      category: body.category || "mpv",
      categoryLabel: (body.categoryLabel || "MPV").trim(),
      seatsLabel: (body.seatsLabel || "6+1 Seats").trim(),
      bestFor: (body.bestFor || "Family & Outstation Trips").trim(),
      description: (body.description || "Clean commercial tourist vehicle for Indian highways and hills.").trim(),
      image: (body.image || "/images/vehicle-ertiga.jpg").trim(),
      active: body.active ?? true,
    };
    store.fleet.push(vehicle);
    writeStore(store);
    return NextResponse.json({ vehicle }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid vehicle payload" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as Partial<Vehicle> & { id: string };
    const store = readStore();
    const idx = store.fleet.findIndex((v) => v.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
    }
    store.fleet[idx] = { ...store.fleet[idx], ...body };
    writeStore(store);
    return NextResponse.json({ vehicle: store.fleet[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update vehicle" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
    const store = readStore();
    store.fleet = store.fleet.filter((v) => v.id !== id);
    writeStore(store);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete vehicle" }, { status: 400 });
  }
}
