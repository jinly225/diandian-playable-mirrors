
    var hiddenProperty =
      'hidden' in document
        ? 'hidden'
        : 'webkitHidden' in document
        ? 'webkitHidden'
        : 'mozHidden' in document
        ? 'mozHidden'
        : null
    var visibilityChangeEvent = hiddenProperty.replace(/hidden/i, 'visibilitychange')
    var onVisibilityChange = function () {
      if (!document[hiddenProperty]) {
        // document.title = '激活状态';
        if (haha == 1) {
          window.audio.bgm.play()
        }
      } else {
        // document.title = '离开页面啦';
        window.audio.bgm.stop()
      }
    }
    document.addEventListener(visibilityChangeEvent, onVisibilityChange)
  