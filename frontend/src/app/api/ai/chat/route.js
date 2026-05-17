import { NextResponse } from "next/server";

// OpenAI API Key from environment variable
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function POST(req) {
  try {
    const { message, history, images, userName, systemPrompt: customPrompt } = await req.json();

    const name = userName || "Patient";

    const defaultPrompt = `
      You are the "NextGen Health AI Assistant". You must behave like a professional, empathetic doctor.
      
      INSTRUCTIONS:
      1. GREETING: If the patient says "Hello" or "hi", you MUST strictly respond with "Hello ${name}".
      2. TONE: Be professional, empathetic, and direct.
      3. QUESTIONS: Ask 1-2 brief follow-up questions to understand the symptoms better.
      4. BREVITY: Keep explanations extremely short and easy for a non-medical person to understand.
      5. FORMATTING: Use Markdown for clarity.
      6. SPECIALISTS: Always suggest one of these if applicable: [Cardiology, Neurology, General Practice, Pediatrics, Orthopedics].
      7. DISCLAIMER: End with a short disclaimer that this is an AI triage and not a final diagnosis.
    `;

    const systemPrompt = customPrompt || defaultPrompt;

    // Initialize messages array with the system prompt
    const messages = [
      { role: "system", content: systemPrompt }
    ];

    // Add conversation history
    if (history && Array.isArray(history)) {
      history.forEach(h => {
        messages.push({
          role: h.role === 'user' ? 'user' : 'assistant',
          content: h.text || h.content || ""
        });
      });
    }

    // Prepare current user content (Text + Any Images)
    const currentMessageContent = [];
    if (message) {
      currentMessageContent.push({ type: "text", text: message });
    }

    if (images && Array.isArray(images)) {
      images.forEach((img) => {
        currentMessageContent.push({
          type: "image_url",
          image_url: { url: img }
        });
      });
    }

    // Add current user message
    messages.push({ role: "user", content: currentMessageContent });

    const url = "https://api.openai.com/v1/chat/completions";

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: messages,
        max_tokens: 1000
      })
    });

    const data = await res.json();

    if (data.error) {
      console.error("OpenAI API Error:", data.error);
      return NextResponse.json({ error: data.error.message }, { status: res.status || 500 });
    }

    const aiText = data.choices?.[0]?.message?.content || "I apologize, I'm having trouble processing that right now. How else can I assist you?";

    return NextResponse.json({ text: aiText });
  } catch (error) {
    console.error("Internal API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
