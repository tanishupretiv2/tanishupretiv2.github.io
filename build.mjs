import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import sharp from 'sharp';
import { cpSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import * as esbuild from 'esbuild';
import postcss from 'postcss';
import tailwind from 'tailwindcss';

const dev = process.argv.includes('--dev');
const read = path => readFileSync(path, 'utf8');
function writeBundle(dir, name, ext, contents) {
  const hash = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  const file = `${name}.${hash}.${ext}`;
  const previous = new RegExp(`^${name}(?:\\.[a-f0-9]{12})?\\.${ext}$`);
  for (const entry of readdirSync('dist/' + dir)) {
    if (entry !== file && previous.test(entry)) unlinkSync('dist/' + dir + entry);
  }
  writeFileSync('dist/' + dir + file, contents);
  return './' + dir + file;
}
let compiledCss;
const components = ["ProjectIllustration", "Modal", "ImageViewer", "VideoPlayer", "Experiments", "GameGuideExamples", "RagEvidenceWalkthrough", "ProjectDetails", "ProjectCarousel", "Experience", "About", "ChipScene"];
const dataFiles = [
  ...readdirSync('js/data').filter(f => f.endsWith('.js') && f !== 'projects.js').map(f => 'js/data/' + f),
  'js/data/projects.js',
];
const sources = [
  'js/state.js',
  ...dataFiles,
  ...components.map(name => 'js/components/' + name + '.jsx'),
  'js/app.jsx',
];

async function writeProjectPages(html) {
  // Read the same classic-script bindings used by the carousel, including computed thumbnails.
  const projects = runInNewContext(dataFiles.map(read).join('\n;\n') +
    '\n;PROJECTS.map((p, i) => ({ ...p, description: PROJECT_DESCRIPTIONS[i] ?? p.caseStudy?.description }))');
  const origin = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const seen = new Set();
  for (const { slug, name, description, thumbnail } of projects) {
    if (!/^[a-z0-9-]+$/.test(slug) || seen.has(slug) || !name || !description || !thumbnail) {
      throw new Error('Invalid or duplicate project for social sharing: ' + slug);
    }
    seen.add(slug);
    const path = `projects/${slug}/`;
    const url = new URL(path, origin).href;
    const dir = 'dist/' + path;
    mkdirSync(dir, { recursive: true });
    await sharp(thumbnail).rotate().resize(1200, 630, { fit: 'contain', background: '#050506' })
      .flatten({ background: '#050506' }).jpeg({ quality: 92 }).toFile(dir + 'preview.jpg');

    const title = escape(name);
    const values = { title, description: escape(description), url, image: url + 'preview.jpg', 'image:alt': title };
    const page = html
      .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
      .replace(/<link rel="canonical" href="[^"]+" \/>/, `<link rel="canonical" href="${url}" />`)
      .replace(/(<meta (?:name|property)="(?:og:|twitter:)?(title|description|url|image|image:alt)" content=")[^"]*/g,
        (_, prefix, key) => prefix + values[key])
      .replace('<body>', () => `<body>
    <noscript>
      <h1>${title}</h1><p>${values.description}</p>
      <a href="${url}preview.jpg">View project image</a>
      <a href="/?project=${slug}">Open case study with JavaScript enabled</a>
    </noscript>`);
    writeFileSync(dir + 'index.html', page);
  }
}

mkdirSync('dist/css', { recursive: true });
cpSync('assets', 'dist/assets', { recursive: true });
const options = {
  entryPoints: ['portfolio.jsx'], outfile: 'dist/app.js', bundle: true, minify: !dev,
  define: { 'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production') },
  plugins: [{
    name: 'portfolio',
    setup(build) {
      build.onResolve({ filter: /^portfolio\.jsx$/ }, () => ({ path: 'portfolio.jsx', namespace: 'site' }));
      build.onLoad({ filter: /.*/, namespace: 'site' }, async () => {
        const html = read('index.html');
        const jsx = sources.map(read).join('\n;\n');
        const css = ['styles', 'case-study', 'experiments'].map(name => 'css/' + name + '.css');
        const utilities = await postcss([tailwind({ content: [{ raw: html + jsx, extension: 'jsx' }] })])
          .process('@tailwind base; @tailwind components; @tailwind utilities;', { from: undefined });
        const styles = [utilities.css, ...css.map(read)].join('\n');
        compiledCss = esbuild.transformSync(styles, { loader: 'css', minify: !dev }).code;
        if (dev) {
          writeFileSync('dist/css/site.css', compiledCss);
          writeFileSync('dist/index.html', html);
        }
        return {
          contents: "import React from 'react'; import ReactDOM from 'react-dom/client';\n" + jsx,
          loader: 'jsx', resolveDir: process.cwd(), watchFiles: ['index.html', ...sources, ...css],
        };
      });
    },
  }],
};
if (dev) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'dist', host: '127.0.0.1' });
  console.log('http://127.0.0.1:' + port);
} else {
  const { outputFiles } = await esbuild.build({ ...options, write: false, legalComments: 'inline' });
  const script = writeBundle('', 'app', 'js', outputFiles[0].contents);
  const stylesheet = writeBundle('css/', 'site', 'css', compiledCss);
  const html = read('index.html')
    .replace('<head>', '<head>\n    <base href="/" />')
    .replace(/\.\/app\.js(?:\?[^"]*)?/, script)
    .replace('./css/site.css', stylesheet);
  writeFileSync('dist/index.html', html);
  await writeProjectPages(html);
}
