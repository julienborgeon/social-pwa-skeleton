import "./styles.css";
import "preline/preline";
import { parseRoute } from "./router";
import {
  FeedSkeleton, FeedReal, SearchView, ProfileView, PostDetail,
  SearchSkeleton, ProfileSkeleton, PostDetailSkeleton,
  HomeView
} from "./components";

const view = document.getElementById("view")!;
const btnBack = document.getElementById("btn-back")! as HTMLButtonElement;
const btnInst = document.getElementById("hs-dropdown-custom-icon-trigger")! as HTMLButtonElement;
const SKELETON_DELAY = 400;

// Install prompt state
let deferredPrompt: any = null;
let installWired = false;

// Installation button on home view only
function wireInstallButtonHome() {
  if (installWired) return;
  const btnHome = document.getElementById("btn-install-home") as HTMLButtonElement | null;

  const handleClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(() => {
        deferredPrompt = null;
      });
    } else {
      alert("L'installation n'est pas disponible sur ce navigateur / appareil ou l'app est déjà installée.");
    }
  };

  btnHome?.addEventListener("click", handleClick);
  installWired = true;
}

// Router render with fake skeletons
async function render() {
  const route = parseRoute();

  if (route === "home") {
    view.innerHTML = HomeView();
    (window as any).HSStaticMethods?.autoInit?.();
    wireInstallButtonHome();

    // Hidden buttons on home view
    btnBack.classList.add("hidden");
    btnBack.setAttribute("aria-hidden", "true");
    btnInst.classList.add("hidden");
    btnInst.setAttribute("aria-hidden", "true");

  } else if (route === "feed") {
    view.innerHTML = FeedSkeleton();
    await new Promise(r => setTimeout(r, SKELETON_DELAY));
    view.innerHTML = FeedReal();
    (window as any).HSStaticMethods?.autoInit?.();

    btnBack.classList.remove("hidden");
    btnBack.removeAttribute("aria-hidden");
    btnInst.classList.remove("hidden");
    btnInst.removeAttribute("aria-hidden");

  } else if (route === "search") {
    view.innerHTML = SearchSkeleton();
    await new Promise(r => setTimeout(r, SKELETON_DELAY));
    view.innerHTML = SearchView();
    (window as any).HSStaticMethods?.autoInit?.();

    btnBack.classList.remove("hidden");
    btnBack.removeAttribute("aria-hidden");

  } else if (route === "profile") {
    view.innerHTML = ProfileSkeleton();
    await new Promise(r => setTimeout(r, SKELETON_DELAY));
    view.innerHTML = ProfileView();

    btnBack.classList.remove("hidden");
    btnBack.removeAttribute("aria-hidden");

  } else if (route.startsWith("post:")) {
    view.innerHTML = PostDetailSkeleton();
    await new Promise(r => setTimeout(r, SKELETON_DELAY));
    view.innerHTML = PostDetail(route.split(":")[1]!);

    btnBack.classList.remove("hidden");
    btnBack.removeAttribute("aria-hidden");
  }

  // Update aria-current on bottom nav
  document.querySelectorAll("nav a").forEach(a =>
    a.setAttribute("aria-current", a.getAttribute("href") === location.hash ? "page" : "false")
  );
}

window.addEventListener("hashchange", render);
window.addEventListener("load", render);

// Back button behavior
btnBack.addEventListener("click", () =>
  history.length > 1 ? history.back() : (location.hash = "#/home")
);

// PWA install events
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
});