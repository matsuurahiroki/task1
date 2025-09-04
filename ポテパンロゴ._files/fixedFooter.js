// DOMContentLoadedイベントを使用して、より早いタイミングで実行
$(document).ready(function() {
  const fixedFooter = $('.js-FixedFooter')
  const fadeSpeed = 200

  function showFixedFooter() {
    fixedFooter.fadeIn(fadeSpeed)
  }

  function hiddenFixedFooter() {
    fixedFooter.fadeOut(fadeSpeed)
  }

  // 初期状態を設定
  const setFooterVisibility = function() {
    const hiddenPosition = $(document).height() - $(window).height() - $('.js-Footer').outerHeight();
    const scrollTop = $(window).scrollTop()
    scrollTop > hiddenPosition ? hiddenFixedFooter() : showFixedFooter()
  }

  // 初期表示時に実行
  setFooterVisibility()

  // スクロール時に実行
  $(window).scroll(function () {
    setFooterVisibility()
  })

  // ウィンドウリサイズ時にも位置を再計算
  $(window).resize(function() {
    setFooterVisibility()
  })
})
