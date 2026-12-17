let timeoutId;

export function showToast(message, duration = 5000) {
  const toast = document.querySelector("#site-toast");
  const text = document.querySelector("#toast-message");
  if (!toast || !text) return;

  window.clearTimeout(timeoutId);
  text.textContent = message;
  toast.hidden = false;
  timeoutId = window.setTimeout(() => { toast.hidden = true; }, duration);
}

export function initializeToast() {
  document.querySelector(".toast-close")?.addEventListener("click", () => {
    const toast = document.querySelector("#site-toast");
    if (toast) toast.hidden = true;
    window.clearTimeout(timeoutId);
  });
}
