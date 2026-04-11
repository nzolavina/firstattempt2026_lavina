<template>
  <section class="instant-page">
    <article class="instant-card">
      <header class="instant-topbar">
        <RouterLink to="/job-details" class="jobs-icon-btn" aria-label="Back to job details">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </RouterLink>
        <h1>Instant Application</h1>
        <button type="button" class="jobs-icon-btn" aria-label="More options">
          <svg viewBox="0 0 24 24" focusable="false">
            <circle cx="12" cy="6" r="1.8" fill="currentColor" />
            <circle cx="12" cy="12" r="1.8" fill="currentColor" />
            <circle cx="12" cy="18" r="1.8" fill="currentColor" />
          </svg>
        </button>
      </header>

      <main class="instant-content">
        <section class="instant-profile">
          <div class="instant-avatar">AK</div>
          <h2>Alex Knight</h2>
          <p class="instant-verified">Verified Student</p>
          <p>Master of Computer Science</p>
        </section>

        <section class="instant-box">
          <h3>University of Tech Verification</h3>
          <p>
            This profile has been officially verified by the university registrar's office for the 2023-2024
            academic year.
          </p>
          <a href="#">View Credentials</a>
        </section>

        <section class="instant-section">
          <h3>Academic Records</h3>
          <article class="record-item">
            <div class="record-icon">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="1.7" />
                <path d="M15 3v4h4" fill="none" stroke="currentColor" stroke-width="1.7" />
              </svg>
            </div>
            <div class="record-copy">
              <h4>Official Transcript.pdf</h4>
              <p>Uploaded Oct 12, 2023</p>
            </div>
            <button type="button" class="record-action" aria-label="Download transcript">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M12 4v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                <path d="M8.5 11.5L12 15l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M5 18h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>
          </article>

          <article class="record-item">
            <div class="record-icon">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M4 9l8-4 8 4-8 4z" fill="none" stroke="currentColor" stroke-width="1.8" />
                <path d="M7 11v4c0 1.8 2.2 3 5 3s5-1.2 5-3v-4" fill="none" stroke="currentColor" stroke-width="1.8" />
              </svg>
            </div>
            <div class="record-copy">
              <h4>Bachelor Degree Certificate.pdf</h4>
              <p>Uploaded Aug 05, 2023</p>
            </div>
            <button type="button" class="record-action" aria-label="Download certificate">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M12 4v11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                <path d="M8.5 11.5L12 15l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M5 18h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>
          </article>
        </section>

        <section class="instant-section">
          <div class="section-row">
            <h3>Cover Letter</h3>
            <a href="#">Edit</a>
          </div>
          <div class="cover-letter-box">
            Dear Hiring Committee, I am writing to express my strong interest in the Research Assistant
            position. My Master's in Computer Science has provided me with a deep foundation in algorithm
            design and machine learning, which I am eager to apply to your current project. I have previously
            worked on several collaborative academic papers and value the rigor of university research...
          </div>
        </section>
      </main>

      <footer class="instant-footer">
        <button type="button" class="instant-preview-btn">
          Preview Application
        </button>
        <button type="button" class="instant-submit-btn">
          Submit Application
        </button>
      </footer>
    </article>
  </section>
</template>
