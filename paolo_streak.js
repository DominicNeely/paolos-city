/* Paolo's City: daily practice and streak. Stored only in this browser (localStorage 'paoloStreakV1'). */
(function(){
var KEY='paoloStreakV1';
function ds(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function add(d,n){var e=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return e}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'{}')||{};s.days=s.days||{};s.best=s.best||0;return s}catch(e){return{days:{},best:0}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
/* streak = consecutive practised days ending today, or ending yesterday if today is not done yet */
function streak(days,today){
 var t=today||new Date(),d=days[ds(t)]?t:add(t,-1),n=0;
 while(days[ds(d)]){n++;d=add(d,-1)}
 return n;
}
function mark(){
 var s=load(),k=ds(new Date());s.days[k]=(s.days[k]||0)+1;
 var keys=Object.keys(s.days).sort();while(keys.length>120)delete s.days[keys.shift()];
 var n=streak(s.days);if(n>s.best)s.best=n;save(s);return n;
}
function info(today){var s=load(),t=today||new Date();return {streak:streak(s.days,t),best:Math.max(s.best,streak(s.days,t)),doneToday:!!s.days[ds(t)],days:s.days}}
function render(el,next,today){
 if(!el)return;var t=today||new Date(),i=info(t);
 var dow=(t.getDay()+6)%7,mon=add(t,-dow),L=['M','T','W','T','F','S','S'],dots='';
 for(var k=0;k<7;k++){var d=add(mon,k),on=!!i.days[ds(d)],isT=ds(d)===ds(t);
  dots+='<span style="display:inline-block;margin:0 3px;text-align:center;font-size:12px;color:#52685e"><span style="display:block;width:28px;height:28px;line-height:24px;border-radius:50%;box-sizing:border-box;border:2px solid '+(on?'#176b60':isT?'#d49a29':'#c9d8cf')+';background:'+(on?'#176b60':'#fff')+';color:#fff;font-size:15px">'+(on?'✓':'')+'</span>'+L[k]+'</span>'}
 var mc=0;try{mc=Object.keys((JSON.parse(localStorage.getItem('paoloChecksV1')||'{}')||{}).mistakes||{}).length}catch(e){}
 var head=i.streak>0?'🔥 '+i.streak+(i.streak===1?' day':' days')+' in a row':'🔥 Start your streak today!';
 var sub=i.doneToday?'Today’s goal is done. Come back tomorrow to keep it going!':(i.streak>0?'Finish one activity today to keep your streak.':'Finish one activity to light the flame.');
 var best=i.best>1?'<div style="font-size:13px;color:#52685e">Best streak: '+i.best+' days</div>':'';
 var nu=next?(next[3]?next[2]+(next[2].indexOf('?')>-1?'&quick=1':'?quick=1'):next[2]):'';var href=next?(mc?'review.html?daily=1&next='+encodeURIComponent(nu)+'&nn='+encodeURIComponent(next[1]):nu):'',lbl=next?(mc?'▶ Today’s lesson: quick review, then '+next[1]:(next[3]?'▶ Today’s 5-minute lesson: ':'▶ Today’s lesson: ')+next[1]):'';
 var btn=next?'<a href="'+href+'" style="display:block;box-sizing:border-box;width:100%;height:auto;min-height:0;aspect-ratio:auto;margin:10px 0 0;background:#176b60;color:#fff;text-decoration:none;font-weight:700;text-align:center;padding:14px;border-radius:14px;font-size:19px;line-height:1.3">'+lbl+'</a>':'<div style="margin-top:10px;font-weight:700">🎉 You have every stamp. Explore anywhere you like!</div>';
 var rv=mc?'<a href="review.html" style="display:block;box-sizing:border-box;width:100%;height:auto;min-height:0;margin:8px 0 0;background:#fff3cf;color:#183c35;border:2px solid #e6c34a;text-decoration:none;font-weight:700;text-align:center;padding:12px;border-radius:14px;font-size:17px;line-height:1.3">🔁 Practise what you missed ('+mc+')</a>':'';
 el.innerHTML='<div style="background:#fff;border:2px solid #dfe6dc;border-radius:16px;padding:14px;margin:10px 0;text-align:center"><div style="font-size:22px;font-weight:800">'+head+'</div><div style="margin:8px 0 2px">'+dots+'</div><div style="font-size:15px">'+sub+'</div>'+best+btn+rv+'</div>';
}
window.PAOLO_STREAK={mark:mark,info:info,render:render,_streak:streak,_ds:ds};
})();
