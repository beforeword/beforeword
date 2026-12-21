'use strict';
// Recovered 36 transport scenarios, adapted to v3 and the current source path.
// Fixtures only; no real provider, personal key or network.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {webcrypto}=require('node:crypto');
const passed=[];
const endpoint='https://api.beforeword.xyz/api/analyze', sessionEndpoint='https://api.beforeword.xyz/api/session';
const token='A'.repeat(43), fixtureKey='fixture-key-not-a-real-credential';
const prefsKey='beforewordModelPreferencesV1', keyKey='beforewordCustomKeyV1', publicKey='beforewordPublicSessionV1';
const json=(value,status=200,headers={})=>new Response(JSON.stringify(value),{status,headers});
const trial=(remaining,limit=6)=>({limit,remaining});
const report=()=>({language:'en',items:[{quote:{text:'same',occurrence:1},reading:'A proposed reading.',attribution:'A conditional attribution.',grounds:{kind:'not_supplied',explanation:'Not supplied does not establish falsity.',citations:[]},limit:'This remains additional writing.'}]});
const sessionReply=(remaining=6,limit=6)=>({token,expiresAt:Date.now()+3600000,trial:trial(remaining,limit)});
const reportReply=(remaining=5,limit=6)=>({model:'gpt-6.1-sol',report:report(),trial:trial(remaining,limit)});
const settings=(protocol='openai',origin='https://models.example')=>({mode:'custom',protocol,model:protocol==='gemini'?'fixture-model':'fixture/model',endpoint:origin+(protocol==='openai'?'/v1/chat/completions':protocol==='anthropic'?'/v1/messages':'/v1beta/models/fixture-model:generateContent')});
const providerReply=(protocol,raw=JSON.stringify(report()))=>protocol==='openai'?{choices:[{finish_reason:'stop',message:{role:'assistant',content:raw}}]}:protocol==='anthropic'?{type:'message',role:'assistant',stop_reason:'end_turn',content:[{type:'text',text:raw}]}:{candidates:[{finishReason:'STOP',content:{role:'model',parts:[{text:raw}]}}]};
function fixture({extension=true,mode='service',session={},local={},events=false,configEndpoint=endpoint,locks=null,providers=true}={}) {
  const state={requests:[],session,local,accessLevels:[],permissions:[],permission:true,readFailure:false,writeFailure:false,localWriteFailure:false,removeFailure:false};
  const listeners=[];
  let respond=url=>url===sessionEndpoint?json(sessionReply()):json(reportReply());
  const storage=(area)=>({
    get:async key=>{if(state.readFailure)throw Error('private storage diagnostic');return key ? (Object.hasOwn(state[area],key) ? {[key]:state[area][key]} : {}) : state[area];},
    set:async value=>{if(state.writeFailure || (area==='local'&&state.localWriteFailure))throw Error('private storage diagnostic');if(state.blockWrite)await state.blockWrite;if(state.blockTrialWrite&&Object.values(value).some(item=>item?.trial?.remaining===5)){state.waitingTrialWrite=true;await state.blockTrialWrite;}const changes={};for(const [key,item]of Object.entries(value)){changes[key]={oldValue:state[area][key],newValue:structuredClone(item)};state[area][key]=structuredClone(item);}if(events)for(const listener of listeners)listener(changes,area);},
    remove:async key=>{if(state.removeFailure)throw Error('private storage diagnostic');const oldValue=state[area][key];delete state[area][key];if(events)for(const listener of listeners)listener({[key]:{oldValue}},area);},
    setAccessLevel:async value=>{if(state.accessFailure)throw Error('private access failure');state.accessLevels.push({area,...value});}
  });
  const sandbox={URL,TextEncoder,TextDecoder,Uint8Array,AbortController,setTimeout,clearTimeout,crypto:webcrypto,
    navigator:locks?{locks}:undefined,BeforewordServiceConfig:{mode,endpoint:configEndpoint},
    fetch:async(url,options)=>{state.requests.push({url,options});return respond(url,options);}};
  if(extension)sandbox.chrome={runtime:{id:'fixture'},storage:{local:storage('local'),session:storage('session'),onChanged:{addListener:fn=>listeners.push(fn)}},permissions:{contains:async value=>{state.permissions.push(value);return state.permission;}}};
  const context=vm.createContext(sandbox);
  for(const file of ['instructions.js','analysis-core.js',...(providers?['providers.js']:[]),'analysis-model.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../extension',file),'utf8'),context,{filename:file});
  const run=code=>vm.runInContext(code,context);
  const analyze=(input={text:'same then same',language:'en'})=>run(`BeforewordAnalysisModel.analyze(${JSON.stringify(input)})`);
  const save=value=>run(`BeforewordAnalysisModel.savePreferences(${JSON.stringify(value)})`);
  const review=async value=>value.mode==='custom'?run(`(()=>{const value=${JSON.stringify(value)};value.privacyAccepted=BeforewordProviders.privacyProfile(value).requirements.map(item=>item.id);return BeforewordAnalysisModel.savePreferences(value);})()`):save(value);
  return {state,run,analyze,save,review,response:fn=>{respond=fn;}};
}
async function test(name,fn){await fn();passed.push(name);}
const code=expected=>error=>{assert.equal(error.code,expected);assert.equal(error.message,expected);return true;};
async function until(predicate){for(let i=0;i<100&&!predicate();i++)await new Promise(resolve=>setImmediate(resolve));assert.ok(predicate(),'Fixture reached awaited stage');}
const analyzeAbort="globalThis.testAbort=new AbortController();BeforewordAnalysisModel.analyze({text:'same then same',language:'en',signal:testAbort.signal})";
const installationKeys=f=>Object.keys(f.state.local).filter(key=>key.startsWith('beforewordInstallationV1:'));
(async()=>{
  await test('Loading, preferences and status perform no network or installation issuance',async()=>{const f=fixture();const status=await f.run('BeforewordAnalysisModel.getStatus()');assert.equal(status.mode,'service');assert.equal(status.configured,true);assert.equal(status.trial,null);await f.run('BeforewordAnalysisModel.getPreferences()');assert.equal(f.state.requests.length,0);assert.equal(installationKeys(f).length,0);});
  await test('Preview refuses service/custom analysis and custom saves with no network',async()=>{const f=fixture({mode:'preview'});await assert.rejects(f.analyze(),code('PREVIEW_ONLY'));await assert.rejects(f.review({...settings(),apiKey:fixtureKey}),code('PREVIEW_ONLY'));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).mode,'preview');assert.equal(f.state.requests.length,0);});
  await test('First explicit analysis sends random installation ID and explicit trial protocol in issuance',async()=>{const f=fixture();await f.analyze();const issue=f.state.requests[0];assert.equal(issue.url,sessionEndpoint);assert.deepEqual(Object.keys(JSON.parse(issue.options.body)),['installationId','trialVersion']);assert.equal(JSON.parse(issue.options.body).trialVersion,2);assert.match(JSON.parse(issue.options.body).installationId,/^[A-Za-z0-9_-]{43}$/);assert.equal(issue.options.headers.Authorization,undefined);assert.equal(installationKeys(f).length,1);assert.equal(f.state.requests.length,2);});
  await test('Analysis preserves exact record and uses safe fetch flags for every service call',async()=>{const f=fixture();const input={text:' same\r\nthen same\tеé ',language:'en'};const result=await f.analyze(input);const request=f.state.requests[1];assert.deepEqual(JSON.parse(request.options.body),{...input,reportVersion:3,trialVersion:2});assert.equal(request.options.headers.Authorization,'Bearer '+token);assert.equal(result.report.items[0].quote.start,input.text.lastIndexOf('same'));assert.equal(result.trial.remaining,5);for(const call of f.state.requests){assert.equal(call.options.credentials,'omit');assert.equal(call.options.redirect,'error');assert.equal(call.options.cache,'no-store');assert.equal(call.options.referrerPolicy,'no-referrer');}});
  await test('Live service session reused while trial cache updates without storing text/report',async()=>{const f=fixture();await f.analyze();f.response(()=>json(reportReply(4)));await f.analyze();assert.equal(f.state.requests.filter(r=>r.url===sessionEndpoint).length,1);const saved=JSON.stringify({local:f.state.local,session:f.state.session});assert.ok(!saved.includes('same then same'));assert.ok(!saved.includes('reading'));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,4);});
  await test('New panel retains installation and cached allowance across browser-session reset',async()=>{const first=fixture();await first.analyze();const id=JSON.parse(first.state.requests[0].options.body).installationId;await first.run('BeforewordAnalysisModel.clearSession()');assert.equal((await first.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,5);await first.analyze();assert.equal(JSON.parse(first.state.requests[2].options.body).installationId,id);const second=fixture({local:structuredClone(first.state.local)});await second.analyze();assert.equal(JSON.parse(second.state.requests[0].options.body).installationId,id);});
  await test('Eight-slot session and report cache the new allowance without changing request writing',async()=>{
    const f=fixture();f.response(url=>url===sessionEndpoint?json(sessionReply(8,8)):json(reportReply(7,8)));const result=await f.analyze();
    assert.equal(result.trial.limit,8);assert.equal(result.trial.remaining,7);assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,7);
    assert.equal(f.state.requests.length,2);assert.equal(JSON.parse(f.state.requests[0].options.body).trialVersion,2);assert.deepEqual(JSON.parse(f.state.requests[1].options.body),{text:'same then same',language:'en',reportVersion:3,trialVersion:2});
    assert.equal(installationKeys(f).length,1);assert.deepEqual(f.state.local[installationKeys(f)[0]].trial,trial(7,8));
  });
  await test('Legacy cached zero upgrades to seven of eight using the same installation ID',async()=>{
    const id='C'.repeat(43),key='beforewordInstallationV1:'+encodeURIComponent(endpoint),local={[key]:{installationId:id,trial:trial(0)}};const f=fixture({local});
    assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,0);f.response(url=>url===sessionEndpoint?json(sessionReply(8,8)):json(reportReply(7,8)));const result=await f.analyze();
    assert.equal(result.trial.limit,8);assert.equal(result.trial.remaining,7);assert.deepEqual(JSON.parse(f.state.requests[0].options.body),{installationId:id,trialVersion:2});assert.equal(f.state.local[key].installationId,id);assert.equal(installationKeys(f).length,1);assert.deepEqual(f.state.local[key].trial,trial(7,8));
  });
  await test('An existing public session upgrades six-slot zero without another session request',async()=>{
    const id='C'.repeat(43),key='beforewordInstallationV1:'+encodeURIComponent(endpoint),f=fixture({local:{[key]:{installationId:id,trial:trial(0)}},session:{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}});
    f.response(()=>json(reportReply(7,8)));const result=await f.analyze();assert.equal(result.trial.limit,8);assert.equal(result.trial.remaining,7);assert.equal(f.state.requests.length,1);assert.equal(f.state.requests[0].url,endpoint);assert.equal(f.state.local[key].installationId,id);assert.deepEqual(f.state.local[key].trial,trial(7,8));
  });
  await test('Late legacy success or exhausted response cannot downgrade an eight-slot cache',async()=>{
    for(const exhausted of [false,true]){
      const id='C'.repeat(43),key='beforewordInstallationV1:'+encodeURIComponent(endpoint),f=fixture({local:{[key]:{installationId:id,trial:trial(5,8)}},session:{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}});
      let release;f.response(()=>new Promise(resolve=>release=resolve));const pending=f.analyze();await until(()=>Boolean(release));
      if(exhausted){release(json({error:{code:'TRIAL_EXHAUSTED'},trial:trial(0)},429));await assert.rejects(pending,code('TRIAL_EXHAUSTED'));}
      else{release(json(reportReply(4,6)));const result=await pending;assert.equal(result.trial.limit,8);assert.equal(result.trial.remaining,5);}
      assert.deepEqual(f.state.local[key].trial,trial(5,8));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.limit,8);assert.equal(f.state.requests.length,1);
    }
  });
  await test('Legacy issuance response cannot downgrade a cached eight-slot allowance',async()=>{
    const key='beforewordInstallationV1:'+encodeURIComponent(endpoint),f=fixture({local:{[key]:{installationId:'C'.repeat(43),trial:trial(5,8)}}});
    f.response(url=>url===sessionEndpoint?json(sessionReply(6,6)):json(reportReply(4,6)));const result=await f.analyze();assert.equal(result.trial.limit,8);assert.equal(result.trial.remaining,5);assert.deepEqual(f.state.local[key].trial,trial(5,8));assert.equal(f.state.requests.length,2);
  });
  await test('Concurrent eight-slot responses keep the lower balance when an older response arrives last',async()=>{
    const queues=new Map(),locks={request(name,operation){const next=(queues.get(name)||Promise.resolve()).then(operation,operation);queues.set(name,next.catch(()=>{}));return next;}};
    const id='C'.repeat(43),key='beforewordInstallationV1:'+encodeURIComponent(endpoint),local={[key]:{installationId:id,trial:trial(8,8)}};
    const first=fixture({local,locks,session:{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}}),second=fixture({local,locks,session:{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}});
    let firstReply,secondReply;first.response(()=>new Promise(resolve=>firstReply=resolve));second.response(()=>new Promise(resolve=>secondReply=resolve));const one=first.analyze(),two=second.analyze();await until(()=>Boolean(firstReply&&secondReply));
    secondReply(json(reportReply(6,8)));await two;firstReply(json(reportReply(7,8)));const late=await one;assert.equal(late.trial.remaining,6);assert.equal(late.trial.limit,8);assert.deepEqual(local[key].trial,trial(6,8));
    assert.equal((await first.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,6);assert.equal((await second.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,6);assert.equal(first.state.requests.length+second.state.requests.length,2);assert.equal(local[key].installationId,id);
  });
  await test('Eight-slot exhaustion persists through session clearing and rejects invalid exhaustion before caching',async()=>{
    const key='beforewordInstallationV1:'+encodeURIComponent(endpoint),f=fixture({local:{[key]:{installationId:'C'.repeat(43),trial:trial(1,8)}},session:{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}});
    f.response(()=>json({error:{code:'TRIAL_EXHAUSTED'},trial:trial(0,8)},429));await assert.rejects(f.analyze(),code('TRIAL_EXHAUSTED'));await f.run('BeforewordAnalysisModel.clearSession()');assert.deepEqual(f.state.local[key].trial,trial(0,8));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,0);assert.equal(f.state.requests.length,1);
    for(const value of [trial(1,8),trial(0,7),trial(-1,8),trial(9,8)]){
      const invalid=fixture({local:{[key]:{installationId:'C'.repeat(43),trial:trial(4,8)}},session:{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}}),before=structuredClone(invalid.state.local);
      invalid.response(()=>json({error:{code:'TRIAL_EXHAUSTED'},trial:value},429));await assert.rejects(invalid.analyze(),code('INVALID_REPORT'));assert.deepEqual(invalid.state.local,before);
    }
  });
  await test('Invalid limits and remaining bounds cannot mutate cached allowance or session',async()=>{
    const key='beforewordInstallationV1:'+encodeURIComponent(endpoint);
    for(const stage of ['session','analysis'])for(const value of [trial(3,7),trial(3,10),trial(3,'8'),trial(9,8),trial(-1,8),trial(1.5,8),{limit:8,remaining:3,extra:true}]){
      const f=fixture({local:{[key]:{installationId:'C'.repeat(43),trial:trial(4,8)}},session:stage==='analysis'?{[publicKey]:{endpoint,token,expiresAt:Date.now()+3600000}}:{}}),before=structuredClone(f.state.local),beforeSession=structuredClone(f.state.session);
      f.response(()=>json({...(stage==='session'?sessionReply(8,8):reportReply(3,8)),trial:value}));await assert.rejects(f.analyze(),code('INVALID_REPORT'));
      assert.deepEqual(f.state.local,before);assert.deepEqual(f.state.session,beforeSession);assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,4);assert.equal(f.state.requests.length,1);
    }
  });
  await test('Installation IDs are bound to exact public-service endpoint',async()=>{const first=fixture();await first.analyze();const second=fixture({local:structuredClone(first.state.local),configEndpoint:'https://other.example/api/analyze'});second.response(url=>url.endsWith('/api/session')?json(sessionReply()):json(reportReply()));await second.analyze();assert.notEqual(JSON.parse(first.state.requests[0].options.body).installationId,JSON.parse(second.state.requests[0].options.body).installationId);});
  await test('Failure to persist new installation stops before network',async()=>{const f=fixture();f.state.localWriteFailure=true;await assert.rejects(f.analyze(),code('STORAGE_UNAVAILABLE'));assert.equal(f.state.requests.length,0);});
  await test('Malformed session and quota envelopes cannot send an analysis',async()=>{for(const mutate of [value=>value.token='short',value=>value.expiresAt=Date.now()-1,value=>value.expiresAt=Date.now()+49*3600000,value=>value.extra='x',value=>delete value.trial,value=>value.trial.remaining=7,value=>value.trial.remaining=-1,value=>value.trial.limit=10,value=>value.trial.remaining=1.5]){const f=fixture();const value=sessionReply();mutate(value);f.response(()=>json(value));await assert.rejects(f.analyze(),code('INVALID_REPORT'));assert.equal(f.state.requests.length,1);}});
  await test('Session rejection clears expired token without silently retrying any model request',async()=>{const f=fixture();f.response(url=>url===sessionEndpoint?json(sessionReply()):json({error:{code:'SESSION_EXPIRED'}},401));await assert.rejects(f.analyze(),code('SESSION_EXPIRED'));assert.equal(f.state.requests.length,2);assert.equal(f.state.session[publicKey],undefined);});
  await test('Trial exhausted session and analysis responses cache zero without retry',async()=>{for(const stage of ['session','analysis']){const f=fixture();f.response(url=>stage==='analysis'&&url===sessionEndpoint?json(sessionReply(1)):json({error:{code:'TRIAL_EXHAUSTED'},trial:trial(0)},429));await assert.rejects(f.analyze(),code('TRIAL_EXHAUSTED'));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,0);assert.equal(f.state.requests.length,stage==='session'?1:2);}});
  await test('Invalid exhausted allowance is rejected instead of displayed',async()=>{const f=fixture();f.response(()=>json({error:{code:'TRIAL_EXHAUSTED'},trial:trial(1)},429));await assert.rejects(f.analyze(),code('INVALID_REPORT'));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial,null);});
  await test('Public quota codes remain distinct and raw diagnostics are never exposed',async()=>{for(const name of ['SESSION_LIMIT','NETWORK_LIMIT','SESSION_ISSUANCE_LIMIT','DAILY_LIMIT','MONTHLY_LIMIT','SERVICE_BUSY']){const f=fixture();f.response(()=>json({error:{code:name,message:'PRIVATE'}},429,{'Retry-After':'60'}));await assert.rejects(f.analyze(),error=>{assert.equal(error.code,name);assert.equal(error.retryAfter,60);assert.ok(!error.message.includes('PRIVATE'));return true;});assert.equal(f.state.requests.length,1);}});
  await test('Service diagnostic codes retain their category without raw details or retries',async()=>{for(const [rawCode,expected] of [['INVALID_CITATION','INVALID_CITATION'],['INVALID_REPORT','INVALID_REPORT'],['MODEL_OUTPUT_INCOMPLETE','RESPONSE_INCOMPLETE'],['RESPONSE_INCOMPLETE','RESPONSE_INCOMPLETE'],['UPSTREAM_RESPONSE_TOO_LARGE','RESPONSE_TOO_LARGE'],['REPORT_TOO_LARGE','RESPONSE_TOO_LARGE'],['RESPONSE_TOO_LARGE','RESPONSE_TOO_LARGE'],['MODEL_REFUSAL','MODEL_REFUSAL'],['PRIVATE_UNKNOWN','UNAVAILABLE']]){const f=fixture();f.response(url=>url===sessionEndpoint?json(sessionReply()):json({error:{code:rawCode,message:'PRIVATE '+fixtureKey,quote:'PRIVATE'}},502));await assert.rejects(f.analyze(),error=>{code(expected)(error);assert.deepEqual(Object.keys(error),['code']);return true;});assert.equal(f.state.requests.length,2);assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).trial.remaining,6);}});
  await test('Exact-match failures stay distinct for occurrence and Unicode without normalization',async()=>{for(const protocol of ['openai','anthropic','gemini'])for(const citation of [{text:'same',occurrence:2},{text:'samе',occurrence:0},{text:'é',occurrence:0},{text:'same then same',occurrence:1}]){const f=fixture();await f.review({...settings(protocol),apiKey:fixtureKey});const value=report();value.items[0].grounds={kind:'record',explanation:'Fixture evidence.',citations:[citation]};f.response(()=>json(providerReply(protocol,JSON.stringify(value))));await assert.rejects(f.analyze(),code('INVALID_CITATION'));assert.equal(f.state.requests.length,1);}});
  await test('Provider report character bound differs from outer transport bound',async()=>{for(const protocol of ['openai','anthropic','gemini']){const f=fixture();await f.review({...settings(protocol),apiKey:fixtureKey});f.response(()=>json(providerReply(protocol,' '.repeat(48001))));await assert.rejects(f.analyze(),code('RESPONSE_TOO_LARGE'));assert.equal(f.state.requests.length,1);}});
  await test('Invalid input and already aborted analysis make no request',async()=>{const f=fixture();for(const input of [{text:' ',language:'en'},{text:'x'.repeat(12001),language:'en'},{text:'x',language:'de'}])await assert.rejects(f.analyze(input));await assert.rejects(f.run("(()=>{const c=new AbortController();c.abort();return BeforewordAnalysisModel.analyze({text:'same then same',language:'en',signal:c.signal});})()"),code('ABORTED'));assert.equal(f.state.requests.length,0);});
  await test('Cancel/reset during issuance aborts transport and cannot cache a late token',async()=>{for(const operation of ['testAbort.abort()','BeforewordAnalysisModel.clearSession()']){const f=fixture();let release;f.response(()=>new Promise(resolve=>{release=resolve;}));const pending=f.run(analyzeAbort);await until(()=>Boolean(release));await f.run(operation);assert.equal(f.state.requests[0].options.signal.aborted,true);release(json(sessionReply()));await assert.rejects(pending,code('ABORTED'));assert.equal(f.state.session[publicKey],undefined);assert.equal(installationKeys(f).length,1);}});
  await test('Invalid service reports, outer shapes and quota values cannot display',async()=>{for(const [mutate,expected] of [[v=>v.report.items[0].quote.text='absent','INVALID_CITATION'],[v=>v.report.items[0].reading=' ','INVALID_REPORT'],[v=>v.report.items[0].quote.start=1,'INVALID_CITATION'],[v=>v.report.language='ru','INVALID_REPORT'],[v=>v.extra=1,'INVALID_REPORT'],[v=>delete v.trial,'INVALID_REPORT'],[v=>v.trial.remaining=8,'INVALID_REPORT']]){const f=fixture();const value=reportReply();mutate(value);f.response(url=>url===sessionEndpoint?json(sessionReply()):json(value));await assert.rejects(f.analyze(),code(expected));}});
  await test('Oversized responses and malformed UTF-8 cannot display',async()=>{for(const [value,expected] of [['x'.repeat(262145),'RESPONSE_TOO_LARGE'],[new Uint8Array([0xff,0xfe]),'INVALID_REPORT']]){const f=fixture();f.response(url=>url===sessionEndpoint?json(sessionReply()):new Response(value));await assert.rejects(f.analyze(),code(expected));}});
  await test('URL validation rejects userinfo/query/hash, remote HTTP and wrong protocol paths',async()=>{const f=fixture();for(const url of ['https://user:secret@api.example/v1/chat/completions','https://api.example/v1/chat/completions?key=secret','https://api.example/v1/chat/completions#fragment','http://192.168.1.2/v1/chat/completions','http://example.com/v1/chat/completions','http://[::1]:1234/v1/chat/completions','https://api.example/v1/messages','javascript:alert(1)','https://api.example/v1/chat/completions\n']){await assert.rejects(f.review({...settings(),endpoint:url,apiKey:fixtureKey}),code('INVALID_ENDPOINT'));}assert.equal(f.state.requests.length,0);});
  await test('permissionOrigin is synchronous, exact and never requests permission itself',async()=>{const f=fixture();for(const origin of ['https://api.example:8443','http://localhost:1234','http://127.0.0.1:1234'])assert.equal(f.run(`BeforewordAnalysisModel.permissionOrigin(${JSON.stringify(settings('openai',origin))})`),origin+'/*');assert.equal(f.state.permissions.length,0);});
  await test('Denied custom permissions stop save and analysis before network',async()=>{const f=fixture();f.state.permission=false;await assert.rejects(f.review({...settings(),apiKey:fixtureKey}),code('PERMISSION_REQUIRED'));assert.equal(f.state.requests.length,0);f.state.permission=true;await f.review({...settings(),apiKey:fixtureKey});f.state.permission=false;await assert.rejects(f.analyze(),code('PERMISSION_REQUIRED'));assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).configured,false);assert.equal(f.state.requests.length,0);});
  await test('Personal key confined to trusted session; preferences/status never return it',async()=>{const f=fixture({events:true});await f.review({...settings(),apiKey:fixtureKey});assert.ok(!JSON.stringify(f.state.local).includes(fixtureKey));assert.equal(f.state.session[keyKey].apiKey,fixtureKey);assert.ok(f.state.accessLevels.some(v=>v.area==='session'&&v.accessLevel==='TRUSTED_CONTEXTS'));const prefs=await f.run('BeforewordAnalysisModel.getPreferences()');assert.equal(prefs.hasKey,true);assert.equal(prefs.apiKey,undefined);const status=await f.run('BeforewordAnalysisModel.getStatus()');assert.equal(status.mode,'custom');assert.equal(status.configured,true);assert.ok(!JSON.stringify(status).includes(fixtureKey));assert.equal(f.state.requests.length,0);});
  await test('Key reentry is required after protocol or exact path/host changes',async()=>{for(const next of [settings('anthropic'),settings('openai','https://second.example'),{...settings(),endpoint:'https://models.example/other/chat/completions'}]){const f=fixture();await f.review({...settings(),apiKey:fixtureKey});await f.review(next);assert.equal((await f.run('BeforewordAnalysisModel.getPreferences()')).hasKey,false);await assert.rejects(f.analyze(),code('INVALID_TOKEN'));assert.equal(f.state.requests.length,0);}});
  await test('Same-destination model changes preserve key, browser restart does not',async()=>{const f=fixture();await f.review({...settings(),apiKey:fixtureKey});await f.review({...settings(),model:'another-model'});assert.equal((await f.run('BeforewordAnalysisModel.getPreferences()')).hasKey,true);const restarted=fixture({local:structuredClone(f.state.local)});assert.equal((await restarted.run('BeforewordAnalysisModel.getStatus()')).configured,false);assert.equal((await restarted.run('BeforewordAnalysisModel.getPreferences()')).model,'another-model');});
  await test('Ordinary reset preserves own key/preferences; explicit Forget removes only key',async()=>{const f=fixture();await f.review({...settings(),apiKey:fixtureKey});await f.run('BeforewordAnalysisModel.clearSession()');assert.equal((await f.run('BeforewordAnalysisModel.getPreferences()')).hasKey,true);await f.run('BeforewordAnalysisModel.forgetCustomKey()');const prefs=await f.run('BeforewordAnalysisModel.getPreferences()');assert.equal(prefs.hasKey,false);assert.equal(prefs.mode,'custom');assert.equal(f.state.session[keyKey],undefined);});
  await test('Service mode preserves advanced settings without making provider calls',async()=>{const f=fixture();await f.review({...settings(),apiKey:fixtureKey});await f.review({mode:'service'});const prefs=await f.run('BeforewordAnalysisModel.getPreferences()');assert.equal(prefs.mode,'service');assert.equal(prefs.endpoint,settings().endpoint);assert.equal(prefs.hasKey,true);assert.equal(f.state.requests.length,0);});
  await test('Compact service reports validate with no added legacy fields',async()=>{const f=fixture();const compact={language:'en',items:[{quote:{text:'same',occurrence:1},reading:'The written form **remains writing**.'}]};f.response(url=>url===sessionEndpoint?json(sessionReply(8,8)):json({...reportReply(7,8),report:compact}));const result=await f.analyze();assert.deepEqual(Object.keys(result.report.items[0]),['quote','reading']);assert.equal(result.report.items[0].reading,compact.items[0].reading);assert.equal(JSON.parse(f.state.requests[1].options.body).reportVersion,3);});
  await test('Own-provider adapters accept the same compact contract for all three supported formats',async()=>{for(const protocol of ['openai','anthropic','gemini']){const f=fixture();await f.review({...settings(protocol),apiKey:fixtureKey});const compact={language:'en',items:[{quote:{text:'same',occurrence:1},reading:'One **complete note**.'}]};f.response(()=>json(providerReply(protocol,JSON.stringify(compact))));const result=await f.analyze();assert.deepEqual(Object.keys(result.report.items[0]),['quote','reading']);assert.equal(result.report.items[0].reading,compact.items[0].reading);assert.equal(f.state.requests.length,1);}});
  await test('Direct providers can use another reading language without changing the source or contacting the hosted service',async()=>{
    const f=fixture();
    await f.review({mode:'custom',provider:'openrouter',model:'fixture/model',apiKey:fixtureKey});
    const input={text:'  Бутылка.\r\nТекст.',language:'de'};
    const reply={language:'de',items:[{quote:{text:'Бутылка.',occurrence:0},reading:'Hier steht das Wort „Бутылка“.'}]};
    f.response(()=>json(providerReply('openai',JSON.stringify(reply))));
    const result=await f.analyze(input);
    assert.equal(result.report.language,'de');
    assert.equal(f.state.requests.length,1);
    const {url,options}=f.state.requests[0];
    assert.equal(new URL(url).origin,'https://openrouter.ai');
    const body=JSON.parse(options.body);
    assert.deepEqual(JSON.parse(body.messages.at(-1).content),input);
    assert.deepEqual(body.response_format.json_schema.schema.properties.language.enum,['de']);
  });
  await test('Previously saved custom settings require explicit privacy review before any text request',async()=>{
    const saved=settings(),f=fixture({local:{[prefsKey]:saved},session:{[keyKey]:{...saved,apiKey:fixtureKey}}});
    const status=await f.run('BeforewordAnalysisModel.getStatus()');assert.equal(status.configured,false);assert.equal(status.privacyCode,'PRIVACY_REVIEW_REQUIRED');
    await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
  });
  await test('Saving a key without checks permits configuration but not analysis',async()=>{
    const f=fixture();await f.save({...settings(),apiKey:fixtureKey});assert.equal((await f.run('BeforewordAnalysisModel.getPreferences()')).hasKey,true);
    await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
  });
  await test('Every required check must be explicit; partial, extra or duplicate IDs cannot enable analysis',async()=>{
    for(const privacyAccepted of [[],['processor-policy'],['processor-policy','no-general-training','extra'],['processor-policy','processor-policy']]){
      const f=fixture();await f.save({...settings(),apiKey:fixtureKey,privacyAccepted});await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
    }
  });
  await test('Explicit review enables the actual provider path, preserves exact text and stores no raw key locally',async()=>{
    const f=fixture();const prefs=await f.review({...settings(),apiKey:fixtureKey});assert.equal(prefs.privacyEligible,true);assert.match(prefs.privacy.fingerprint,/^[a-f0-9]{64}$/);assert.ok(!JSON.stringify(f.state.local).includes(fixtureKey));
    f.response(()=>json(providerReply('openai')));await f.analyze();assert.equal(f.state.requests.length,1);const body=JSON.parse(f.state.requests[0].options.body);assert.ok(body.messages.some(item=>item.content.includes('same then same')));assert.equal(f.state.requests[0].options.method,'POST');
  });
  await test('Key, model, provider, endpoint and workspace changes revoke prior review',async()=>{
    const variants=[{base:settings(),next:{...settings(),apiKey:'changed-fixture-key'}},{base:settings(),next:{...settings(),model:'changed-model'}},{base:settings(),next:{...settings('openai','https://other.example'),apiKey:fixtureKey}},{base:{mode:'custom',provider:'openai',model:'fixture-model'},next:{...settings('openai','https://api.openai.com'),model:'fixture-model',apiKey:fixtureKey}},{base:{...settings('anthropic'),workspace:'wrkspc_one'},next:{...settings('anthropic'),workspace:'wrkspc_two',apiKey:fixtureKey}}];
    for(const {base,next} of variants){const f=fixture();await f.review({...base,apiKey:fixtureKey});await f.save(next);assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).configured,false);await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);}
  });
  await test('An unchanged scope keeps review, while explicitly unchecked controls revoke it',async()=>{
    const f=fixture();await f.review({...settings(),apiKey:fixtureKey});await f.save(settings());assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).configured,true);await f.save({...settings(),privacyAccepted:[]});await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
  });
  await test('Forgetting and re-entering the same key does not resurrect an earlier review',async()=>{
    const f=fixture();await f.review({...settings(),apiKey:fixtureKey});await f.run('BeforewordAnalysisModel.forgetCustomKey()');assert.equal(f.state.local[prefsKey].privacy,undefined);await f.save({...settings(),apiKey:fixtureKey});await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
  });
  await test('Incoming serialized confirmations cannot bypass an explicit new review',async()=>{
    const first=fixture();const reviewed=await first.review({...settings(),apiKey:fixtureKey});const f=fixture();await f.save({...settings(),apiKey:fixtureKey,privacy:reviewed.privacy});await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
  });
  await test('Model discovery works without review and sends only credentials, never selected text',async()=>{
    const f=fixture();await f.save({...settings(),apiKey:fixtureKey});f.response(()=>json({data:[{id:'fixture/model'}]}));const models=await f.run(`BeforewordAnalysisModel.listModels(${JSON.stringify(settings())})`);assert.equal(models.length,1);assert.equal(f.state.requests.length,1);assert.equal(f.state.requests[0].options.method,'GET');assert.equal(f.state.requests[0].options.body,undefined);assert.equal(f.state.requests[0].url,'https://models.example/v1/models');await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,1);
  });
  await test('Unavailable processing mode can save credentials and discover models but cannot send text',async()=>{
    const f=fixture();const value={mode:'custom',provider:'deepseek',model:'deepseek-chat'};await f.save({...value,apiKey:fixtureKey,privacyAccepted:[]});assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).privacyCode,'PROVIDER_MODE_UNAVAILABLE');await assert.rejects(f.analyze(),code('PROVIDER_MODE_UNAVAILABLE'));assert.equal(f.state.requests.length,0);
  });
  await test('Missing privacy component fails closed for own-model mode while service mode still works',async()=>{
    const f=fixture({providers:false});await f.analyze();assert.equal(f.state.requests.length,2);await assert.rejects(f.save({...settings(),apiKey:fixtureKey}),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,2);
    const existing=fixture({providers:false,local:{[prefsKey]:settings()},session:{[keyKey]:{...settings(),apiKey:fixtureKey}}});await assert.rejects(existing.analyze());assert.equal(existing.state.requests.length,0);
  });
  await test('A revoked confirmation during asynchronous authorization cannot send the pending text',async()=>{
    const f=fixture({events:true});await f.review({...settings(),apiKey:fixtureKey});f.run("globalThis.BeforewordProviders={...BeforewordProviders,request:async(...args)=>{const value=await BeforewordProviders_original.request(...args);globalThis.authorizationReady=true;await new Promise(resolve=>globalThis.releaseAuthorization=resolve);return value;}}".replace('globalThis.BeforewordProviders=', 'globalThis.BeforewordProviders_original=BeforewordProviders;globalThis.BeforewordProviders='));
    const pending=f.analyze();await until(()=>f.run('Boolean(globalThis.authorizationReady)'));await f.save({...settings(),privacyAccepted:[]});f.run('releaseAuthorization()');await assert.rejects(pending,code('ABORTED'));assert.equal(f.state.requests.length,0);
  });
  await test('Reconnecting an account explicitly requires a new review even when the provider returns the same key',async()=>{
    const f=fixture(),value={mode:'custom',provider:'openrouter',model:'fixture/model'};await f.review({...value,apiKey:fixtureKey});assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).configured,true);
    f.run(`globalThis.BeforewordProviderAuth={available:()=>true,authorize:async()=>({apiKey:${JSON.stringify(fixtureKey)}}),cancel(){}}`);
    await f.run(`BeforewordAnalysisModel.connectOpenRouter({model:'fixture/model'})`);assert.equal((await f.run('BeforewordAnalysisModel.getStatus()')).privacyEligible,false);await assert.rejects(f.analyze(),code('PRIVACY_REVIEW_REQUIRED'));assert.equal(f.state.requests.length,0);
  });
  await test('A session reset verifies removal, including a failed write and an unreadable store',async()=>{
    const f=fixture({session:{[publicKey]:{token}}});
    f.state.removeFailure=true;
    await assert.rejects(f.run('BeforewordAnalysisModel.clearSession()'),code('STORAGE_UNAVAILABLE'));
    assert.equal(f.state.session[publicKey].token,token);
    f.state.removeFailure=false;
    f.state.readFailure=true;
    await assert.rejects(f.run('BeforewordAnalysisModel.clearSession()'),code('STORAGE_UNAVAILABLE'));
    f.state.readFailure=false;
    await f.run('BeforewordAnalysisModel.clearSession()');
    assert.equal(Object.hasOwn(f.state.session,publicKey),false);
    assert.equal(f.state.requests.length,0);
  });
  process.stdout.write(JSON.stringify({result:'passed',checks:passed.length,passed},null,2)+'\n');
})().catch(error=>{console.error(error);process.exitCode=1;});
