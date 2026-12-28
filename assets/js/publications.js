// Publications: show or hide a paper's BibTeX entry, and copy it.
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.classList.contains('js-bibtex')) {
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      panel.hidden = !panel.hidden;
      t.setAttribute('aria-expanded', String(!panel.hidden));
    } else if (t.classList.contains('js-bibtex-copy')) {
      var text = t.parentNode.querySelector('pre').textContent;
      var done = function () { t.textContent = 'Copied'; setTimeout(function () { t.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done); }
    }
  });
})();
