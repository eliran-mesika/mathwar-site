(() => {
  const section = document.querySelector("#skins");
  const languages = section.querySelector("select");
  const links = [...section.querySelectorAll(".skin")];
  const viewer = section.querySelector("dialog");
  const image = viewer.querySelector("img");
  const [close, previous, next] = viewer.querySelectorAll("button");
  const captions = [
    section.querySelector(".skin-header strong"),
    section.querySelector("h2"),
    section.querySelector("p"),
    ...section.querySelectorAll(".skin span, .skin strong"),
  ];
  const copy = {
    "en-US": {
      text: ["Next update preview", "Four heroes, four new looks", "Pick a hero to see their new skin in the shop.",
        "Forest Archer", "Aurora", "Field Commander", "Myth", "Vanguard", "Glacier", "Ember Rocketeer", "Solar"],
      controls: ["Preview language", "Close", "Previous skin", "Next skin"],
      note: "Preview · Example coin balance",
    },
    he: {
      text: ["הצצה לעדכון הבא", "ארבעה גיבורים, ארבעה סקינים", "בחרו גיבור כדי לראות את הסקין החדש שלו בחנות המשחק.",
        "קשתית היער", "זוהר", "מפקד השדה", "אגדה", "לוחמת החלוץ", "קרחון", "לוחם הרקטות", "שמש"],
      controls: ["שפת התצוגה המקדימה", "סגירה", "הסקין הקודם", "הסקין הבא"],
      note: "תצוגה מקדימה · יתרת המטבעות להמחשה",
    },
    "es-419": {
      text: ["Avance de la próxima actualización", "Cuatro héroes, cuatro estilos",
        "Elige un héroe para ver su nuevo aspecto en la tienda del juego.",
        "Arquera del bosque", "Aurora", "Comandante de campo", "Mito", "Vanguardia", "Glaciar", "Cohetero de las brasas", "Solar"],
      controls: ["Idioma de la vista previa", "Cerrar", "Aspecto anterior", "Aspecto siguiente"],
      note: "Vista previa · Saldo de ejemplo",
    },
    "pt-BR": {
      text: ["Prévia da próxima atualização", "Quatro heróis, quatro visuais",
        "Escolha um herói para ver a nova skin na loja do jogo.",
        "Arqueira da floresta", "Aurora", "Comandante de campo", "Mito", "Vanguarda", "Geleira", "Fogueteiro das brasas", "Solar"],
      controls: ["Idioma da prévia", "Fechar", "Skin anterior", "Próxima skin"],
      note: "Prévia · Saldo de moedas ilustrativo",
    },
    ar: {
      text: ["لمحة عن التحديث القادم", "أربعة أبطال، أربع إطلالات", "اختر بطلاً لترى مظهره الجديد في متجر اللعبة.",
        "رامية الغابة", "شفق", "قائد الميدان", "أسطورة", "الطليعة", "جليد", "رامي صواريخ الجمر", "شمسي"],
      controls: ["لغة المعاينة", "إغلاق", "المظهر السابق", "المظهر التالي"],
      note: "معاينة · رصيد العملات للتوضيح فقط",
    },
  };

  function translate(lang) {
    const { text, controls, note } = copy[lang];
    section.lang = languages.value = lang;
    section.dir = lang === "he" || lang === "ar" ? "rtl" : "ltr";
    captions.forEach((el, i) => (el.textContent = text[i]));
    [languages, close, previous, next].forEach((el, i) => el.setAttribute("aria-label", controls[i]));
    viewer.querySelector("small").textContent = note;
    for (const link of links) {
      link.href = "/assets/skins/" + lang + "/" + link.pathname.split("/").pop();
    }
  }

  const url = new URL(location.href);
  const requested = url.searchParams.get("skins");
  translate(Object.hasOwn(copy, requested) ? requested : section.lang);
  languages.hidden = false;
  languages.addEventListener("change", () => {
    translate(languages.value);
    const current = new URL(location.href);
    current.searchParams.set("skins", languages.value);
    current.hash = "skins";
    history.replaceState(history.state, "", current);
  });

  if (typeof viewer.showModal !== "function") return;
  let index = 0;
  function show(i) {
    index = (i + links.length) % links.length;
    const link = links[index];
    const title = link.querySelector("span").textContent + " · " + link.querySelector("strong").textContent;
    viewer.querySelector("strong").textContent = title;
    image.alt = title;
    image.src = link.href;
    if (!viewer.open) viewer.showModal();
  }
  links.forEach((link, i) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
    });
  });
  previous.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const forward = section.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    show(index + (event.key === forward ? 1 : -1));
  });
})();
