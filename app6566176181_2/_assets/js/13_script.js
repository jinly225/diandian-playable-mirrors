
    function checkReady() {
      if (mraid.getState() === 'loading') {
        mraid.addEventListener('ready', mraidIsReady)
      } else {
        mraidIsReady()
      }
    }

    function mraidIsReady() {
      mraid.removeEventListener('ready', mraidIsReady)
    }

    checkReady()
  