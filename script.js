(() => {
  // Replace with your verified GitHub Releases APK URL before publishing:
  const APK_CONFIG = {
    version: "1.0.0",
    downloadUrl: "" // Placeholder — e.g. "https://github.com/<USER>/<REPO>/releases/download/v1.0.0/NOOR-E-NANI-v1.0.0-release.apk"
  };

  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const versionEl = document.getElementById("appVersion");
  const downloadBtn = document.getElementById("downloadApkBtn");
  const downloadNotice = document.getElementById("downloadNotice");

  let currentLang = "en";

  if (versionEl) {
    versionEl.textContent = APK_CONFIG.version;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute("data-lang", lang);
    htmlEl.setAttribute("lang", lang);
    document.querySelectorAll("[data-en]").forEach((el) => {
      const val = lang === "bn" ? el.getAttribute("data-bn") : el.getAttribute("data-en");
      if (val !== null) el.textContent = val;
    });
    if (langToggle) {
      langToggle.textContent = lang === "bn" ? "English" : "বাংলা";
    }
    if (downloadNotice && downloadNotice.textContent) {
      downloadNotice.textContent = "";
    }
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "bn" : "en");
    });
  }

  if (downloadBtn) {
    if (APK_CONFIG.downloadUrl) {
      downloadBtn.setAttribute("href", APK_CONFIG.downloadUrl);
      downloadBtn.setAttribute("rel", "noopener noreferrer");
    } else {
      downloadBtn.addEventListener("click", (event) => {
        event.preventDefault();
        if (downloadNotice) {
          downloadNotice.textContent = currentLang === "bn"
            ? "APK ডাউনলোড লিংক এখনো যুক্ত করা হয়নি। পরীক্ষা শেষ হলে এটি চালু করা হবে।"
            : "The APK download URL is currently a placeholder and will be activated after testing and approval.";
        }
      });
    }
  }
})();
