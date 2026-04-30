export async function summarizeApplication(reason: string) {
  try {
    const response = await fetch("/api/summarize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ reason }),
    });
    
    if (!response.ok) {
      throw new Error("API request failed");
    }
    
    const data = await response.json();
    return data.insight;
  } catch (error) {
    console.error("Gemini Service Error:", error);
    return "Could not generate AI insight at this time.";
  }
}
