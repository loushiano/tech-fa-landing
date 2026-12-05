<template>
  <div
    class="factory-slider relative"
    role="region"
    aria-roledescription="carousel"
    aria-label="Your software factory"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
    @focusin="hovering = true"
    @focusout="hovering = false"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- Slides: stacked in one grid cell so the slider is as tall as its tallest slide -->
    <div class="grid rounded-3xl overflow-hidden shadow-xl border border-base-300">
      <div
        v-for="(slide, i) in slides"
        :key="slide.id"
        class="slide [grid-area:1/1] p-8 sm:p-12 lg:p-16 flex flex-col justify-center"
        :class="[themeClass(slide.theme), i === current ? 'is-active' : '']"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} of ${slides.length}`"
        :aria-hidden="i !== current"
        :inert="i !== current || undefined"
      >
        <!-- Statement -->
        <template v-if="slide.kind === 'statement'">
          <h3
            class="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight max-w-4xl"
          >
            <template v-for="(part, k) in slide.title" :key="k">
              <span :class="part.hl ? (slide.theme === 'dark' ? 'text-secondary-300' : 'text-primary') : ''">{{ part.text }}</span>
            </template>
          </h3>
          <p
            class="mt-6 text-lg sm:text-xl max-w-3xl"
            :class="slide.theme === 'dark' ? 'text-primary-100' : 'text-muted-foreground'"
          >
            {{ slide.body }}
          </p>
        </template>

        <template v-else>
          <h3 class="text-2xl sm:text-4xl font-bold leading-tight tracking-tight mb-8">
            {{ slide.title }}
          </h3>

          <!-- Problem list -->
          <div v-if="slide.kind === 'list'" class="grid md:grid-cols-2 gap-8 items-start">
            <p class="text-lg text-muted-foreground leading-relaxed">{{ slide.body }}</p>
            <ul class="divide-y divide-base-300 border-t border-base-300">
              <li v-for="item in slide.items" :key="item.k" class="py-4 flex flex-col sm:flex-row sm:gap-6">
                <span class="font-semibold text-foreground sm:w-44 flex-shrink-0">{{ item.k }}</span>
                <span class="text-muted-foreground">{{ item.v }}</span>
              </li>
            </ul>
          </div>

          <!-- Plain two-column list: name + one line -->
          <dl
            v-else-if="slide.kind === 'list2'"
            class="grid sm:grid-cols-2 gap-x-16 gap-y-5 sm:gap-y-7 max-w-4xl"
          >
            <div v-for="item in slide.items" :key="item.title">
              <dt class="text-lg sm:text-xl font-semibold">{{ item.title }}</dt>
              <dd class="mt-1 text-muted-foreground leading-relaxed">{{ item.text }}</dd>
            </div>
          </dl>

          <!-- Research findings as small bar charts -->
          <div
            v-else-if="slide.kind === 'charts'"
            class="grid md:grid-cols-3 gap-10 md:gap-12"
          >
            <figure
              v-for="chart in slide.items"
              :key="chart.src + chart.figure"
              class="flex flex-col"
              role="img"
              :aria-label="chartLabel(chart)"
            >
              <p class="text-4xl sm:text-5xl font-extrabold tracking-tight text-primary leading-none">
                {{ chart.figure }}
              </p>
              <figcaption class="mt-2 text-base leading-snug text-foreground">
                {{ chart.text }}
              </figcaption>

              <!-- Bars: one baseline, highlighted bar in blue, comparison in grey -->
              <div v-if="chart.bars" class="mt-6 space-y-4" aria-hidden="true">
                <div
                  v-for="bar in chart.bars"
                  :key="bar.label"
                  :title="`${bar.label}: ${bar.display}`"
                >
                  <p class="text-sm text-muted-foreground mb-1.5">{{ bar.label }}</p>
                  <div class="flex items-center gap-2">
                    <div
                      class="h-5 rounded-r min-w-[4px]"
                      :style="{
                        width: `calc(78% * ${bar.value / chart.max})`,
                        background: bar.highlight ? '#1E40AF' : '#9CA3AF',
                      }"
                    ></div>
                    <span class="text-sm font-semibold text-foreground whitespace-nowrap">{{ bar.display }}</span>
                  </div>
                </div>
              </div>

              <!-- Meter: share of a whole, with a range -->
              <div v-else-if="chart.meter" class="mt-6" aria-hidden="true">
                <p class="text-sm text-muted-foreground mb-1.5">{{ chart.meter.label }}</p>
                <div class="relative h-5 rounded bg-primary-100 overflow-hidden" :title="`${chart.meter.lo}–${chart.meter.hi}% of work time`">
                  <div class="absolute inset-y-0 left-0" :style="{ width: chart.meter.lo + '%', background: '#1E40AF' }"></div>
                  <div
                    class="absolute inset-y-0"
                    :style="{ left: chart.meter.lo + '%', width: (chart.meter.hi - chart.meter.lo) + '%', background: '#60A5FA' }"
                  ></div>
                </div>
                <div class="relative h-5 mt-1 text-xs text-muted-foreground">
                  <span class="absolute left-0">0%</span>
                  <span class="absolute -translate-x-1/2" :style="{ left: chart.meter.lo + '%' }">{{ chart.meter.lo }}%</span>
                  <span class="absolute -translate-x-1/2" :style="{ left: chart.meter.hi + '%' }">{{ chart.meter.hi }}%</span>
                  <span class="absolute right-0">100%</span>
                </div>
              </div>

              <p class="mt-auto pt-5 text-sm text-muted-foreground">{{ chart.src }}</p>
            </figure>
          </div>

          <!-- Comparison -->
          <div v-else-if="slide.kind === 'compare'" class="grid md:grid-cols-2 gap-4">
            <div class="rounded-2xl bg-background p-6 sm:p-8 border border-base-300">
              <p class="text-sm font-medium text-muted-foreground mb-2">{{ slide.old.label }}</p>
              <p class="text-xl font-semibold mb-4">{{ slide.old.title }}</p>
              <ul class="space-y-2 text-muted-foreground list-disc pl-5">
                <li v-for="li in slide.old.items" :key="li">{{ li }}</li>
              </ul>
            </div>
            <div class="rounded-2xl bg-primary-900 text-white p-6 sm:p-8">
              <p class="text-sm font-medium text-secondary-300 mb-2">{{ slide.new.label }}</p>
              <p class="text-xl font-semibold mb-4">{{ slide.new.title }}</p>
              <ul class="space-y-2 text-primary-100 list-disc pl-5">
                <li v-for="li in slide.new.items" :key="li">{{ li }}</li>
              </ul>
            </div>
          </div>

          <!-- Steps -->
          <ol v-else-if="slide.kind === 'steps'" class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <li v-for="(item, n) in slide.items" :key="item.title" class="rounded-2xl bg-white/10 p-4 sm:p-5">
              <p class="text-secondary-300 font-semibold text-sm mb-2">Step {{ n + 1 }}</p>
              <p class="font-semibold text-lg mb-1">{{ item.title }}</p>
              <p class="text-xs sm:text-sm text-primary-100 leading-relaxed">{{ item.text }}</p>
            </li>
          </ol>

          <!-- Call to action -->
          <div v-else-if="slide.kind === 'cta'">
            <ol class="space-y-3 mb-8">
              <li v-for="(item, n) in slide.items" :key="item" class="flex gap-4 items-baseline text-lg text-primary-100">
                <span class="text-secondary-300 font-bold text-2xl w-6">{{ n + 1 }}</span>{{ item }}
              </li>
            </ol>
            <a
              href="#contact"
              class="inline-flex items-center justify-center h-12 rounded-full px-8 bg-white text-primary-900 font-semibold hover:bg-primary-50 transition-colors"
              >Tell us what you need</a
            >
          </div>
        </template>
      </div>
    </div>

    <!-- Controls -->
    <div class="mt-6 flex items-center justify-center gap-4">
      <button
        type="button"
        class="w-10 h-10 rounded-full border border-base-300 flex items-center justify-center text-foreground hover:bg-base-200 transition"
        aria-label="Previous slide"
        @click="go(current - 1, true)"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>
      </button>

      <div class="flex items-center gap-2">
        <button
          v-for="(slide, i) in slides"
          :key="slide.id"
          type="button"
          class="relative h-2 rounded-full overflow-hidden transition-all duration-300"
          :class="i === current ? 'w-10 bg-primary/20' : 'w-2 bg-base-400 hover:bg-base-500'"
          :aria-label="`Go to slide ${i + 1}`"
          :aria-current="i === current ? 'true' : undefined"
          @click="go(i, true)"
        >
          <span
            v-if="i === current"
            :key="tick"
            class="absolute inset-y-0 left-0 bg-primary rounded-full"
            :class="isRunning ? 'progress-run' : 'w-full'"
            :style="{ animationDuration: interval + 'ms' }"
          ></span>
        </button>
      </div>

      <button
        type="button"
        class="w-10 h-10 rounded-full border border-base-300 flex items-center justify-center text-foreground hover:bg-base-200 transition"
        aria-label="Next slide"
        @click="go(current + 1, true)"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>
      </button>

      <button
        type="button"
        class="w-10 h-10 rounded-full border border-base-300 flex items-center justify-center text-foreground hover:bg-base-200 transition"
        :aria-label="paused ? 'Play slideshow' : 'Pause slideshow'"
        @click="paused = !paused"
      >
        <svg v-if="paused" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";

const interval = 7000;

const slides = [
  {
    id: "idea",
    kind: "statement",
    theme: "dark",
    title: [
      { text: "Build everything you need. " },
      { text: "Pay pennies", hl: true },
      { text: " for every change after." },
    ],
    body: "We build the tools your business needs, then every addition or fix costs pennies per task, not consulting fees.",
  },
  {
    id: "problem",
    kind: "list",
    theme: "light",
    title: "Getting the right software is slow and expensive",
    body: "You either make do with generic tools that almost fit, or you hire a consultancy. Then every change, fix or new idea becomes another quote, another invoice and another wait.",
    items: [
      { k: "Generic tools", v: "Built for everyone, so they fit no one exactly" },
      { k: "Costly builds", v: "Custom software means big project budgets" },
      { k: "Every change billed", v: "Small fixes come with consulting-hour invoices" },
      { k: "Slow to adapt", v: "Weeks of waiting for simple updates" },
    ],
  },
  {
    id: "build",
    kind: "list2",
    theme: "light",
    title: "All the tools you want, made to fit",
    items: [
      { title: "Analysis and reporting", text: "Sales, customers and performance in one place, updated automatically." },
      { title: "Optimization", text: "Find what costs too much or takes too long, and fix it." },
      { title: "Online bookings", text: "Customers book themselves, with reminders and confirmations sent for you." },
      { title: "AI automations", text: "Replies, follow-ups and data entry handled without anyone lifting a finger." },
      { title: "Websites and portals", text: "Pages that turn visitors into customers." },
      { title: "Internal tools", text: "CRM, inventory, approvals, or whatever your team is missing." },
    ],
  },
  {
    id: "numbers-sales",
    kind: "charts",
    theme: "light",
    title: "More sales, fewer missed bookings",
    items: [
      {
        figure: "7×",
        text: "more likely to qualify a lead when you reply within an hour, which AI follow-ups make easy",
        max: 7,
        bars: [
          { label: "Reply an hour or more later", value: 1, display: "1×" },
          { label: "Reply within an hour", value: 7, display: "7×", highlight: true },
        ],
        src: "Harvard Business Review, 2011",
      },
      {
        figure: "+8.4%",
        text: "more retail conversions from a website just 0.1 seconds faster",
        max: 10.1,
        bars: [
          { label: "Retail sites", value: 8.4, display: "+8.4%", highlight: true },
          { label: "Travel sites", value: 10.1, display: "+10.1%", highlight: true },
        ],
        src: "Deloitte and Google, 2020",
      },
      {
        figure: "−25%",
        text: "fewer appointment no-shows when bookings send automatic reminders",
        max: 23.1,
        bars: [
          { label: "No reminder", value: 23.1, display: "23.1% no-shows" },
          { label: "Automated reminder", value: 17.3, display: "17.3% no-shows", highlight: true },
        ],
        src: "American Journal of Medicine, 2010",
      },
    ],
  },
  {
    id: "numbers-costs",
    kind: "charts",
    theme: "light",
    title: "Less busywork, smarter decisions, lower costs",
    items: [
      {
        figure: "60–70%",
        text: "of employees’ time goes to work that AI and today’s technology could automate",
        meter: { label: "Share of work time that could be automated", lo: 60, hi: 70 },
        src: "McKinsey, 2023",
      },
      {
        figure: "23×",
        text: "more likely to beat rivals at winning new customers when you make heavy use of customer analytics",
        max: 23,
        bars: [
          { label: "Light users of analytics", value: 1, display: "1×" },
          { label: "Heavy users of analytics", value: 23, display: "23×", highlight: true },
        ],
        src: "McKinsey",
      },
      {
        figure: "+21.9%",
        text: "rise in one year in what businesses spend per employee on software subscriptions",
        max: 4830,
        bars: [
          { label: "Previous year (estimated)", value: 3962, display: "≈ US$3,960" },
          { label: "Latest year", value: 4830, display: "US$4,830", highlight: true },
        ],
        src: "Zylo, 2025 SaaS Management Index",
      },
    ],
  },
  {
    id: "how",
    kind: "steps",
    theme: "dark",
    title: "Built around how you actually work",
    items: [
      { title: "Understand", text: "We learn your business, your tools and where your time and money go." },
      { title: "Plan", text: "We agree on what to build first, based on what brings you the most value." },
      { title: "Build", text: "We build the tools you need, tailored to your business." },
      { title: "Keep improving", text: "Ask for any change or fix, and pay only a small fee per task." },
    ],
  },
  {
    id: "hidden-cost",
    kind: "compare",
    theme: "light",
    title: "The real cost of software comes after it’s built",
    old: {
      label: "With a typical consultancy",
      title: "Every change is a new bill",
      items: ["Request a quote and wait", "Pay by the consulting hour", "Minimum fees, even for small fixes", "Weeks before it’s done"],
    },
    new: {
      label: "With Tech FA",
      title: "Every change costs pennies",
      items: ["Just ask for what you need", "Pay a small fee per task", "Small fixes cost very little", "Done quickly"],
    },
  },
  {
    id: "tasks",
    kind: "statement",
    theme: "light",
    title: [{ text: "Pay for " }, { text: "tasks", hl: true }, { text: ", not consulting hours." }],
    body: "You get the tools you want, and the freedom to keep improving them without thinking twice about the cost.",
  },
  {
    id: "value",
    kind: "list2",
    theme: "light",
    title: "The value to your business",
    items: [
      { title: "Tools that fit", text: "Built for how you work, not the other way around." },
      { title: "Better decisions", text: "Clear analysis of what’s working and what isn’t." },
      { title: "More time", text: "AI automations take routine work off your team." },
      { title: "Freedom to improve", text: "Changes are so cheap you can keep making them." },
    ],
  },
  {
    id: "next",
    kind: "cta",
    theme: "dark",
    title: "Tell us what you need",
    items: [
      "A short call to understand your business and the tools you wish you had",
      "We propose what to build first and the value it brings",
      "We build it, and you keep improving it for pennies per task",
    ],
  },
];

const current = ref(0);
const paused = ref(false);
const hovering = ref(false);
const hidden = ref(false);
const tick = ref(0);
let timer = null;
let touchX = null;

const isRunning = computed(() => !paused.value && !hovering.value && !hidden.value);

const chartLabel = (chart) => {
  const parts = chart.bars
    ? chart.bars.map((bar) => `${bar.label}: ${bar.display}`)
    : [`${chart.meter.lo} to ${chart.meter.hi}% of work time`];
  return `${chart.figure} ${chart.text}. ${parts.join("; ")}. Source: ${chart.src}.`;
};

const themeClass = (theme) =>
  theme === "dark" ? "bg-primary-900 text-white" : "bg-base-100 text-foreground";

function go(i, manual = false) {
  current.value = (i + slides.length) % slides.length;
  tick.value++;
  if (manual) restart();
}

function restart() {
  clearInterval(timer);
  timer = null;
  if (isRunning.value) {
    timer = setInterval(() => go(current.value + 1), interval);
  }
}

watch(isRunning, () => {
  tick.value++;
  restart();
});

function onTouchStart(e) {
  touchX = e.changedTouches[0].clientX;
}
function onTouchEnd(e) {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 50) go(current.value + (dx < 0 ? 1 : -1), true);
}

function onVisibility() {
  hidden.value = document.hidden;
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    paused.value = true;
  }
  document.addEventListener("visibilitychange", onVisibility);
  restart();
});

onBeforeUnmount(() => {
  clearInterval(timer);
  document.removeEventListener("visibilitychange", onVisibility);
});
</script>

<style scoped>
.slide {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.35s ease, visibility 0s linear 0.35s;
}
.slide.is-active {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.35s ease, visibility 0s;
}

@keyframes progress {
  from { width: 0; }
  to { width: 100%; }
}
.progress-run {
  animation-name: progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@media (prefers-reduced-motion: reduce) {
  .slide,
  .slide.is-active {
    transition: none;
  }
}
</style>
