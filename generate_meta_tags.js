import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Make sure to run this after vite build.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const siteUrl = 'https://iederees-create.github.io/3D-Portfolio/';

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function generateHtml(urlPath, title, description, image) {
  const fullUrl = siteUrl + urlPath;
  const imageUrl = image ? (image.startsWith('http') ? image : siteUrl + image.replace(/^\//, '')) : '';
  
  // Create the meta tags block
  const metaTags = `
    <!-- Dynamic Open Graph Tags -->
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${fullUrl}" />
    
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${fullUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    ${imageUrl ? `<meta property="og:image" content="${imageUrl}" />` : ''}
    
    <meta name="twitter:card" content="summary_large_image" />
    <meta property="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${fullUrl}" />
    <meta property="twitter:url" content="${fullUrl}" />
    <meta name="twitter:title" content="${title}" />
    <meta property="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta property="twitter:description" content="${description}" />
    ${imageUrl ? `<meta name="twitter:image" content="${imageUrl}" />\n    <meta property="twitter:image" content="${imageUrl}" />` : ''}
  `;

  // Replace the one static fallback title, then inject route metadata.
  const routeHtml = baseHtml.replace(
    '<title>NextGenWebs — Premium Web Design for Local Businesses</title>',
    `<title>${title}</title>`,
  );
  return routeHtml.replace('</head>', metaTags + '\n  </head>');
}

function ensureDirectoryExistence(filePath) {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExistence(dirname);
  fs.mkdirSync(dirname);
}

// URLs for sitemap
const sitemapUrls = [
  '',
  'work/',
  'about/',
  'blog/',
  'contact/',
  'credentials/',
  'services/',
  'services/qa-operations-review/'
];

const servicesOutPath = path.join(distDir, 'services', 'index.html');
ensureDirectoryExistence(servicesOutPath);
fs.writeFileSync(servicesOutPath, generateHtml(
  'services/',
  'Services & Pricing | NextGenWebs',
  'Request a website and marketing audit or a custom quote from NextGenWebs.',
  ''
));

const servicePath = 'services/qa-operations-review/';
const serviceHtml = generateHtml(servicePath, 'QA & Operations Review Service | NextGenWebs', 'Evidence-led website QA, workflow reviews, data-quality checks, SOP documentation, defect tracking, release readiness and operational reporting.', 'projects/qa-operations/cover.svg');
const serviceOutPath = path.join(distDir, 'services', 'qa-operations-review', 'index.html');
ensureDirectoryExistence(serviceOutPath);
fs.writeFileSync(serviceOutPath, serviceHtml);

// 1. Process Projects
console.log('Processing projects...');
const workPageContent = fs.readFileSync(path.join(__dirname, 'src/pages/WorkPage.tsx'), 'utf8');

// Match project objects in the projects array
// Looking for { title: '...', description: '...', ... coverImage: import.meta.env.BASE_URL + '...', }
const projectBlocks = workPageContent.split('{\n    title:');

for (let i = 1; i < projectBlocks.length; i++) {
  const block = projectBlocks[i];
  
  const titleMatch = block.match(/^\s*'([^']+)'/);
  const titleMatchDouble = block.match(/^\s*"([^"]+)"/);
  const title = (titleMatch && titleMatch[1]) || (titleMatchDouble && titleMatchDouble[1]);
  
  const descMatch = block.match(/description:\s*'([^']+)'/);
  const descMatchDouble = block.match(/description:\s*"([^"]+)"/);
  const description = (descMatch && descMatch[1]) || (descMatchDouble && descMatchDouble[1]) || '';
  
  const coverImageMatch = block.match(/coverImage:\s*(?:import\.meta\.env\.BASE_URL\s*\+\s*|`\$\{import\.meta\.env\.BASE_URL\}|)'([^']+)'/);
  const coverImageMatchTemplate = block.match(/coverImage:\s*`\$\{import\.meta\.env\.BASE_URL\}([^`]+)`/);
  const coverImage = (coverImageMatch && coverImageMatch[1]) || (coverImageMatchTemplate && coverImageMatchTemplate[1]) || '';
  
  if (title) {
    const slug = slugify(title);
    const urlPath = `work/${slug}/`;
    const imagePath = coverImage ? coverImage : '';
    
    const projectHtml = generateHtml(
      urlPath, 
      `${title} | NextGenWebs`, 
      description, 
      imagePath
    );
    
    const outPath = path.join(distDir, 'work', slug, 'index.html');
    ensureDirectoryExistence(outPath);
    fs.writeFileSync(outPath, projectHtml);
    console.log(`Generated: ${urlPath}`);
    sitemapUrls.push(urlPath);
  }
}

// 2. Process Articles
console.log('Processing articles...');
const articlesContent = fs.readFileSync(path.join(__dirname, 'src/content/blog/articles.ts'), 'utf8');
const articleBlocks = articlesContent.split(/\{\s*slug:/);

for (let i = 1; i < articleBlocks.length; i++) {
  const block = articleBlocks[i];
  
  const slugMatch = block.match(/^\s*'([^']+)'/);
  const slug = slugMatch ? slugMatch[1] : null;
  
  const titleMatch = block.match(/title:\s*'([^']+)'/);
  const titleMatchDouble = block.match(/title:\s*"([^"]+)"/);
  const title = (titleMatch && titleMatch[1]) || (titleMatchDouble && titleMatchDouble[1]) || '';
  
  const descMatch = block.match(/excerpt:\s*'([^']+)'/);
  const descMatchDouble = block.match(/excerpt:\s*"([^"]+)"/);
  const description = (descMatch && descMatch[1]) || (descMatchDouble && descMatchDouble[1]) || '';
  
  const coverImageMatch = block.match(/coverImage:\s*(?:import\.meta\.env\.BASE_URL\s*\+\s*|`\$\{import\.meta\.env\.BASE_URL\}|)'([^']+)'/);
  const coverImageMatchTemplate = block.match(/coverImage:\s*`\$\{import\.meta\.env\.BASE_URL\}([^`]+)`/);
  const coverImage = (coverImageMatch && coverImageMatch[1]) || (coverImageMatchTemplate && coverImageMatchTemplate[1]) || '';
  
  if (slug && title) {
    const urlPath = `blog/${slug}/`;
    const imagePath = coverImage ? coverImage : '';
    
    const articleHtml = generateHtml(
      urlPath, 
      `${title} | NextGenWebs Blog`, 
      description, 
      imagePath
    );
    
    const outPath = path.join(distDir, 'blog', slug, 'index.html');
    ensureDirectoryExistence(outPath);
    fs.writeFileSync(outPath, articleHtml);
    console.log(`Generated: ${urlPath}`);
    sitemapUrls.push(urlPath);
  }
}

// 3. Generate entry pages for routes that must work when opened directly.
// The misspelled path is retained as a legacy URL and React redirects it to
// the canonical dashboard route.
console.log('Generating admin dashboard entry pages...');
const adminDashboardHtml = generateHtml(
  'admin-dashboard/',
  'Admin Dashboard | NextGenWebs',
  'NextGenWebs admin dashboard.',
  ''
);

for (const route of ['admin-dashboard', 'admin-dashbourd']) {
  const outPath = path.join(distDir, route, 'index.html');
  ensureDirectoryExistence(outPath);
  fs.writeFileSync(outPath, adminDashboardHtml);
}

// Vite copies public/404.html into dist. Preserve that redirect page: it
// encodes unknown client-side routes so index.html can restore them before
// React Router mounts.
console.log('Preserving GitHub Pages SPA fallback...');
fs.copyFileSync(path.join(__dirname, 'public', '404.html'), path.join(distDir, '404.html'));

// 3b. SAP archive inbound pages. Static index.html files so GitHub Pages
// can open and refresh these routes directly, alongside public/404.html.
console.log('Generating SAP archive entry pages...');
const sapArchivePages = [
  {
    path: 'sap-archive/',
    title: 'What happens to your historical SAP documents after S/4HANA? | Iederees Francis, NextGenWebs',
    description: 'A practical look at SAP document archiving for UK manufacturers moving to S/4HANA. Take the readiness check or book a free 30-minute consultation.',
  },
  {
    path: 'sap-archive/check/',
    title: 'SAP Archive Readiness Check | NextGenWebs',
    description: 'Six quick questions. About three minutes. Find out where your historical SAP documents stand.',
  },
  {
    path: 'sap-archive/guide/',
    title: '5 questions to answer before you switch off your old SAP archive | NextGenWebs',
    description: 'A practical guide for SAP Directors, IT Directors and Enterprise Architects in UK manufacturing',
  },
  {
    path: 'sap-archive/book/',
    title: 'Book a free SAP archive consultation | NextGenWebs',
    description: 'Request a free 30-minute online consultation about SAP document archiving for Private Cloud or on-premise. Your details are sent to Iederees Francis at NextGenWebs before you choose a time.',
  },
];

for (const page of sapArchivePages) {
  const outPath = path.join(distDir, page.path, 'index.html');
  ensureDirectoryExistence(outPath);
  fs.writeFileSync(outPath, generateHtml(page.path, page.title, page.description, ''));
  sitemapUrls.push(page.path);
  console.log(`Generated: ${page.path}`);
}

// 4. Generate sitemap.xml
console.log('Generating sitemap.xml...');
const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(url => `  <url>\n    <loc>${siteUrl}${url}</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>`).join('\n')}
</urlset>`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapContent);

console.log('Meta tag and sitemap generation complete!');

fs.mkdirSync(path.join(distDir,"development"), {recursive:true});
fs.writeFileSync(path.join(distDir,"development/index.html"),generateHtml("development/","Development Journal | NextGenWebs","Follow live public development updates from Iederees Francis.","projects/butterflies-educare/cover.svg"));
