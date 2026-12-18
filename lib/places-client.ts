type Suggestion = {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
};

type PlaceDetails = {
  city: string;
  area: string;
  address: string;
  pin: string;
};

export function bindPlacesAutocomplete(
  input: HTMLInputElement | null,
  onPick: (details: PlaceDetails, suggestion: Suggestion) => void,
  signal?: AbortSignal
) {
  if (!input) return;
  const host = input.parentElement;
  if (host && getComputedStyle(host).position === "static") host.style.position = "relative";
  let box = host?.querySelector<HTMLDivElement>("[data-adpinz-places]");
  if (!box && host) {
    box = document.createElement("div");
    box.dataset.adpinzPlaces = "1";
    box.className = "absolute left-0 right-0 top-full z-40 mt-1 hidden overflow-hidden rounded-lg border border-border bg-surface shadow-md";
    host.appendChild(box);
  }

  let timer = 0;
  const hide = () => {
    if (box) box.classList.add("hidden");
  };

  const render = (items: Suggestion[]) => {
    if (!box) return;
    if (!items.length) {
      hide();
      return;
    }
    box.innerHTML = items
      .map(
        (item) => `<button type="button" data-place="${item.placeId}" class="block w-full px-3 py-2 text-left hover:bg-surface-subtle">
          <span class="block font-label text-label-md text-on-surface">${item.mainText}</span>
          <span class="block font-body text-caption text-on-surface-muted">${item.secondaryText}</span>
        </button>`
      )
      .join("");
    box.classList.remove("hidden");
  };

  input.addEventListener(
    "input",
    () => {
      window.clearTimeout(timer);
      const query = input.value.trim();
      if (query.length < 2) {
        hide();
        return;
      }
      timer = window.setTimeout(async () => {
        const response = await fetch(`/api/places?q=${encodeURIComponent(query)}`);
        const payload = (await response.json()) as { suggestions?: Suggestion[] };
        render(payload.suggestions || []);
      }, 250);
    },
    { signal }
  );

  box?.addEventListener(
    "click",
    async (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-place]");
      if (!button) return;
      const placeId = button.dataset.place || "";
      const response = await fetch(`/api/places?placeId=${encodeURIComponent(placeId)}`);
      const details = (await response.json()) as PlaceDetails;
      const suggestion: Suggestion = {
        placeId,
        description: button.textContent || "",
        mainText: button.querySelector("span")?.textContent || "",
        secondaryText: "",
      };
      onPick(details, suggestion);
      hide();
    },
    { signal }
  );

  input.addEventListener("blur", () => window.setTimeout(hide, 150), { signal });
}
