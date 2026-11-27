import { jsPDF } from 'jspdf';
import { AnswersState, QUESTIONS } from '../data/questions';
import { OpportunityMatch } from '../types/opportunity';

// Temporary TOMNET logo asset path — replace this single path when the final Volunteering Hub logo is ready.
export const TEMPORARY_LOGO_SRC =
  '/assets/aistudio/Tomnet_Logo_text_RGB_colour-transparentbgd__1__d532b731.png';

const TOMNET_FALLBACK_CONTACT =
  'Contact Wayne on 07 4638 9080 or email wayne@tomnet.org.au.';

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

interface PreparedCard {
  titleLines: string[];
  metaStr: string;
  orgLines: string[];
  activityLines: string[];
  reasonLines: string[];
  oppSkillsLines: string[];
  physicalLines: string[];
  hasPhysicalWarning: boolean;
  checkConflictLines: string[];
  reqLines: string[];
  contactLines: string[];
  height: number;
}

function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^\x20-\x7E\xA0-\xFF\n]/g, ' ')
    .trim();
}

function formatList(items: string[]): string {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

async function loadLogoImage(src: string): Promise<LoadedImage | null> {
  if (typeof Image === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function formatAnsweredPreferences(answers: AnswersState): Array<{ label: string; value: string }> {
  const summaryLabels: Record<string, string> = {
    interests: 'Interests',
    preferredActivity: 'Activity style',
    preferredSetting: 'Setting',
    skills: 'Skills & experience',
    learning: 'Learning',
    availability: 'Availability',
    frequency: 'Frequency',
    travelDistance: 'Travel distance',
    transport: 'Transport',
    activitiesToAvoid: 'Avoid',
    trainingChecks: 'Training / checks',
    anythingElse: 'Notes',
  };

  const rows: Array<{ label: string; value: string }> = [];

  for (const q of QUESTIONS) {
    const raw = answers[q.id];
    if (Array.isArray(raw) && raw.length > 0) {
      rows.push({
        label: summaryLabels[q.id] ?? q.prompt,
        value: sanitizePdfText(raw.join(', ')),
      });
    } else if (typeof raw === 'string' && raw.trim().length > 0) {
      rows.push({
        label: summaryLabels[q.id] ?? q.prompt,
        value: sanitizePdfText(raw.trim()),
      });
    }
  }

  return rows;
}

function isSkillRecordedInOpportunity(skill: string, oppTextLower: string): boolean {
  const checks: Record<string, string[]> = {
    'trade / repairs': ['maintenance', 'tools', 'repairs'],
    gardening: ['gardening', 'garden'],
    'cooking and food preparation': ['food preparation', 'cooking'],
    driving: ['driving'],
    'teaching / coaching': ['mentoring', 'coaching', 'teaching'],
    'working with young people': ['young people', 'youth'],
    'older people': ['older people', 'aged-care'],
    'retail / customer service': ['customer service', 'retail', 'cashier'],
    'office administration': ['administration', 'organisation'],
    computers: ['computer'],
    events: ['events', 'group activities', 'sessions'],
    'animal care': ['animal', 'animals'],
    leadership: ['leadership'],
    'communication / listening': ['communication', 'listening', 'conversation'],
  };
  const needles = checks[skill.toLowerCase()] ?? [skill.toLowerCase()];
  return needles.some((needle) => oppTextLower.includes(needle));
}

function buildVolunteerBasedExplanation(item: OpportunityMatch, answers: AnswersState): string {
  const opp = item.opportunity;
  const selectedSkills = Array.isArray(answers.skills)
    ? answers.skills.filter((s) => s !== 'Other / not sure')
    : [];
  const oppTextLower =
    `${opp['Matching skills / attributes']} ${opp['Interests to match']} ${opp['Primary category']} ${opp['Activity description']}`.toLowerCase();

  // Only include skills that the volunteer explicitly selected AND that align with opportunity data.
  const matchedSelectedSkills = selectedSkills.filter((skill) =>
    isSkillRecordedInOpportunity(skill, oppTextLower)
  );

  const parts: string[] = [];

  const hasSupportInReqs = Boolean(opp['Training / support']?.trim());

  for (const reason of item.matchReasons) {
    const lower = reason.toLowerCase();
    // Skip training/support duplication here because Support is already shown under Requirements to confirm.
    if (hasSupportInReqs && lower.startsWith('training / support to confirm:')) {
      continue;
    }
    // Replace any combined skill sentence so volunteer skills are strictly from answers.skills
    // and never mixed with unselected opportunity attributes.
    if (
      lower.startsWith('supported by your') ||
      (lower.startsWith('matches your') && lower.includes('experience'))
    ) {
      if (matchedSelectedSkills.length > 0) {
        parts.push(
          `Your selected skills/experience matching this role: ${formatList(
            matchedSelectedSkills.map((s) => s.toLowerCase())
          )}.`
        );
      }
      continue;
    }

    parts.push(reason);
  }

  if (parts.length > 0) {
    return parts.join(' ');
  }

  return `Matches ${opp['Primary category'].toLowerCase()} (${opp['Interests to match']}).`;
}

function buildCheckConflictWarning(
  item: OpportunityMatch,
  answers: AnswersState
): string | null {
  const trainingChecks =
    typeof answers.trainingChecks === 'string' ? answers.trainingChecks.trim() : '';
  if (!trainingChecks || trainingChecks === 'Yes') {
    return null;
  }

  const opp = item.opportunity;
  const combinedReqs = `${opp['Essential requirements'] ?? ''} ${opp['Requirements to confirm'] ?? ''}`;
  const lower = combinedReqs.toLowerCase();

  const knownCheckTerms: string[] = [];
  if (lower.includes('police check')) knownCheckTerms.push('Police check');
  if (lower.includes('blue card')) knownCheckTerms.push('Blue Card');
  if (lower.includes('screening')) knownCheckTerms.push('screening');
  if (lower.includes('valid licence') || lower.includes('licence class')) {
    knownCheckTerms.push('licence checks');
  }

  if (knownCheckTerms.length === 0) {
    return null;
  }

  const checkListText = formatList(knownCheckTerms);

  if (trainingChecks === 'Prefer roles without checks') {
    return `Check preference conflict: You selected "${trainingChecks}", while this role lists ${checkListText} as required or to confirm. Exact check requirements must be confirmed with the organisation.`;
  }

  if (trainingChecks === 'Depends' || trainingChecks === 'Discuss') {
    return `Training & check confirmation: You selected "${trainingChecks}", and this role lists ${checkListText}. Exact requirements must be confirmed with the organisation.`;
  }

  return null;
}

export interface PdfGenerationOptions {
  saveFile?: boolean;
  logoOverride?: LoadedImage | null;
}

export async function buildVolunteerPdfDocument(
  volunteerName: string,
  answers: AnswersState,
  matches: OpportunityMatch[],
  options?: PdfGenerationOptions
): Promise<{ doc: jsPDF; filename: string }> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const marginTop = 10;
  const marginBottom = 12;
  const contentWidth = pageWidth - marginX * 2; // 182mm
  const maxY = pageHeight - marginBottom; // 285mm

  doc.setLineHeightFactor(1.12);

  const navy: [number, number, number] = [0, 69, 117];
  const gold: [number, number, number] = [199, 152, 44];
  const textDark: [number, number, number] = [29, 36, 48];
  const textBody: [number, number, number] = [51, 65, 85];
  const textMuted: [number, number, number] = [91, 103, 121];
  const borderLight: [number, number, number] = [212, 219, 230];
  const summaryBg: [number, number, number] = [248, 250, 252];
  const noticeBg: [number, number, number] = [253, 248, 235];
  const warnBg: [number, number, number] = [255, 246, 224];
  const warnBorder: [number, number, number] = [217, 158, 30];
  const warnText: [number, number, number] = [120, 68, 0];

  const trimmedName = sanitizePdfText(volunteerName);
  let y = marginTop;

  const drawPageTwoHeader = () => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...navy);
    doc.text('TOMNET Volunteering Hub', marginX, 10.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...textMuted);
    const rightHeader = trimmedName
      ? `Your Volunteering Opportunities - ${trimmedName}`
      : 'Your Volunteering Opportunities';
    doc.text(rightHeader, pageWidth - marginX, 10.5, { align: 'right' });

    doc.setDrawColor(...gold);
    doc.setLineWidth(0.45);
    doc.line(marginX, 13, pageWidth - marginX, 13);
  };

  // Load logo if available
  const logo =
    options && 'logoOverride' in options
      ? options.logoOverride ?? null
      : await loadLogoImage(TEMPORARY_LOGO_SRC);

  const logoMaxHeight = 10.5;
  let logoWidth = 0;
  if (logo && logo.height > 0) {
    logoWidth = (logo.width / logo.height) * logoMaxHeight;
    if (logoWidth > 46) {
      logoWidth = 46;
    }
    const logoHeight = (logo.height / logo.width) * logoWidth;
    doc.addImage(logo.dataUrl, 'PNG', pageWidth - marginX - logoWidth, y, logoWidth, logoHeight);
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(...navy);
    doc.text('TOMNET', pageWidth - marginX, y + 4.8, { align: 'right' });
  }

  // Page 1 Main Heading & Volunteer Name
  const titleWidth = logoWidth > 0 ? contentWidth - logoWidth - 6 : contentWidth - 28;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...navy);
  const titleLines = doc.splitTextToSize('Your Volunteering Opportunities', titleWidth) as string[];
  doc.text(titleLines, marginX, y + 4.8);
  y += titleLines.length * 6.0 + 3.0;

  if (trimmedName) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...textDark);
    const nameLines = doc.splitTextToSize(`Prepared for: ${trimmedName}`, titleWidth) as string[];
    doc.text(nameLines, marginX, y + 2.2);
    y += nameLines.length * 4.2 + 1.2;
  }

  y = Math.max(y + 0.8, marginTop + logoMaxHeight + 2.0);

  // Gold accent divider
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 5.8;

  // Welcoming introduction
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(...textBody);
  const introText =
    'Thank you for sharing your interests and preferences. Below are local volunteering options selected for you to explore at your own pace.';
  const introLines = doc.splitTextToSize(introText, contentWidth) as string[];
  doc.text(introLines, marginX, y);
  y += introLines.length * 3.9 + 2.0;

  // Important notice box (with breathing room around eligibility/verification notice)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.3);
  const noticeText =
    'Opportunity details and current availability must be confirmed with the organisation.';
  const noticeLines = doc.splitTextToSize(noticeText, contentWidth - 10) as string[];
  const noticeBoxHeight = noticeLines.length * 3.8 + 4.8;
  doc.setFillColor(...noticeBg);
  doc.setDrawColor(...gold);
  doc.setLineWidth(0.35);
  doc.roundedRect(marginX, y, contentWidth, noticeBoxHeight, 2, 2, 'FD');
  doc.setTextColor(...textDark);
  doc.text(noticeLines, marginX + 5, y + 4.4);
  y += noticeBoxHeight + 3.0;

  // Compact 2-column Questionnaire Summary box
  const preferenceRows = formatAnsweredPreferences(answers);
  if (preferenceRows.length > 0) {
    const boxPadX = 3.5;
    const boxPadY = 2.2;
    const colGap = 5;
    const colWidth = (contentWidth - boxPadX * 2 - colGap) / 2;

    const leftRows: Array<{ label: string; lines: string[] }> = [];
    const rightRows: Array<{ label: string; lines: string[] }> = [];

    doc.setFontSize(8.6);
    preferenceRows.forEach((row, idx) => {
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(`${row.label}: ${row.value}`, colWidth - 3) as string[];
      const entry = { label: row.label, lines };
      if (idx % 2 === 0) {
        leftRows.push(entry);
      } else {
        rightRows.push(entry);
      }
    });

    const calcColHeight = (rows: Array<{ lines: string[] }>) =>
      rows.reduce((sum, r) => sum + r.lines.length * 3.4 + 0.4, 0);

    const colHeight = Math.max(calcColHeight(leftRows), calcColHeight(rightRows));
    const summaryBoxHeight = boxPadY * 2 + 4.2 + colHeight;

    doc.setFillColor(...summaryBg);
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.3);
    doc.roundedRect(marginX, y, contentWidth, summaryBoxHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...navy);
    doc.text('Your Preferences Summary', marginX + boxPadX, y + boxPadY + 2.0);

    const drawCol = (rows: Array<{ label: string; lines: string[] }>, startX: number) => {
      let colY = y + boxPadY + 5.8;
      doc.setFontSize(8.6);
      for (const r of rows) {
        const prefix = `${r.label}: `;
        doc.setFont('helvetica', 'bold');
        const prefixW = doc.getTextWidth(prefix);
        if (r.lines.length === 1 && prefixW < colWidth * 0.55) {
          doc.setTextColor(...textDark);
          doc.text(prefix, startX, colY);
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...textBody);
          doc.text(r.lines[0].slice(prefix.length), startX + prefixW, colY);
          colY += 3.8;
        } else {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...textBody);
          doc.text(r.lines, startX, colY);
          colY += r.lines.length * 3.4 + 0.4;
        }
      }
    };

    drawCol(leftRows, marginX + boxPadX);
    drawCol(rightRows, marginX + boxPadX + colWidth + colGap);

    y += summaryBoxHeight + 3.4;
  }

  // Recommended Opportunities section heading (~6pt extra space above heading)
  y += 2.2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...navy);
  doc.text('Recommended Opportunities', marginX, y);
  y += 3.8;

  // Prepare all opportunity cards & measure exact heights
  const cardPadX = 4.2;
  const cardPadY = 2.6;
  const innerWidth = contentWidth - cardPadX * 2;
  const bodyStep = 3.52; // line spacing within paragraphs kept largely unchanged (8.9pt @ 1.12)
  const paraGap = 1.5; // ~4.25 pt spacing between paragraphs

  const preparedCards: PreparedCard[] = matches.map((item, i) => {
    const opp = item.opportunity;

    const titleStr = sanitizePdfText(`${i + 1}. ${opp.Opportunity}`);
    const metaStr = sanitizePdfText(`${opp['Primary category']} · ${opp.Location}`);
    const orgStr = sanitizePdfText(opp.Organisation);
    const activityStr = sanitizePdfText(opp['Activity description']);
    const reasonsStr = sanitizePdfText(
      `Why it was recommended: ${buildVolunteerBasedExplanation(item, answers)}`
    );

    // Strictly separate the opportunity's listed skills/attributes from the volunteer's answers
    const oppSkillsStr = opp['Matching skills / attributes']
      ? sanitizePdfText(
          `Opportunity skills / attributes listed: ${opp['Matching skills / attributes']}.`
        )
      : '';

    const hasPhysicalWarning = item.physicalFlags.length > 0;
    const physicalStr = hasPhysicalWarning
      ? sanitizePdfText(`PHYSICAL SUITABILITY WARNING: ${item.physicalFlags.join(' ')}`)
      : opp['Physical considerations']
        ? sanitizePdfText(`Physical considerations: ${opp['Physical considerations']}`)
        : '';

    const checkConflict = buildCheckConflictWarning(item, answers);
    const checkConflictStr = checkConflict ? sanitizePdfText(checkConflict) : '';

    const requirementsParts: string[] = [];
    if (opp['Requirements to confirm']) {
      requirementsParts.push(opp['Requirements to confirm']);
    }
    if (
      opp['Essential requirements'] &&
      opp['Essential requirements'] !== 'None established in this experiment'
    ) {
      requirementsParts.push(`Essential: ${opp['Essential requirements']}`);
    }
    if (opp['Commitment / availability']) {
      requirementsParts.push(`Availability: ${opp['Commitment / availability']}`);
    }
    if (opp['Training / support']) {
      requirementsParts.push(`Support: ${opp['Training / support']}`);
    }
    const reqStr =
      requirementsParts.length > 0
        ? sanitizePdfText(
            `Requirements to confirm with organisation: ${requirementsParts.join(' · ')}`
          )
        : '';

    const rawContact = opp['Contact details']?.trim();
    const contactStr =
      !rawContact || rawContact.toLowerCase() === 'to be obtained'
        ? TOMNET_FALLBACK_CONTACT
        : sanitizePdfText(`Organisation contact: ${rawContact}`);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.8);
    const titleLines = doc.splitTextToSize(titleStr, innerWidth - 58) as string[];

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    const orgLines = doc.splitTextToSize(orgStr, innerWidth) as string[];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    const activityLines = doc.splitTextToSize(activityStr, innerWidth) as string[];

    doc.setFontSize(8.9);
    const reasonLines = doc.splitTextToSize(reasonsStr, innerWidth) as string[];
    const oppSkillsLines = oppSkillsStr
      ? (doc.splitTextToSize(oppSkillsStr, innerWidth) as string[])
      : [];

    doc.setFont('helvetica', hasPhysicalWarning ? 'bold' : 'normal');
    const physicalLines = physicalStr
      ? (doc.splitTextToSize(
          physicalStr,
          hasPhysicalWarning ? innerWidth - 5 : innerWidth
        ) as string[])
      : [];

    doc.setFont('helvetica', 'bold');
    const checkConflictLines = checkConflictStr
      ? (doc.splitTextToSize(checkConflictStr, innerWidth - 5) as string[])
      : [];

    doc.setFont('helvetica', 'normal');
    const reqLines = reqStr ? (doc.splitTextToSize(reqStr, innerWidth) as string[]) : [];
    const contactLines = doc.splitTextToSize(contactStr, innerWidth) as string[];

    let height = cardPadY + 2.8; // top padding + title baseline offset
    height += titleLines.length * 4.25;
    height += orgLines.length * 3.75 + 0.8;
    height += activityLines.length * 3.65 + 1.2;
    height += 3.0; // divider + gap
    height += reasonLines.length * bodyStep + paraGap;
    if (oppSkillsLines.length > 0) height += oppSkillsLines.length * bodyStep + paraGap;
    if (physicalLines.length > 0) {
      height += hasPhysicalWarning
        ? physicalLines.length * bodyStep + 4.0
        : physicalLines.length * bodyStep + paraGap;
    }
    if (checkConflictLines.length > 0) {
      height += checkConflictLines.length * bodyStep + 4.0;
    }
    if (reqLines.length > 0) height += reqLines.length * bodyStep + paraGap;
    height += (contactLines.length - 1) * bodyStep + cardPadY + 1.1;

    return {
      titleLines,
      metaStr,
      orgLines,
      activityLines,
      reasonLines,
      oppSkillsLines,
      physicalLines,
      hasPhysicalWarning,
      checkConflictLines,
      reqLines,
      contactLines,
      height,
    };
  });

  // Closing block measurement
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const closingBodyText =
    'Exploring volunteering is a rewarding way to stay active and connected in the Toowoomba community. Please contact your TOMNET coordinator Wayne on 07 4638 9080 or email wayne@tomnet.org.au for friendly help discussing these options, checking local details, or taking the next step.';
  const closingLines = doc.splitTextToSize(closingBodyText, contentWidth) as string[];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.1);
  const footerNoticeLines = doc.splitTextToSize(
    'TOMNET Volunteering Hub - Opportunity details and current availability must be confirmed with the organisation.',
    contentWidth
  ) as string[];
  const closingStep = 4.42; // 9.5pt at 1.32 line height factor for comfortable reading
  const closingHeight = 9.5 + closingLines.length * closingStep + 2.4 + footerNoticeLines.length * 3.9 + 2;

  const page2StartY = 18;
  const availP1 = maxY - y;
  const availP2 = maxY - page2StartY;
  const cardGap = 3.4;

  const sumHeight = (cards: PreparedCard[], gap: number) =>
    cards.reduce((sum, c, idx) => sum + c.height + (idx > 0 ? gap : 0), 0);

  // Fit all on 1 page if possible; otherwise pack Page 1 up to 3 cards when they fit cleanly
  // (leaving at least 1-2 cards on Page 2 when 2 pages are used).
  let splitIndex = preparedCards.length;
  const totalOnOnePage =
    sumHeight(preparedCards, cardGap) + (preparedCards.length > 0 ? 4.5 : 0) + closingHeight;

  if (totalOnOnePage > availP1 && preparedCards.length > 1) {
    let bestFit = 1;
    const maxP1Cards = preparedCards.length >= 4 ? 3 : preparedCards.length - 1;
    for (let k = 1; k <= maxP1Cards; k++) {
      const p1Need = sumHeight(preparedCards.slice(0, k), cardGap);
      const p2Need = sumHeight(preparedCards.slice(k), cardGap) + 4.5 + closingHeight;
      if (p1Need <= availP1 && p2Need <= availP2) {
        bestFit = k;
      }
    }
    splitIndex = bestFit;
  }

  const drawCard = (card: PreparedCard, startY: number): number => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.35);
    doc.roundedRect(marginX, startY, contentWidth, card.height, 2.2, 2.2, 'FD');

    let cy = startY + cardPadY + 2.8;
    const cx = marginX + cardPadX;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(...navy);
    doc.text(card.titleLines, cx, cy);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...textMuted);
    doc.text(card.metaStr, pageWidth - marginX - cardPadX, cy, { align: 'right' });

    cy += card.titleLines.length * 4.25;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...textBody);
    doc.text(card.orgLines, cx, cy);
    cy += card.orgLines.length * 3.75 + 0.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.3);
    doc.setTextColor(...textDark);
    doc.text(card.activityLines, cx, cy);
    cy += card.activityLines.length * 3.65 + 1.2;

    doc.setDrawColor(232, 236, 242);
    doc.setLineWidth(0.25);
    doc.line(cx, cy, pageWidth - marginX - cardPadX, cy);
    cy += 3.0;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.9);
    doc.setTextColor(...textBody);

    doc.text(card.reasonLines, cx, cy);
    cy += card.reasonLines.length * bodyStep + paraGap;

    if (card.oppSkillsLines.length > 0) {
      doc.text(card.oppSkillsLines, cx, cy);
      cy += card.oppSkillsLines.length * bodyStep + paraGap;
    }

    if (card.physicalLines.length > 0) {
      if (card.hasPhysicalWarning) {
        cy += 0.8;
        const boxTop = cy - 3.6;
        const boxH = card.physicalLines.length * bodyStep + 2.6;
        doc.setFillColor(...warnBg);
        doc.setDrawColor(...warnBorder);
        doc.setLineWidth(0.3);
        doc.roundedRect(cx, boxTop, innerWidth, boxH, 1.4, 1.4, 'FD');
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...warnText);
        doc.text(card.physicalLines, cx + 2.5, cy);
        cy = boxTop + boxH + 4.2;
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...textBody);
      } else {
        doc.text(card.physicalLines, cx, cy);
        cy += card.physicalLines.length * bodyStep + paraGap;
      }
    }

    if (card.checkConflictLines.length > 0) {
      cy += 0.8;
      const boxTop = cy - 3.6;
      const boxH = card.checkConflictLines.length * bodyStep + 2.6;
      doc.setFillColor(...warnBg);
      doc.setDrawColor(...warnBorder);
      doc.setLineWidth(0.3);
      doc.roundedRect(cx, boxTop, innerWidth, boxH, 1.4, 1.4, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...warnText);
      doc.text(card.checkConflictLines, cx + 2.5, cy);
      cy = boxTop + boxH + 4.2;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...textBody);
    }

    if (card.reqLines.length > 0) {
      doc.text(card.reqLines, cx, cy);
      cy += card.reqLines.length * bodyStep + paraGap;
    }

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...navy);
    doc.text(card.contactLines, cx, cy);

    return startY + card.height;
  };

  // Draw Page 1 cards
  const page1Cards = preparedCards.slice(0, splitIndex);
  const page2Cards = preparedCards.slice(splitIndex);

  let p1Gap = cardGap;
  if (page2Cards.length > 0 && page1Cards.length > 1) {
    const spareP1 = availP1 - sumHeight(page1Cards, cardGap);
    if (spareP1 > 5) {
      p1Gap = Math.min(7, cardGap + spareP1 / (page1Cards.length + 1));
    }
  }

  for (let i = 0; i < page1Cards.length; i++) {
    y = drawCard(page1Cards[i], y);
    if (i < page1Cards.length - 1) {
      y += p1Gap;
    }
  }

  // Move to Page 2 if there are remaining cards OR closing block doesn't fit on Page 1
  if (page2Cards.length > 0 || y + 4.5 + closingHeight > maxY) {
    doc.addPage();
    drawPageTwoHeader();
    y = page2StartY;

    let p2Gap = cardGap;
    if (page2Cards.length > 1) {
      const spareP2 = availP2 - (sumHeight(page2Cards, cardGap) + 5.5 + closingHeight);
      if (spareP2 > 5) {
        p2Gap = Math.min(7.5, cardGap + spareP2 / (page2Cards.length + 1));
      }
    }

    for (let i = 0; i < page2Cards.length; i++) {
      y = drawCard(page2Cards[i], y);
      if (i < page2Cards.length - 1) {
        y += p2Gap;
      }
    }
  }

  // Closing message & TOMNET coordinator contact block
  y += page2Cards.length > 0 || splitIndex === preparedCards.length ? 5.0 : 0;
  doc.setDrawColor(...navy);
  doc.setLineWidth(0.55);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 4.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...navy);
  doc.text('Need Help Taking the Next Step?', marginX, y);
  y += 4.6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...textBody);
  doc.setLineHeightFactor(1.32);
  doc.text(closingLines, marginX, y);
  doc.setLineHeightFactor(1.12);
  y += closingLines.length * closingStep + 2.2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.1);
  doc.setTextColor(...textDark);
  doc.text(footerNoticeLines, marginX, y);

  // Page numbering footer on each page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...textMuted);
    doc.text('TOMNET Volunteering Hub', marginX, pageHeight - 7);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 7, {
      align: 'right',
    });
  }

  const safeSlug = trimmedName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const filename = safeSlug
    ? `tomnet-volunteering-opportunities-${safeSlug}.pdf`
    : 'tomnet-volunteering-opportunities.pdf';

  if (options?.saveFile !== false) {
    doc.save(filename);
  }

  return { doc, filename };
}

export async function generateVolunteerPdfReport(
  volunteerName: string,
  answers: AnswersState,
  matches: OpportunityMatch[]
): Promise<void> {
  await buildVolunteerPdfDocument(volunteerName, answers, matches, { saveFile: true });
}
