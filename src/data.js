/* ============================================================
   DATA: teams, juniors, positions, money, names
   Every team, coach and trophy here is invented.
   ============================================================ */

const CONFS = ['East', 'West'];
const DIVS = ['Snowbelt', 'Seaboard', 'Prairie', 'Far West'];

/* city, nickname, code, main colour, second colour, local tax on top of federal (rough), market size 1-5, crest, farm town */
const TEAMS = [
  // Snowbelt
  ['Halifax', 'Donairs', 'HFX', '#7A2E1D', '#F7E3B5', .18, 2, 'donair', 'Moncton'],
  ['Quebec City', 'Toboggans', 'QUE', '#1F4E9E', '#FFFFFF', .17, 3, 'toboggan', 'Trois-Rivières'],
  ['Montreal', 'Cones', 'MTL', '#D1480A', '#FFFFFF', .17, 5, 'cone', 'Sherbrooke'],
  ['Ottawa', 'Backbenchers', 'OTT', '#2F4A3C', '#D8C79A', .17, 3, 'bench', 'Belleville'],
  ['Toronto', 'Raccoons', 'TOR', '#3A3F47', '#D3DAE1', .17, 5, 'raccoon', 'Peterborough'],
  ['Hamilton', 'Smokestacks', 'HAM', '#F2B705', '#1B1B1D', .17, 2, 'stacks', 'Brantford'],
  ['Buffalo', 'Lake Effect', 'BUF', '#0E3A6E', '#FFC20E', .11, 3, 'snow', 'Rochester'],
  ['Boston', 'Chowder', 'BOS', '#23425F', '#F6EBD3', .09, 4, 'bowl', 'Portland, Maine'],
  // Seaboard
  ['New York', 'Pigeons', 'NYP', '#56677A', '#F3E4F7', .11, 5, 'pigeon', 'Bridgeport'],
  ['New Jersey', 'Turnpikes', 'NJT', '#136F3A', '#FFFFFF', .1, 3, 'sign', 'Trenton'],
  ['Philadelphia', 'Grudge', 'PHI', '#C1272D', '#141414', .07, 4, 'grudge', 'Allentown'],
  ['Pittsburgh', 'Bridges', 'PIT', '#111317', '#FFC72C', .04, 3, 'bridge', 'Erie'],
  ['Washington', 'Lobbyists', 'WSH', '#2B2D55', '#CFCFE6', .1, 4, 'briefcase', 'Norfolk'],
  ['Raleigh', 'Possums', 'RAL', '#6B5E70', '#F9D3DA', .045, 2, 'possum', 'Greensboro'],
  ['Tampa', 'Manatees', 'TAM', '#2F6E7E', '#F4F1E4', 0, 3, 'manatee', 'Orlando'],
  ['Miami', 'Iguanas', 'MIA', '#5FA82C', '#12343B', 0, 3, 'iguana', 'Savannah'],
  // Prairie
  ['Winnipeg', 'Windchill', 'WPG', '#1B3A5C', '#A9DDF3', .14, 2, 'wind', 'Thunder Bay'],
  ['Saskatoon', 'Elevators', 'SKN', '#A85A17', '#FFF3D6', .11, 1, 'elevator', 'Regina'],
  ['Minnesota', 'Mittens', 'MIN', '#7B1E3B', '#F6D8DF', .098, 3, 'mitten', 'Duluth'],
  ['Chicago', 'Deep Dish', 'CHI', '#9E1B1B', '#FFD166', .05, 5, 'slice', 'Peoria'],
  ['Detroit', 'Spark Plugs', 'DET', '#1557C0', '#FFE14D', .045, 4, 'spark', 'Grand Rapids'],
  ['Milwaukee', 'Bubblers', 'MIL', '#2AA5C9', '#0B2E3A', .077, 2, 'bubbler', 'Green Bay'],
  ['Nashville', 'Rhinestones', 'NSH', '#B5145F', '#FFE8F3', 0, 3, 'gem', 'Chattanooga'],
  ['Dallas', 'Big Hats', 'DAL', '#4A2F1B', '#F2E2C4', 0, 4, 'hat', 'Tulsa'],
  // Far West
  ['Calgary', 'Flapjacks', 'CGY', '#C98A1B', '#3B1F0B', .12, 3, 'flapjack', 'Lethbridge'],
  ['Edmonton', 'Block Heaters', 'EDM', '#14213D', '#FF8A2A', .12, 3, 'plug', 'Red Deer'],
  ['Vancouver', 'Umbrellas', 'VAN', '#0B5D57', '#CFEFE7', .17, 4, 'umbrella', 'Abbotsford'],
  ['Seattle', 'Drip', 'SEA', '#3D2B23', '#9FD3C7', .099, 3, 'drip', 'Boise'],
  ['Denver', 'Nosebleeds', 'DEN', '#6C3FA0', '#F9CBD2', .044, 3, 'nose', 'Colorado Springs'],
  ['Las Vegas', 'Neon', 'LVN', '#16121F', '#39F2C0', 0, 4, 'neon', 'Reno'],
  ['Los Angeles', 'Extras', 'LAE', '#C9A227', '#1A1A1A', .133, 4, 'clapper', 'Bakersfield'],
  ['Arizona', 'Mirage', 'ARI', '#D98E5F', '#3A1D12', .025, 1, 'mirage', 'Tucson'],
].map((t, i) => ({ id: i, city: t[0], name: t[1], abbr: t[2], c1: t[3], c2: t[4], tax: t[5], mkt: t[6], icon: t[7], farm: t[8], conf: i >> 4, dv: i >> 3 }));

