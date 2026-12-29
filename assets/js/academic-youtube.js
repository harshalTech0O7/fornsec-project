(function () {
  var player = document.getElementById('youtube-featured-player');
  var buttons = document.querySelectorAll('.youtube-sidebar-item[data-video-id]');
  if (!player || !buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var videoId = btn.getAttribute('data-video-id');
      if (!videoId) return;

      var title = btn.getAttribute('data-video-title') || 'FORnSEC Solutions YouTube Video';
      player.src = 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&rel=0';
      player.title = title;

      buttons.forEach(function (item) {
        var isCurrent = item === btn;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
    });
  });
})();
