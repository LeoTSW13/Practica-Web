document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".btn");
    if (!btn) return;

    btn.addEventListener("click", (e) => {
        e.preventDefault();

        
        document.body.style.transition = "opacity 1.5s ease";
        document.body.style.opacity = "0";

     
        setTimeout(() => {
            if (btn.textContent.includes("Entrar")) {
                window.location.href = "universo.html";
            } else {
                window.location.href = "index.html";
            }
        }, 1500);
    });
});