const divName = t => DIVS[TEAMS[t].dv] + ' Division';
const full = t => TEAMS[t].city + ' ' + TEAMS[t].name;
const homeIsCanada = t => TEAMS[t].tax >= .11 && ![6, 8].includes(t);

/* tier 2 = contender, 1 = decent, 0 = small town */
const JUNIORS = [
  ['Flin Flon', 'Flannels', 2, '#8C1C13', '#F4E9D8'], ['Medicine Hat', 'Haberdashers', 2, '#2C3E50', '#E8D5B5'], ['Moose Jaw', 'Molars', 2, '#0F6E84', '#FFFFFF'],
  ['Sudbury', 'Nickels', 2, '#3F474F', '#E6EBEF'], ['Rimouski', 'Snowshoes', 2, '#123C69', '#F5E6CA'], ['Kamloops', 'Switchbacks', 2, '#7A4419', '#FBE9C6'],
  ['Kitchener', 'Schnitzels', 2, '#B88A00', '#1D1A12'], ['Swift Current', 'Canoes', 2, '#1B6B4A', '#F6F0DC'],
  ['Red Deer', 'Crossings', 1, '#A3231F', '#FFFFFF'], ['Thunder Bay', 'Sleeping Bags', 1, '#4B3F72', '#F1ECFA'], ['Sault Ste. Marie', 'Locks', 1, '#24566B', '#F2D388'],
  ['Prince George', 'Long Drives', 1, '#2E5339', '#F4F1DE'], ['Brandon', 'Wheatsheaves', 1, '#C08A1E', '#2A1C06'], ['Owen Sound', 'Ferry Lineups', 1, '#1F5F8B', '#F4F9FC'],
  ['Val-d’Or', 'Headlamps', 1, '#232323', '#FFD447'], ['Moncton', 'Tides', 1, '#355C7D', '#F8E9D6'],
  ['Dryden', 'Blackflies', 0, '#2B2B2B', '#E3E3E3'], ['Kapuskasing', 'Parkas', 0, '#C4501B', '#FFF4E6'], ['Cape Breton', 'Causeways', 0, '#5A6B4C', '#F5F3E7'],
  ['Estevan', 'Short Rows', 0, '#8A5A2B', '#FFF1D9'], ['Smiths Falls', 'Chocolate Bars', 0, '#4A2A1A', '#F3DFC1'], ['Fort McMurray', 'Overtimes', 0, '#1E2A38', '#F28C28'],
  ['Dawson Creek', 'Mile Zeros', 0, '#6B1E3C', '#FDEEF2'], ['Truro', 'Tidal Bores', 0, '#6E4B3A', '#D9EDF5'],
].map((c, i) => ({ id: i, name: c[0], nick: c[1], tier: c[2], c1: c[3], c2: c[4] }));
const TIER = ['Small town', 'Decent team', 'Contender'];

