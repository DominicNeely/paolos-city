/* Paolo's City: the single source of truth for the recommended learning route.
   Used by learning_passport.html (stamps and Next adventure) and index.html (Next stop on the map).
   To add an activity, add one line below. Task = [id, label, url, checkId (optional), place (optional)].
   `place` must match the aria-label of a building on the city map (for example 'School').
   `legacy` maps the old position-based stamp keys to the stable ids (do not change). */
window.PAOLO_ROUTE={
stages:[['🌱 English Explorer',[['article-detective','Article Detective','beginner_adventure.html?activity=articles'],['classroom-words','Classroom words','beginner_adventure.html?activity=school'],['my-bag','My Bag of Things','beginner_adventure.html?activity=bag'],['park-games','Welcome to the Park','beginner_adventure.html?activity=park'],['monster-builder','Monster Builder','monster_builder.html'],['paolos-house','Paolo’s House','beginner_adventure.html?activity=house'],['songs','Songs and movement','paolos_music_room.html'],['chk-articles','A or An? check','progress_checks.html?check=a1-articles','a1-articles'],['chk-plurals','One or Many? check','progress_checks.html?check=a1-plurals','a1-plurals'],['chk-the','A or The? check','progress_checks.html?check=a1-the','a1-the'],['chk-pronouns','He, She, It or They? check','progress_checks.html?check=a1-pronouns','a1-pronouns'],['chk-park','Welcome to the Park check','progress_checks.html?check=a1-park','a1-park']]],['🧱 Sentence Builder',[['sentence-factory','Sentence Factory','sentence_factory_v2.html'],['my-family','My family','paolos_family.html?v=5'],['chk-prepositions','Where Is It?','where_is_it.html','a1-prepositions'],['everyday-conversations','Everyday conversations','paolos_classroom.html'],['weather-station','Weather Station','paolos_weather_station_v3.html']]],['🔎 Grammar Detective',[['wake-up-elbow','Wake Up the Elbow','wake_up_the_elbow_v2.html?v=31','a1-elbow'],['short-answers','Short Answers','short_answers.html','a1-shortanswers'],['whose-is-it','Whose Is It?','whose_is_it.html','a2-whose'],['make-me-say-yes','Make Me Say YES','make_me_say_yes.html'],['guess-my-profile','Guess My Profile','guess_my_profile_v5.html'],['modal-machine','Modal Machine','modal_machine_v3.html','a2-modals'],['chk-feelings','How Are You Feeling?','how_are_you_feeling.html','a1-feelings'],['chk-traits','Character Traits','character_traits.html','a1-traits']]],['⏳ Time Traveller',[['paolos-week',"Paolo's Week",'paolos_week.html','a2-week'],['chk-doq','Do I Move?','do_questions.html','a1-doquestions'],['zoo','Zoo Animals','zoo_check.html','a1-zoo'],['chk-diet','Plant-Eaters and Meat-Eaters','diet_check.html','a1-diet'],['reserve','Nature Reserve','nature_reserve_check.html','a1-reserve'],['zookeeper','Zookeeper Roleplay','zookeeper_check.html','a2-zookeeper'],['guess-animal','Guess My Animal','guess_my_animal.html'],['chk-adverbs','Adverb Detective','adverb_detective.html','a2-adverbs'],['chk-continuous','Stick Man Now','stick_man_now.html','a2-continuous'],['time-machine','Time Machine','time_machine_v2.html','a2-timemachine'],['broken-time-machine','Broken Time Machine','broken_time_machine.html','a2-brokentm'],['time-detective','Time Detective','time_detective.html','a2-detective'],['museum','Paolo’s Museum','museum_check.html','a2-museum'],['question-master','Question Master','who_does_what.html','a2-who'],['question-master-gc','Grand Challenge','question_master_grand_challenge.html','a2-grand'],['chk-weekend','Weekend Plans','weekend_plans.html','a2-weekend'],['chk-future','Future Detectives','future_detectives.html','a2-future'],['what-if','What If? Workshop','what_if_workshop_v3.html'],['chk-perfect','Have You Ever?','have_you_ever.html','b1-perfect'],['chk-forsince','For and Since','for_since.html','b1-forsince'],['chk-psvspp','Past or Perfect?','past_or_perfect.html','b1-psvspp'],['chk-cond2','Second Conditional','second_conditional.html','b1-cond2'],['chk-passive','The Passive','passive.html','b1-passive'],['chk-relatives','Relative Clause Detective','relative_clause_detective.html','b1-relatives']]],['🌍 City Adventurer',[['supermarket','Supermarket','supermarket_check.html','a1-supermarket'],['restaurant','Restaurant','restaurant_check.html','a1-restaurant'],['chk-movement','Where To?','where_to.html','a2-movement'],['city-directions','City directions','city_centre_check.html','a2-citycentre'],['birthday-mission','Birthday Mission','birthday_check.html','a2-birthday']]]],
legacy:{'0-0':'article-detective','0-1':'classroom-words','0-2':'my-bag','0-3':'songs','1-0':'sentence-factory','1-1':'my-family','1-2':'everyday-conversations','1-3':'weather-station','2-0':'wake-up-elbow','2-1':'short-answers','2-2':'question-master','2-3':'modal-machine','3-0':'time-machine','3-1':'broken-time-machine','3-2':'time-detective','4-0':'supermarket','4-1':'restaurant','4-2':'city-directions','4-3':'birthday-mission'}
};
(function(){
var PLACES={'classroom-words':'School','my-bag':'School','park-games':'Park','monster-builder':'Park','paolos-house':'Paolo’s House','everyday-conversations':'School','sentence-factory':'Grammar Workshop','wake-up-elbow':'Grammar Workshop','short-answers':'Grammar Workshop','make-me-say-yes':'Grammar Workshop','chk-feelings':'Grammar Workshop','chk-traits':'Grammar Workshop','chk-prepositions':'Paolo\u2019s House','time-machine':'Time Laboratory','paolos-week':'School','chk-future':'Time Laboratory','chk-weekend':'Paolo\u2019s House','supermarket':'Supermarket','restaurant':'Restaurant','city-directions':'City Centre','chk-movement':'City Centre','chk-perfect':'Time Laboratory','chk-relatives':'Time Laboratory','chk-forsince':'Time Laboratory','chk-psvspp':'Time Laboratory','chk-cond2':'Time Laboratory','chk-passive':'Time Laboratory','chk-doq':'Time Laboratory','museum':'Museum','zoo':'Zoo','chk-diet':'Zoo','reserve':'Nature Reserve','zookeeper':'Zoo','guess-animal':'Zoo'};
PAOLO_ROUTE.stages.forEach(function(s){s[1].forEach(function(t){if(PLACES[t[0]])t[4]=PLACES[t[0]]})});
})();

