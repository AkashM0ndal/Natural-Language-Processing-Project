const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const analyseBtn = document.getElementById("analyseBtn");
const clearBtn = document.getElementById("clearBtn");
const againBtn = document.getElementById("againBtn");
const errorMessage = document.getElementById("errorMessage");
const emptyState = document.getElementById("emptyState");
const resultContent = document.getElementById("resultContent");

const emotionDetails = {
  sadness: { description: "A signal of sadness or low mood." },
  joy: { description: "A signal of happiness or positive energy." },
  love: { description: "A signal of affection, care or warmth." },
  anger: { description: "A signal of frustration or strong displeasure." },
  fear: { description: "A signal of worry, concern or apprehension." },
  surprised: { description: "A signal of surprise or unexpected reaction." }
};

document.getElementById("year").textContent = new Date().getFullYear();

function updateCount() {
  charCount.textContent = `${textInput.value.length} / 2000`;
}
textInput.addEventListener("input", updateCount);

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    textInput.value = chip.dataset.text || "";
    updateCount();
    textInput.focus();
    errorMessage.textContent = "";
  });
});

function setLoading(isLoading) {
  analyseBtn.disabled = isLoading;
  analyseBtn.classList.toggle("loading", isLoading);
  analyseBtn.querySelector(".button-label").textContent = isLoading ? "Reading the signal…" : "Analyse emotion";
}

function resetResult() {
  resultContent.classList.add("hidden");
  emptyState.classList.remove("hidden");
}

function showError(message) {
  errorMessage.textContent = message;
}

function renderResult(data) {
  const emotion = String(data.predicted_emotion || "").toLowerCase();
  const emoji = data.emoji || "✳";
  const confidence = Number(data.confidence);

  if (!emotion || !Number.isFinite(confidence) || !data.all_probabilities) {
    throw new Error("The API returned an unexpected response. Check your backend response schema.");
  }

  document.getElementById("emotionEmoji").textContent = emoji;
  document.getElementById("emotionName").textContent = emotion;
  document.getElementById("emotionDescription").textContent =
    emotionDetails[emotion]?.description || "The strongest emotional signal detected.";
  document.getElementById("confidenceValue").textContent = `${(confidence * 100).toFixed(1)}%`;
  document.getElementById("confidenceBar").style.width = `${Math.max(0, Math.min(100, confidence * 100))}%`;

  const list = document.getElementById("probabilityList");
  list.innerHTML = "";
  const entries = Object.entries(data.all_probabilities)
    .sort((a, b) => Number(b[1]) - Number(a[1]));

  entries.forEach(([label, rawValue], index) => {
    const value = Math.max(0, Math.min(1, Number(rawValue) || 0));
    const row = document.createElement("div");
    row.className = "prob-row";
    row.style.animationDelay = `${index * 70}ms`;

    const name = document.createElement("span");
    name.className = "prob-name";
    name.textContent = label;

    const track = document.createElement("div");
    track.className = "prob-track";
    const fill = document.createElement("div");
    fill.className = "prob-fill";
    fill.style.width = `${value * 100}%`;
    track.appendChild(fill);

    const percent = document.createElement("span");
    percent.className = "prob-value";
    percent.textContent = `${(value * 100).toFixed(1)}%`;

    row.append(name, track, percent);
    list.appendChild(row);
  });

  emptyState.classList.add("hidden");
  resultContent.classList.remove("hidden");
}

async function analyseText() {
  const text = textInput.value.trim();
  errorMessage.textContent = "";

  if (!text) {
    showError("Add a sentence first, or choose one of the starters.");
    textInput.focus();
    return;
  }
  if (text.length > 2000) {
    showError("Please keep your text under 2,000 characters.");
    return;
  }

  setLoading(true);
  try {
    const response = await fetch("/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    let payload;
    try { payload = await response.json(); }
    catch { throw new Error("The server returned an unreadable response. Please try again."); }

    if (!response.ok) {
      const detail = typeof payload.detail === "string" ? payload.detail : "The analysis request could not be completed.";
      throw new Error(detail);
    }

    renderResult(payload);
  } catch (error) {
    showError(error.message || "Could not connect to the API. Check that the server is running.");
  } finally {
    setLoading(false);
  }
}

analyseBtn.addEventListener("click", analyseText);
textInput.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") analyseText();
});
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  updateCount();
  errorMessage.textContent = "";
  resetResult();
  textInput.focus();
});
againBtn.addEventListener("click", () => {
  textInput.focus();
  textInput.scrollIntoView({ behavior: "smooth", block: "center" });
});

updateCount();
