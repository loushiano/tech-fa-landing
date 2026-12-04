<template>
  <main>
    <!-- Header -->
    <header
      class="fixed top-0 left-0 w-full z-50 border-b border-base-300/80 backdrop-blur-xl bg-background/70"
    >
      <div class="container flex h-12 items-center justify-between px-4">
        <div class="flex items-center gap-6">
          <a aria-label="Homepage" class="flex items-center gap-2" href="/">
            <img src="/new-logo-mark.png" class="h-8 w-8 rounded-md" alt="" width="256" height="256" />
            <span class="text-lg font-bold tracking-tight text-foreground">Tech FA</span>
          </a>
          <nav class="hidden md:flex items-center gap-6">
            <a
              class="text-sm font-medium text-foreground hover:text-primary transition"
              href="#about"
              >About</a
            >
            <a
              class="text-sm font-medium text-foreground hover:text-primary transition"
              href="#software-factory"
              >Software Factory</a
            >
            <a
              class="text-sm font-medium text-foreground hover:text-primary transition"
              href="#solutions"
              >Solutions</a
            >
            <a
              class="text-sm font-medium text-foreground hover:text-primary transition"
              href="#how-it-works"
              >How It Works</a
            >
            <a
              class="text-sm font-medium text-foreground hover:text-primary transition"
              href="#why-us"
              >Why me</a
            >
            <NuxtLink
              class="text-sm font-medium text-foreground hover:text-primary transition"
              to="/blogs"
              >Blog</NuxtLink
            >
            <a
              class="text-sm font-medium text-foreground hover:text-primary transition"
              href="#contact"
              >Contact</a
            >
          </nav>
        </div>
        <div class="hidden md:flex items-center gap-4">
          <a
            class="inline-flex items-center justify-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-content hover:bg-primary-focus h-10 px-6 rounded-full text-sm font-semibold"
            href="#contact"
            >Work with me</a
          >
        </div>
        <button
          class="p-2 md:hidden"
          aria-label="Toggle menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg
            v-if="!mobileMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 12h18"></path>
            <path d="M3 18h18"></path>
            <path d="M3 6h18"></path>
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6L6 18"></path>
            <path d="M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      <div
        v-if="mobileMenuOpen"
        class="md:hidden bg-background border-t border-base-300"
      >
        <nav class="flex flex-col p-4 gap-4">
          <a
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            href="#about"
            @click="mobileMenuOpen = false"
            >About</a
          >
          <a
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            href="#software-factory"
            @click="mobileMenuOpen = false"
            >Software Factory</a
          >
          <a
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            href="#solutions"
            @click="mobileMenuOpen = false"
            >Solutions</a
          >
          <a
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            href="#how-it-works"
            @click="mobileMenuOpen = false"
            >How It Works</a
          >
          <a
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            href="#why-us"
            @click="mobileMenuOpen = false"
            >Why me</a
          >
          <NuxtLink
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            to="/blogs"
            @click="mobileMenuOpen = false"
            >Blog</NuxtLink
          >
          <a
            class="text-sm font-medium text-foreground hover:text-primary transition py-2"
            href="#contact"
            @click="mobileMenuOpen = false"
            >Contact</a
          >
          <a
            class="inline-flex items-center justify-center bg-primary text-primary-content hover:bg-primary-focus h-10 px-6 rounded-full text-sm font-semibold mt-2"
            href="#contact"
            @click="mobileMenuOpen = false"
            >Work with me</a
          >
        </nav>
      </div>
    </header>

    <main class="min-h-[calc(100vh-176px)] bg-background">
      <!-- Hero -->
      <section id="hero" class="flex flex-col relative overflow-hidden">
        <div
          class="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"
        ></div>
        <div
          class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"
        ></div>
        <div
          class="flex flex-col items-center pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-16 sm:pb-20 md:pb-24 relative z-10"
        >
          <div
            class="grid w-full max-w-6xl items-center gap-10 px-4 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
          >
            <div class="flex flex-col space-y-6">
              <div>
                <span
                  class="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold"
                  >Ali Fawaz, software engineer</span
                >
              </div>
              <h1
                class="text-foreground font-semibold tracking-[-0.02em] text-[2.25rem] sm:text-[3rem] md:text-[3.25rem] lg:text-[3.75rem] leading-tight"
              >
                I Don't Just Give You a <span class="text-primary">Fish.</span>
                I Let AI <span class="text-secondary">Fish for You.</span>
              </h1>
              <p class="text-lg sm:text-xl text-muted-foreground max-w-2xl">
                I'm Ali. Most software companies sell you one tool, then charge
                consulting fees every time you need a change. I set up a
                software factory for your business instead: I build every tool
                you need, and from then on, adding or fixing anything costs
                pennies per task.
              </p>
              <div class="flex flex-col gap-4">
                <div class="flex flex-col sm:flex-row gap-3">
                  <a
                    class="inline-flex items-center justify-center whitespace-nowrap text-sm font-semibold h-12 rounded-full px-8 bg-primary hover:bg-primary-focus text-primary-content transition-colors"
                    href="#contact"
                    >Work with me</a
                  >
                  <a
                    class="inline-flex items-center justify-center whitespace-nowrap text-sm font-semibold h-12 rounded-full px-8 border border-primary text-primary hover:bg-primary/5 transition-colors"
                    href="#about"
                    >Read about Ali</a
                  >
                </div>
                <p class="text-sm text-muted-foreground">
                  One person, not a consulting firm. You pay for tasks, not
                  consulting hours.
                </p>
              </div>
            </div>
            <figure class="mx-auto w-full max-w-md lg:max-w-none">
              <img
                src="/ali-fawaz.jpg"
                alt="Portrait of Ali Fawaz, software engineer"
                width="800"
                height="800"
                fetchpriority="high"
                decoding="async"
                class="aspect-square w-full rounded-3xl object-cover object-center border border-base-300"
              />
              <figcaption
                class="mt-3 text-sm text-muted-foreground text-center lg:text-left"
              >
                Ali Fawaz. 10 years building software, 3 years putting AI into
                real businesses.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- About -->
      <section id="about" class="py-20 bg-background border-t border-base-300">
        <div class="container mx-auto px-4">
          <div class="max-w-3xl mx-auto">
            <span
              class="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
              >About Ali Fawaz</span
            >
            <h2
              class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6"
            >
              Who is Ali Fawaz?
            </h2>
            <p class="text-lg text-foreground leading-relaxed mb-6">
              Ali Fawaz is a software engineer with 10 years of building
              software and 3 years of integrating AI systems. He is one person,
              not a consulting firm, and with AI he can do the work a whole team
              used to do. He designs, builds, and deploys every system himself.
            </p>
            <p class="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm passionate about bringing software into real businesses. I
              look at where your time and money go, then build the tools that
              fix it: dashboards, bookings, AI automations, websites, internal
              tools. You talk to the person who builds them, not an account
              manager.
            </p>
            <p class="text-lg text-muted-foreground leading-relaxed">
              I won't leave you hanging. Once your tools are built, changes
              cost pennies per task. And if you'd rather run things yourself,
              I'll teach you how to monitor and maintain what I built.
            </p>
          </div>
        </div>
      </section>

      <!-- Teach you to fish -->
      <section id="teach-to-fish" class="py-20 bg-base-100">
        <div class="container mx-auto px-4">
          <div class="max-w-5xl mx-auto">
            <div class="text-center mb-12">
              <span
                class="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
                >A Different Approach</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                A Fish Feeds You Once. A Factory Keeps Delivering.
              </h2>
              <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                Software is never finished. Your business changes, and your
                tools need to change with it. That's where most companies make
                their money, and where I save you yours.
              </p>
            </div>

            <div class="grid md:grid-cols-2 gap-8">
              <div
                class="bg-background rounded-2xl p-8 border border-base-300"
              >
                <p
                  class="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3"
                >
                  Giving you a fish
                </p>
                <h3 class="text-2xl font-semibold text-foreground mb-4">
                  A typical consulting firm
                </h3>
                <ul class="space-y-3 text-muted-foreground">
                  <li class="flex gap-3">
                    <span class="text-base-500 font-bold" aria-hidden="true">&minus;</span>
                    Builds one tool, then the project ends
                  </li>
                  <li class="flex gap-3">
                    <span class="text-base-500 font-bold" aria-hidden="true">&minus;</span>
                    Every change needs a quote and consulting hours
                  </li>
                  <li class="flex gap-3">
                    <span class="text-base-500 font-bold" aria-hidden="true">&minus;</span>
                    Even small fixes come with minimum fees
                  </li>
                  <li class="flex gap-3">
                    <span class="text-base-500 font-bold" aria-hidden="true">&minus;</span>
                    You depend on them for every update
                  </li>
                </ul>
              </div>

              <div
                class="bg-primary-900 text-white rounded-2xl p-8 shadow-lg"
              >
                <p
                  class="text-xs font-semibold uppercase tracking-wider text-secondary-300 mb-3"
                >
                  Teaching you to fish
                </p>
                <h3 class="text-2xl font-semibold mb-4">
                  Your software factory, built by Ali
                </h3>
                <ul class="space-y-3 text-primary-100">
                  <li class="flex gap-3">
                    <span class="text-secondary-300 font-bold" aria-hidden="true">+</span>
                    Every tool you need: analysis, optimization, bookings, AI
                    automations and more
                  </li>
                  <li class="flex gap-3">
                    <span class="text-secondary-300 font-bold" aria-hidden="true">+</span>
                    Ask for any change or fix, and pay pennies per task
                  </li>
                  <li class="flex gap-3">
                    <span class="text-secondary-300 font-bold" aria-hidden="true">+</span>
                    No consulting hours, no minimum fees
                  </li>
                  <li class="flex gap-3">
                    <span class="text-secondary-300 font-bold" aria-hidden="true">+</span>
                    Your tools keep growing with your business
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Software factory slider -->
      <section id="software-factory" class="py-20 bg-background">
        <div class="container mx-auto px-4">
          <div class="max-w-6xl mx-auto">
            <div class="text-center mb-12">
              <span
                class="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4"
                >Your Software Factory</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                Build Everything. Pay Pennies After.
              </h2>
              <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                What a software factory is, what it builds, and what it's worth
                to your business.
              </p>
            </div>
            <FactorySlider />
          </div>
        </div>
      </section>

      <!-- Solutions: tools the factory has already built -->
      <section id="solutions" class="py-20 bg-base-100">
        <div class="container mx-auto px-4">
          <div class="max-w-5xl mx-auto">
            <div class="text-center mb-12">
              <span
                class="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4"
                >Already Built</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                Tools I've Already Built
              </h2>
              <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                These AI assistants already run for real businesses. Use one as
                it is, or as the starting point for a tool shaped around yours.
              </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <!-- Solution 1: Email Assistant -->
              <div
                class="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold"
                >
                  Live
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-7 h-7 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  AI Email Assistant
                </h3>
                <p class="text-muted-foreground mb-4">
                  An intelligent email assistant that reads from your knowledge
                  base, documents, and resources you feed it, then
                  drafts accurate, on-brand replies automatically.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Learns from your docs, FAQs &amp; past emails
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Responds in your tone and voice
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Handles customer inquiries 24/7
                  </li>
                </ul>
              </div>

              <!-- Solution 2: Inbound Missed Calls AI -->
              <div
                class="rounded-2xl border-2 border-secondary/20 bg-secondary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold"
                >
                  Live
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-7 h-7 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  AI Inbound Call Assistant
                </h3>
                <p class="text-muted-foreground mb-4">
                  Never miss a business opportunity again. It answers
                  inbound calls when you can't, handles inquiries, and captures
                  every lead.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Answers missed calls automatically
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Natural conversation, not a robot
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Captures leads &amp; schedules callbacks
                  </li>
                </ul>
              </div>

              <!-- Solution 3: Telegram AI Assistant -->
              <div
                class="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold"
                >
                  Workflow
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6"
                >
                  <i class="fa-brands fa-telegram text-primary text-3xl"></i>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Telegram AI Assistant
                </h3>
                <p class="text-muted-foreground mb-4">
                  Automate Telegram conversations with an AI assistant that
                  answers questions, qualifies leads, and routes urgent messages
                  to your team.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Replies instantly inside Telegram chats
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Qualifies leads and captures details
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Escalates important messages to staff
                  </li>
                </ul>
              </div>

              <!-- Solution 4: Google Review AI Assistant -->
              <div
                class="rounded-2xl border-2 border-secondary/20 bg-secondary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold"
                >
                  Workflow
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6"
                >
                  <i class="fa-brands fa-google text-secondary text-3xl"></i>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Google Review AI Assistant
                </h3>
                <p class="text-muted-foreground mb-4">
                  Monitor Google reviews, draft professional responses, and
                  alert your team when feedback needs a human follow-up.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Drafts on-brand review replies
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Flags negative or urgent feedback
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Helps protect your online reputation
                  </li>
                </ul>
              </div>

              <!-- Solution 5: Instagram Messaging AI Assistant -->
              <div
                class="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold"
                >
                  Workflow
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6"
                >
                  <i class="fa-brands fa-instagram text-primary text-3xl"></i>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Instagram Messaging AI Assistant
                </h3>
                <p class="text-muted-foreground mb-4">
                  Turn Instagram DMs into a reliable sales and support channel
                  with automated answers, lead capture, and follow-ups.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Answers common DM questions
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Captures customer intent and contact info
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Keeps conversations moving after hours
                  </li>
                </ul>
              </div>

              <!-- Solution 6: Facebook Marketplace AI Assistant -->
              <div
                class="rounded-2xl border-2 border-secondary/20 bg-secondary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold"
                >
                  Workflow
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6"
                >
                  <i class="fa-brands fa-facebook text-secondary text-3xl"></i>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Facebook Marketplace AI Assistant
                </h3>
                <p class="text-muted-foreground mb-4">
                  Manage Marketplace inquiries faster with AI that responds to
                  buyers, shares listing details, and helps schedule next steps.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Responds to buyer inquiries quickly
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Shares pricing, availability, and details
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-secondary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Helps book viewings and handoffs
                  </li>
                </ul>
              </div>

              <!-- Solution 7: Social Media Content Automation -->
              <div
                class="rounded-2xl border-2 border-primary/20 bg-primary/5 p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                <div
                  class="absolute top-4 right-4 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold"
                >
                  Workflow
                </div>
                <div
                  class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6"
                >
                  <i class="fa-solid fa-wand-magic-sparkles text-primary text-3xl"></i>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Social Media Content Automation
                </h3>
                <p class="text-muted-foreground mb-4">
                  Plan, draft, and repurpose social content with AI workflows
                  that keep your brand active across the platforms that matter.
                </p>
                <ul class="space-y-2 text-muted-foreground">
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Generates post ideas and captions
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Repurposes one idea across channels
                  </li>
                  <li class="flex items-center gap-2">
                    <svg
                      class="w-5 h-5 text-primary flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Maintains a consistent posting rhythm
                  </li>
                </ul>
              </div>
            </div>

            <!-- More Coming Soon -->
            <div
              class="mt-8 rounded-2xl border-2 border-dashed border-base-300 bg-base-100 p-8 text-center"
            >
              <div
                class="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 mx-auto"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-7 h-7 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-semibold text-foreground mb-2">
                Don't See What You Need?
              </h3>
              <p class="text-muted-foreground max-w-lg mx-auto">
                That's what the factory is for. Dashboards, bookings, invoice
                processing, internal tools: if your business needs it, I can
                build it.
                <a
                  href="#contact"
                  class="text-primary font-semibold hover:underline"
                  >Tell me what you need.</a
                >
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section id="how-it-works" class="py-24 bg-background">
        <div class="container mx-auto px-4">
          <div class="max-w-5xl mx-auto">
            <div class="text-center mb-16">
              <span
                class="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
                >From First Call to Working Tools</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.022em] text-foreground mb-4"
              >
                How it works
              </h2>
              <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                I build the tools your business needs, then keep them improving
                for pennies per task.
              </p>
            </div>

            <div class="max-w-3xl mx-auto space-y-0">
              <!-- Step 1: Tell me what you need -->
              <div
                class="relative flex gap-6 md:gap-8 pb-12"
              >
                <div class="flex flex-col items-center">
                  <div
                    class="w-14 h-14 rounded-full bg-primary text-primary-content text-xl font-bold flex items-center justify-center flex-shrink-0 z-10"
                  >
                    1
                  </div>
                  <div class="w-0.5 flex-1 bg-primary/20 mt-3"></div>
                </div>
                <div class="pt-2 pb-4">
                  <div
                    class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="w-7 h-7 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1.5"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-xl font-semibold text-foreground mb-2">
                    Tell Me What You Need
                  </h3>
                  <p class="text-muted-foreground leading-relaxed">
                    Send me a message or book a call. Tell me how your business
                    runs, the tools you use, and the tools you wish you had.
                  </p>
                </div>
              </div>

              <!-- Step 2: Find where to save and grow -->
              <div
                class="relative flex gap-6 md:gap-8 pb-12"
              >
                <div class="flex flex-col items-center">
                  <div
                    class="w-14 h-14 rounded-full bg-primary text-primary-content text-xl font-bold flex items-center justify-center flex-shrink-0 z-10"
                  >
                    2
                  </div>
                  <div class="w-0.5 flex-1 bg-primary/20 mt-3"></div>
                </div>
                <div class="pt-2 pb-4">
                  <div
                    class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="w-7 h-7 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1.5"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-xl font-semibold text-foreground mb-2">
                    I Find Where You Can Save and Grow
                  </h3>
                  <p class="text-muted-foreground leading-relaxed">
                    I look at where your time and money go, and we agree on what
                    to build first: the tools that will cut the most cost or
                    bring in the most business.
                  </p>
                </div>
              </div>

              <!-- Step 3: I build your tools -->
              <div
                class="relative flex gap-6 md:gap-8 pb-12"
              >
                <div class="flex flex-col items-center">
                  <div
                    class="w-14 h-14 rounded-full bg-primary text-primary-content text-xl font-bold flex items-center justify-center flex-shrink-0 z-10"
                  >
                    3
                  </div>
                  <div class="w-0.5 flex-1 bg-primary/20 mt-3"></div>
                </div>
                <div class="pt-2 pb-4">
                  <div
                    class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="w-7 h-7 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1.5"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-xl font-semibold text-foreground mb-2">
                    I Build Your Tools
                  </h3>
                  <p class="text-muted-foreground leading-relaxed">
                    Dashboards, bookings, AI automations, websites, internal
                    tools: I build what fits the way you work, not a generic
                    product you have to work around.
                  </p>
                </div>
              </div>

              <!-- Step 4: Keep improving for pennies -->
              <div
                class="relative flex gap-6 md:gap-8"
              >
                <div class="flex flex-col items-center">
                  <div
                    class="w-14 h-14 rounded-full bg-secondary text-secondary-content text-xl font-bold flex items-center justify-center flex-shrink-0 z-10"
                  >
                    4
                  </div>
                </div>
                <div class="pt-2">
                  <div
                    class="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-4"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      class="w-7 h-7 text-secondary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1.5"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
                      />
                    </svg>
                  </div>
                  <h3 class="text-xl font-semibold text-foreground mb-2">
                    Keep Improving for Pennies
                  </h3>
                  <p class="text-muted-foreground leading-relaxed">
                    Need a new report, a fix, or another automation? Just ask me.
                    Each task costs pennies, not consulting hours, so your tools
                    keep growing with your business.
                  </p>
                </div>
              </div>
            </div>

            <div class="text-center mt-16">
              <a
                href="#contact"
                class="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-content font-semibold hover:bg-primary-focus transition-colors"
              >
                Tell Me What You Need
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Why work with Ali -->
      <section id="why-us" class="py-20 bg-base-100">
        <div class="container mx-auto px-4">
          <div class="max-w-5xl mx-auto">
            <div class="text-center">
              <span
                class="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
                >Why work with me</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                Why Businesses Work With Me
              </h2>
              <p
                class="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
              >
                Consulting firms hand you a fish and bill you for every change.
                I give you a software factory that keeps building for you.
              </p>
            </div>

            <div class="grid md:grid-cols-2 gap-8">
              <!-- Card 1: Every tool you need -->
              <div
                class="bg-background rounded-2xl p-8 border border-base-300 hover:shadow-lg transition-all duration-300"
              >
                <div
                  class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-7 h-7 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                    />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Every Tool You Need
                </h3>
                <p class="text-muted-foreground leading-relaxed">
                  Analysis, optimization, bookings, AI automations, websites and
                  internal tools, all from one person instead of a stack of
                  subscriptions that don't talk to each other.
                </p>
              </div>

              <!-- Card 2: Changes cost pennies -->
              <div
                class="bg-background rounded-2xl p-8 border border-base-300 hover:shadow-lg transition-all duration-300"
              >
                <div
                  class="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-7 h-7 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
                    />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Changes Cost Pennies
                </h3>
                <p class="text-muted-foreground leading-relaxed">
                  Most companies make their money on every change after launch.
                  With me, adding or fixing something costs pennies per task,
                  not consulting hours and minimum fees.
                </p>
              </div>

              <!-- Card 3: Cutting-Edge AI -->
              <div
                class="bg-background rounded-2xl p-8 border border-base-300 hover:shadow-lg transition-all duration-300"
              >
                <div
                  class="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-7 h-7 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Newest AI Technologies
                </h3>
                <p class="text-muted-foreground leading-relaxed">
                  AI does the heavy lifting in how I build and maintain your
                  tools. That's why changes are fast and cheap, and why your
                  tools keep up as the technology moves.
                </p>
              </div>

              <!-- Card 4: Tailored to You -->
              <div
                class="bg-background rounded-2xl p-8 border border-base-300 hover:shadow-lg transition-all duration-300"
              >
                <div
                  class="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-7 h-7 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M11.42 15.17l-5.384 3.07a.75.75 0 01-1.088-.791l1.028-5.993-4.355-4.244a.75.75 0 01.416-1.28l6.016-.874L10.69 0a.75.75 0 011.342 0l2.689 5.452 6.015.874a.75.75 0 01.416 1.28l-4.355 4.244 1.028 5.993a.75.75 0 01-1.088.791L11.42 15.17z"
                    />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-foreground mb-3">
                  Tailored to Your Business
                </h3>
                <p class="text-muted-foreground leading-relaxed">
                  No generic software you have to work around. Every tool is
                  built for your workflows, your customers and your team, and
                  changes whenever your business does.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="py-20 bg-background">
        <div class="container mx-auto px-4">
          <div class="max-w-5xl mx-auto">
            <div class="text-center mb-12">
              <span
                class="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4"
                >Testimonials</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                What changes when the systems are live
              </h2>
              <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                Two businesses I have worked with, in their own words.
              </p>
            </div>

            <div class="grid md:grid-cols-2 gap-8">
              <div
                class="bg-base-100 rounded-2xl p-8 border border-base-300 shadow-sm"
              >
                <div class="flex items-center gap-1 mb-4">
                  <svg
                    v-for="i in 5"
                    :key="i"
                    class="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
                <blockquote
                  class="text-foreground text-lg leading-relaxed mb-6"
                >
                  "Ali Fawaz connected our scheduling, billing, and payroll
                  systems in weeks. What used to take our team hours of manual
                  data entry now happens automatically. We've saved over 20
                  hours per week and virtually eliminated billing errors."
                </blockquote>
                <div class="flex items-center gap-3">
                  <div
                    class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
                  >
                    <span class="text-primary font-bold text-lg">P</span>
                  </div>
                  <div>
                    <div class="font-semibold text-foreground">Pat</div>
                    <div class="text-sm text-muted-foreground">
                      President, NHC 24/7
                    </div>
                  </div>
                </div>
              </div>

              <div
                class="bg-base-100 rounded-2xl p-8 border border-base-300 shadow-sm"
              >
                <div class="flex items-center gap-1 mb-4">
                  <svg
                    v-for="i in 5"
                    :key="i"
                    class="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
                <blockquote
                  class="text-foreground text-lg leading-relaxed mb-6"
                >
                  "The AI automation Ali Fawaz built for us transformed how we
                  process documents. What used to require three people reviewing
                  reports now happens instantly with higher accuracy. It's been a
                  game-changer for our operations."
                </blockquote>
                <div class="flex items-center gap-3">
                  <div
                    class="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center"
                  >
                    <span class="text-secondary font-bold text-lg">D</span>
                  </div>
                  <div>
                    <div class="font-semibold text-foreground">Darryl</div>
                    <div class="text-sm text-muted-foreground">
                      CTO, Optimum
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Blog Section -->
      <section id="blog" class="py-20 bg-base-100">
        <div class="container mx-auto px-4">
          <div class="max-w-5xl mx-auto">
            <div class="text-center mb-12">
              <span
                class="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
                >Notes</span
              >
              <h2
                class="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                Latest Insights
              </h2>
              <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
                Notes on the newest AI technologies, automation, and putting software into a
                working business.
              </p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
              <component
                :is="post.available === false ? 'div' : 'a'"
                v-for="post in visibleBlogPosts"
                :key="post.slug"
                :href="post.available === false ? undefined : `/blog/${post.slug}`"
                class="group bg-background rounded-2xl border border-base-300 overflow-hidden transition-all duration-300"
              >
                <div
                  class="h-48 relative overflow-hidden"
                  :class="post.gradient"
                >
                  <div
                    class="absolute inset-0 flex items-center justify-center"
                  >
                    <div class="text-center text-white">
                      <div class="text-4xl mb-2">{{ post.icon }}</div>
                      <div class="text-sm font-medium opacity-90">
                        {{ post.category }}
                      </div>
                    </div>
                  </div>
                </div>
                <div class="p-6">
                  <div class="flex items-center gap-2 mb-3">
                    <span
                      class="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full"
                      >{{ post.category }}</span
                    >
                    <span class="text-xs text-muted-foreground">{{
                      post.date
                    }}</span>
                  </div>
                  <h3
                    class="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2"
                  >
                    {{ post.title }}
                  </h3>
                  <p
                    class="text-sm text-muted-foreground line-clamp-2"
                  >
                    {{ post.excerpt }}
                  </p>
                </div>
              </component>
            </div>

            <div
              v-if="hiddenBlogPostCount > 0"
              class="text-center mt-10"
            >
              <button
                type="button"
                class="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-content font-semibold hover:bg-primary-focus transition-colors"
                @click="showAllBlogPosts = true"
              >
                Show More ({{ hiddenBlogPostCount }})
              </button>
            </div>

            <div class="text-center mt-12">
              <NuxtLink
                to="/blogs"
                class="inline-flex items-center justify-center px-8 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary/5 transition-colors"
              >
                View All Posts
                <svg
                  class="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section
        id="contact"
        class="py-24 bg-background relative overflow-hidden"
      >
        <div
          class="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        ></div>
        <div
          class="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
        ></div>
        <div class="container mx-auto px-4 relative z-10">
          <div class="text-center mb-12">
            <span
              class="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
                >Talk to Ali</span
            >
            <h2 class="text-4xl font-bold text-foreground mb-4">
              Tell me where performance is stuck
            </h2>
            <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
              Describe the work and your budget. I will tell you where software and the newest AI technologies
              can raise performance.
            </p>
          </div>
          <div
            class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
          >
            <div
              class="flex flex-col justify-center"
            >
              <div class="space-y-6">
                <div
                  class="flex items-center bg-base-100 p-5 rounded-2xl border border-base-300 hover:border-primary/50 transition-all duration-300"
                >
                  <div
                    class="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mr-4"
                  >
                    <i class="fa-solid fa-envelope text-white text-xl"></i>
                  </div>
                  <div>
                    <h4 class="font-semibold text-foreground">Email me</h4>
                    <p class="text-primary">ali@tech-fa.ca</p>
                  </div>
                </div>

                <div
                  class="flex items-center bg-base-100 p-5 rounded-2xl border border-base-300 hover:border-primary/50 transition-all duration-300"
                >
                  <div
                    class="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center mr-4"
                  >
                    <i class="fa-solid fa-calendar text-white text-xl"></i>
                  </div>
                  <div>
                    <h4 class="font-semibold text-foreground">
                      Schedule a Call
                    </h4>
                    <p class="text-muted-foreground">
                      Tell me your budget
                    </p>
                  </div>
                </div>

                <div
                  class="bg-primary/5 border border-primary/20 rounded-2xl p-5"
                >
                  <div class="flex items-center gap-3 mb-2">
                    <svg
                      class="w-5 h-5 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span class="text-foreground font-medium"
                      >Custom pricing, based on your budget</span
                    >
                  </div>
                  <div class="flex items-center gap-3 mb-2">
                    <svg
                      class="w-5 h-5 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span class="text-foreground font-medium"
                      >I will not leave you hanging</span
                    >
                  </div>
                  <div class="flex items-center gap-3">
                    <svg
                      class="w-5 h-5 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span class="text-foreground font-medium"
                      >I teach you to monitor and maintain it</span
                    >
                  </div>
                </div>
              </div>
              <div class="mt-8">
                <p class="mb-4 text-muted-foreground font-medium">
                  Find me on LinkedIn
                </p>
                <div class="flex space-x-3">
                  <a
                    href="https://www.linkedin.com/company/tech-fa"
                    class="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white hover:bg-primary-focus cursor-pointer transition-all duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ali Fawaz on LinkedIn"
                  >
                    <i class="fa-brands fa-linkedin-in text-lg"></i>
                  </a>
                </div>
              </div>
            </div>
            <div>
              <div
                class="bg-base-100 p-8 rounded-2xl border border-base-300"
              >
                <h3 class="text-2xl font-semibold mb-6 text-foreground">
                  Send me a message
                </h3>
                <form @submit.prevent="handleSubmit" class="space-y-4">
                  <div class="mb-4">
                    <label
                      class="block text-sm font-medium text-foreground mb-2"
                      for="name"
                      >Full Name</label
                    >
                    <input
                      id="name"
                      type="text"
                      v-model="form.name"
                      class="w-full p-4 bg-background border border-base-300 rounded-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div class="mb-4">
                    <label
                      class="block text-sm font-medium text-foreground mb-2"
                      for="email"
                      >Email Address</label
                    >
                    <input
                      id="email"
                      type="email"
                      v-model="form.email"
                      class="w-full p-4 bg-background border border-base-300 rounded-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div class="mb-4">
                    <label
                      class="block text-sm font-medium text-foreground mb-2"
                      for="company"
                      >Company</label
                    >
                    <input
                      id="company"
                      type="text"
                      v-model="form.company"
                      class="w-full p-4 bg-background border border-base-300 rounded-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder="Your company name"
                    />
                  </div>
                  <div class="mb-4">
                    <label
                      class="block text-sm font-medium text-foreground mb-2"
                      for="message"
                      >Message</label
                    >
                    <textarea
                      id="message"
                      rows="4"
                      v-model="form.message"
                      class="w-full p-4 bg-background border border-base-300 rounded-xl text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300"
                      placeholder="Tell me about the work you want software or the newest AI technologies to take on"
                      required
                    ></textarea>
                  </div>

                  <div
                    v-if="submitStatus.message"
                    :class="{
                      'text-success bg-success/10 p-3 rounded-lg':
                        submitStatus.success,
                      'text-error bg-error/10 p-3 rounded-lg':
                        !submitStatus.success,
                    }"
                    class="mb-4"
                  >
                    {{ submitStatus.message }}
                  </div>
                  <button
                    type="submit"
                    class="w-full bg-primary hover:bg-primary-focus text-primary-content py-4 px-6 rounded-xl transition-all duration-300 font-semibold"
                    :disabled="isSubmitting"
                  >
                    {{ isSubmitting ? "Sending..." : "Send Message" }}
                    <i class="fa-solid fa-paper-plane ml-2"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer
        class="bg-base-100 text-base-content py-16 border-t border-base-300"
      >
        <div class="container mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="md:col-span-2">
              <div class="flex items-center gap-3 mb-4">
                <img src="/new-logo-mark.png" class="h-12 w-12 rounded-lg" alt="" width="256" height="256" />
                <span class="text-2xl font-bold tracking-tight text-foreground">Tech FA</span>
              </div>
              <p
                class="text-sm text-muted-foreground leading-relaxed max-w-md"
              >
                Ali Fawaz is one person, not a company, who can do the work a
                whole team used to do. 10 years building software, 3 years
                integrating the newest AI technologies.
              </p>
            </div>

            <div>
              <h4 class="text-foreground font-semibold mb-4">Quick Links</h4>
              <ul class="space-y-2">
                <li>
                  <a
                    href="#about"
                    class="text-muted-foreground hover:text-primary transition"
                    >About</a
                  >
                </li>
                <li>
                  <a
                    href="#software-factory"
                    class="text-muted-foreground hover:text-primary transition"
                    >Software Factory</a
                  >
                </li>
                <li>
                  <a
                    href="#solutions"
                    class="text-muted-foreground hover:text-primary transition"
                    >Solutions</a
                  >
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    class="text-muted-foreground hover:text-primary transition"
                    >How It Works</a
                  >
                </li>
                <li>
                  <a
                    href="#why-us"
                    class="text-muted-foreground hover:text-primary transition"
                    >Why me</a
                  >
                </li>
                <li>
                  <NuxtLink
                    to="/blogs"
                    class="text-muted-foreground hover:text-primary transition"
                    >Blog</NuxtLink
                  >
                </li>
                <li>
                  <a
                    href="#contact"
                    class="text-muted-foreground hover:text-primary transition"
                    >Contact</a
                  >
                </li>
              </ul>
            </div>

            <div>
              <h4 class="text-foreground font-semibold mb-4">Contact</h4>
              <ul class="space-y-2">
                <li class="text-muted-foreground">
                  <i class="fa-solid fa-envelope mr-2"></i>
                  ali@tech-fa.ca
                </li>
              </ul>
            </div>
          </div>

          <div class="border-t border-base-300 mt-12 pt-8">
            <div
              class="flex flex-col md:flex-row justify-between items-center"
            >
              <div class="mb-4 md:mb-0">
                <p class="text-sm text-muted-foreground">
                  &copy; 2026 Afawaz Technologies Inc. All rights reserved.
                </p>
                <p class="text-xs text-muted-foreground mt-1">
                  Tech FA is a trade name of Afawaz Technologies Inc.
                </p>
              </div>
              <div class="flex space-x-4">
                <a
                  href="https://www.linkedin.com/company/tech-fa"
                  class="w-10 h-10 bg-base-200 hover:bg-primary rounded-lg flex items-center justify-center transition-all duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ali Fawaz on LinkedIn"
                  ><i
                    class="fab fa-linkedin text-muted-foreground hover:text-primary-content"
                  ></i
                ></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

