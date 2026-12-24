// One-time export of the seven previously published files from the audited revision.
// Write stdout outside the public checkout. Never scan arbitrary draft folders.
import { execFileSync } from 'node:child_process';
import { parse } from 'yaml';
import { posix } from 'node:path';
const ref = '64c2d94fcf32f21d0319e72faf9b36674b1decd3';
const read = path => execFileSync('git',['show', ref + ':' + path], {maxBuffer: 8*1024*1024});
const files = execFileSync('git',['ls-tree','-r','--name-only',ref,'src/content'],{encoding:'utf8'})
  .trim().split('\n').filter(f=>f.endsWith('.md'));
if (files.length !== 7) throw Error('Unexpected source revision');
const rows = files.map(path => {
  const source = read(path).toString();
  const [,head,markdown] = /^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  const {slug, title, publishedAt} = parse(head);
  const images = {};
  for (const [,file] of markdown.matchAll(/!\[[^\]]*\]\((\.\/images\/[a-z0-9-]+\.webp)\)/g)) {
    images[file] = 'data:image/webp;base64,' + read(posix.join(posix.dirname(path), file)).toString('base64');
  }
  return { section: path.split('/')[2], slug: slug ?? posix.basename(path,'.md'),
    published_at: publishedAt, title, markdown, images, is_public: true };
});
if (rows.flatMap(row => Object.keys(row.images)).length !== 11) throw Error('Missing artwork');
process.stdout.write(JSON.stringify(rows));
