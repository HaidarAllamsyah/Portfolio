import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const outputDirectory = join(process.cwd(), 'dist');
const publicDirectory = join(process.cwd(), 'public');
const scriptPath = join(outputDirectory, 'portfolio.js');
const stylesheetPath = join(outputDirectory, 'portfolio.css');
const htmlPath = join(outputDirectory, 'portfolio.html');
const pagesHtmlPath = join(process.cwd(), 'index.html');

const [bundledScript, bundledStylesheet] = await Promise.all([
  readFile(scriptPath, 'utf8'),
  readFile(stylesheetPath, 'utf8'),
]);

async function getPublicAssetPaths(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedPaths = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = join(directory, entry.name);
      return entry.isDirectory()
        ? getPublicAssetPaths(entryPath)
        : [entryPath];
    })
  );
  return nestedPaths.flat();
}

const publicAssetPaths = await getPublicAssetPaths(publicDirectory);
const rebasePublicAssetUrls = (content, publicPrefix) =>
  publicAssetPaths.reduce((result, assetPath) => {
    const publicPath = `/${relative(publicDirectory, assetPath).split(sep).join('/')}`;
    return result.replaceAll(publicPath, `${publicPrefix}${publicPath}`);
  }, content);

const createHtml = (publicPrefix) => {
  const script = rebasePublicAssetUrls(bundledScript, publicPrefix);
  const stylesheet = rebasePublicAssetUrls(bundledStylesheet, publicPrefix);

  const siteUrl = 'https://haidarallamsyah.github.io/Portfolio/';
  const siteTitle = 'Haidar Allamsyah — 3D Artist / 3D Generalist';
  const siteDescription =
    'Portfolio of Haidar Allamsyah, a 3D Artist / 3D Generalist exploring immersive digital experiences.';
  const ogImage = `${siteUrl}images/projects/lho-awas/THUMBNAIL.jpg`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${siteDescription}" />
    <meta name="theme-color" content="#0a0a0a" />
    <link rel="icon" type="image/svg+xml" href="${publicPrefix}/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${siteUrl}" />
    <meta property="og:title" content="${siteTitle}" />
    <meta property="og:description" content="${siteDescription}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${siteTitle}" />
    <meta name="twitter:description" content="${siteDescription}" />
    <meta name="twitter:image" content="${ogImage}" />
    <title>${siteTitle}</title>
    <style>${stylesheet}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${script}</script>
  </body>
</html>
`;
};

await Promise.all([
  writeFile(htmlPath, createHtml('.'), 'utf8'),
  writeFile(pagesHtmlPath, createHtml('./public'), 'utf8'),
]);
await Promise.all([rm(scriptPath), rm(stylesheetPath)]);
console.log(`Created ${htmlPath} and ${pagesHtmlPath}`);
