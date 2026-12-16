<!-- SPDX-License-Identifier: MIT -->
<template>
  <div class="min-h-screen w-full flex flex-col bg-wnx-bg text-wnx-text">
    <AppNavbar />

    <!-- Boxed Hero -->
    <section class="wnx-hero-backdrop w-full border-b border-wnx-border">
      <div
        class="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
      >
        <!-- Left Copy Column -->
        <div data-reveal class="lg:col-span-7 min-w-0 flex flex-col items-start">
          <div class="flex flex-wrap items-center gap-2 mb-5">
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-wnx-accent/90 text-wnx-black"
            >
              <ReactIcon name="LuSparkles" class="w-3.5 h-3.5" />
              Free &amp; Open Source (MIT)
            </span>
          </div>

          <h1
            class="text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-bold tracking-tight leading-[1.15] text-wnx-text text-balance"
          >
            Decode any website’s
            <span
              class="text-wnx-primary underline decoration-wnx-accent decoration-4 underline-offset-4"
            >
              tech stack, fonts &amp; colors
            </span>
            in one click.
          </h1>

          <p class="text-sm sm:text-base lg:text-lg text-wnx-muted mt-5 leading-relaxed max-w-2xl">
            Stackspecula is a privacy-first Manifest V3 extension for
            <strong class="text-wnx-text font-bold">Chrome, Brave, Edge, and Firefox</strong>.
            Inspect frameworks, CMS platforms, HTTP headers, typography provenance, and perceptual
            CIELAB color palettes entirely on your device — never sending visited URLs anywhere.
          </p>

          <div
            class="mt-7 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3"
          >
            <a
              href="https://github.com/Ibrahist"
              target="_blank"
              rel="noopener noreferrer"
              class="px-6 py-3 rounded-full text-sm font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-md transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              <ReactIcon name="LuHeart" class="w-4 h-4 text-wnx-accent" />
              <span>Donate</span>
              <ReactIcon name="SiGithub" class="w-4 h-4" />
            </a>

            <NuxtLink
              to="/options"
              class="px-4 py-3 rounded-full text-sm font-bold text-wnx-muted hover:text-wnx-primary transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <ReactIcon name="LuSlidersHorizontal" class="w-4 h-4" />
              <span>Configure Options</span>
            </NuxtLink>
          </div>

          <!-- Key Metrics Strip -->
          <div
            class="mt-8 pt-6 border-t border-wnx-border/80 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
          >
            <div>
              <p class="text-2xl sm:text-3xl font-bold text-wnx-text font-mono-version">
                {{ totalTechnologies }}
              </p>
              <p class="text-xs font-semibold text-wnx-muted mt-0.5">Built-in Signatures</p>
            </div>
            <div>
              <p class="text-2xl sm:text-3xl font-bold text-wnx-text font-mono-version">
                {{ categoryList.length }}
              </p>
              <p class="text-xs font-semibold text-wnx-muted mt-0.5">Detection Categories</p>
            </div>
            <div>
              <p class="text-2xl sm:text-3xl font-bold text-wnx-primary font-mono-version">4</p>
              <p class="text-xs font-semibold text-wnx-muted mt-0.5">Browsers Supported</p>
            </div>
            <div>
              <p class="text-2xl sm:text-3xl font-bold text-emerald-600 font-mono-version">0</p>
              <p class="text-xs font-semibold text-wnx-muted mt-0.5">External Telemetry Calls</p>
            </div>
          </div>
        </div>

        <!-- Right Column: Interactive Live X-Ray Preview -->
        <div data-reveal data-reveal-delay="1" class="lg:col-span-5 min-w-0">
          <div
            class="rounded-3xl bg-white border border-wnx-border shadow-wnx-md overflow-hidden ring-1 ring-blue-600/5"
          >
            <!-- Mock Browser Chrome -->
            <div
              class="px-3 sm:px-4 py-3 bg-wnx-surface border-b border-wnx-border flex flex-wrap items-center justify-between gap-2"
            >
              <div class="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>

              <div
                class="flex flex-wrap items-center justify-center gap-1 bg-white border border-wnx-border rounded-full p-0.5 max-w-full"
              >
                <button
                  v-for="(preset, idx) in heroPresets"
                  :key="preset.domain"
                  type="button"
                  class="px-2.5 py-1 rounded-full text-[11px] font-bold font-mono-version transition-all"
                  :class="
                    activePresetIndex === idx
                      ? 'bg-wnx-primary text-white shadow-wnx-sm'
                      : 'text-wnx-muted hover:text-wnx-text'
                  "
                  @click="activePresetIndex = idx"
                >
                  {{ preset.domain }}
                </button>
              </div>

              <span
                class="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold bg-wnx-accent text-wnx-black font-mono-version shrink-0"
              >
                {{ activePreset.stack.length }} Detected
              </span>
            </div>

            <!-- Interactive Inspector Body -->
            <div class="p-4 sm:p-5 flex flex-col gap-4">
              <!-- Stack List -->
              <div class="space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-wnx-muted">
                    Detected Stack
                  </span>
                  <span
                    class="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1"
                  >
                    <ReactIcon name="LuZap" class="w-3 h-3" />
                    Scanned locally in {{ activePreset.scanMs }}ms
                  </span>
                </div>

                <div class="grid sm:grid-cols-2 gap-2">
                  <div
                    v-for="item in activePreset.stack"
                    :key="item.name"
                    class="rounded-2xl bg-wnx-surface border border-wnx-border/90 p-3 flex flex-col gap-2"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2 min-w-0">
                        <span
                          class="w-8 h-8 rounded-xl bg-white border border-wnx-border shadow-wnx-sm flex items-center justify-center shrink-0"
                        >
                          <ReactIcon :name="item.icon" :color="item.color" class="w-4 h-4" />
                        </span>
                        <div class="min-w-0">
                          <p class="text-xs font-bold text-wnx-text truncate">{{ item.name }}</p>
                          <p class="text-[10px] text-wnx-muted truncate">{{ item.category }}</p>
                        </div>
                      </div>
                      <span
                        class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-wnx-accent/90 text-wnx-black font-mono-version shrink-0"
                      >
                        {{ item.confidence }}%
                      </span>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-slate-200/80 overflow-hidden">
                      <div
                        class="h-full rounded-full transition-all duration-300"
                        :class="item.confidence >= 95 ? 'bg-wnx-primary' : 'bg-blue-400'"
                        :style="{ width: `${item.confidence}%` }"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <!-- Typography + Color Swatch Row -->
              <div class="grid sm:grid-cols-2 gap-3 pt-1">
                <!-- Font Provenance -->
                <div class="rounded-2xl bg-wnx-surface border border-wnx-border p-3.5">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-wnx-muted">
                      Primary Font
                    </span>
                    <span
                      class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-wnx-primary border border-blue-200/70"
                    >
                      {{ activePreset.fontSource }}
                    </span>
                  </div>
                  <p class="text-lg font-bold text-wnx-text leading-tight">
                    {{ activePreset.fontFamily }}
                  </p>
                  <p class="text-[11px] text-wnx-muted font-mono-version mt-1">
                    Weights {{ activePreset.fontWeights }}
                  </p>
                </div>

                <!-- CIELAB Color Swatches -->
                <div class="rounded-2xl bg-wnx-surface border border-wnx-border p-3.5">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-wnx-muted">
                      CIELAB Palette
                    </span>
                    <span
                      v-if="copiedHeroHex"
                      class="text-[10px] font-bold text-emerald-700 font-mono-version"
                    >
                      Copied {{ copiedHeroHex }}
                    </span>
                    <span v-else class="text-[10px] text-wnx-muted">Click to copy</span>
                  </div>
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    <button
                      v-for="hex in activePreset.colors"
                      :key="hex"
                      type="button"
                      class="group flex flex-col items-center gap-1 rounded-xl p-1 bg-white border border-wnx-border hover:border-wnx-primary transition-colors"
                      :title="`Copy ${hex}`"
                      @click="copyHeroColor(hex)"
                    >
                      <span
                        class="w-full h-6 rounded-lg border border-black/10"
                        :style="{ backgroundColor: hex }"
                      />
                      <span class="text-[9px] font-bold font-mono-version text-wnx-muted">
                        {{ hex }}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Browser Support Ribbon -->
    <div class="w-full bg-wnx-surface border-b border-wnx-border">
      <div
        class="w-full px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-wnx-muted"
      >
        <span class="font-bold text-wnx-text">Cross-Browser Manifest V3 Support</span>
        <div class="flex flex-wrap items-center gap-3 sm:gap-5">
          <span class="inline-flex items-center gap-1.5">
            <ReactIcon name="SiGooglechrome" color="#4285F4" class="w-3.5 h-3.5" />
            Chrome
          </span>
          <span class="inline-flex items-center gap-1.5">
            <ReactIcon name="SiBrave" color="#FB542B" class="w-3.5 h-3.5" />
            Brave
          </span>
          <span class="inline-flex items-center gap-1.5">
            <ReactIcon name="FaEdge" color="#0078D7" class="w-3.5 h-3.5" />
            Edge
          </span>
          <span class="inline-flex items-center gap-1.5">
            <ReactIcon name="SiFirefoxbrowser" color="#FF7139" class="w-3.5 h-3.5" />
            Firefox MV3
          </span>
        </div>
      </div>
    </div>

    <!-- Main Boxed Content Sections -->
    <main class="w-full flex-1 flex flex-col">
      <!-- Programming Languages & Tech Stacks Showcase (React Icons) -->
      <section
        id="languages-stacks"
        class="scroll-mt-28 w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-14 border-b border-wnx-border bg-white"
      >
        <div data-reveal class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span
              class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuTerminal" class="w-3.5 h-3.5" />
              Languages &amp; Tech Stacks
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight mt-2">
              Instant detection for every major language &amp; stack
            </h2>
          </div>
          <p class="text-sm text-wnx-muted max-w-md">
            Click any programming language or tech stack below to inspect its detection signals in
            the fingerprint explorer.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- All Programming Languages -->
          <div
            data-reveal
            class="min-w-0 rounded-3xl bg-wnx-surface border border-wnx-border p-4 sm:p-6 shadow-wnx-sm"
          >
            <div class="flex items-center justify-between gap-2 mb-4">
              <div class="flex items-center gap-2.5 min-w-0">
                <span
                  class="w-9 h-9 rounded-xl bg-blue-50 text-wnx-primary flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="LuTerminal" class="w-4 h-4" />
                </span>
                <div class="min-w-0">
                  <h3 class="text-base font-bold leading-tight truncate">Programming Languages</h3>
                  <p class="text-[11px] text-wnx-muted">
                    {{ programmingLanguages.length }} built-in language fingerprints
                  </p>
                </div>
              </div>
              <span
                class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-wnx-primary text-white font-mono-version shrink-0"
              >
                {{ programmingLanguages.length }}
              </span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              <button
                v-for="lang in programmingLanguages"
                :key="lang.name"
                type="button"
                class="group rounded-2xl bg-white border border-wnx-border px-2.5 sm:px-3 py-2.5 shadow-wnx-sm hover:border-wnx-primary hover:-translate-y-0.5 transition-all flex items-center gap-2 text-left min-w-0"
                @click="inspectTechnology(lang.name, 'programming-languages')"
              >
                <span
                  class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-wnx-surface border border-wnx-border/80 group-hover:bg-blue-50/70 transition-colors flex items-center justify-center shrink-0"
                >
                  <ReactIcon
                    :name="getTechnologyReactIcon(lang.name, lang.categories).icon"
                    :color="getTechnologyReactIcon(lang.name, lang.categories).color"
                    class="w-4 h-4 sm:w-5 sm:h-5"
                  />
                </span>
                <span class="text-xs font-bold text-wnx-text truncate">{{ lang.name }}</span>
              </button>
            </div>
          </div>

          <!-- All Tech Stacks -->
          <div
            data-reveal
            data-reveal-delay="1"
            class="min-w-0 rounded-3xl bg-wnx-surface border border-wnx-border p-4 sm:p-6 shadow-wnx-sm"
          >
            <div class="flex items-center justify-between gap-2 mb-4">
              <div class="flex items-center gap-2.5 min-w-0">
                <span
                  class="w-9 h-9 rounded-xl bg-wnx-accent text-wnx-black flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="LuLayers" class="w-4 h-4" />
                </span>
                <div class="min-w-0">
                  <h3 class="text-base font-bold leading-tight truncate">Tech Stacks</h3>
                  <p class="text-[11px] text-wnx-muted">
                    {{ techStacks.length }} full-stack architecture signatures
                  </p>
                </div>
              </div>
              <span
                class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-wnx-accent text-wnx-black font-mono-version shrink-0"
              >
                {{ techStacks.length }}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              <button
                v-for="stack in techStacks"
                :key="stack.name"
                type="button"
                class="group rounded-2xl bg-white border border-wnx-border px-3 py-2.5 shadow-wnx-sm hover:border-wnx-primary hover:-translate-y-0.5 transition-all flex items-center gap-2.5 text-left min-w-0"
                @click="inspectTechnology(stack.name, 'tech-stack')"
              >
                <span
                  class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-wnx-surface border border-wnx-border/80 group-hover:bg-amber-50/70 transition-colors flex items-center justify-center shrink-0"
                >
                  <ReactIcon
                    :name="getTechnologyReactIcon(stack.name, stack.categories).icon"
                    :color="getTechnologyReactIcon(stack.name, stack.categories).color"
                    class="w-4 h-4 sm:w-5 sm:h-5"
                  />
                </span>
                <span class="text-xs font-bold text-wnx-text truncate">{{ stack.name }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Bento Capabilities Showcase -->
      <section id="capabilities" class="scroll-mt-28 w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div data-reveal class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span
              class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuLayoutGrid" class="w-3.5 h-3.5" />
              Core Capabilities
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              Everything you need to audit a live website
            </h2>
          </div>
          <p class="text-sm text-wnx-muted max-w-md">
            Built from the ground up as a deterministic TypeScript engine with zero third-party
            tracking and instant visual reporting.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <!-- Bento Card 1: Multi-Signal Engine -->
          <article
            data-reveal
            class="lg:col-span-7 min-w-0 rounded-3xl bg-wnx-surface border border-wnx-border p-5 sm:p-7 shadow-wnx-sm flex flex-col justify-between gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span
                  class="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-wnx-primary border border-blue-200/80"
                >
                  Multi-Signal Engine
                </span>
                <ReactIcon name="LuCpu" class="w-5 h-5 text-wnx-primary" />
              </div>
              <h3 class="text-2xl font-bold mt-4">Deep 8-Layer Stack Detection</h3>
              <p class="text-sm text-wnx-muted mt-2 leading-relaxed max-w-xl">
                Combines passive HTTP response headers, cookie names, meta tags, loaded script URLs,
                DOM selectors, CSS custom properties, and main-world JavaScript globals with
                confidence weights, regex version extraction, and transitive
                <code class="font-mono-version text-wnx-text">implies</code> rules.
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              <span
                v-for="signal in signalLayers"
                :key="signal.label"
                class="px-3 py-1.5 rounded-xl bg-white border border-wnx-border text-xs font-bold text-wnx-text inline-flex items-center gap-1.5 shadow-wnx-sm"
              >
                <ReactIcon :name="signal.icon" class="w-3.5 h-3.5 text-wnx-primary" />
                {{ signal.label }}
              </span>
            </div>
          </article>

          <!-- Bento Card 2: Typography Provenance -->
          <article
            data-reveal
            data-reveal-delay="1"
            class="lg:col-span-5 min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm flex flex-col justify-between gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-accent text-wnx-black">
                  Typography
                </span>
                <ReactIcon name="LuType" class="w-5 h-5 text-wnx-text" />
              </div>
              <h3 class="text-2xl font-bold mt-4">Weighted Font Provenance</h3>
              <p class="text-sm text-wnx-muted mt-2 leading-relaxed">
                Samples computed styles across visible text nodes, weights families by rendered area
                and character count, and identifies Google Fonts, Adobe Fonts, self-hosted WOFF2, or
                system stacks.
              </p>
            </div>

            <div
              class="rounded-2xl bg-wnx-surface border border-wnx-border p-4 flex items-center justify-between gap-4"
            >
              <div>
                <p class="text-3xl font-bold tracking-tight text-wnx-text">Aa Bb</p>
                <p class="text-xs font-mono-version text-wnx-muted mt-1">
                  Circular Regular · 400–700
                </p>
              </div>
              <div class="flex flex-col items-end gap-1.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-wnx-primary text-white"
                >
                  Self-hosted WOFF2
                </span>
                <span class="text-[11px] font-mono-version text-wnx-muted">86% visible area</span>
              </div>
            </div>
          </article>

          <!-- Bento Card 3: CIELAB Colors -->
          <article
            data-reveal
            class="lg:col-span-5 min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm flex flex-col justify-between gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-accent text-wnx-black">
                  CIELAB Palette
                </span>
                <ReactIcon name="LuPalette" class="w-5 h-5 text-wnx-primary" />
              </div>
              <h3 class="text-2xl font-bold mt-4">Perceptual Color Extraction</h3>
              <p class="text-sm text-wnx-muted mt-2 leading-relaxed">
                Clusters visible backgrounds, text, borders, and CSS variables using CIELAB
                <code class="font-mono-version text-wnx-text">ΔE</code> distance, assigns suggested
                roles, and lets you copy values in HEX, RGB, or HSL.
              </p>
            </div>

            <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
              <div
                v-for="swatch in bentoPalette"
                :key="swatch.hex"
                class="rounded-2xl border border-wnx-border p-1.5 bg-wnx-surface text-center"
              >
                <div
                  class="w-full h-10 rounded-xl border border-black/10"
                  :style="{ backgroundColor: swatch.hex }"
                />
                <p class="text-[10px] font-bold font-mono-version mt-1.5 text-wnx-text">
                  {{ swatch.hex }}
                </p>
              </div>
            </div>
          </article>

          <!-- Bento Card 4: Privacy & Export -->
          <article
            data-reveal
            data-reveal-delay="1"
            class="lg:col-span-7 min-w-0 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 text-white p-5 sm:p-7 shadow-wnx-md flex flex-col justify-between gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span
                  class="px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-white border border-white/25"
                >
                  Privacy &amp; Portability
                </span>
                <ReactIcon name="LuLock" class="w-5 h-5 text-wnx-accent" />
              </div>
              <h3 class="text-2xl font-bold mt-4">Zero Telemetry. Instant Reports.</h3>
              <p class="text-sm text-blue-100 mt-2 leading-relaxed max-w-xl">
                Every font, icon, and fingerprint ships inside the extension bundle under strict
                Manifest V3 CSP (<code class="font-mono-version text-white">script-src 'self'</code
                >). Export any scan to JSON, CSV, or Markdown, or import custom JSON rules locally.
              </p>
            </div>

            <div class="grid sm:grid-cols-3 gap-3">
              <div class="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                <p class="text-xs font-bold text-wnx-accent">Strict MV3 CSP</p>
                <p class="text-xs text-blue-100 mt-1">Zero remote scripts or dynamic evaluation</p>
              </div>
              <div class="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                <p class="text-xs font-bold text-wnx-accent">JSON · CSV · MD</p>
                <p class="text-xs text-blue-100 mt-1">One-click export &amp; clipboard summary</p>
              </div>
              <div class="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                <p class="text-xs font-bold text-wnx-accent">Custom Rules</p>
                <p class="text-xs text-blue-100 mt-1">Add internal tech signatures locally</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- Boxed Interactive Fingerprint Explorer -->
      <section
        id="categories"
        class="scroll-mt-28 wnx-section-tint w-full border-y border-wnx-border px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
      >
        <div data-reveal class="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span
              class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuDatabase" class="w-3.5 h-3.5" />
              Fingerprint Database
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              {{ categoryList.length }} Detection Categories · {{ totalTechnologies }} Signatures
            </h2>
            <p class="text-sm text-wnx-muted mt-1.5">
              Filter by category or search across every built-in technology fingerprint.
            </p>
          </div>

          <div class="relative w-full sm:w-80">
            <ReactIcon
              name="LuSearch"
              class="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-wnx-muted pointer-events-none"
            />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search technologies (e.g. React, Stripe)..."
              aria-label="Filter fingerprint catalog"
              class="w-full pl-9 pr-4 py-2.5 rounded-full text-xs font-semibold bg-white border border-wnx-border text-wnx-text placeholder:text-wnx-muted shadow-wnx-sm"
            />
          </div>
        </div>

        <!-- Category Pills -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button
            v-for="cat in categoryList"
            :key="cat.category"
            type="button"
            class="px-3 py-1.5 rounded-full text-xs font-bold border transition-all inline-flex items-center gap-1.5"
            :class="
              selectedCategory === cat.category && !searchQuery
                ? 'bg-wnx-primary text-white border-wnx-primary shadow-wnx-sm'
                : 'bg-white text-wnx-text border-wnx-border hover:border-wnx-primary hover:text-wnx-primary'
            "
            @click="selectCategory(cat.category)"
          >
            <ReactIcon :name="getCategoryReactIcon(cat.category)" class="w-3.5 h-3.5" />
            <span>{{ formatCategoryLabel(cat.category) }}</span>
            <span
              class="px-1.5 py-0.5 rounded-full text-[10px] font-mono-version"
              :class="
                selectedCategory === cat.category && !searchQuery
                  ? 'bg-white/20 text-white'
                  : 'bg-wnx-surface text-wnx-muted'
              "
            >
              {{ cat.technologies.length }}
            </span>
          </button>
        </div>

        <!-- Results Grid -->
        <div
          v-if="filteredTechnologies.length > 0"
          class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5"
        >
          <div
            v-for="tech in filteredTechnologies"
            :key="`${tech.name}-${tech.website}`"
            class="rounded-2xl bg-white border border-wnx-border p-4 shadow-wnx-sm hover:border-wnx-primary/60 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <TechIconBadge :name="tech.name" :categories="tech.categories" />
                <div class="min-w-0">
                  <p class="text-sm font-bold text-wnx-text truncate">{{ tech.name }}</p>
                  <p class="text-[11px] text-wnx-primary truncate font-mono-version">
                    {{ tech.website.replace(/^https?:\/\//, '') }}
                  </p>
                </div>
              </div>
              <span
                v-if="tech.implies"
                class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-wnx-accent text-wnx-black shrink-0"
              >
                implies
              </span>
            </div>

            <div class="flex flex-wrap gap-1">
              <span
                v-for="sig in describeSignals(tech)"
                :key="sig"
                class="px-2 py-0.5 rounded-md text-[10px] font-semibold font-mono-version bg-wnx-surface border border-wnx-border text-wnx-muted"
              >
                {{ sig }}
              </span>
            </div>
          </div>
        </div>

        <div
          v-else
          class="rounded-3xl bg-white border border-wnx-border p-10 text-center text-sm text-wnx-muted"
        >
          No fingerprints matched "<strong class="text-wnx-text">{{ searchQuery }}</strong
          >".
        </div>
      </section>

      <!-- Architecture / How It Works -->
      <section id="architecture" class="scroll-mt-28 w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div data-reveal class="mb-10">
          <span
            class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
          >
            <ReactIcon name="LuNetwork" class="w-3.5 h-3.5" />
            How It Works
          </span>
          <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            Three local stages from page load to full stack breakdown
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <article
            v-for="(step, idx) in architectureSteps"
            :key="step.num"
            data-reveal
            :data-reveal-delay="idx"
            class="rounded-3xl bg-wnx-surface border border-wnx-border p-7 shadow-wnx-sm flex flex-col gap-4"
          >
            <div class="flex items-center justify-between">
              <span
                class="w-10 h-10 rounded-2xl bg-wnx-primary text-white font-bold font-mono-version text-sm flex items-center justify-center shadow-wnx-sm"
              >
                {{ step.num }}
              </span>
              <ReactIcon :name="step.icon" class="w-6 h-6 text-wnx-primary/80" />
            </div>
            <div>
              <h3 class="text-lg font-bold text-wnx-text">{{ step.title }}</h3>
              <p class="text-sm text-wnx-muted mt-2 leading-relaxed">{{ step.description }}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- Privacy & Permissions -->
      <section
        id="privacy"
        class="scroll-mt-28 w-full bg-wnx-surface border-y border-wnx-border px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div data-reveal class="lg:col-span-5 min-w-0">
            <span
              class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5" />
              Privacy &amp; Minimal Permissions
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              Auditable, least-privilege browser access
            </h2>
            <p class="text-sm text-wnx-muted mt-3 leading-relaxed">
              Stackspecula bundles all fonts, icons, and fingerprint databases directly inside the
              package and makes zero network calls by default. Optional same-origin deep probes
              (<code class="font-mono-version text-wnx-text">/robots.txt</code> and
              <code class="font-mono-version text-wnx-text">/wp-json</code> with
              <code class="font-mono-version text-wnx-text">credentials: 'omit'</code>) stay off
              unless explicitly enabled in Options.
            </p>

            <ul class="mt-6 space-y-2.5 text-sm font-semibold text-wnx-text">
              <li class="flex items-center gap-2.5">
                <ReactIcon name="LuCheck" class="w-4 h-4 text-emerald-600" />
                Cookie values are always discarded — only cookie names are matched
              </li>
              <li class="flex items-center gap-2.5">
                <ReactIcon name="LuCheck" class="w-4 h-4 text-emerald-600" />
                Automated CI blocks remote scripts, remote fonts, and dynamic code evaluation
              </li>
              <li class="flex items-center gap-2.5">
                <ReactIcon name="LuCheck" class="w-4 h-4 text-emerald-600" />
                Per-tab scan buffers live in ephemeral session storage only
              </li>
            </ul>
          </div>

          <div
            data-reveal
            data-reveal-delay="1"
            class="lg:col-span-7 min-w-0 rounded-3xl bg-white border border-wnx-border shadow-wnx-sm overflow-hidden"
          >
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-wnx-surface border-b border-wnx-border text-wnx-muted uppercase">
                    <th class="py-3.5 px-5 font-bold">Permission</th>
                    <th class="py-3.5 px-5 font-bold">Purpose</th>
                    <th class="py-3.5 px-5 font-bold">Scope</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-wnx-border">
                  <tr
                    v-for="perm in permissionsList"
                    :key="perm.name"
                    class="hover:bg-wnx-surface/60"
                  >
                    <td
                      class="py-3.5 px-5 font-mono-version font-bold text-wnx-primary whitespace-nowrap"
                    >
                      {{ perm.name }}
                    </td>
                    <td class="py-3.5 px-5 text-wnx-text">{{ perm.purpose }}</td>
                    <td class="py-3.5 px-5 text-wnx-muted whitespace-nowrap">{{ perm.scope }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- Cross-Browser Installation -->
      <section id="install" class="scroll-mt-28 w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div data-reveal class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span
              class="text-xs font-bold uppercase tracking-widest text-wnx-primary inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuBoxes" class="w-3.5 h-3.5" />
              Cross-Browser Setup
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              Download &amp; install in Chrome, Brave, Edge, or Firefox
            </h2>
            <p class="text-sm text-wnx-muted mt-1.5 max-w-2xl">
              Visit the GitHub
              <a
                href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="font-bold text-wnx-primary hover:underline"
              >
                Latest Release
              </a>
              page of the Stackspecula repository, download the archive for your browser, extract
              it, and load it using the steps below.
            </p>
          </div>
          <a
            href="https://github.com/Ibrahist/Stackspecula/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            class="px-5 py-2.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors inline-flex items-center gap-2 self-start md:self-auto shrink-0"
          >
            <ReactIcon name="SiGithub" class="w-4 h-4" />
            <span>Download Latest Release</span>
            <ReactIcon name="LuDownload" class="w-3.5 h-3.5" />
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- 1. Google Chrome Card -->
          <div
            data-reveal
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div class="flex items-center gap-2.5">
                <span
                  class="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="SiGooglechrome" color="#4285F4" class="w-5 h-5" />
                </span>
                <div>
                  <h3 class="text-lg font-bold">Google Chrome</h3>
                  <p class="text-xs text-wnx-muted">Chrome Manifest V3 release package</p>
                </div>
              </div>
              <a
                href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
              >
                <ReactIcon name="LuDownload" class="w-3.5 h-3.5 text-wnx-primary" />
                Latest Release
              </a>
            </div>

            <div
              class="rounded-2xl bg-wnx-surface border border-wnx-border px-4 py-3 font-mono-version text-xs text-wnx-text mb-4 break-all"
            >
              stackspecula-chrome-*.zip
            </div>

            <ol class="space-y-2.5 text-sm text-wnx-muted list-decimal list-inside">
              <li>
                Go to the
                <a
                  href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-bold text-wnx-primary hover:underline"
                >
                  GitHub Latest Release
                </a>
                page, download
                <code class="font-mono-version text-wnx-text">stackspecula-chrome-*.zip</code>, and
                extract it.
              </li>
              <li>
                Open <code class="font-mono-version text-wnx-primary">chrome://extensions</code> in
                the address bar.
              </li>
              <li>
                Toggle <strong class="text-wnx-text">Developer mode</strong> ON (top-right corner).
              </li>
              <li>
                Click <strong class="text-wnx-text">Load unpacked</strong>, select the extracted
                folder, and pin <strong class="text-wnx-text">Stackspecula</strong> from the
                toolbar.
              </li>
            </ol>
          </div>

          <!-- 2. Brave Browser Card -->
          <div
            data-reveal
            data-reveal-delay="1"
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div class="flex items-center gap-2.5">
                <span
                  class="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="SiBrave" color="#FB542B" class="w-5 h-5" />
                </span>
                <div>
                  <h3 class="text-lg font-bold">Brave Browser</h3>
                  <p class="text-xs text-wnx-muted">Runs the Chrome MV3 package natively</p>
                </div>
              </div>
              <a
                href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
              >
                <ReactIcon name="LuDownload" class="w-3.5 h-3.5 text-wnx-primary" />
                Latest Release
              </a>
            </div>

            <div
              class="rounded-2xl bg-wnx-surface border border-wnx-border px-4 py-3 font-mono-version text-xs text-wnx-text mb-4 break-all"
            >
              stackspecula-chrome-*.zip
            </div>

            <ol class="space-y-2.5 text-sm text-wnx-muted list-decimal list-inside">
              <li>
                Go to the
                <a
                  href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-bold text-wnx-primary hover:underline"
                >
                  GitHub Latest Release
                </a>
                page, download
                <code class="font-mono-version text-wnx-text">stackspecula-chrome-*.zip</code>, and
                extract it.
              </li>
              <li>
                Open <code class="font-mono-version text-wnx-primary">brave://extensions</code> in
                the address bar.
              </li>
              <li>
                Toggle <strong class="text-wnx-text">Developer mode</strong> ON (top-right corner).
              </li>
              <li>
                Click <strong class="text-wnx-text">Load unpacked</strong>, select the extracted
                folder, and pin <strong class="text-wnx-text">Stackspecula</strong> in Brave’s
                toolbar.
              </li>
            </ol>
          </div>

          <!-- 3. Microsoft Edge Card -->
          <div
            data-reveal
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div class="flex items-center gap-2.5">
                <span
                  class="w-10 h-10 rounded-2xl bg-sky-50 flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="FaEdge" color="#0078D7" class="w-5 h-5" />
                </span>
                <div>
                  <h3 class="text-lg font-bold">Microsoft Edge</h3>
                  <p class="text-xs text-wnx-muted">Edge Manifest V3 release package</p>
                </div>
              </div>
              <a
                href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
              >
                <ReactIcon name="LuDownload" class="w-3.5 h-3.5 text-wnx-primary" />
                Latest Release
              </a>
            </div>

            <div
              class="rounded-2xl bg-wnx-surface border border-wnx-border px-4 py-3 font-mono-version text-xs text-wnx-text mb-4 break-all"
            >
              stackspecula-edge-*.zip
            </div>

            <ol class="space-y-2.5 text-sm text-wnx-muted list-decimal list-inside">
              <li>
                Go to the
                <a
                  href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-bold text-wnx-primary hover:underline"
                >
                  GitHub Latest Release
                </a>
                page, download
                <code class="font-mono-version text-wnx-text">stackspecula-edge-*.zip</code>, and
                extract it.
              </li>
              <li>
                Open <code class="font-mono-version text-wnx-primary">edge://extensions</code> in
                the address bar.
              </li>
              <li>
                Toggle <strong class="text-wnx-text">Developer mode</strong> ON (left sidebar or top
                toggle).
              </li>
              <li>
                Click <strong class="text-wnx-text">Load unpacked</strong>, select the extracted
                folder, and pin <strong class="text-wnx-text">Stackspecula</strong> to the toolbar.
              </li>
            </ol>
          </div>

          <!-- 4. Mozilla Firefox Card -->
          <div
            data-reveal
            data-reveal-delay="1"
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-5 sm:p-7 shadow-wnx-sm"
          >
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div class="flex items-center gap-2.5">
                <span
                  class="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0"
                >
                  <ReactIcon name="SiFirefoxbrowser" color="#FF7139" class="w-5 h-5" />
                </span>
                <div>
                  <h3 class="text-lg font-bold">Mozilla Firefox (MV3)</h3>
                  <p class="text-xs text-wnx-muted">Gecko Manifest V3 release package</p>
                </div>
              </div>
              <a
                href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary text-wnx-text inline-flex items-center gap-1.5 transition-colors"
              >
                <ReactIcon name="LuDownload" class="w-3.5 h-3.5 text-wnx-primary" />
                Latest Release
              </a>
            </div>

            <div
              class="rounded-2xl bg-wnx-surface border border-wnx-border px-4 py-3 font-mono-version text-xs text-wnx-text mb-4 break-all"
            >
              stackspecula-firefox-*.zip
            </div>

            <ol class="space-y-2.5 text-sm text-wnx-muted list-decimal list-inside">
              <li>
                Go to the
                <a
                  href="https://github.com/Ibrahist/Stackspecula/releases/latest"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-bold text-wnx-primary hover:underline"
                >
                  GitHub Latest Release
                </a>
                page, download
                <code class="font-mono-version text-wnx-text">stackspecula-firefox-*.zip</code>, and
                extract the archive.
              </li>
              <li>
                Open
                <code class="font-mono-version text-wnx-primary break-all">
                  about:debugging#/runtime/this-firefox
                </code>
                .
              </li>
              <li>Click <strong class="text-wnx-text">Load Temporary Add-on...</strong></li>
              <li>
                Select <code class="font-mono-version text-wnx-text">manifest.json</code> inside the
                extracted folder.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import {
  CATEGORY_FINGERPRINT_FILES,
  type CategoryId,
  type TechnologyFingerprint,
} from '@stackspecula/fingerprints'
import { computed, ref } from 'vue'
import { useI18n } from '~/composables/useI18n'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { getCategoryReactIcon, getTechnologyReactIcon } from '~/src/utils/icons'
import type { ReactIconName } from '~/src/utils/reactIconsData'

const { t } = useI18n()
useScrollReveal()

interface HeroPreset {
  domain: string
  scanMs: number
  fontFamily: string
  fontWeights: string
  fontSource: string
  colors: string[]
  stack: Array<{
    name: string
    category: string
    confidence: number
    icon: ReactIconName
    color: string
  }>
}

const heroPresets: HeroPreset[] = [
  {
    domain: 'nuxt.com',
    scanMs: 14,
    fontFamily: 'Circular Regular',
    fontWeights: '400 · 600 · 700',
    fontSource: 'Self-hosted',
    colors: ['#2563EB', '#FACC15', '#0F172A', '#F8FAFC'],
    stack: [
      {
        name: 'Nuxt 3',
        category: 'JS Framework',
        confidence: 100,
        icon: 'SiNuxt',
        color: '#00DC82',
      },
      {
        name: 'Vue.js 3.5',
        category: 'UI Framework',
        confidence: 100,
        icon: 'SiVuedotjs',
        color: '#4FC08D',
      },
      {
        name: 'Tailwind CSS',
        category: 'CSS Framework',
        confidence: 98,
        icon: 'SiTailwindcss',
        color: '#06B6D4',
      },
      {
        name: 'Cloudflare',
        category: 'CDN & Edge',
        confidence: 96,
        icon: 'SiCloudflare',
        color: '#F38020',
      },
    ],
  },
  {
    domain: 'shopify.com',
    scanMs: 19,
    fontFamily: 'Inter',
    fontWeights: '400 · 500 · 700',
    fontSource: 'Self-hosted',
    colors: ['#16A34A', '#0F172A', '#E2E8F0', '#FFFFFF'],
    stack: [
      {
        name: 'Shopify',
        category: 'Ecommerce',
        confidence: 100,
        icon: 'SiShopify',
        color: '#7AB55C',
      },
      {
        name: 'React',
        category: 'JS Framework',
        confidence: 95,
        icon: 'SiReact',
        color: '#0EA5E9',
      },
      {
        name: 'Cloudflare',
        category: 'Reverse Proxy',
        confidence: 97,
        icon: 'SiCloudflare',
        color: '#F38020',
      },
      {
        name: 'HSTS',
        category: 'Security',
        confidence: 100,
        icon: 'LuShieldCheck',
        color: '#2563EB',
      },
    ],
  },
  {
    domain: 'stripe.com',
    scanMs: 16,
    fontFamily: 'Plus Jakarta',
    fontWeights: '500 · 600 · 700',
    fontSource: 'Google Fonts',
    colors: ['#4F46E5', '#0EA5E9', '#0F172A', '#F1F5F9'],
    stack: [
      {
        name: 'Stripe',
        category: 'Payments',
        confidence: 100,
        icon: 'SiStripe',
        color: '#635BFF',
      },
      {
        name: 'Next.js',
        category: 'JS Framework',
        confidence: 96,
        icon: 'SiNextdotjs',
        color: '#0F172A',
      },
      {
        name: 'Fastly',
        category: 'CDN',
        confidence: 94,
        icon: 'SiFastly',
        color: '#FF282D',
      },
      {
        name: 'CSP',
        category: 'Security',
        confidence: 100,
        icon: 'LuLock',
        color: '#2563EB',
      },
    ],
  },
]

const activePresetIndex = ref(0)
const activePreset = computed(() => heroPresets[activePresetIndex.value] ?? heroPresets[0]!)
const copiedHeroHex = ref('')

const categoryList = CATEGORY_FINGERPRINT_FILES
const selectedCategory = ref<CategoryId>('javascript-frameworks')
const searchQuery = ref('')

const programmingLanguages = computed(
  () => categoryList.find((file) => file.category === 'programming-languages')?.technologies ?? [],
)

const techStacks = computed(
  () => categoryList.find((file) => file.category === 'tech-stack')?.technologies ?? [],
)

const signalLayers: Array<{ label: string; icon: ReactIconName }> = [
  { label: 'HTTP Headers', icon: 'LuServer' },
  { label: 'Cookie Names', icon: 'LuCookie' },
  { label: 'Meta Tags', icon: 'LuTag' },
  { label: 'Script & XHR URLs', icon: 'LuGlobe' },
  { label: 'HTML & DOM', icon: 'LuCode' },
  { label: 'CSS Variables', icon: 'LuPalette' },
  { label: 'Main-World JS', icon: 'LuTerminal' },
  { label: 'Implies Graph', icon: 'LuNetwork' },
]

const bentoPalette = [
  { hex: '#2563EB' },
  { hex: '#60A5FA' },
  { hex: '#FACC15' },
  { hex: '#0F172A' },
  { hex: '#F8FAFC' },
]

const architectureSteps: Array<{
  num: string
  icon: ReactIconName
  title: string
  description: string
}> = [
  {
    num: '01',
    icon: 'LuRadio',
    title: 'Passive & On-Demand Capture',
    description:
      'Background service worker buffers response headers and cookie names locally while the content script inspects DOM, CSS, fonts, and main-world JS globals on demand.',
  },
  {
    num: '02',
    icon: 'LuCpu',
    title: 'Deterministic Local Scoring',
    description:
      'Signals run through the framework-agnostic TypeScript detector with confidence weights, regex version capture, and transitive implies/excludes resolution.',
  },
  {
    num: '03',
    icon: 'LuFileCode',
    title: 'Instant Breakdown & Export',
    description:
      'Review grouped technologies, font sources, and CIELAB swatches immediately — then export structured JSON, CSV, or Markdown reports in one click.',
  },
]

const permissionsList = [
  {
    name: 'activeTab',
    purpose: 'Inspect the current website only when you invoke Stackspecula',
    scope: 'User-initiated',
  },
  {
    name: 'scripting',
    purpose: 'Inject the content script and main-world global probe on demand',
    scope: 'Active tab only',
  },
  {
    name: 'storage',
    purpose: 'Persist local preferences and ephemeral per-tab scan buffers',
    scope: 'Local device',
  },
  {
    name: 'webRequest',
    purpose: 'Observe response headers and cookie names only (values discarded)',
    scope: 'Session storage',
  },
  {
    name: '<all_urls> (optional)',
    purpose: 'Opt-in host access for passive header capture on page load',
    scope: 'Disabled by default',
  },
]

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function selectCategory(catId: CategoryId): void {
  searchQuery.value = ''
  selectedCategory.value = catId
}

function inspectTechnology(name: string, category: CategoryId): void {
  selectedCategory.value = category
  searchQuery.value = name
  scrollToSection('categories')
}

async function copyHeroColor(hex: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(hex)
  } catch {
    // Ignore clipboard failure in restricted contexts
  }
  copiedHeroHex.value = hex
  window.setTimeout(() => {
    if (copiedHeroHex.value === hex) copiedHeroHex.value = ''
  }, 1500)
}

const totalTechnologies = computed(() =>
  categoryList.reduce((sum, file) => sum + file.technologies.length, 0),
)

const filteredTechnologies = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const pool = query
    ? categoryList.flatMap((file) => file.technologies)
    : (categoryList.find((file) => file.category === selectedCategory.value)?.technologies ?? [])

  if (!query) return pool
  return pool.filter(
    (tech) =>
      tech.name.toLowerCase().includes(query) ||
      tech.categories.some((c) => c.toLowerCase().includes(query)),
  )
})

function formatCategoryLabel(category: CategoryId): string {
  return t(`categories.${category}`)
}

function describeSignals(tech: TechnologyFingerprint): string[] {
  const signals: string[] = []
  if (tech.headers) signals.push('headers')
  if (tech.cookies) signals.push('cookies')
  if (tech.meta) signals.push('meta')
  if (tech.scripts) signals.push('scripts')
  if (tech.html) signals.push('html')
  if (tech.dom) signals.push('dom')
  if (tech.js) signals.push('js')
  if (tech.css) signals.push('css')
  if (tech.url) signals.push('url')
  return signals
}
</script>
