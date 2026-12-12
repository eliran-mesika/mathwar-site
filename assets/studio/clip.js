(() => {
  const stage = document.querySelector(".showcase");
  const player = document.querySelector("#player");
  const video = player.querySelector("video");
  const fallback = player.querySelector("[data-fallback]");
  const caption = player.querySelector("#hero-trailer-caption");
  const roster = document.querySelector("#heroes");
  const battle = document.querySelector(".battle-screen");
  const firstBattle = battle.href;
  const archer = roster.querySelector("p").textContent;
  const lang = document.documentElement.lang;
  const original = caption.textContent;

  stage.addEventListener("showcasechange", ({ detail: slide }) => {
    const { roster: path, name, trait } = slide.dataset;
    battle.href = slide.dataset.battle || firstBattle;
    const src = path || "/assets/studio/roster-" + lang;
    roster.querySelector("a").href = src + ".webp";
    roster.querySelector("img").src = src + "-sm.webp";
    roster.querySelector("p").textContent = trait || archer;
    player.querySelector("#clip-title").textContent = name;
    caption.textContent = !path
      ? original
      : lang === "he"
        ? "חמש כפול שש הם שלושים. החוליה גדלה מ־11 ל־21 לפני הגל הראשון. סרטון ללא קול מגרסת iOS מספר 134."
        : "5 × 6 = 30. The squad grows from 11 to 21 before the first wave. Silent gameplay, iOS build 134.";
  });

  if (typeof player.showModal !== "function") return;
  stage.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-demo]");
    if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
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
