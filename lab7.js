/*global $*/
$(document).ready(function () {
  "use strict";
  var $track = $("#gallery-track"),
    $pager = $("#gallery-pager"),
    $status = $("#gallery-status"),
    $prev = $("#gallery-prev"),
    $next = $("#gallery-next"),
    total = $(".gallery-slide").length,
    perView = 3,
    pages = 1,
    current = 0;

  function getPerView() {
    if (window.innerWidth <= 600) {
      return 1;
    }
    return 3;
  }

  function update() {
    $track.css("transform", "translateX(-" + (current * 100) + "%)");
    $pager.find(".gallery-dot").removeClass("active");
    $pager.find(".gallery-dot").eq(current).addClass("active");
    $status.text("Страница " + (current + 1) + " из " + pages);
    $prev.prop("disabled", current === 0);
    $next.prop("disabled", current === pages - 1);
  }

  function buildPager() {
    var i,
      $dot;
    $pager.empty();
    for (i = 0; i < pages; i = i + 1) {
      $dot = $("<button></button>");
      $dot.attr("type", "button");
      $dot.attr("data-page", i);
      $dot.attr("aria-label", "Страница " + (i + 1));
      $dot.addClass("gallery-dot");
      if (i === current) {
        $dot.addClass("active");
      }
      $pager.append($dot);
    }
  }

  function initGallery() {
    perView = getPerView();
    pages = Math.ceil(total / perView);
    if (current > pages - 1) {
      current = pages - 1;
    }
    if (current < 0) {
      current = 0;
    }
    buildPager();
    update();
  }

  $prev.on("click", function (event) {
    event.preventDefault();
    if (current > 0) {
      current = current - 1;
      update();
    }
  });

  $next.on("click", function (event) {
    event.preventDefault();
    if (current < pages - 1) {
      current = current + 1;
      update();
    }
  });

  $pager.on("click", ".gallery-dot", function (event) {
    var page;
    event.preventDefault();
    page = parseInt($(event.currentTarget).attr("data-page"), 10);
    if (page >= 0 && page < pages) {
      current = page;
      update();
    }
  });

  $(window).on("resize", function () {
    var nextPerView = getPerView();
    if (nextPerView !== perView) {
      perView = nextPerView;
      pages = Math.ceil(total / perView);
      if (current > pages - 1) {
        current = pages - 1;
      }
      if (current < 0) {
        current = 0;
      }
      buildPager();
      update();
    }
  });

  initGallery();
});
