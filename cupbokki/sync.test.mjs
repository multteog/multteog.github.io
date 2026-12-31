import test from 'node:test';
import assert from 'node:assert/strict';
import {plan} from './sync.mjs';

const published = 'a'.repeat(40);
const head = 'b'.repeat(40);
const repo = {full_name:'multteog/cupbokki'};
const success = {
  repository:repo, head_repository:repo, head_branch:'main', head_sha:head,
  event:'push', status:'completed', conclusion:'success', path:'.github/workflows/verify.yml',
};
test('a verified main push is published once', () => {
  assert.deepEqual(plan(published,head,success,false),{sha:head,publish:true,update:true});
  assert.deepEqual(plan(head,head,null,false),{sha:head,publish:false,update:false});
});
for (const [name,change] of Object.entries({
  running:{status:'in_progress'}, failed:{conclusion:'failure'}, cancelled:{conclusion:'cancelled'},
  skipped:{conclusion:'skipped'}, older:{head_sha:published}, branch:{head_branch:'work'},
  tag:{head_branch:'v1'}, pr:{event:'pull_request'}, other:{path:'.github/workflows/macos.yml'},
  fork:{head_repository:{full_name:'other/cupbokki'}}, missing:null,
})) {
  test(name + ' keeps the last publication even during a site rebuild', () => {
    const run = change && {...success,...change};
    for (const rebuild of [true,false]) {
      assert.deepEqual(plan(published,head,run,rebuild),{sha:published,publish:rebuild,update:false});
    }
  });
}
test('reject invalid checkout references', () => {
  assert.throws(() => plan('main',head,success,true));
  assert.throws(() => plan(published,'invalid',success,false));
});

test('a request can publish only the verified revision that triggered it', () => {
  assert.deepEqual(plan(published,head,success,false,head),{sha:head,publish:true,update:true});
  assert.deepEqual(plan(published,head,success,false,published),{sha:published,publish:false,update:false});
  assert.throws(() => plan(published,head,success,false,'main'));
});
