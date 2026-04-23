<template>
  <section class="passport-page">
    <article class="passport-card">
      <header class="passport-topbar">
        <h1>Career Passport</h1>
        <button type="button" class="top-icon" aria-label="Settings">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M10.6 2h2.8l.5 2.1c.5.2 1 .4 1.5.7l2-.9 2 2-1 2c.3.5.5 1 .7 1.5l2.1.5v2.8l-2.1.5c-.2.5-.4 1-.7 1.5l1 2-2 2-2-.9c-.5.3-1 .5-1.5.7l-.5 2.1h-2.8l-.5-2.1c-.5-.2-1-.4-1.5-.7l-2 .9-2-2 .9-2c-.3-.5-.5-1-.7-1.5L2 13.4v-2.8l2.1-.5c.2-.5.4-1 .7-1.5l-.9-2 2-2 2 .9c.5-.3 1-.5 1.5-.7z" fill="none" stroke="currentColor" stroke-width="1.4" />
            <circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </button>
      </header>

      <main class="passport-content">
        <section class="profile-block">
          <div class="avatar-wrap">
            <div class="avatar-photo">
              <img
                src="/avatars/profile-random.jpg"
                alt="Profile photo"
                loading="lazy"
              />
            </div>
            <button type="button" class="camera-dot" aria-label="Edit profile image">+</button>
          </div>
          <h2>Alex Johnson</h2>
          <p>Verified Alumnus <span aria-hidden="true">&middot;</span> Class of 2020</p>

          <button type="button" class="cv-btn">
            <span class="cv-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.7" />
                <path d="M15 3v4h4" fill="none" stroke="currentColor" stroke-width="1.7" />
                <path d="M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
              </svg>
            </span>
            Generate Professional CV
          </button>
        </section>

        <section class="stats-grid" aria-label="Profile stats">
          <article>
            <p class="stat-value">3.9</p>
            <p class="stat-label">GPA</p>
          </article>
          <article>
            <p class="stat-value">12</p>
            <p class="stat-label">Certificates</p>
          </article>
          <article>
            <p class="stat-value">5</p>
            <p class="stat-label">Honors</p>
          </article>
        </section>

        <section class="dashboard-section">
          <div class="section-head">
            <h3>Academic Honors</h3>
            <a href="#">View All</a>
          </div>

          <article class="honor-card">
            <div class="honor-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M7 3h4l1 4-3 3-3-3zM13 3h4l1 4-3 3-3-3z" fill="none" stroke="currentColor" stroke-width="1.5" />
                <circle cx="12" cy="15" r="4" fill="none" stroke="currentColor" stroke-width="1.7" />
                <path d="M12 13.2l1 2 2.2.2-1.7 1.4.5 2.1-2-1.1-2 1.1.5-2.1-1.7-1.4 2.2-.2z" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h4>Dean's List</h4>
              <p>Awarded for 6 consecutive semesters</p>
            </div>
          </article>

          <article class="honor-card">
            <div class="honor-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <circle cx="12" cy="9" r="4" fill="none" stroke="currentColor" stroke-width="1.7" />
                <path d="M9.4 12.3L8 21l4-2.2 4 2.2-1.4-8.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
                <path d="M12 6.8l.7 1.3 1.4.2-1 1 .2 1.5-1.3-.7-1.3.7.2-1.5-1-1 1.4-.2z" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h4>Summa Cum Laude</h4>
              <p>Top 1% of the graduating class</p>
            </div>
          </article>
        </section>

        <section class="dashboard-section skills-section">
          <div class="section-head">
            <h3>Professional Skills</h3>
            <a href="#">Edit</a>
          </div>

          <div class="skills-wrap">
            <span>Product Strategy</span>
            <span>Data Analysis</span>
            <span>SQL</span>
            <span>Python</span>
            <span>Project Management</span>
            <span>UX Research</span>
            <button type="button">+ Add Skill</button>
          </div>
        </section>
      </main>

      <nav class="bottom-nav" aria-label="Main tabs">
        <RouterLink to="/passport" class="is-active">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M6 7h12v12H6zM9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M10 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Passport
        </RouterLink>
        <a href="#">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <circle cx="9" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M3.8 18c.8-2.7 2.8-4.2 5.2-4.2s4.4 1.5 5.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M15 8h5M17.5 5.5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Network
        </a>
        <RouterLink to="/jobs">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <rect x="4" y="6" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M8 6V4h8v2" fill="none" stroke="currentColor" stroke-width="1.8" />
          </svg>
          Jobs
        </RouterLink>
        <a href="#">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <rect x="4" y="5" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M7 18h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          Messages
        </a>
      </nav>
    </article>
  </section>
</template>
