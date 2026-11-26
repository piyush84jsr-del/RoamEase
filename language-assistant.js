(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const source = $("languageSource");
  const target = $("languageTarget");
  const input = $("languageInput");
  const output = $("languageOutput");
  const status = $("languageStatus");
  const translateButton = $("languageTranslate");
  const copyButton = $("languageCopy");
  const speakButton = $("languageSpeakOutput");
  if (!source || !target || !input || !output || !translateButton) return;

  const speechCodes = {
    English: "en-IN", Hindi: "hi-IN", Odia: "or-IN", Bengali: "bn-IN",
    Tamil: "ta-IN", Telugu: "te-IN", Kannada: "kn-IN", Malayalam: "ml-IN",
    Marathi: "mr-IN", Gujarati: "gu-IN", Punjabi: "pa-IN", Assamese: "as-IN", Urdu: "ur-IN"
  };
  let lastTranslation = "";

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  async function translate() {
    const text = input.value.trim();
    if (!text) {
      setStatus("Please enter or speak a message first.", true);
      input.focus();
      return;
    }
    translateButton.disabled = true;
    translateButton.textContent = "Translating…";
    setStatus("Translating with RoamEase AI…");
    copyButton.disabled = true;
    speakButton.disabled = true;
    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, sourceLanguage: source.value, targetLanguage: target.value })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) throw new Error(data.error || "Could not translate this message.");
      lastTranslation = data.translation || "";
      output.textContent = lastTranslation || "No translation was returned.";
      copyButton.disabled = !lastTranslation;
      speakButton.disabled = !lastTranslation;
      setStatus(`Translated to ${target.value}.`);
    } catch (error) {
      setStatus(error.message || "Translation failed. Please try again.", true);
    } finally {
      translateButton.disabled = false;
      translateButton.textContent = "Translate message";
    }
  }

  translateButton.addEventListener("click", translate);
  input.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") translate();
  });

  $("languageSwap")?.addEventListener("click", () => {
    if (source.value === "auto") {
      setStatus("Choose a source language before swapping.", true);
      return;
    }
    const previous = source.value;
    source.value = target.value;
    target.value = previous;
  });

  document.querySelectorAll("[data-phrase]").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.phrase || "";
      input.focus();
      translate();
    });
  });

  copyButton?.addEventListener("click", async () => {
    if (!lastTranslation) return;
    try {
      await navigator.clipboard.writeText(lastTranslation);
      setStatus("Translation copied.");
    } catch (_) {
      setStatus("Clipboard access is unavailable in this browser.", true);
    }
  });

  speakButton?.addEventListener("click", () => {
    if (!lastTranslation || !("speechSynthesis" in window)) {
      setStatus("Text-to-speech is not supported in this browser.", true);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(lastTranslation);
    utterance.lang = speechCodes[target.value] || "en-IN";
    window.speechSynthesis.speak(utterance);
  });

  $("languageListenInput")?.addEventListener("click", () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setStatus("Voice input is not supported in this browser. You can type your message instead.", true);
      return;
    }
    const recognition = new Recognition();
    recognition.lang = source.value === "auto" ? "en-IN" : (speechCodes[source.value] || "en-IN");
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setStatus("Listening… Please speak now.");
    recognition.onresult = (event) => {
      input.value = event.results[0][0].transcript;
      setStatus("Voice message captured. Select Translate message.");
    };
    recognition.onerror = () => setStatus("Voice input could not be captured. Please type your message.", true);
    recognition.onend = () => {
      if (status.textContent === "Listening… Please speak now.") setStatus("No speech detected. Try again or type your message.", true);
    };
    recognition.start();
  });
})();
