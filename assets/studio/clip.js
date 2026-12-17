(() => {
  const stage = document.querySelector(".showcase");
  const player = document.querySelector("#player");
  const video = player.querySelector("video");
  const fallback = player.querySelector("[data-fallback]");
  const roster = document.querySelector("#heroes");
  const battle = document.querySelector(".battle-screen");
  const firstBattle = battle.href;
  const archer = roster.querySelector("p").textContent;
  const lang = document.documentElement.lang;

  stage.addEventListener("showcasechange", ({ detail: slide }) => {
    const { roster: path, name, trait } = slide.dataset;
    battle.href = slide.dataset.battle || firstBattle;
    const src = path || "/assets/studio/roster-" + lang;
    roster.querySelector("a").href = src + ".webp";
    roster.querySelector("img").src = src + "-sm.webp";
    roster.querySelector("p").textContent = trait || archer;
    player.querySelector("#clip-title").textContent = name;
  });

  if (typeof player.showModal !== "function") return;
  stage.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-demo]");
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const description = document.querySelector('.clip-list a[href="' + trigger.getAttribute("href") + '"]');
    const summary = document.getElementById(video.getAttribute("aria-describedby"));
    if (description) {
      player.querySelector("#clip-title").textContent = description.textContent;
      summary.replaceChildren(description.nextElementSibling.cloneNode(true));
    }
    fallback.href = trigger.href;
    player.showModal();
    if (video.src !== trigger.href || video.error) {
      fallback.hidden = true;
      video.src = trigger.href;
    } else video.currentTime = 0;
    video.play().catch(() => {
      if (player.open) video.focus();
    });
  });
  player.addEventListener("close", () => video.pause());
  video.addEventListener("error", () => {
    fallback.hidden = false;
  });
})();
