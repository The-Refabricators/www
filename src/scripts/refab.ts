import { loadoutPayload } from "../data/refabricators";

/* ------------------------------------------------------------------ */
/* Native <dialog> details                                             */
/* ------------------------------------------------------------------ */

const root = document.documentElement;
const dialogs = Array.from(
  document.querySelectorAll<HTMLDialogElement>("dialog.rf-dialog"),
);
let lastTrigger: HTMLElement | null = null;

function openDialog(dlg: HTMLDialogElement) {
  if (typeof dlg.showModal === "function") {
    if (!dlg.open) dlg.showModal();
  } else {
    dlg.setAttribute("open", "");
  }
  root.classList.add("rf-modal-open");
  const body = dlg.querySelector<HTMLElement>(".rf-dialog__body");
  if (body) body.scrollTop = 0;
}

function closeDialog(dlg: HTMLDialogElement) {
  if (typeof dlg.close === "function" && dlg.open) dlg.close();
  else if (dlg.open) {
    dlg.removeAttribute("open");
    onDialogClosed(dlg);
  }
}

function onDialogClosed(dlg: HTMLDialogElement) {
  dlg.dataset.returnFocus = "";
  if (!dialogs.some((d) => d.open)) root.classList.remove("rf-modal-open");
  if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
}

document
  .querySelectorAll<HTMLButtonElement>("[data-dialog-open]")
  .forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = document.getElementById(
        `dlg-${btn.dataset.dialogOpen}`,
      ) as HTMLDialogElement | null;
      if (!dlg) return;
      lastTrigger = btn;
      openDialog(dlg);
    });
  });

dialogs.forEach((dlg) => {
  dlg
    .querySelectorAll<HTMLButtonElement>("[data-dialog-close]")
    .forEach((btn) => {
      btn.addEventListener("click", () => closeDialog(dlg));
    });
  // Backdrop click: only close when the press both started and ended on the
  // backdrop itself, so a text-selection drag that ends outside the panel does
  // not dismiss the dialog.
  let downOnBackdrop = false;
  const isBackdropPoint = (event: MouseEvent) => {
    const panel = dlg.querySelector<HTMLElement>(".rf-dialog__panel");
    if (!panel) return event.target === dlg;
    const r = panel.getBoundingClientRect();
    return (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    );
  };
  dlg.addEventListener("pointerdown", (event) => {
    downOnBackdrop = event.target === dlg && isBackdropPoint(event);
  });
  dlg.addEventListener("click", (event) => {
    const fromBackdrop =
      downOnBackdrop && event.target === dlg && isBackdropPoint(event);
    downOnBackdrop = false;
    if (fromBackdrop) closeDialog(dlg);
  });
  dlg.addEventListener("pointercancel", () => {
    downOnBackdrop = false;
  });
  dlg.addEventListener("close", () => onDialogClosed(dlg));
  // Fallback for browsers where Escape only fires cancel on an open polyfilled dialog.
  dlg.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      dlg.open &&
      typeof dlg.showModal !== "function"
    ) {
      closeDialog(dlg);
    }
  });
});

/* ------------------------------------------------------------------ */
/* Loadout builder                                                     */
/* ------------------------------------------------------------------ */

const data = loadoutPayload();
type LoadoutMod = (typeof data.mods)[number];
const modById = new Map<string, LoadoutMod>(data.mods.map((m) => [m.id, m]));
const order = data.order as string[];

const inputs = Array.from(
  document.querySelectorAll<HTMLInputElement>("[data-mod-toggle]"),
);
// The checkboxes are rendered disabled so they stay inert without JavaScript;
// the builder script enables them once the manifest renderer is wired up.
inputs.forEach((input) => {
  input.disabled = false;
});
const itemsEl = document.querySelector<HTMLElement>("[data-items]");
const emptyEl = document.querySelector<HTMLElement>("[data-empty]");
const crateCountEl = document.querySelector<HTMLElement>("[data-crate-count]");
const slotCountEl = document.querySelector<HTMLElement>("[data-slot-count]");
const announcer = document.querySelector<HTMLElement>("[data-announcer]");
const presetBtns = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-preset]"),
);
const copyBtn = document.querySelector<HTMLButtonElement>("[data-copy]");
const copyLabel = document.querySelector<HTMLElement>("[data-copy-label]");
const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");

const selected = new Set<string>(
  inputs.filter((input) => input.checked).map((input) => input.value),
);

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function selectedInOrder() {
  return order.filter((id) => selected.has(id));
}

let announceTimer: number | undefined;
function announce(message: string) {
  if (!announcer) return;
  announcer.textContent = "";
  window.clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => {
    announcer.textContent = message;
  }, 40);
}

