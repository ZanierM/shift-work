/* ============================================================
   DATA: teams, juniors, colleges, positions, money, names
   The teams are real, as they stood for 2026–27, plus Chilliwack, who start the same fall the game does. The players, coaches and trophies are invented.
   ============================================================ */

const DIVS = ['Atlantic', 'Metropolitan', 'Central', 'Pacific'];

/* number, city, nickname, letters, main colour, second colour, local tax on top of federal (rough), market size 1-5,
   the farm team: [name, nickname, letters, two colours, how you get up to the big club when they call: 0 it's just down the road, 1 you drive, 2 you fly],
   and anything the name doesn't tell you: at (the town they play in), town (the farm team's), short (for tables), ca (Canada), mild and farmMild (it hardly ever snows).
   Saved careers know a team by its number, so don't change those. */
const TEAMS = [[
  // Atlantic
  [7, 'Boston', 'Bruins', 'BOS', '#111111', '#FFB81C', .09, 4, ['Providence', 'Bruins', 'PRO', '#111111', '#FFB81C', 1]],
  [6, 'Buffalo', 'Sabres', 'BUF', '#003087', '#FFB81C', .11, 3, ['Rochester', 'Americans', 'ROC', '#0A3A82', '#C8102E', 1]],
  [20, 'Detroit', 'Red Wings', 'DET', '#CE1126', '#FFFFFF', .045, 4, ['Grand Rapids', 'Griffins', 'GR', '#111111', '#CE1126', 1]],
  [15, 'Florida', 'Panthers', 'FLA', '#C8102E', '#B9975B', 0, 3, ['Charlotte', 'Checkers', 'CLT', '#C8102E', '#111111', 2], { at: 'Fort Lauderdale', mild: 1, farmMild: 1 }],
  [2, 'Montreal', 'Canadiens', 'MTL', '#AF1E2D', '#192168', .17, 5, ['Laval', 'Rocket', 'LAV', '#192168', '#AF1E2D', 0], { ca: 1 }],
  [3, 'Ottawa', 'Senators', 'OTT', '#DA1A32', '#B79257', .17, 3, ['Belleville', 'Senators', 'BEL', '#DA1A32', '#111111', 1], { ca: 1 }],
  [14, 'Tampa Bay', 'Lightning', 'TBL', '#002868', '#FFFFFF', 0, 3, ['Syracuse', 'Crunch', 'SYR', '#0B3C8C', '#A2AAAD', 2], { at: 'Tampa', mild: 1 }],
  [4, 'Toronto', 'Maple Leafs', 'TOR', '#00205B', '#FFFFFF', .17, 5, ['Toronto', 'Marlies', 'TOR', '#00205B', '#FFFFFF', 0], { ca: 1 }],
], [
  // Metropolitan
  [13, 'Carolina', 'Hurricanes', 'CAR', '#CE1126', '#111111', .04, 3, ['Chicago', 'Wolves', 'CHI', '#6F263D', '#B9975B', 2], { at: 'Raleigh', mild: 1 }],
  [21, 'Columbus', 'Blue Jackets', 'CBJ', '#002654', '#CE1126', .05, 2, ['Cleveland', 'Monsters', 'CLE', '#005695', '#111111', 1]],
  [9, 'New Jersey', 'Devils', 'NJD', '#CE1126', '#111111', .1, 3, ['Utica', 'Comets', 'UTC', '#111111', '#CE1126', 1], { at: 'Newark' }],
  [5, 'New York', 'Islanders', 'NYI', '#00539B', '#F47D30', .11, 3, ['Hamilton', 'Hammers', 'HAM', '#00539B', '#F47D30', 1], { short: 'NY Islanders' }],
  [8, 'New York', 'Rangers', 'NYR', '#0038A8', '#CE1126', .11, 5, ['Hartford', 'Wolf Pack', 'HFD', '#0B2265', '#CE1126', 1], { short: 'NY Rangers' }],
  [10, 'Philadelphia', 'Flyers', 'PHI', '#F74902', '#111111', .07, 4, ['Lehigh Valley', 'Phantoms', 'LV', '#111111', '#F74902', 1], { town: 'Allentown' }],
  [11, 'Pittsburgh', 'Penguins', 'PIT', '#FCB514', '#111111', .04, 3, ['Wilkes-Barre/Scranton', 'Penguins', 'WBS', '#111111', '#FCB514', 1], { town: 'Wilkes-Barre' }],
  [12, 'Washington', 'Capitals', 'WSH', '#C8102E', '#041E42', .1, 4, ['Hershey', 'Bears', 'HER', '#4F2C1D', '#D2B887', 1]],
], [
  // Central
  [19, 'Chicago', 'Blackhawks', 'CHI', '#CF0A2C', '#111111', .05, 5, ['Rockford', 'IceHogs', 'RFD', '#111111', '#CF0A2C', 1]],
  [28, 'Colorado', 'Avalanche', 'COL', '#6F263D', '#236192', .044, 3, ['Colorado', 'Eagles', 'COL', '#041E42', '#A2AAAD', 1], { at: 'Denver', town: 'Loveland' }],
  [23, 'Dallas', 'Stars', 'DAL', '#006847', '#8F8F8C', 0, 4, ['Texas', 'Stars', 'TEX', '#111111', '#006847', 1], { town: 'Cedar Park', mild: 1, farmMild: 1 }],
  [18, 'Minnesota', 'Wild', 'MIN', '#154734', '#DDCBA4', .098, 3, ['Iowa', 'Wild', 'IA', '#154734', '#A6192E', 1], { at: 'St. Paul', town: 'Des Moines' }],
  [22, 'Nashville', 'Predators', 'NSH', '#FFB81C', '#041E42', 0, 3, ['Milwaukee', 'Admirals', 'MIL', '#0C2340', '#8DB9CA', 1], { mild: 1 }],
  [17, 'St. Louis', 'Blues', 'STL', '#002F87', '#FCB514', .055, 3, ['Springfield', 'Thunderbirds', 'SPR', '#005CB9', '#FFC425', 2]],
  [31, 'Utah', 'Mammoth', 'UTA', '#6CACE4', '#010101', .045, 2, ['Tucson', 'Roadrunners', 'TUC', '#8C2633', '#E2D6B5', 2], { at: 'Salt Lake City', farmMild: 1 }],
  [16, 'Winnipeg', 'Jets', 'WPG', '#041E42', '#AC162C', .14, 2, ['Manitoba', 'Moose', 'MB', '#004C97', '#8E9090', 0], { town: 'Winnipeg', ca: 1 }],
], [
  // Pacific
  [1, 'Anaheim', 'Ducks', 'ANA', '#F47A38', '#111111', .133, 3, ['San Diego', 'Gulls', 'SD', '#0083BF', '#FF4C00', 1], { mild: 1, farmMild: 1 }],
  [24, 'Calgary', 'Flames', 'CGY', '#D2001C', '#FAAF19', .12, 3, ['Calgary', 'Wranglers', 'CGY', '#C2273D', '#F3BD48', 0], { ca: 1 }],
  [25, 'Edmonton', 'Oilers', 'EDM', '#00205B', '#FF4C00', .12, 3, ['Bakersfield', 'Condors', 'BAK', '#152342', '#DF4E10', 2], { ca: 1, farmMild: 1 }],
  [30, 'Los Angeles', 'Kings', 'LAK', '#111111', '#A2AAAD', .133, 4, ['Ontario', 'Reign', 'ONT', '#111111', '#A2AAAD', 1], { town: 'Ontario, California', mild: 1, farmMild: 1 }],
  [0, 'San Jose', 'Sharks', 'SJS', '#006D75', '#EA7200', .133, 3, ['San Jose', 'Barracuda', 'SJ', '#111111', '#006D75', 0], { mild: 1, farmMild: 1 }],
  [27, 'Seattle', 'Kraken', 'SEA', '#001628', '#99D9D9', .099, 3, ['Coachella Valley', 'Firebirds', 'CV', '#C8102E', '#FF681D', 2], { town: 'Palm Desert', mild: 1, farmMild: 1 }],
  [26, 'Vancouver', 'Canucks', 'VAN', '#00843D', '#00205B', .17, 4, ['Abbotsford', 'Canucks', 'ABB', '#00205B', '#00843D', 1], { ca: 1, mild: 1, farmMild: 1 }],
  [29, 'Vegas', 'Golden Knights', 'VGK', '#B4975A', '#333F42', 0, 4, ['Henderson', 'Silver Knights', 'HSK', '#333F42', '#C0C6CA', 0], { at: 'Las Vegas', mild: 1, farmMild: 1 }],
]].flatMap((d, dv) => d.map(([id, city, name, abbr, c1, c2, tax, mkt, f, x = {}]) => ({ id, city, name, abbr, c1, c2, tax, mkt, at: x.at || city, short: x.short || city, ca: x.ca || 0, mild: x.mild || 0, conf: dv >> 1, dv,
  farm: { name: f[0], nick: f[1], abbr: f[2], c1: f[3], c2: f[4], trip: f[5], town: x.town || f[0], mild: x.farmMild || 0 } }))).sort((a, b) => a.id - b.id);

