// Copy buttons: <button data-copy="#id">. Kept as a file so the site's CSP can forbid inline scripts.
for (const b of document.querySelectorAll("button[data-copy]")) {
  b.addEventListener("click", async () => {
    const src = document.querySelector(b.dataset.copy);
    try { await navigator.clipboard.writeText(src.textContent); b.textContent = "Copied"; }
    catch { b.textContent = "Select and copy"; }
    setTimeout(() => (b.textContent = "Copy"), 1800);
  });
}
