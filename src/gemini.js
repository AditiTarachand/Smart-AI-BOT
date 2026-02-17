import { prevUser } from "./context/UserContex";


const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Updated to the current 2026 model name
const Api_Url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`;

export async function generateResponse() {
    let parts = [{ text: prevUser.prompt }];

    if (prevUser.data) {
        parts.push({
            inline_data: {
                mime_type: prevUser.mime_type,
                data: prevUser.data 
            }
        });
    }

    let RequestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: parts }]
        })
    };

    try {
        let response = await fetch(Api_Url, RequestOption);
        let data = await response.json(); // Read JSON only once

        if (!response.ok) {
            console.error("Google API Error:", data);
            return `Error: ${response.status} - ${data.error?.message}`;
        }

        const textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        
        return textOutput 
            ? textOutput.replace(/\*\*(.*?)\*\*/g, "$1").trim() 
            : "Gemini didn't provide a text response.";

    } catch (e) {
        console.error("Critical Error:", e);
        return "Network error. Please check your connection.";
    }
}