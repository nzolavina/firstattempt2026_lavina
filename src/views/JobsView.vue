<script setup>
const jobs = [
  {
    logo: 'V',
    title: 'Senior Product Designer',
    company: 'TechFlow Systems',
    meta: 'San Francisco, CA',
    match: '98% Match',
    salary: '$140K-$180K',
    type: 'Full-time',
    time: '2 days ago',
  },
  {
    logo: 'L',
    title: 'Frontend Engineer (React)',
    company: 'Lumina Creative',
    meta: 'Remote',
    match: '92% Match',
    salary: '$120K-$155K',
    type: 'Contract',
    time: '5 hours ago',
  },
  {
    logo: 'B',
    title: 'UX Research Lead',
    company: 'Blue Knight Corp',
    meta: 'Austin, TX',
    match: '89% Match',
    salary: '$150K-$200K',
    type: 'Full-time',
    time: '1 week ago',
  },
]
</script>

<template>
  <section class="jobs-page">
    <article class="jobs-card">
      <header class="jobs-topbar">
        <RouterLink to="/passport" class="jobs-icon-btn" aria-label="Go back">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </RouterLink>
        <h1>Job Search</h1>
        <button type="button" class="jobs-icon-btn" aria-label="Notifications">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M12 4a4 4 0 00-4 4v2.7L6.5 13v1h11v-1L16 10.7V8a4 4 0 00-4-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
            <path d="M10 16a2 2 0 004 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>
      </header>

      <main class="jobs-content">
        <div class="search-field">
          <span class="search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1.8" />
              <path d="M16 16l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </span>
          <input type="text" placeholder="Search job title, company..." />
          <button type="button" class="filter-btn" aria-label="Filter jobs">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M5 7h14M8 12h8M10 17h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </button>
        </div>

        <div class="filter-pills">
          <button class="is-active" type="button">Degree</button>
          <button type="button">Skills</button>
          <button type="button">Location</button>
          <button type="button">Industry</button>
        </div>

        <div class="jobs-section-head">
          <h2>Hand-Picked for You</h2>
          <a href="#">See all</a>
        </div>

        <article class="job-item" v-for="job in jobs" :key="job.title">
          <div class="job-item-top">
            <div class="job-logo">{{ job.logo }}</div>
            <div class="job-main">
              <h3>{{ job.title }}</h3>
              <p>{{ job.company }} &middot; {{ job.meta }}</p>
            </div>
            <div class="job-match">{{ job.match }}</div>
          </div>

          <p class="job-meta">{{ job.salary }} &nbsp; {{ job.type }} &nbsp; {{ job.time }}</p>

          <div class="job-actions">
            <RouterLink to="/job-details" class="apply-btn">Apply Now</RouterLink>
            <button type="button" class="save-btn" aria-label="Save job">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M7 4h10v16l-5-2.8L7 20z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </article>
      </main>

      <nav class="bottom-nav" aria-label="Main tabs">
        <RouterLink to="/jobs" class="is-active">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M6 7h12v12H6zM9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M10 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Search
        </RouterLink>
        <RouterLink to="/application-status">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M6 7h12v12H6zM9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M9 12h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Applied
        </RouterLink>
        <a href="#">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <rect x="4" y="5" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M7 18h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Messages
        </a>
        <RouterLink to="/passport">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <circle cx="12" cy="8.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M5 19c1-3 3.3-4.6 7-4.6s6 1.6 7 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Profile
        </RouterLink>
      </nav>
    </article>
  </section>
</template>
