
    $('.end-in').on('click', function () {
      window.audio.down.play()
      openURL()
    })

    $('.head').on('click', function () {
      window.audio.down.play()
      openURL()
    })

    $('.icon').on('click', function () {
      window.audio.down.play()
      openURL()
    })
    function openURL() {
      var u = navigator.userAgent
      var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1
      var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)
      if (isAndroid) {
        // mraid.open('https://galaxystore.samsung.com/detail/com.esports.bingo.android')
        mraid.open()
      } else if (isiOS) {
        // mraid.open('https://apps.apple.com/us/app/id1608990036')
        mraid.open()
      } else {
        mraid.open()
      }
    }
  