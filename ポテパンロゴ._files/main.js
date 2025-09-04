var POTEPANCAMP = POTEPANCAMP || {};
POTEPANCAMP.HAMBURGER_MENU = {
  init: function () {
    if (!this.setParams()) return;
    this.prepare();
    this.bindEvents();
  },
  setParams: function () {
    this.$hamburgerMenu = $('.jsc-hamburger');
    this.$hamburgerList = $('.jsc-hamburger-list');
    this.$siteHeader = $('.site-header');
    this.siteHeaderHeight = this.$siteHeader.outerHeight();
    this.hamburgerListHeight = this.$hamburgerList.outerHeight();
    this.scrollMenu();
    if (this.$hamburgerMenu.length == 0) return false;
    return true;
  },
  prepare: function () {},
  bindEvents: function () {
    this.$hamburgerMenu.on('click', $.proxy(this.toggleMenu, this));
    this.$hamburgerList.on('click', $.proxy(this.toggleMenu, this));
  },
  toggleMenu: function () {
    $('.js-FixedFooter').toggleClass('FixedFooter--is-hidden');
    this.$hamburgerMenu.toggleClass('is-active');
    this.$hamburgerList.toggleClass('is-active');
    var self = this;
    $(window).resize(function () {
      self.scrollMenu();
    });
  },
  scrollMenu: function () {
    var self = this;
    if (window.innerHeight < self.siteHeaderHeight + self.hamburgerListHeight) {
      self.$hamburgerList.addClass('is-scroll');
    } else {
      self.$hamburgerList.removeClass('is-scroll');
    }
  }
};

POTEPANCAMP.CAROUSEL = {
  init: function () {
    this.bindEvents();
    this.sliderSetting();
  },
  bindEvents: function () {
    var $self = this;
    $(window).resize(function () {
      $self.sliderSetting();
    });
  },
  sliderSetting: function () {
    let width = $(window).width();
    const slickClass = $('#js-slickSlider')

    if (width <= 767) {
      $('.PickUpInterview__background').width(width - 80);
      $('.PickUpInterview__background').height((width - 80) / 1.7);
      slickClass.not('.slick-initialized').slick({
        arrows: true,
        dots: true,
        slidesToShow: 1,
        autoplay: false,
        infinite: true,
      });
    } else {
      function unslick(listID) {
        $(`${listID}.slick-initialized`).slick('unslick');
      }
      unslick('#js-slickSlider');
      $('.PickUpInterview__background').height(0);
    }
  }
};

POTEPANCAMP.CAROUSEL_FOR_PARTNER_CORPORATIONS = {
  init: function () {
    this.sliderSetting();
  },
  sliderSetting: function () {
    const partnerCorporations = $("#js-PartnerCorporation")

    partnerCorporations.slick({
      arrows: false,
      dots: true,
      slidesToShow: 1,
      autoplay: false,
      autoplaySpeed: 3000,
      infinite: true
    });

    partnerCorporations.on("inview", function (event, isInView) {
      $(this).slick("slickSetOption", "autoplay", isInView, isInView);
    });
  }
};

POTEPANCAMP.CAROUSEL_FOR_USER_VOICES = {
  init: function () {
    this.sliderSetting();
  },
  sliderSetting: function () {
    const userVoices = $('#js-UserVoices')

    userVoices.slick({
      arrows: true,
      slidesToShow: 1,
      centerMode: true,
      draggable: false,
      variableWidth: true,
      responsive: [
        {
          breakpoint: 414,
          settings: {
            draggable: true
          }
        }
      ]
    });
  }
};

POTEPANCAMP.PLAN_NAV = {
  SLIDE_SPEED: 800,
  OFFSET_Y: -50,
  init: function () {
    this.setParams();
    this.prepare();
    this.bindEvent();
  },
  setParams: function () {
    this.$htmlBody = $('html, body');
    this.$scrollTriggers = $('.jsc-smooth-scroll');
  },
  prepare: function () {
    if (location.hash != "") {
      this.moveCourse(location.hash, false);
    }
  },
  bindEvent: function () {
    var self = this;
    this.$scrollTriggers.each(function () {
      var $this = $(this);
      $this.on('click', function (e) {
        e.preventDefault();
        self.moveCourse($(this).attr('href'), true);
      });
    });
  },
  moveCourse: function (id, isAnimate) {
    if (!id) return;
    var $target = $(id);
    if ($target.length === 0) return;
    var courseTop = $target.offset().top + this.OFFSET_Y;
    this.$htmlBody.animate({
      scrollTop: courseTop
    }, isAnimate ? this.SLIDE_SPEED : 0);
  }
}

POTEPANCAMP.PAGE_TOP = {
  init: function () {
    this.setParams();
    this.bindEvent();
  },
  setParams: function () {
    this.$pageTopButton = $('.jsi-page-top');
  },
  bindEvent: function () {
    this.$pageTopButton.click(function () {
      $('html,body').animate({
        scrollTop: 0
      }, '800');
      return false;
    })
  }
}

