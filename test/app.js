const urlInput = document.getElementById("url");
const tabsEl = document.getElementById("tabs");
const bookmarkList = document.getElementById("bookmark-list");
const historyList = document.getElementById("history-list");

const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
const history = JSON.parse(localStorage.getItem("history") || "[]");

function normalize(value) {
  value = value.trim();
  if (!value) return "";

  if (/^https?:\/\//i.test(value)) return value;

  if (/^[\w-]+(\.[\w-]+)+([/?#].*)?$/i.test(value)) {
    return "https://" + value;
  }

  return "https://duckduckgo.com/?q=" + encodeURIComponent(value);
}

function search() {
  const url = normalize(urlInput.value);
  if (!url) return;

  history.unshift(url);
  const uniqueHistory = [...new Set(history)].slice(0, 20);

  localStorage.setItem("history", JSON.stringify(uniqueHistory));
  window.open(url, "_blank");
  renderHistory();
}

function addBookmark() {
  const url = normalize(urlInput.value);
  if (!url || bookmarks.includes(url)) return;

  bookmarks.push(url);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  renderBookmarks();
}

function renderTabs() {
  tabsEl.innerHTML = "";

  const tab = document.createElement("button");
  tab.className = "tab active";
  tab.textContent = "ホーム";
  tabsEl.appendChild(tab);

  const addTab = document.createElement("button");
  addTab.className = "tab";
  addTab.textContent = "+";
  addTab.onclick = search;
  tabsEl.appendChild(addTab);
}

function renderBookmarks() {
  bookmarkList.innerHTML = "";

  if (bookmarks.length === 0) {
    bookmarkList.textContent = "ブックマークはまだありません。";
    return;
  }

  bookmarks.forEach(url => {
    const link = document.createElement("a");
    link.className = "item";
    link.href = url;
    link.textContent = url.replace(/^https?:\/\//, "");
    link.target = "_blank";
    link.rel = "noopener";
    bookmarkList.appendChild(link);
  });
}

function renderHistory() {
  historyList.innerHTML = "";

  const saved = JSON.parse(localStorage.getItem("history") || "[]");

  if (saved.length === 0) {
    historyList.textContent = "履歴はまだありません。";
    return;
  }

  saved.forEach(url => {
    const link = document.createElement("a");
    link.className = "item";
    link.href = url;
    link.textContent = url.replace(/^https?:\/\//, "");
    link.target = "_blank";
    link.rel = "noopener";
    historyList.appendChild(link);
  });
}

document.getElementById("go").onclick = search;

urlInput.addEventListener("keydown", event => {
  if (event.key === "Enter") search();
});

renderTabs();
renderBookmarks();
renderHistory();