import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const sitemap = new SitemapStream({ hostname: 'https://ohmie.in/' });
const writeStream = createWriteStream('./public/sitemap.xml');

streamToPromise(sitemap).then(data => {
  writeStream.end(data);
});

sitemap.write({ url: '/', changefreq: 'daily', priority: 1.0 });
sitemap.write({ url: '/founder', changefreq: 'daily', priority: 1.0 });
sitemap.write({ url: '/washing-machine-repair', changefreq: 'daily', priority: 1.0 });
sitemap.write({ url: '/fridge-repair', changefreq: 'daily', priority: 1.0 });
sitemap.write({ url: '/ac-repair', changefreq: 'daily', priority: 1.0 });
sitemap.write({ url: '/deep-cleaning', changefreq: 'daily', priority: 1.0 });
sitemap.end();
