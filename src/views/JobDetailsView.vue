<template>
  <section class="job-details-page">
    <article class="job-details-card">
      <header class="job-details-topbar">
        <RouterLink to="/jobs" class="jobs-icon-btn" aria-label="Back to jobs">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </RouterLink>
        <h1>Job Details</h1>
        <button type="button" class="jobs-icon-btn" aria-label="Share job">
          <svg viewBox="0 0 24 24" focusable="false">
            <circle cx="18" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <circle cx="6" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <circle cx="18" cy="19" r="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M8 12l8-6M8 12l8 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </button>
      </header>

      <main class="job-details-content">
        <section class="job-hero">
          <div class="job-hero-logo">TF</div>
          <h2>Senior Product Designer</h2>
          <p>TechFlow Inc. &middot; San Francisco, CA</p>
          <p class="job-hero-sub">Posted 2 days ago &middot; 142 applicants</p>
        </section>

        <section class="match-card">
          <div>
            <h3>Passport Match Score</h3>
            <p>Based on your verified skills and experience</p>
          </div>
          <div class="match-score">85%</div>
        </section>

        <section class="detail-section">
          <h3>Skill Match Analysis</h3>
          <h4>Matched Skills (6)</h4>
          <div class="chip-row">
            <span>React Basics</span>
            <span>Motion Design</span>
          </div>
          <h4>Potential Gaps (2)</h4>
          <div class="chip-row chip-row-muted">
            <span>React Basics</span>
            <span>Motion Design</span>
          </div>
        </section>

        <section class="detail-section">
          <h3>About the Role</h3>
          <p>
            We are looking for a Senior Product Designer to join our core product team. You will be
            responsible for leading the design of new features from concept to execution, working
            closely with engineering and product management.
          </p>
          <ul>
            <li>Drive the design vision for our flagship platform.</li>
            <li>Collaborate with cross-functional teams to define requirements.</li>
            <li>Create high-fidelity prototypes and design specifications.</li>
            <li>Mentor junior designers and contribute to our design system.</li>
          </ul>
        </section>

        <section class="detail-section">
          <h3>Location</h3>
          <div class="location-map">
            <span>San Francisco, CA</span>
          </div>
        </section>
      </main>

      <footer class="job-details-footer">
        <RouterLink to="/instant-application" class="details-apply-btn">
          Apply with Career Passport
        </RouterLink>
        <button type="button" class="save-btn" aria-label="Save job">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M7 4h10v16l-5-2.8L7 20z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          </svg>
        </button>
      </footer>
    </article>
  </section>
</template>
