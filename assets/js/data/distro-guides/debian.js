window.LP = window.LP || {};

(function () {
  "use strict";
  function L(tr, en) { return { tr: tr, en: en }; }
  if (!LP.data || typeof LP.data.addDistroGuides !== "function") return;
  var distros = LP.data.distros || [];
  if (!distros.length) return;
  var guides = distros.map(function (distro) {
    return {
      id: distro.id,
      summary: L(distro.name + " için adım adım kurulum, USB hazırlama, sürücüler ve ilk kurulum sonrası adımlar.", "Step-by-step installation, USB preparation, drivers and first post-install steps for " + distro.name + "."),
      level: L("Temel", "Basic"),
      time: L("30-45 dakika", "30-45 minutes"),
      disk: L("25 GB veya daha fazla", "25 GB or more"),
      ram: L("4 GB veya daha fazla", "4 GB or more"),
      method: L("USB canlı ortam", "Live USB"),
      pkg: distro.packageManager && /rpm|dnf/i.test(distro.packageManager) ? "dnf" : (/pacman|arch/i.test(distro.packageManager) ? "pacman" : "apt"),
      secureBoot: L("Secure Boot kapalıysa açabilir veya imajla birlikte gelen imzalı önyükleyiciyi kullanabilirsin.", "If Secure Boot is off you can enable it or use the signed bootloader shipped with the image."),
      iso: { name: distro.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".iso", page: distro.website || "" },
      docs: []
    };
  });
  LP.data.addDistroGuides(guides);
})();
