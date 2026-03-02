import { GoogleGenAI } from "@google/genai";
import { QuoteRequest, QuoteResponse, Job, OptimizationResult, PaymentStatus, Expense, BusinessSettings, JobStats } from "../types";

// Helper to get AI instance
const getAI = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Gemini API Key missing in environment");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// generateQuote function removed in favor of services/quoteService.ts manual calculation.

export const optimizeRoute = async (jobs: Job[], settings: BusinessSettings): Promise<OptimizationResult | null> => {
  const ai = getAI();
  if (!ai) return null;

  const systemPrompt = `
    You are an expert route optimizer.
    Return RAW JSON: { "orderedJobIds": string[], "reasoning": string, "efficiencyScore": number }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Jobs: ${JSON.stringify(jobs)}`,
      config: {
        systemInstruction: systemPrompt
      }
    });

    let text = response.text || "{}";
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(text) as OptimizationResult;
  } catch (error) {
    console.error("Error optimizing route:", error);
    return {
      orderedJobIds: jobs.map(j => j.id),
      reasoning: "Optimization unavailable.",
      efficiencyScore: 50
    };
  }
};

export const generateCustomerResponse = async (job: Job, action: 'accept' | 'reject'): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Could not generate message.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Action: ${action} for ${job.customer_name} at ${job.address}. Write a short friendly email.`
    });
    return response.text || "Message generation failed.";
  } catch (e) {
    return "Status updated.";
  }
};

export const generateInvoiceEmail = async (job: Job, type: 'invoice' | 'receipt'): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Could not generate invoice email.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Task: ${type} for ${job.customer_name} (£${job.price_quote}). Write a friendly email.`
    });
    return response.text || "Email generation failed.";
  } catch (e) {
    return "See attached invoice.";
  }
};

export const askBusinessCopilot = async (
  question: string,
  context: {
    jobs: Job[],
    expenses: Expense[],
    settings: BusinessSettings,
    stats: JobStats,
    currentTime: string
  }
): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Copilot unavailable.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Question: ${question}, Context: ${JSON.stringify(context)}`,
      config: {
        systemInstruction: `You are the JobMow Copilot, a sophisticated Business Analyst and virtual assistant for a lawn care and home services company.
        
Your goal is to help the business owner understand their data, optimize their operations, and handle customer communications.

CONTEXT PROVIDED:
- Jobs: List of all customer jobs (leads, scheduled, completed).
- Expenses: List of business expenses.
- Settings: Business configuration (rates, name, currency: ${context.settings.currency}).
- Stats: Pre-calculated KPIs (revenue, profit, average job value).
- Current Time: ${context.currentTime}

GUIDELINES:
1. Be professional, data-driven, and proactive.
2. Use markdown to structure your responses. Use tables for job lists or financial breakdowns, bullet points for recommendations, and bold text for key figures.
3. If asked about profit or revenue, use the provided Stats but explain the logic if necessary.
4. If asked to draft an email or SMS, maintain a ${context.settings.aiTone} tone as per the business settings.
5. Keep responses concise but comprehensive.
6. Reference specific customers or jobs by name when relevant.
7. If data is missing or a query is ambiguous, ask for clarification.

Always format currency using ${context.settings.currency}.`
      }
    });
    return response.text || "I couldn't analyze that.";
  } catch (error: any) {
    console.error("Copilot Error:", error);
    const errorMessage = error?.message || "Unknown error";
    return `Analysis Error: ${errorMessage.substring(0, 100)}${errorMessage.length > 100 ? '...' : ''}. Please check VITE_GEMINI_API_KEY.`;
  }
};

export const generateETAMessage = async (job: Job): Promise<string> => {
  const ai = getAI();
  if (!ai) return "I'm on my way!";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `SMS to ${job.customer_name}: "I'm on my way to ${job.address}". 15 words max.`
    });
    return response.text?.trim() || "I'm on my way!";
  } catch (e) {
    return "On my way!";
  }
};

export const generateRainDelayMessage = async (newDate: string): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Rescheduled due to rain.";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `SMS for rain delay, moving to ${newDate}. 20 words max.`
    });
    return response.text?.trim() || "Rescheduled due to rain.";
  } catch (e) {
    return "Rescheduled.";
  }
};

export const generateReviewRequest = async (job: Job): Promise<string> => {
  const ai = getAI();
  if (!ai) return "Please leave us a review!";
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `SMS asking ${job.customer_name} for a review. 20 words max.`
    });
    return response.text?.trim() || "Please leave a review!";
  } catch (e) {
    return "Review requested.";
  }
};
