const API_URL = `https://api.github.com/repos/vuejs/core/commits?per_page=3&sha=main`

export default {
  data: () => ({
    commits: [],
    isPolling: false,
    lastUpdated: '',
    intervalId: null
  }),

  beforeUnmount() {
    // Clean up interval when component is unmounted
    this.stopPolling()
  },

  methods: {
    async fetchData() {
      try {
        this.commits = await (await fetch(API_URL)).json()
        this.lastUpdated = new Date().toLocaleTimeString()
      } catch (error) {
        console.error('Failed to fetch:', error)
      }
    },
    startPolling() {
      this.fetchData() // fetch immediately
      this.intervalId = setInterval(() => this.fetchData(), 3000)
    },
    stopPolling() {
      if (this.intervalId) {
        clearInterval(this.intervalId)
        this.intervalId = null
      }
    },
    togglePolling() {
      this.isPolling = !this.isPolling
      if (this.isPolling) {
        this.startPolling()
      } else {
        this.stopPolling()
      }
    },
    truncate(v) {
      const newline = v.indexOf('\n')
      return newline > 0 ? v.slice(0, newline) : v
    },
    formatDate(v) {
      return v.replace(/T|Z/g, ' ')
    }
  }
}
