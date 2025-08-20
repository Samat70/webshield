const btn = document.getElementById("closeTabBtn");
if (btn) {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    chrome.runtime.sendMessage({ action: "closeMe" });
  });
}
