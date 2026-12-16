const { src, dest, watch, series } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const postcss = require("gulp-postcss");
const cssnano = require("cssnano");
const browsersync = require("browser-sync").create();

// Compile + minify SCSS (only entry files, not partials)
function scssTask() {
  return src(["css/*.scss", "!css/_*.scss"])
    .pipe(sass().on("error", sass.logError))
    .pipe(postcss([cssnano()]))
    .pipe(dest("css"));
}

function browsersyncServe(cb) {
  browsersync.init({ server: { baseDir: "." }, open: false });
  cb();
}

function browsersyncReload(cb) {
  browsersync.reload();
  cb();
}

function watchTask() {
  watch("*.html", browsersyncReload);
  watch("css/**/*.scss", series(scssTask, browsersyncReload));
  watch("js/**/*.js", browsersyncReload);
}

exports.build = scssTask;
exports.default = series(scssTask, browsersyncServe, watchTask);
