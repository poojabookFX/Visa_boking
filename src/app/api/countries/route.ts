import { NextRequest, NextResponse } from "next/server";
import { searchCountries } from "@/lib/countries";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || undefined;
  const continent = searchParams.get("continent") || undefined;
  const visaType = searchParams.get("visaType") || undefined;

  const results = searchCountries({ q, continent, visaType });

  return NextResponse.json({ countries: results, count: results.length });
}
