import { NextResponse } from "next/server";
import { readStore, writeStore, type Booking, type BookingStatus } from "@/lib/store";

export async function GET() {
  const store = readStore();
  return NextResponse.json({ bookings: store.bookings });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Booking>;
    const store = readStore();

    const newBooking: Booking = {
      id: `AB-${1043 + store.bookings.length}`,
      name: (body.name || "Traveller").trim(),
      phone: (body.phone || "").trim(),
      pickup: (body.pickup || "Delhi").trim(),
      destination: (body.destination || "Manali").trim(),
      vehicle: (body.vehicle || "Maruti Suzuki Ertiga").trim(),
      budget: (body.budget || "Flexible").toString().trim() || "Flexible",
      tripType: (body.tripType || "Round Trip").trim(),
      date: (body.date || "Flexible").trim() || "Flexible",
      passengers: (body.passengers || "4").toString().trim(),
      notes: (body.notes || "").trim(),
      status: "New",
      adminNotes: "",
      createdAt: new Date().toISOString(),
    };

    store.bookings.unshift(newBooking);
    writeStore(store);

    return NextResponse.json({ booking: newBooking }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid booking payload" }, { status: 400 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = (await req.json()) as {
      id: string;
      status?: BookingStatus;
      adminNotes?: string;
    };
    const store = readStore();
    const target = store.bookings.find((b) => b.id === body.id);
    if (!target) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }
    if (body.status) target.status = body.status;
    if (typeof body.adminNotes === "string") target.adminNotes = body.adminNotes;

    writeStore(store);
    return NextResponse.json({ booking: target });
  } catch {
    return NextResponse.json({ error: "Failed to update booking" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing booking id" }, { status: 400 });
    }
    const store = readStore();
    store.bookings = store.bookings.filter((b) => b.id !== id);
    writeStore(store);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete booking" }, { status: 400 });
  }
}
