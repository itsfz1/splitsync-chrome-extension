let isSyncing = false;

function getScrollPercent() {
  const h = document.documentElement;
  const b = document.body;
  const scrollHeight = h.scrollHeight || b.scrollHeight;
  const clientHeight = h.clientHeight;
  const scrollableDistance = scrollHeight - clientHeight;
  
  if (scrollableDistance <= 0) return 0;
  
  return (h.scrollTop || b.scrollTop) / scrollableDistance;
}

function setScrollPercent(percent) {
  const h = document.documentElement;
  const b = document.body;
  const scrollHeight = h.scrollHeight || b.scrollHeight;
  const scrollTo = percent * (scrollHeight - h.clientHeight);
  
  isSyncing = true;
  window.scrollTo({
    top: scrollTo,
    behavior: 'auto'
  });
  
  setTimeout(() => {
    isSyncing = false;
  }, 50);
}

function handleScroll() {
  if (isSyncing) return;

  if (!chrome.runtime?.id) {
    window.removeEventListener('scroll', handleScroll);
    return;
  }

  try {
    const scrollPercent = getScrollPercent();
    chrome.runtime.sendMessage({
      type: 'SCROLL_UPDATE',
      scrollPercent: scrollPercent
    }).catch(err => {
      if (err.message.includes('context invalidated')) {
        window.removeEventListener('scroll', handleScroll);
      } else {
        console.warn('[SplitSync] Message failed:', err.message);
      }
    });
  } catch (e) {
    console.error('[SplitSync] Scroll handling error:', e);
    window.removeEventListener('scroll', handleScroll);
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });

if (chrome.runtime?.id) {
  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === 'SYNC_SCROLL') {
      setScrollPercent(message.scrollPercent);
    }
  });
}
