import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {appendFileSync, readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const repository = 'multteog/cupbokki';
const workflow = 'verify.yml';
const revision = /^[a-f0-9]{40}$/;

export function verified(run, sha) {
  return revision.test(sha) &&
    run?.repository?.full_name === repository &&
    run.head_repository?.full_name === repository &&
    run.path === '.github/workflows/' + workflow &&
    run.event === 'push' && run.head_branch === 'main' &&
    run.head_sha === sha && run.status === 'completed' && run.conclusion === 'success';
}

export function plan(published, head, run, rebuild, requested = head) {
  assert.match(published, revision);
  assert.match(head, revision);
  assert.match(requested, revision);
  const update = requested === head && head !== published && verified(run, head);
  return {sha: update ? head : published, publish: update || rebuild, update};
}

function api(path) {
  const body = execFileSync('gh', ['api', 'repos/' + repository + '/' + path], {encoding: 'utf8'});
  return JSON.parse(body);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const published = readFileSync('cupbokki/revision','utf8').trim();
  const head = api('git/ref/heads/main').object.sha;
  assert.match(head, revision);
  // Check the newest run for this exact push, including pending or failed reruns.
  const run = head === published ? null : api('actions/workflows/' + workflow +
    '/runs?branch=main&event=push&head_sha=' + head + '&per_page=1').workflow_runs[0];
  const result = plan(published, head, run, process.env.REBUILD === 'true', process.env.REQUESTED || head);
  console.log({published, head, run:run?.html_url, status:run?.conclusion ?? run?.status, ...result});
  if (process.env.GITHUB_OUTPUT) {
    for (const [key, value] of Object.entries(result)) {
      appendFileSync(process.env.GITHUB_OUTPUT, key + '=' + value + '\n');
    }
  }
}
