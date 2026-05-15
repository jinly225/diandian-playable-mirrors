
    // end()
    function end() {
      setTimeout(() => {
        $('.end').show()
        $('#heian').show()
        setTimeout(() => {
          flyMoney()
        }, 500)
      }, 200)
    }
    function flyMoney() {
      for (let i = 1; i <= 35; i++) {
        var flyMoney = document.createElement('div')
        flyMoney.classList.add('flyMoney')
        flyMoney.classList.add('flyMoney' + i)
        document.querySelector('.end-qian').appendChild(flyMoney)
        anim(flyMoney)
      }
    }

    function anim(flyMoney) {
      var t = 1
      var imgSrc = 'flyMoney' + t
      $(flyMoney).css({
        background: 'url(' + images[0] + ') no-repeat',
        backgroundSize: '100% 100%',
      })
    }
  