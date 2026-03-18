document.getElementById("welcome").innerText =
"Welcome " + localStorage.getItem("user");

async function ask() {
    let q = document.getElementById("question").value;
    let chat = document.getElementById("chat");

    chat.innerHTML += `<p>👤: ${q}</p>`;

    let res = await fetch("/ask", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ question: q })
    });

    let data = await res.json();

    typeEffect(data.answer, chat);
}

/* Typing Animation */
function typeEffect(text, chat) {
    let i = 0;
    let p = document.createElement("p");
    chat.appendChild(p);

    let interval = setInterval(() => {
        p.innerHTML += text.charAt(i);
        i++;
        if (i >= text.length) clearInterval(interval);
    }, 20);
}