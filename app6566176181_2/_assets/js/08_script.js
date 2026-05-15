
    var haha = 0
    var qq = 0
    var spin = 1

    $('.dizuo').click(function () {
      if (spin === 1) {
        haha = 1
        spin = 7
        $('.zhuanpan1-shou,.zhuanpan1-spin').hide()
        window.audio.bgm.play()
        window.audio.down.play()
        Diyici()
      }
    })

    function Diyici() {
      window.audio.zhuanpan.play()
      $('.zhuanpan-da').addClass('zhuanpan1d')
      $('.zhuanpan-xiao').addClass('zhuanpan1x')
      setTimeout(function () {
        window.audio.jiangli.play()
        window.audio.zhuanpan.stop()
        $('.zhuanpan-guang').show()
        setTimeout(function () {
          window.audio.guangqian.play()
          window.audio.zuanshi.play()
          window.audio.qiqiqi.play()
          $('.freespin-qvyv').show()
          setTimeout(function () {
            $('.zhuanpan-guang').hide()
            $('.dizuo').addClass('dizuo-xiaoshi')
            $('.zhuanpan-qvyv').addClass('zhuanpan-d1')
            setTimeout(function () {
              $('.con,.spin').show()
              $('.zhuanpan-qvyv').addClass('zhuanpan-d2')
              setTimeout(function () {
                spin = 2
              }, 500)
            }, 500)
          }, 2500)
        }, 1000)
      }, 4000)
    }

    $('.spin').click(function () {
      if (spin === 2) {
        window.audio.down.play()
        spin = 7
        $('.spin').css('background-image', spina[3])
        $('.shou').hide()
        Dierci()
      } else if (spin === 3) {
        window.audio.down.play()
        spin = 7
        $('.spin').css('background-image', spina[4])
        $('.shou').hide()
        Disanci()
      }
    })
    function Dierci() {
      setTimeout(function () {
        window.audio.gundong.play()
      }, 400)
      setTimeout(function () {
        window.audio.guang1.play()
        setTimeout(function () {
          window.audio.guang2.play()
          setTimeout(function () {
            window.audio.guang3.play()
            setTimeout(function () {
              window.audio.guang4.play()
              setTimeout(function () {
                window.audio.guang5.play()
                setTimeout(function () {
                  window.audio.jiangli.play()
                  setTimeout(function () {
                    window.audio.qian.play()
                  }, 300)
                }, 500)
              }, 200)
            }, 200)
          }, 200)
        }, 200)
      }, 2800)

      $('.qvyv1').addClass('qvyvd')
      setTimeout(function () {
        $('.qvyv2').addClass('qvyvd')
        setTimeout(function () {
          $('.qvyv3').addClass('qvyvd')
          setTimeout(function () {
            $('.qvyv4').addClass('qvyvd')
            setTimeout(function () {
              $('.qvyv5').addClass('qvyvd')
              setTimeout(function () {
                window.audio.gundong.stop()
              }, 3000)
            }, 200)
          }, 200)
        }, 200)
      }, 200)

      setTimeout(function () {
        $('.jiangli1-1,.jiangli1-11').css('background-image', JiangLi[1])
        $('.jiangli1-2,.jiangli1-12').css('background-image', JiangLi[2])
        $('.jiangli1-3,.jiangli1-13').css('background-image', JiangLi[0])
      }, 2505)
      setTimeout(function () {
        $('.jiangli2-1,.jiangli2-11').css('background-image', JiangLi[6])
        $('.jiangli2-2,.jiangli2-12').css('background-image', JiangLi[2])
        $('.jiangli2-3,.jiangli2-13').css('background-image', JiangLi[7])
      }, 2705)
      setTimeout(function () {
        $('.jiangli3-1,.jiangli3-11').css('background-image', JiangLi[5])
        $('.jiangli3-2,.jiangli3-12').css('background-image', JiangLi[2])
        $('.jiangli3-3,.jiangli3-13').css('background-image', JiangLi[7])
      }, 2905)
      setTimeout(function () {
        $('.jiangli4-1,.jiangli4-11').css('background-image', JiangLi[1])
        $('.jiangli4-2,.jiangli4-12').css('background-image', JiangLi[2])
        $('.jiangli4-3,.jiangli4-13').css('background-image', JiangLi[5])
      }, 3105)
      setTimeout(function () {
        $('.jiangli5-1,.jiangli5-11').css('background-image', JiangLi[0])
        $('.jiangli5-2,.jiangli5-12').css('background-image', JiangLi[2])
        $('.jiangli5-3,.jiangli5-13').css('background-image', JiangLi[4])
      }, 3305)
      setTimeout(function () {
        qianF()
        $('.guang6,.guang7,.guang8,.guang9,.guang10').show()
        setTimeout(function () {
          $(
            '.jiangli1-2,.jiangli1-12,.jiangli2-2,.jiangli2-12,.jiangli3-2,.jiangli3-12,.jiangli4-2,.jiangli4-12,.jiangli5-2,.jiangli5-12'
          ).addClass('jiangli-xiaoshi')
        }, 100)
        setTimeout(function () {
          $('.tiaoqian1').addClass('tiaoqian-f')
          setTimeout(function () {
            window.audio.qian.play()
          }, 900)
          setTimeout(function () {
            app.temp = 50
            qq = qq + 50
            countToNumber(qq, 500, '.00')
            $('.guang').addClass('guang-xiaoshi')
            setTimeout(function () {
              $('.guang').removeClass('guang-xiaoshi').hide()
            }, 300)
          }, 900)
          setTimeout(function () {
            $('.tiaoqian2').addClass('tiaoqian-f')
            setTimeout(function () {
              window.audio.qian.play()
            }, 900)
            setTimeout(function () {
              $('.tiaoqian3').addClass('tiaoqian-f')
              setTimeout(function () {
                window.audio.qian.play()
              }, 900)
              setTimeout(function () {
                $('.tiaoqian4').addClass('tiaoqian-f')
                setTimeout(function () {
                  window.audio.qian.play()
                }, 900)
                setTimeout(function () {
                  $('.tiaoqian5').addClass('tiaoqian-f')
                  setTimeout(function () {
                    window.audio.qian.play()
                  }, 900)
                  setTimeout(function () {
                    clearInterval(qiantime)
                    spin = 3
                    $('.spin').css('background-image', spina[1])
                    $('.shou').show()
                    $('.qvyv').removeClass('qvyvd')
                  }, 1000)
                }, 100)
              }, 100)
            }, 100)
          }, 100)
        }, 2000)
      }, 4000)
    }

    function Disanci() {
      setTimeout(function () {
        window.audio.gundong.play()
      }, 400)
      setTimeout(function () {
        window.audio.guang1.play()
        setTimeout(function () {
          window.audio.guang2.play()
          setTimeout(function () {
            window.audio.guang3.play()
            setTimeout(function () {
              window.audio.guang4.play()
              setTimeout(function () {
                window.audio.guang5.play()
                setTimeout(function () {
                  window.audio.jiangli.play()
                  setTimeout(function () {
                    window.audio.qian.play()
                  }, 300)
                  window.audio.zuanshi.play()
                  window.audio.qiqiqi.play()
                }, 500)
              }, 200)
            }, 200)
          }, 200)
        }, 200)
      }, 2800)

      setTimeout(function () {
        $('.jiangli1-2,.jiangli1-12').removeClass('jiangli-xiaoshi')
      }, 1125)
      $('.qvyv1').addClass('qvyvd')
      setTimeout(function () {
        $('.qvyv2').addClass('qvyvd')
        setTimeout(function () {
          $('.jiangli2-2,.jiangli2-12').removeClass('jiangli-xiaoshi')
        }, 1125)
        setTimeout(function () {
          $('.qvyv3').addClass('qvyvd')
          setTimeout(function () {
            $('.jiangli3-2,.jiangli3-12').removeClass('jiangli-xiaoshi')
          }, 1125)
          setTimeout(function () {
            $('.qvyv4').addClass('qvyvd')
            setTimeout(function () {
              $('.jiangli4-2,.jiangli4-12').removeClass('jiangli-xiaoshi')
            }, 1125)
            setTimeout(function () {
              $('.qvyv5').addClass('qvyvd')
              setTimeout(function () {
                $('.jiangli5-2,.jiangli5-12').removeClass('jiangli-xiaoshi')
              }, 1125)
              setTimeout(function () {}, 2000)
            }, 200)
          }, 200)
        }, 200)
      }, 200)

      setTimeout(function () {
        $('.jiangli1-1,.jiangli1-11').css('background-image', JiangLi[0])
        $('.jiangli1-2,.jiangli1-12').css('background-image', JiangLi[0])
        $('.jiangli1-3,.jiangli1-13').css('background-image', JiangLi[0])
      }, 2505)
      setTimeout(function () {
        $('.jiangli2-1,.jiangli2-11').css('background-image', JiangLi[0])
        $('.jiangli2-2,.jiangli2-12').css('background-image', JiangLi[0])
        $('.jiangli2-3,.jiangli2-13').css('background-image', JiangLi[0])
      }, 2705)
      setTimeout(function () {
        $('.jiangli3-1,.jiangli3-11').css('background-image', JiangLi[0])
        $('.jiangli3-2,.jiangli3-12').css('background-image', JiangLi[0])
        $('.jiangli3-3,.jiangli3-13').css('background-image', JiangLi[0])
      }, 2905)
      setTimeout(function () {
        $('.jiangli4-1,.jiangli4-11').css('background-image', JiangLi[0])
        $('.jiangli4-2,.jiangli4-12').css('background-image', JiangLi[0])
        $('.jiangli4-3,.jiangli4-13').css('background-image', JiangLi[0])
      }, 3105)
      setTimeout(function () {
        $('.jiangli5-1,.jiangli5-11').css('background-image', JiangLi[0])
        $('.jiangli5-2,.jiangli5-12').css('background-image', JiangLi[0])
        $('.jiangli5-3,.jiangli5-13').css('background-image', JiangLi[0])
      }, 3305)
      setTimeout(function () {
        jiangF()
        $('.guang').show()
        setTimeout(function () {
          window.audio.guang.play()
          $('.siqian-qvyv').show()
          setTimeout(function () {
            $('.siqian-qvyv').addClass('siqian-xiaoshi')
            setTimeout(function () {
              window.audio.qian.play()
              app.temp = 4000
              qq = qq + 4000
              countToNumber(qq, 500, '.00')
              setTimeout(function () {
                console.log('游戏结束')
                end()
                setTimeout(function () {
                  window.audio.jingxi.play()
                }, 500)
              }, 500)
            }, 1000)
          }, 1500)
        }, 2000)
      }, 4000)
    }
  