(function () {
  function getAllDetails() {
    return Array.from(document.querySelectorAll('section details'));
  }

  function setAllDetails(open) {
    getAllDetails().forEach(function (el) { el.open = open; });
  }

  var expandBtn = document.getElementById('expandAll');
  var collapseBtn = document.getElementById('collapseAll');

  if (expandBtn) {
    expandBtn.addEventListener('click', function () { setAllDetails(true); });
  }
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () { setAllDetails(false); });
  }

  // Improve skip-link like behavior and focus target after anchor navigation
  function focusTargetFromHash() {
    if (!location.hash) return;
    var target = document.getElementById(location.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  window.addEventListener('hashchange', focusTargetFromHash);
  window.addEventListener('DOMContentLoaded', focusTargetFromHash);
})();