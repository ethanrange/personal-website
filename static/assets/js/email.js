/* Builds mailto links at runtime so the address never appears as plain text
   in the HTML. The address is stored base64-encoded in data-e. */
(function () {
  var links = document.querySelectorAll("a[data-e]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var addr = atob(a.getAttribute("data-e"));
    a.href = "mailto:" + addr;
    if (a.hasAttribute("data-show")) a.textContent = addr;
  }
})();
