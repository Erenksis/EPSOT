import { GoogleGenAI } from "@google/genai";
import { DeviceConfig } from "../types";

// Safe environment access that works in both Node (build) and Browser (runtime)
const getEnvApiKey = () => {
  try {
    // @ts-ignore - process might be undefined in browser without polyfills
    if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      // @ts-ignore
      return process.env.API_KEY;
    }
  } catch (e) {
    // Ignore error if process is not defined
  }
  return null;
};

export const analyzeInfrastructure = async (devices: DeviceConfig[], totalEps: number, userApiKey?: string) => {
  const apiKey = userApiKey || getEnvApiKey();

  if (!apiKey) {
    return "MISSING_KEY";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const inventorySummary = devices
      .filter(d => d.count > 0)
      .map(d => `${d.count}x ${d.type} (Est. ${d.avgEps} EPS/dev)`)
      .join(', ');

    const prompt = `
      Act as a Senior OT (Operational Technology) SOC Architect.
      
      I have the following OT infrastructure inventory for a client:
      ${inventorySummary}
      
      Total Estimated EPS: ${totalEps.toFixed(2)}
      
      Please provide a concise technical analysis in HTML format (use <ul>, <li>, <strong>, <p> tags, no markdown code blocks). 
      Focus on:
      1. **Security Visibility:** Based on the device mix (e.g., ratio of PLCs to Firewalls), where are the likely blind spots?
      2. **Log Volume Advice:** Are these EPS estimates realistic for a high-availability OT environment? What specific log sources (e.g., Syslog, Windows Events, Modbus TCP traffic) should be prioritized?
      3. **Strategic Value:** Why is monitoring this specific setup important for the business (Availability vs Confidentiality)?
      
      Keep it professional, technical, and under 300 words.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "<p>Unable to generate AI analysis. Please check your API Key and try again.</p>";
  }
};