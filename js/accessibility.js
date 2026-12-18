/* Three persistent text sizes plus independent high-contrast preference. */
(function () {
 'use strict';
 var root=document.documentElement;
 var sizes=['standard','large','extra'];
 function read(k){try{return localStorage.getItem(k);}catch(e){return null;}}
 function write(k,v){try{localStorage.setItem(k,v);}catch(e){}}
 function announce(text){var live=document.getElementById('prefAnnounce');if(live)live.textContent=text;}
 function readout(){var el=document.querySelector('[data-pref-readout]');if(el)el.textContent='Current text size: '+(root.getAttribute('data-text-size')||'standard')+' · high contrast: '+(root.classList.contains('contrast-high')?'On':'Off');}
 function textSize(size,persist){
  if(sizes.indexOf(size)<0)size='standard';
  root.setAttribute('data-text-size',size);root.classList.toggle('text-lg',size!=='standard');
  document.querySelectorAll('[data-text-size-choice]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-text-size-choice')===size));});
  if(persist){write('chc:text-size',size);write('chc:text-lg',size==='standard'?'0':'1');announce('Text size: '+size);}
  readout();document.dispatchEvent(new Event('chc:preferences-change'));
 }
 function contrast(on,persist){
  root.classList.toggle('contrast-high',on);
  document.querySelectorAll('[data-toggle-contrast]').forEach(function(b){b.setAttribute('aria-pressed',String(on));var state=b.querySelector('.pref-toggle__state');if(state)state.textContent=on?'On':'Off';});
  if(persist){write('chc:contrast',on?'1':'0');announce('High contrast '+(on?'on':'off'));}
  readout();document.dispatchEvent(new Event('chc:preferences-change'));
 }
 function init(){
  document.addEventListener('keydown',function(e){
   if(e.key!=='Home'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;
   var target=e.target;
   if(target instanceof Element && target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="combobox"],[role="slider"],[role="spinbutton"],[role="tablist"],[role="menu"],[role="tree"],[role="grid"]'))return;
   e.preventDefault();window.scrollTo({top:0,left:0,behavior:'instant'});
  });
  textSize(read('chc:text-size')||(read('chc:text-lg')==='1'?'large':'standard'),false);
  contrast(read('chc:contrast')==='1',false);
  document.querySelectorAll('[data-text-size-choice]').forEach(function(b){b.addEventListener('click',function(){textSize(b.getAttribute('data-text-size-choice'),true);});});
  document.querySelectorAll('[data-toggle-contrast]').forEach(function(b){b.addEventListener('click',function(){contrast(!root.classList.contains('contrast-high'),true);});});
  document.addEventListener('keydown',function(e){if(e.altKey&&e.shiftKey&&e.key.toLowerCase()==='c'){e.preventDefault();contrast(!root.classList.contains('contrast-high'),true);}});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
