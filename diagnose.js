export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: { message: 'Method not allowed' } });
    }

    const { model, category, desc } = req.body;
    const API_KEY = process.env.GEMINI_API_KEY;

    if (!API_KEY) {
        return res.status(500).json({ error: { message: 'Server API Key configured nahi hai.' } });
    }

    const prompt = `
    You are an expert mobile phone hardware and software repair technician (Chip-level specialist).
    A technician needs help diagnosing a mobile phone.
    
    Mobile Model: ${model}
    Fault Category: ${category}
    Symptoms: ${desc}

    Provide a clear, practical, step-by-step repair guide in simple Hinglish (Hindi + English technical terms).
    Structure your answer with:
    1. Probable Cause (Kya kharab ho sakta hai - IC, line, flex, ya software)
    2. Step-by-Step Checking Process (Multimeter readings, voltage lines, GR values, ya DC power supply check karne ke steps)
    3. Final Solution / Fix (Component replacement, jumper, ya reballing suggestion)
    
    Keep it direct, technical, and easy for a shop technician to follow. Use bullet points.
    `;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        const data = await response.json();
        return res.status(response.status).json(data);
    } catch (error) {
        return res.status(500).json({ error: { message: error.message } });
    }
}