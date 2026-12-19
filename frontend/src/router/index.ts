import { createRouter, createWebHistory } from 'vue-router'

import { useAuthStore } from '@/stores/auth.store'

const router = createRouter({

  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [

    // Authentication Layout

    {
      path: '/',

      component: () => import('@/components/AuthContainer.vue'),

      children: [

        {
          path: '',
          redirect: '/login',
        },

        {
          path: 'login',
          name: 'login',

          component: () =>import('@/views/auth/LoginView.vue'),

          meta: {
              title: 'Sign In',
          },
        },

        {
          path: 'register',
          name: 'register',

          component: () => import('@/views/auth/RegisterView.vue'),

          meta: {
            title: 'Create Account',
          },
        },

      ],

    },

    // Dashboard Layout

    {
      path: '/',

      component: () =>
        import('@/components/DashboardContainer.vue'),

      meta: {
        requiresAuth: true,
      },

      children: [

        {
          path: 'dashboard',
          name: 'dashboard',

          component: () =>
            import('@/views/dashboard/DashboardView.vue'),

          meta: {
            title: 'Dashboard',
          },
        },

        {
          path: 'workspaces',
          name: 'workspaces',

          component: () =>
            import('@/views/workspaces/WorkspacesView.vue'),

          meta: {
            title: 'Workspaces',
          },
        },
        {
          path: 'invitations/management',
          name: 'invitation-management',

          component: () =>
            import('@/views/invitations/InvitationManagementView.vue'),

          meta: {
            title: 'Invitation Management',
          },
        },
        {
          path: 'invitations/received',
          name: 'received-invitations',

          component: () =>
            import('@/views/invitations/ReceivedInvitationsView.vue'),

          meta: {
            title: 'Received Invitations',
          },
        },

      ],
    },

  ],

})

// Authentication Guard

router.beforeEach((to) => {

  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {

    return { name: 'login' }

  }

  if (
    authStore.isAuthenticated &&
    (to.name === 'login' || to.name === 'register')
  ) {

    return { name: 'dashboard' }

  }

  return true

})

router.afterEach((to, _from, failure) => {

  if (failure) return

  const pageTitle = typeof to.meta.title === 'string'
    ? to.meta.title
    : 'Workspace'

  document.title = pageTitle === 'Workspace'
    ? 'Workspace'
    : `${pageTitle} | Workspace`

})

export default router