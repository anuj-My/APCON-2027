export function enableGuide() {
  const root = document.querySelector<HTMLElement>(".guide")!;
  const controller = new AbortController();
  const { signal } = controller;
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>("#contents a"));
  const sections = links.map(link => root.querySelector<HTMLElement>(link.hash)!);
  let current = -1;

  function trackSection() {
    const threshold = Math.min(180, window.innerHeight * 0.25);
    let active = 0;
    for (const [index, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= threshold) active = index;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      active = sections.length - 1;
    }
    if (active === current) return;
    links[current]?.removeAttribute("aria-current");
    links[active].setAttribute("aria-current", "location");
    current = active;
  }

  const size = root.querySelector("#layout-size")!;
  const toggle = root.querySelector<HTMLInputElement>("#show-grid")!;
  const close = root.querySelector<HTMLButtonElement>(".close-grid")!;
  function hideGrid() {
    if (document.activeElement === close) toggle.focus({ preventScroll: true });
    toggle.checked = false;
  }
  close.addEventListener("click", hideGrid, { signal });
  document.addEventListener("keydown", event => {
    if (toggle.checked && event.key === "Escape") hideGrid();
  }, { signal });

  function measure() {
    const grid = getComputedStyle(root.querySelector(".column-demo")!);
    const columns = grid.getPropertyValue("--columns").trim();
    size.textContent = `${root.clientWidth} px · ${columns} columns · ${grid.columnGap} gap`;
    trackSection();
  }
  const observer = new ResizeObserver(measure);
  observer.observe(root);
  window.addEventListener("resize", measure, { signal });
  window.addEventListener("scroll", trackSection, { passive: true, signal });
  measure();

  const status = root.querySelector("#copy-status")!;
  let resetCopy: number | undefined;
  for (const swatch of root.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
    swatch.addEventListener("click", async () => {
      const code = swatch.dataset.copy!;
      try {
        await navigator.clipboard.writeText(code);
        status.textContent = `Copied ${code}`;
        swatch.dataset.feedback = "Copied";
      } catch {
        const selection = window.getSelection();
        selection?.selectAllChildren(swatch.querySelector("code")!);
        status.textContent = `Copy the selected code manually · ${code}`;
        swatch.dataset.feedback = "Selected";
      }
      clearTimeout(resetCopy);
      root.querySelectorAll<HTMLElement>("[data-feedback]").forEach(item => {
        if (item !== swatch) delete item.dataset.feedback;
      });
      resetCopy = window.setTimeout(() => {
        delete swatch.dataset.feedback;
        status.textContent = "Select a swatch to copy its hex code.";
      }, 2400);
    }, { signal });
  }

  const form = root.querySelector<HTMLFormElement>(".sample-form")!;
  const result = form.querySelector<HTMLElement>("#form-result")!;
  const message = form.querySelector("textarea")!;
  const counter = form.querySelector("#message-count")!;
  const fields = Array.from(form.querySelectorAll<HTMLInputElement>("input[required]"));

  function markError(field: HTMLInputElement, invalid: boolean) {
    field.setAttribute("aria-invalid", String(invalid));
    form.querySelector<HTMLElement>(`#${field.id}-error`)!.hidden = !invalid;
  }

  form.addEventListener("input", event => {
    result.textContent = "";
    const field = event.target;
    if (field instanceof HTMLInputElement && field.validity.valid && field.value.trim()) {
      if (field.required) markError(field, false);
    }
    counter.textContent = `${message.value.length} / ${message.maxLength} characters`;
  }, { signal });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const invalid = fields.filter(field => !field.validity.valid || !field.value.trim());
    fields.forEach(field => markError(field, invalid.includes(field)));
    result.className = invalid.length ? "wide error" : "wide success";
    result.textContent = invalid.length ? "Check the highlighted fields." : "All required fields are complete.";
    invalid[0]?.focus();
  }, { signal });

  form.addEventListener("reset", () => {
    fields.forEach(field => markError(field, false));
    result.textContent = "";
    counter.textContent = `0 / ${message.maxLength} characters`;
  }, { signal });

  const demos = Array.from(root.querySelectorAll<HTMLElement>(".reveal-demo"));
  root.querySelector("#replay")?.addEventListener("click", () => {
    demos.forEach(demo => demo.classList.remove("is-in"));
    void root.offsetWidth;
    requestAnimationFrame(() => demos.forEach(demo => demo.classList.add("is-in")));
  }, { signal });

  return () => {
    controller.abort();
    observer.disconnect();
    clearTimeout(resetCopy);
  };
}
