/* ============================================================
   CARDS: the story. Nobody in here is real.
   ph: jr (summer in juniors), xmas (World Juniors), pro (summer), mid (January), midf (January on the farm), oly, x (dealt by hand)
   fx: coach room fam fame c(ost, $m) mil(eage) form phys skill mind tough at inj miss stock tooth rival flag num kid due invest fund fundx wj oly retire
   {mate} team-mate  {heir} the kid after your job  {pn} partner  {host} the family you live with in juniors  {nick} what they call you
   ============================================================ */
const since = k => G.fl[k] ? G.yr - G.fl[k] : -1;
const green = () => lastSeason().lvl === 'J';                                 // still coming to camp out of juniors
const onFarm = () => { const h = lastSeason(); return h.lvl === 'P' && h.farm; };
const upTop = () => { const h = lastSeason(); return h.lvl === 'P' && !h.farm && h.gp >= 20; };
const posIs = (...a) => a.includes(G.p.pos);
const staying = () => !(G.cards[0] && G.cards[0].col);                        // no college on the table, so it's another year in juniors
const snowy = () => !(G.tier === 6 ? TEAMS[G.team].farm : TEAMS[G.team]).mild; // some of the league has never owned a shovel

const CARDS = [

/* ============================================================
   JUNIORS
   ============================================================ */
{ id: 'chores', ph: 'jr', cat: 'home', w: 8, once: 1, if: () => G.jrY === 0,
  t: 'Your host family has a chore wheel', x: 'You’re living with the {host}. They’re lovely. The wheel’s on the fridge, and your name was on it before you’d taken your shoes off.', o: [
  { t: 'Do the dishes every night', fx: { fam: 7 }, r: 'By October they were introducing you to the neighbours as “the one who dries”.' },
  { t: 'Swap for snow', fx: { phys: 1.5, fam: 3 }, r: 'It snowed from November to April. Your legs are enormous.' },
  { t: 'Say you’ve got practice', fx: { form: 1, fam: -4 }, r: 'It worked twice. Then they got the schedule off the team’s website.' }] },

{ id: 'moose', ph: 'jr', cat: 'bus',
  t: 'There’s a moose on the highway', x: 'It’s two in the morning, you’re six hours from home, and the bus has stopped. The moose isn’t moving. The driver’s turned the engine off, which feels like a bad sign.', o: [
  { t: 'Get some sleep', fx: { mil: -2 }, r: 'When you woke up it was light out, and the moose was asleep as well.' },
  { t: 'Get off and talk to it', p: .5, fx: { room: 5 }, y: { room: 5 }, yr: 'It looked at you, sighed and walked off into the trees. You haven’t paid for a coffee since.', nr: 'It took one step. You got back on the bus through a window.' },
  { t: 'Do your homework', fx: { mind: 1.5 }, r: 'You got through all of it. The moose is in two of the answers.' }] },

{ id: 'math', ph: 'jr', cat: 'school', if: () => G.p.age < 18 && staying(),
  t: 'Grade eleven, by mail', x: 'The math exam’s on Thursday. So’s a game nine hours away. The team’s got you a tutor, and he’s the backup goalie.', o: [
  { t: 'Study with the goalie', fx: { mind: 2 }, r: 'You got 71. He got 94, and he had to explain to you what the 71 was out of.' },
  { t: 'Ask the coach for help', fx: { coach: 6 }, r: 'He did a whole practice paper himself, in the front seat, with his glasses on. He got 58.' },
  { t: 'Study under a blanket with a flashlight', fx: { mind: 1, fam: 5, mil: 1 }, r: 'You passed. You’ve never forgotten the quadratic formula, and you’ve never once needed it.' }] },

{ id: 'flood', ph: 'jr', cat: 'rink', if: staying,
  t: 'The guy who drives the ice machine', x: 'He gets to the rink at five in the morning. If you help him, he says, you can have the ice to yourself until six. He says he’s never offered that to anyone before, and he sounds surprised to be doing it now.', o: [
  { t: 'Be there every morning', fx: { skill: 3, mil: 3 }, r: 'You had a hundred mornings of perfect ice, with nobody on it but you and a man eating an egg sandwich.' },
  { t: 'Go on Saturdays', fx: { skill: 1.5, fam: 2 }, r: 'In March he let you drive it. You’ve paid for the door.' },
  { t: 'Ask if there’s a later time', fx: { tough: 2, room: 3 }, r: 'There’s one at eleven at night, with the men’s league. Your principal plays in it. He slashes.' }] },

{ id: 'stick', ph: 'jr', cat: 'gear',
  t: 'You’ve broken another stick', x: 'They’re three hundred and eighty dollars each, and that’s your fourth since August. Your parents have asked if you could try hitting it a bit softer.', o: [
  { t: 'Go back to a wooden one', fx: { skill: 1.5, fam: 4 }, r: 'It weighs about the same as a door. You can feel everything, and so can the puck.' },
  { t: 'Cut the town’s grass', fx: { c: -.0031, fam: 4, mil: 1 }, r: 'It’s fifteen dollars an hour. You think of the whole park as eight sticks.' },
  { t: 'Glue two halves together', fx: { form: 1.5 }, r: 'It’s lasted longer than any of the new ones. It’s also about four inches longer.' }] },

{ id: 'bag', ph: 'jr', cat: 'gear', if: staying,
  t: 'Your hockey bag', x: 'The {host} have asked, very nicely, if it could live outside. It’s been on the porch since Tuesday. Raccoons have been to look at it, and gone away again.', o: [
  { t: 'Wash everything', fx: { fam: 6, form: -1 }, r: 'It took five loads. You lost the next game. You can’t prove it was that.' },
  { t: 'Leave it. You’re winning', fx: { room: 6, fam: -4 }, r: 'You won nine in a row. There’s a dead plant beside it.' },
  { t: 'Hang it in their garage', fx: { fam: 2, room: 2 }, r: 'Their car smells like you now. They say they’ve got used to it, the way you get used to a cousin.' }] },

{ id: 'wannago', ph: 'jr', cat: 'ice', if: () => !isE() && !isG() && staying(),
  t: 'He’d like to know if you want to go', x: 'He’s six foot four, he’s from Estevan, and he asked very politely. Your gloves are still on. His aren’t.', o: [
  { t: 'Drop yours', p: .42, fx: { tough: 3, room: 6 }, y: { fame: 1.25 }, n: { tooth: 1 }, yr: 'You landed one. It was an accident, and you’ve never told anyone that.', nr: 'You lost. You lost a tooth, too, and he helped you look for it.' },
  { t: 'Say “no, thank you”', fx: { mind: 1.5 }, r: 'He said “no worries” and went to ask somebody else.' },
  { t: 'Ask him what it’s about', fx: { coach: 3 }, r: 'He had to think. By the time he’d remembered, the referee had got there.' }] },

{ id: 'bears', ph: 'jr', cat: 'fame', if: staying,
  t: 'Teddy bear night', x: 'Every December the crowd throws teddy bears on the ice when the {team} score their first goal. The team needs a poster for it. They want you buried in bears up to the neck, and it’s August.', o: [
  { t: 'Get in the bears', fx: { fame: 1.4, fam: 3 }, r: 'You were in there for two hours. They had to find you by the hair.' },
  { t: 'Suggest the backup goalie', fx: { room: 5 }, r: 'He loved it. He’s asked if he can do it again. He’s asked if he can keep some.' },
  { t: 'Promise them a first-minute goal', p: .45, fx: { fame: 1.15 }, y: { fame: 1.3, room: 4 }, n: { room: 2 }, yr: 'It went in after 40 seconds. You were hit in the face by about nine hundred bears.', nr: 'It was nothing–nothing for 51 minutes. Four thousand people sat there, holding bears.' }] },

{ id: 'ministicks', ph: 'jr', cat: 'home', if: staying,
  t: 'Mini-sticks in the basement', x: 'The {host}’ youngest is six. He’d like a game. He’s got a laundry basket for a net, and he says he’s never lost.', o: [
  { t: 'Let him win', fx: { fam: 7 }, r: 'It was 44–3. He’s told his whole class. He’s told your coach.' },
  { t: 'Play properly', fx: { skill: 1.5, fam: -2 }, r: 'You won. He’s wanted a rematch every day since, and he’s getting better.' },
  { t: 'Go in the basket', fx: { mind: 1.5, fam: 3 }, r: 'He took ninety shots from two feet away. You’ve got a lot more respect for goalies, and for baskets.' }] },

{ id: 'yell', ph: 'jr', cat: 'folks',
  t: 'Your dad’s in the stands', x: 'He’s yelled “skate!” at you since you were five. He yells it when you’re skating. He yelled it last night, at dinner.', o: [
  { t: 'Ask him to stop', fx: { fam: -3, form: 1.5 }, r: 'He stopped. Now he stands there with his hand over his mouth. It’s much louder.' },
  { t: 'Skate', fx: { phys: 2, fam: 2 }, r: 'He had a point, to be fair to him. He’s had the same one for eleven years.' },
  { t: 'Get him a job in the penalty box', fx: { fam: 6 }, r: 'He opens the door and he closes the door. He’s told both teams to skate.' }] },

{ id: 'mall', ph: 'jr', cat: 'fame',
  t: 'Autographs at the mall', x: 'You’ve got a table between the hot tubs and a man selling phone cases. It’s booked for two hours. One person’s come over so far, and she was looking for the washroom.', o: [
  { t: 'Stay until the end', fx: { fame: 1.3, coach: 2 }, r: 'You signed eleven things. Four of them were phone cases.' },
  { t: 'Get in a hot tub', fx: { fame: 1.45, room: 7, coach: -4 }, r: 'You’re not allowed back in the mall. You are on the mall’s website, though.' },
  { t: 'Help the phone case man', fx: { c: -.0004, mind: 1 }, r: 'You sold thirty-one. He’s offered you Saturdays.' }] },

{ id: 'brochure', ph: 'jr', cat: 'school', once: 1, if: () => G.jrY === 0,
  t: 'A man with a brochure', x: 'He’s from a university in Maine. You’d play on weekends, study all week and live in a building with a climbing wall. He’s given your mom a mug.', o: [
  { t: 'Tell him you’re staying in juniors', fx: { room: 5, coach: 4 }, r: 'He was very nice about it. Your mom’s kept the mug.' },
  { t: 'Think about it, out loud', fx: { coach: 5, room: -4 }, r: 'Word got back to the coach. You’ve suddenly got a much better seat on the bus.' },
  { t: 'Ask what you’d be studying', fx: { mind: 2.5 }, r: 'Nobody’d ever asked him that. He had to go outside and make a call.' }] },

{ id: 'guidance', ph: 'jr', cat: 'school', once: 1, if: () => G.p.age < 18,
  t: 'The guidance counsellor', x: 'She’d like to know what your plan is if hockey doesn’t work out. You said “what?”. She’s written that down.', o: [
  { t: 'Give it some real thought', fx: { mind: 2, fam: 3, flag: { ranger: 1 } }, r: 'You did a quiz. It says you’d make a good park ranger. You’ve been looking at the hats.' },
  { t: 'Tell her it’ll work out', fx: { form: 2 }, r: 'She said that’s what they all say. She’s got a wall of their photos. One of them sells boats.' },
  { t: 'Ask what her plan was', fx: { mind: 2.5 }, r: 'She’d played defence for her country for nine years. You talked until the bell, and then through it.' }] },

{ id: 'perogy', ph: 'jr', cat: 'luck',
  t: 'You’ve won nine in a row', x: 'It started when you ate a cold perogy and sat beside the trainer. You’ve done both before every game since. The trainer’s getting married on Saturday.', o: [
  { t: 'Sit beside him at the wedding', fx: { room: 7, form: 1.5 }, r: 'You’re in every photo. You’re holding a perogy in most of them.' },
  { t: 'Let it go', fx: { mind: 2.5, form: -1 }, r: 'You lost. It was to a good team, but still.' },
  { t: 'Find another trainer', p: .5, fx: { room: 2 }, y: { form: 2.5 }, n: { form: -.5 }, yr: 'You sat beside the bus driver and won 7–1. He has to come to everything now.', nr: 'You sat beside the bus driver. You lost, and then he got lost.' }] },

{ id: 'french', ph: 'jr', cat: 'home', w: 14, once: 1, if: () => G.jr && JUNIORS[G.jr.id].fr && staying(),
  t: 'You don’t speak any French', x: 'Everybody in {jr} does, and they’re very kind about it. You’ve had the same lunch for three weeks, because it’s the only one you can say.', o: [
  { t: 'Take lessons', fx: { mind: 2.5, room: 6, flag: { french: 1 } }, r: 'By Christmas you could argue with the referee. He said your grammar was better than your slashing.' },
  { t: 'Get by on pointing', fx: { room: 4 }, r: 'You pointed at the soup and got a haircut.' },
  { t: 'Learn the swearing first', fx: { room: 9, fam: -2 }, r: 'It’s nearly all to do with church furniture. The {host} had to sit down.' }] },

{ id: 'heater', ph: 'jr', cat: 'rink', if: staying,
  t: 'The coldest rink in the league', x: 'It’s minus 31 outside, and it’s colder in the rink. There’s one heater, and it’s pointed at a curling trophy.', o: [
  { t: 'Toughen up', fx: { tough: 3, mil: 1 }, r: 'You did the warm-up in short sleeves. You couldn’t feel your hands until Sudbury.' },
  { t: 'Stand near the trophy', fx: { mil: -1, room: 5 }, r: 'By the third period there were eleven of you there. Somebody’d brought marshmallows.' },
  { t: 'Wear everything you own', fx: { form: 1.5 }, r: 'You had the game of your life in a cardigan.' }] },

{ id: 'coat', ph: 'jr', cat: 'agent', w: 6, once: 1, if: () => G.p.age === 17,
  t: 'A man in a very good coat', x: 'He says he isn’t an agent. He’s a “family adviser”. He’s advised your dad to have the ribs, and then he’s paid for them.', o: [
  { t: 'Sign up with him', fx: { fame: 1.3, stock: .4 }, r: 'You got a new suit and a firm handshake. He lasted until March, when your mom read the small print and found you Bev.' },
  { t: 'Let your mom meet him', fx: { fam: 7 }, r: 'She asked one question, about percentages. He went out to his car for some papers. So you’ve gone with Bev, who taught grade four for thirty years.' },
  { t: 'Ask who the goalie’s parents used', fx: { mind: 2 }, r: 'They used a retired schoolteacher called Bev. She’s yours now too. Grown men sit up straight when she phones.' }] },

{ id: 'teacher', ph: 'jr', cat: 'ice',
  t: 'You said something to a referee', x: 'He was your grade six teacher. He’s given you two minutes, and he’s asked how your sister’s doing.', o: [
  { t: 'Apologize', fx: { coach: 4, fam: 2 }, r: 'He accepted it. He also corrected it.' },
  { t: 'Sit and think about what you’ve done', fx: { mind: 2 }, r: 'You were in the box for the whole two minutes with your hands folded. He’s always liked that.' },
  { t: 'Say it again', fx: { room: 7, miss: 1 }, r: 'That was ten more. He had to write it down, so he asked how you were spelling it.' }] },

{ id: 'bucket', ph: 'jr', cat: 'room', w: 5, once: 1, if: () => G.jrY === 0,
  t: 'Rookies carry the pucks', x: 'There are sixty of them, in a bucket with one thin handle. The veterans are all of eighteen. They’re watching from the bus.', o: [
  { t: 'Carry them', fx: { room: 5, phys: 1 }, r: 'You did it all year. You’ve got one long arm.' },
  { t: 'Use a sled', fx: { mind: 2, room: 3 }, r: 'Nobody spoke for some time. They’ve been carrying that bucket since 1974.' },
  { t: 'Take four out every week', fx: { room: 4, form: 1, coach: -3 }, r: 'By March it weighed nothing at all. In April they found your closet.' }] },

{ id: 'christmas', ph: 'jr', cat: 'folks', if: staying,
  t: 'Two days off at Christmas', x: 'It’s nineteen hours home and nineteen hours back. That gives you ten hours there, and you’d be asleep for eight of them.', o: [
  { t: 'Go home', fx: { fam: 11, mil: 2 }, r: 'You had a hug, a plate of turkey and a nap, and then you got back in the car.' },
  { t: 'Stay with the {host}', fx: { fam: 4, mil: -2 }, r: 'They’d made you a stocking. It had your name on it, and there was a mouthguard in the toe.' },
  { t: 'Stay and skate', fx: { skill: 2.5, fam: -4 }, r: 'You had the rink to yourself all day. Somebody’d left the scoreboard on. It said “MERRY XMAS HOME 0 VISITORS 0”.' }] },

{ id: 'anthem', ph: 'jr', cat: 'rink', if: staying,
  t: 'Nobody’s here to sing the anthem', x: 'She’s stuck behind a snowplow. The owner’s got the microphone, and he’s coming along the bench with it.', o: [
  { t: 'Sing', p: .42, fx: { room: 6 }, y: { fame: 1.5 }, n: { fame: 1.2 }, yr: 'It turns out you can sing. Nobody knew, and that includes you. A few people cried, and then you lost 5–1.', nr: 'You started too high. By the end, only the dogs were following it.' },
  { t: 'Get the crowd to do it', fx: { coach: 4, fame: 1.15 }, r: 'Two thousand people sang it in about six keys. It was the best one all year.' },
  { t: 'Look at your skates', fx: { room: 2, form: .5 }, r: 'He gave it to the goalie, who knew all the verses. Nobody’d known there were verses.' }] },

/* ---------- the World Juniors ---------- */
{ id: 'wj1', ph: 'xmas', cat: 'wj', if: () => (G.fl.wj || 0) < 2,
  t: 'You’ve made the World Juniors', x: 'It starts on Boxing Day. Your whole country’s on the couch in new pyjamas, and they’re all coaches. Now it’s the final, it’s tied, and there are three minutes left.', o: [
  { t: 'Do the simple thing', p: .54, y: { wj: 'gold', fame: 2, fam: 4 }, n: { wj: 'silver', fame: 1.3 }, yr: 'You did one simple thing at exactly the right time. People you’ll never meet cried in their kitchens.', nr: 'You did everything right and got silver. You have to stand there and wear it while the others sing.' },
  { t: 'Try something', p: .42, y: { wj: 'gold', fame: 3, form: 1 }, n: { wj: 'silver', fame: 1.5 }, yr: 'It came off. They’ll show it every Boxing Day for the rest of your life.', nr: 'It didn’t come off. They’ll be showing that, too.' },
  { t: 'Listen to what the coach is yelling', p: .5, y: { wj: 'gold', fame: 1.9, mind: 1 }, n: { wj: 'bronze', fame: 1.2 }, yr: 'He was yelling “calm down”. He was yelling it at himself, but it helped.', nr: 'You couldn’t hear him. He told you afterwards what it was, and it would’ve worked.' }] },
{ id: 'wj2', ph: 'xmas', cat: 'wj', w: 9, if: () => G.fl.wj >= 2,
  t: 'You’re captain at the World Juniors', x: 'You’ve been here before, so they’ve given you the letter. You made a speech in the hallway, and you used the word “gentlemen”. You’re {age}.', o: [
  { t: 'Hide everybody’s phones', p: .54, y: { wj: 'gold', fame: 1.9 }, n: { wj: 'silver', fame: 1.3 }, yr: 'They had to talk to one another. In the final they beat a team that hadn’t.', nr: 'They had to talk to one another. It turns out that some of them shouldn’t.' },
  { t: 'Take every big shift yourself', p: .47, fx: { mil: 1 }, y: { wj: 'gold', fame: 2.4 }, n: { wj: 'bronze', fame: 1.2 }, yr: 'You were on the ice when it went in. You’d been on it for about four minutes.', nr: 'By the third period your legs had gone home for New Year’s.' },
  { t: 'Tell them it’s only a game', p: .5, y: { wj: 'gold', fame: 1.8, fam: 3 }, n: { wj: 'silver', fame: 1.3 }, yr: 'It got the biggest laugh of the tournament. They went out loose and won by three.', nr: 'They believed you.' }] },

/* ---------- the combine ---------- */
{ id: 'combine', ph: 'x', cat: 'draft',
  t: 'The scouting combine', x: () => `${projection()} There’s a bike that’s built to make you sick, a bucket beside the bike, and a list of questions that aren’t about hockey.`, o: [
  { t: 'Go flat out on the bike', p: .6, fx: { mil: 1 }, y: { stock: .9 }, n: { stock: -.3 }, yr: 'You broke the record, and then you needed the bucket.', nr: 'You needed the bucket at 22 seconds. The next guy needed it from watching you.' },
  { t: 'Be funny in the interviews', p: .5, y: { stock: .8 }, n: { stock: -.8 }, yr: 'They asked what animal you’d be. You said “a veteran”. A man at the back laughed, and wrote your name down.', nr: 'They asked what animal you’d be. You said “a veteran”. One of them wrote “bear?”.' },
  { t: 'Answer everything honestly', fx: { stock: .25, mind: 1 }, r: 'They asked about your weaknesses. You did forty minutes, with examples.' }] },

/* ============================================================
   SUMMER: first camps
   ============================================================ */
{ id: 'camp1', ph: 'pro', cat: 'camp', w: 12, once: 1, if: green,
  t: 'Your first big-league camp', x: 'There are sixty-one players and twenty-three jobs. You’ve been given number 78, which is what they give people who won’t be staying.', o: [
  { t: 'Say nothing and skate hard', fx: { coach: 5, phys: 1.5 }, r: 'By the third day the coach had learned your name. By the fourth he’d learned the right one.' },
  { t: 'Hit somebody famous', p: .45, fx: { tough: 2 }, y: { coach: 6, fame: 1.4 }, n: { room: -6, mil: 2 }, yr: 'He got up, read the back of your sweater and nodded. You’ve told everyone about the nod.', nr: 'He’s the captain. He’s also the owner’s son-in-law.' },
  { t: 'Watch how they do it', fx: { mind: 2.5 }, r: 'The best player there taped his own sticks and put his own towel in the bin. You’ve thought about the towel a lot.' }] },

{ id: 'lap', ph: 'pro', cat: 'room', w: 8, once: 1, if: () => green() || G.proY === 0,
  t: 'Nobody’s followed you out', x: 'It’s your first exhibition game. They told you to lead the team on to the ice. You’re halfway around the rink, alone, in front of fourteen thousand people, and the rest of them are standing in the tunnel, watching.', o: [
  { t: 'Keep going', fx: { room: 8 }, r: 'You did two laps, and you waved. They’d never seen anyone do two.' },
  { t: 'Shoot at the empty net', p: .62, fx: { room: 5 }, y: { fame: 1.2 }, n: { room: 4 }, yr: 'It went in off the bar. It was the biggest cheer of the night.', nr: 'It was empty, and you missed it. They love you now.' },
  { t: 'Go back down the tunnel', fx: { room: 4 }, r: 'They’d shut the door.' }] },

{ id: 'spare', ph: 'pro', cat: 'home', w: 7, once: 1, if: () => G.p.age <= 21 && !G.fl.partner && (upTop() || ovr() >= 71),
  t: 'The captain’s got a spare room', x: 'He says the rookies always live with him. There are four kids, two dogs and a hot tub, and supper’s at half past five.', o: [
  { t: 'Move in', fx: { room: 7, fam: 4, mind: 1 }, r: 'You do the school run on Wednesdays. You’ve got a lunch bag with your name on it.' },
  { t: 'Get your own place', fx: { c: .02, form: 1 }, r: 'You’ve bought a bed, a television and a fork.' },
  { t: 'Move into his garage', fx: { skill: 2.5, room: 3 }, r: 'There was a net in there. There were also windows in there.' }] },

{ id: 'music', ph: 'pro', cat: 'room', if: () => !green(),
  t: 'They’ve given you the speaker', x: 'You’re in charge of the music in the dressing room. Nineteen people want nineteen different things, and the goalie wants whale noises.', o: [
  { t: 'Play what the captain likes', fx: { room: 4 }, r: 'It’s country. It’s all about trucks that have left people.' },
  { t: 'Play the whales', p: .5, y: { room: 6, form: 1.5 }, n: { room: -3 }, yr: 'You won 6–0. So it’s whales now. It’s whales until you lose.', nr: 'You lost 6–0. The whales sounded disappointed.' },
  { t: 'Let the rookies pick', fx: { room: 5, form: -.5 }, r: 'Nobody can say what it is. It might be the air conditioning.' }] },

/* ---------- the farm ---------- */
{ id: 'chairs', ph: 'pro', cat: 'home', w: 7, once: 1, if: () => onFarm() && G.proY > 1,
  t: 'You don’t own a chair', x: 'You’ve only ever rented by the month in {farm}, because they might call you up tomorrow. You’ve got a mattress, a lamp and a cardboard box that you call the table.', o: [
  { t: 'Buy a couch', fx: { c: .0012, fam: 5, form: 1 }, r: 'You sat down on it and the phone rang. It was a wrong number.' },
  { t: 'Stay packed', fx: { form: 2, fam: -3 }, r: 'You’re ready to leave at a moment’s notice. It’s been a lot of moments.' },
  { t: 'Move in with four of the team', fx: { room: 8 }, r: 'There’s one chair between the five of you. There’s a schedule for it.' }] },

{ id: 'lifer', ph: 'pro', cat: 'room', w: 6, once: 1, if: () => onFarm() || (G.proY === 0 && G.p.age >= 20),
  t: 'The oldest man on the farm', x: 'He’s 37. He’s played 1,104 games down here and four up there, and he can tell you about all four.', o: [
  { t: 'Ask about the four', fx: { room: 5, mind: 2 }, r: 'He remembers every shift. There were thirty-one of them.' },
  { t: 'Ask what he’d do differently', fx: { mind: 3 }, r: 'He said he’d have bought the gas station. Then he said “shoot more”.' },
  { t: 'Ask him to watch you practise', fx: { skill: 2.5 }, r: 'He said two things all month. You’ve written both of them on your stick.' }] },

{ id: 'penalties', ph: 'pro', cat: 'game', w: 7, once: 1, if: () => onFarm() && posIs('C', 'W', 'OD'),
  t: 'They want you to learn a new job', x: 'You were a star in juniors. The big club’s got people for that. What it doesn’t have is somebody who’ll stand in front of a slap shot and be cheerful about it.', o: [
  { t: 'Learn it', fx: { coach: 8, tough: 3, mil: 2 }, r: 'You’re good at it. Your mom’s started watching through her fingers.' },
  { t: 'Keep scoring until they notice', p: .42, y: { skill: 3, coach: 4 }, n: { coach: -5 }, yr: 'You had thirty by February. They noticed.', nr: 'They noticed. They said it was nice.' },
  { t: 'Do both', fx: { coach: 5, skill: 1.5, tough: 1.5, mil: 4 }, r: 'You’ve never been so tired, or so popular.' }] },

{ id: 'toilets', ph: 'pro', cat: 'money', w: 8, once: 1, if: () => onFarm() && G.bank < .2,
  t: 'You need something for the summer', x: 'The farm team pays you for eight months. There are twelve. Your uncle’s got a truck full of portable toilets and nobody to drive it.', o: [
  { t: 'Drive the toilets', fx: { c: -.012, phys: 1, room: 2 }, r: 'You did all the big music festivals. You didn’t meet anyone famous, but you know a lot about them.' },
  { t: 'Teach kids to skate', fx: { c: -.007, skill: 1.5, fam: 2 }, r: 'There were forty of them. You spent June doing up laces and July doing them up again.' },
  { t: 'Train, and live on noodles', fx: { phys: 3, fam: -2 }, r: 'You turned up in the shape of your life. You can’t be in a room with a noodle.' }] },

{ id: 'lake', ph: 'pro', cat: 'agent', w: 6, rep: 1, if: () => onFarm() && G.proY >= 5 && since('lakeask') !== 1,
  t: 'A team in Switzerland’s asked about you', x: 'They’d pay you four times what you make in {farm}. There’s an apartment, a car and a mountain. You’d be giving up on the big league. Nobody’s saying that out loud.', o: [
  { t: 'Go', fx: { retire: 'swiss' }, r: 'You packed the lamp.' },
  { t: 'Give it another year in {farm}', fx: { form: 2, flag: { lakeask: 'yr' } }, r: 'They said they understood. They said the mountain isn’t going anywhere.' },
  { t: 'Ask Bev', fx: { form: 1, mind: 2, flag: { lakeask: 'yr' } }, r: 'She asked which one you’d regret when you’re sixty. You didn’t answer. You went to the gym.' }] },

/* ---------- getting better ---------- */
{ id: 'doreen', ph: 'pro', cat: 'train', w: 5, once: 1, if: () => G.p.at.skt != null && G.p.age < 33,
  t: 'A skating coach called Doreen', x: 'She’s 71. She came third in the country at figure skating in 1979. She’s got a whistle and a long coat, and she’s never been impressed by anything.', o: [
  { t: 'Do everything she says', fx: { at: { skt: 4 }, mil: 1 }, r: 'You cried on the Wednesday. You can turn both ways now.' },
  { t: 'Ask her to go easy on you', fx: { at: { skt: 2 } }, r: 'She said this was easy.' },
  { t: 'Challenge her to a race', p: .15, fx: { room: 5, at: { skt: 1.5 } }, y: { form: 1 }, yr: 'You won. She says she let you.', nr: 'She was waiting for you at the other end with her coat on.' }] },

{ id: 'canoe', ph: 'pro', cat: 'train', if: () => G.p.age < 35,
  t: 'The fitness coach has bought a canoe', x: 'You don’t paddle it. You carry it up a hill. He says that’s how the country was built.', o: [
  { t: 'Carry it', fx: { phys: 3, mil: 2 }, r: 'There was a lake at the top. You weren’t allowed to use it.' },
  { t: 'Carry it with {mate}', fx: { phys: 1.5, room: 6 }, r: 'He was at the back. You think he was at the back. Nobody’s seen him since the second bend.' },
  { t: 'Sit in it', fx: { room: 7, coach: -4 }, r: 'Four rookies carried you up. It’s the best view in the league.' }] },

{ id: 'beets', ph: 'pro', cat: 'train',
  t: 'The chocolate milk’s gone', x: 'The nutritionist’s replaced it with beet juice. It makes you faster. It also turns things purple, and she’s told you not to be alarmed by which things.', o: [
  { t: 'Drink it', fx: { phys: 2.5 }, r: 'You’re three per cent quicker. Your last physical was very exciting for about ten minutes.' },
  { t: 'Smuggle in chocolate milk', fx: { room: 8, coach: -3 }, r: 'You’re running it out of your stall. You’ve got regulars.' },
  { t: 'Ask for something in between', fx: { phys: 1, room: -2 }, r: 'It’s beet milk. You did this.' }] },

{ id: 'pads', ph: 'pro', cat: 'gear', once: 1, if: () => !green() && G.p.age >= 23 && !isG(),
  t: 'Your shoulder pads are nearly twenty', x: 'You’ve had them since you were a kid. They’re mostly tape now. The equipment manager’s asked, very gently, if it might be time.', o: [
  { t: 'Never', fx: { form: 2, mil: 1 }, r: 'He put them back in your stall, with a little note that said “sorry”.' },
  { t: 'Try the new ones', fx: { inj: .75, form: -1 }, r: 'They’re light and they’re strong, and they’ve never been anywhere with you.' },
  { t: 'Wear the new ones over the old ones', fx: { inj: .8, phys: -1, room: 5 }, r: 'Nothing can hurt you. You also can’t lift your arms.' }] },

{ id: 'oven', ph: 'pro', cat: 'gear', once: 1,
  t: 'New skates, straight out of the oven', x: 'They bake them until they’re soft, and then you put them on and sit still for fifteen minutes. The doorbell’s just rung.', o: [
  { t: 'Sit still', fx: { phys: 2 }, r: 'They fit as if somebody’d been thinking about you. The parcel went back to the depot.' },
  { t: 'Answer the door', fx: { fam: 3, form: -.5 }, r: 'One of them’s set slightly to the left. So have you.' },
  { t: 'Shout “it’s open”', fx: { room: 3, phys: 1.5 }, r: 'It was a man about the internet. He held your ankles for fifteen minutes, and now you’ve got very good internet.' }] },

{ id: 'dots', ph: 'pro', cat: 'train', w: 7, once: 1, if: () => posIs('C') && !green(),
  t: 'He’ll teach you to win faceoffs', x: 'He’s 58, he’s retired, and he won 61 per cent of his by cheating. He’s written it all down, and he’ll sell it to you.', o: [
  { t: 'Buy it', fx: { c: .01, at: { fo: 5 } }, r: 'It’s eleven pages long, and nine of them are about where to look.' },
  { t: 'Ask him for the best one', fx: { at: { fo: 3 }, room: 2 }, r: 'He said “apologize to the linesman before you’ve done it”.' },
  { t: 'Win them honestly', fx: { coach: 4, mind: 1 }, r: 'You’re at 48 per cent. Your conscience is at a hundred.' }] },

{ id: 'fivehundred', ph: 'pro', cat: 'train', w: 7, once: 1, if: () => posIs('W'),
  t: 'Five hundred pucks a day', x: 'The shooting coach wants you to do it in your own garage, off a sheet of plastic. Your neighbour’s come over to ask what it is you do.', o: [
  { t: 'Do all five hundred', fx: { at: { sht: 4 }, mil: 2 }, r: 'Your wrists are like gearboxes. The garage door’s mostly holes.' },
  { t: 'Do two hundred', fx: { at: { sht: 2.5 } }, r: 'He’s moved his car. He’s also started keeping score.' },
  { t: 'Let the neighbour try', fx: { at: { sht: 1.5 }, fam: 4 }, r: 'He’s good. He’s annoyingly good. He tunes pianos.' }] },

{ id: 'leash', ph: 'pro', cat: 'game', w: 7, once: 1, if: () => posIs('OD') && !green(),
  t: 'The coach would like you to stay home', x: 'He means at your own blue line. He’s drawn you on the board, and he’s drawn a little leash.', o: [
  { t: 'Stay back more', fx: { at: { read: 3.5 }, coach: 6, fame: .95 }, r: 'You’ve seen parts of your own end that you’d never visited.' },
  { t: 'Keep wandering', fx: { at: { skt: 2, pas: 1.5 }, coach: -4, fame: 1.2 }, r: 'You had eleven points in October. He’s rubbed the leash out and drawn a longer one.' },
  { t: 'Ask {mate} to cover for you', fx: { form: 2, room: -3 }, r: 'He says that’s what he’s been doing. He’d like it in writing.' }] },

{ id: 'shins', ph: 'pro', cat: 'body', w: 7, once: 1, if: () => posIs('DD') && !green(),
  t: 'A book about your shins', x: 'You stopped a lot of shots with them last year. The trainer’s been taking pictures of the colours, and somebody wants to publish it.', o: [
  { t: 'Get thicker pads', fx: { inj: .75, at: { skt: -1.5 } }, r: 'They’re very good. You walk like a man with each foot in a bucket.' },
  { t: 'Learn to get your stick there first', fx: { at: { stk: 4 } }, r: 'It’s so much nicer. You can’t think why nobody’d mentioned it.' },
  { t: 'Sign copies', fx: { fame: 1.4, tough: 2 }, r: 'It’s sold eleven, all of them to other defencemen.' }] },

{ id: 'mask', ph: 'pro', cat: 'gear', w: 7, once: 1, if: () => isG() && !green(),
  t: 'Your mask needs painting', x: 'It’s the only part of you that anyone ever sees. The painter would like to know what you stand for.', o: [
  { t: 'Something frightening', fx: { form: 1, fame: 1.2 }, r: 'It’s a wolf. He’d never seen one. It looks like a dog that’s heard a noise.' },
  { t: 'Your grandmother', fx: { fam: 8, fame: 1.3 }, r: 'She’s on the left side, holding a rolling pin. Shooters say it puts them off.' },
  { t: 'Plain white', fx: { at: { calm: 3.5 } }, r: 'He charged you the same. He said it was harder.' }] },

{ id: 'anders', ph: 'pro', cat: 'room', w: 7, once: 1, if: () => isG() && !green(),
  t: 'There are two of you', x: 'The other goalie’s called Anders. You share a net, a coach and a row on the plane. He’ll only eat beige food, and he thinks you’re the strange one.', o: [
  { t: 'Make friends', fx: { room: 7, at: { calm: 2 } }, r: 'It’s going well. You had beige for lunch.' },
  { t: 'Compete with him', fx: { at: { ref: 2.5 }, room: -2, form: 1 }, r: 'He beat you at chess, sit-ups and holding his breath. They only pay you for the other thing.' },
  { t: 'Keep to your side', fx: { at: { posn: 2 } }, r: 'There’s a line of tape down the middle of the plane.' }] },

{ id: 'marjorie', ph: 'pro', cat: 'luck', w: 7, once: 1, if: () => isG() && !green(),
  t: 'You’ve been talking to your goalposts', x: 'You thank them when they help. The left one’s called Marjorie. A microphone’s picked it up.', o: [
  { t: 'Explain', fx: { fame: 1.6 }, r: 'That made it a lot worse. She’s got a fan club.' },
  { t: 'Carry on', fx: { at: { calm: 3 } }, r: 'She was hit fourteen times last year, and she’s never let you down.' },
  { t: 'Stop talking to them', fx: { form: -1.5, coach: 4 }, r: 'Three have gone in off the left one since. You think she’s hurt.' }] },

{ id: 'lamplighter', ph: 'pro', cat: 'game', w: 8, once: 1, if: () => isE() && G.proY >= 1,
  t: 'Your job’s going out of style', x: () => `There are ${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three'][G.L.job.filter(Boolean).length] || 'a few'} teams left that want somebody like you. The rest say they’ve “moved on”, as if you were a haircut.`, o: [
  { t: 'Learn to kill penalties', fx: { coach: 7, at: { tim: 3 }, mil: 1 }, r: 'You played nine whole minutes on Saturday. You had to buy a second undershirt.' },
  { t: 'Get even better at the old job', fx: { at: { fst: 3.5 }, mil: 2 }, r: 'You’re the best there is. It’s a bit like being the best lamplighter in town.' },
  { t: 'Phone the others', fx: { room: 5, fam: 5 }, r: 'There’s a dinner every July now. It’s the gentlest room you’ve ever been in.' }] },

{ id: 'ownpuck', ph: 'pro', cat: 'train', w: 7, once: 1, if: () => isE(),
  t: 'The coach has given you your own puck', x: 'He’d like you to take it home, get used to it, and stop looking at it like that.', o: [
  { t: 'Practise every night', fx: { at: { hnd: 9 }, coach: 3 }, r: 'You can do it backwards now. You couldn’t do it forwards before.' },
  { t: 'Ask {mate} for lessons', fx: { at: { hnd: 5 }, room: 6 }, r: 'He was very patient. He’s had to go and lie down.' },
  { t: 'Give it back', fx: { form: 1.5, coach: -3 }, r: 'It’s on his desk. He looks at it sometimes, and then he looks at you.' }] },

{ id: 'gentle', ph: 'pro', cat: 'fame', w: 7, once: 1, if: () => isE() && !green(),
  t: 'They always send you', x: 'If there’s a school, a hospital or a cat up a tree, the team sends you. You’re the scariest man in the league, and you’ve got a drawer full of thank-you cards.', o: [
  { t: 'Go to all of them', fx: { fame: 1.6, fam: 4 }, r: 'A boy asked if you were really a fighter. You told him only at work.' },
  { t: 'Take a rookie along', fx: { fame: 1.2, room: 6 }, r: 'He was terrified. The children were fine.' },
  { t: 'Answer the cards', fx: { fam: 5, mind: 1.5 }, r: 'It took the whole of August. It turns out you’ve got lovely handwriting.' }] },

/* ---------- the room ---------- */
{ id: 'nickname', ph: 'pro', cat: 'room', w: 9, once: 1, if: () => !green() || G.p.age >= 19,
  t: 'You’ve got a nickname', x: 'Somebody called you {nick} at practice, and that was that. It’s on your stall and it’s on the bus list. Your mom used it on Sunday.', o: [
  { t: 'Answer to it', fx: { room: 7, flag: { nick: 1 } }, r: 'You signed a cheque with it by accident. It cleared.' },
  { t: 'Suggest something better', p: .1, fx: { room: 4 }, y: { room: 5, fame: 1.3 }, n: { flag: { nick: 1 } }, yr: 'They tried it for a week, out of kindness, and it stuck. Nobody’s ever picked their own before.', nr: 'They took it very seriously. There was a vote. It’s {nick}.' },
  { t: 'Ask them not to', fx: { room: 2, flag: { nick: 1 } }, r: 'They all agreed, as a group, to respect that. Then {mate} said “sorry, {nick}”.' }] },

{ id: 'system', ph: 'pro', cat: 'game', w: 10, rep: 1, if: () => G.fl.newCoach === G.yr && !isG() && !green() && since('sysyr') < 0,
  t: '{coach} believes in the one-three-one', x: 'He’s the new coach, and it’s his system. As far as you can tell, it’s five people standing still on purpose.', o: [
  { t: 'Learn it by heart', fx: { coach: 8, mind: 2, form: -.5, flag: { sysyr: 'yr' } }, r: 'You haven’t moved since September. You’re third in the league.' },
  { t: 'Ask what happens if somebody moves', fx: { room: 6, mind: 1.5, coach: -2, flag: { sysyr: 'yr' } }, r: 'He looked at the board for a long time. Then he drew an arrow, and he looked pleased with it.' },
  { t: 'Do your own thing', p: .45, fx: { flag: { sysyr: 'yr' } }, y: { form: 2, fame: 1.2, coach: 3 }, n: { coach: -8 }, yr: 'You scored twice doing it wrong. He’s put it on the board. It’s called the {nick}.', nr: 'You did the wrong thing, on your own, at high speed.' }] },

{ id: 'letter', ph: 'pro', cat: 'room', w: 12, rep: 1, if: () => !isG() && upTop() && G.proY >= 4 && G.room >= 60 && !G.fl.C && since('newTeam') !== 0,
  t: 'There’s a letter on your sweater', x: 'It’s a C. The equipment manager’s sewn it on slightly crooked, and he says nobody’ll notice. You’ll have to talk to the referees now, and they’ll have to listen.', o: [
  { t: 'Make a speech', p: .55, fx: { flag: { C: 'yr' }, room: 4 }, y: { room: 6 }, n: { room: -3 }, yr: 'It was eleven words long, and two of them were “boys”.', nr: 'It went on for a while. Somebody’s phone rang, and they took it.' },
  { t: 'Just be first on the ice', fx: { flag: { C: 'yr' }, room: 7, coach: 5, mil: 1 }, r: 'Now they’re all coming early, so you have to come even earlier. You’ve met the milkman.' },
  { t: 'Straighten it', fx: { flag: { C: 'yr' }, coach: 5, room: 4 }, r: 'It’s straight. Now the rest of the sweater looks crooked.' }] },

{ id: 'basement', ph: 'pro', cat: 'heir', w: 8, once: 1, if: () => upTop() && G.p.age >= 29,
  t: 'There’s a teenager in your basement', x: 'The team’s asked if {heir} can live with you. He’s nineteen. He eats nine eggs at a time, he’s never mailed a letter, and he plays your position.', o: [
  { t: 'Teach him everything', fx: { room: 8, fam: 3, mind: 1.5, rival: 1.1, flag: { heir: 'yr' }, due: ['lawn', 3] }, r: 'He’s very good. He does everything you tell him, a bit faster than you ever did it.' },
  { t: 'Teach him to cook', fx: { fam: 6, room: 4, rival: .5, flag: { heir: 'yr' }, due: ['lawn', 3] }, r: 'He can make four things now. They’ve all got egg in them.' },
  { t: 'Teach him some of it', fx: { mind: 2, form: 1, room: -3 }, r: 'He asked if there was anything else. You said no, and went upstairs.' }] },
{ id: 'lawn', ph: 'pro', cat: 'heir', held: 1, once: 1, if: () => upTop(),
  t: '{heir} has bought the house next door', x: 'He’s on a bigger contract than you are. He’s started cutting your lawn without asking.', o: [
  { t: 'Let him', fx: { mil: -2, fam: 4 }, r: 'He does it in stripes. People slow down to look.' },
  { t: 'Cut his', fx: { room: 6, phys: 1 }, r: 'It’s got out of hand. Between you, you’re doing the park.' },
  { t: 'Race him at practice', p: .3, fx: { room: 2 }, y: { form: 2.5, room: 4 }, n: { form: -.5 }, yr: 'You won by a nose. It’s been broken a few times, so there’s more of it.', nr: 'He won. He was so nice about it that you had to go for a drive.' }] },

/* ---------- home ---------- */
{ id: 'meet', ph: 'pro', cat: 'love', w: 7, once: 1, if: () => !G.fl.partner && G.p.age >= 20,
  t: 'You’ve met someone', x: '{pn} is {job}. {pn} has never watched a hockey game, and has offered to keep it that way.', o: [
  { t: 'Ask {pn} to dinner', fx: { fam: 9, flag: { partner: 'yr' } }, r: 'Nobody mentioned your plus-minus all evening. You nearly brought it up yourself.' },
  { t: 'Explain offside', p: .4, y: { fam: 11, flag: { partner: 'yr' } }, n: { fam: 1 }, yr: 'It took nine minutes and most of the cutlery. {pn} understood it straight away, and then found a mistake in it.', nr: 'You were still going when the restaurant closed. {pn} had closed some time before that.' },
  { t: 'Say you’re away until April', fx: { form: 1.5 }, r: 'It’s true. It’s also July.' }] },
{ id: 'meet2', ph: 'pro', cat: 'love', w: 5, once: 1, if: () => G.fl.split && !G.fl.partner && since('split') >= 2,
  t: '{pn} came to a game', x: 'You hadn’t seen each other since the plant. {pn} waited by the bus afterwards, in the snow, and said you’d been offside.', o: [
  { t: 'Say you’ve missed this', fx: { fam: 11, flag: { partner: 'yr', split: 0 } }, r: 'You missed the bus as well. Neither of you minded.' },
  { t: 'Explain why you weren’t offside', p: .5, y: { fam: 9, flag: { partner: 'yr', split: 0 } }, n: { fam: -1 }, yr: 'It took an hour, and it was over soup. You were offside.', nr: 'You had diagrams. {pn} had a taxi.' },
  { t: 'Get on the bus', fx: { form: 1, fam: -2 }, r: 'You waved. It’s hard to wave well in gloves.' }] },
{ id: 'distance', ph: 'pro', cat: 'love', held: 1, rep: 1, if: () => G.fl.partner && !G.fl.married,
  t: '{pn} hasn’t been traded', x: 'You have. {pn} still lives in the old place, with a job, a lease and a plant that you were supposed to be looking after.', o: [
  { t: 'Fly back on every day off', fx: { fam: 8, mil: 4, c: .02 }, r: 'You’ve had the same seat eleven times. The pilot’s asked after the plant.' },
  { t: 'Ask {pn} to move', p: .55, y: { fam: 11 }, n: { fam: -9, flag: { partner: 0, split: 'yr' } }, yr: '{pn} came, and brought the plant.', nr: '{pn} kept the plant.' },
  { t: 'Phone every night', fx: { fam: 3 }, r: 'You always fall asleep first. {pn} says that you snore in shifts, about forty-five seconds long.' }] },
{ id: 'pond', ph: 'mid', also: 'midf', cat: 'love', w: 14, once: 1, if: () => G.fl.partner && !G.fl.married && !G.fl.engaged && since('partner') >= 1 && G.p.age >= 22,
  t: 'You’ve shovelled off the pond', x: 'There’s a ring in your left glove. It’s minus 26, the ice is perfect, and neither of you can feel your face.', o: [
  { t: 'Ask {pn} now', p: .7, fx: { fam: 11, flag: { engaged: 'yr' } }, yr: '{pn} said yes. At least, you think that was the word. You were both very cold.', nr: 'You dropped it down a fishing hole. {pn} said yes anyway, so you’re engaged, and you’re also ice fishing.' },
  { t: 'Ask {pn} inside, by the stove', fx: { fam: 10, flag: { engaged: 'yr' } }, r: '{pn} said yes, and then asked how long you’d been jingling.' },
  { t: 'Wait for the spring', fx: { form: 1, fam: -2 }, r: 'It’s in your hockey bag. It’s the safest ring in the country. Nobody’s opening that bag.' }] },
{ id: 'curling', ph: 'pro', cat: 'love', w: 14, once: 1, if: () => G.fl.engaged && !G.fl.married,
  t: 'Everyone in hockey gets married in July', x: 'It’s the only month you’ve all got. You’ve been to nine weddings since Canada Day. There’s one Saturday left, and it’s at a curling club.', o: [
  { t: 'Take the curling club', fx: { c: .04, fam: 12, flag: { married: 'yr' } }, r: 'You were married on sheet four. The sweeping was very moving.' },
  { t: 'Do it at city hall, before lunch', fx: { c: .008, fam: 10, flag: { married: 'yr' } }, r: 'Fourteen people could make it. They were the right fourteen.' },
  { t: 'Share a day with {mate}', fx: { c: .02, room: 8, fam: 6, flag: { married: 'yr' } }, r: 'It was a double wedding. The photos took five hours, and you’re nearly sure you went home with the right one.' }] },
{ id: 'may', ph: 'pro', cat: 'kids', w: 10, once: 1, if: () => G.fl.married && !G.fl.kids && since('married') >= 1 && G.p.age < 38,
  t: 'The baby’s due in the middle of May', x: 'If you’re home in May, it means that you’ve been knocked out. If you aren’t, it means that you’re in trouble. {pn} has looked at the schedule and hasn’t said anything.', o: [
  { t: 'Be there, whatever happens', fx: { fam: 13, kid: 1 }, r: '{nkid} was born at ten past four in the morning. You cried more than {nkid} did.' },
  { t: 'Keep your phone in your glove', fx: { fam: 6, form: 1, kid: 1 }, r: 'It rang in the second period. The referee held your stick. It’s {nkid}, and everybody’s fine.' },
  { t: 'Ask the baby to wait', p: .5, fx: { kid: 1 }, y: { fam: 10, form: 1 }, n: { fam: 5 }, yr: '{nkid} waited until June. It’s the last thing you asked for that {nkid} ever did.', nr: '{nkid} arrived in the second round, during the second period. You’ve decided it’s a lucky number.' }] },
{ id: 'toques', ph: 'pro', cat: 'kids', w: 7, once: 1, if: () => G.fl.kids === 1 && since('kid1') >= 2 && G.p.age < 39,
  t: 'There’s another one on the way', x: 'Both families are knitting. You’ve been sent fourteen toques so far. One of them’s got three holes in it, and there wasn’t a note.', o: [
  { t: 'Say thank you for all fourteen', fx: { fam: 9, kid: 1 }, r: '{nkid} can go two weeks without wearing the same one twice.' },
  { t: 'Learn to knit', fx: { fam: 10, kid: 1, mind: 1 }, r: 'You’ve made {nkid} a scarf. It’s nine feet long, because nobody’s told you how to stop.' },
  { t: 'Auction them for the food bank', fx: { fam: 5, fame: 1.3, kid: 1 }, r: 'They raised $11,000. A man in Moncton bought the one with three holes, and he says it’s perfect. {nkid} doesn’t mind.' }] },
{ id: 'fiveam', ph: 'pro', cat: 'kids', w: 8, once: 1, if: () => G.fl.kids && since('kid1') >= 5,
  t: '{kid1} has started hockey', x: 'Practice is at twenty to six in the morning, in a rink forty minutes away. You were standing there with a coffee, and you heard yourself yell “skate!”.', o: [
  { t: 'Say nothing else all year', fx: { fam: 9 }, r: 'It’s the hardest thing you’ve ever done. You’ve bitten through a coffee cup.' },
  { t: 'Help coach', fx: { fam: 8, mil: 1, mind: 1 }, r: 'There are sixteen of them. Eleven fell over at once. The other coach says that’s good.' },
  { t: 'Phone your dad and say sorry', fx: { fam: 11 }, r: 'He said “what for?”. Then he laughed for about a minute.' }] },
{ id: 'kidgoalie', ph: 'pro', cat: 'kids', w: 7, once: 1, if: () => G.fl.kids && since('kid1') >= 7 && !isG(),
  t: '{kid1} wants to be a goalie', x: 'The pads are two thousand dollars. {pn} has gone very quiet. Nobody in either family’s ever done anything like this.', o: [
  { t: 'Buy the pads', fx: { c: .002, fam: 9 }, r: '{kid1} can’t get up the stairs in them. {kid1} has never been happier.' },
  { t: 'Suggest something normal, like drums', fx: { fam: 3, form: -.5 }, r: 'Now there are drums as well.' },
  { t: 'Take some shots in the driveway', fx: { fam: 7, skill: 1 }, r: 'You took fifty. By the end you weren’t going easy, and it didn’t make any difference.' }] },

{ id: 'ninethings', ph: 'pro', cat: 'folks', w: 4, once: 1, if: () => !green(),
  t: 'Your dad still phones after every game', x: 'He starts with “good game”. Then there’s a breath. After the breath there are about nine things.', o: [
  { t: 'Write them down', fx: { mind: 2.5, fam: 5 }, r: 'Seven of them were right. You’ve told him four.' },
  { t: 'Put him on speaker in the room', fx: { room: 8 }, r: 'He had six for {mate} as well. {mate} says they’ve helped.' },
  { t: 'Phone him first', fx: { fam: 9 }, r: 'You told him nine things about his barbecue. He said he’d never been so insulted, and when were you next home?' }] },

{ id: 'sign', ph: 'pro', cat: 'fame', w: 5, once: 1, if: () => G.fame > 60000 && G.bank > .6,
  t: 'Your hometown’s put up a sign', x: 'It’s on the highway, and it says you’re from there. It’s right underneath the World’s Second-Largest Perogy. The perogy’s a lot bigger than you.', o: [
  { t: 'Go to the unveiling', fx: { fam: 9, fame: 1.2 }, r: 'There was a ribbon, a mayor and lunch. You shook four hundred hands, and they were all buttery.' },
  { t: 'Ask if you could be above it', fx: { fam: -3, fame: .95 }, r: 'They had a town meeting. The perogy was there first.' },
  { t: 'Buy them the largest one', fx: { c: .2, fame: 1.6, fam: 5, flag: { bigperogy: 1 } }, r: 'It’s eight metres long and it lights up. You can see it from the next town, and the next town’s furious.' }] },

{ id: 'cottage', ph: 'pro', cat: 'home', w: 6, once: 1, if: () => G.bank > 1,
  t: 'There’s a cottage for sale', x: 'It’s three hours north, it’s on a lake, and the ad says “rustic”. There’s a hole in the roof. There’s somebody living in the hole, and he’s a porcupine.', o: [
  { t: 'Buy it', fx: { c: .48, fam: 9, flag: { cottage: 1 }, due: ['dock', 2] }, r: 'You’ve got a lake, a canoe and a tenant.' },
  { t: 'Rent one for two weeks', fx: { c: .007, fam: 5, mil: -2 }, r: 'It rained. You did a jigsaw puzzle of a lake.' },
  { t: 'Leave it to the porcupine', fx: { mind: 1, form: .5 }, r: 'You drove by in August. He was on the porch.' }] },
{ id: 'dock', ph: 'pro', cat: 'home', held: 1, once: 1, if: () => G.fl.cottage,
  t: 'The dock’s gone again', x: 'Every winter the ice takes it away, and every summer you build it again. Eleven of the team have turned up to help. Two of them have brought tools.', o: [
  { t: 'Put them all to work', fx: { room: 9 }, r: 'It’s the worst dock on the lake. Everyone who built it has fallen off it.' },
  { t: 'Pay somebody who knows how', fx: { c: .015, mil: -2 }, r: 'It took him a morning. He didn’t say anything about the old one. He just took a photo of it.' },
  { t: 'Do it yourself', fx: { phys: 1.5, fam: 4, mil: 1 }, r: 'It’s nearly level. The porcupine sat and watched you the whole time, and you think he was impressed.' }] },

/* ---------- teeth ---------- */
{ id: 'dentist', ph: 'pro', cat: 'body', w: 8, once: 1, if: () => teethLeft() <= 25 && G.p.age >= 22,
  t: 'The dentist has made you a plan', x: 'You’ve got {teeth} left. He’s drawn a picture of your mouth, with arrows. He’s got a brochure for a boat on his desk as well, and you think the two are connected.', o: [
  { t: 'Wait until you’ve retired', fx: { fame: 1.15, mind: 1 }, r: 'He said that was sensible. He said it to the boat.' },
  { t: 'Get some that come out at night', fx: { c: .012, fam: 4, flag: { falsies: 1 } }, r: 'You keep them in a glass in the hotel. You’ve kept them in a glass in nine hotels, and you’ve only got them back from eight.' },
  { t: 'Get the lot done now', fx: { c: .06, fame: 1.3, tooth: 1 }, r: 'They looked perfect. They looked perfect for sixteen days.' }] },

/* ---------- fame ---------- */
{ id: 'wrongcard', ph: 'pro', cat: 'fame', w: 8, once: 1, if: () => upTop() && G.proY <= 4,
  t: 'Your hockey card’s out', x: 'It’s got your name on it, and your numbers, and a photo of somebody else. He’s Finnish, and he had a better year than you did.', o: [
  { t: 'Sign them anyway', fx: { fame: 1.3 }, r: 'Collectors say the mistake makes it worth more. It’s worth more than the ones with you on.' },
  { t: 'Write to the Finnish guy', fx: { room: 3, fam: 3, fame: 1.1 }, r: 'He wrote straight back, and he put one of his own cards in. It’s got you on it.' },
  { t: 'Ask them to fix it', fx: { mind: 1 }, r: 'They’ve fixed it. It’s the right photo now. It’s got his name on it.' }] },

{ id: 'coffee', ph: 'pro', cat: 'sponsor', w: 6, once: 1, if: () => G.fame > 160000,
  t: 'You’re in a coffee commercial', x: 'You’ve got one line. It’s “that’s a good coffee”. You’ve been here for seven hours, and they’ve asked if you could say it less like a man reading it off a truck.', o: [
  { t: 'Keep going', fx: { c: -.15, fame: 1.35 }, r: 'It was the sixty-fourth one. You haven’t slept since, partly because of the coffee.' },
  { t: 'Just drink it and nod', p: .6, y: { c: -.18, fame: 1.5 }, n: { c: -.04 }, yr: 'They’ve cut the line. People stop you on the street to say how much they liked you not talking.', nr: 'You drank it and pulled a face. It’s somebody else’s commercial now.' },
  { t: 'Let your mom try', fx: { c: -.1, fam: 9 }, r: 'She did it first time. They’ve signed her for three years.' }] },

{ id: 'johns', ph: 'pro', cat: 'sponsor', w: 6, once: 1, if: () => G.fame > 70000,
  t: 'They want you on the long underwear', x: 'You’d be on the box, in the underwear. They’ve sent some for you to try. It’s got a flap.', o: [
  { t: 'Do it', fx: { c: -.09, fame: 1.3, room: 3 }, r: 'The team’s put the box in the trophy case.' },
  { t: 'Do it, but without the flap', fx: { c: -.07, fame: 1.15 }, r: 'You met in the middle. It’s a smaller flap.' },
  { t: 'Say no, and keep the sample', fx: { mil: -2, form: 1 }, r: 'You’ve never been so warm. You’d have been terrible in the commercial. You’d have meant it.' }] },

{ id: 'hair', ph: 'pro', cat: 'sponsor', w: 6, once: 1, if: () => upTop() && G.fame > 90000 && G.p.age < 31,
  t: 'Your hair’s got a fan club', x: 'It comes out of the back of your helmet, and people have started writing to it. A shampoo company would like a meeting with it.', o: [
  { t: 'Take the shampoo deal', fx: { c: -.2, fame: 1.3, room: -2 }, r: 'It’s good money. You’re legally not allowed to wear a toque.' },
  { t: 'Shave it off for charity', fx: { fame: 1.5, fam: 5 }, r: 'You raised $84,000. You’ve got a head like a thumb.' },
  { t: 'Keep growing it', fx: { room: 5, form: .5 }, r: 'It got caught in {mate}’s visor, and the two of you did most of a shift together.' }] },

{ id: 'camp', ph: 'pro', cat: 'fame', w: 5, once: 1, if: () => G.fame > 60000 && !green(),
  t: 'Your hockey school', x: 'Your name’s on the T-shirts. There are 140 children, four adults and one washroom, and it’s Monday.', o: [
  { t: 'Run it all yourself', fx: { c: -.03, fame: 1.3, fam: 3, mil: 2 }, r: 'You tied 280 skates in the morning. Then everybody had lunch, and you tied 280 skates.' },
  { t: 'Bring {mate}', fx: { c: -.02, room: 7 }, r: 'He taught them all how to fall over when nobody’s touched them. Some of the parents have written.' },
  { t: 'Put the loudest kid in charge', fx: { mind: 2, fame: 1.2 }, r: 'She’s nine. She had them in straight lines by ten past nine. You’ve given her your whistle, and you’re a bit scared of her.' }] },

{ id: 'pucksdeep', ph: 'pro', cat: 'media', w: 5, once: 1, if: upTop,
  t: 'You gave an interview', x: 'You talked for a while and nothing came out. You said “get pucks deep” six times. The media lady’s showing it to the new guys as an example.', o: [
  { t: 'Keep doing that', fx: { coach: 6 }, r: 'They’ve stopped asking you questions. They just hold up the microphone, and off you go.' },
  { t: 'Say something interesting', p: .45, y: { fame: 1.7, room: 3 }, n: { coach: -6, fame: 1.3 }, yr: 'You said that the other team’s rink smells like a wet canoe. It’s on T-shirts, in both cities.', nr: 'You said that your power play “could use a nap”. It was on for nine days. So was your power play.' },
  { t: 'Bring your own topics', fx: { fame: 1.3, mind: 1.5, flag: { birds: 1 } }, r: 'You did four minutes on birds. They let it run. You’ve had a letter from a man who counts loons.' }] },

{ id: 'elevenbinders', ph: 'pro', cat: 'fame', w: 4, once: 1, if: () => upTop() && G.fame > 60000,
  t: 'The man with eleven binders', x: 'He’s outside the hotel at six in the morning. He’s always outside the hotel. He’d like you to sign forty pictures of yourself, and could you do the number properly this time?', o: [
  { t: 'Sign all forty', fx: { fame: 1.1, mil: 1, fam: 2 }, r: 'He said “thanks, {nick}”. You’d only had the name for a week.' },
  { t: 'Sign one and ask who it’s for', fx: { mind: 1.5, fame: 1.1 }, r: 'He said that it’s for his daughter. He had to think what she was called.' },
  { t: 'Go out the back', fx: { form: .5 }, r: 'He was at the back.' }] },

{ id: 'roomnine', ph: 'pro', cat: 'folks', w: 5, once: 1, if: () => upTop() && !isE(),
  t: 'The girl in room nine', x: 'You’re visiting the children’s hospital. She’s seven, and she says that your power play’s easy to guess. She’s drawn you a better one.', o: [
  { t: 'Take it to the coach', fx: { coach: 5, mind: 2, fame: 1.2 }, r: 'It’s worked four times. He’d like to know if she does penalty killing.' },
  { t: 'Play cards with her', fx: { fam: 6, mil: -1 }, r: 'She cleaned you out. You owe her eleven dollars and a goat.' },
  { t: 'Go back every month', fx: { fam: 5, room: 3, fame: 1.1 }, r: 'She went home in March. You still go. They’ve got you a mug.' }] },

{ id: 'golf', ph: 'pro', cat: 'room', w: 4, once: 1, if: () => !green(),
  t: 'The team golf day', x: 'You’re playing with the owner, a man who sells shingles, and {mate}, who’s only brought the one club.', o: [
  { t: 'Let the owner win', fx: { coach: 6 }, r: 'He won by a shot. He moved his ball four times, and once it was yours.' },
  { t: 'Play properly', p: .5, fx: { room: 3 }, y: { room: 4, c: -.0012 }, yr: 'You won a set of snow tires.', nr: 'You hit a goose. It was fine. It walked with you to the eighteenth, and it wasn’t happy.' },
  { t: 'Drive the cart', fx: { room: 8, coach: -3 }, r: 'It’s in the pond on fourteen. It was floating when you left it.' }] },

{ id: 'silver', ph: 'pro', cat: 'fame', w: 40, once: 1, if: () => careerGP() >= 1000,
  t: 'A thousand games', x: 'They stopped the game to tell you. They’ve given you a silver stick. It’s beautiful, it weighs nine pounds, and you’re not allowed to use it.', o: [
  { t: 'Give it to your mom', fx: { fam: 12 }, r: 'She did a thousand mornings before you did a thousand games. She’s put it in the front window, with a light on it.' },
  { t: 'Use it at practice', p: .5, fx: { room: 7 }, n: { mil: 2 }, yr: 'You scored with it. There’s a hole in the net the shape of a puck, and nobody’s allowed to mend it.', nr: 'You took one shot. They heard it in the parking lot, and your wrist heard it for a month.' },
  { t: 'Hang it over the fireplace', fx: { c: .03, fam: 6 }, r: 'You didn’t have a fireplace. You do now.' }] },

/* ---------- your day with it ---------- */
{ id: 'kettle1', ph: 'pro', cat: 'kettle', w: 60, once: 1, if: () => G.fl.kettle === G.yr && G.rings === 1,
  t: 'It’s your day with the Kettle', x: 'Everybody on the team gets it for one day. It’s 124 years old, it’s dented, and it comes with a man in white gloves who never takes his eyes off it.', o: [
  { t: 'Take it to the rink where you started', fx: { fam: 11, fame: 1.4 }, r: 'Half the town lined up. The guy who drives the ice machine went last, and nobody rushed him.' },
  { t: 'Take it to the {host}', fx: { fam: 10, room: 3 }, r: 'It was on the kitchen table when their youngest came in. He asked if you’d won it at mini-sticks.' },
  { t: 'Make tea in it', fx: { room: 6, fame: 1.6 }, r: 'It does ninety cups. The man in the white gloves had one. He said nobody’d ever asked him before.' }] },
{ id: 'kettle2', ph: 'pro', cat: 'kettle', w: 60, once: 1, if: () => G.fl.kettle === G.yr && G.rings === 2,
  t: 'The Kettle’s back', x: 'The man in the white gloves gave you a little nod at the door. He’s called Walter. You’ve got it until midnight.', o: [
  { t: 'Take it fishing', fx: { fam: 6, mil: -3 }, r: 'You didn’t catch a thing. Walter did, and there was nowhere else to put it.' },
  { t: 'Lend it to your mom', fx: { fam: 12 }, r: 'She made soup for sixty. She also got a dent out of it that’d been there since 1931, and there’s been a letter.' },
  { t: 'Put it beside your bed', fx: { form: 2 }, r: 'You woke up at three and it was still there. You checked again at four. So did Walter.' }] },
{ id: 'kettle3', ph: 'pro', cat: 'kettle', w: 60, rep: 1, if: () => G.fl.kettle === G.yr && G.rings >= 3 && since('ktl') !== 0,
  t: 'Walter’s here with the Kettle', x: 'He doesn’t bother with the white gloves at your house any more. He’s brought his own mug.', o: [
  { t: 'Have the whole street over', fx: { fam: 8, room: 3, flag: { ktl: 'yr' } }, r: 'Nobody believed it was the real one. By ten o’clock there were chips in it.' },
  { t: 'Take it to a school', fx: { fame: 1.4, fam: 4, flag: { ktl: 'yr' } }, r: 'A boy asked if it still works. Everyone laughed, and then everyone looked at Walter.' },
  { t: 'Give Walter the day off', fx: { room: 6, flag: { ktl: 'yr' } }, r: 'He didn’t know what to do with himself. He sat on a lawn chair and watched the window it was behind.' }] },

/* ---------- money ---------- */
{ id: 'huts', ph: 'pro', cat: 'money', w: 5, once: 1, if: () => G.bank > .9 && !green(),
  t: 'A buddy from juniors has an idea', x: 'It’s ice-fishing huts, but nice ones. There’d be heat, Wi-Fi and a towel folded like a swan. He needs $300,000 and a lake that freezes.', o: [
  { t: 'Put in $300,000', fx: { c: .3, flag: { huts: 'yr' }, due: ['huts2', 2] }, r: 'There are ten of them. He’s named them after his ex-girlfriends, and you’ve asked him to have a think about that.' },
  { t: 'Lend him $20,000 and forget about it', fx: { c: .02, room: 3 }, r: 'You’ve forgotten about it. He hasn’t. He sends you a smoked trout every month.' },
  { t: 'Wish him luck', fx: { mind: 1 }, r: 'He said he’d remember this. You said that’s what you were hoping.' }] },
{ id: 'huts2', ph: 'pro', cat: 'money', held: 1, once: 1, if: () => G.fl.huts,
  t: 'News from the lake', x: 'It’s gone well. The huts were full all winter. One of them’s also gone down, because of the lake. There was nobody in it except the swan.', o: [
  { t: 'Put in some more', p: .45, fx: { c: .2 }, y: { c: -1.3, flag: { swan: 1 } }, n: { c: .05 }, yr: 'A hotel chain’s bought the lot for a silly amount of money. The swan’s in their logo.', nr: 'There was a warm February. You’re part-owner of a reef.' },
  { t: 'Sell your share', fx: { c: -.36 }, r: 'You got your money back, a bit extra, and a towel.' },
  { t: 'Ask about the insurance', fx: { c: -.1, mind: 2 }, r: 'He read you the letter. It says “act of lake”. They’ve sent something, though.' }] },
{ id: 'binder', ph: 'pro', cat: 'money', w: 8, once: 1, if: () => G.bank > .9 && G.fund < .01,
  t: 'The woman at your bank has a binder', x: 'She doesn’t get excited. She’d like you to put some money in something so dull that you’ll forget it’s there. She’s drawn you a line that goes up very slowly.', o: [
  { t: 'Put most of it in', fx: { invest: .6 }, r: 'She nearly smiled.' },
  { t: 'Put some of it in', fx: { invest: .3, mind: 1 }, r: 'She wrote “a start” in the binder, and underlined “start”.' },
  { t: 'Buy a truck instead', fx: { c: .11, fame: 1.1, room: 4 }, r: 'It’s got a winch on the front. You live on the ninth floor.' }] },
{ id: 'binder2', ph: 'pro', cat: 'money', w: 5, rep: 1, if: () => G.fund > .3 && G.bank > 2 && since('bind2') !== 1 && since('bind2') !== 2,
  t: 'There’s a second binder', x: 'She’s phoned to say that it’s all doing very well. She said it in the voice that other people use for road conditions.', o: [
  { t: 'Put more in', fx: { invest: .6, flag: { bind2: 'yr' } }, r: 'She said “good”, and there was a pause, and you realized that you were having a moment.' },
  { t: 'Leave it as it is', fx: { mind: 1, flag: { bind2: 'yr' } }, r: 'She respects that. She said so, and then she hung up to do something else quietly.' },
  { t: 'Take her out for lunch', fx: { fam: 4, invest: .2, flag: { bind2: 'yr' } }, r: 'She had the soup. She kept the receipt.' }] },
{ id: 'dip', ph: 'pro', cat: 'money', w: 3, once: 1, if: () => G.fund > 1,
  t: 'The line’s gone down', x: 'Your savings have lost a fifth since Easter. The woman from the bank’s phoned to tell you not to do anything. She phoned specially.', o: [
  { t: 'Do nothing', fx: { fundx: 1.03, mind: 1 }, r: 'You did nothing for five months, and it all came back. She’s sent you a card. It’s got a line on it.' },
  { t: 'Take it all out', fx: { fundx: .8, fund: 1 }, r: 'It was all back to normal in nine days. She hasn’t said anything. She’s not said it several times.' },
  { t: 'Put more in', fx: { invest: .4, fundx: 1.05 }, r: 'She said “oh, good”. From her, that’s fireworks.' }] },
{ id: 'escrow', ph: 'pro', cat: 'money', w: 4, once: 1, if: () => upTop() && G.proY >= 2,
  t: 'Somebody’s explaining escrow', x: 'The league keeps back a piece of your pay in case there isn’t enough money, and then you might get it back. He’s gone through it three times, and he’s sounded less sure each time.', o: [
  { t: 'Nod', fx: { room: 5 }, r: 'Everybody nodded. In the whole history of hockey, nobody’s ever not nodded.' },
  { t: 'Ask him to do it once more', fx: { mind: 2, room: -1 }, r: 'Halfway through he stopped, said “hang on” and went to make a call.' },
  { t: 'Send it to Bev', fx: { c: -.14 }, r: 'Bev read it over the weekend. On Monday you got a cheque and an apology.' }] },

/* ============================================================
   JANUARY, IN THE BIG LEAGUE
   ============================================================ */
{ id: 'doug', ph: 'mid', cat: 'game', if: () => !isG(),
  t: 'Both your goalies are hurt', x: 'Every rink has to keep a spare. Yours is called Doug. He’s an accountant, he’s 44, and he’d just bought nachos.', o: [
  { t: 'Block everything yourself', fx: { tough: 2, room: 7, mil: 3 }, r: 'He faced two shots all night. You faced eleven. He’s having the two framed.' },
  { t: 'Tell him it’s just another Tuesday', fx: { room: 5, form: 1 }, r: 'He stopped nine in a row. He’s never going to talk about anything else, and why should he?' },
  { t: 'Ask him about your taxes', fx: { c: -.04, mind: 1 }, r: 'It calmed him right down. It turns out you can claim your sticks.' }] },

{ id: 'storm', ph: 'mid', cat: 'weather', if: snowy,
  t: 'It’s snowed sixty centimetres', x: 'Nine hundred people have made it to the rink. Some of them came on skis. They’ve been told to sit wherever they like, and they’re all in the front row.', o: [
  { t: 'Put on a show for them', fx: { form: 1.5, fame: 1.2 }, r: 'You could hear every word. A woman in row two was right about your left skate.' },
  { t: 'Thank them one by one', fx: { fame: 1.4, fam: 2, mil: 1 }, r: 'It took until one in the morning. Then you helped push out three hundred cars.' },
  { t: 'Drive the last ones home', fx: { fam: 6, mil: 2 }, r: 'You’ve got a truck and a shovel. You were home at five, with a pie.' }] },

{ id: 'rodeo', ph: 'mid', cat: 'road',
  t: 'The rodeo’s got your rink', x: 'It has it every January. That’s eleven games in nineteen days, and all of them are somewhere else. When you get back, the ice’ll smell slightly of horse.', o: [
  { t: 'Pack properly', fx: { form: 1, mind: 1 }, r: 'You’re the only one who brought a second pair of pants. You’ve been offered money for them.' },
  { t: 'Treat it as a vacation', fx: { room: 9, mil: 3, form: -1 }, r: 'You’ve seen a giant moose, a giant nickel and a giant fiddle. You’ve got a photo of {mate} beside each one, looking more and more tired.' },
  { t: 'Sleep on every flight', fx: { mil: -4 }, r: 'You missed four dinners and somebody’s wedding proposal. It took you until Denver to be sure that it wasn’t yours.' }] },

{ id: 'icemachine', ph: 'mid', cat: 'rink',
  t: 'The ice machine’s died at centre ice', x: 'It’s the first intermission. It’s sitting there, steaming, and eighteen thousand people have got nothing else to look at.', o: [
  { t: 'Get out there and push', fx: { room: 7, fame: 1.3, mil: 1 }, r: 'It took eleven of you, from both teams. Then you all went back to hating each other.' },
  { t: 'Keep the crowd busy', p: .5, fx: { fame: 1.2 }, y: { fame: 1.3 }, n: { room: 3 }, yr: 'You juggled five pucks. Nobody’d known that you could. You’d been waiting nine years for this.', nr: 'You juggled two pucks and a glove. It took them twenty-five minutes to get it going again.' },
  { t: 'Put your feet up', fx: { mil: -2, form: .5 }, r: 'Somebody fixed it with a hockey stick. You missed it. Everyone’s told you about it, separately.' }] },

{ id: 'glass', ph: 'mid', cat: 'fans',
  t: 'The man behind the glass', x: 'He’s there every home game. He bangs on it, he shouts your name and he holds up a sign. Tonight it says “SORRY ABOUT TUESDAY”.', o: [
  { t: 'Give him a puck', fx: { fame: 1.25 }, r: 'He cried. Then he banged on the glass.' },
  { t: 'Ask what happened on Tuesday', fx: { fam: 3, room: 4, coach: -3 }, r: 'It’s a long story, and there’s a snowblower in it. You missed a shift.' },
  { t: 'Hold up a sign of your own', fx: { fame: 1.6 }, r: 'It said “IT’S OK”. It was on the national news, after the weather.' }] },

{ id: 'hallway', ph: 'mid', cat: 'body',
  t: 'Soccer in the hallway', x: 'Before every game the whole team stands in a ring and keeps a soccer ball up. You haven’t been knocked out since November. You’ve also just felt something go in your groin.', o: [
  { t: 'Say nothing', fx: { room: 6, form: -2, mil: 2 }, r: 'You kept your title. You can’t do stairs.' },
  { t: 'Tell the trainer the truth', fx: { miss: 2, mil: -2, coach: -2 }, r: 'He’s written down “hockey injury”, and he’s put “hockey” in quotation marks.' },
  { t: 'Blame a puck', p: .5, y: { mil: 1 }, n: { coach: -6 }, yr: 'He believed you. He’s written up the puck.', nr: 'There’s a camera in the hallway.' }] },

{ id: 'moms', ph: 'mid', cat: 'folks', w: 5, once: 1,
  t: 'The moms are on the plane', x: 'The team’s brought everybody’s mom on a road trip. There are twenty-three of them in matching sweaters, and they’ve already found out what {mate} pays in rent.', o: [
  { t: 'Sit with yours', fx: { fam: 10 }, r: 'She told the whole plane about the time you went as a mailbox for Halloween. She’d brought the photo. She’d brought copies.' },
  { t: 'Play the game of your life', p: .55, fx: { fam: 4 }, y: { form: 2.5, fam: 4 }, yr: 'Twenty-three moms stood up at once. It’s the loudest thing you’ve ever heard.', nr: 'You fell over the blue line. One mom gasped, and you knew which one.' },
  { t: 'Let them do the packing', fx: { mil: -2, room: 7 }, r: 'Everything’s folded. Somebody’s ironed the tape.' }] },

{ id: 'hopeful', ph: 'mid', cat: 'fight', if: () => !isE() && !isG(),
  t: 'He’s been asking all night', x: 'He’d like a fight. He’s 36, he’s got four kids, and he’s starting to sound hopeful.', o: [
  { t: 'All right, then', p: .5, fx: { tough: 3, room: 8 }, y: { fame: 1.25 }, n: { tooth: 1, mil: 2 }, yr: 'You had hold of his sweater, and he had hold of yours. It was mostly a hug. The crowd loved it.', nr: 'He thanked you afterwards, and asked if you’d like your tooth.' },
  { t: 'Not tonight', fx: { mind: 1, room: -1 }, r: 'He looked so let down that you’ve sent him a card.' },
  { t: 'Suggest {mate}', fx: { form: 1, room: -4 }, r: '{mate} went. {mate} isn’t speaking to you, and it’s partly because of his jaw.' }] },

{ id: 'outdoors', ph: 'mid', cat: 'weather', w: 4, once: 1,
  t: 'You’re playing outside', x: 'It’s at a football stadium, in front of fifty thousand people in snow pants. It’s raining. They’d planned for everything except raining.', o: [
  { t: 'Enjoy it', fx: { fam: 5, form: 1, fame: 1.2 }, r: 'The puck floated. You haven’t laughed so much since you were nine.' },
  { t: 'Keep it simple', fx: { coach: 6 }, r: 'You put it in the corner and left it there. As far as you know, it’s still there.' },
  { t: 'Wear a toque over your helmet', fx: { fame: 1.6, coach: -2 }, r: 'They’d sold nineteen thousand of them by the third period.' }] },

{ id: 'slovak', ph: 'mid', cat: 'room',
  t: 'Cards on the plane', x: 'It’s a friendly game. You’re $4,100 down to a Slovak defenceman, and he says he’s only just learned the rules.', o: [
  { t: 'Keep playing', p: .34, fx: { room: 5 }, y: { c: -.009 }, n: { c: .011 }, yr: 'You won it all back, and his watch. He’d like the watch back.', nr: 'You’re $11,000 down. He’s asked if you know any other games he could learn.' },
  { t: 'Pay up and watch him', fx: { c: .0041, mind: 1.5 }, r: 'He never looks at his cards. He looks at your ears.' },
  { t: 'Get {mate} to play him', fx: { room: 7 }, r: '{mate} took him for nine thousand. Nobody’d known that {mate} could count.' }] },

{ id: 'rumour', ph: 'mid', cat: 'media', w: 4, if: () => G.fame > 60000 && !G.con.ntc,
  t: 'There’s a trade rumour, and it’s you', x: 'Nobody knows where it started. The sports channel’s got a man outside your house, in the snow, telling people there isn’t any news.', o: [
  { t: 'Take him a coffee', fx: { fame: 1.4, fam: 2 }, r: 'He told the country, live, that sources had confirmed it was a good coffee.' },
  { t: 'Phone Bev', fx: { form: 1.5, coach: -3 }, r: 'It was her. She says that it’s like stirring soup, and you’ve got to do it now and then.' },
  { t: 'Turn everything off', fx: { form: 1, fam: 5 }, r: 'You read an entire book. You won’t shut up about the book.' }] },

{ id: 'nap', ph: 'mid', also: 'midf', cat: 'home', if: snowy,
  t: 'Your pre-game nap', x: 'It’s from half past one until quarter past three, and it’s sacred. Your neighbour’s bought a snowblower.', o: [
  { t: 'Have a quiet word', fx: { form: -.5, fam: 1 }, r: 'He was very sorry. He does it at five in the morning now.' },
  { t: 'Shovel his driveway for him', fx: { phys: 1.5, fam: 4, mil: 1 }, r: 'He thinks you’re wonderful. So does the rest of the street, and that’s eleven driveways.' },
  { t: 'Nap at the rink', fx: { form: 1.5, room: 3 }, r: 'You sleep in the stick room. The rookies tiptoe past. One of them’s put a blanket on you.' }] },

{ id: 'firstgoal', ph: 'mid', cat: 'first', w: 60, once: 1, if: () => !isG() && G.fl.debut === G.yr && G.S.st.g > 0,
  t: 'Your first goal', x: 'It went in off your knee while you were looking at something else. The puck went over the glass, and a boy in row three’s got it. He isn’t giving it back.', o: [
  { t: 'Swap it for your stick', fx: { fam: 7, fame: 1.2 }, r: 'He wanted the stick, the gloves and a ride home.' },
  { t: 'Let him keep it', fx: { fame: 1.6, fam: 3 }, r: 'He sleeps with it under his pillow. You’ve still got the knee.' },
  { t: 'Send {mate}', fx: { room: 7 }, r: '{mate} came back with the puck. It’d cost him four hundred dollars and his toque.' }] },
{ id: 'firstwin', ph: 'mid', cat: 'first', w: 60, once: 1, if: () => isG() && G.fl.debut === G.yr && G.S.st.w > 0,
  t: 'Your first win', x: 'They’ve given you the puck, with tape on it and the date in marker. Everybody’s banging their sticks on the floor. You haven’t said anything for about a minute.', o: [
  { t: 'Give it to your dad', fx: { fam: 13 }, r: 'He put it in his coat pocket. He’s worn the coat indoors ever since.' },
  { t: 'Tape it inside your mask', fx: { at: { calm: 3 } }, r: 'It rattles. You like the rattle.' },
  { t: 'Say something', fx: { room: 7 }, r: 'You said “thanks”. For a goalie, it was quite a speech.' }] },

{ id: 'lasagna', ph: 'mid', also: 'midf', cat: 'room', if: () => !isG(),
  t: '{mate} has stopped talking to you', x: 'You’ve played beside him since October, and he hasn’t said a word since Sunday. He still passes to you. It’s how he passes to you.', o: [
  { t: 'Ask him what’s wrong', fx: { room: 8 }, r: 'It was the last piece of lasagna. It was on Sunday. He’d been saving it.' },
  { t: 'Wait', fx: { form: -.5, room: 3 }, r: 'He came around on the Friday. He says he hadn’t noticed that he’d stopped.' },
  { t: 'Stop talking as well', p: .5, y: { form: 2.5 }, n: { room: -5 }, yr: 'You’ve never played better. You’re like a pair of owls.', nr: 'It’s very quiet on your side of the rink. The goalie’s started to worry.' }] },

{ id: 'wool', ph: 'mid', cat: 'gear', w: 4, once: 1,
  t: 'They’ve found the old sweaters', x: 'It’s heritage night. You’re all wearing what the team wore in 1934. It’s wool, and it weighs eleven pounds before you’ve even started to sweat.', o: [
  { t: 'Wear it the way they did', fx: { form: 1, fame: 1.2, mil: 1 }, r: 'It weighed thirty by the third period. You’ve got a lot of respect for 1934.' },
  { t: 'Wear something under it', fx: { room: 4, mil: 1 }, r: 'It stopped the itching. They had to put you outside between periods, like a pie.' },
  { t: 'Buy one for your grandfather', fx: { fam: 10 }, r: 'He put it on and didn’t say anything for a while. Then he told you about a pond.' }] },

{ id: 'roundseven', ph: 'mid', cat: 'game', if: () => !isG(),
  t: 'He’s looking for a shooter', x: 'It’s the seventh round of a shootout, and the coach has used all the good ones. He’s looking along the bench. Everybody’s doing up their skates.', o: [
  { t: 'Put your hand up', p: .45, fx: { coach: 5 }, y: { form: 2, fame: 1.4 }, n: { room: 4 }, yr: 'You shut your eyes. You wouldn’t teach it to children, but it went in.', nr: 'You fell over and slid all the way into their goalie. He helped you up. He was laughing too much to be any good at it.' },
  { t: 'Do up your skates', fx: { form: .5 }, r: 'They’re very well done up. {mate} missed.' },
  { t: 'Point at {mate}', p: .42, y: { room: 6 }, n: { room: -4 }, yr: 'He scored. He’s never forgiven you for being right.', nr: 'He hit the glass, the clock and a man from the radio.' }] },

{ id: 'wrongroom', ph: 'mid', cat: 'move', w: 25, once: 1, if: () => since('newTeam') === 0 && proSeasons().length > 0,
  t: 'You’re in the wrong dressing room', x: 'It’s your old rink. You walked in, sat down in your old stall and got one skate off before anybody said anything.', o: [
  { t: 'Stay for a chat', fx: { fam: 5, coach: -2 }, r: 'They were very nice about it. They’ve moved your picture to the washroom.' },
  { t: 'Take some of their tape', fx: { room: 8 }, r: 'They’ve sent your new team a bill. It’s itemized.' },
  { t: 'Play the game of your life', p: .5, y: { form: 2, fame: 1.3 }, n: { form: -.5 }, yr: 'You were the best one out there. You didn’t celebrate. You just did a bit of a lap.', nr: 'You made a lovely pass, right on the tape. It was to somebody on your old team.' }] },

{ id: 'tuesdays', ph: 'mid', also: 'midf', cat: 'home', if: snowy,
  t: 'Your neighbour’s flooded his yard', x: 'He’s built a rink out there. It’s got boards and lights, and a bench for one. He’s 54, and he’s wondering if you’re ever free on a Tuesday.', o: [
  { t: 'Go on Tuesday', fx: { fam: 5, form: 1 }, r: 'He beat you to the first one and celebrated for four minutes. His wife came out to see if he was all right.' },
  { t: 'Go every Tuesday', fx: { skill: 2, mil: 2, room: -1 }, r: 'There are nine of you now. Two came from the next town. None of them have ever asked what you do.' },
  { t: 'Give him some real boards', fx: { c: .004, fam: 7 }, r: 'You got them from your old rink. They’ve still got the ads on. He reads them out to guests.' }] },

/* ---------- by position ---------- */
{ id: 'thrownout', ph: 'mid', cat: 'pos', w: 9, if: () => posIs('C'),
  t: 'The linesman’s thrown you out again', x: 'That’s four faceoffs tonight. He says that you were moving. You’ve told him that everybody’s moving. It’s ice.', o: [
  { t: 'Ask what he’s looking for', fx: { at: { fo: 3 }, mind: 1 }, r: 'He said “stillness”. He’s been on a retreat.' },
  { t: 'Move better', fx: { at: { fo: 2 }, form: 1 }, r: 'You’re moving in a way that he can’t see. It’s mostly eyebrows.' },
  { t: 'Let {mate} take them', fx: { room: 5, mil: -1 }, r: 'He won nine in a row. Neither of you has mentioned it to the coach.' }] },
{ id: 'sandwich2', ph: 'mid', cat: 'pos', w: 8, if: () => posIs('C') && G.tier <= 3,
  t: 'They’ve put a man on you', x: 'He’s got one job, and it’s to be wherever you are. He’s followed you around for two periods. He followed you to the bench, and sat down.', o: [
  { t: 'Take him for a long skate', fx: { form: 1, mil: 2, room: 3 }, r: 'You went around the outside eleven times. Your wingers had the middle to themselves, and scored twice.' },
  { t: 'Get to know him', fx: { mind: 2 }, r: 'He’s called Mats. He’s homesick. He let go of your sweater to show you a picture of his boat, and you scored.' },
  { t: 'Give him the slip', p: .45, y: { form: 2.5, fame: 1.2 }, n: { form: -1 }, yr: 'You went on with the wrong line. He’s still looking for you.', nr: 'You hid behind the referee. He was behind the referee.' }] },
{ id: 'bell', ph: 'mid', cat: 'pos', w: 9, if: () => posIs('W'),
  t: 'You’ve hit nine posts', x: 'That’s since New Year’s. If they’d all gone in, you’d be leading the league. There’s a man on the radio who rings a bell every time.', o: [
  { t: 'Change nothing', fx: { at: { tim: 2 }, form: 1.5 }, r: 'The next four went in. He’s put the bell away. He sounds a bit lost without it.' },
  { t: 'Aim for the post', p: .5, y: { form: 3 }, n: { form: -1 }, yr: 'You aimed at the post. You got two goals.', nr: 'You aimed at the post. You hit the post.' },
  { t: 'Phone the radio station', fx: { fame: 1.5, room: 3 }, r: 'You went in and rang it yourself. They’ve offered you Thursdays.' }] },
{ id: 'wideopen', ph: 'mid', cat: 'pos', w: 8, if: () => posIs('W'),
  t: 'You’re always open', x: 'You’ve been banging your stick on the ice since October to let people know. {mate} says that he knows. He says the whole building knows.', o: [
  { t: 'Bang it louder', p: .45, y: { form: 2, fame: 1.2 }, n: { room: -4 }, yr: 'He passed it to make you stop. You scored. It’s an arrangement now.', nr: 'You’ve broken it. He passed it to you just after that.' },
  { t: 'Go and get the puck yourself', fx: { phys: 1.5, tough: 1.5, coach: 5, mil: 1 }, r: 'It turns out that it’s usually in the corner, and so is somebody large.' },
  { t: 'Buy him dinner', fx: { room: 7 }, r: 'You’ve had four passes a night since. He’s got his eye on a boat.' }] },
{ id: 'mapped', ph: 'mid', cat: 'pos', w: 9, if: () => posIs('OD'),
  t: 'You got caught again', x: 'You were deep in their end when it all went the other way. Your goalie had to face three of them on his own. He’s called a meeting, and he’s brought a map.', o: [
  { t: 'Go to the meeting', fx: { at: { read: 3 }, room: 5 }, r: 'He’s marked where you live. He’s marked where he’d like you to live.' },
  { t: 'Get faster at coming back', fx: { phys: 2, mil: 2 }, r: 'You’re now the fastest man in the league going the wrong way.' },
  { t: 'Score, and say it was worth it', p: .5, y: { form: 2, fame: 1.3 }, n: { room: -5 }, yr: 'You got the winner. He said that it was worth it, and that he’d still like you to have the map.', nr: 'You didn’t score. He’s laminated the map.' }] },
{ id: 'forward', ph: 'mid', cat: 'pos', w: 8, if: () => posIs('OD'),
  t: 'The coach has a funny idea', x: 'Two wingers are hurt. He’s noticed that you spend most of your time up there anyway, and he’d like to know if you’d mind making it official.', o: [
  { t: 'Play on the wing for a month', fx: { at: { sht: 3 }, coach: 6, form: .5 }, r: 'You had six goals. You kept looking behind you for somebody to blame.' },
  { t: 'Stay on defence', fx: { at: { read: 2 }, coach: -2 }, r: 'He said that was fine. He said you should try it some time.' },
  { t: 'Do both in the same shift', fx: { fame: 1.3, mil: 3, form: 1 }, r: 'You passed it to yourself in Dallas. They’re looking into whether that’s allowed.' }] },
{ id: 'plum', ph: 'mid', cat: 'pos', w: 9, if: () => posIs('DD'),
  t: 'You’ve blocked eleven in one night', x: 'You went down in front of all of them. There’s one on your thigh where you can read the name of the company that makes the pucks.', o: [
  { t: 'Get in the ice bath', fx: { mil: -3, room: 3 }, r: 'You were in there up to your neck. {mate} came in, said “oh, sorry”, and took a drink out of it.' },
  { t: 'Keep going down', fx: { at: { tough: 3 }, coach: 6, mil: 4 }, r: 'They’ve given you the team’s award for it. It’s a shovel.' },
  { t: 'Stay on your feet for a week', fx: { mil: -1, at: { posn: 1.5 }, coach: -4 }, r: 'Four went in. You watched each of them go by, like a man who’s missed his bus.' }] },
{ id: 'minus', ph: 'mid', cat: 'pos', w: 8, if: () => posIs('DD'),
  t: 'Nobody’s noticed you for a month', x: 'You’ve been perfect. Nobody’s scored when you’ve been on the ice since the ninth. The announcer had to look up how you say your name.', o: [
  { t: 'Enjoy the quiet', fx: { at: { posn: 2.5 }, form: 1 }, r: 'That’s the job. It’s like being a good roof.' },
  { t: 'Ask Bev to mention it to people', fx: { c: -.06, fame: 1.3 }, r: 'She wrote to eleven newspapers, by hand. You’re in a commercial for roofs.' },
  { t: 'Go for a goal', p: .3, y: { fame: 1.5, form: 1.5, room: 4 }, n: { coach: -4 }, yr: 'You went the whole way and scored. Your own bench didn’t know what to do. Somebody clapped.', nr: 'You went the whole way. It was a long way back.' }] },
{ id: 'morning', ph: 'mid', cat: 'pos', w: 9, if: () => isG(),
  t: 'Somebody spoke to you on a game day', x: 'He’s new. He said “morning”. The whole room went quiet, and a trainer’s led him away.', o: [
  { t: 'Say “morning”', fx: { room: 9 }, r: 'Two people had to sit down.' },
  { t: 'Start the whole day again', fx: { at: { calm: 2.5 }, form: 1 }, r: 'You went home, got into bed and got up. You had a shutout.' },
  { t: 'Say nothing until April', fx: { at: { calm: 2 }, room: -2 }, r: 'They’ve moved him to a different floor of the hotel. He sent up a card to say sorry, and it’s been burned.' }] },
{ id: 'emptynet', ph: 'mid', cat: 'pos', w: 8, once: 1, if: () => isG() && G.tier <= 4,
  t: 'Their net’s empty, and you’ve got the puck', x: 'There’s a minute left and you’re two up. It’s a hundred and eighty feet away. Hardly any goalie’s ever done it, and you’ve been thinking about it since you were nine.', o: [
  { t: 'Shoot', p: .36, fx: { room: 5 }, y: { fame: 2, form: 2, flag: { ggoal: 1 } }, n: { coach: -3, fame: 1.2 }, yr: 'It took about a week to get there, and it went in. You skated all the way down to have a look. You’d never been to that end.', nr: 'It went wide, and they came back and scored. You’d do it again tomorrow.' },
  { t: 'Leave it for {mate}', fx: { coach: 5, room: 3 }, r: 'He scored. He pointed at you, and you pointed at the net, and you both knew.' },
  { t: 'Fall on it', fx: { at: { reb: 3 }, coach: 4 }, r: 'It was the right thing to do. You’ve thought about it every day since.' }] },
{ id: 'ballcap', ph: 'mid', cat: 'pos', w: 8, if: () => isG(),
  t: 'You’ve been pulled after nine minutes', x: 'It was four shots and four goals. You’re on the bench in a ball cap now, opening the door for people and closing it after them.', o: [
  { t: 'Be the best door in the league', fx: { room: 9 }, r: 'You didn’t miss a change. {mate} said it was like staying at a good hotel.' },
  { t: 'Work out where they’re shooting', fx: { at: { posn: 3 } }, r: 'It’s the short side. It’s been the short side since you were eleven.' },
  { t: 'Break a stick in the hallway', fx: { form: 2, coach: -3 }, r: 'It felt wonderful. It was {mate}’s.' }] },
{ id: 'thing', ph: 'mid', cat: 'pos', w: 10, if: () => isE(),
  t: 'Nobody’ll fight you', x: 'You’ve been asking politely for six weeks. They keep telling you that they’ve got a thing.', o: [
  { t: 'Ask a bit louder', p: .42, fx: { room: 3 }, y: { form: 2, fame: 1.2, tooth: 1 }, n: { fam: 4 }, yr: 'A man from Philadelphia said yes. You were so pleased that you forgot to put your hands up.', nr: 'It turns out that they really have got a thing. It’s a book club. You’re in it now.' },
  { t: 'Play some hockey instead', fx: { at: { hnd: 4, tim: 1 }, coach: 4 }, r: 'You got an assist. You’ve cut it out of the paper, and you keep it in your wallet.' },
  { t: 'Sit beside the rookies', fx: { room: 10 }, r: 'Nobody’s touched one of them in a month. That’s the job. There isn’t a number for it.' }] },
{ id: 'hismom', ph: 'mid', cat: 'pos', w: 10, once: 1, if: () => isE(),
  t: 'It’s his first game, and his mom’s here', x: 'He’s 20. He’s got to fight you, because that’s how he got the job. His hands are shaking, and he’s just called you “sir”.', o: [
  { t: 'Hold him up until the linesmen come', fx: { room: 5, fam: 5, fame: 1.2 }, r: 'It looked terrific. His mom found you afterwards by the bus, and gave you a hug you’ll remember.' },
  { t: 'Tell him to get warm first', fx: { mind: 2, room: 3 }, r: 'You did it in the second period, when he could feel his fingers. He still writes.' },
  { t: 'Do the job', fx: { at: { fst: 2 }, tough: 1.5, fam: -4 }, r: 'It was over quickly. You sat in your truck for a while, afterwards, with the heater on.' }] },
{ id: 'enfgoal', ph: 'mid', cat: 'pos', w: 14, once: 1, if: () => isE() && G.S.st.g > 0 && G.fl.debut !== G.yr,
  t: 'You’ve scored', x: 'Nobody’s sure how, and you’re the least sure of anybody. The whole bench has jumped over the boards, which they’re not supposed to do.', o: [
  { t: 'Ride your stick down the ice', fx: { fame: 1.6, room: 5, coach: -1 }, r: 'You’d been planning it for eleven years. You fell off.' },
  { t: 'Skate straight back for the faceoff', fx: { coach: 6 }, r: 'You tried to look as if it happens all the time. Your face wouldn’t do it.' },
  { t: 'Go and get the puck', fx: { fam: 8 }, r: 'It’s on your mom’s fridge. She’s had to buy a stronger magnet.' }] },

/* ============================================================
   JANUARY, ON THE FARM
   ============================================================ */
{ id: 'lizard', ph: 'midf', cat: 'home', w: 5, once: 1, if: () => TEAMS[G.team].farm.trip > 0,
  t: 'Your roommate’s been called up', x: 'It was two in the morning. He’s left you a note, half a lasagna and a lizard. The note’s about the lizard.', o: [
  { t: 'Look after the lizard', fx: { fam: 4, mind: 1 }, r: 'He eats better than you do. You’ve started having what he’s having.' },
  { t: 'Eat the lasagna', fx: { form: 1.5 }, r: 'It was for the lizard.' },
  { t: 'Drive the lizard up to him', fx: { room: 8, mil: 2 }, r: 'It’s nine hours. The two of you talked the whole way. You did, anyway.' }] },
{ id: 'three', ph: 'midf', cat: 'bus',
  t: 'Three games in three nights', x: 'They’re in three different places, and none of them are near the others. There’s one washroom on the bus. It’s got a sign on it that just says “no”.', o: [
  { t: 'Sleep on the floor', fx: { mil: -2, room: 3 }, r: 'It’s the best spot on the bus. You’re supposed to have played two hundred games before you get it. You said you had.' },
  { t: 'Sit up front with the driver', fx: { mind: 2.5 }, r: 'He’s called Lou. He’s seen every game for thirty years, and he says that you’re dropping your shoulder.' },
  { t: 'Play cards for the good seat', p: .5, fx: { room: 4 }, y: { mil: -2, form: 1 }, n: { mil: 2 }, yr: 'You won it. It reclines. You’ve seen grown men look at that seat and go quiet.', nr: 'You lost. You’re beside the “no”.' }] },
{ id: 'cheese', ph: 'midf', cat: 'fans', once: 1,
  t: 'It’s Cheese Night', x: 'The farm team’s wearing special sweaters. They’re yellow, with holes in them. They’re being auctioned off afterwards, so you’ve been asked not to bleed.', o: [
  { t: 'Wear it with pride', fx: { fame: 1.4, room: 5 }, r: 'Yours went for $340. The man’s getting married in it.' },
  { t: 'Bleed on it', fx: { tough: 2.5, fame: 1.2, mil: 1 }, r: 'It went for $900. They’ve asked if you could do that every week.' },
  { t: 'Buy it yourself', fx: { c: .0004, fam: 5 }, r: 'You gave it to your mom. She wears it in bed. She says that it’s airy.' }] },
{ id: 'chickens', ph: 'midf', cat: 'bus', if: snowy,
  t: 'The bus has broken down', x: 'You’re forty kilometres from {farm}, and it’s minus 29. The driver’s standing in the headlights, holding a piece of the engine.', o: [
  { t: 'Walk to the last gas station', fx: { room: 9, tough: 2, mil: 2 }, r: 'You came back with forty coffees. You’ll never have to carry your own bag on that bus again.' },
  { t: 'Burn some sticks to keep warm', fx: { mind: 1.5, room: 4 }, r: 'They’re carbon. They don’t burn. It’s the sort of thing that you only learn down here.' },
  { t: 'Flag down a truck', p: .6, y: { room: 7 }, n: { mil: 2 }, yr: 'He was hauling chickens. You all got in at four in the morning, with eggs.', nr: 'He waved.' }] },
{ id: 'pretzel', ph: 'midf', cat: 'game', w: 5,
  t: 'There’s a man from the big club in row six', x: 'He’s wearing the team jacket, and he thinks that nobody’s noticed. He’s eating a pretzel and writing things down.', o: [
  { t: 'Play your normal game', p: .55, y: { coach: 6, form: 2 }, n: { coach: -1 }, yr: 'He wrote something down, and he underlined it.', nr: 'He wrote something down. It was about the pretzel.' },
  { t: 'Do something he can’t miss', p: .38, y: { coach: 9, form: 2.5, fame: 1.2 }, n: { coach: -4 }, yr: 'He dropped the pretzel.', nr: 'He’s put the lid back on his pen.' },
  { t: 'Send him another pretzel', fx: { coach: 2, room: 6 }, r: 'He sent it back. He’d drawn a smile on the bag.' }] },
{ id: 'onemore1', ph: 'midf', cat: 'fans', once: 1,
  t: 'He’s only got room for one more', x: 'He’s about seven, and he wants an autograph. He’s nearly out of space in his book, so he’d like to know whether you’re going to be famous.', o: [
  { t: 'Say yes', fx: { form: 2 }, r: 'He thought about it. He’s given you the small space at the bottom.' },
  { t: 'Say probably not', fx: { fam: 5, mind: 1 }, r: 'He felt so bad for you that he signed your stick.' },
  { t: 'Send him to {mate}', fx: { room: 6 }, r: '{mate} drew him a horse. It took up two pages, and it’s the best thing in the book.' }] },
{ id: 'laundromat', ph: 'midf', cat: 'room', w: 4, once: 1, if: () => G.proY >= 1,
  t: 'They’ve sent somebody down to take your spot', x: 'He was a first-round pick. He’s nineteen, he’s very sorry about it, and he doesn’t know how a laundromat works.', o: [
  { t: 'Show him', fx: { room: 8, mind: 1 }, r: 'He’d been wearing the same socks since camp. You may have saved some lives.' },
  { t: 'Outwork him', fx: { phys: 2, form: 1.5, coach: 4, mil: 2 }, r: 'He went up in March. He told them about you.' },
  { t: 'Tell him to put it all on hot', fx: { room: 4, form: 1 }, r: 'His sweater would fit a cat. He’s thanked you.' }] },

/* ---------- the Olympics ---------- */
{ id: 'oly1', ph: 'oly', cat: 'oly', once: 1,
  t: 'You’re at the Olympics', x: 'You’ve got a cardboard bed, a tracksuit that doesn’t fit, and a roommate who’s a curler. He’s 43, he’s won two of these, and he’s asleep by nine. The final’s on Sunday.', o: [
  { t: 'Do whatever the curler does', p: .47, y: { oly: 'gold', fame: 2.2, fam: 4 }, n: { oly: 'silver', fame: 1.5 }, yr: 'It was bed by nine, eggs at seven, and a gold medal. He’d like his slippers back.', nr: 'You lost the final. He made you a cup of tea and didn’t say anything, which was exactly right.' },
  { t: 'See everything', p: .37, fx: { fam: 4, room: 4 }, y: { oly: 'gold', fame: 2.4 }, n: { oly: 'bronze', fame: 1.3 }, yr: 'You saw the luge, the ski jump and a man proposing at the biathlon. Then you won.', nr: 'You saw all of it, and you came third. You’ve got nine hundred photos, and you’re in one.' },
  { t: 'Practise', p: .43, fx: { mil: 2 }, y: { oly: 'gold', fame: 2.2, mind: 1 }, n: { oly: 'silver', fame: 1.4 }, yr: 'You were at the rink before the people who make the ice. It’s gold, and it’s heavier than you’d think.', nr: 'You got silver. You couldn’t tell anyone what the city looked like.' }] },
{ id: 'oly2', ph: 'oly', cat: 'oly', rep: 1, if: () => !!Object.keys(G.aw).find(a => /^Olympic/.test(a)),
  t: 'You’re at the Olympics again', x: 'It’s the same bed. The curler’s here again too. He’s 47 now, and he’s saved you the good pillow.', o: [
  { t: 'Go to his final first', p: .47, fx: { fam: 4 }, y: { oly: 'gold', fame: 1.9 }, n: { oly: 'silver', fame: 1.3 }, yr: 'He won his on the last rock. You won yours in overtime. You’ve got matching medals, and matching knees.', nr: 'He won. You lost in overtime. He let you hold his on the bus.' },
  { t: 'Look after the young ones', p: .44, fx: { room: 5, mind: 1 }, y: { oly: 'gold', fame: 1.9 }, n: { oly: 'bronze', fame: 1.2 }, yr: 'You had them all in bed by nine. They hated it until Sunday.', nr: 'They were all in bed by nine. They were also in bed for the first period.' },
  { t: 'Do it for the coffee commercial', p: .4, fx: { c: -.05 }, y: { oly: 'gold', fame: 2.4 }, n: { oly: 'silver', fame: 1.2 }, yr: 'You drank it on the podium and nodded.', nr: 'You drank it and nodded. It was the wrong moment. Somebody else’s anthem was on.' }] },

/* ---------- dealt by hand ---------- */
{ id: 'head', ph: 'x', cat: 'body', rep: 1,
  t: 'You can’t remember the second period', x: 'You took a hit along the boards. The doctor’s turned the lights down. She’s asked you what city you’re in, and you had to think about it. She isn’t rushing you.', o: [
  { t: 'Tell her everything', fx: { miss: 14, fam: 6, mil: -2 }, r: 'You sat in a dark room for a week, and you got a bit better every day. You came back when she said so, and not before.' },
  { t: 'Say that you feel fine', fx: { miss: 1, form: -5, mil: 12, inj: 1.5 }, r: 'You weren’t fine. You played with a headache until March, and it cost you a lot more than a month.' },
  { t: 'Ask what she’d tell her own kid', fx: { miss: 17, fam: 8, mil: -3, mind: 1 }, r: 'She told you, and you did it. When {mate} got one in the spring, he did what you’d done.' }] },
{ id: 'onemore', ph: 'x', cat: 'end', rep: 1,
  t: 'One more year?', x: () => { const a = 20 - (G.yr - (G.fl.debut || G.yr - 6)); return `It takes you forty minutes to tape yourself together. The kid in the next stall is 20. ${a > 1 ? `He was ${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'][a]} when you played your first game, and he says he remembers it.` : 'He hadn’t been born when you played your first game. He’s watched it. He says that the picture’s a funny shape.'}`; }, o: [
  { t: 'One more', fx: { form: 1 }, r: 'You’ve told everyone that this is the last one. There was a cake. There was a cake last summer, too.' },
  { t: 'Lie on a dock until August, then see', fx: { mil: -9, form: -1, phys: -1 }, r: 'A heron got used to you. Something in your back said thank you.' },
  { t: 'That’s enough', fx: { retire: 'chose' }, r: 'You put your skates in the bag and did up the zipper. It’s a loud zipper.' }] },
];
const CARD = {}; CARDS.forEach(c => CARD[c.id] = c);

/* ============================================================
   LINES THAT TURN UP MORE THAN ONCE, so they get a few versions
   ============================================================ */
const LINES = {
  tooth: ['You lost a tooth in {x}. It’s still there.', 'You left {x} with one tooth fewer than you’d brought.', 'You swallowed a tooth in {x}. The doctor’s told you not to go looking for it.', 'A puck took out a tooth in {x}. You’d finished your shift before anybody told you.', 'One of your teeth is somewhere under the ice in {x}. They painted over it.'],
  teeth: ['{x} teeth went in one night. You were back on the ice by the third period.', '{x} teeth went at once. A linesman found them all, and gave them back to you in a paper cup.', '{x} teeth went in the same shift. You’ve got a lisp, and nobody’s dared to mention it.'],
  nose: ['You broke your nose. It points at the penalty box now.', 'You broke your nose, and the trainer put it back more or less where he’d found it.', 'Somebody’s elbow moved your nose. Your mom would like to know if it’ll go back.'],
  sentback: ['You lasted until the final cuts. Then they shook your hand and sent you back to {x}.', 'They’ve sent you back to {x} for another year. It happens to nearly everybody your age, and everybody says so, in the same voice.', 'You were the youngest one there. They sent you back to {x} with a bag of free tape.'],
  sentcol: ['You lasted until the final cuts. They shook your hand on the Tuesday, and by the Thursday you were at {x}, in a lecture about rocks.', 'They’ve sent you off to {x} with a bag of free tape. You’re the only person in your building with a bag of free tape.'],
  campus: ['You passed everything, including a course on the history of glue.', 'You live in a building with a climbing wall. You’ve been up it once, to get a frisbee.', 'You wrote an essay about ice. You got a B. The professor said that you were too close to it.', 'There’s a band at the games. The tuba player’s started the goal song early a few times, and you’ve felt terrible for him.', 'The students’ section has found out your middle name.', 'Your roommate’s doing physics. He’s explained to you why you fall over.'],
  claimed: ['They tried to sneak you down to the farm, and {x} claimed you off waivers. You found out at breakfast.', 'Any team could have had you for nothing, and {x} put their hand up. You’ve decided that it’s a compliment.'],
  cleared: ['You cleared waivers, which sounds like good news. It means that every team in the league could have had you for nothing. You’re with {x} now.', 'They put you on waivers at noon. By noon the next day nobody’d claimed you, so it’s {x}.'],
  down: ['They sent you down to {x}. It was one phone call, and most of your pay.', 'You’re back with {x}. You’d only just found the good parking spot.', 'The coach asked if you had a minute. It’s never about anything nice. You’re with {x} now.'],
  madeit: ['You’ve made the team. The coach said “see you tomorrow”. That was all he said, and you’ve never heard anything so good.', 'You made the team in {x}. You phoned your mom from inside a supply closet.', 'They’ve told you to find an apartment in {x}. That’s how they let you know.'],
  hurt0: ['You can still turn right. You’ve been doing practice in big circles.', 'The trainer says that you’ll live. He says that to everybody, and he’s been right so far.', 'It’s purple in the middle and green around the outside. The trainer’s taken a picture for his wall.', 'You’ve told the trainer that it’s fine. He was pressing it at the time, so he knows.'],
  hurt1: ['The X-ray’s up on the wall. Nobody’s said anything yet, and one of them’s a doctor.', 'The team’s calling it a “body injury”. They don’t like to give much away.', 'The doctor said “hmm”. Then she fetched another doctor, and he said it as well.', 'You’ve been given a brace. It’s got nineteen straps, and there weren’t any instructions.'],
  thru: ['You played. It took two rolls of tape, and they had to cut you out of it afterwards.', 'You got through it. There’s a blue gel involved, and nobody’ll tell you what’s in it.', 'You didn’t miss a game. You didn’t enjoy one, either.'],
  thru1: ['You didn’t miss a shift. You couldn’t do up your own skates, so {mate} did them for you.', 'You played through it. The trainer’s stopped looking you in the eye.', 'You were very brave. Everybody said so, slowly and quite loudly, as if you were in a hospital bed.'],
  sit: ['You rode a stationary bike in a room without windows. You were nearly right when you came back.', 'You were back before you were better. It was fine as long as nobody bumped you, and everybody bumped you.', 'You sat in the press box with a hot dog. You’ve got a lot of opinions now.'],
  full: ['It healed properly. The trainer’s never seen that before, and he’s asked if he can keep the X-ray.', 'You waited. The guy who had your spot did well, and he’s been really nice about it, which doesn’t help.', 'You came back as good as new. You came back as good as before, anyway.'],
  call: ['It’s the big club. Somebody’s broken a thumb. Can you be in {x} by seven tonight?', '“Pack a suit,” he says. You’re going up to {x}. You’ve only got one suit, and it’s on the floor.', 'A man you’ve never met says that you’re playing in {x} tonight. He can’t talk. He’s got to phone somebody else and tell them that they aren’t.'],
  callnear: ['It’s the big club. Somebody’s broken a thumb, and they need you by seven tonight. You can nearly see their rink from your kitchen.', '“Pack a suit,” he says. You’re going up to {x}. It’s just down the road, and it’s ten times the money.'],
  walked: ['You were there by ten past two, and nobody else was until nine. You’d brought your own towel.', 'You’d driven past the place every day for months. It’s a lot bigger when you’re allowed in.'],
  flew: ['You were at the airport before it was open. You had the middle seat, and you’ve never been so happy in one.', 'It took two planes. You were in {x} by four, and your sticks were in Denver.'],
  drove: ['You did it on two coffees and a bag of chips. You were in {x} by noon, in the wrong parking lot.', 'You got to {x} so early that you had to wait for somebody to unlock the rink.'],
  next: ['He went into the boards and he hasn’t got up yet. The coach is walking along the bench, reading the backs of sweaters.', 'He stepped on a puck in the warm-up. The coach has asked if you’ve eaten.', 'The coach tapped you on the shoulder. He’s never done that before. You thought it was the water guy.'],
  scratch: ['It means that there’s nothing wrong with you except how you’ve been playing. {x}’s got your spot.', 'You’ll be up in the press box, in a suit. {x}’s in. The coach says that you’ll “see it better from up there”.', 'The lineup’s on the door, and {x}’s on it. You’ve read it from the top, and you’ve read it from the bottom.'],
  net: ['{x} starts tonight. The coach says that it’s to “give you a breather”. You weren’t out of breath.', 'The coach has gone with {x}. You’ll be sitting at the end of the bench, in a ball cap.'],
  traded: ['It’s for {x}. You were in line for a muffin.', 'It’s for {x}. The general manager said it was the hardest call he’s ever had to make. You could hear him typing.', 'It’s for {x}. You heard it from the bus driver, and he thinks that they could’ve got more.'],
  up: ['It’s July 1. The whole street’s at a barbecue, and you’re in the bathroom with two phones.', 'Your agent’s called Bev. She taught grade four for thirty years, and she’s told six teams to wait their turn.', 'Your phone’s on the kitchen table. The whole family’s pretending that they’re not looking at it.'],
  upBig: ['Nine teams phoned before breakfast. Bev, your agent, has made them line up alphabetically.', 'Bev, your agent, has put you on speaker, and she’s told you not to breathe.', 'There’s a general manager on your lawn. He’s brought a sweater with your name on it, and a pie.'],
  buyout: ['They’ve worked out that it’s cheaper if you’re somewhere else.', 'They’re paying you to not play for them. They’ve thought about it, and it’s worth it.', 'The general manager says that it’s “just math”. You were never any good at math, and it’s never done you any favours.'],
  noqual: ['{x} had until five o’clock to make you an offer. It’s ten past.', 'There’s a form that {x} have to send if they want to keep you. They’ve sent you a calendar.'],
  qualify: ['It’s the smallest offer they’re allowed to make. It says so at the top, so that there’s no confusion.', 'It’s the legal minimum, with your name typed in. They’ve spelled it right, and Bev, your agent, says to take that as a sign.'],
  owned: ['{x} still own the rights to you until you’re 27. Bev, your agent, says that it’s like being a library book.', 'Nobody else can have you unless {x} say so. You’re unemployed, but you’re very closely watched.', '{x} can’t make you sign, and you can’t go anywhere else. Bev, your agent, says that it’s a lot like recess.'],
  signedq: ['You signed it with the pen they’d sent. They’ve asked for the pen back.', 'You signed it on the hood of your car. It isn’t much, but it’s hockey.'],
  long: ['You signed, and then you had to lie down. Your mom’s asked if it’s a typo.', 'You’ll be rich until you’re old. Your dad phoned, and told you to skate.'],
  short: ['It’s two years, and then you do all this again. Bev’s already put it in her calendar.', 'You’ve bet on yourself. You’ve had worse tips.'],
  arb: ['Your own team spent three hours explaining what’s wrong with you, with charts. Then you all went for lunch.', 'They said that you were slow, small and “hard to sit beside”. Then they shook your hand.'],
  extend: ['have brought two pens, in case one of them runs out.', 'took you out for lunch. There was a tablecloth. Nobody’d warned you about a tablecloth.', 'say that you’re a big part of what they’re building. They’ve been building it since 1998.'],
  extended: ['You signed it in the hallway, against a vending machine. Every big thing that’s ever happened to you has been in a hallway.', 'Your mom made you say the number twice. Then she told you to put on a sweater.'],
  quiet: ['It’s August. Bev’s still picking up, but she’s started with a sigh.', 'There are thirty-two teams, and none of them have phoned. Your phone works. You’ve phoned it from the kitchen.', 'You’ve had one call all month. It was about duct cleaning.'],
  quietE: ['They want people who can skate, shoot and stay out of the box. Bev says you’d make a good teacher, and she’d know.', 'They’ve all gone faster, smaller and nicer. There used to be thirty jobs like yours. There used to be thirty of you.'],
  waive: ['They can’t send you anywhere unless you say so. They’ve brought doughnuts.', 'The general manager’s taken you for a walk. He keeps telling you how nice other cities are.'],
  waived: ['You signed the form. They said thank you so many times that you started to wonder what you’d done.', 'You said yes at noon. Your stall was empty by one.'],
  rehab: ['You’re learning to do things that you could do when you were one.', 'Your summer’s been a rubber band and a man counting to ten.', 'You’ve seen a lot of daytime television. You’ve got strong views about the people on it.'],
  rehabT: ['It took the whole time they’d said, and then a bit. You and the rubber band are very close now.', 'You did what you were told, for months. You’ve got a certificate, and a limp when it’s damp.'],
  rehabO: ['She’s fixed a racehorse and two ballet dancers. Your photo’s on her wall, between them.'],
  rehabR: ['You were there on opening night. Your good side was, anyway.'],
  fired: ['{x} has been fired. {y}’s the new coach.', '{x} went out for a sandwich, and when he got back he’d been fired. {y}’s the new coach.', 'They’ve fired {x}. {y}’s taking over, and he’s moved the furniture already.'],
};

/* ============================================================
   GAME SEVEN, OVERTIME. Next goal wins
   ============================================================ */
const FINALS = {
  C: [
    { t: 'Faceoff in their end', x: 'It’s tied, and the next goal wins. The puck’s about to drop twenty feet from their goalie. The linesman’s told you both to behave, and neither of you is listening.', d: 'draw', o: [
      { t: 'Win it back to the point', k: 'fo', y: 'You won it clean. The shot came through five pairs of legs, and one of them was yours.', n: 'He cheated better than you did. It was gone, and thirty seconds later it was in your net.' },
      { t: 'Shoot it straight off the drop', k: 'sht', y: 'You didn’t win the faceoff. You skipped it. It was in before the linesman had got out of the way.', n: 'It hit his pad and came out a long way. It went a long way after that, too.' },
      { t: 'Tie him up and leave it for your winger', k: 'tough', y: 'You leaned on him like a man on a stuck door. Your winger strolled in behind you and tapped it home.', n: 'You tied him up. He’d tied you up as well. It was their winger who got there.' }] },
    { t: 'Two on one', x: 'It’s tied, and the next goal wins. There’s you, there’s your winger, and there’s one defenceman going backwards. Nineteen thousand people have stood up, so nobody can see.', d: 'two', o: [
      { t: 'Slide it across', k: 'vis', y: 'It went under his stick, over his skate and on to the tape. Your winger had an empty net and all night.', n: 'The defenceman lay down, and it hit him in the wrist. He’s having the wrist framed.' },
      { t: 'Keep it and shoot', k: 'sht', y: 'Everyone in the building thought that you’d pass. So did you, until about half a second before.', n: 'It was a glove save. He held it up for a while, so that everybody could have a look.' },
      { t: 'Hang on until somebody blinks', k: 'hnd', y: 'The goalie blinked. You put it where he’d been.', n: 'You hung on. You hung on until you’d run out of ice.' }] }],
  W: [
    { t: 'It’s just lying there', x: 'It’s tied, and the next goal wins. The puck’s come off a skate, and it’s sitting still in front of their net. Nobody’s got it. You’ve got about a second.', d: 'slot', o: [
      { t: 'Hit it first time', k: 'sht', y: 'You didn’t pick a corner. The corner picked you.', n: 'It went over the bar, over the glass and into a man’s beer. He’s kept both.' },
      { t: 'Take a second that you don’t have', k: 'hnd', y: 'You pulled it across to your backhand, and the whole rink went the other way without you.', n: 'You took the second. So did their defenceman, and he did more with it.' },
      { t: 'Leave it and go to the net', k: 'tim', y: 'Your centre hit it. It came back off the post, off the goalie and off your shin. The shin’s going in a museum.', n: 'Your centre hit it. It came back off the post and went the other way, and so did everyone but you.' }] },
    { t: 'You’re all alone', x: 'It’s tied, and the next goal wins. The pass hit you on the tape, and there’s nobody between you and their goalie. It’s a hundred and ten feet. You’ve got time to think, and you’d rather not have.', d: 'alone', o: [
      { t: 'Shoot early', k: 'sht', y: 'He was still coming out to meet you when it went by him.', n: 'He hadn’t moved. He didn’t have to.' },
      { t: 'Go to the backhand', k: 'hnd', y: 'He went down, and down, and you lifted it over him like a blanket over a kid.', n: 'It rolled off the end of your stick. In your head, it’s still rolling.' },
      { t: 'Wait for him to move', k: 'tim', y: 'He moved first. That’s the whole of hockey, that is.', n: 'You waited. He waited. Then the corner arrived.' }] }],
  OD: [
    { t: 'Power play, and you’ve got it', x: 'It’s tied, and the next goal wins. You’re on their blue line, there are eleven seconds left on the penalty, and their best shot blocker’s looking at your stick as if it’s his lunch.', d: 'point', o: [
      { t: 'Shoot through the crowd', k: 'sht', y: 'It hit a stick, a knee and a bar, and it went in off the goalie’s back. You meant the first bit.', n: 'It hit the first man. It always hits the first man.' },
      { t: 'Fake it, and pass across', k: 'pas', y: 'He lay down. You slid it by him, and your winger had a whole net and nobody to share it with.', n: 'It hopped over your winger’s stick. You watched it go all the way down the ice, and so did the guy who was chasing it.' },
      { t: 'Walk along the line', k: 'skt', y: 'You took four steps, and there was a lane as wide as a driveway. You used it.', n: 'You lost an edge. There’s never anything behind you out there except ice and regret.' }] },
    { t: 'There’s a gap', x: 'It’s tied, and the next goal wins. You’ve been told to stay back since you were eight. There’s nobody between you and their blue line.', d: 'gap', o: [
      { t: 'Go', k: 'skt', y: 'You went by both of them, and by your coach, who was yelling “no”, and then “yes”.', n: 'You went. Then the puck went the other way, and it didn’t have as far to go.' },
      { t: 'Send it to your winger', k: 'pas', y: 'It went a hundred and ten feet, right on the tape. All he had to do was score.', n: 'It clipped a shin pad at centre. You’d have to see it to believe it, and you did see it.' },
      { t: 'Wait for a better one', k: 'read', y: 'There was a better one. It came eight seconds later, and nobody’d noticed it but you.', n: 'That was the better one.' }] }],
  DD: [
    { t: 'There are two of them, and you', x: 'It’s tied, and the next goal wins. The one with the puck’s on your left. The other one scored forty this year, and he’s banging his stick on the ice so that you won’t forget him.', d: 'back', o: [
      { t: 'Take away the pass', k: 'posn', y: 'He had to shoot, and your goalie had it before he’d finished being annoyed. You went up the ice and won it.', n: 'You took away the pass. He didn’t need the pass.' },
      { t: 'Poke it off his stick', k: 'stk', y: 'You got four inches of stick on it. It went to your centre, and your centre went and scored. That’s an assist, that is.', n: 'You got four inches of his ankle. It was a penalty, and then it was a goal.' },
      { t: 'Lie down in front of it', k: 'tough', y: 'It got you in the ribs. You were still on the ice, looking for your breath, when you heard your own bench go crazy.', n: 'You lay down. He waited, had a look at you, and went around.' }] },
    { t: 'He’s winding up', x: 'It’s tied, you’re a man short, and the next goal wins. Their big shooter’s got it at the blue line, with his stick up by his ears. There’s nothing between him and the net. There could be.', d: 'wind', o: [
      { t: 'Get in front of it', k: 'tough', y: 'You stopped it with a bit of you that you hadn’t planned on using. It bounced out to your winger, and he had the whole rink.', n: 'It went under your arm. You felt the breeze.' },
      { t: 'Get your stick in the lane', k: 'stk', y: 'It hit your blade and went the length of the ice. Somebody chased it. Somebody scored. You were standing there with half a stick.', n: 'It hit your blade, went up and went in. Your goalie hasn’t mentioned it. He’s mentioned that he isn’t mentioning it.' },
      { t: 'Move the big guy off your goalie', k: 'str', y: 'You picked him up and put him somewhere else. Your goalie saw it all the way, and threw it up the ice to win it.', n: 'He didn’t move. He’d been told about you.' }] }],
  G: [
    { t: 'He’s coming in alone', x: 'It’s tied, and the next goal wins. Somebody’s fallen over at the blue line, so it’s just him, you and a lot of ice. He’s scored on you twice in this series, and he did it the same way both times.', d: 'against', o: [
      { t: 'Come out to meet him', k: 'posn', y: 'You came out so far that there was nothing left to shoot at. He shot at it anyway. Your team went the other way and finished it.', n: 'You came out. He went around. It’s a very big net when you’re not in it.' },
      { t: 'Wait', k: 'calm', y: 'He did three things with the puck, and you didn’t do anything. He ran out of things. A minute later you’d won.', n: 'You waited. He was waiting as well, and he turned out to be better at it.' },
      { t: 'Bet on the same move', k: 'ref', y: 'It was the same move. You were already there, with your feet up. They hadn’t finished groaning when your captain scored.', n: 'It was a different move.' }] },
    { t: 'It’s in there somewhere', x: 'It’s tied, and the next goal wins. There are nine people in your crease, and the puck’s under one of them. You can hear it. You can’t see it.', d: 'crease', o: [
      { t: 'Cover the whole bottom of the net', k: 'ref', y: 'It hit your toe. Two minutes later your captain won it, and in the parade it was the toe that people wanted to see.', n: 'You were all along the bottom. It went in at the top.' },
      { t: 'Go in after it with your glove', k: 'glv', y: 'You pulled it out from under a man’s knee, like a coin from behind an ear. Two shifts later it was over.', n: 'You got a good hold of something. It was somebody else’s glove.' },
      { t: 'Fall on the noise', k: 'reb', y: 'You fell on it, and eight people fell on you. When they’d all got off, it was still there. You won it at the other end.', n: 'You fell on the noise. The noise was a skate.' }] }],
  E: [
    { t: 'The coach has sent you on by mistake', x: 'It’s tied, and the next goal wins. He meant the other one. You’ve played four minutes tonight. You’re in front of their net, and the puck’s on its way.', d: 'mistake', o: [
      { t: 'Don’t move', k: 'str', y: 'It hit you and went in. You’ve never been hugged by so many people who were so surprised.', n: 'You didn’t move, and neither did the puck. Their defenceman took it out from between your feet, very politely.' },
      { t: 'Shoot it', k: 'hnd', y: 'You shot it, and it went in. The goal judge had to be asked twice.', n: 'You swung, and you missed. They’d gone the other way and scored before you’d finished turning around.' },
      { t: 'Get in their goalie’s way', k: 'bal', y: 'It went in past both of you. He told the referee that he couldn’t see. The referee said that he’d seen it, and it was in.', n: 'They called it interference. You told them you were only standing there. There’s a lot of you, standing there.' }] },
    { t: 'He’d like to fight you now', x: 'It’s tied, and the next goal wins. Nobody fights in overtime in game seven. He’s 38, he’s got his gloves off already, and he says that he might not get another chance.', d: 'gloves', o: [
      { t: 'Keep your gloves on', k: 'tim', y: 'He got two minutes for asking. Your team only needed one of them.', n: 'He shoved you, and you shoved him back. They only saw the second one.' },
      { t: 'Give him what he wants', k: 'fst', y: 'After that it was four on four, with a lot of room out there. Your team likes room.', n: 'After that it was four on four, with a lot of room out there. Their team likes it more.' },
      { t: 'Put an arm around him', k: 'bal', y: 'He put his gloves back on. Everybody was watching that, so nobody was watching your winger.', n: 'He was very touched. Everybody was watching that, so nobody was watching their winger.' }] }],
};

/* ---------- draft weekend, by where you are on the board ---------- */
const DRAFTROOM = [
  [1, ['You’re in the stands of a hockey rink in June, in a suit, between your mom and your dad’s binoculars.', 'Nineteen of your relatives are here. They’ve made a sign, and they’ve spelled you right.', 'Somebody’s grandmother’s started the wave. She’s yours.']],
  [11, ['The boy in front’s been picked. His whole family hugged you on the way by.', 'Your dad’s rolled the program into a tube, and now he’s looking through it.', 'You’ve stood up twice. It was somebody else’s name both times.']],
  [33, ['It’s the second day now. It’s nine in the morning, and the rink’s half empty.', 'They read the names out a lot faster on the second day.', 'Your mom’s brought a bag of orange slices, like she did when you were seven.']],
  [65, ['You’ve loosened your tie. Your dad’s put his in his pocket.', 'One of the teams is doing a crossword.', 'Your sister’s gone to look at the gift shop. She’s been gone a while.']],
  [97, ['They’ve turned off the lights at one end.', 'Your grandmother’s asked if this is still the same show.', 'Somebody’s unplugged the popcorn machine.']],
  [161, ['There are more chairs than people now.', 'Your mom’s holding your hand. She says that it’s for her.', 'A man on a ladder’s taking down the banners around you.']],
];

/* ---------- how it all turned out ---------- */
function hallText() {
  const h = G.hall, L = G.leg, v = h.vote, gp = careerGP();
  if (h.in && h.ballot === 1) return `${v === 18 ? 'All eighteen of the voters' : `${v} of the 18 voters`} wanted you. They’d finished before the coffee came.`;
  if (h.in) return `They made you wait ${plur(h.ballot - 1, 'more year')}. This time ${v} of the 18 voters said yes, and one of them said sorry.`;
  if (L >= 62) return `You got ${v} votes out of 18, and you needed 14. Every June you keep the line free until supper.`;
  if (L >= 30 && v > 1) return `You got ${v} votes out of 18. You’d love to know which ${v}, so that you could send them something.`;
  if (L >= 14) return 'Nobody phoned. Your name’s up on the wall at the rink where you started, though, between a curling champion and a fire exit.';
  if (gp >= 1) return `Nobody phoned. But you played ${plur(gp, 'game')} in the big league, and that’s ${gp} more than anyone else on your street.`;
  return 'Nobody phoned. You never got to the big league, but you were paid to play hockey, and people still ask you about it at weddings.';
}
const plur = (n, w) => `${num(n)} ${w}${n === 1 ? '' : 's'}`;
function epilogue() {
  const f = G.fl, out = [];
  if (f.why === 'swiss') out.push('You played two winters in Switzerland, and you never quite came home. The longest bus ride was fifty minutes. You timed it.');
  if (f.ranger) out.push('You’re a park ranger now. It was the hat you wanted all along.');
  if (f.birds) out.push('You’ve got your own show about birds. More people watch it than ever watched your power play.');
  if (f.ggoal) out.push('You tell everybody about the goal you scored. You only mention the saves if they ask.');
  if (f.swan) out.push('You’re still a part-owner of a swan.');
  if (G.fund > 4) out.push(`The binder’s worth ${money(G.fund)}. The woman from the bank came to your retirement party, and stood near the door.`);
  if (f.cottage) out.push('You live at the cottage all year round. The porcupine’s moved into the spare room.');
  if (f.bigperogy) out.push('People drive for hours to see the perogy. There’s a small plaque about you around the back.');
  if (teethLeft() <= 21) out.push('You got all your teeth done in the end. You can whistle for the first time since juniors, and you haven’t stopped.');
  if (isE()) out.push('You’ve got a flower shop. People come in to see if it’s really you, and they go home with tulips.');
  if (isG()) out.push('You still tap both sides of every doorway. Your family’s stopped noticing.');
  if (f.C) out.push('You coach the under-nines at twenty to six in the morning. You’ve told them all to skate.');
  if (f.kids && !f.C) out.push('Most Saturdays you’re in a cold rink at dawn with a coffee, saying nothing as loudly as you can.');
  out.push('You play men’s league on Tuesdays, at eleven at night. You always say that you’re too tired, and then you score five.');
  return out[Math.abs(G.r) % Math.min(out.length, 4)];
}
