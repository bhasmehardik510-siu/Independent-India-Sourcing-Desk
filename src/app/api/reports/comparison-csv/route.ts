import { generateComparisonCsv } from "@/lib/report-export";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const csv = generateComparisonCsv();

  return new Response(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="sample-supplier-comparison-report.csv"',
      "Cache-Control": "no-store",
    },
  });
}
