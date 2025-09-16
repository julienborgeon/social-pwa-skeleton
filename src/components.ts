const placeholderImg = (w = 600, h = 600) => `https://picsum.photos/seed/${w}${h}/${w}/${h}`;

export function HomeView() {
  return `
    <section class="space-y-6 h-full content-center">

      <div class="rounded-full mx-auto block max-w-xs">
        <img class="w-full h-auto aspect-square object-cover" src="/icons/logo.svg" alt="Branding" width="320" height="320" loading="eager" fetchpriority="high" />
      </div>

      <div class="flex items-center justify-center">
        <button id="btn-install-home"
          class="inline-flex items-center gap-2 cursor-pointer rounded-full bg-zinc-900 text-white px-10 py-3 font-medium hover:opacity-90 focus:outline-none focus-visible:ring-2 ring-zinc-400">
          <svg class="size-5" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
            <path d="M7 11l5 5l5 -5" />
            <path d="M12 4l0 12" />
          </svg>
          Installer l'app
        </button>
      </div>
    </section>
  `;
}

export function FeedSkeleton() {
  return `
  <section aria-label="Feed" class="space-y-4">
  ${Array.from({ length: 6 }).map(() => `
    <article class="rounded-2xl border border-zinc-200  bg-white ">
      <header class="flex items-center gap-3 px-3 py-2">
        <span class="skeleton size-8 rounded-full"></span>
        <div class="flex-1">
          <div class="skeleton h-3 w-32 rounded"></div>
          <div class="skeleton mt-1 h-2 w-24 rounded"></div>
        </div>
      </header>
      <div class="aspect-square w-full skeleton"></div>
      <div class="p-3 space-y-2">
          <div class="skeleton h-3 w-5/6 rounded"></div>
          <div class="skeleton h-3 w-3/6 rounded"></div>
      </div>
    </article>
  `).join("")}
  </section>`;
}

export function FeedReal() {
  const posts = Array.from({ length: 12 }).map((_, i) => ({
    id: String(i + 1),
    user: `Utilisateur ${i + 1}`,
    avatar: placeholderImg(64, 64),
    image: placeholderImg(800, 800),
    caption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at justo nec leo condimentum aliquam posuere ut nulla.",
  }));

  return `
    <section aria-label="Feed" class="space-y-4">
      ${posts.map(p => {
    const ddId = `dd-${p.id}`;
    return `
          <article class="rounded-2xl border border-zinc-200  bg-white ">
            <header class="flex items-center justify-between gap-3 px-4 py-3">
              <div class="flex items-center gap-3 ">
                <span class="inline-block size-9.5 bg-gray-100 rounded-full overflow-hidden">
                  <svg class="size-full text-gray-300" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.62854" y="0.359985" width="15" height="15" rx="7.5" fill="white"></rect>
                    <path d="M8.12421 7.20374C9.21151 7.20374 10.093 6.32229 10.093 5.23499C10.093 4.14767 9.21151 3.26624 8.12421 3.26624C7.0369 3.26624 6.15546 4.14767 6.15546 5.23499C6.15546 6.32229 7.0369 7.20374 8.12421 7.20374Z" fill="currentColor"></path>
                    <path d="M11.818 10.5975C10.2992 12.6412 7.42106 13.0631 5.37731 11.5537C5.01171 11.2818 4.69296 10.9631 4.42107 10.5975C4.28982 10.4006 4.27107 10.1475 4.37419 9.94123L4.51482 9.65059C4.84296 8.95684 5.53671 8.51624 6.30546 8.51624H9.95231C10.7023 8.51624 11.3867 8.94749 11.7242 9.62249L11.8742 9.93184C11.968 10.1475 11.9586 10.4006 11.818 10.5975Z" fill="currentColor"></path>
                  </svg>
                </span>
                <div class="flex-1">
                  <a class="font-medium" href="#/profile">${p.user}</a>
                  <p class="text-xs text-zinc-500">Il y a quelques minutes</p>
                </div>
              </div>
              <div class="hs-dropdown relative inline-flex">
                <button id="${ddId}" type="button" class="hs-dropdown-toggle cursor-pointer flex justify-center items-center size-9 text-sm font-semibold rounded-lg bg-white text-gray-800 hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none" aria-haspopup="menu" aria-expanded="false" aria-label="Dropdown">
                  <svg class="flex-none size-4 text-gray-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </button>
                <div class="hs-dropdown-menu transition-[opacity,margin] border border-gray-100 duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-30 bg-white shadow-md rounded-lg mt-2" role="menu" aria-orientation="vertical" aria-labelledby="${ddId}">
                  <div class="p-1 space-y-0.5">
                    <a class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100" href="#">
                      Truc
                    </a>
                    <a class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100" href="#">
                      Bidule
                    </a>
                    <a class="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100" href="#">
                      Machin
                    </a>
                  </div>
                </div>
              </div>
            </header>
            <a href="#/post/${p.id}" class="block focus:outline-none focus-visible:ring-2 ring-sky-500">
              <img src="${p.image}" alt="Photo du post #${p.id}" class="w-full aspect-square object-cover" loading="lazy" />
            </a>
            <div class="p-4 space-y-2">
              <p class="leading-tight"><span class="font-semibold pr-2">${p.user}</span> <span class="font-normal text-sm text-zinc-500">${p.caption}</span></p>
            </div>
          </article>
        `;
  }).join("")}
    </section>`;
}

