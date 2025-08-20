const blockedListEl = document.getElementById("blocked-list");
const siteInput = document.getElementById("site-input");
const form = document.getElementById("add-site-form");
const clearBtn = document.getElementById("clear-btn");
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

function renderBlockedSites(sites) {
  blockedListEl.innerHTML = "";
  if (!sites || sites.length === 0) {
    blockedListEl.innerHTML = "<li class='empty-state'>No sites blocked</li>";
    return;
  }
  sites.forEach((site, index) => {
    const li = document.createElement("li");
    li.textContent = site;
    const rmBtn = document.createElement("button");
    rmBtn.innerHTML = "&times;";
    rmBtn.className = "remove-btn";
    rmBtn.title = "Unblock site";
    rmBtn.addEventListener("click", () => {
      sites.splice(index, 1);
      saveBlockedSites(sites);
      renderBlockedSites(sites);
      showToast(`Unblocked ${site}`);
    });
    li.appendChild(rmBtn);
    blockedListEl.appendChild(li);
  });
}

function saveBlockedSites(sites) {
  chrome.storage.local.set({ blockedSites: sites });
}

function loadBlockedSites() {
  chrome.storage.local.get(["blockedSites"], (result) => {
    renderBlockedSites(result.blockedSites || []);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let site = siteInput.value.trim().toLowerCase();
  if (!site) {
    showToast("Enter a valid site");
    return;
  }
  site = site.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0];
  chrome.storage.local.get(["blockedSites"], (result) => {
    let sites = result.blockedSites || [];
    if (sites.includes(site)) {
      showToast("Already blocked");
    } else {
      sites.push(site);
      saveBlockedSites(sites);
      renderBlockedSites(sites);
      siteInput.value = "";
      siteInput.focus();
      showToast(`Blocked ${site}`);
    }
  });
});

clearBtn.addEventListener("click", () => {
  chrome.storage.local.set({ blockedSites: [] }, () => {
    renderBlockedSites([]);
    showToast("Cleared all");
  });
});

loadBlockedSites();
