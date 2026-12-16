document.getElementById("analyzeBtn").addEventListener("click", async function() {
    const model = document.getElementById("mobileModel").value.trim();
    const category = document.getElementById("problemCategory").value;
    const desc = document.getElementById("problemDesc").value.trim();
    const resultBox = document.getElementById("result-box");
    const analyzeBtn = document.getElementById("analyzeBtn");

    if (!model || !desc) {
        resultBox.innerHTML = `<p style="color: #f87171;">⚠️ Kripya Mobile Model aur Detailed Symptoms dono likhein.</p>`;
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.innerText = "Diagnosing... Please wait ⏳";
    resultBox.innerHTML = `<p style="color: #38bdf8;">🤖 AI Technician <b>${model}</b> ka circuit aur fault analyze kar raha hai...</p>`;

    try {
        const response = await fetch('/api/diagnose', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ model, category, desc })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        let aiReply = data.candidates[0].content.parts[0].text;
        
        let formattedReply = aiReply
            .replace(/\*\*(.*?)\*\*/g, '<strong style="color: #38bdf8;">$1</strong>')
            .replace(/\n/g, '<br>');

        resultBox.innerHTML = `<div style="color: #e2e8f0; font-size: 15px;">${formattedReply}</div>`;

    } catch (error) {
        resultBox.innerHTML = `<p style="color: #f87171;">❌ Error: ${error.message}</p>`;
    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.innerText = "Analyze Problem";
    }
});