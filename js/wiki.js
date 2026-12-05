(function () {
  var SEARCH = [
    { keys: "main home welcome wiki worlds", href: "index.html" },
    { keys: "characters character roster starring", href: "characters/index.html" },
    { keys: "the one knight hero player", href: "characters/the-one.html" },
    { keys: "leafy ultimate leafy villain guide", href: "characters/leafy.html" },
    { keys: "glubbb almond water party pool ice cream", href: "characters/glubbb.html" },
    { keys: "galamety true form anti void ally", href: "characters/galamety.html" },
    { keys: "subject 07 subject07 lab worker tape personality", href: "characters/subject-07.html" },
    { keys: "void nightmare", href: "characters/galamety.html" },
    { keys: "chapters campaigns worlds leafy green multiverse", href: "campaigns/index.html" },
    { keys: "leafy green world forest leaves of destiny", href: "campaigns/leafy-green-world.html" },
    { keys: "multiverse chaos shards machine", href: "campaigns/multiverse-chaos.html" },
    { keys: "glitch realm outskirts sunlit meadow harbor salt shore core", href: "campaigns/glitch-realm.html" },
    { keys: "ultraverse devourer played as galamety", href: "campaigns/the-ultraverse.html" },
    { keys: "the unknown chapter 10 ch10 mystery sword red sword", href: "campaigns/the-unknown.html" },
    { keys: "locations dungeons areas backrooms leaf town factory", href: "locations/index.html" },
    { keys: "items weapons leaves map gear battery wire ammo sword shards", href: "items/index.html" },
    { keys: "enemies bosses thorn king duchess killer beat abomination shark", href: "enemies/index.html" },
    { keys: "mechanics battle fight act mercy spare difficulty controls save", href: "mechanics/index.html" },
    { keys: "development history credits poio alejandro github v113", href: "development/index.html" }
  ];

  function root() {
    return document.documentElement.getAttribute("data-root") || "";
  }

  function runSearch(q) {
    var t = (q || "").trim().toLowerCase();
    var note = document.getElementById("search-note");
    if (!t) return;
    var hit = SEARCH.find(function (row) {
      if (row.keys.indexOf(t) !== -1) return true;
      return t.split(/\s+/).every(function (word) { return row.keys.indexOf(word) !== -1; });
    });
    if (hit) {
      window.location.href = root() + hit.href;
    } else if (note) {
      note.hidden = false;
      note.textContent = "No article matches that name. Try The One, Leafy, or Glitch Realm.";
    }
  }

  var form = document.getElementById("wiki-search");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("q");
      runSearch(input ? input.value : "");
    });
  }
})();
