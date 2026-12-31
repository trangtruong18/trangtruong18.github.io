/* ===== YOUR LINKS: paste each one between the quotes =====
   This file is used by the homepage and the case study page. Empty links stay hidden,
   except in the Contact section, which shows a reminder. */
const LINKS = {
  email:       "truongthientrang01@gmail.com",   // you@example.com
  linkedin:    "https://www.linkedin.com/in/thientrangtruong/",   // https://www.linkedin.com/in/...
  github:      "https://github.com/trangtruong18",
  cv:          "",   // cv.pdf (upload the file next to index.html)
  tracker:     "https://lotus-linehaul-tracker.streamlit.app/",   // https://something.streamlit.app
  trackerCode: "https://github.com/trangtruong18/lotus-linehaul-tracker",
  trackerCase: "tracker-case-study.html",
  truckPlan:   "https://github.com/trangtruong18/truck-plan-bigquery"
};
/* ===== No need to change anything below ===== */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-links]").forEach(box => {
    box.dataset.links.split(",").forEach(pair => {
      const [key, text] = pair.split(":"), url = LINKS[key];
      if (url) {
        const a = document.createElement("a");
        a.textContent = text;
        a.href = key === "email" ? "mailto:" + url : url;
        box.append(a);
      } else if ("required" in box.dataset && key !== "cv") {   // no CV yet: show nothing
        const s = document.createElement("span");
        s.className = "todo";
        s.textContent = "Add link: " + key;
        box.append(s);
      }
    });
    if (!box.children.length) box.remove();
  });
});
