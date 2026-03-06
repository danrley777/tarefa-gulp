const { src, dest, series, parallel, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const through2 = require('through2');
const fs = require('fs');
const path = require('path');
const sizeOf = require('image-size');
const { finished } = require('stream/promises');

const paths = {
  styles: {
    src: 'src/scss/**/*.scss',
    dest: 'build/css'
  },
  scripts: {
    src: 'src/js/**/*.js',
    dest: 'build/js'
  },
  images: {
    src: '*.{jpg,jpeg,png,gif,svg,webp}',
    dest: 'build/images'
  }
};

function clean(done) {
  fs.rmSync('build', { recursive: true, force: true });
  done();
}

function styles() {
  return src(paths.styles.src)
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(cleanCSS())
    .pipe(concat('main.min.css'))
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.styles.dest));
}

function scripts() {
  return src(paths.scripts.src)
    .pipe(sourcemaps.init())
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe(sourcemaps.write('.'))
    .pipe(dest(paths.scripts.dest));
}

async function images() {
  const { default: imagemin } = await import('gulp-imagemin');
  const stream = src(paths.images.src)
    .pipe(imagemin())
    .pipe(dest(paths.images.dest));

  await finished(stream);
}

function imageSpecs(done) {
  const specs = [];

  return src(paths.images.src)
    .pipe(
      through2.obj((file, enc, cb) => {
        const dimensions = sizeOf(file.path);

        specs.push({
          arquivo: path.basename(file.path),
          formato: path.extname(file.path).replace('.', '').toLowerCase(),
          largura: dimensions.width,
          altura: dimensions.height,
          tamanhoKB: Number((file.stat.size / 1024).toFixed(2))
        });

        cb(null, file);
      })
    )
    .on('finish', () => {
      fs.mkdirSync(paths.images.dest, { recursive: true });
      fs.writeFileSync(
        path.join(paths.images.dest, 'especificacoes-imagens.json'),
        JSON.stringify(specs, null, 2),
        'utf8'
      );
      done();
    });
}

function watchFiles() {
  watch(paths.styles.src, styles);
  watch(paths.scripts.src, scripts);
  watch(paths.images.src, series(images, imageSpecs));
}

const build = series(clean, parallel(styles, scripts), series(images, imageSpecs));

exports.clean = clean;
exports.sass = styles;
exports.js = scripts;
exports.imagens = series(images, imageSpecs);
exports.build = build;
exports.default = series(build, watchFiles);