const divName = t => DIVS[TEAMS[t].dv] + ' Division';
const full = t => TEAMS[t].city + ' ' + TEAMS[t].name;
const farmFull = t => TEAMS[t].farm.name + ' ' + TEAMS[t].farm.nick;
/* “the Marlies”, or “Providence” when the farm team has the big club's nickname */
const farmShort = t => TEAMS[t].farm.nick === TEAMS[t].name ? TEAMS[t].farm.town : 'the ' + TEAMS[t].farm.nick;
const homeIsCanada = t => !!TEAMS[t].ca;

/* number, town, nickname, letters, 2 a contender 1 decent 0 a small town, colours, 1 if the town speaks French
   Colleges are here too, because they're somewhere to play while you're too young for the farm. They go 2 big program 1 decent 0 small.
   Army and Air Force aren't, because you'd owe them five years. */
const JUNIORS = Object.entries({
  OHL: [
    [24, 'Barrie', 'Colts', 'BAR', 1, '#041E42', '#FFC72C'], [25, 'Brampton', 'Steelheads', 'BRM', 1, '#1A2857', '#8F9090'], [26, 'Brantford', 'Bulldogs', 'BFD', 2, '#111111', '#FFB81C'],
    [27, 'Erie', 'Otters', 'ERI', 1, '#002D62', '#FFC72C'], [28, 'Flint', 'Firebirds', 'FLN', 1, '#0B1F41', '#F36F21'], [29, 'Guelph', 'Storm', 'GUE', 1, '#8A1538', '#A7A9AC'],
    [20, 'Kingston', 'Frontenacs', 'KGN', 1, '#111111', '#FDB913'], [6, 'Kitchener', 'Rangers', 'KIT', 2, '#0033A0', '#C8102E'], [30, 'London', 'Knights', 'LDN', 2, '#00553A', '#FFC72C'],
    [31, 'Niagara', 'IceDogs', 'NIA', 1, '#111111', '#C8102E'], [9, 'North Bay', 'Battalion', 'NBY', 0, '#4A5D23', '#111111'], [32, 'Oshawa', 'Generals', 'OSH', 2, '#C8102E', '#0C2340'],
    [33, 'Ottawa', '67’s', 'OTT', 1, '#C8102E', '#111111'], [13, 'Owen Sound', 'Attack', 'OSA', 0, '#B31B1B', '#C99700'], [34, 'Peterborough', 'Petes', 'PBO', 1, '#6E1E33', '#FFFFFF'],
    [35, 'Saginaw', 'Spirit', 'SAG', 1, '#0C2340', '#C8102E'], [36, 'Sarnia', 'Sting', 'SAR', 0, '#FFC72C', '#111111'], [10, 'Sault Ste. Marie', 'Greyhounds', 'SSM', 1, '#C8102E', '#FFFFFF'],
    [3, 'Sudbury', 'Wolves', 'SBY', 1, '#1D4289', '#A7A9AC'], [37, 'Windsor', 'Spitfires', 'WSR', 2, '#0C2340', '#C8102E'],
  ],
  WHL: [
    [12, 'Brandon', 'Wheat Kings', 'BDN', 1, '#111111', '#C69214'], [38, 'Calgary', 'Hitmen', 'CGY', 2, '#C8102E', '#111111'], [39, 'Chilliwack', 'Rapids', 'CHW', 0, '#0B4F3C', '#40C1AC'],
    [21, 'Edmonton', 'Oil Kings', 'EDM', 2, '#C8102E', '#002D62'], [40, 'Everett', 'Silvertips', 'EVT', 2, '#00573F', '#A7A9AC'], [5, 'Kamloops', 'Blazers', 'KAM', 1, '#003087', '#FF6A13'],
    [22, 'Kelowna', 'Rockets', 'KEL', 1, '#007C89', '#C8102E'], [41, 'Lethbridge', 'Hurricanes', 'LET', 1, '#C8102E', '#0C2340'], [1, 'Medicine Hat', 'Tigers', 'MH', 2, '#F47920', '#111111'],
    [2, 'Moose Jaw', 'Warriors', 'MJ', 0, '#C8102E', '#111111'], [42, 'Penticton', 'Vees', 'PEN', 0, '#0C2340', '#6CACE4'], [43, 'Portland', 'Winterhawks', 'POR', 2, '#C8102E', '#111111'],
    [16, 'Prince Albert', 'Raiders', 'PA', 0, '#00573F', '#FFB81C'], [11, 'Prince George', 'Cougars', 'PG', 1, '#C8102E', '#111111'], [8, 'Red Deer', 'Rebels', 'RD', 1, '#7A1F35', '#111111'],
    [19, 'Regina', 'Pats', 'REG', 1, '#003087', '#C8102E'], [0, 'Saskatoon', 'Blades', 'SAS', 1, '#003DA5', '#FFC72C'], [44, 'Seattle', 'Thunderbirds', 'SEA', 1, '#003876', '#008357'],
    [45, 'Spokane', 'Chiefs', 'SPO', 2, '#C8102E', '#0C2340'], [7, 'Swift Current', 'Broncos', 'SC', 0, '#003DA5', '#00843D'], [46, 'Tri-City', 'Americans', 'TC', 1, '#0C2340', '#C8102E'],
    [47, 'Vancouver', 'Giants', 'VAN', 1, '#111111', '#C8102E'], [48, 'Victoria', 'Royals', 'VIC', 1, '#1D4F91', '#A7A9AC'], [49, 'Wenatchee', 'Wild', 'WEN', 0, '#003F72', '#A7A9AC'],
  ],
  QMJHL: [
    [50, 'Baie-Comeau', 'Drakkar', 'BAC', 0, '#C8102E', '#FFC72C', 1], [51, 'Blainville-Boisbriand', 'Armada', 'BLB', 1, '#111111', '#A7A9AC', 1], [18, 'Cape Breton', 'Eagles', 'CBE', 0, '#111111', '#FFB81C'],
    [52, 'Charlottetown', 'Islanders', 'CHA', 0, '#111111', '#C5A253'], [53, 'Chicoutimi', 'Saguenéens', 'CHI', 1, '#003DA5', '#FFFFFF', 1], [54, 'Drummondville', 'Voltigeurs', 'DRU', 2, '#C8102E', '#FFFFFF', 1],
    [55, 'Gatineau', 'Olympiques', 'GAT', 1, '#111111', '#A7A9AC', 1], [23, 'Halifax', 'Mooseheads', 'HAL', 2, '#00573F', '#C8102E'], [15, 'Moncton', 'Wildcats', 'MON', 2, '#0C2340', '#B9975B'],
    [56, 'Newfoundland', 'Regiment', 'NLR', 1, '#24466B', '#D2BE96'], [57, 'Quebec', 'Remparts', 'QUE', 2, '#C8102E', '#111111', 1], [4, 'Rimouski', 'Océanic', 'RIM', 1, '#0C2340', '#8DB9CA', 1],
    [17, 'Rouyn-Noranda', 'Huskies', 'ROU', 0, '#C8102E', '#111111', 1], [58, 'Saint John', 'Sea Dogs', 'SNB', 1, '#0C2340', '#9BB8D3'], [59, 'Shawinigan', 'Cataractes', 'SHA', 1, '#002D72', '#FFC72C', 1],
    [60, 'Sherbrooke', 'Phoenix', 'SHE', 1, '#0A2240', '#B9975B', 1], [14, 'Val-d’Or', 'Foreurs', 'VDO', 0, '#00573F', '#FFC72C', 1], [61, 'Victoriaville', 'Tigres', 'VCT', 0, '#FFB81C', '#111111', 1],
  ],
  NCAA: [
    [62, 'Michigan', 'Wolverines', 'MICH', 2, '#00274C', '#FFCB05'], [63, 'Michigan State', 'Spartans', 'MSU', 2, '#18453B', '#FFFFFF'], [64, 'Minnesota', 'Golden Gophers', 'MINN', 2, '#7A0019', '#FFCC33'],
    [65, 'Notre Dame', 'Fighting Irish', 'ND', 1, '#0C2340', '#C99700'], [66, 'Ohio State', 'Buckeyes', 'OSU', 1, '#BB0000', '#A7B1B7'], [67, 'Penn State', 'Nittany Lions', 'PSU', 2, '#041E42', '#FFFFFF'],
    [68, 'Wisconsin', 'Badgers', 'WIS', 2, '#C5050C', '#FFFFFF'], [69, 'Boston College', 'Eagles', 'BC', 2, '#98002E', '#BC9B6A'], [70, 'Boston University', 'Terriers', 'BU', 2, '#CC0000', '#FFFFFF'],
    [71, 'Maine', 'Black Bears', 'MNE', 2, '#003263', '#B0D7FF'], [72, 'Merrimack', 'Warriors', 'MER', 1, '#003768', '#F1C400'], [73, 'New Hampshire', 'Wildcats', 'UNH', 1, '#003591', '#BBBCBC'],
    [74, 'Northeastern', 'Huskies', 'NEU', 1, '#C8102E', '#111111'], [75, 'Providence', 'Friars', 'PROV', 2, '#111111', '#8A8D8F'], [76, 'UConn', 'Huskies', 'CONN', 1, '#000E2F', '#FFFFFF'],
    [77, 'UMass', 'Minutemen', 'MASS', 1, '#881C1C', '#FFFFFF'], [78, 'UMass Lowell', 'River Hawks', 'UML', 1, '#0067B1', '#C8102E'], [79, 'Vermont', 'Catamounts', 'UVM', 1, '#154734', '#FFD100'],
    [80, 'Arizona State', 'Sun Devils', 'ASU', 1, '#8C1D40', '#FFC627'], [81, 'Colorado College', 'Tigers', 'CC', 1, '#111111', '#D09B2C'], [82, 'Denver', 'Pioneers', 'DU', 2, '#8B2332', '#A89968'],
    [83, 'Miami (Ohio)', 'RedHawks', 'MIA', 1, '#C41230', '#FFFFFF'], [84, 'Minnesota Duluth', 'Bulldogs', 'UMD', 2, '#7A0019', '#FFB71E'], [85, 'North Dakota', 'Fighting Hawks', 'UND', 2, '#009A44', '#FFFFFF'],
    [86, 'Omaha', 'Mavericks', 'OMA', 1, '#D71920', '#111111'], [87, 'St. Cloud State', 'Huskies', 'SCSU', 1, '#A10209', '#111111'], [88, 'St. Thomas', 'Tommies', 'UST', 1, '#510C76', '#97999B'],
    [89, 'Western Michigan', 'Broncos', 'WMU', 2, '#532E1F', '#F1C500'], [90, 'Augustana', 'Vikings', 'AUG', 1, '#002D62', '#FFDD00'], [91, 'Bemidji State', 'Beavers', 'BSU', 1, '#00543C', '#FFFFFF'],
    [92, 'Bowling Green', 'Falcons', 'BGSU', 1, '#FE5000', '#4F2C1D'], [93, 'Ferris State', 'Bulldogs', 'FSU', 0, '#BA0C2F', '#FFD043'], [94, 'Lake Superior State', 'Lakers', 'LSSU', 0, '#003F87', '#FFC61E'],
    [95, 'Michigan Tech', 'Huskies', 'MTU', 1, '#111111', '#FFCD00'], [96, 'Minnesota State', 'Mavericks', 'MNSU', 1, '#480059', '#F7E400'], [97, 'Northern Michigan', 'Wildcats', 'NMU', 0, '#095339', '#FFC425'],
    [98, 'Brown', 'Bears', 'BRN', 0, '#4E3629', '#C00404'], [99, 'Clarkson', 'Golden Knights', 'CLK', 1, '#004E42', '#FFCD00'], [100, 'Colgate', 'Raiders', 'COLG', 1, '#821019', '#FFFFFF'],
    [101, 'Cornell', 'Big Red', 'COR', 2, '#B31B1B', '#FFFFFF'], [102, 'Dartmouth', 'Big Green', 'DAR', 1, '#00693E', '#FFFFFF'], [103, 'Harvard', 'Crimson', 'HAR', 1, '#A51C30', '#FFFFFF'],
    [104, 'Princeton', 'Tigers', 'PRI', 1, '#E77500', '#111111'], [105, 'Quinnipiac', 'Bobcats', 'QU', 2, '#0A2240', '#FFB819'], [106, 'RPI', 'Engineers', 'RPI', 1, '#D6001C', '#54585A'],
    [107, 'St. Lawrence', 'Saints', 'SLU', 1, '#AF1E2D', '#4F2C1D'], [108, 'Union', 'Garnet Chargers', 'UNI', 1, '#822433', '#FFFFFF'], [109, 'Yale', 'Bulldogs', 'YALE', 1, '#00356B', '#FFFFFF'],
    [110, 'Bentley', 'Falcons', 'BEN', 0, '#005EB8', '#FFC72C'], [111, 'Canisius', 'Golden Griffins', 'CAN', 0, '#0C2340', '#FFBA00'], [112, 'Holy Cross', 'Crusaders', 'HC', 0, '#602D89', '#FFFFFF'],
    [113, 'Niagara', 'Purple Eagles', 'NIAG', 0, '#582C83', '#FFFFFF'], [114, 'RIT', 'Tigers', 'RIT', 0, '#F76902', '#111111'], [115, 'Robert Morris', 'Colonials', 'RMU', 0, '#14234B', '#A6192E'],
    [116, 'Sacred Heart', 'Pioneers', 'SHU', 0, '#CE1141', '#A7A8AA'], [117, 'Alaska', 'Nanooks', 'UAF', 0, '#236192', '#FFCD00'], [118, 'Alaska Anchorage', 'Seawolves', 'UAA', 0, '#00583D', '#FFC425'],
    [119, 'Lindenwood', 'Lions', 'LIN', 0, '#111111', '#B5A36A'], [120, 'LIU', 'Sharks', 'LIU', 0, '#69B3E7', '#FFC72C'], [121, 'Stonehill', 'Skyhawks', 'STO', 0, '#2F2A95', '#FFFFFF'],
  ],
}).flatMap(([lg, l]) => l.map(([id, name, nick, abbr, tier, c1, c2, fr = 0]) => ({ id, name, nick, abbr, tier, c1, c2, fr, lg, col: lg === 'NCAA' ? 1 : 0 }))).sort((a, b) => a.id - b.id);
const TIER = ['Small town', 'Decent team', 'Contender'], TIERC = ['Small program', 'Decent program', 'Big program'];

