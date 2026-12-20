import { NextResponse } from "next/server";
import { readStore, writeStore, type TourPackage } from "@/lib/store";

export async function GET() {
  const store = readStore();
  return NextResponse.json({ packages: store.packages });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<TourPackage>;
    const store = readStore();
    const pkg: TourPackage = {
      id: `pkg-${Date.now()}`,
      title: (body.title || "Custom Indian Tour").trim(),
      regionLabel: (body.regionLabel || "Famous Temples").trim(),
      regionKey: body.regionKey || "temple",
      duration: (body.duration || "2 Nights / 3 Days").trim(),
      description: (body.description || "Customizable Indian road trip with doorstep pickup.").trim(),
      itinerary: Array.isArray(body.itinerary)
        ? body.itinerary.map((s) => s.trim()).filter(Boolean)
        : [],
      image: (body.image || "/images/temple-khatushyam.jpg").trim(),
      suggestedVehicle: (body.suggestedVehicle || "Maruti Suzuki Ertiga").trim(),
      active: body.active ?? true,
    };
    store.packages.push(pkg);
    writeStore(store);
    return NextResponse.json({ package: pkg }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid package payload" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as Partial<TourPackage> & { id: string };
    const store = readStore();
    const idx = store.packages.findIndex((p) => p.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }
    store.packages[idx] = { ...store.packages[idx], ...body };
    writeStore(store);
    return NextResponse.json({ package: store.packages[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update package" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
    const store = readStore();
    store.packages = store.packages.filter((p) => p.id !== id);
    writeStore(store);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete package" }, { status: 400 });
  }
}
