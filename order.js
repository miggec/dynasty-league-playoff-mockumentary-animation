'use strict';
// the running order of the film
{ const ORDER = ['Opening', 'The managers', 'Week 2: the experiment', 'Week 5: overtime', 'Week 6: the longest quarter', 'The teabag', 'Week 8: wide open', 'Week 10: the replay', 'Tank commander Miguel', 'The Tom Bowl', 'The thing in the mine', 'Four in a row', 'The ride', 'The deal', 'Week 15', 'He took it well', 'Outside', 'The case of George', 'Epilogue'];
  const at = s => { const i = ORDER.indexOf(s.name); return i < 0 ? 99 : i; }; FILM.sort((a, b) => at(a) - at(b)); }
