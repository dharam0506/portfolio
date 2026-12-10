import { jsPDF } from "jspdf";
import type { AtsResumeData } from "./schema";

export function downloadAtsResumePdf(data: AtsResumeData): void {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 46;

  function ensureSpace(needed = 24) {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  }

  function addSectionHeader(title: string) {
    ensureSpace(28);
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(25, 25, 25);
    doc.text(title.toUpperCase(), margin, y);
    y += 4;
    doc.setDrawColor(160, 160, 160);
    doc.setLineWidth(0.6);
    doc.line(margin, y, pageWidth - margin, y);
    y += 13;
  }

  function addWrappedText(
    text: string,
    options?: {
      x?: number;
      fontSize?: number;
      style?: "normal" | "bold" | "italic";
      color?: [number, number, number];
      lineHeight?: number;
    }
  ) {
    const x = options?.x ?? margin;
    const fontSize = options?.fontSize ?? 9.5;
    const style = options?.style ?? "normal";
    const color = options?.color ?? [40, 40, 40];
    const lineHeight = options?.lineHeight ?? fontSize * 1.38;

    doc.setFont("helvetica", style);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, pageWidth - margin - x) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 4);
      doc.text(line, x, y);
      y += lineHeight;
    }
  }

  // Header
  doc.setFont("times", "bold");
  doc.setFontSize(20);
  doc.setTextColor(15, 15, 15);
  doc.text(data.profile.name || "Resume", pageWidth / 2, y, { align: "center" });
  y += 16;

  if (data.profile.roleTitle) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(70, 70, 70);
    const subtitle = data.profile.location
      ? `${data.profile.roleTitle} | ${data.profile.location}`
      : data.profile.roleTitle;
    doc.text(subtitle, pageWidth / 2, y, { align: "center" });
    y += 13;
  }

  const contactParts = [
    data.profile.email,
    data.profile.links?.linkedin?.handle
      ? `LinkedIn: ${data.profile.links.linkedin.handle}`
      : "",
    data.profile.links?.github?.handle
      ? `GitHub: ${data.profile.links.github.handle}`
      : "",
    data.profile.links?.website?.handle || "",
    data.profile.phone,
  ].filter(Boolean);

  if (contactParts.length > 0) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(70, 70, 70);
    const contactLines = doc.splitTextToSize(
      contactParts.join("  |  "),
      maxWidth
    ) as string[];
    for (const line of contactLines) {
      doc.text(line, pageWidth / 2, y, { align: "center" });
      y += 12;
    }
  }

  if (data.profile.summary) {
    addSectionHeader("Professional Summary");
    addWrappedText(data.profile.summary);
  }

  if (data.skillCategories.length > 0) {
    addSectionHeader("Technical Skills");
    for (const cat of data.skillCategories) {
      addWrappedText(`${cat.category}: ${cat.items.join(", ")}`, {
        fontSize: 9.2,
      });
    }
  }

  if (data.educationEntries.length > 0) {
    addSectionHeader("Education");
    for (const edu of data.educationEntries) {
      ensureSpace(28);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(20, 20, 20);
      doc.text(edu.institution, margin, y);
      if (edu.dates) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.8);
        doc.setTextColor(80, 80, 80);
        doc.text(edu.dates, pageWidth - margin, y, { align: "right" });
      }
      y += 12;
      const degLine = [edu.degree, edu.grade, edu.location]
        .filter(Boolean)
        .join(" · ");
      addWrappedText(degLine, { style: "italic", fontSize: 9.2 });
      y += 3;
    }
  }

  if (data.experienceEntries.length > 0) {
    addSectionHeader("Experience");
    for (const exp of data.experienceEntries) {
      ensureSpace(28);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(20, 20, 20);
      doc.text(`${exp.role} — ${exp.company}`, margin, y);
      const rightMeta = [exp.dates, exp.mode].filter(Boolean).join(" · ");
      if (rightMeta) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.8);
        doc.setTextColor(80, 80, 80);
        doc.text(rightMeta, pageWidth - margin, y, { align: "right" });
      }
      y += 12;
      for (const bullet of exp.highlights) {
        addWrappedText(`•  ${bullet}`, { x: margin + 8, fontSize: 9.2 });
      }
      y += 4;
    }
  }

  if (data.projects.length > 0) {
    addSectionHeader("Projects");
    for (const proj of data.projects) {
      ensureSpace(28);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(20, 20, 20);
      const titleLine =
        proj.stack.length > 0
          ? `${proj.title} | ${proj.stack.join(", ")}`
          : proj.title;
      const wrappedTitle = doc.splitTextToSize(titleLine, maxWidth - 80) as string[];
      doc.text(wrappedTitle[0] ?? titleLine, margin, y);
      if (proj.date) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.8);
        doc.setTextColor(80, 80, 80);
        doc.text(proj.date, pageWidth - margin, y, { align: "right" });
      }
      y += 12;
      if (wrappedTitle.length > 1) {
        for (const extra of wrappedTitle.slice(1)) {
          addWrappedText(extra, { style: "bold", fontSize: 9.5 });
        }
      }
      for (const bullet of proj.highlights) {
        addWrappedText(`•  ${bullet}`, { x: margin + 8, fontSize: 9.2 });
      }
      y += 4;
    }
  }

  if (data.certifications.length > 0) {
    addSectionHeader("Certifications");
    for (const cert of data.certifications) {
      const line =
        cert.topics.length > 0
          ? `•  ${cert.title}: ${cert.topics.join(", ")}`
          : `•  ${cert.title}`;
      addWrappedText(line, { x: margin + 6, fontSize: 9.2 });
    }
  }

  const safeSlug = (data.profile.name || "ATS_Resume")
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  doc.save(`${safeSlug || "ATS_Resume"}_ATS_Resume.pdf`);
}
