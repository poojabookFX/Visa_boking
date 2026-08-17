import { notFound } from "next/navigation";
import { getAllCountries, getCountryBySlug } from "@/lib/countries";
import ApplyForm from "@/components/ApplyForm";

export function generateStaticParams() {
  return getAllCountries().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) return { title: "Apply — Trip2Explore" };
  return { title: `Apply for ${country.name} visa — Trip2Explore` };
}

export default function ApplyPage({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) notFound();

  return (
    <div className="mx-auto max-w-4xl px-5 py-14">
      <ApplyForm country={country} />
    </div>
  );
}
