// One line that says the idea. Copy to reels/<nn-name>.js, add <nn-name> to music/pick.py, then stills and build.
(()=>{const id='99-name';REELS[id]={title:'Short title',full:1,
  // sounds on story beats: goal, thud, touch, tick, whoosh, flap, write, flat
  hits:[[8,'whoosh'],[16,'thud'],[32,'thud'],[48,'goal']],
  // match footage, only if used: [from beat, to beat, clip, from second, to second, {x: focus 0-1}]. Run the last cut past beat 58.
  // cuts:[[0,57.6,'dallas',6,20]],
  draw(b){bg(NAVY);                                      // b = beat, 0 to 64
    hook(b,['First words','on screen'],'Reason to stay',8);  // visible at beat 0: this is also the cover
    rise(b,8.2,'First fact',540,700,120,WHITE,{end:16});
    scaled(540,1000,pop(b,16),()=>T(String(Math.round(91*out(P(b,16,8)))),0,60,300,GOLD,{al:P(b,16,.3)}));
    rise(b,48,'The payoff',540,1350,120,GOLD,{end:56.4});  // the biggest moment, late: beats 40-52
    stripe();outro(b,['One question','people argue about?'],'Tell us below',NAVY,'circle');}};})();
