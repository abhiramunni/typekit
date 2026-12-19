const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/typekit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
const near=(a,b)=>Math.abs(a-b)<0.001;
function key(k){$('#hiddenInput').dispatchEvent(new w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));}
function typeStr(s){for(const ch of s)key(ch);}

setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  const TK=w.TypeKit;
  ok(!!TK,'API exposed');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok(txt('#introTitle')==='TypeKit','intro title');
  ok($('.heroImg').getAttribute('src')==='typekit-hero.webp','hero image referenced');
  ok($('.flatImg').getAttribute('src')==='typekit-flatlay.webp','flatlay image referenced');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no emoji/dingbats');
  ok($$('#guideList .guide').length===6,'6 guides');
  ok($$('.lesson').length===6,'6 lessons rendered');
  ok($$('.key').length===40,'keyboard 40 keys got '+$$('.key').length);
  const totalPassages=Object.values(TK.PASSAGES).reduce((s,a)=>s+a.length,0);
  ok(totalPassages>=8,'8+ passages, got '+totalPassages);
  ok(Object.keys(TK.PASSAGES).length===4,'4 categories');

  // hand-checked maths
  ok(TK.netWpm(150,60)===30,'150 correct in 60s = 30 WPM exactly');
  ok(TK.netWpm(300,60)===60,'300 correct in 60s = 60 WPM');
  ok(TK.netWpm(75,30)===30,'75 correct in 30s = 30 WPM');
  ok(TK.netWpm(50,120)===5,'50 correct in 120s = 5 WPM');
  ok(TK.netWpm(0,60)===0,'0 correct = 0 WPM');
  ok(TK.accuracy(90,10)===90,'accuracy 90/100 = 90%');
  ok(TK.accuracy(0,0)===100,'accuracy empty = 100%');
  ok(near(TK.accuracy(1,2),33.333),'accuracy 1/3');
  ok(/Hunt-and-peck/.test(TK.verdict(10)),'verdict <20');
  ok(/Getting going/.test(TK.verdict(25)),'verdict 20-35');
  ok(/Solid everyday/.test(TK.verdict(40)),'verdict 35-50');
  ok(/Fast/.test(TK.verdict(60)),'verdict 50-70');
  ok(/Professional/.test(TK.verdict(85)),'verdict 70+');

  // seed history
  ok(TK.getState().history.length===3,'3 sample results seeded');
  ok(TK.getState().history.every(h=>h.sample),'samples flagged');
  ok(txt('#bestWpm')==='33','best WPM 33 from samples');
  ok(txt('#avgWpm')==='29','avg last5 = (24+29+33)/3=28.67->29');
  ok($$('#chart .bar').length===3,'chart 3 bars');
  ok($$('#histList li').length===3,'history list 3');

  // coach visible on first visit, dismiss persists
  ok($('#coach').classList.contains('show'),'coach shows first visit');
  click($('#coachNext')); ok(/Step 2/.test(txt('#coachTitle')),'coach step 2');
  click($('#coachSkip'));
  ok(!$('#coach').classList.contains('show'),'coach dismissed');
  ok(TK.getState().coachDone===true,'coachDone persisted in state');

  // mode + category switching
  click($('[data-mode="30"]'));
  ok(TK.getMode()===30,'mode 30 set');
  ok(txt('#timeNum')==='30','timer shows 30');
  click($('[data-mode="60"]'));
  click($('[data-cat="numbers"]'));
  ok(/Numbers/.test(txt('#sheetLabel')),'numbers category label');
  ok(/\d/.test(txt('#passage')),'numbers passage has digits');
  click($('[data-cat="everyday"]'));

  // typing correct / wrong / backspace on a known passage
  TK.setPassage('the quick brown fox jumps over the lazy dog near the river bank today','everyday',null);
  typeStr('the ');
  ok($$('#passage .ch.ok').length===4,'4 correct chars coloured');
  key('x'); // expected q
  ok($$('#passage .ch.bad').length===1,'1 wrong char coloured');
  ok(TK.getState().keyErrors['q']===1,'weak key q recorded');
  key('Backspace');
  ok($$('#passage .ch.bad').length===0,'backspace clears wrong mark');
  ok(TK.getTest().pos===4,'pos back to 4 after backspace');
  typeStr('quick');
  ok(txt('#liveAcc')==='100%','live accuracy 100 after fix');
  ok($('#passage .ch.cur')!==null,'caret present');

  // finish path: 9 correct chars, finish at 60s -> (9/5)/1 = 1.8 -> 2 WPM
  TK.finishTest(60);
  ok($('#results').classList.contains('show'),'results panel shows');
  ok(txt('#resWpm')==='2 WPM','finish WPM 2 (9 correct/60s)');
  ok(txt('#resCorrect')==='9','results correct 9');
  ok(txt('#resWrong')==='0','results wrong 0');
  ok(txt('#resStreak')==='5','best streak 5 (quick after reset)');
  ok(TK.getState().history.length===4,'result auto-saved to history');
  ok(TK.getState().history[3].wpm===2,'saved wpm 2');

  // exact WPM through full engine: 150 correct chars in 60s = 30
  TK.setPassage('a'.repeat(200),'everyday',null);
  typeStr('a'.repeat(150));
  TK.finishTest(60);
  ok(txt('#resWpm')==='30 WPM','engine: 150 correct in 60s = 30 WPM');
  ok(txt('#resAcc')==='100%','engine accuracy 100');
  ok(txt('#resStreak')==='150','streak 150');

  // mixed accuracy through engine: 8 correct 2 wrong = 80%
  TK.setPassage('abcdefghij klmnop','everyday',null);
  typeStr('abcdefgh'); typeStr('zz'); // i,j wrong
  TK.finishTest(60);
  ok(txt('#resAcc')==='80%','engine accuracy 80%');
  ok(txt('#resWrong')==='2','engine wrong 2');
  ok(TK.getState().keyErrors['i']===1&&TK.getState().keyErrors['j']===1,'weak keys i,j recorded');

  // passage-end auto finish
  TK.setPassage('short text here ok','everyday',null);
  typeStr('short text here ok');
  ok(TK.getTest().finished===true,'passage end finishes test');
  ok($('#results').classList.contains('show'),'results after passage end');

  // weak keys + drill
  const top=TK.topWeak(3);
  ok(top.length>=1,'top weak keys exist');
  ok(/weakest keys/i.test(txt('#weakText')),'weak text names keys');
  const drill=TK.drillFor(['q','z']);
  ok(drill.includes('q')&&drill.includes('z'),'drill contains weak letters q,z');
  ok((drill.match(/q/g)||[]).length>=5,'drill heavy in q');
  click($('#drillBtn'));
  ok(/drill/i.test(txt('#sheetLabel')),'drill loads into paper');
  ok(txt('#passage').length>80,'drill passage on paper');

  // heatmap colouring
  const qKey=$('.key[data-key="q"]');
  ok(qKey && /h[1-4]/.test(qKey.className),'q key heated on heatmap');

  // lessons: load + done tick at >=90%
  click($$('.lesson')[0].querySelector('button'));
  ok(/Lesson/.test(txt('#sheetLabel')),'lesson loads into paper');
  const lessonText=TK.getTest().text;
  typeStr(lessonText); // perfect -> passage end finish, 100%
  ok(TK.getState().lessonsDone['home']===true,'lesson done at 100% accuracy');
  ok($('.lesson[data-lesson="home"]').classList.contains('done'),'lesson done tick rendered');
  // lesson below 90% does not tick
  click($$('.lesson')[1].querySelector('button'));
  const lt2=TK.getTest().text;
  typeStr('!'.repeat(30)); // all wrong (no ! in top-row text... check)
  TK.finishTest(60);
  ok(!TK.getState().lessonsDone['top'],'lesson not done below 90%');

  // custom text sanitised + capped
  $('#customText').value='  Hello <b>world</b>   this is my own passage for typing practice today.  ';
  click($('#customBtn'));
  ok(!txt('#passage').includes('<'),'custom text sanitised of angle brackets');
  ok(/your own text/i.test(txt('#sheetLabel')),'custom label');
  $('#customText').value='short';
  click($('#customBtn'));
  ok(/bit short/.test(txt('#customMsg')),'custom too-short message');
  $('#customText').value='word '.repeat(300);
  click($('#customBtn'));
  ok(TK.getTest().text.length<=600,'custom capped at 600');

  // goal setter
  $('#goalInput').value='50';
  click($('#goalBtn'));
  ok(TK.getState().goal===50,'goal set to 50');
  ok(/50 WPM goal/.test(txt('#goalText')),'goal text updated');
  ok(parseFloat($('#goalFill').style.width)>0,'goal progress bar filled');

  // copy fallback (jsdom has no clipboard)
  click($('#copyBtn'));
  const fb=$('#copyFallback');
  ok(fb.style.display==='block'&&/TypeKit typing summary/.test(fb.value),'copy fallback shows summary');
  ok(/best \d+ WPM/.test(fb.value),'summary has best WPM');

  // remove samples
  const before=TK.getState().history.length;
  click($('#removeSamplesBtn'));
  ok(TK.getState().history.length===before-3,'samples removed');
  ok(!TK.getState().history.some(h=>h.sample),'no samples remain');

  // localStorage persistence shape
  const stored=JSON.parse(w.localStorage.getItem('typekit_v1'));
  ok(Array.isArray(stored.history),'stored history array');
  ok(typeof stored.keyErrors==='object','stored keyErrors object');
  ok(stored.seenIntro===true,'seenIntro stored');
  ok(stored.coachDone===true,'coachDone stored');
  ok(stored.goal===50,'goal stored');

  // erase two-tap
  click($('#eraseBtn'));
  ok(TK.getState().history.length>0,'first erase tap only arms');
  ok(/Tap again/.test(txt('#eraseBtn')),'erase armed label');
  click($('#eraseBtn'));
  ok(TK.getState().history.length===0,'second tap erases history');
  ok(Object.keys(TK.getState().keyErrors).length===0,'key errors erased');
  ok(txt('#testCount')==='0','ledger shows 0 after erase');

  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){ fail++; fails.push('EXCEPTION: '+e.stack); }
 console.log('PASS '+pass+' FAIL '+fail);
 if(fails.length)console.log('FAILURES:\n- '+fails.join('\n- '));
 process.exit(fail?1:0);
},400);
