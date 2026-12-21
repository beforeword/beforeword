'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const base=path.resolve(__dirname,'../extension'),read=name=>fs.readFileSync(path.join(base,name)),sha=raw=>crypto.createHash('sha256').update(raw).digest('hex');
const policy=JSON.parse(fs.readFileSync(path.join(__dirname,'release-policy.json'),'utf8'));
test('each request contains the complete pinned core followed only by its application contract',()=>{
 const pin=JSON.parse(fs.readFileSync(path.join(__dirname,'../release-pin.json'),'utf8'));
 require('../extension/instructions.js');const instruction=globalThis.BeforewordInstructions,core=require('../extension/analysis-core.js');
 assert.equal(instruction.version,pin.version);assert.equal(sha(Buffer.from(instruction.core)),pin.sha256);assert.equal(Buffer.byteLength(instruction.core),pin.bytes);
 const contract=JSON.parse(fs.readFileSync(path.join(__dirname,'../../../references/release-contract.json'),'utf8'));
 const canonical=fs.readFileSync(path.join(__dirname,'../../../assets/core.en.txt'));
 const compatibility=require('../COMPATIBILITY.json');
 assert.equal(policy.instructionVersion,pin.version);assert.equal(compatibility.coreVersion,pin.version);assert.equal(compatibility.coreSha256,pin.sha256);
 assert.equal(contract.status,'selected');assert.equal(pin.version,contract.version);assert.equal(pin.sha256,contract.core_sha256.en);assert.deepEqual(Buffer.from(instruction.core),canonical);
 const source={text:'  Я чувствую.\r\n<record>&amp;</record> é е 😀  ',language:'ru'};
 for(const reportVersion of [1,2,3]){const request=core.buildRequest(source,{reportVersion});assert.ok(request.system.startsWith(instruction.core+'\n\nEXCERPT READER CONTRACT:'));assert.equal(request.system.split(instruction.core).length-1,1);assert.deepEqual(JSON.parse(request.user),source);assert.ok(request.system.endsWith(JSON.stringify(core.schemaForVersion(reportVersion))));}
});
test('protected runtime modules retain their reviewed release pins',()=>{
 for(const [name,expected] of Object.entries(policy.protectedFiles))assert.equal(sha(read(name)),expected,name);
 const original=policy.baselineManifest,candidate=JSON.parse(read('manifest.json'));assert.equal(candidate.version,policy.version);assert.deepEqual({...candidate,version:original.version},original);
});
test('selection restores both the previous wordmark revision and the original reviewed baseline',()=>{
 const guard=JSON.parse(fs.readFileSync(path.join(__dirname,'selection-brand-guard.json'),'utf8'));let restored=read('selection.js').toString();assert.equal(sha(Buffer.from(restored)),guard.candidateSha256);
 assert.equal(guard.reversalVerified,true);
 const lines=restored.split(/(?<=\n)/);
 for(const edit of [...guard.interactionChanges].reverse()){
  const index=edit.line-1;
  const after=edit.after?edit.after.split(/(?<=\n)/):[];
  const before=edit.before?edit.before.split(/(?<=\n)/):[];
  assert.ok(index>=0 && index<=lines.length);
  assert.deepEqual(lines.slice(index,index+after.length),after);
  lines.splice(index,after.length,...before);
 }
 restored=lines.join('');
 assert.equal(sha(Buffer.from(restored)),guard.wordmarkSha256);
 for(const change of [...guard.changes].reverse()){
  if(change.after){assert.equal(restored.split(change.after).length-1,1);restored=restored.replace(change.after,change.before);}
  else{const marker='      anchorLayer.append(anchorPaint,anchorNotes);';assert.equal(restored.split(marker).length-1,1);restored=restored.replace(marker,change.before+marker);}
 }
 assert.equal(sha(Buffer.from(restored)),guard.baselineSha256);
});
test('all 25 Chrome locales have the complete message set and the packaged pages resolve their dependencies',()=>{
 const files=new Set(policy.runtimeFiles),messages=policy.runtimeFiles.filter(file=>/^_locales\/[^/]+\/messages\.json$/.test(file));
 assert.equal(messages.length,25);
 for(const file of messages){
  const locale=JSON.parse(read(file));
  for(const name of ['extensionName','extensionDescription','actionTitle'])assert.ok(locale[name].message.trim(),file+' '+name);
  assert.ok(locale.extensionDescription.message.length<=132,file);
 }
 for(const name of ['panel.html','welcome.html','privacy.html']){
  const html=read(name).toString();
  for(const [,file] of html.matchAll(/<(?:script|link|image)\b[^>]*?\s(?:src|href)="([^"]+)"/g)){
   if(!file.startsWith('#'))assert.ok(files.has(file),name+' references unpackaged dependency '+file);
  }
 }
});
test('icons have their declared dimensions and the panel and page button use their matching artwork',()=>{
 for(const size of [16,32,48,128]){const png=read('icons/icon-'+size+'.png');assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png.readUInt32BE(16),size);assert.equal(png.readUInt32BE(20),size);}
 for(const name of ['panel.html','welcome.html','privacy.html']){
  const html=read(name).toString();
  assert.match(html,/<svg class="pen-before-image"[^>]*aria-hidden="true" focusable="false"/);
  assert.match(html,/<image id="bw-pen-before" href="assets\/before\.webp"/);
  assert.match(html,/<use class="pen-use" href="#bw-pen-before"/);
  assert.ok(html.includes('<span class="brand-word">word</span>'));
  assert.doesNotMatch(html,/<img src="assets\/brand.svg"/);
 }
 const selection=read('selection.js').toString(),icon=read('assets/icon-source.svg').toString();
 assert.doesNotMatch(selection,/railBrand.textContent = 'b\/'|194 239 908 762/);
 const pen=icon.split('class="bw-before"')[1].match(/\bd="([^"]+)"/)[1];
 assert.ok(pen.length>0 && selection.includes(JSON.stringify(pen)));
 // The toolbar's small raster targets and the larger page target have
 // separate optical cuts of the same slanted stroke. Compare their geometry.
 const slash=path=>{
  const [,x,y,right,bottomRight,bottom,left]=path.match(/^M([\d.]+) ([\d.]+)H([\d.]+)L([\d.]+) ([\d.]+)H([\d.]+)Z$/).map(Number);
  assert.ok(right>x && x>left && bottom>y && bottomRight>left);
  assert.ok(right-x>bottomRight-left);
  return [(x-left)/(bottom-y),(right-x)/(bottom-y),(bottomRight-left)/(bottom-y),bottom];
 };
 const toolbar=slash(icon.split('class="bw-word"')[1].match(/\bd="([^"]+)"/)[1]);
 const page=slash(selection.split('"class":"bw-word"')[1].match(/"d":"([^"]+)"/)[1]);
 toolbar.forEach((value,i)=>assert.ok(Math.abs(value-page[i])<0.001));
 assert.ok(selection.includes('width:44px;height:44px'));
 assert.ok(selection.includes('prefers-reduced-motion: reduce'));
});
test('the 44 px selection target stays inside the viewport in both writing directions',()=>{
 const source=read('selection.js').toString();
 const start=source.indexOf('function placeAction('),end=source.indexOf('function position(',start);
 assert.ok(start>=0 && end>start);
 const place=require('node:vm').runInNewContext('('+source.slice(start,end).trim()+')');
 for(const width of [280,320,1440])for(const rtl of [false,true])for(const backwards of [false,true]){
  for(const rect of [{left:0,right:35,top:0,bottom:14},{left:width-55,right:width,top:465,bottom:480},
                    {left:0,right:width,top:465,bottom:480},{left:0,right:width,top:0,bottom:28},
                    {left:90,right:125,top:55,bottom:80}]){
   const {x,y}=place(rect,width,480,rtl,backwards,true);
   assert.ok(x>=8 && x+44<=width-8 && y>=8 && y+44<=480-8);
   assert.ok(x+44<=rect.left || x>=rect.right || y+44<=rect.top || y>=rect.bottom);
   if(rect.left===90)assert.equal(x,rtl!==backwards?38:133);
  }
 }
});

test('the published ZIP is the package recorded in compatibility and release history',()=>{
 const compatibility=require('../COMPATIBILITY.json'),current=require('../PROVENANCE.json').currentRelease;
 const file='downloads/beforeword-'+policy.version+'-chrome.zip';
 assert.equal(current.version,policy.version);
 assert.equal(current.runtimeFileCount,policy.runtimeFiles.length);
 assert.equal(compatibility.chromeRuntimeFileCount,current.runtimeFileCount);
 assert.equal(compatibility.chromePackage,file);
 assert.equal(current.chromeZipPath,file);
 const hash=sha(fs.readFileSync(path.join(__dirname,'..',file)));
 assert.equal(compatibility.chromePackageSha256,hash);
 assert.equal(current.chromeZipSha256,hash);
 assert.ok(fs.readFileSync(path.join(__dirname,'../README.md'),'utf8').includes(hash));
});