/* attribute: [key, label, type, weight]   P body, S technique, M reading the game, T toughness, X for show
   pk1-pk2: peak years. wear: mileage a full season adds. hurt: injury chance per half season. teeth: how many a season, on average. */
const POS = {
  C: { name: 'Centre', short: 'C', pk1: 24, pk2: 28, wear: 4.4, hurt: .15, val: 1.5, boost: .17, fame: 1.4, teeth: .24,
    blurb: 'You’ll take every faceoff and most of the blame.',
    at: [['skt', 'Skating', 'P', .2], ['vis', 'Vision', 'M', .23], ['hnd', 'Hands', 'S', .2], ['sht', 'Shot', 'S', .14], ['fo', 'Faceoffs', 'M', .13], ['tough', 'Toughness', 'T', .1]] },
  W: { name: 'Winger', short: 'W', pk1: 24, pk2: 28, wear: 4.2, hurt: .15, val: .7, boost: .14, fame: 1.4, teeth: .22,
    blurb: 'Shoot, score, and wave your stick around until somebody passes.',
    at: [['skt', 'Skating', 'P', .22], ['sht', 'Shot', 'S', .26], ['hnd', 'Hands', 'S', .18], ['tim', 'Timing', 'M', .19], ['str', 'Strength', 'P', .07], ['tough', 'Toughness', 'T', .08]] },
  OD: { name: 'Attacking defence', short: 'D', pk1: 25, pk2: 29, wear: 4.3, hurt: .14, val: 1, boost: .15, fame: 1.1, teeth: .22,
    blurb: 'You keep wandering off up the ice. It’s great until it isn’t.',
    at: [['skt', 'Skating', 'P', .23], ['pas', 'Passing', 'S', .25], ['sht', 'Shot', 'S', .13], ['read', 'Reads', 'M', .22], ['str', 'Strength', 'P', .08], ['tough', 'Toughness', 'T', .09]] },
  DD: { name: 'Shutdown defence', short: 'D', pk1: 26, pk2: 30, wear: 5.8, hurt: .18, val: -.8, boost: .13, fame: .55, teeth: .38,
    blurb: 'You get hit by pucks for a living. Nobody’s making a poster of it.',
    at: [['posn', 'Positioning', 'M', .28], ['stk', 'Stick', 'S', .21], ['str', 'Strength', 'P', .18], ['skt', 'Skating', 'P', .14], ['tough', 'Shot blocking', 'T', .19]] },
  G: { name: 'Goalie', short: 'G', pk1: 27, pk2: 32, wear: 2.6, hurt: .09, val: -.5, boost: .35, fame: 1, teeth: .04,
    blurb: 'Longest careers, strangest habits. People will be careful how they talk to you.',
    at: [['ref', 'Reflexes', 'P', .2], ['posn', 'Positioning', 'M', .27], ['glv', 'Glove', 'S', .19], ['reb', 'Rebounds', 'S', .14], ['calm', 'Calm', 'M', .2], ['talk', 'Small talk', 'X', 0]] },
  E: { name: 'Enforcer', short: 'E', pk1: 24, pk2: 28, wear: 7.4, hurt: .19, val: -5, boost: .05, fame: 1, teeth: .6,
    blurb: 'Hard mode. It’s five minutes a night, and the job’s been dying out for years.',
    at: [['fst', 'Fists', 'S', .26], ['str', 'Strength', 'P', .19], ['bal', 'Balance', 'P', .16], ['tim', 'Timing', 'M', .2], ['tough', 'Toughness', 'T', .19], ['hnd', 'Soft hands', 'X', 0]] },
};
const POSKEYS = ['C', 'W', 'OD', 'DD', 'G', 'E'];