useSeoMeta({
  title: "Ali Fawaz | Software Engineering Arm for Businesses",
  ogTitle: "Ali Fawaz | Software Engineering Arm for Businesses",
  description:
    "Ali Fawaz is one person, not a company, who can do the work a whole team used to do. 10 years building software, 3 years with the newest AI technologies.",
  ogDescription:
    "Ali Fawaz is one person, not a company, who can do the work a whole team used to do. 10 years building software, 3 years with the newest AI technologies.",
  ogImage: "https://tech-fa.ca/ali-fawaz.jpg",
  ogImageAlt: "Portrait of Ali Fawaz, software engineer",
  ogUrl: "https://tech-fa.ca",
  ogType: "profile",
  ogSiteName: "Ali Fawaz",
  twitterCard: "summary_large_image",
  twitterTitle: "Ali Fawaz | Software Engineering Arm for Businesses",
  twitterDescription:
    "One person, not a company, who can do the work a whole team used to do.",
  robots: "index, follow",
  author: "Ali Fawaz",
});

useHead({
  htmlAttrs: { lang: "en" },
  link: [{ rel: "canonical", href: "https://tech-fa.ca/" }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": "https://tech-fa.ca/#ali-fawaz",
            name: "Ali Fawaz",
            givenName: "Ali",
            familyName: "Fawaz",
            url: "https://tech-fa.ca/",
            image: "https://tech-fa.ca/ali-fawaz.jpg",
            jobTitle: "Software Engineer",
            email: "ali@tech-fa.ca",
            description:
              "Ali Fawaz is one person, not a company, who can do the work a whole team used to do. He has 10 years of building software and 3 years of integrating AI systems, and he works as a software engineering arm for businesses.",
            knowsAbout: [
              "Software engineering",
              "AI systems integration",
              "Newest AI technologies",
              "Business automation",
              "Workflow automation",
            ],
            worksFor: { "@id": "https://tech-fa.ca/#organization" },
          },
          {
            "@type": "Organization",
            "@id": "https://tech-fa.ca/#organization",
            name: "Tech FA",
            legalName: "Afawaz Technologies Inc.",
            url: "https://tech-fa.ca/",
            email: "ali@tech-fa.ca",
          },
          {
            "@type": "ProfilePage",
            "@id": "https://tech-fa.ca/#webpage",
            url: "https://tech-fa.ca/",
            name: "Ali Fawaz | Software Engineering Arm for Businesses",
            dateModified: "2026-10-13",
            inLanguage: "en",
            mainEntity: { "@id": "https://tech-fa.ca/#ali-fawaz" },
            about: { "@id": "https://tech-fa.ca/#ali-fawaz" },
          },
          {
            "@type": "WebSite",
            "@id": "https://tech-fa.ca/#website",
            name: "Ali Fawaz",
            url: "https://tech-fa.ca/",
            publisher: { "@id": "https://tech-fa.ca/#ali-fawaz" },
            copyrightHolder: { "@id": "https://tech-fa.ca/#organization" },
          },
        ],
      }),
    },
  ],
});

