import { NextRequest, NextResponse } from "next/server";
import { getCountryBySlug } from "@/lib/countries";

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const country = getCountryBySlug(params.slug);
  if (!country) {
    return NextResponse.json({ error: "Country not found" }, { status: 404 });
  }
  return NextResponse.json({ country });
}
