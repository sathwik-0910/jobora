import test from 'node:test';
import assert from 'node:assert/strict';
import {recommend,roadmap,assistantReply,safeUrl,tracks} from '../dist/logic.js';
test('Discovery differentiates the four career pathways',()=>{assert.equal(recommend('technology','logic'),'developer');assert.equal(recommend('creativity','visual'),'designer');assert.equal(recommend('data','research'),'analyst');assert.equal(recommend('people','communication'),'marketer');});
test('Roadmaps adapt to career direction and stage',()=>{for(const key of Object.keys(tracks)){const tasks=roadmap(key,'College');assert.equal(tasks.length,6);assert.ok(tasks.some(t=>t.title.includes(tracks[key].skills[0])));}assert.match(roadmap('designer','School')[5].title,/teacher/);});
test('Assistant uses saved progress to choose next incomplete milestone',()=>{const state={track:'designer',stage:'College',completed:{'designer-College-0':true}};assert.match(assistantReply('What is my next step?',state),/Practice User research/);});
test('Assistant distinguishes fictional opportunities and unsupported prompts',()=>{assert.match(assistantReply('find an internship',{track:'analyst'}),/fictional/);assert.match(assistantReply('How is the weather?',{}),/can’t generate/);});
test('Project URLs reject executable and malformed schemes',()=>{assert.equal(safeUrl('javascript:alert(1)'),'');assert.equal(safeUrl('data:text/html,x'),'');assert.equal(safeUrl('bad-url'),'');assert.equal(safeUrl('https://example.com/project'),'https://example.com/project');});
