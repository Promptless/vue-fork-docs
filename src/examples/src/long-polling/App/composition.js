import { ref, onUnmounted } from 'vue'

const API_URL = `https://api.github.com/repos/vuejs/core/commits?per_page=3&sha=main`

export default {
  setup() {
    const commits = ref([])
    const isPolling = ref(false)
    const lastUpdated = ref('')
    let intervalId = null

    async function fetchData() {
      try {
        commits.value = await (await fetch(API_URL)).json()
        lastUpdated.value = new Date().toLocaleTimeString()
      } catch (error) {
        console.error('Failed to fetch:', error)
      }
    }

    function startPolling() {
      fetchData() // fetch immediately
      intervalId = setInterval(fetchData, 3000)
    }

    function stopPolling() {
      if (intervalId) {
        clearInterval(intervalId)
        intervalId = null
      }
    }

    function togglePolling() {
      isPolling.value = !isPolling.value
      if (isPolling.value) {
        startPolling()
      } else {
        stopPolling()
      }
    }

    // Clean up interval when component is unmounted
    onUnmounted(() => {
      stopPolling()
    })

    function truncate(v) {
      const newline = v.indexOf('\n')
      return newline > 0 ? v.slice(0, newline) : v
    }

    function formatDate(v) {
      return v.replace(/T|Z/g, ' ')
    }

    return {
      commits,
      isPolling,
      lastUpdated,
      togglePolling,
      truncate,
      formatDate
    }
  }
}
