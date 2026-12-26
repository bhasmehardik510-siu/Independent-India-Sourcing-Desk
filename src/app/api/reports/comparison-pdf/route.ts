import { generateComparisonPdf } from "@/lib/report-export";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const pdfBytes = await generateComparisonPdf();

  return new Response(new Uint8Array(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="sample-supplier-comparison-report.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
