import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';

const ROOT = resolve('.');

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}

function exists(p) {
  return existsSync(join(ROOT, p));
}

const REQUIRED_FILES = [
  'README.md',
  'LICENSE',
  'package.json',
  'idea.md',
  'STATUS.md',
  'site/index.html',
  'site/lesson-notes.html',
  'site/progress-report.html',
  'site/parent-email.html',
  'site/practice-worksheet.html',
  'docs/tutoring-with-ai.html',
  'docs/tutoring-with-ai.md',
  'docs/lesson-notes-template.html',
  'docs/lesson-notes-template.md',
  'docs/progress-reports.html',
  'docs/progress-reports.md',
  'docs/parent-emails.html',
  'docs/parent-emails.md',
  'docs/practice-worksheets.html',
  'docs/practice-worksheets.md',
  'docs/privacy-rules.html',
  'docs/privacy-rules.md',
];

test('required files exist', () => {
  for (const file of REQUIRED_FILES) {
    assert.ok(exists(file), `missing file: ${file}`);
  }
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('## Usage'));
  assert.ok(readme.includes('site/index.html'));
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'));
  assert.ok(license.includes('MIT License'));
});

test('README credits Asdale Dynamics, LLC', () => {
  assert.ok(read('README.md').includes('Asdale Dynamics, LLC'));
});

test('HTML files contain no broken internal links', () => {
  const htmlFiles = REQUIRED_FILES.filter((f) => f.endsWith('.html'));
  const linkRegex = /href="([^"]+)"/g;

  for (const file of htmlFiles) {
    const content = read(file);
    const baseDir = dirname(join(ROOT, file));
    let match;
    while ((match = linkRegex.exec(content)) !== null) {
      const href = match[1];
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#') || href.startsWith('mailto:')) {
        continue;
      }
      const target = resolve(baseDir, href);
      assert.ok(exists(target.replace(ROOT + '/', '')), `broken link in ${file}: ${href}`);
    }
  }
});

test('no TODO/FIXME/STUB markers in source files', () => {
  const files = [
    'site/index.html', 'site/lesson-notes.html', 'site/progress-report.html',
    'site/parent-email.html', 'site/practice-worksheet.html',
    'package.json', 'README.md',
  ];
  for (const file of files) {
    const content = read(file).toUpperCase();
    assert.ok(!content.includes('TODO'), `${file} contains TODO`);
    assert.ok(!content.includes('FIXME'), `${file} contains FIXME`);
    assert.ok(!content.includes('STUB'), `${file} contains STUB`);
  }
});

test('docs total at least 3000 words', () => {
  const mdFiles = REQUIRED_FILES.filter((f) => f.endsWith('.md') && f.startsWith('docs/'));
  let total = 0;
  for (const file of mdFiles) {
    total += read(file).split(/\s+/).filter((w) => w.length > 0).length;
  }
  assert.ok(total >= 3000, `docs word count ${total} is below 3000`);
});
