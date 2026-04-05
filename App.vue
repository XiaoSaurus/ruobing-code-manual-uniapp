<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style>
/* 全局样式 */
page {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background-color: #f5f5f5;
}

/* 主题色变量 */
:root {
  --primary-yellow: #FFD93D;
  --primary-gray: #6B7280;
  --primary-white: #FFFFFF;
  --primary-light-blue: #E3F2FD;
  --text-dark: #1F2937;
  --text-gray: #9CA3AF;
  --border-gray: #E5E7EB;
}
</style>
