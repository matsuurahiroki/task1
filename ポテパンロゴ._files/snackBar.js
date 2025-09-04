const snackBar = $('.SnackBar')
const timeOfKeepOpenBar = 6000

function openSnackBar(message) {
  snackBar.find(".SnackBar__message").text(message)

  // アニメーションのコントロールのため時間差でスタイルを付与
  const classForFadeInStep1 = 'SnackBar--fade-in-step1'
  const classForFadeInStep2 = 'SnackBar--fade-in-step2'
  const classForFadeInStep3 = 'SnackBar--fade-in-step3'
  if (!snackBar.hasClass(classForFadeInStep1)) {
    snackBar.addClass(classForFadeInStep1)
    setTimeout(() => {
      snackBar.addClass(classForFadeInStep2)
      snackBar.addClass(classForFadeInStep3)
    }, 10)

    setTimeout(() => {
      snackBar.removeClass(classForFadeInStep3)
      setTimeout(() => {
        snackBar.removeClass(classForFadeInStep2)
        snackBar.removeClass(classForFadeInStep1)
      }, 100)
    }, timeOfKeepOpenBar)
  }
}
