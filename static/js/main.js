$(document).ready(function () {
  var $mainSlider = $('.slider-main');
  var $navSlider  = $('.slider-nav');
  var $navItems   = $navSlider.find('.slide-nav-item');
  var slideCount  = $mainSlider.find('.slide-item').length;
  var useFlexNav  = slideCount <= 5;

  var mainOpts = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    lazyLoad: 'ondemand',
    adaptiveHeight: false,
  };
  if (!useFlexNav) mainOpts.asNavFor = '.slider-nav';
  $mainSlider.slick(mainOpts);

  if (useFlexNav) {
    $navSlider.addClass('nav-flex-mode');
    $navItems.on('click', function () {
      var idx = $(this).index();
      $mainSlider.slick('slickGoTo', idx);
    });
    $mainSlider.on('afterChange', function (e, slick, currentIndex) {
      $navItems.removeClass('slick-current').eq(currentIndex).addClass('slick-current');
    });
    $navItems.eq(0).addClass('slick-current');
  } else {
    $navSlider.slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      asNavFor: '.slider-main',
      focusOnSelect: true,
      arrows: false,
      centerMode: false,
      infinite: true,
      variableWidth: false,
      responsive: [
        { breakpoint: 768, settings: { slidesToShow: 5 } },
        { breakpoint: 480, settings: { slidesToShow: 4 } },
      ],
    });
  }

  $('.slider-prev').on('click', function () {
    $mainSlider.slick('slickPrev');
  });

  $('.slider-next').on('click', function () {
    $mainSlider.slick('slickNext');
  });

  Fancybox.bind('[data-fancybox="gallery"]', {
    Toolbar: {
      display: {
        left: ['infobar'],
        middle: [],
        right: ['slideshow', 'fullscreen', 'thumbs', 'close'],
      },
    },
    Thumbs: {
      autoStart: false,
    },
    caption: function (fancybox, slide) {
      return slide.captionEl
        ? slide.captionEl.innerHTML
        : slide.$trigger && slide.$trigger.dataset.caption
        ? slide.$trigger.dataset.caption
        : '';
    },
  });

  $('a[href^="#"]').on('click', function (e) {
    var target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate(
        { scrollTop: target.offset().top - 70 },
        500
      );
    }
  });

});
