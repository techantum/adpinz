export function markAdpinzHydrated() {
  document.documentElement.removeAttribute("data-adpinz-hydrating");
  window.dispatchEvent(new Event("adpinz:hydrated"));
}