const mobileMenuOpen = ref(false);
const form = ref({
  name: "",
  email: "",
  company: "",
  message: "",
});

const isSubmitting = ref(false);
const submitStatus = ref({
  success: false,
  message: "",
});

const publishedBlogs = usePublishedBlogs();

const comingSoonPosts = [
  {
    slug: "turning-data-into-actionable-business-intelligence",
    title: "Turning Data Into Actionable Business Intelligence",
    excerpt:
      "How modern businesses leverage AI-powered analytics to make smarter decisions and predict trends.",
    date: "Coming Soon",
    category: "Analytics",
    icon: "📊",
    gradient: "bg-gradient-to-br from-green-500 to-teal-600",
    available: false,
  },
  {
    slug: "complete-guide-workflow-automation",
    title: "The Complete Guide to Workflow Automation",
    excerpt:
      "Learn how to identify automation opportunities and measure the ROI of your initiatives.",
    date: "Coming Soon",
    category: "Automation",
    icon: "🤖",
    gradient: "bg-gradient-to-br from-orange-500 to-red-600",
    available: false,
  },
];

const blogPosts = computed(() => {
  const published = publishedBlogs.value || [];
  const taken = new Set(published.map((post) => post.slug));
  return [
    ...published,
    ...comingSoonPosts.filter((post) => !taken.has(post.slug)),
  ];
});