function renderLoadout() {
  const ids = selectedInOrder();

  inputs.forEach((input) => {
    input.checked = selected.has(input.value);
  });

  if (itemsEl) {
    itemsEl.innerHTML = ids
      .map((id, index) => {
        const mod = modById.get(id);
        if (!mod) return "";
        const name = escapeHtml(mod.name);
        return `<li class="rf-item" data-mod="${escapeHtml(mod.id)}">
          <span class="rf-item__idx" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <div class="rf-item__main">
            <div class="rf-item__title">
              <span class="rf-item__name">${name}</span>
              <span class="rf-version rf-version--sm">v${escapeHtml(mod.version)}</span>
            </div>
            <code class="rf-item__jar">${escapeHtml(mod.jar)}</code>
            <div class="rf-item__meta">
              <span class="rf-item__needs">${escapeHtml(mod.needs)}</span>
              <a class="rf-item__link" href="${escapeHtml(mod.releaseUrl)}" target="_blank" rel="noopener noreferrer">Release<svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false"><path d="M4.5 3.5H12.5V11.5M12 4L3.5 12.5" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg><span class="rf-sr"> of ${name} (opens in a new tab)</span></a>
            </div>
          </div>
        </li>`;
      })
      .join("");
    itemsEl.hidden = ids.length === 0;
  }

  if (emptyEl) emptyEl.hidden = ids.length !== 0;
  if (crateCountEl) {
    crateCountEl.textContent = `${ids.length} ${ids.length === 1 ? "item" : "items"}`;
  }
  if (slotCountEl) {
    slotCountEl.textContent = `${ids.length} / ${data.mods.length} slots`;
  }

  presetBtns.forEach((btn) => {
    const preset = data.presets.find((p) => p.id === btn.dataset.preset);
    const active =
      !!preset &&
      preset.ids.length === ids.length &&
      preset.ids.every((id) => selected.has(id));
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  if (copyBtn) {
    const empty = ids.length === 0;
    copyBtn.disabled = empty;
    copyBtn.setAttribute("aria-disabled", empty ? "true" : "false");
    if (empty) resetCopyButton();
  }
}

function resetCopyButton() {
  if (!copyBtn || !copyLabel) return;
  copyBtn.classList.remove("is-copied");
  copyLabel.textContent = "Copy install list";
  if (copyStatus) copyStatus.textContent = "";
}

function applySelection(next: Set<string>, message: string) {
  selected.clear();
  next.forEach((id) => selected.add(id));
  window.clearTimeout(copyTimer);
  resetCopyButton();
  renderLoadout();
  if (message) announce(message);
}

inputs.forEach((input) => {
  input.addEventListener("change", () => {
    const id = input.value;
    const mod = modById.get(id);
    if (!mod) return;
    const messages: string[] = [];

    if (input.checked) {
      const addedDeps: string[] = [];
      mod.dependsOn.forEach((depId) => {
        if (!selected.has(depId)) {
          selected.add(depId);
          const dep = modById.get(depId);
          if (dep) addedDeps.push(dep.name);
        }
      });
      selected.add(id);
      if (addedDeps.length > 0) {
        messages.push(
          `Added ${mod.name}. ${addedDeps.join(", ")} was added too because it is required.`,
        );
      } else {
        messages.push(`Added ${mod.name}.`);
      }
    } else {
      selected.delete(id);
      const removedDependents: string[] = [];
      data.mods.forEach((other) => {
        if (
          other.id !== id &&
          (other.dependsOn as string[]).includes(id) &&
          selected.has(other.id)
        ) {
          selected.delete(other.id);
          removedDependents.push(other.name);
        }
      });
      if (removedDependents.length > 0) {
        messages.push(
          `Removed ${mod.name} and ${removedDependents.length === 1 ? "1 port that needs it" : `${removedDependents.length} ports that need it`}: ${removedDependents.join(", ")}.`,
        );
      } else {
        messages.push(`Removed ${mod.name}.`);
      }
    }

    window.clearTimeout(copyTimer);
    resetCopyButton();
    renderLoadout();
    announce(messages.join(" "));

    // Focus stays on the checkbox that was toggled. If a dependency checkbox
    // was unchecked automatically, leave focus where the user put it.
    input.focus({ preventScroll: true });
  });
});

presetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = data.presets.find((p) => p.id === btn.dataset.preset);
    if (!preset) return;
    const next = new Set<string>(preset.ids);
    const count = selectedInOrderFor(next).length;
    applySelection(
      next,
      `Preset applied: ${preset.label}. ${count} ${count === 1 ? "port" : "ports"} in the crate.`,
    );
  });
});

function selectedInOrderFor(set: Set<string>) {
  return order.filter((id) => set.has(id));
}

/* ------------------------------------------------------------------ */
/* Copy install list                                                   */
/* ------------------------------------------------------------------ */

let copyTimer: number | undefined;

function buildInstallList() {
  const ids = selectedInOrder();
  const lines: string[] = [];
  lines.push("The Refabricators — Fabric 1.21.1 install list");
  lines.push("");
  lines.push("Base stack:");
  data.base.forEach((item) => {
    lines.push(`- ${item.label} ${item.value}`);
  });
  lines.push("");
  lines.push("Mods (dependencies first):");
  ids.forEach((id, index) => {
    const mod = modById.get(id);
    if (!mod) return;
    lines.push(`${index + 1}. ${mod.name} ${mod.version}`);
    lines.push(`   ${mod.jar}`);
    lines.push(`   ${mod.releaseUrl}`);
  });
  lines.push("");
  lines.push(
    "Outside these jars only Fabric API (and Create Refabricated for its add-ons) is needed; libraries are bundled. Quilt is not tested.",
  );
  return lines.join("\n");
}

