const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  const apiKey = "AIzaSyCSbPw_JvaJT58qlpHPh4HVS19MF6dZSVA";
  console.log("Using API Key: Hardcoded");
  
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello, are you working?");
    const response = await result.response;
    console.log("Response:", response.text());
  } catch (error) {
    console.error("Gemini Error:", error.message);
  }
}

test();
