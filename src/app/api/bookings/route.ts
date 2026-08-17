import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { database, Booking, Traveler } from "@/lib/db";
import { getCountryBySlug } from "@/lib/countries";

function generateReference() {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `T2E-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      countrySlug,
      applicantEmail,
      applicantPhone,
      travelDate,
      travelers,
    }: {
      countrySlug: string;
      applicantEmail: string;
      applicantPhone: string;
      travelDate: string;
      travelers: Traveler[];
    } = body;

    if (!countrySlug || !applicantEmail || !applicantPhone || !travelDate) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    if (!Array.isArray(travelers) || travelers.length === 0) {
      return NextResponse.json(
        { error: "At least one traveler is required" },
        { status: 400 }
      );
    }
    for (const t of travelers) {
      if (!t.fullName || !t.passportNumber || !t.dateOfBirth || !t.nationality) {
        return NextResponse.json(
          { error: "Each traveler needs full name, passport number, date of birth and nationality" },
          { status: 400 }
        );
      }
    }

    const country = getCountryBySlug(countrySlug);
    if (!country) {
      return NextResponse.json({ error: "Unknown destination" }, { status: 404 });
    }

    const booking: Booking = {
      id: uuidv4(),
      reference: generateReference(),
      countrySlug,
      countryName: country.name,
      flag: country.flag,
      applicantEmail,
      applicantPhone,
      travelDate,
      travelers,
      totalPrice: country.price * travelers.length,
      status: "pending_documents",
      createdAt: new Date().toISOString(),
    };

    database.createBooking(booking);

    return NextResponse.json({ booking }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Could not create booking. Please check your input." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "email query param required" }, { status: 400 });
  }
  const bookings = database.getBookingsByEmail(email).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return NextResponse.json({ bookings });
}
