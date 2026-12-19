"use client";

import { useEffect } from "react";

const MENU_ID = "adpinz-profile-menu";

function chevronControl(root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>("header button, header a")).filter((node) =>
    Array.from(node.querySelectorAll(".material-symbols-outlined")).some((icon) => icon.textContent?.trim() === "keyboard_arrow_down")
  );
}

function customerControl() {
  return document.querySelector<HTMLElement>('header a[href="/account"], header a[href="/profile"], header a[href="/login"], header a[href="/onboarding/role"]');
}

function closeMenu() {
  document.getElementById(MENU_ID)?.remove();
  document.querySelectorAll<HTMLElement>("[data-profile-menu='open']").forEach((node) => {
    node.removeAttribute("data-profile-menu");
    node.setAttribute("aria-expanded", "false");
  });
}

async function logout() {
  const response = await fetch("/api/session/logout", { method: "POST" });
  const payload = (await response.json().catch(() => ({}))) as { href?: string };
  window.location.href = payload.href || "/login";
}

function openMenu(trigger: HTMLElement, items: { label: string; href?: string; logout?: boolean }[]) {
  closeMenu();
  const host = trigger.parentElement;
  if (host) host.style.position = "relative";
  trigger.setAttribute("aria-haspopup", "menu");
  trigger.setAttribute("aria-expanded", "true");
  trigger.setAttribute("data-profile-menu", "open");

  const menu = document.createElement("div");
  menu.id = MENU_ID;
  menu.setAttribute("role", "menu");
  menu.className = "absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-border bg-surface py-1 shadow-md";

  items.forEach((item) => {
    if (item.logout) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "menuitem");
      button.className = "flex w-full items-center gap-2 px-3 py-2 text-left font-label text-label-md text-on-surface hover:bg-surface-subtle";
      button.innerHTML = '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span><span>Logout</span>';
      button.addEventListener("click", () => {
        void logout();
      });
      menu.appendChild(button);
      return;
    }
    const link = document.createElement("a");
    link.href = item.href || "/account";
    link.setAttribute("role", "menuitem");
    link.className = "flex items-center gap-2 px-3 py-2 font-label text-label-md text-on-surface hover:bg-surface-subtle";
    link.textContent = item.label;
    menu.appendChild(link);
  });

  (host || trigger).appendChild(menu);
}

export function ProfileMenu() {
  useEffect(() => {
    let signedIn = false;
    let customer = false;

    const itemsFor = () => {
      const host = window.location.hostname;
      if (host.startsWith("provider.")) {
        return [
          { label: "Business Profile", href: "/provider/business-profile" },
          { label: "Logout", logout: true },
        ];
      }
      if (host.startsWith("admin.")) {
        return [
          { label: "Settings", href: "/admin/settings" },
          { label: "Logout", logout: true },
        ];
      }
      return [
        { label: "Account", href: "/account" },
        { label: "Logout", logout: true },
      ];
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(`#${MENU_ID}`)) return;
      const trigger = target?.closest<HTMLElement>("header button, header a");
      const chevrons = chevronControl(document);
      const account = customer ? customerControl() : null;
      const matched = trigger && (chevrons.includes(trigger) || trigger === account);
      if (!matched || !trigger) {
        closeMenu();
        return;
      }
      if (!signedIn && !chevrons.includes(trigger)) return;
      event.preventDefault();
      event.stopPropagation();
      if (trigger.getAttribute("data-profile-menu") === "open") closeMenu();
      else openMenu(trigger, itemsFor());
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    void fetch("/api/auth/session")
      .then((response) => response.json())
      .then((session: { user?: { email?: string } } | null) => {
        signedIn = Boolean(session?.user?.email);
        customer = signedIn && !window.location.hostname.startsWith("provider.") && !window.location.hostname.startsWith("admin.");
      })
      .catch(() => {
        signedIn = false;
      });

    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      closeMenu();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
