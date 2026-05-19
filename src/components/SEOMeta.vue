<template>
  <!-- Component handles meta tags through useHead composable -->
</template>

<script setup lang="ts">
import { useHead } from '@vueuse/head'
import { computed } from 'vue'

interface Props {
  title?: string
  description?: string
  keywords?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogUrl?: string
  canonicalUrl?: string
  type?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'website',
})

const siteTitle = 'TodoApp - Manage Your Tasks Efficiently'
const defaultDescription =
  'A modern task management application built with Vue, featuring real-time updates and intuitive task management.'
const defaultImage = computed(() => `${typeof window !== 'undefined' ? window.location.origin : ''}/og-image.png`)
const defaultUrl = computed(() => (typeof window !== 'undefined' ? window.location.href : ''))

const headConfig = computed(() => ({
  title: props.title ? `${props.title} | ${siteTitle}` : siteTitle,
  meta: [
    {
      name: 'description',
      content: props.description || defaultDescription,
    },
    ...(props.keywords ? [{ name: 'keywords', content: props.keywords }] : []),
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
    { charset: 'UTF-8' },
    { property: 'og:type', content: props.type },
    { property: 'og:title', content: props.ogTitle || props.title || siteTitle },
    {
      property: 'og:description',
      content: props.ogDescription || props.description || defaultDescription,
    },
    { property: 'og:image', content: props.ogImage || defaultImage.value },
    { property: 'og:url', content: props.ogUrl || defaultUrl.value },
    { property: 'og:site_name', content: siteTitle },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: props.ogTitle || props.title || siteTitle },
    {
      name: 'twitter:description',
      content: props.ogDescription || props.description || defaultDescription,
    },
    { name: 'twitter:image', content: props.ogImage || defaultImage.value },
    { name: 'author', content: 'TodoApp Team' },
    { name: 'theme-color', content: '#3b82f6' },
    { name: 'apple-mobile-web-app-capable', content: 'yes' },
    { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
  ],
  link: props.canonicalUrl ? [{ rel: 'canonical', href: props.canonicalUrl }] : [],
}))

useHead(headConfig)
</script>