const BLOG_PREVIEW_LIMIT = 10;
const showAllBlogPosts = ref(false);
const visibleBlogPosts = computed(() =>
  showAllBlogPosts.value
    ? blogPosts.value
    : blogPosts.value.slice(0, BLOG_PREVIEW_LIMIT),
);
const hiddenBlogPostCount = computed(() =>
  showAllBlogPosts.value
    ? 0
    : Math.max(0, blogPosts.value.length - BLOG_PREVIEW_LIMIT),
);


const handleSubmit = async () => {
  try {
    isSubmitting.value = true;
    submitStatus.value = { success: false, message: "" };

    if (!form.value.name || !form.value.email || !form.value.message) {
      throw new Error("Please fill in all required fields");
    }

    const response = await $fetch("/api/contact", {
      method: "POST",
      body: { ...form.value, source: "techfa" },
    });

    if (response.status === 200) {
      submitStatus.value = {
        success: true,
        message: "Thank you. I will get back to you soon.",
      };
      form.value = {
        name: "",
        email: "",
        company: "",
        message: "",
      };
    } else {
      throw new Error(response.message || "Failed to send message");
    }
  } catch (error) {
    submitStatus.value = {
      success: false,
      message: error.message || "Something went wrong. Please try again.",
    };
  } finally {
    isSubmitting.value = false;
  }
};

onMounted(() => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });


 

  const initializeChatWidget = () => {
    if (!window.TechFAChatWidget?.init) return;

    window.TechFAChatWidget.init({
      appName: process.env.CHAT_WIDGET_APP_NAME,
      secret: process.env.CHAT_WIDGET_SECRET,
    });
  };

  const existingScript = document.querySelector(
    'script[src="/chat-widget.js"]',
  );

  if (existingScript) {
    initializeChatWidget();
    return;
  }

  const script = document.createElement("script");
  script.src = "/chat-widget.js";
  script.async = true;
  script.onload = initializeChatWidget;
  document.body.appendChild(script);
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
