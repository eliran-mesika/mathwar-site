const trigger = document.querySelector("[data-demo]");
const player = document.querySelector("#player");
const video = player.querySelector("video");

if (typeof player.showModal === "function") {
  trigger.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    player.showModal();
    if (!video.src) video.src = trigger.href;
    video.play().catch(() => {
      video.focus();
    });
  });
  player.addEventListener("close", () => video.pause());
  video.addEventListener("error", () => {
    player.querySelector("[data-fallback]").hidden = false;
  });
}
