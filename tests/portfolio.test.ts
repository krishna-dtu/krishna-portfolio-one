import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { profile } from '@/data/profile';
import { projects, selectProjects } from '@/data/projects';

test('The served PDF is the revised one-page résumé', () => {
  const file = readFileSync('public' + profile.resume);
  assert.equal(
    createHash('sha256').update(file).digest('hex'),
    'ee0d59c9fd6f1b2606f6e17d9ddfdcdaddf0dc73714bae58908078d8ca46cdab',
  );
});
test('Profile, demo and all three architecture descriptions stay consistent', () => {
  assert.equal(profile.cgpa, '7.91');
  assert.equal(new Set(projects.map((p) => p.slug)).size, 3);
  assert.equal(projects.filter((p) => p.live).length, 2);
  assert.ok(projects[0].live?.includes('stratadispatcher.netlify.app'));
  assert.ok(
    projects.every(
      (p) =>
        p.architecture.length === 4 &&
        p.decisions.length === 3 &&
        p.source?.startsWith(profile.github),
    ),
  );
  for (const project of projects) {
    if (project.live)
      assert.ok(project.screenshot && existsSync('public' + project.screenshot.src));
  }
});
test('Search combines terms and category and returns a true empty state', () => {
  assert.equal(selectProjects('   ', 'All').length, 3);
  assert.equal(selectProjects('React', 'Systems').length, 1);
  assert.equal(selectProjects('whisper Hindi', 'Applied AI')[0].slug, 'gramai');
  assert.equal(selectProjects('C++', 'Applied AI').length, 0);
  assert.equal(selectProjects('Supabase', 'All')[0].title, 'Ledger Copilot');
  assert.deepEqual(selectProjects('xyzxyz', 'All'), []);
});
