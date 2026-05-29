import { getAccessToken, getLoginPath } from '@packages/utils'
import { createRouter, createWebHistory } from 'vue-router'

import consultation from './modules/consultation'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  strict: true,
  scrollBehavior: () => ({ left: 0, top: 0 }),
  routes: [
    consultation,

    {
      path: '/',
      redirect: '/consultation/list',
    },

    {
      path: '/:pathMatch(.*)*',
      component: () => import('./not-fund/404.vue'),
    },
    {
      path: '/401',
      component: () => import('./not-fund/401.vue'),
    },

    {
      path: '/auth-redirect',
      component: () => import('@lightsoft/web-components-vue3/dist/zs-auth-redirect.js'),
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const accessToken = getAccessToken() || {}

  if (!Reflect.ownKeys(accessToken).length && to.path !== '/auth-redirect') {
    window.location.href = getLoginPath()
  } else {
    next()
  }
})

export default router
