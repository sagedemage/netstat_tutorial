import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Netstat Tutorial",
  description: "This is a guide to use the netstat cli on a Linux server.",
  base: "/netstat_tutorial/",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/sagedemage/netstat_tutorial/' }
    ]
  }
})
