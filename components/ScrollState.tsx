// Runs while the HTML is parsed, so a reload in the middle of the page shows the
// small logo straight away instead of waiting for React.
// - data-scrolled: the page is scrolled, the logo is docked.
// - data-animate: enabled after load, so the restored state does not animate.
const script = `(function () {
  var root = document.documentElement;
  function update() { root.toggleAttribute("data-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("load", function () {
    update();
    setTimeout(function () { root.setAttribute("data-animate", ""); }, 100);
  });
  update();
})();`;

export default function ScrollState() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
