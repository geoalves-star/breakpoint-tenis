// =============== v4.3: torcida ===============
function crowdMood(){const m=S.me,home=CUR_EV&&CUR_EV.iso===COUNTRIES[m.c][0];if((m.boo||0)>S.w)return -1;if((home&&(m.app??50)>=55)||(m.app??50)>=85)return 1;return 0}
function booSet(wk,why){const m=S.me;m.boo=Math.max(m.boo||0,S.w+wk);if(why)news(why)}

