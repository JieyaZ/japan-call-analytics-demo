(() => {
  const controls = document.querySelector("#demo-controls");
  const screens = [...controls.querySelectorAll(".screen")];
  const progress = document.querySelector("#demo-progress");
  const status = document.querySelector("#demo-status");
  const stages = [...document.querySelectorAll(".stages li")];
  const model = document.querySelector("#example-model");
  const cards = document.querySelector("#result-cards");
  const template = document.querySelector("#result-card");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const examples = {
    a: [["0.821", "0.760–0.880"], ["0.374", "0.290–0.450"]],
    b: [["0.784", "0.710–0.850"], ["0.402", "0.320–0.490"]],
  };
  let timer;

  function renderResults() {
    const resultCards = examples[model.value].map(([probability, interval], index) => {
      const card = template.content.cloneNode(true);
      const number = index + 1;
      card.querySelector(".agent-avatar").textContent = `A${number}`;
      card.querySelector("h4").textContent = `Agent A0${number}`;
      const label = card.querySelector(".result-label");
      label.textContent = index === 0 ? "Best performance" : "Under Performance";
      label.classList.toggle("review", index === 1);
      card.querySelector(".probability").textContent = probability;
      card.querySelector(".interval").textContent = interval;
      return card;
    });
    cards.replaceChildren(...resultCards);
  }

  function showScreen(name) {
    window.clearTimeout(timer);
    const active = document.getElementById(`${name}-screen`);
    screens.forEach((screen) => { screen.hidden = screen !== active; });
    active.querySelector("h3").focus();
  }

  function showStage(index) {
    progress.value = index;
    stages.forEach((stage, position) => {
      stage.classList.toggle("complete", position < index);
      if (position === index) stage.setAttribute("aria-current", "step");
      else stage.removeAttribute("aria-current");
    });

    if (index === stages.length) {
      status.textContent = "Sample analysis complete.";
      timer = window.setTimeout(() => showScreen("results"), 450);
      return;
    }

    status.textContent = stages[index].textContent;
    timer = window.setTimeout(() => showStage(index + 1), 750);
  }

  document.querySelector("#run-demo").addEventListener("click", () => {
    model.value = "a";
    renderResults();
    if (reducedMotion.matches) {
      showScreen("results");
      return;
    }
    showScreen("status");
    showStage(0);
  });
  controls.querySelectorAll("[data-screen]").forEach((button) => {
    button.addEventListener("click", () => showScreen(button.dataset.screen));
  });
  model.addEventListener("change", renderResults);

  document.querySelectorAll(".walkthrough").forEach((clip) => {
    clip.addEventListener("toggle", () => {
      if (clip.open) {
        const image = clip.querySelector("template").content.firstElementChild.cloneNode();
        image.src = clip.dataset.image;
        clip.querySelector("figure").append(image);
      } else {
        clip.querySelector("img")?.remove();
      }
      clip.querySelector(".clip-action").textContent = clip.open ? "Hide animation" : "Show animation";
    });
  });

  renderResults();
  controls.hidden = false;
  document.querySelector("#demo-fallback").hidden = true;
})();
