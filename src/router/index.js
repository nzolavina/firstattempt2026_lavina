import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import WorkView from '../views/WorkView.vue'
import PassportView from '../views/PassportView.vue'
import JobsView from '../views/JobsView.vue'
import JobDetailsView from '../views/JobDetailsView.vue'
import InstantApplicationView from '../views/InstantApplicationView.vue'
import ApplicationStatusView from '../views/ApplicationStatusView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/work',
    name: 'work',
    component: WorkView,
  },
  {
    path: '/passport',
    name: 'passport',
    component: PassportView,
  },
  {
    path: '/jobs',
    name: 'jobs',
    component: JobsView,
  },
  {
    path: '/job-details',
    name: 'job-details',
    component: JobDetailsView,
  },
  {
    path: '/instant-application',
    name: 'instant-application',
    component: InstantApplicationView,
  },
  {
    path: '/application-status',
    name: 'application-status',
    component: ApplicationStatusView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
