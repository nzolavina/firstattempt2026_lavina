<template>
  <section class="status-page">
    <article class="status-card">
      <header class="status-topbar">
        <RouterLink to="/jobs" class="status-top-icon" aria-label="Back to jobs">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </RouterLink>
        <h1>Application Status</h1>
        <button type="button" class="status-top-icon" aria-label="More options">
          <svg viewBox="0 0 24 24" focusable="false">
            <circle cx="12" cy="6" r="1.8" fill="currentColor" />
            <circle cx="12" cy="12" r="1.8" fill="currentColor" />
            <circle cx="12" cy="18" r="1.8" fill="currentColor" />
          </svg>
        </button>
      </header>

      <main class="status-content">
        <section class="status-hero">
          <div class="status-logo">G</div>
          <h2>Senior Software Engineer</h2>
          <p>Google &middot; Mountain View, CA</p>
          <div class="status-pill">In Progress</div>
        </section>

        <section class="progress-track" aria-label="Application stages">
          <div class="stage is-done"><span></span><label>Applied</label></div>
          <div class="stage is-done"><span></span><label>Viewed</label></div>
          <div class="stage is-done"><span></span><label>Shortlisted</label></div>
          <div class="stage is-current"><span></span><label>Interview</label></div>
          <div class="stage"><span></span><label>Hired</label></div>
        </section>

        <section class="recruiter-note">
          <div class="recruiter-head">
            <div class="recruiter-avatar">SJ</div>
            <div>
              <h3>Sarah Jenkins</h3>
              <p>Senior Technical Recruiter</p>
            </div>
            <button type="button" aria-label="Open message">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M4 6h16v11H8l-4 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
          <p class="recruiter-text">
            Hi Alex! Great news - the team was really impressed with your portfolio. We'd like to move
            forward with a technical interview. Are you available this Thursday?
          </p>
        </section>

        <section class="events-section">
          <h3>Timeline of Events</h3>
          <ul>
            <li>
              <strong>Interview Invitation Sent</strong>
              <span>Today, 10:45 AM</span>
            </li>
            <li>
              <strong>Application Shortlisted</strong>
              <span>Yesterday, 02:15 PM</span>
            </li>
            <li>
              <strong>Resume Viewed by Hiring Manager</strong>
              <span>Oct 24, 2023</span>
            </li>
            <li>
              <strong>Application Submitted</strong>
              <span>Oct 22, 2023</span>
            </li>
          </ul>
        </section>
      </main>

      <nav class="bottom-nav" aria-label="Main tabs">
        <RouterLink to="/jobs">
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <rect x="4" y="6" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M8 6V4h8v2" fill="none" stroke="currentColor" stroke-width="1.8" />
          </svg>
          Jobs
        </RouterLink>
        <RouterLink to="/application-status" class="is-active">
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
