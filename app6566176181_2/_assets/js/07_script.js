
    function countToNumber(number, duration, suffix) {
      console.log('数字进行增加')
      $({
        count: number - app.temp,
      }).animate(
        {
          count: number,
        },
        {
          duration: duration ? duration : 1000,
          easing: 'swing',
          step: function (now) {
            $('.moneytext').text('$' + Math.floor(now * 100) / 100)
          },
          complete: function () {
            countingFromZero = false
            $('.moneytext').text('$' + Math.floor(number * 100) / 100 + suffix)
            $('.card').each(function () {
              if (!$(this).hasClass('open')) {
                $(this).css({
                  pointerEvents: 'auto',
                })
              }
            })
          },
        }
      )
    }
  