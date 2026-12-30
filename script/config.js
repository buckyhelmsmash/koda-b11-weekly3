/* requirejs */
var CONFIG_SCRIPT = document.currentScript;
require.config({
  baseUrl: CONFIG_SCRIPT.getAttribute("data-baseurl") || "script/",
  paths: {
    jquery: "https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min",
    axios: "https://cdn.jsdelivr.net/npm/axios@1.7.9/dist/axios.min",
    moment: "https://cdn.jsdelivr.net/npm/moment@2.30.1/min/moment.min",
    lodash: "https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min",
    env: "env",

    "env-fallback": "env.example",
  },
  shim: {
    axios: { exports: "axios" },
    moment: { exports: "moment" },
    lodash: { exports: "_" },
    env: { exports: "TMDB_TOKEN" },
  },
  waitSeconds: 30,
});

/* env fallback */
function loadEnv(done) {
  require(["env"], done, function () {
    require(["env-fallback"], done);
  });
}

/* page entry */
function boot(page) {
  require(["jquery", "components/layout", page], function ($, layout, entry) {
    $(function () {
      layout.render($("body"));
      if (entry && typeof entry.init === "function") entry.init();
    });
  });
}
