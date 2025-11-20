import { GoogleGenAI } from "@google/genai";
import { DeviceConfig } from "../types";

export const analyzeInfrastructure = async (devices: DeviceConfig[], totalEps: number) => {
  // Safety check for GitHub Pages or environments where API Key might be missing
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key is missing.");
    return `
      <div class="p-4 bg-amber-900/20 border border-amber-700/50 rounded-lg text-amber-200">
        <strong>Configuration Error:</strong> API Key is missing.<br/>
        <span class="text-sm opacity-80">To enable AI analysis on GitHub Pages, ensure the API Key is injected during the build process or via environment variables. The calculator functions remain fully operational.</span>
      </div>
    `;
  }

  try {
    // Initialize client only when needed to prevent app-wide crashes on load
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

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
    return "<p>Unable to generate AI analysis at this time. Please try again later.</p>";
  }
};