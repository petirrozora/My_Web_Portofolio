const btnQuote = document.getElementById("btnQuote");
const btnCopy = document.getElementById("btnCopy");

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");

// 🔥 Generate Quote dari Katanime API
btnQuote.addEventListener("click", generateQuote);

async function generateQuote() {
    try {
        btnQuote.classList.add("loading");
        btnQuote.disabled = true;

        const res = await fetch("https://katanime.vercel.app/api/getrandom");
        const data = await res.json();

        const q = data.result[0];

        // Isi UI
        quoteText.textContent = q.indo;
        authorText.textContent = `${q.character} (${q.anime})`;

    } catch (err) {
        quoteText.textContent = "Failed to load quote.";
        authorText.textContent = "";
        console.log(err);
    } finally {
        btnQuote.classList.remove("loading");
        btnQuote.disabled = false;
    }
}


// 🔥 Copy Quote ke Clipboard
btnCopy.addEventListener("click", async () => {
    const fullQuote =
        `"${quoteText.textContent}"\n— ${authorText.textContent}`;

    try {
        await navigator.clipboard.writeText(fullQuote);

        // Efek animasi “Copied!”
        btnCopy.classList.add("loading");
        const oldText = btnCopy.querySelector(".btn-text").textContent;
        btnCopy.querySelector(".btn-text").textContent = "Copied!";

        setTimeout(() => {
            btnCopy.classList.remove("loading");
            btnCopy.querySelector(".btn-text").textContent = oldText;
        }, 900);

    } catch (err) {
        alert("Failed to copy text!");
    }
});
