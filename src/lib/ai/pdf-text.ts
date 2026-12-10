import PDFParser from "pdf2json";

export async function extractTextFromPdfBuffer(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser(null, true);
    pdfParser.on("pdfParser_dataError", (err: unknown) => {
      const reason =
        typeof err === "object" && err !== null && "parserError" in err
          ? (err as { parserError: unknown }).parserError
          : err;
      reject(reason instanceof Error ? reason : new Error(String(reason)));
    });
    pdfParser.on("pdfParser_dataReady", () => {
      resolve(pdfParser.getRawTextContent());
    });
    pdfParser.parseBuffer(buffer);
  });
}
