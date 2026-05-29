import { t } from '@packages/locales'
import type { RouteRecordRaw } from 'vue-router'

const consultation: RouteRecordRaw = {
  path: '/consultation',
  name: 'consultation',
  component: () => import('@/layout/default.vue'),
  meta: {
    title: t('system.route.myConsultation'),
    isMenu: true,
 },
  children: [
    {
        path: 'list',
        name: 'consultationList',
        component: () => import('@/views/consultation/list/index.vue'),
        meta: {
            title: t('system.route.consultationList'),
            isMenu: true,
         },
    },
    {
        path: 'add',
        name: 'consultationAdd',
        component: () => import('@/views/consultation/add/index.vue'),
        meta: {
            title: t('system.route.consultationRecord'),
            hideMenu: true,
        },
    },
    {
        path: 'record',
        name: 'consultationRecord',
        component: () => import('@/views/consultation/record/index.vue'),
        meta: {
            title: t('system.route.consultationRecord'),
            isMenu: true,
        },
    },
    {
        path: 'report',
        name: 'consultationReport',
        component: () => import('@/views/report/detail.vue'),
        meta: {
            title: t('system.route.consultationRecord'),
            hideMenu: true,
        },
    },
    {
        path: 'write-report',
        name: 'writeReport',
        component: () => import('@/views/report/index.vue'),
        meta: {
            title: t('system.route.writeReport'),
            hideMenu: true,
        },
    },
    {
        path: 'progress',
        name: 'consultationProgress',
        component: () => import('@/views/consultation/progress/index.vue'),
        meta: {
            hideMenu: true,
        },
    },
  ],

}

export default consultation