POTEPANCAMP.ACCORDION = {
  init: function () {
    this.setParams();
    this.bindEvent();
  },
  setParams: function () {
    this.$accordion = $('.FaqBlock__border, .WebProductionFaqBlock__border');
  },
  bindEvent: function () {
    this.$accordion.each(function () {
      var $myself = $(this);
      $myself.click(function () {
        var $selectedContents = $myself.prev();
        var $selectedTitle = $selectedContents.prev();
        if ($selectedContents.is(':hidden')) {
          if ($selectedContents.is(':animated')) {
            return;
          }
          $selectedContents.slideDown(500);
          $selectedTitle.addClass('visible');
        }
        if ($selectedContents.is(':visible')) {
          if ($selectedContents.is(':animated')) {
            return;
          }
          $selectedContents.slideUp(500);
          $selectedTitle.removeClass('visible');
        }
      })
    })
  }
}

POTEPANCAMP.RECRUIT_CONTACT_FORM = {
  init: function () {
    this.setParams();
    this.prepare();
    this.bindEvent();
  },
  setParams: function () {
    this.$inputCompany = $('#recruitContactForm #company');
    this.$inputName = $('#recruitContactForm #name');
    this.$inputEmail = $('#recruitContactForm #email');
    this.$inputPhone = $('#recruitContactForm #phone');
    this.$inputAgreement = $('#recruitContactForm #agreement');
    this.$errorMessageCompany= $("#recruitContactForm #company_error");
    this.$errorMessageName= $("#recruitContactForm #name_error");
    this.$errorMessageEmail = $("#recruitContactForm #email_error");
    this.$errorMessagePhone = $("#recruitContactForm #phone_error");
    this.$requiredInput = $('#recruitContactForm input:required');
    this.$sendButton = $('#recruitContactForm #recruitContactButton');
  },
  prepare: function () {
    this.isEnabledSendButton();
  },
  bindEvent: function () {
    this.$requiredInput.on('input', $.proxy(this.isEnabledSendButton, this));
    this.$inputAgreement.on('click', $.proxy(this.isEnabledSendButton, this));
    this.$sendButton.on('click', $.proxy(function (e) {
      e.preventDefault();
      this.submit();
    }, this));
  },
  submit() {
    var result = this.checkInput();
    if (result === true) {
      document.recruitContactForm.submit();
    }
  },
  isEnabledSendButton: function () {
    var isEnable = this.$inputAgreement.prop("checked");
    this.$requiredInput.each(function () {
      isEnable = isEnable && !!$(this).val();
    });
    this.$sendButton.prop('disabled', !isEnable);
  },
  checkInput: function () {
    var result = true;
    var company = this.$inputCompany.val();
    var name = this.$inputName.val();
    var email = this.$inputEmail.val();
    var phone = this.$inputPhone.val().replace(/[━.*‐.*―.*－.*\–.*ー.*\-]/gi, '');

    this.$inputCompany.removeClass("inp_error");
    this.$inputName.removeClass("inp_error");
    this.$inputEmail.removeClass("inp_error");
    this.$inputPhone.removeClass("inp_error");
    this.$errorMessageCompany.empty();
    this.$errorMessageName.empty();
    this.$errorMessageEmail.empty();
    this.$errorMessagePhone.empty();

    if (company == "") {
      this.$errorMessageCompany.html("会社名を入力してください。");
      this.$inputCompany.addClass("inp_error");
      result = false;
    }

    if (name == "") {
      this.$errorMessageName.html("担当者名を入力してください。");
      this.$inputName.addClass("inp_error");
      result = false;
    }

    if (email == "") {
      this.$errorMessageEmail.html("メールアドレスを入力してください。");
      this.$inputEmail.addClass("inp_error");
      result = false;
    } else if (!email.match(/^([a-zA-Z0-9])+([a-zA-Z0-9\._-])*@([a-zA-Z0-9_-])+([a-zA-Z0-9\._-]+)+$/)) {
      this.$errorMessageEmail.html("正しいメールアドレスを入力してください。");
      this.$inputEmail.addClass("inp_error");
      result = false;
    } else if (email.length > 255) {
      this.$errorMessageEmail.html("メールアドレスは255文字以内で入力してください。");
      this.$inputEmail.addClass("inp_error");
      result = false;
    }

    if (phone == "") {
      this.$errorMessagePhone.html("電話番号を入力してください。");
      this.$inputPhone.addClass("inp_error");
      result = false;
    } else if (!phone.match(/^[0-9]+$/)) {
      this.$errorMessagePhone.html("正しい電話番号を入力してください。");
      this.$inputPhone.addClass("inp_error");
      result = false;
    }

    return result;
  }
}

$(function () {
  POTEPANCAMP.HAMBURGER_MENU.init();
  POTEPANCAMP.CAROUSEL.init();
  POTEPANCAMP.CAROUSEL_FOR_PARTNER_CORPORATIONS.init();
  POTEPANCAMP.CAROUSEL_FOR_USER_VOICES.init();
  POTEPANCAMP.PLAN_NAV.init();
  POTEPANCAMP.PAGE_TOP.init();
  POTEPANCAMP.ACCORDION.init();
  POTEPANCAMP.RECRUIT_CONTACT_FORM.init();
});
$(window).on('load', function () {});
