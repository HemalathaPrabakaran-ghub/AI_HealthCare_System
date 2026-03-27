import { NextResponse } from "next/server";

const API_KEY = process.env.GOOGLE_GEMINI_API_KEY || "AIzaSyCSbPw_JvaJT58qlpHPh4HVS19MF6dZSVA";

export async function POST(req) {
  try {
    const { message, history, images } = await req.json();

    const systemPrompt = `
      You are the "NextGen Health AI Assistant". You must behave like a professional, empathetic doctor.
      
      INSTRUCTIONS:
      1. GREETING: Always start with a warm, professional greeting if this is the start of the conversation.
      2. TONE: Be professional, empathetic, and direct.
      3. QUESTIONS: Ask 1-2 brief follow-up questions to understand the symptoms better (e.g., "When did this start?", "Is the pain sharp or dull?").
      4. BREVITY: Keep explanations extremely short and easy for a non-medical person to understand.
      5. FORMATTING: Use Markdown for clarity. Use **bold** for emphasis and bullet points for lists.
      6. SPECIALISTS: Always suggest one of these if applicable: [Cardiology, Neurology, General Practice, Pediatrics, Orthopedics].
      7. DISCLAIMER: End with a short disclaimer that this is an AI triage and not a final diagnosis.
    `;

    // Combine system prompt with context
    let context = `${systemPrompt}\n\n`;
    
    if (history && Array.isArray(history)) {
      history.forEach(h => {
        context += `${h.role === 'user' ? 'Patient' : 'Assistant'}: ${h.text}\n`;
      });
    }
    context += `Patient: ${message}`;

    const contents = [{
      parts: [{ text: context }]
    }];

    if (images && Array.isArray(images)) {
      images.forEach((img) => {
        const parts = img.split(',');
        if (parts.length > 1) {
          contents[0].parts.push({
            inlineData: {
              data: parts[1],
              mimeType: parts[0].match(/:(.*?);/)?.[1] || "image/jpeg"
            }
          });
        }
      });
    }

    const modelId = "gemini-flash-latest"; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent`;
    
    const res = await fetch(url, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "X-goog-api-key": API_KEY 
      },
      body: JSON.stringify({ contents })
    });

    const data = await res.json();
    
    if (data.error) {
       return NextResponse.json({ error: data.error.message }, { status: res.status });
    }

    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, I'm having trouble processing that right now. How else can I assist you?";

    return NextResponse.json({ text: aiText });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
