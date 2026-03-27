const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  const apiKey = "AIzaSyCSbPw_JvaJT58qlpHPh4HVS19MF6dZSVA";
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("Test");
    console.log("Success:", result.response.text());
  } catch (error) {
    console.log("FAILURE_REASON:", error.message);
  }
}
test();
