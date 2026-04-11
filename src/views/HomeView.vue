<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const signIn = () => {
  router.push('/passport')
}
</script>

<template>
  <section class="login-page">
    <article class="login-card">
      <p class="login-title">Career Passport</p>

      <div class="hero-banner">
        <div class="hero-overlay">
          <h1>Welcome Back</h1>
          <p>Access your professional network and career tools.</p>
        </div>
      </div>

      <nav class="audience-tabs" aria-label="Audience tabs">
        <button type="button" class="is-active">Alumni</button>
        <button type="button">Employer</button>
        <button type="button">Staff</button>
      </nav>

      <form class="signin-form" @submit.prevent="signIn">
        <label class="field-label" for="email">Email or ID</label>
        <div class="field-wrap">
          <span class="field-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M4 6h16v12H4z" fill="none" stroke="currentColor" stroke-width="1.8" />
              <path d="M4 8l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" />
            </svg>
          </span>
          <input id="email" type="text" placeholder="Enter your email or ID" />
        </div>

        <label class="field-label" for="password">Password</label>
        <div class="field-wrap">
          <span class="field-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
              <path d="M8 10V8a4 4 0 018 0v2" fill="none" stroke="currentColor" stroke-width="1.8" />
            </svg>
          </span>
          <input id="password" type="password" placeholder="--------" />
          <button type="button" class="icon-button" aria-label="Show password">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8" />
              <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8" />
            </svg>
          </button>
        </div>

        <a href="#" class="forgot-link">Forgot Password?</a>

        <button class="signin-btn" type="submit">Sign In <span aria-hidden="true">↪</span></button>

        <div class="divider"><span>Or continue with</span></div>

        <button type="button" class="social-btn">
          <span class="social-icon google">G</span>
          Sign in with Google
        </button>

        <button type="button" class="social-btn">
          <span class="social-icon">⌘</span>
          Single Sign-On (SSO)
        </button>
      </form>

      <footer class="card-footer">
        <p>New to Career Passport? <a href="#">Request Access</a></p>
        <ul>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
          <li><a href="#">Support</a></li>
        </ul>
      </footer>
    </article>
  </section>
</template>
