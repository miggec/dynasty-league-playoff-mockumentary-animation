'use strict';
// the running order of the film, week by week
{ const ORDER = ['Opening', 'The managers', 'The season', 'Week 1: high hopes', 'Week 2: the experiment', 'The Witching Hour', 'Week 5: overtime', 'Week 6: the longest quarter', 'Week 8: the teabag', 'Week 8: wide open', 'Week 10: the replay', 'Weeks 9 to 11: fire sale', 'Week 11: the Tom Bowl', 'Week 11: the deal', 'Weeks 11 to 14: the streaks', 'Week 14: the thing in the mine', 'Week 14: the tank', 'Week 14: the race', 'Week 15: the decider', 'He took it well', 'Outside', 'The case of George', 'Epilogue'];
  for (const s of FILM) if (!ORDER.includes(s.name)) console.error('not in the running order: ' + s.name);
  FILM.sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name)); }
