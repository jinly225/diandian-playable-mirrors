
    ;(function (a) {
      var hiddenPropertyName = ''
      var visibilityChangeEventName = ''
      if (typeof document.hidden !== 'undefined') {
        hiddenPropertyName = 'hidden'
        visibilityChangeEventName = 'visibilitychange'
      } else {
        if (typeof document.mozHidden !== 'undefined') {
          hiddenPropertyName = 'mozHidden'
          visibilityChangeEventName = 'mozvisibilitychange'
        } else {
          if (typeof document.msHidden !== 'undefined') {
            hiddenPropertyName = 'msHidden'
            visibilityChangeEventName = 'msvisibilitychange'
          } else {
            if (typeof document.webkitHidden !== 'undefined') {
              hiddenPropertyName = 'webkitHidden'
              visibilityChangeEventName = 'webkitvisibilitychange'
            }
          }
        }
      }
      var onVisibilityChange = function (e) {
        if (document[hiddenPropertyName]) {
          Howler.mute(true)
        } else {
          Howler.mute(false)
        }
      }
      document.addEventListener(visibilityChangeEventName, onVisibilityChange, false)
    })(window)
  