/* yearly pay in $m by overall rating: 60 65 70 75 80 85 90 95 99 */
const PAY = {
  C: [.9, .95, 1.3, 3.4, 6.8, 10.5, 14.5, 18, 21], W: [.9, .95, 1.2, 3.1, 6.2, 9.6, 13.2, 17, 19.5], OD: [.9, .95, 1.2, 3.2, 6.6, 9.8, 13, 16, 18.5],
  DD: [.9, .95, 1.2, 2.9, 5.2, 7.2, 9, 10.5, 12], G: [.9, .95, 1.1, 2.4, 5.2, 7.8, 10.6, 13, 15], E: [.9, .9, 1, 1.25, 1.6, 2.1, 2.6, 3, 3.4],
};
/* first contracts, with bonuses, by draft pick: $m a year */
const FIRSTPAY = [[1, 3.6], [3, 2.6], [10, 1.7], [20, 1.25], [32, 1.1], [64, 1.02], [224, .97]];
const FARMPAY = .09;

const NAMES = {
  first: ['Gord', 'Doug', 'Murray', 'Réal', 'Lorne', 'Wendell', 'Garnet', 'Ches', 'Normand', 'Darcy', 'Clare', 'Orest', 'Barry', 'Lyle', 'Gaétan', 'Merv', 'Stu', 'Vern', 'Yvon', 'Kelly'],
  last: ['Petryshyn', 'Laframboise', 'McCorkindale', 'Bouchard-Lunn', 'Hrycak', 'Dueck', 'Tkachenko', 'Fennimore', 'Olafson', 'Desrosiers', 'Pickersgill', 'Wiebe', 'Kowalchuk', 'MacQuarrie', 'Thibodeau', 'Lahti', 'Svensson', 'Novotny', 'Oates', 'Skiffington', 'Baptiste', 'Hrabchak'],
  partner: ['Morgan', 'Casey', 'Dale', 'Noor', 'Sam', 'Jo', 'Avery', 'Remy', 'Kit', 'Lou'],
  job: ['a large-animal vet', 'a ferry captain', 'a geologist', 'a court stenographer', 'a crossing guard', 'a luthier', 'a weather forecaster', 'a high-school physics teacher', 'a forest-fire lookout', 'a tax auditor'],
  kid: ['Maeve', 'Gordie', 'Pearl', 'Theo', 'Birdie', 'Angus', 'Odette', 'Hughie', 'Fern', 'Wally'],
  dog: ['Icing', 'Gary', 'Poutine', 'Offside', 'Linda', 'Gravy Boat', 'Mr. Dressing'],
  host: ['Hendersons', 'Friesens', 'Gauthiers', 'Popowiches', 'MacIsaacs', 'Lindholms'],
};

const RANDOM_PLAYERS = ['Danny Kowalchuk', 'Tyler Marsh', 'Luc Beauchemin', 'Owen Applegarth', 'Ryan Tran', 'Mason Fairweather', 'Jordan Whitlock', 'Eero Lehtonen', 'Cam Baptiste', 'Noah Dueck', 'Elliot Sandhu', 'Sean Gillespie'];

/* how far up the ice you've got. 100 is the far net. The blue lines and centre are at 36, 50 and 64. */
const MARKS = [[10, 'A regular'], [22, 'On a poster'], [36, 'On a cereal box'], [50, 'A street named after you'], [64, 'A rink named after you'], [84, 'Talk of a statue'], [100, 'The Hall of Fame']];

const TITLE = 'Kettle';