/* Activities whose completion is read automatically from the page's own saved progress.
   'article-detective' is lesson 1 in Beginner Adventure (saved in the english-adventure-connected-vNN key). */
PAOLO_ROUTE.AUTO={'article-detective':{lesson:1},'park-games':{lesson:3}};
/* Beginner Adventure games that are not numbered lessons record 'finished' in paoloActivitiesV1 (see actDone in beginner_adventure.html). */
PAOLO_ROUTE.ACT={'classroom-words':'school','my-bag':'bag','park-games':'park','paolos-house':'house','guess-my-profile':'profile','make-me-say-yes':'yes','songs':'songs','monster-builder':'monster','guess-animal':'guess-animal'};
PAOLO_ROUTE.autoDone=function(id){
  var ac=PAOLO_ROUTE.ACT[id];
  if(ac){try{var dd=JSON.parse(localStorage.getItem('paoloActivitiesV1')||'{}')||{};if(dd[ac])return true}catch(e){}}
  var a=PAOLO_ROUTE.AUTO[id];if(!a)return false;
  try{
    var keys=['english-adventure-connected-v12','english-adventure-connected-v11','english-adventure-connected-v10','english-adventure-connected-v9','english-adventure-connected-v8','english-adventure-connected-v7','english-adventure-connected-v6','english-adventure-connected-v5','english-adventure-connected-v4','english-adventure-connected-v3','english-adventure-connected-v2','english-adventure-connected-v1'];
    for(var i=0;i<keys.length;i++){
      var raw=localStorage.getItem(keys[i]);
      if(raw){var d=JSON.parse(raw);if(d)return !!(d.done&&d.done.indexOf(a.lesson)>-1)}
    }
  }catch(e){}
  return false;
};
/* The next stop that is not done yet (same rule as the homepage Next stop). */
PAOLO_ROUTE.nextStop=function(){
  function rd(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}}
  var R=PAOLO_ROUTE,stamps=rd('paoloPassportV1'),checks=rd('paoloChecksV1'),next=null;
  function done(t){
    if(stamps[t[0]])return true;
    if(t[3]&&checks[t[3]]&&checks[t[3]].stars>0)return true;
    if(R.autoDone&&R.autoDone(t[0]))return true;
    return Object.keys(R.legacy).some(function(k){return R.legacy[k]===t[0]&&stamps[k]});
  }
  R.stages.some(function(st){return st[1].some(function(t){if(!done(t)){next=t;return true}})});
  return next;
};
