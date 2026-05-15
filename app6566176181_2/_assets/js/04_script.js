
    let app = {
      mql: window.matchMedia('(orientation: portrait)'),
      father: document.querySelector('#father'),
    }
    $(document).ready(function () {
      setSize()

      function setSize() {
        var u = navigator.userAgent
        var mql = window.matchMedia('(orientation: portrait)')
        // ------------------------------------------
        app.dw = getScreenSize().width //获取屏幕的宽
        app.dh = getScreenSize().height //获取屏幕的高
        var ad_width = 375 //自定义的宽
        var ad_height = 667 //自定义的高
        app.vw = 0 //设置vw的初始值
        app.vh = 0 //设置vh的初始值
        if (app.dw < app.dh) {
          //如果说屏幕的宽小于屏幕的高
          document.body.setAttribute('id', 'vertical') //给body添加vertical，添加相应的样式
          if (app.dw / app.dh < ad_width / ad_height) {
            //屏幕的宽高比小于自定义的宽高比
            app.vw = app.dw //vw的宽等于屏幕的宽
            app.vh = (ad_height * app.dw) / ad_width //vh等于自定义高×屏幕宽÷自定义宽
          } else {
            app.vh = app.dh //vh高等于屏幕高
            app.vw = (app.dh * ad_width) / ad_height //vw等于屏幕高×自定义宽÷自定义高
          }
        } else {
          document.body.setAttribute('id', 'horizontal')
          if (app.dw / app.dh < ad_height / ad_width) {
            app.vh = (app.dw * ad_width) / ad_height
            app.vw = app.dw
          } else {
            app.vw = (app.dh * ad_height) / ad_width
            app.vh = app.dh
          }
        }
        //app.main id为main的dom（整体部分）
        app.father.style.width = app.vw + 'px'
        app.father.style.height = app.vh + 'px'

        app.min_width = app.vw < app.vh ? app.vw : app.vh //判断最终的width
        app.f = app.min_width / 10 //最终的rem
        document.querySelector('html').style.fontSize = app.f + 'px' //html的rem
      }
      app.mql.addListener(setSize)
      window.onresize = function () {
        setSize()
      }
    })

    // kuan gao
    function getScreenSize() {
      if (window.screenSize && window.screenSize.width && window.screenSize.height) {
        return {
          width: window.screenSize.width,
          height: window.screenSize.height,
        }
      } else {
        return {
          width: document.documentElement.clientWidth || window.innerWidth,
          height: document.documentElement.clientHeight || window.innerHeight,
        }
      }
    }
  