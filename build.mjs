import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import * as esbuild from 'esbuild';
import postcss from 'postcss';
import tailwind from 'tailwindcss';

const dev = process.argv.includes('--dev');
const read = path => readFileSync(path, 'utf8');
const components = ["ProjectIllustration", "Modal", "ImageViewer", "VideoPlayer", "Experiments", "GameGuideExamples", "RagEvidenceWalkthrough", "ProjectDetails", "ProjectCarousel", "Experience", "About", "ChipScene"];
const sources = [
  'js/state.js',
  ...readdirSync('js/data').filter(f => f.endsWith('.js') && f !== 'projects.js').map(f => 'js/data/' + f),
  'js/data/projects.js',
  ...components.map(name => 'js/components/' + name + '.jsx'),
  'js/app.jsx',
];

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
        writeFileSync('dist/css/site.css', esbuild.transformSync(styles, { loader: 'css', minify: !dev }).code);
        writeFileSync('dist/index.html', html);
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
  await esbuild.build(options);
}
