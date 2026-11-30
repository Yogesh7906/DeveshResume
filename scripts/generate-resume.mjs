import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "node:fs";
import path from "node:path";

async function generateResumePdf() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  const charcoal = rgb(0.078, 0.078, 0.075);
  const muted = rgb(0.43, 0.42, 0.4);
  const cobalt = rgb(0.122, 0.369, 1);
  const hairline = rgb(0.84, 0.82, 0.78);
  const ivory = rgb(0.96, 0.95, 0.93);

  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: rgb(0.992, 0.99, 0.985),
  });

  const margin = 44;
  const contentWidth = width - margin * 2;
  let y = height - 46;

  const drawRule = (yPos) => {
    page.drawLine({
      start: { x: margin, y: yPos },
      end: { x: width - margin, y: yPos },
      thickness: 0.75,
      color: hairline,
    });
  };

  const wrapText = (text, font, size, maxWidth) => {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const drawSectionHeading = (title) => {
    y -= 8;
    page.drawText(title, {
      x: margin,
      y,
      size: 9.2,
      font: fontBold,
      color: cobalt,
    });
    y -= 6;
    drawRule(y);
    y -= 12;
  };

  // Header
  page.drawText("DEVESH KUMAR BADHOTIYA", {
    x: margin,
    y,
    size: 23,
    font: fontBold,
    color: charcoal,
  });

  y -= 16;
  page.drawText("MBA MARKETING (FIRST YEAR)  |  B.PHARM GRADUATE  |  MATHURA, U.P., INDIA (281006)", {
    x: margin,
    y,
    size: 8.8,
    font: fontBold,
    color: muted,
  });

  y -= 14;
  page.drawText(
    "Phone: +91 9027678516   |   Email: devesh9411854383@gmail.com   |   LinkedIn: linkedin.com/in/devesh-kumar-415664254",
    {
      x: margin,
      y,
      size: 8.4,
      font: fontRegular,
      color: charcoal,
    }
  );

  y -= 12;
  drawRule(y);
  y -= 10;

  // Profile
  drawSectionHeading("PROFILE");
  const intro =
    "Pharmacy graduate (B.Pharm) currently pursuing the first year of Master of Business Administration (MBA) with Marketing as core specialization. Combines pharmaceutical science knowledge and hands-on industrial (GMP/QA) and hospital (Emergency & CCU) training with developing skills in marketing management, brand management, consumer behaviour, market research, and business development.";
  for (const line of wrapText(intro, fontRegular, 8.8, contentWidth)) {
    page.drawText(line, { x: margin, y, size: 8.8, font: fontRegular, color: charcoal });
    y -= 11.4;
  }

  // Education
  drawSectionHeading("EDUCATION");
  const eduEntries = [
    [
      "Master of Business Administration (MBA) - Marketing",
      "2026 onwards",
      "First Year, Currently Pursuing  |  Lovely Professional University",
    ],
    [
      "Bachelor of Pharmacy (B.Pharm) - Rajiv Academy for Pharmacy",
      "2021 - 2025",
      "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    ],
    [
      "Intermediate (CBSE) - Ramanlal Shorawala Public School, Mathura",
      "2020",
      "Board: CBSE  |  Percentage: 67%",
    ],
    [
      "High School (ICSE) - St. Francis School, Mathura",
      "2018",
      "Board: ICSE  |  Percentage: 78%",
    ],
  ];

  for (const [title, period, sub] of eduEntries) {
    page.drawText(title, { x: margin, y, size: 9.4, font: fontBold, color: charcoal });
    page.drawText(period, {
      x: width - margin - fontRegular.widthOfTextAtSize(period, 8.6),
      y,
      size: 8.6,
      font: fontRegular,
      color: muted,
    });
    y -= 11;
    page.drawText(sub, { x: margin, y, size: 8.6, font: fontRegular, color: charcoal });
    y -= 13;
  }

  // Experience & Training
  drawSectionHeading("INDUSTRIAL & HOSPITAL TRAINING");

  page.drawText("Astra Lifecare (India) Pvt. Ltd.  -  Industrial Trainee", {
    x: margin,
    y,
    size: 9.8,
    font: fontBold,
    color: charcoal,
  });
  page.drawText("Feb 2024 - Mar 2024 | Ahmedabad, Gujarat", {
    x:
      width -
      margin -
      fontRegular.widthOfTextAtSize("Feb 2024 - Mar 2024 | Ahmedabad, Gujarat", 8.5),
    y,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });
  y -= 12;

  const astraPoints = [
    "Gained practical exposure to pharmaceutical manufacturing processes, principles, and production workflows.",
    "Performed analytical tests for product quality evaluation and learned Good Manufacturing Practices (GMP).",
    "Contributed to procedural documentation, record-keeping, and regulatory compliance awareness.",
  ];
  for (const pt of astraPoints) {
    for (const line of wrapText(`- ${pt}`, fontRegular, 8.6, contentWidth - 8)) {
      page.drawText(line, { x: margin + 6, y, size: 8.6, font: fontRegular, color: charcoal });
      y -= 11;
    }
  }

  y -= 4;
  page.drawText("Maheshwari Hospital  -  Hospital Trainee", {
    x: margin,
    y,
    size: 9.8,
    font: fontBold,
    color: charcoal,
  });
  page.drawText("Jun 2024 - Aug 2024 | Mathura, U.P.", {
    x:
      width -
      margin -
      fontRegular.widthOfTextAtSize("Jun 2024 - Aug 2024 | Mathura, U.P.", 8.5),
    y,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });
  y -= 12;

  const maheshwariPoints = [
    "Assigned to Emergency and Cardiac Care Unit (CCU); observed patient-doctor interactions and service delivery.",
    "Gained basic practical skills in first aid, wound dressing, and supervised patient drug-delivery workflows.",
    "Developed practical understanding of patient care, hospital workflows, and healthcare operations.",
  ];
  for (const pt of maheshwariPoints) {
    for (const line of wrapText(`- ${pt}`, fontRegular, 8.6, contentWidth - 8)) {
      page.drawText(line, { x: margin + 6, y, size: 8.6, font: fontRegular, color: charcoal });
      y -= 11;
    }
  }

  // Marketing Specialization & Skills
  drawSectionHeading("MARKETING FOCUS & SKILLS");
  const skillLines = [
    [
      "MBA Marketing Focus:",
      "Marketing Management, Pharmaceutical & Healthcare Marketing, Brand Management, Consumer Behaviour, Market Research, STP & 4Ps, Go-to-Market Strategy, Business Development.",
    ],
    [
      "Research & Digital:",
      "Market Research, Consumer Survey Design, Competitor Analysis, Customer Segmentation, Social Media, Content Marketing, SEO, Campaign Planning.",
    ],
    [
      "Tools & Transferable:",
      "Microsoft Excel, PowerPoint, Google Forms, Canva | Critical Thinking, Communication, Leadership, Teamwork, Observation, Attention to Detail.",
    ],
  ];

  for (const [label, detail] of skillLines) {
    page.drawText(label, { x: margin, y, size: 8.8, font: fontBold, color: charcoal });
    const wrapped = wrapText(detail, fontRegular, 8.6, contentWidth - 110);
    wrapped.forEach((line, idx) => {
      page.drawText(line, {
        x: margin + 110,
        y: y - idx * 10.8,
        size: 8.6,
        font: fontRegular,
        color: charcoal,
      });
    });
    y -= wrapped.length * 10.8 + 4;
  }

  // Planned Projects & Learning Goals
  drawSectionHeading("PROPOSED MBA PROJECTS & PLANNED CERTIFICATIONS");
  page.drawRectangle({
    x: margin,
    y: y - 78,
    width: contentWidth,
    height: 84,
    color: ivory,
    borderColor: hairline,
    borderWidth: 0.75,
  });
  y -= 6;
  page.drawText(
    "Proposed Academic Projects (In Planning / Portfolio Development): Pharmaceutical Product Marketing Strategy,",
    { x: margin + 10, y, size: 8.4, font: fontRegular, color: charcoal }
  );
  y -= 11;
  page.drawText(
    "Consumer Behaviour Analysis in Healthcare, Healthcare Brand Positioning, Digital Campaign Plan, Sales & Distribution Analysis.",
    { x: margin + 10, y, size: 8.4, font: fontRegular, color: charcoal }
  );
  y -= 14;
  page.drawText(
    "Recommended Learning Roadmap (Planned, Not Yet Completed): Google Digital Marketing & E-commerce Professional",
    { x: margin + 10, y, size: 8.4, font: fontOblique, color: cobalt }
  );
  y -= 11;
  page.drawText(
    "Certificate (Coursera)  |  HubSpot Academy Digital Marketing Certification.",
    { x: margin + 10, y, size: 8.4, font: fontOblique, color: cobalt }
  );
  y -= 15;
  page.drawText(
    "Target Roles: Pharmaceutical Marketing, Brand/Product Management Trainee, Healthcare Marketing, Business Development.",
    { x: margin + 10, y, size: 8.4, font: fontBold, color: charcoal }
  );
  y -= 12;
  page.drawText(
    "Personal Interests: Reading scripts and books  |  Watching movies  |  Cooking  |  Sports and games",
    { x: margin + 10, y, size: 8.4, font: fontRegular, color: muted }
  );

  const outPath = path.join(process.cwd(), "public", "Devesh-Kumar-Badhotiya-Resume.pdf");
  const pdfBytes = await doc.save();
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated resume PDF at ${outPath} (${pdfBytes.length} bytes)`);
}

generateResumePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
