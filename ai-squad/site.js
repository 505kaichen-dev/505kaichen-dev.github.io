(() => {
  "use strict";
  const releases = [...(globalThis.AI_SQUAD_RELEASES || [])].sort((a, b) =>
    b.version.localeCompare(a.version, "en", { numeric: true })
  );
  if (!releases.length) return;

  const element = (tag, text, attributes = {}) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  };
  const anchor = (release) => "v" + release.version.replaceAll(".", "-");

  const latest = document.querySelector("[data-latest]");
  if (latest) {
    const release = releases[0];
    const heading = element("h3");
    heading.append(element("a", release.version + " · " + release.title, {
      href: "releases/index.html#" + anchor(release)
    }));
    latest.replaceChildren(heading, element("p", release.changes[0]));
  }

  const list = document.querySelector("[data-release-list]");
  const versionNav = document.querySelector("[data-version-nav]");
  if (list && versionNav) {
    for (const release of releases) {
      const id = anchor(release);
      versionNav.append(element("a", release.version, { href: "#" + id }));
      const isPublic = release.status === "public";
      const date = isPublic && release.publicDate ? release.publicDate : release.date;
      const article = element("article", "", { id, class: "release" });
      const feature = release.version === "0.12.0" ? "party" : release.version === "0.13.0" ? "themes" : "";
      if (feature) article.dataset.feature = feature;
      article.append(
        element("time", date, { datetime: date }),
        element("span", isPublic ? "公開版" : "開發紀錄", { class: "state" }),
        element("h2", release.version + " · " + release.title)
      );
      const changes = element("ul");
      for (const change of release.changes) changes.append(element("li", change));
      article.append(changes);
      if (release.upgrade) article.append(element("p", "升級注意｜" + release.upgrade));
      if (feature === "party") {
        const figure = element("figure");
        const source = "../image/party-app-0.12.0.jpg";
        const preview = element("a", "", { href: source });
        preview.append(element("img", "", {
          src: source, width: "1372", height: "836", loading: "lazy",
          alt: "AI Squad 0.12.0 群聊亂鬥畫面，顯示發言、內心話與傳話統計"
        }));
        figure.append(preview, element("figcaption", "0.12.0 實測畫面。點圖查看原尺寸。"));
        article.append(figure);
      }
      if (release.art?.length) {
        const gallery = element("div", "", { class: "release-gallery" });
        for (const art of release.art) {
          const figure = element("figure");
          figure.append(
            element("img", "", { src: "../" + art.src, width: "256", height: "256", loading: "lazy", alt: "" }),
            element("figcaption", art.label)
          );
          gallery.append(figure);
        }
        article.append(gallery);
      }
      if (release.guide) {
        article.append(element("a", "查看使用手冊", { href: "../guide/" + release.guide + "/index.html" }));
      }
      list.append(article);
    }
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  const download = document.querySelector("[data-download]");
  const release = releases.find((entry) => entry.status === "public" && entry.download?.url);
  if (download && release) {
    const file = release.download;
    const url = new URL(file.url, location.href);
    if (url.protocol !== "https:") return;
    download.replaceChildren(
      element("h1", "下載 AI Squad"),
      element("p", "Windows Portable · " + release.version, { class: "lede" }),
      element("p", file.filename + " · " + new Intl.NumberFormat("zh-TW").format(file.bytes) + " bytes"),
      element("p", "SHA-256 " + file.sha256, { style: "overflow-wrap:anywhere" }),
      element("a", "下載 Windows Portable", { href: url.href, class: "btn primary" }),
      element("a", "閱讀本版變更", { href: "../releases/index.html#" + anchor(release), class: "btn" }),
      element("a", "首次啟動", { href: "../guide/start/index.html", class: "text-link" })
    );
  }
})();
