const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const code=readFileSync('assets/journal-analytics.js','utf8');
function setup(host='monsieurbuongiorno.com',path='/shopping/'){
 const calls=[];let listener;const ph={__SV:1,init:(...x)=>calls.push(['init',...x]),register:x=>calls.push(['register',x]),capture:(...x)=>calls.push(x)};
 const context={location:{hostname:host,origin:'https://'+host,href:'https://'+host+path,pathname:path},posthog:ph,window:{posthog:ph},URL,document:{addEventListener:(type,fn)=>listener=fn}};
 vm.runInNewContext(code,context);return {calls,click:(a)=>listener({target:{closest:()=>a}})};
}
function anchor(href,opts={}){return {href,dataset:opts.hotel?{hotel:opts.hotel}:{},textContent:'Pick',classList:{contains:()=>!!opts.subscribe},closest:sel=>sel==='.shop-categories'&&opts.category?{}:null};}
let s=setup();assert.equal(s.calls.filter(x=>x[0]==='$pageview').length,1);assert.equal(s.calls[0][2].capture_pageview,false);assert.equal(s.calls[1][0],'register');
for(const [a,event] of [[anchor('https://go.shopmy.us/p-123?secret=omit'),'shopmy_link_clicked'],[anchor('https://www.etthem.se/',{hotel:'Ett Hem'}),'hotel_link_clicked'],[anchor('https://monsieurbuongiorno.com/shopping/#hotels',{category:true}),'shopping_category_clicked'],[anchor('https://monsieurbuongiorno.substack.com/p/on-creation'),'journal_article_clicked'],[anchor('https://monsieurbuongiorno.substack.com/subscribe'),'newsletter_link_clicked'],[anchor('https://monsieurbuongiorno.com/#letter',{subscribe:true}),'newsletter_link_clicked'],[anchor('https://monsieurbuongiorno.com/shopping/bathroom/'),'article_link_clicked']]){
 const before=s.calls.length;s.click(a);assert.equal(s.calls.length,before+1);assert.equal(s.calls.at(-1)[0],event);assert(!s.calls.at(-1)[1].link.includes('?'));}
assert.equal(setup('localhost').calls.length,0);assert.equal(setup('preview.netlify.app').calls.length,0);
s=setup('monsieurbuongiorno.com','/shopping/bathroom/');s.click(anchor('https://www.carita.com/'));assert.equal(s.calls.at(-1)[0],'product_link_clicked');
s.click(null);assert.equal(s.calls.at(-1)[0],'product_link_clicked');
console.log('Analytics checks passed: pageview order, one event per click, nested targets, preview exclusion, destination query stripping, direct referrals.');