/* what the teams were called before they were real, in number order, so that a career saved back then reads properly */
const OLD = {
  teams: 'Halifax/Donairs/Moncton|Quebec City/Toboggans/Trois-Rivières|Montreal/Cones/Sherbrooke|Ottawa/Backbenchers/Belleville|Toronto/Raccoons/Peterborough|Hamilton/Smokestacks/Brantford|Buffalo/Lake Effect/Rochester|Boston/Chowder/Portland, Maine|New York/Pigeons/Bridgeport|New Jersey/Turnpikes/Trenton|Philadelphia/Grudge/Allentown|Pittsburgh/Bridges/Erie|Washington/Lobbyists/Norfolk|Raleigh/Possums/Greensboro|Tampa/Manatees/Orlando|Miami/Iguanas/Savannah|Winnipeg/Windchill/Thunder Bay|Saskatoon/Elevators/Regina|Minnesota/Mittens/Duluth|Chicago/Deep Dish/Peoria|Detroit/Spark Plugs/Grand Rapids|Milwaukee/Bubblers/Green Bay|Nashville/Rhinestones/Chattanooga|Dallas/Big Hats/Tulsa|Calgary/Flapjacks/Lethbridge|Edmonton/Block Heaters/Red Deer|Vancouver/Umbrellas/Abbotsford|Seattle/Drip/Boise|Denver/Nosebleeds/Colorado Springs|Las Vegas/Neon/Reno|Los Angeles/Extras/Bakersfield|Arizona/Mirage/Tucson',
  juniors: 'Flin Flon/Flannels|Medicine Hat/Haberdashers|Moose Jaw/Molars|Sudbury/Nickels|Rimouski/Snowshoes|Kamloops/Switchbacks|Kitchener/Schnitzels|Swift Current/Canoes|Red Deer/Crossings|Thunder Bay/Sleeping Bags|Sault Ste. Marie/Locks|Prince George/Long Drives|Brandon/Wheatsheaves|Owen Sound/Ferry Lineups|Val-d’Or/Headlamps|Moncton/Tides|Dryden/Blackflies|Kapuskasing/Parkas|Cape Breton/Causeways|Estevan/Short Rows|Smiths Falls/Chocolate Bars|Fort McMurray/Overtimes|Dawson Creek/Mile Zeros|Truro/Tidal Bores',
};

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
