import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('CORE02: one reference to each canonical component; explicit pilot opt-in',()=>{
 for(const asset of ['vnv-333-ticker.js','vnv-ticker-autopopulate.js','vnv-header-autopopulate.js','vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js','vnv-core-toolbar-pilot.css']){
  assert.equal((html.match(new RegExp('<(?:script|link)\\b[^>]*(?:src|href)="[^"]*'+asset.replaceAll('.','\\.')+'(?:\\?[^"]*)?"','g'))||[]).length,1,asset);
 }
 assert.match(html,/data-vnv-core-toolbar-pilot="v1"/);
 assert.match(html,/z-index:2147483000!important/);
 assert.match(html,/transition:opacity \.18s ease,visibility \.18s ease/);
 assert.match(html,/KhaemenesClassToolsConfigV1=Object\.freeze/);
});
test('CORE02: preserve local index and authored language ownership',()=>{
 assert.match(html,/VNV_HEADER\?\.mount\(\{replaceLegacy:true,actions:\[\]/);
 assert.match(html,/const legacyIndex=document\.getElementById\("menuButton"\)/);
 assert.match(html,/legacyIndex\?\.click\(\)/);
 assert.match(html,/const authoredLanguage=document\.getElementById\("languageToggle"\)/);
 assert.match(html,/slot\.append\(authoredLanguage\)/);
 assert.match(html,/id="menuOverlay" aria-hidden="true"/);
 assert.ok(!html.includes('src="https://vervenveda.com/assets/vnv-language.js'),'Native bilingual bridge retained until integration is verified');
 assert.match(html,/src="assets\/js\/iran-i18n\.js"/);
});
