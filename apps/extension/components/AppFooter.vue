<!-- SPDX-License-Identifier: MIT -->
<template>
  <footer class="w-full border-t border-wnx-border bg-wnx-surface mt-auto">
    <div data-reveal class="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Brand & Developer Column -->
        <div class="lg:col-span-5 min-w-0 flex flex-col gap-4">
          <NuxtLink to="/" class="inline-flex items-center gap-2.5 group w-fit">
            <img src="/icons/logo.svg" alt="Stackspecula logo" width="32" height="32" />
            <span
              class="text-base font-bold tracking-tight text-wnx-text group-hover:text-wnx-primary transition-colors"
            >
              Stackspecula
            </span>
          </NuxtLink>

          <p class="text-xs text-wnx-muted leading-relaxed max-w-sm">
            Free &amp; open-source cross-browser website technology detector. Inspect tech stacks,
            fonts, and CIELAB color palettes locally with zero telemetry.
          </p>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="https://github.com/Ibrahist"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 rounded-full text-xs font-bold bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text shadow-wnx-sm transition-colors inline-flex items-center gap-2"
            >
              <ReactIcon name="SiGithub" class="w-4 h-4" />
              <span>Developer · @Ibrahist</span>
            </a>
          </div>
        </div>

        <!-- Quick Links Column -->
        <div class="lg:col-span-3 min-w-0">
          <h2 class="text-xs font-bold uppercase tracking-wider text-wnx-text mb-3.5">
            Quick Links
          </h2>
          <ul class="space-y-2 text-xs font-semibold text-wnx-muted">
            <li>
              <NuxtLink to="/" class="hover:text-wnx-primary transition-colors">Home</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/popup" class="hover:text-wnx-primary transition-colors">
                Popup Scanner
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/options" class="hover:text-wnx-primary transition-colors">
                Extension Options
              </NuxtLink>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Stackspecula"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-wnx-primary transition-colors"
              >
                GitHub Repository
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Stackspecula/releases"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-wnx-primary transition-colors"
              >
                Download Releases
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ibrahist/Stackspecula/issues"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-wnx-primary transition-colors"
              >
                Report an Issue
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact Column -->
        <div class="md:col-span-2 lg:col-span-4 min-w-0">
          <div class="rounded-3xl bg-white border border-wnx-border p-5 shadow-wnx-sm">
            <h2 class="text-xs font-bold uppercase tracking-wider text-wnx-text mb-3.5">Contact</h2>

            <div class="flex flex-col gap-2.5">
              <a
                href="mailto:ibrahistcg@gmail.com"
                class="group rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary px-3.5 py-2.5 transition-colors flex items-center gap-3 min-w-0"
              >
                <span
                  class="w-8 h-8 rounded-xl bg-blue-50 text-wnx-primary flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="LuMail" class="w-4 h-4" />
                </span>
                <span class="min-w-0">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-wnx-muted">
                    Email
                  </span>
                  <span
                    class="block text-xs font-bold text-wnx-text group-hover:text-wnx-primary font-mono-version truncate"
                  >
                    ibrahistcg@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="tel:+255759628298"
                class="group rounded-2xl bg-wnx-surface border border-wnx-border hover:border-wnx-primary px-3.5 py-2.5 transition-colors flex items-center gap-3 min-w-0"
              >
                <span
                  class="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="LuPhone" class="w-4 h-4" />
                </span>
                <span class="min-w-0">
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-wnx-muted">
                    Phone
                  </span>
                  <span
                    class="block text-xs font-bold text-wnx-text group-hover:text-wnx-primary font-mono-version truncate"
                  >
                    +255 759 628 298
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright Bar -->
      <div
        class="mt-8 pt-6 border-t border-wnx-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-wnx-muted text-center sm:text-left"
      >
        <p>Stackspecula · MIT License · Self-Hosted Fonts (SIL OFL 1.1) · 100% Local Analysis</p>
        <a
          href="https://github.com/Ibrahist"
          target="_blank"
          rel="noopener noreferrer"
          class="font-bold text-wnx-primary hover:underline inline-flex items-center gap-1.5"
        >
          <ReactIcon name="SiGithub" class="w-3.5 h-3.5" />
          <span>github.com/Ibrahist</span>
        </a>
      </div>
    </div>
  </footer>
</template>