async function copyText(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

if (copyBtn && copyLabel) {
  copyBtn.addEventListener("click", async () => {
    if (copyBtn.disabled) return;
    const ok = await copyText(buildInstallList());
    window.clearTimeout(copyTimer);
    copyBtn.classList.toggle("is-copied", ok);
    copyLabel.textContent = ok ? "Copied" : "Copy failed — try again";
    if (copyStatus) {
      copyStatus.textContent = ok
        ? "Install list copied to clipboard."
        : "Copy failed. Check clipboard permissions and try again.";
    }
    copyTimer = window.setTimeout(() => {
      resetCopyButton();
    }, 2400);
  });
}

/* ------------------------------------------------------------------ */
/* Wiring schematic highlight                                          */
/* ------------------------------------------------------------------ */

const wirePaths: Record<string, { wires: string[]; nodes: string[] }> = {
  // Add-ons light the path to Create and Create's feed into the Fabric base.
  cca: { wires: ["cca", "create"], nodes: ["cca", "create"] },
  snr: { wires: ["snr", "create"], nodes: ["snr", "create"] },
  // Create lights both add-on wires and the base feed.
  create: { wires: ["cca", "snr", "create"], nodes: ["create", "cca", "snr"] },
  if: { wires: ["if"], nodes: ["if"] },
  mek: { wires: ["mek"], nodes: ["mek"] },
};

document.querySelectorAll<HTMLElement>("[data-wire-stage]").forEach((stage) => {
  const nodes = Array.from(stage.querySelectorAll<HTMLElement>("[data-node]"));
  const wires = Array.from(stage.querySelectorAll<HTMLElement>("[data-wire]"));
  const labels = Array.from(
    stage.querySelectorAll<HTMLElement>(".rf-wire-label"),
  );

  let pinned: string | null = null;
  let hovered: string | null = null;

  const paint = (key: string | null) => {
    stage
      .querySelectorAll<HTMLElement>(".is-lit")
      .forEach((el) => el.classList.remove("is-lit"));
    if (!key) {
      stage.classList.remove("has-lit");
      return;
    }
    const path = wirePaths[key] || { wires: [key], nodes: [key] };
    stage.classList.add("has-lit");
    wires.forEach((el) => {
      el.classList.toggle("is-lit", path.wires.includes(el.dataset.wire || ""));
    });
    // Each label carries the single key of its own wire, so a path only lights
    // the labels of the wires it actually traces.
    labels.forEach((el) => {
      el.classList.toggle("is-lit", path.wires.includes(el.dataset.link || ""));
    });
    nodes.forEach((el) => {
      el.classList.toggle("is-lit", path.nodes.includes(el.dataset.node || ""));
    });
  };

  const update = () => {
    paint(hovered ?? pinned);
    nodes.forEach((node) => {
      const isPinned = pinned === node.dataset.node;
      node.classList.toggle("is-pinned", isPinned);
      node.setAttribute("aria-pressed", isPinned ? "true" : "false");
    });
  };

  const togglePin = (key: string) => {
    pinned = pinned === key ? null : key;
    update();
  };

  const clearPin = () => {
    if (pinned !== null) {
      pinned = null;
      update();
    }
  };

  nodes.forEach((node) => {
    const key = node.dataset.node || "";
    node.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      hovered = key;
      update();
    });
    node.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "touch") return;
      if (hovered === key) {
        hovered = null;
        update();
      }
    });
    node.addEventListener("focus", () => {
      hovered = key;
      update();
    });
    node.addEventListener("blur", () => {
      if (hovered === key) {
        hovered = null;
        update();
      }
    });
    node.addEventListener("click", () => togglePin(key));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        togglePin(key);
      } else if (event.key === "Escape") {
        clearPin();
      }
    });
  });

  // Clicking or tapping empty space clears a pinned highlight.
  stage.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    if (!target?.closest("[data-node]")) clearPin();
  });
  stage.addEventListener("keydown", (event) => {
    if (event.key === "Escape") clearPin();
  });
});

/* ------------------------------------------------------------------ */
/* Scroll spy for the header nav                                       */
/* ------------------------------------------------------------------ */

const navLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
);
const spySections = navLinks
  .map((link) => {
    const href = link.getAttribute("href") || "";
    return href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
  })
  .filter((el): el is HTMLElement => !!el);

if ("IntersectionObserver" in window && spySections.length > 0) {
  const visible = new Map<string, boolean>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visible.set(entry.target.id, entry.isIntersecting);
      });
      let activeId: string | null = null;
      for (const section of spySections) {
        if (visible.get(section.id)) {
          activeId = section.id;
          break;
        }
      }
      navLinks.forEach((link) => {
        const on =
          activeId !== null && link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", on);
        if (on) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
  );
  spySections.forEach((section) => observer.observe(section));
}

renderLoadout();
