import { formatLeadNotities, generateLeadInsights } from "@/lib/lead-ai";
import { sendLeadEmails, type MailBrand } from "@/lib/lead-mail";
import {
  calculateLeadScore,
  nextActionDate,
  priorityFromScore,
  type LeadProcessInput,
} from "@/lib/lead-scoring";

export type ProcessLeadResult = {
  mailId: string | null;
  score: number;
  priority: string;
  nextAction: string;
};

export async function processLead(
  input: LeadProcessInput,
  options?: { brand?: MailBrand }
): Promise<ProcessLeadResult> {
  const score = calculateLeadScore(input);
  const priority = priorityFromScore(score);
  const nextAction = nextActionDate(priority);
  const insights = await generateLeadInsights(input, score);
  const notities = formatLeadNotities(score, insights);

  const mail = await sendLeadEmails({
    input,
    score,
    priority,
    nextAction,
    notities,
    brand: options?.brand,
  });

  return {
    mailId: mail.notifyId,
    score,
    priority,
    nextAction,
  };
}
