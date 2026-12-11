export function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[data-legacy-src="${src}"]`);

    if (existingScript?.dataset.loaded === "true") {
      resolve();
      return;
    }

    const script = existingScript || document.createElement("script");
    script.addEventListener("load", resolve, { once: true });
    script.addEventListener("error", () => {
      script.remove();
      reject(new Error(`Unable to load ${src}`));
    }, { once: true });

    if (!existingScript) {
      script.src = src;
      script.async = false;
      script.dataset.legacySrc = src;
      script.addEventListener("load", () => {
        script.dataset.loaded = "true";
      }, { once: true });
      document.body.appendChild(script);
    }
  });
}