export function SearchSkeleton() {
  return `
    <section aria-label="Search (loading)" class="space-y-4">
      <div class="skeleton h-10 w-full rounded-xl"></div>
      <div class="grid grid-cols-3 gap-1">
        ${Array.from({ length: 15 })
      .map(() => `<div class="skeleton aspect-square w-full rounded-md"></div>`)
      .join("")}
      </div>
    </section>
  `;
}

export function SearchView() {
  return `
    <section class="space-y-4">
      <input type="search" class="mb-6 w-full rounded-xl border border-zinc-300 bg-transparent px-3 py-2" placeholder="Rechercher" />
      <div class="grid grid-cols-3 gap-1.5">
        ${Array.from({ length: 15 }).map((_, i) => `
        <a href="#/post/${i + 1}" class="block">
          <img src="${placeholderImg(400, 400)}" alt="Result ${i + 1}" class="aspect-square w-full object-cover rounded-lg" loading="lazy" />
        </a>`).join("")}
      </div>
    </section>`;
}

export function ProfileSkeleton() {
  return `
    <section aria-label="Profile (loading)" class="space-y-4">
      <header class="flex items-center gap-4">
        <div class="skeleton size-16 rounded-full"></div>
        <div class="flex-1 space-y-2">
          <div class="skeleton h-4 w-40 rounded"></div>
          <div class="skeleton h-3 w-28 rounded"></div>
        </div>
      </header>
      <div class="grid grid-cols-3 gap-1">
        ${Array.from({ length: 12 })
      .map(() => `<div class="skeleton aspect-square w-full rounded-md"></div>`)
      .join("")}
      </div>
    </section>
  `;
}

export function ProfileView() {
  return `
  <section class="space-y-4">
    <header class="flex items-center gap-4 mb-6">
      <span class="inline-block size-15.5 bg-gray-100 rounded-full overflow-hidden">
        <svg class="size-full text-gray-300" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0.62854" y="0.359985" width="15" height="15" rx="7.5" fill="white"></rect>
          <path d="M8.12421 7.20374C9.21151 7.20374 10.093 6.32229 10.093 5.23499C10.093 4.14767 9.21151 3.26624 8.12421 3.26624C7.0369 3.26624 6.15546 4.14767 6.15546 5.23499C6.15546 6.32229 7.0369 7.20374 8.12421 7.20374Z" fill="currentColor"></path>
          <path d="M11.818 10.5975C10.2992 12.6412 7.42106 13.0631 5.37731 11.5537C5.01171 11.2818 4.69296 10.9631 4.42107 10.5975C4.28982 10.4006 4.27107 10.1475 4.37419 9.94123L4.51482 9.65059C4.84296 8.95684 5.53671 8.51624 6.30546 8.51624H9.95231C10.7023 8.51624 11.3867 8.94749 11.7242 9.62249L11.8742 9.93184C11.968 10.1475 11.9586 10.4006 11.818 10.5975Z" fill="currentColor"></path>
        </svg>
      </span>
      <div>
        <h2 class="text-lg font-semibold">@Utilisateur</h2>
        <p class="text-sm text-zinc-500">Développeur web · Nancy</p>
      </div>
    </header>
    <div class="grid grid-cols-3 gap-1.5">
      ${Array.from({ length: 12 }).map((_, i) => `
        <a href="#/post/${i + 1}" class="block">
          <img src="${placeholderImg(400, 400)}" alt="Post ${i + 1}" class="aspect-square w-full object-cover rounded-lg" loading="lazy" />
        </a>
      `).join("")}
    </div>
  </section>`;
}

export function PostDetailSkeleton() {
  return `
    <article aria-label="Post (loading)" class="space-y-3">
      <div class="skeleton w-full aspect-square rounded-xl"></div>
      <div class="skeleton h-4 w-48 rounded"></div>
    </article>
  `;
}

export function PostDetail(id: string) {
  return `
    <article class="space-y-3">
      <img src="${placeholderImg(1024, 1024)}" alt="Post ${id}" class="w-full aspect-square object-cover rounded-xl" />
        <p class="text-sm text-zinc-600 font-bold">Post #${id}</p>
    </article>
  `;
}