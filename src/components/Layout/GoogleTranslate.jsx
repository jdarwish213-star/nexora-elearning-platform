
import { useEffect } from "react";

const GoogleTranslate = () => {
  useEffect(() => {
    if (document.getElementById("gtranslate-script")) return;

    window.gtranslateSettings = {
      default_language: "en",
      languages: ["en", "ar", "nl"],
      wrapper_selector: ".gtranslate_wrapper",
    };

    const script = document.createElement("script");
    script.id = "gtranslate-script";
    script.src = "https://cdn.gtranslate.net/widgets/latest/float.js";
    script.defer = true;

    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="gtranslate_wrapper"
      style={{ display: "none" }}
    />
  );
};

export default GoogleTranslate;
