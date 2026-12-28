// The public pages work without JavaScript. Only explicit copy commands use the clipboard.
(() => {
  const status = document.querySelector('.notice')
  let timer
  function enable(selector, value, label) {
    const button = document.querySelector(selector)
    if (!button || !value) return
    button.hidden = false
    button.addEventListener('click', async () => {
      clearTimeout(timer)
      try {
        await navigator.clipboard.writeText(value)
        status.textContent = label + ' 복사 완료'
        timer = setTimeout(() => { status.textContent = '' }, 2200)
      } catch {
        window.prompt(label + ' 복사', value)
      }
    })
  }
  enable('[data-copy-page]', document.querySelector('link[rel="canonical"]').href, '링크')
  enable('[data-copy-email]', 'devnest25@gmail.com', '이메일')
})()
